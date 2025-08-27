import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus,
  Edit,
  Trash2,
  Eye
} from 'lucide-react';
import {
  EquipmentContainer,
  PageHeader,
  HeaderActions,
  SearchBar,
  SearchInput,
  FilterButton,
  AddEquipmentButton,
  EquipmentTable,
  TableHeader,
  TableRow,
  TableCell,
  StatusBadge,
  ActionButtons,
  ActionButton,
  Pagination,
  PageButton,
  EmptyState
} from '../styles/EquipmentStyles';

const Equipment = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Моковые данные для демонстрации
  const equipmentData = [
    {
      id: 1,
      name: 'Ноутбук Dell XPS 13',
      type: 'Ноутбук',
      serial: 'DLXPS001',
      user: 'Иванов И.И.',
      status: 'active',
      location: 'Офис 1',
      lastUpdate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Монитор Samsung 27"',
      type: 'Монитор',
      serial: 'SMS001',
      user: 'Петров П.П.',
      status: 'repair',
      location: 'Офис 2',
      lastUpdate: '2024-01-14'
    },
    {
      id: 3,
      name: 'Принтер HP LaserJet',
      type: 'Принтер',
      serial: 'HPLJ001',
      user: 'Сидоров С.С.',
      status: 'active',
      location: 'Офис 1',
      lastUpdate: '2024-01-13'
    },
    {
      id: 4,
      name: 'Сканер Canon',
      type: 'Сканер',
      serial: 'CSC001',
      user: 'Козлов К.К.',
      status: 'inactive',
      location: 'Склад',
      lastUpdate: '2024-01-12'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#27ae60';
      case 'repair': return '#f39c12';
      case 'inactive': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Работает';
      case 'repair': return 'Ремонт';
      case 'inactive': return 'Не работает';
      default: return 'Неизвестно';
    }
  };

  const filteredEquipment = equipmentData.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.serial.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.user.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredEquipment.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentEquipment = filteredEquipment.slice(startIndex, endIndex);

  return (
    <EquipmentContainer>
      <PageHeader>
        <div>
          <h1>Техника</h1>
          <p>Управление всей техникой компании</p>
        </div>
        <HeaderActions>
          <SearchBar>
            <Search size={20} />
            <SearchInput
              type="text"
              placeholder="Поиск по названию, серийному номеру или пользователю..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </SearchBar>
          <FilterButton>
            <Filter size={20} />
            Фильтры
          </FilterButton>
          <AddEquipmentButton>
            <Plus size={20} />
            Добавить технику
          </AddEquipmentButton>
        </HeaderActions>
      </PageHeader>

      {filteredEquipment.length === 0 ? (
        <EmptyState>
          <p>Техника не найдена</p>
        </EmptyState>
      ) : (
        <>
          <EquipmentTable>
            <TableHeader>
              <TableCell>Название</TableCell>
              <TableCell>Тип</TableCell>
              <TableCell>Серийный номер</TableCell>
              <TableCell>Пользователь</TableCell>
              <TableCell>Статус</TableCell>
              <TableCell>Расположение</TableCell>
              <TableCell>Последнее обновление</TableCell>
              <TableCell>Действия</TableCell>
            </TableHeader>
            
            {currentEquipment.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>{item.serial}</TableCell>
                <TableCell>{item.user}</TableCell>
                <TableCell>
                  <StatusBadge $color={getStatusColor(item.status)}>
                    {getStatusText(item.status)}
                  </StatusBadge>
                </TableCell>
                <TableCell>{item.location}</TableCell>
                <TableCell>{item.lastUpdate}</TableCell>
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
          </EquipmentTable>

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
    </EquipmentContainer>
  );
};

export default Equipment;
