import styled from 'styled-components';

export const AdminContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const PageHeader = styled.div`
  margin-bottom: 30px;
  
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
  
  @media (max-width: 768px) {
    h1 {
      font-size: 24px;
    }
  }
`;

export const AdminGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 15px;
  }
`;

export const AdminCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

export const CardHeader = styled.div`
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  
  h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
  }
`;

export const CardContent = styled.div`
  padding: 20px;
`;

export const SettingItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #ecf0f1;
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

export const SettingLabel = styled.label`
  font-weight: 500;
  color: #2c3e50;
  flex: 1;
`;

export const SettingControl = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const ToggleSwitch = styled.input.attrs({ type: 'checkbox' })`
  appearance: none;
  width: 50px;
  height: 26px;
  background: #bdc3c7;
  border-radius: 13px;
  position: relative;
  cursor: pointer;
  transition: background 0.3s ease;
  
  &:checked {
    background: #27ae60;
  }
  
  &::before {
    content: '';
    position: absolute;
    width: 22px;
    height: 22px;
    background: white;
    border-radius: 50%;
    top: 2px;
    left: 2px;
    transition: transform 0.3s ease;
  }
  
  &:checked::before {
    transform: translateX(24px);
  }
`;

export const Select = styled.select`
  padding: 8px 12px;
  border: 1px solid #e1e8ed;
  border-radius: 6px;
  background: white;
  color: #2c3e50;
  font-size: 14px;
  min-width: 120px;
  
  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

export const Input = styled.input`
  padding: 8px 12px;
  border: 1px solid #e1e8ed;
  border-radius: 6px;
  background: white;
  color: #2c3e50;
  font-size: 14px;
  width: 80px;
  
  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

export const Button = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: ${props => props.size === 'small' ? '6px 12px' : '12px 20px'};
  background: ${props => props.primary ? 'linear-gradient(135deg, #3498db, #2980b9)' : 'white'};
  color: ${props => props.primary ? 'white' : '#2c3e50'};
  border: 1px solid ${props => props.primary ? 'transparent' : '#e1e8ed'};
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
  font-size: ${props => props.size === 'small' ? '12px' : '14px'};
  
  &:hover {
    transform: ${props => props.primary ? 'translateY(-2px)' : 'none'};
    box-shadow: ${props => props.primary ? '0 5px 15px rgba(52, 152, 219, 0.4)' : '0 2px 5px rgba(0, 0, 0, 0.1)'};
    background: ${props => props.primary ? 'linear-gradient(135deg, #2980b9, #1f5f8b)' : '#f8f9fa'};
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
  }
`;

export const BackupSection = styled.div`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ecf0f1;
  
  h4 {
    margin: 0 0 15px 0;
    font-size: 16px;
    font-weight: 600;
    color: #2c3e50;
  }
`;

export const BackupItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  
  span {
    color: #7f8c8d;
    font-size: 14px;
  }
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

export const BackupActions = styled.div`
  display: flex;
  gap: 8px;
`;
