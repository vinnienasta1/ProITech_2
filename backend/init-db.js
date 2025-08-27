const { pool, initDatabase } = require('./config/database');
const bcrypt = require('bcryptjs');

// Тестовые данные для пользователей
const testUsers = [
  {
    username: 'admin',
    email: 'admin@company.com',
    password: 'admin123',
    first_name: 'Администратор',
    last_name: 'Системы',
    phone: '+7 (999) 000-00-00',
    department: 'IT отдел',
    position: 'Системный администратор',
    role: 'admin'
  },
  {
    username: 'manager',
    email: 'manager@company.com',
    password: 'manager123',
    first_name: 'Менеджер',
    last_name: 'Отдела',
    phone: '+7 (999) 111-11-11',
    department: 'IT отдел',
    position: 'Менеджер проектов',
    role: 'manager'
  },
  {
    username: 'ivanov',
    email: 'ivanov@company.com',
    password: 'user123',
    first_name: 'Иван',
    last_name: 'Иванов',
    phone: '+7 (999) 123-45-67',
    department: 'IT отдел',
    position: 'Разработчик',
    role: 'user'
  },
  {
    username: 'petrov',
    email: 'petrov@company.com',
    password: 'user123',
    first_name: 'Петр',
    last_name: 'Петров',
    phone: '+7 (999) 234-56-78',
    department: 'Маркетинг',
    position: 'Менеджер',
    role: 'user'
  },
  {
    username: 'sidorov',
    email: 'sidorov@company.com',
    password: 'user123',
    first_name: 'Сидор',
    last_name: 'Сидоров',
    phone: '+7 (999) 345-67-89',
    department: 'Бухгалтерия',
    position: 'Бухгалтер',
    role: 'user'
  }
];

// Тестовые данные для техники
const testEquipment = [
  {
    name: 'Ноутбук Dell XPS 13',
    type: 'Ноутбук',
    serial_number: 'DLXPS001',
    model: 'XPS 13 9310',
    manufacturer: 'Dell',
    purchase_date: '2023-01-15',
    warranty_expiry: '2026-01-15',
    status: 'active',
    location: 'Офис 1',
    notes: 'Высокопроизводительный ноутбук для разработки'
  },
  {
    name: 'Монитор Samsung 27"',
    type: 'Монитор',
    serial_number: 'SMS001',
    model: 'S27A800',
    manufacturer: 'Samsung',
    purchase_date: '2023-02-20',
    warranty_expiry: '2026-02-20',
    status: 'active',
    location: 'Офис 1',
    notes: '4K монитор для дизайнеров'
  },
  {
    name: 'Принтер HP LaserJet',
    type: 'Принтер',
    serial_number: 'HPLJ001',
    model: 'LaserJet Pro M404n',
    manufacturer: 'HP',
    purchase_date: '2022-11-10',
    warranty_expiry: '2025-11-10',
    status: 'active',
    location: 'Офис 1',
    notes: 'Монохромный лазерный принтер'
  },
  {
    name: 'Сканер Canon',
    type: 'Сканер',
    serial_number: 'CSC001',
    model: 'Canoscan Lide 300',
    manufacturer: 'Canon',
    purchase_date: '2023-03-05',
    warranty_expiry: '2026-03-05',
    status: 'inactive',
    location: 'Склад',
    notes: 'Планшетный сканер для документов'
  },
  {
    name: 'Ноутбук Lenovo ThinkPad',
    type: 'Ноутбук',
    serial_number: 'LNTKP001',
    model: 'ThinkPad X1 Carbon',
    manufacturer: 'Lenovo',
    purchase_date: '2023-04-12',
    warranty_expiry: '2026-04-12',
    status: 'repair',
    location: 'Сервисный центр',
    notes: 'В ремонте - проблемы с клавиатурой'
  },
  {
    name: 'Монитор LG 24"',
    type: 'Монитор',
    serial_number: 'LGM001',
    model: '24ML600',
    manufacturer: 'LG',
    purchase_date: '2023-01-30',
    warranty_expiry: '2026-01-30',
    status: 'active',
    location: 'Офис 2',
    notes: 'Full HD монитор для офисных задач'
  },
  {
    name: 'ИБП APC',
    type: 'ИБП',
    serial_number: 'APC001',
    model: 'Back-UPS Pro 1500',
    manufacturer: 'APC',
    purchase_date: '2022-12-01',
    warranty_expiry: '2025-12-01',
    status: 'active',
    location: 'Серверная',
    notes: 'Источник бесперебойного питания для серверов'
  },
  {
    name: 'Сетевое хранилище Synology',
    type: 'Сетевое хранилище',
    serial_number: 'SYN001',
    model: 'DiskStation DS220+',
    manufacturer: 'Synology',
    purchase_date: '2023-05-18',
    warranty_expiry: '2026-05-18',
    status: 'active',
    location: 'Серверная',
    notes: 'NAS для резервного копирования'
  }
];

// Функция для добавления тестовых пользователей
const addTestUsers = async () => {
  try {
    console.log('👥 Добавление тестовых пользователей...');
    
    for (const user of testUsers) {
      // Проверить, существует ли пользователь
      const [existing] = await pool.execute(
        'SELECT id FROM users WHERE username = ? OR email = ?',
        [user.username, user.email]
      );
      
      if (existing.length === 0) {
        // Хешировать пароль
        const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
        const passwordHash = await bcrypt.hash(user.password, saltRounds);
        
        // Добавить пользователя
        await pool.execute(`
          INSERT INTO users (
            username, email, password_hash, first_name, last_name,
            phone, department, position, role, status
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active')
        `, [user.username, user.email, passwordHash, user.first_name, user.last_name,
            user.phone, user.department, user.position, user.role]);
        
        console.log(`✅ Добавлен пользователь: ${user.username}`);
      } else {
        console.log(`⏭️  Пользователь ${user.username} уже существует`);
      }
    }
    
    console.log('✅ Тестовые пользователи добавлены');
  } catch (error) {
    console.error('❌ Ошибка добавления пользователей:', error);
    throw error;
  }
};

// Функция для добавления тестовой техники
const addTestEquipment = async () => {
  try {
    console.log('💻 Добавление тестовой техники...');
    
    // Получить ID пользователей для назначения техники
    const [users] = await pool.execute('SELECT id, department FROM users WHERE role = "user"');
    
    for (let i = 0; i < testEquipment.length; i++) {
      const equipment = testEquipment[i];
      
      // Проверить, существует ли техника
      const [existing] = await pool.execute(
        'SELECT id FROM equipment WHERE serial_number = ?',
        [equipment.serial_number]
      );
      
      if (existing.length === 0) {
        // Назначить технику пользователю из соответствующего отдела
        let assignedUserId = null;
        if (equipment.location === 'Офис 1') {
          assignedUserId = users.find(u => u.department === 'IT отдел')?.id;
        } else if (equipment.location === 'Офис 2') {
          assignedUserId = users.find(u => u.department === 'Маркетинг')?.id;
        }
        
        // Добавить технику
        const [result] = await pool.execute(`
          INSERT INTO equipment (
            name, type, serial_number, model, manufacturer,
            purchase_date, warranty_expiry, status, location,
            assigned_user_id, notes
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [equipment.name, equipment.type, equipment.serial_number, equipment.model,
            equipment.manufacturer, equipment.purchase_date, equipment.warranty_expiry,
            equipment.status, equipment.location, assignedUserId, equipment.notes]);
        
        // Добавить запись в историю
        await pool.execute(`
          INSERT INTO equipment_history (equipment_id, action, description, user_id)
          VALUES (?, 'created', 'Техника добавлена в систему', ?)
        `, [result.insertId, users[0]?.id || null]);
        
        console.log(`✅ Добавлена техника: ${equipment.name}`);
      } else {
        console.log(`⏭️  Техника ${equipment.name} уже существует`);
      }
    }
    
    console.log('✅ Тестовая техника добавлена');
  } catch (error) {
    console.error('❌ Ошибка добавления техники:', error);
    throw error;
  }
};

// Функция для добавления тестовой активности
const addTestActivity = async () => {
  try {
    console.log('📊 Добавление тестовой активности...');
    
    // Получить технику и пользователей
    const [equipment] = await pool.execute('SELECT id FROM equipment LIMIT 5');
    const [users] = await pool.execute('SELECT id FROM users LIMIT 3');
    
    if (equipment.length > 0 && users.length > 0) {
      const activities = [
        { action: 'assigned', description: 'Техника назначена пользователю' },
        { action: 'status_changed', description: 'Статус изменен на "в ремонте"' },
        { action: 'location_changed', description: 'Изменено расположение' },
        { action: 'maintenance', description: 'Проведено техническое обслуживание' },
        { action: 'inventory_check', description: 'Проверка при инвентаризации' }
      ];
      
      for (const activity of activities) {
        const equipmentId = equipment[Math.floor(Math.random() * equipment.length)].id;
        const userId = users[Math.floor(Math.random() * users.length)].id;
        
        await pool.execute(`
          INSERT INTO equipment_history (equipment_id, action, description, user_id)
          VALUES (?, ?, ?, ?)
        `, [equipmentId, activity.action, activity.description, userId]);
      }
      
      console.log('✅ Тестовая активность добавлена');
    }
  } catch (error) {
    console.error('❌ Ошибка добавления активности:', error);
    throw error;
  }
};

// Основная функция инициализации
const initializeTestData = async () => {
  try {
    console.log('🚀 Начинаем инициализацию тестовых данных...');
    
    // Инициализировать базу данных
    await initDatabase();
    
    // Добавить тестовые данные
    await addTestUsers();
    await addTestEquipment();
    await addTestActivity();
    
    console.log('🎉 Инициализация тестовых данных завершена успешно!');
    console.log('\n📋 Созданные тестовые данные:');
    console.log(`👥 Пользователи: ${testUsers.length}`);
    console.log(`💻 Техника: ${testEquipment.length}`);
    console.log('📊 Активность: 5 записей');
    console.log('\n🔑 Тестовые учетные данные:');
    console.log('Админ: admin / admin123');
    console.log('Менеджер: manager / manager123');
    console.log('Пользователь: ivanov / user123');
    
  } catch (error) {
    console.error('❌ Ошибка инициализации:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
};

// Запустить инициализацию, если файл запущен напрямую
if (require.main === module) {
  initializeTestData();
}

module.exports = { initializeTestData };
