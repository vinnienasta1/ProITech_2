const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const router = express.Router();

// Получить весь список техники
router.get('/', async (req, res) => {
  try {
    const { search, status, type, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    
    let query = `
      SELECT e.*, 
             CONCAT(u.first_name, ' ', u.last_name) as assigned_user_name,
             u.department as user_department
      FROM equipment e
      LEFT JOIN users u ON e.assigned_user_id = u.id
      WHERE 1=1
    `;
    
    const params = [];
    
    if (search) {
      query += ` AND (e.name LIKE ? OR e.serial_number LIKE ? OR e.model LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    
    if (status) {
      query += ` AND e.status = ?`;
      params.push(status);
    }
    
    if (type) {
      query += ` AND e.type = ?`;
      params.push(type);
    }
    
    query += ` ORDER BY e.created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), offset);
    
    const [equipment] = await pool.execute(query, params);
    
    // Получить общее количество для пагинации
    let countQuery = `
      SELECT COUNT(*) as total FROM equipment e WHERE 1=1
    `;
    
    const countParams = [];
    if (search) {
      countQuery += ` AND (e.name LIKE ? OR e.serial_number LIKE ? OR e.model LIKE ?)`;
      countParams.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (status) {
      countQuery += ` AND e.status = ?`;
      countParams.push(status);
    }
    if (type) {
      countQuery += ` AND e.type = ?`;
      countParams.push(type);
    }
    
    const [countResult] = await pool.execute(countQuery, countParams);
    const total = countResult[0].total;
    
    res.json({
      success: true,
      data: equipment,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Ошибка получения техники:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения списка техники'
    });
  }
});

// Получить технику по ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [equipment] = await pool.execute(`
      SELECT e.*, 
             CONCAT(u.first_name, ' ', u.last_name) as assigned_user_name,
             u.department as user_department,
             u.email as user_email
      FROM equipment e
      LEFT JOIN users u ON e.assigned_user_id = u.id
      WHERE e.id = ?
    `, [id]);
    
    if (equipment.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Техника не найдена'
      });
    }
    
    // Получить историю техники
    const [history] = await pool.execute(`
      SELECT eh.*, CONCAT(u.first_name, ' ', u.last_name) as user_name
      FROM equipment_history eh
      LEFT JOIN users u ON eh.user_id = u.id
      WHERE eh.equipment_id = ?
      ORDER BY eh.timestamp DESC
      LIMIT 10
    `, [id]);
    
    res.json({
      success: true,
      data: {
        ...equipment[0],
        history
      }
    });
  } catch (error) {
    console.error('Ошибка получения техники:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения техники'
    });
  }
});

// Добавить новую технику
router.post('/', [
  body('name').notEmpty().withMessage('Название обязательно'),
  body('type').notEmpty().withMessage('Тип обязателен'),
  body('serial_number').optional().isLength({ min: 3 }).withMessage('Серийный номер должен быть не менее 3 символов')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Ошибка валидации',
        errors: errors.array()
      });
    }
    
    const {
      name, type, serial_number, model, manufacturer,
      purchase_date, warranty_expiry, status, location,
      assigned_user_id, notes
    } = req.body;
    
    const [result] = await pool.execute(`
      INSERT INTO equipment (
        name, type, serial_number, model, manufacturer,
        purchase_date, warranty_expiry, status, location,
        assigned_user_id, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [name, type, serial_number, model, manufacturer,
        purchase_date, warranty_expiry, status, location,
        assigned_user_id, notes]);
    
    // Добавить запись в историю
    await pool.execute(`
      INSERT INTO equipment_history (equipment_id, action, description, user_id)
      VALUES (?, 'created', 'Техника добавлена в систему', ?)
    `, [result.insertId, req.user?.id || null]);
    
    res.status(201).json({
      success: true,
      message: 'Техника успешно добавлена',
      data: { id: result.insertId }
    });
  } catch (error) {
    console.error('Ошибка добавления техники:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        message: 'Техника с таким серийным номером уже существует'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Ошибка добавления техники'
    });
  }
});

// Обновить технику
router.put('/:id', [
  body('name').optional().notEmpty().withMessage('Название не может быть пустым'),
  body('status').optional().isIn(['active', 'inactive', 'repair', 'retired']).withMessage('Неверный статус')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Ошибка валидации',
        errors: errors.array()
      });
    }
    
    const { id } = req.params;
    const updateFields = req.body;
    
    // Проверить существование техники
    const [existing] = await pool.execute('SELECT * FROM equipment WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Техника не найдена'
      });
    }
    
    // Сформировать SQL для обновления
    const fields = Object.keys(updateFields).filter(key => key !== 'id');
    const setClause = fields.map(field => `${field} = ?`).join(', ');
    const values = fields.map(field => updateFields[field]);
    values.push(id);
    
    await pool.execute(`UPDATE equipment SET ${setClause} WHERE id = ?`, values);
    
    // Добавить запись в историю
    await pool.execute(`
      INSERT INTO equipment_history (equipment_id, action, description, user_id)
      VALUES (?, 'updated', 'Техника обновлена', ?)
    `, [id, req.user?.id || null]);
    
    res.json({
      success: true,
      message: 'Техника успешно обновлена'
    });
  } catch (error) {
    console.error('Ошибка обновления техники:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка обновления техники'
    });
  }
});

// Удалить технику
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Проверить существование техники
    const [existing] = await pool.execute('SELECT * FROM equipment WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Техника не найдена'
      });
    }
    
    // Удалить технику (каскадное удаление истории)
    await pool.execute('DELETE FROM equipment WHERE id = ?', [id]);
    
    res.json({
      success: true,
      message: 'Техника успешно удалена'
    });
  } catch (error) {
    console.error('Ошибка удаления техники:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка удаления техники'
    });
  }
});

module.exports = router;
