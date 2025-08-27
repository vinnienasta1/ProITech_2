import styled from 'styled-components';

export const InventoryContainer = styled.div`
  max-width: 800px;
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

export const PlaceholderCard = styled.div`
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  
  @media (max-width: 768px) {
    padding: 30px 20px;
  }
`;

export const PlaceholderIcon = styled.div`
  color: #3498db;
  margin-bottom: 20px;
`;

export const PlaceholderText = styled.div`
  margin-bottom: 30px;
  
  h2 {
    font-size: 24px;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 15px;
  }
  
  p {
    font-size: 16px;
    color: #7f8c8d;
    margin: 0;
    line-height: 1.6;
  }
`;

export const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  max-width: 500px;
  margin: 0 auto;
`;

export const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #3498db;
  
  span {
    font-size: 14px;
    color: #2c3e50;
    font-weight: 500;
  }
  
  svg {
    color: #27ae60;
    flex-shrink: 0;
  }
`;
