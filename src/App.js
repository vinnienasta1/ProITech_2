import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Equipment from './pages/Equipment';
import Inventory from './pages/Inventory';
import Users from './pages/Users';
import Admin from './pages/Admin';
import { AppContainer, MainContent } from './styles/AppStyles';

function App() {
  return (
    <Router>
      <AppContainer>
        <Sidebar />
        <MainContent>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/equipment" element={<Equipment />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/users" element={<Users />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </MainContent>
      </AppContainer>
    </Router>
  );
}

export default App;
