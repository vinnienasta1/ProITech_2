import styled from 'styled-components';

export const UsersContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

export const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 30px;
  gap: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
  }
  
  h1 {
    font-size: 32px;
    font-weight: 700;
    color: #2c3e50;
    margin-bottom: 8px;
  }
  
  p {
    font-size: 16px;
    color: #7f8c8d;
    margin: 0;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    gap: 10px;
  }
`;

export const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: white;
  border-radius: 8px;
  padding: 0 15px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  color: #7f8c8d;
  
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const SearchInput = styled.input`
  border: none;
  outline: none;
  padding: 12px 0 12px 10px;
  font-size: 14px;
  background: transparent;
  min-width: 300px;
  
  @media (max-width: 768px) {
    min-width: auto;
    flex: 1;
  }
  
  &::placeholder {
    color: #bdc3c7;
  }
`;

export const FilterButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: white;
  border: 1px solid #e1e8ed;
  border-radius: 8px;
  color: #2c3e50;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  
  &:hover {
    background: #f8f9fa;
    border-color: #3498db;
  }
`;

export const AddUserButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: linear-gradient(135deg, #3498db, #2980b9);
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
  }
`;

export const UsersTable = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    overflow-x: auto;
  }
`;

export const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 2fr 1.5fr 1.5fr 1.5fr 1fr 1fr 1.5fr 1fr;
  background: #f8f9fa;
  padding: 16px 20px;
  font-weight: 600;
  color: #2c3e50;
  border-bottom: 1px solid #e1e8ed;
  
  @media (max-width: 768px) {
    grid-template-columns: 2fr 2fr 1.5fr 1.5fr 1.5fr 1fr 1fr 1.5fr 1fr;
    min-width: 1000px;
  }
`;

export const TableRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 2fr 1.5fr 1.5fr 1.5fr 1fr 1fr 1.5fr 1fr;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f3f4;
  align-items: center;
  
  &:hover {
    background: #f8f9fa;
  }
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    grid-template-columns: 2fr 2fr 1.5fr 1.5fr 1.5fr 1fr 1fr 1.5fr 1fr;
    min-width: 1000px;
  }
`;

export const TableCell = styled.div`
  font-size: 14px;
  color: #2c3e50;
  display: flex;
  align-items: center;
  
  &:first-child {
    font-weight: 500;
  }
`;

export const StatusBadge = styled.span`
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  background: ${props => props.$color}20;
  color: ${props => props.$color};
  text-align: center;
`;

export const ActionButtons = styled.div`
  display: flex;
  gap: 8px;
`;

export const ActionButton = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: ${props => props.$color}20;
  color: ${props => props.$color};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.$color};
    color: white;
    transform: scale(1.1);
  }
`;

export const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
`;

export const PageButton = styled.button`
  padding: 8px 16px;
  border: 1px solid #e1e8ed;
  background: ${props => props.$active ? '#3498db' : 'white'};
  color: ${props => props.$active ? 'white' : '#2c3e50'};
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  
  &:hover:not(:disabled) {
    background: ${props => props.$active ? '#2980b9' : '#f8f9fa'};
    border-color: #3498db;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  
  p {
    font-size: 18px;
    color: #7f8c8d;
    margin: 0;
  }
`;
