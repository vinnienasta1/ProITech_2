import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Monitor, 
  ClipboardList, 
  Users, 
  Settings,
  Plus,
  Menu,
  X
} from 'lucide-react';
import {
  SidebarContainer,
  SidebarHeader,
  Logo,
  LogoText,
  NavMenu,
  NavItem,
  NavLinkStyled,
  AddButton,
  MobileToggle,
  MobileOverlay
} from '../styles/SidebarStyles';

const Sidebar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Дашборд' },
    { path: '/equipment', icon: Monitor, label: 'Техника' },
    { path: '/inventory', icon: ClipboardList, label: 'Инвентаризация' },
    { path: '/users', icon: Users, label: 'Пользователи' },
    { path: '/admin', icon: Settings, label: 'Админка' }
  ];

  const toggleMobile = () => setIsMobileOpen(!isMobileOpen);

  return (
    <>
      <SidebarContainer $isMobileOpen={isMobileOpen}>
        <SidebarHeader>
          <Logo>
            <Monitor size={32} />
            <LogoText>IT Tracker</LogoText>
          </Logo>
        </SidebarHeader>

        <NavMenu>
          {navItems.map((item) => (
            <NavItem key={item.path}>
              <NavLinkStyled
                to={item.path}
                $isActive={location.pathname === item.path}
                onClick={() => setIsMobileOpen(false)}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </NavLinkStyled>
            </NavItem>
          ))}
        </NavMenu>

        <AddButton>
          <Plus size={20} />
          <span>Добавить технику</span>
        </AddButton>

        <MobileToggle onClick={toggleMobile}>
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </MobileToggle>
      </SidebarContainer>

      {isMobileOpen && (
        <MobileOverlay onClick={toggleMobile} />
      )}
    </>
  );
};

export default Sidebar;
