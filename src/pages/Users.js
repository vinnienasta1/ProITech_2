import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus,
  Edit,
  Trash2,
  Eye,
  Mail,
  Phone
} from 'lucide-react';
import {
  UsersContainer,
  PageHeader,
  HeaderActions,
  SearchBar,
  SearchInput,
  FilterButton,
  AddUserButton,
  UsersTable,
  TableHeader,
  TableRow,
  TableCell,
  StatusBadge,
  ActionButtons,
  ActionButton,
  Pagination,
  PageButton,
  EmptyState
} from '../styles/UsersStyles';

const Users = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Моковые данные для демонстрации
  const usersData = [
    {
      id: 1,
      name: 'Иванов Иван Иванович',
      email: 'ivanov@company.com',
      phone: '+7 (999) 123-45-67',
      department: 'IT отдел',
      position: 'Разработчик',
      status: 'active',
      equipmentCount: 3,
      lastLogin: '2024-01-15'
    },
    {
      id: 2,
      name: 'Петров Петр Петрович',
      email: 'petrov@company.com',
      phone: '+7 (999) 234-56-78',
      department: 'Маркетинг',
      position: 'Менеджер',
      status: 'active',
      equipmentCount: 2,
      lastLogin: '2024-01-14'
    },
    {
      id: 3,
      name: 'Сидоров Сидор Сидорович',
      email: 'sidorov@company.com',
      phone: '+7 (999) 345-67-89',
      department: 'Бухгалтерия',
      position: 'Бухгалтер',
      status: 'inactive',
      equipmentCount: 1,
      lastLogin: '2024-01-10'
    },
    {
      id: 4,
      name: 'Козлов Константин Константинович',
      email: 'kozlov@company.com',
      phone: '+7 (999) 456-78-90',
      department: 'HR отдел',
      position: 'HR менеджер',
      status: 'active',
      equipmentCount: 2,
      lastLogin: '2024-01-15'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#27ae60';
      case 'inactive': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Активен';
      case 'inactive': return 'Неактивен';
      default: return 'Неизвестно';
    }
  };

  const filteredUsers = usersData.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentUsers = filteredUsers.slice(startIndex, endIndex);

  return (
    <UsersContainer>
      <PageHeader>
        <div>
          <h1>Пользователи</h1>
          <p>Управление пользователями компании</p>
        </div>
        <HeaderActions>
          <SearchBar>
            <Search size={20} />
            <SearchInput
              type="text"
              placeholder="Поиск по имени, email или отделу..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchBar>
          <FilterButton>
            <Filter size={20} />
            Фильтры
          </FilterButton>
          <AddUserButton>
            <Plus size={20} />
            Добавить пользователя
          </AddUserButton>
        </HeaderActions>
      </PageHeader>

      {filteredUsers.length === 0 ? (
        <EmptyState>
          <p>Пользователи не найдены</p>
        </EmptyState>
      ) : (
        <>
          <UsersTable>
            <TableHeader>
              <TableCell>Имя</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Телефон</TableCell>
              <TableCell>Отдел</TableCell>
              <TableCell>Должность</TableCell>
              <TableCell>Статус</TableCell>
              <TableCell>Техника</TableCell>
              <TableCell>Последний вход</TableCell>
              <TableCell>Действия</TableCell>
            </TableHeader>
            
            {currentUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Mail size={16} color="#3498db" />
                    {user.email}
                  </div>
                </TableCell>
                <TableCell>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={16} color="#27ae60" />
                    {user.phone}
                  </div>
                </TableCell>
                <TableCell>{user.department}</TableCell>
                <TableCell>{user.position}</TableCell>
                <TableCell>
                  <StatusBadge $color={getStatusColor(user.status)}>
                    {getStatusText(user.status)}
                  </StatusBadge>
                </TableCell>
                <TableCell>{user.equipmentCount} ед.</TableCell>
                <TableCell>{user.lastLogin}</TableCell>
                <TableCell>
                  <ActionButtons>
                    <ActionButton $color="#3498db">
                      <Eye size={16} />
                    </ActionButton>
                    <ActionButton $color="#f39c12">
                      <Edit size={16} />
                    </ActionButton>
                    <ActionButton $color="#e74c3c">
                      <Trash2 size={16} />
                    </ActionButton>
                  </ActionButtons>
                </TableCell>
              </TableRow>
            ))}
          </UsersTable>

          {totalPages > 1 && (
            <Pagination>
              <PageButton
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Назад
              </PageButton>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <PageButton
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  $active={currentPage === page}
                >
                  {page}
                </PageButton>
              ))}
              
              <PageButton
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Вперед
              </PageButton>
            </Pagination>
          )}
        </>
      )}
    </UsersContainer>
  );
};

export default Users;
