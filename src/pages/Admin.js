import React, { useState } from 'react';
import { 
  Settings, 
  Database, 
  Shield, 
  Users, 
  Save,
  RefreshCw,
  Download,
  Upload
} from 'lucide-react';
import {
  AdminContainer,
  PageHeader,
  AdminGrid,
  AdminCard,
  CardHeader,
  CardContent,
  SettingItem,
  SettingLabel,
  SettingControl,
  ToggleSwitch,
  Select,
  Input,
  Button,
  ButtonGroup,
  BackupSection,
  BackupItem,
  BackupActions
} from '../styles/AdminStyles';

const Admin = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    autoBackup: true,
    backupFrequency: 'daily',
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    enableAuditLog: true,
    dataRetention: 365
  });

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const saveSettings = () => {
    // Здесь будет логика сохранения настроек
    console.log('Настройки сохранены:', settings);
  };

  const resetSettings = () => {
    // Здесь будет логика сброса настроек
    console.log('Настройки сброшены');
  };

  return (
    <AdminContainer>
      <PageHeader>
        <h1>Админка</h1>
        <p>Настройки системы и административные функции</p>
      </PageHeader>

      <AdminGrid>
        <AdminCard>
          <CardHeader>
            <Settings size={24} />
            <h3>Общие настройки</h3>
          </CardHeader>
          <CardContent>
            <SettingItem>
              <SettingLabel>Уведомления</SettingLabel>
              <SettingControl>
                <ToggleSwitch
                  checked={settings.notifications}
                  onChange={(e) => handleSettingChange('notifications', e.target.checked)}
                />
              </SettingControl>
            </SettingItem>
            
            <SettingItem>
              <SettingLabel>Автоматическое резервное копирование</SettingLabel>
              <SettingControl>
                <ToggleSwitch
                  checked={settings.autoBackup}
                  onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
                />
              </SettingControl>
            </SettingItem>
            
            <SettingItem>
              <SettingLabel>Частота резервного копирования</SettingLabel>
              <SettingControl>
                <Select
                  value={settings.backupFrequency}
                  onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
                >
                  <option value="daily">Ежедневно</option>
                  <option value="weekly">Еженедельно</option>
                  <option value="monthly">Ежемесячно</option>
                </Select>
              </SettingControl>
            </SettingItem>
          </CardContent>
        </AdminCard>

        <AdminCard>
          <CardHeader>
            <Shield size={24} />
            <h3>Безопасность</h3>
          </CardHeader>
          <CardContent>
            <SettingItem>
              <SettingLabel>Таймаут сессии (минуты)</SettingLabel>
              <SettingControl>
                <Input
                  type="number"
                  value={settings.sessionTimeout}
                  onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
                  min="5"
                  max="120"
                />
              </SettingControl>
            </SettingItem>
            
            <SettingItem>
              <SettingLabel>Максимум попыток входа</SettingLabel>
              <SettingControl>
                <Input
                  type="number"
                  value={settings.maxLoginAttempts}
                  onChange={(e) => handleSettingChange('maxLoginAttempts', parseInt(e.target.value))}
                  min="3"
                  max="10"
                />
              </SettingControl>
            </SettingItem>
            
            <SettingItem>
              <SettingLabel>Включить аудит-лог</SettingLabel>
              <SettingControl>
                <ToggleSwitch
                  checked={settings.enableAuditLog}
                  onChange={(e) => handleSettingChange('enableAuditLog', e.target.checked)}
                />
              </SettingControl>
            </SettingItem>
          </CardContent>
        </AdminCard>

        <AdminCard>
          <CardHeader>
            <Database size={24} />
            <h3>Управление данными</h3>
          </CardHeader>
          <CardContent>
            <SettingItem>
              <SettingLabel>Хранение данных (дни)</SettingLabel>
              <SettingControl>
                <Input
                  type="number"
                  value={settings.dataRetention}
                  onChange={(e) => handleSettingChange('dataRetention', parseInt(e.target.value))}
                  min="30"
                  max="1095"
                />
              </SettingControl>
            </SettingItem>
            
            <BackupSection>
              <h4>Резервные копии</h4>
              <BackupItem>
                <span>Последняя резервная копия: 15.01.2024 14:30</span>
                <BackupActions>
                  <Button size="small">
                    <Download size={16} />
                    Скачать
                  </Button>
                </BackupActions>
              </BackupItem>
              
              <BackupItem>
                <span>Размер: 2.4 GB</span>
                <BackupActions>
                  <Button size="small">
                    <Upload size={16} />
                    Восстановить
                  </Button>
                </BackupActions>
              </BackupItem>
            </BackupSection>
          </CardContent>
        </AdminCard>

        <AdminCard>
          <CardHeader>
            <Users size={24} />
            <h3>Пользователи и права</h3>
          </CardHeader>
          <CardContent>
            <SettingItem>
              <SettingLabel>Управление ролями</SettingLabel>
              <SettingControl>
                <Button>Настроить роли</Button>
              </SettingControl>
            </SettingItem>
            
            <SettingItem>
              <SettingLabel>Права доступа</SettingLabel>
              <SettingControl>
                <Button>Управлять правами</Button>
              </SettingControl>
            </SettingItem>
            
            <SettingItem>
              <SettingLabel>Активные сессии</SettingLabel>
              <SettingControl>
                <Button>Просмотреть сессии</Button>
              </SettingControl>
            </SettingItem>
          </CardContent>
        </AdminCard>
      </AdminGrid>

      <ButtonGroup>
        <Button onClick={saveSettings} primary>
          <Save size={20} />
          Сохранить настройки
        </Button>
        <Button onClick={resetSettings}>
          <RefreshCw size={20} />
          Сбросить настройки
        </Button>
      </ButtonGroup>
    </AdminContainer>
  );
};

export default Admin;
