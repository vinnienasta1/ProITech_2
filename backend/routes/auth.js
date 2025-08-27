const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');
const router = express.Router();

// Регистрация нового пользователя
router.post('/register', [
  body('username').isLength({ min: 3 }).withMessage('Имя пользователя должно быть не менее 3 символов'),
  body('email').isEmail().withMessage('Неверный формат email'),
  body('password').isLength({ min: 6 }).withMessage('Пароль должен быть не менее 6 символов'),
  body('first_name').notEmpty().withMessage('Имя обязательно'),
  body('last_name').notEmpty().withMessage('Фамилия обязательна')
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
      phone, department, position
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
    
    // Создать пользователя с ролью user по умолчанию
    const [result] = await pool.execute(`
      INSERT INTO users (
        username, email, password_hash, first_name, last_name,
        phone, department, position, role, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'user', 'active')
    `, [username, email, passwordHash, first_name, last_name,
        phone, department, position]);
    
    // Создать JWT токен
    const token = jwt.sign(
      { 
        userId: result.insertId, 
        username, 
        role: 'user' 
      },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '24h' }
    );
    
    res.status(201).json({
      success: true,
      message: 'Пользователь успешно зарегистрирован',
      data: {
        id: result.insertId,
        username,
        email,
        first_name,
        last_name,
        role: 'user'
      },
      token
    });
  } catch (error) {
    console.error('Ошибка регистрации:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка регистрации пользователя'
    });
  }
});

// Вход в систему
router.post('/login', [
  body('username').notEmpty().withMessage('Имя пользователя обязательно'),
  body('password').notEmpty().withMessage('Пароль обязателен')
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
    
    const { username, password } = req.body;
    
    // Найти пользователя
    const [users] = await pool.execute(`
      SELECT id, username, email, password_hash, first_name, last_name,
             role, status, department, position
      FROM users 
      WHERE username = ? OR email = ?
    `, [username, username]);
    
    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Неверное имя пользователя или пароль'
      });
    }
    
    const user = users[0];
    
    // Проверить статус пользователя
    if (user.status !== 'active') {
      return res.status(401).json({
        success: false,
        message: 'Аккаунт заблокирован'
      });
    }
    
    // Проверить пароль
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Неверное имя пользователя или пароль'
      });
    }
    
    // Обновить время последнего входа
    await pool.execute(
      'UPDATE users SET last_login = NOW() WHERE id = ?',
      [user.id]
    );
    
    // Создать JWT токен
    const token = jwt.sign(
      { 
        userId: user.id, 
        username: user.username, 
        role: user.role 
      },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '24h' }
    );
    
    res.json({
      success: true,
      message: 'Вход выполнен успешно',
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
        department: user.department,
        position: user.position
      },
      token
    });
  } catch (error) {
    console.error('Ошибка входа:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка входа в систему'
    });
  }
});

// Проверка токена
router.get('/verify', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Токен не предоставлен'
      });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    
    // Получить актуальные данные пользователя
    const [users] = await pool.execute(`
      SELECT id, username, email, first_name, last_name,
             role, status, department, position
      FROM users 
      WHERE id = ?
    `, [decoded.userId]);
    
    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Пользователь не найден'
      });
    }
    
    const user = users[0];
    
    if (user.status !== 'active') {
      return res.status(401).json({
        success: false,
        message: 'Аккаунт заблокирован'
      });
    }
    
    res.json({
      success: true,
      message: 'Токен действителен',
      data: {
        id: user.id,
        username: user.username,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
        department: user.department,
        position: user.position
      }
    });
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Недействительный токен'
      });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Токен истек'
      });
    }
    
    console.error('Ошибка проверки токена:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка проверки токена'
    });
  }
});

// Смена пароля
router.post('/change-password', [
  body('currentPassword').notEmpty().withMessage('Текущий пароль обязателен'),
  body('newPassword').isLength({ min: 6 }).withMessage('Новый пароль должен быть не менее 6 символов')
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
    
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Токен не предоставлен'
      });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    const { currentPassword, newPassword } = req.body;
    
    // Получить текущий пароль пользователя
    const [users] = await pool.execute(
      'SELECT password_hash FROM users WHERE id = ?',
      [decoded.userId]
    );
    
    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Пользователь не найден'
      });
    }
    
    // Проверить текущий пароль
    const isValidPassword = await bcrypt.compare(currentPassword, users[0].password_hash);
    if (!isValidPassword) {
      return res.status(400).json({
        success: false,
        message: 'Неверный текущий пароль'
      });
    }
    
    // Хешировать новый пароль
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    const newPasswordHash = await bcrypt.hash(newPassword, saltRounds);
    
    // Обновить пароль
    await pool.execute(
      'UPDATE users SET password_hash = ? WHERE id = ?',
      [newPasswordHash, decoded.userId]
    );
    
    res.json({
      success: true,
      message: 'Пароль успешно изменен'
    });
  } catch (error) {
    console.error('Ошибка смены пароля:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка смены пароля'
    });
  }
});

// Выход из системы (опционально, можно реализовать blacklist токенов)
router.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Выход выполнен успешно'
  });
});

module.exports = router;
