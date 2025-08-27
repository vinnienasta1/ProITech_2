const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const { pool } = require('../config/database');
const router = express.Router();

// Получить список всех пользователей
router.get('/', async (req, res) => {
  try {
    const { search, department, status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;
    
    let query = `
      SELECT u.id, u.username, u.email, u.first_name, u.last_name,
             u.phone, u.department, u.position, u.role, u.status,
             u.last_login, u.created_at,
             COUNT(e.id) as equipment_count
      FROM users u
      LEFT JOIN equipment e ON u.id = e.assigned_user_id
      WHERE 1=1
    `;
    
    const params = [];
    
    if (search) {
      query += ` AND (u.first_name LIKE ? OR u.last_name LIKE ? OR u.email LIKE ? OR u.username LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }
    
    if (department) {
      query += ` AND u.department = ?`;
      params.push(department);
    }
    
    if (status) {
      query += ` AND u.status = ?`;
      params.push(status);
    }
    
    query += ` GROUP BY u.id ORDER BY u.created_at DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), offset);
    
    const [users] = await pool.execute(query, params);
    
    // Получить общее количество для пагинации
    let countQuery = `SELECT COUNT(*) as total FROM users u WHERE 1=1`;
    const countParams = [];
    
    if (search) {
      countQuery += ` AND (u.first_name LIKE ? OR u.last_name LIKE ? OR u.email LIKE ? OR u.username LIKE ?)`;
      countParams.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (department) {
      countQuery += ` AND u.department = ?`;
      countParams.push(department);
    }
    if (status) {
      countQuery += ` AND u.status = ?`;
      countParams.push(status);
    }
    
    const [countResult] = await pool.execute(countQuery, countParams);
    const total = countResult[0].total;
    
    res.json({
      success: true,
      data: users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Ошибка получения пользователей:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения списка пользователей'
    });
  }
});

// Получить пользователя по ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [users] = await pool.execute(`
      SELECT u.*, COUNT(e.id) as equipment_count
      FROM users u
      LEFT JOIN equipment e ON u.id = e.assigned_user_id
      WHERE u.id = ?
      GROUP BY u.id
    `, [id]);
    
    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Пользователь не найден'
      });
    }
    
    // Получить технику пользователя
    const [equipment] = await pool.execute(`
      SELECT e.* FROM equipment e
      WHERE e.assigned_user_id = ?
      ORDER BY e.created_at DESC
    `, [id]);
    
    res.json({
      success: true,
      data: {
        ...users[0],
        equipment
      }
    });
  } catch (error) {
    console.error('Ошибка получения пользователя:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения пользователя'
    });
  }
});

// Создать нового пользователя
router.post('/', [
  body('username').isLength({ min: 3 }).withMessage('Имя пользователя должно быть не менее 3 символов'),
  body('email').isEmail().withMessage('Неверный формат email'),
  body('password').isLength({ min: 6 }).withMessage('Пароль должен быть не менее 6 символов'),
  body('first_name').notEmpty().withMessage('Имя обязательно'),
  body('last_name').notEmpty().withMessage('Фамилия обязательна'),
  body('role').isIn(['admin', 'manager', 'user']).withMessage('Неверная роль')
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
      username, email, password, first_name, last_name,
      phone, department, position, role, status
    } = req.body;
    
    // Проверить уникальность username и email
    const [existing] = await pool.execute(
      'SELECT id FROM users WHERE username = ? OR email = ?',
      [username, email]
    );
    
    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Пользователь с таким именем или email уже существует'
      });
    }
    
    // Хешировать пароль
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    
    const [result] = await pool.execute(`
      INSERT INTO users (
        username, email, password_hash, first_name, last_name,
        phone, department, position, role, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [username, email, passwordHash, first_name, last_name,
        phone, department, position, role, status || 'active']);
    
    res.status(201).json({
      success: true,
      message: 'Пользователь успешно создан',
      data: { id: result.insertId }
    });
  } catch (error) {
    console.error('Ошибка создания пользователя:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка создания пользователя'
    });
  }
});

// Обновить пользователя
router.put('/:id', [
  body('email').optional().isEmail().withMessage('Неверный формат email'),
  body('role').optional().isIn(['admin', 'manager', 'user']).withMessage('Неверная роль'),
  body('status').optional().isIn(['active', 'inactive']).withMessage('Неверный статус')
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
    
    // Проверить существование пользователя
    const [existing] = await pool.execute('SELECT * FROM users WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Пользователь не найден'
      });
    }
    
    // Если обновляется email, проверить уникальность
    if (updateFields.email) {
      const [emailCheck] = await pool.execute(
        'SELECT id FROM users WHERE email = ? AND id != ?',
        [updateFields.email, id]
      );
      if (emailCheck.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Пользователь с таким email уже существует'
        });
      }
    }
    
    // Сформировать SQL для обновления
    const fields = Object.keys(updateFields).filter(key => key !== 'id' && key !== 'password');
    const setClause = fields.map(field => `${field} = ?`).join(', ');
    const values = fields.map(field => updateFields[field]);
    values.push(id);
    
    if (fields.length > 0) {
      await pool.execute(`UPDATE users SET ${setClause} WHERE id = ?`, values);
    }
    
    // Если обновляется пароль
    if (updateFields.password) {
      const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
      const passwordHash = await bcrypt.hash(updateFields.password, saltRounds);
      await pool.execute('UPDATE users SET password_hash = ? WHERE id = ?', [passwordHash, id]);
    }
    
    res.json({
      success: true,
      message: 'Пользователь успешно обновлен'
    });
  } catch (error) {
    console.error('Ошибка обновления пользователя:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка обновления пользователя'
    });
  }
});

// Удалить пользователя
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Проверить существование пользователя
    const [existing] = await pool.execute('SELECT * FROM users WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Пользователь не найден'
      });
    }
    
    // Проверить, есть ли у пользователя назначенная техника
    const [equipment] = await pool.execute(
      'SELECT COUNT(*) as count FROM equipment WHERE assigned_user_id = ?',
      [id]
    );
    
    if (equipment[0].count > 0) {
      return res.status(400).json({
        success: false,
        message: 'Нельзя удалить пользователя с назначенной техникой'
      });
    }
    
    // Удалить пользователя
    await pool.execute('DELETE FROM users WHERE id = ?', [id]);
    
    res.json({
      success: true,
      message: 'Пользователь успешно удален'
    });
  } catch (error) {
    console.error('Ошибка удаления пользователя:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка удаления пользователя'
    });
  }
});

// Получить статистику по отделам
router.get('/stats/departments', async (req, res) => {
  try {
    const [stats] = await pool.execute(`
      SELECT 
        u.department,
        COUNT(u.id) as user_count,
        COUNT(e.id) as equipment_count
      FROM users u
      LEFT JOIN equipment e ON u.id = e.assigned_user_id
      WHERE u.status = 'active'
      GROUP BY u.department
      ORDER BY user_count DESC
    `);
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Ошибка получения статистики:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения статистики'
    });
  }
});

module.exports = router;
