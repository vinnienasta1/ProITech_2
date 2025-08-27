import React from 'react';
import { 
  Monitor, 
  Users, 
  AlertTriangle, 
  CheckCircle,
  Activity
} from 'lucide-react';
import {
  DashboardContainer,
  PageHeader,
  StatsGrid,
  StatCard,
  StatIcon,
  StatContent,
  StatNumber,
  StatLabel,
  RecentActivity,
  ActivityItem,
  ActivityIcon,
  ActivityContent,
  ActivityTime
} from '../styles/DashboardStyles';

const Dashboard = () => {
  const stats = [
    { icon: Monitor, number: '156', label: 'Всего техники', color: '#3498db' },
    { icon: Users, number: '42', label: 'Пользователей', color: '#2ecc71' },
    { icon: CheckCircle, number: '142', label: 'Рабочая техника', color: '#27ae60' },
    { icon: AlertTriangle, number: '14', label: 'Требует ремонта', color: '#e74c3c' }
  ];

  const recentActivities = [
    { 
      type: 'add', 
      message: 'Добавлен новый ноутбук Dell XPS 13', 
      time: '2 минуты назад',
      color: '#2ecc71'
    },
    { 
      type: 'repair', 
      message: 'Монитор Samsung отправлен в ремонт', 
      time: '15 минут назад',
      color: '#f39c12'
    },
    { 
      type: 'assign', 
      message: 'Принтер HP назначен Иванову И.И.', 
      time: '1 час назад',
      color: '#3498db'
    }
  ];

  return (
    <DashboardContainer>
      <PageHeader>
        <h1>Дашборд</h1>
        <p>Обзор состояния техники и активности в компании</p>
      </PageHeader>

      <StatsGrid>
        {stats.map((stat, index) => (
          <StatCard key={index}>
            <StatIcon $color={stat.color}>
              <stat.icon size={24} />
            </StatIcon>
            <StatContent>
              <StatNumber>{stat.number}</StatNumber>
              <StatLabel>{stat.label}</StatLabel>
            </StatContent>
          </StatCard>
        ))}
      </StatsGrid>

      <RecentActivity>
        <h2>Последняя активность</h2>
        {recentActivities.map((activity, index) => (
          <ActivityItem key={index}>
            <ActivityIcon $color={activity.color}>
              <Activity size={16} />
            </ActivityIcon>
            <ActivityContent>
              <p>{activity.message}</p>
              <ActivityTime>{activity.time}</ActivityTime>
            </ActivityContent>
          </ActivityItem>
        ))}
      </RecentActivity>
    </DashboardContainer>
  );
};

export default Dashboard;
