const express = require('express');
const { pool } = require('../config/database');
const router = express.Router();

// Получить общую статистику
router.get('/stats', async (req, res) => {
  try {
    // Статистика по технике
    const [equipmentStats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_equipment,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as working_equipment,
        SUM(CASE WHEN status = 'repair' THEN 1 ELSE 0 END) as repair_equipment,
        SUM(CASE WHEN status = 'inactive' THEN 1 ELSE 0 END) as inactive_equipment,
        SUM(CASE WHEN status = 'retired' THEN 1 ELSE 0 END) as retired_equipment
      FROM equipment
    `);
    
    // Статистика по пользователям
    const [userStats] = await pool.execute(`
      SELECT 
        COUNT(*) as total_users,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active_users,
        SUM(CASE WHEN status = 'inactive' THEN 1 ELSE 0 END) as inactive_users
      FROM users
    `);
    
    // Статистика по типам техники
    const [typeStats] = await pool.execute(`
      SELECT 
        type,
        COUNT(*) as count
      FROM equipment
      GROUP BY type
      ORDER BY count DESC
      LIMIT 5
    `);
    
    // Статистика по отделам
    const [departmentStats] = await pool.execute(`
      SELECT 
        u.department,
        COUNT(DISTINCT u.id) as user_count,
        COUNT(e.id) as equipment_count
      FROM users u
      LEFT JOIN equipment e ON u.id = e.assigned_user_id
      WHERE u.status = 'active'
      GROUP BY u.department
      ORDER BY user_count DESC
      LIMIT 5
    `);
    
    // Техника по статусам
    const [statusStats] = await pool.execute(`
      SELECT 
        status,
        COUNT(*) as count
      FROM equipment
      GROUP BY status
      ORDER BY count DESC
    `);
    
    res.json({
      success: true,
      data: {
        equipment: equipmentStats[0],
        users: userStats[0],
        types: typeStats,
        departments: departmentStats,
        statuses: statusStats
      }
    });
  } catch (error) {
    console.error('Ошибка получения статистики:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения статистики'
    });
  }
});

// Получить последнюю активность
router.get('/recent-activity', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    // Последние изменения в технике
    const [equipmentActivity] = await pool.execute(`
      SELECT 
        eh.equipment_id,
        e.name as equipment_name,
        e.type as equipment_type,
        eh.action,
        eh.description,
        eh.timestamp,
        CONCAT(u.first_name, ' ', u.last_name) as user_name,
        u.department as user_department
      FROM equipment_history eh
      LEFT JOIN equipment e ON eh.equipment_id = e.id
      LEFT JOIN users u ON eh.user_id = u.id
      ORDER BY eh.timestamp DESC
      LIMIT ?
    `, [parseInt(limit)]);
    
    // Последние входы пользователей
    const [loginActivity] = await pool.execute(`
      SELECT 
        id,
        username,
        CONCAT(first_name, ' ', last_name) as full_name,
        department,
        last_login as timestamp
      FROM users
      WHERE last_login IS NOT NULL
      ORDER BY last_login DESC
      LIMIT 5
    `);
    
    // Последние добавления техники
    const [newEquipment] = await pool.execute(`
      SELECT 
        e.id,
        e.name,
        e.type,
        e.serial_number,
        e.created_at as timestamp,
        CONCAT(u.first_name, ' ', u.last_name) as assigned_user_name
      FROM equipment e
      LEFT JOIN users u ON e.assigned_user_id = u.id
      ORDER BY e.created_at DESC
      LIMIT 5
    `);
    
    res.json({
      success: true,
      data: {
        equipment_history: equipmentActivity,
        recent_logins: loginActivity,
        new_equipment: newEquipment
      }
    });
  } catch (error) {
    console.error('Ошибка получения активности:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения активности'
    });
  }
});

// Получить статистику по месяцам
router.get('/monthly-stats', async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;
    
    // Статистика по месяцам для техники
    const [monthlyEquipment] = await pool.execute(`
      SELECT 
        MONTH(created_at) as month,
        COUNT(*) as added_count,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active_count
      FROM equipment
      WHERE YEAR(created_at) = ?
      GROUP BY MONTH(created_at)
      ORDER BY month
    `, [year]);
    
    // Статистика по месяцам для пользователей
    const [monthlyUsers] = await pool.execute(`
      SELECT 
        MONTH(created_at) as month,
        COUNT(*) as added_count
      FROM users
      WHERE YEAR(created_at) = ?
      GROUP BY MONTH(created_at)
      ORDER BY month
    `, [year]);
    
    // Статистика по месяцам для активности
    const [monthlyActivity] = await pool.execute(`
      SELECT 
        MONTH(timestamp) as month,
        COUNT(*) as activity_count
      FROM equipment_history
      WHERE YEAR(timestamp) = ?
      GROUP BY MONTH(timestamp)
      ORDER BY month
    `, [year]);
    
    res.json({
      success: true,
      data: {
        year: parseInt(year),
        equipment: monthlyEquipment,
        users: monthlyUsers,
        activity: monthlyActivity
      }
    });
  } catch (error) {
    console.error('Ошибка получения месячной статистики:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения месячной статистики'
    });
  }
});

// Получить топ техники по использованию
router.get('/top-equipment', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    // Техника с наибольшим количеством изменений
    const [topEquipment] = await pool.execute(`
      SELECT 
        e.id,
        e.name,
        e.type,
        e.serial_number,
        e.status,
        COUNT(eh.id) as change_count,
        CONCAT(u.first_name, ' ', u.last_name) as assigned_user_name
      FROM equipment e
      LEFT JOIN equipment_history eh ON e.id = eh.equipment_id
      LEFT JOIN users u ON e.assigned_user_id = u.id
      GROUP BY e.id
      ORDER BY change_count DESC
      LIMIT ?
    `, [parseInt(limit)]);
    
    // Техника по отделам
    const [equipmentByDepartment] = await pool.execute(`
      SELECT 
        u.department,
        COUNT(e.id) as equipment_count,
        SUM(CASE WHEN e.status = 'active' THEN 1 ELSE 0 END) as active_count,
        SUM(CASE WHEN e.status = 'repair' THEN 1 ELSE 0 END) as repair_count
      FROM users u
      LEFT JOIN equipment e ON u.id = e.assigned_user_id
      WHERE u.status = 'active'
      GROUP BY u.department
      HAVING equipment_count > 0
      ORDER BY equipment_count DESC
    `);
    
    res.json({
      success: true,
      data: {
        top_equipment: topEquipment,
        by_department: equipmentByDepartment
      }
    });
  } catch (error) {
    console.error('Ошибка получения топ техники:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения топ техники'
    });
  }
});

// Получить уведомления
router.get('/notifications', async (req, res) => {
  try {
    const notifications = [];
    
    // Техника, требующая ремонта
    const [repairEquipment] = await pool.execute(`
      SELECT 
        e.id,
        e.name,
        e.type,
        e.serial_number,
        CONCAT(u.first_name, ' ', u.last_name) as assigned_user_name
      FROM equipment e
      LEFT JOIN users u ON e.assigned_user_id = u.id
      WHERE e.status = 'repair'
      ORDER BY e.updated_at DESC
      LIMIT 5
    `);
    
    if (repairEquipment.length > 0) {
      notifications.push({
        type: 'repair',
        title: 'Техника требует ремонта',
        count: repairEquipment.length,
        items: repairEquipment
      });
    }
    
    // Техника с истекающей гарантией (в течение 30 дней)
    const [warrantyEquipment] = await pool.execute(`
      SELECT 
        e.id,
        e.name,
        e.type,
        e.serial_number,
        e.warranty_expiry,
        DATEDIFF(e.warranty_expiry, CURDATE()) as days_left
      FROM equipment e
      WHERE e.warranty_expiry IS NOT NULL 
        AND e.warranty_expiry >= CURDATE()
        AND e.warranty_expiry <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)
      ORDER BY e.warranty_expiry ASC
      LIMIT 5
    `);
    
    if (warrantyEquipment.length > 0) {
      notifications.push({
        type: 'warranty',
        title: 'Истекает гарантия',
        count: warrantyEquipment.length,
        items: warrantyEquipment
      });
    }
    
    // Неактивные пользователи (не входили более 30 дней)
    const [inactiveUsers] = await pool.execute(`
      SELECT 
        u.id,
        u.username,
        CONCAT(u.first_name, ' ', u.last_name) as full_name,
        u.department,
        u.last_login,
        DATEDIFF(CURDATE(), u.last_login) as days_inactive
      FROM users u
      WHERE u.status = 'active' 
        AND u.last_login IS NOT NULL
        AND u.last_login < DATE_SUB(CURDATE(), INTERVAL 30 DAY)
      ORDER BY u.last_login ASC
      LIMIT 5
    `);
    
    if (inactiveUsers.length > 0) {
      notifications.push({
        type: 'inactive_users',
        title: 'Неактивные пользователи',
        count: inactiveUsers.length,
        items: inactiveUsers
      });
    }
    
    res.json({
      success: true,
      data: notifications
    });
  } catch (error) {
    console.error('Ошибка получения уведомлений:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка получения уведомлений'
    });
  }
});

module.exports = router;
