import styled from 'styled-components';

export const AppContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100%;
`;

export const MainContent = styled.main`
  flex: 1;
  padding: 20px;
  background-color: #f8f9fa;
  overflow-y: auto;
  
  @media (max-width: 768px) {
    padding: 15px;
  }
`;
