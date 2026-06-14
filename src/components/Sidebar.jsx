import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, BarChart2, Link2, Users, Settings, MessageSquare, Briefcase, Activity } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar() {
  const menuSections = [
    {
      title: 'MENU PRINCIPAL',
      items: [
        { path: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
        { path: '/qa', icon: <Activity size={18} />, label: 'Desempenho' },
        { path: '/analysis/1', icon: <FileText size={18} />, label: 'Transcrições' },
      ]
    },
    {
      title: 'OUTROS',
      items: [
        { path: '/reports', icon: <BarChart2 size={18} />, label: 'Relatórios' },
        { path: '/integrations', icon: <Link2 size={18} />, label: 'Integrações' },
      ]
    },
    {
      title: 'CONTA',
      items: [
        { path: '/account', icon: <Briefcase size={18} />, label: 'Conta' },
        { path: '/members', icon: <Users size={18} />, label: 'Membros' },
      ]
    }
  ];

  return (
    <aside className="sidebar glass-panel-dark">
      <div className="sidebar-logo">
        <div className="logo-icon"></div>
        <div className="logo-text">
          <h2>LYNN Inc.</h2>
          <span>Free Plan</span>
        </div>
        <button className="collapse-btn">«</button>
      </div>
      
      <div className="sidebar-content">
        {menuSections.map((section, idx) => (
          <div key={idx} className="sidebar-section">
            <h3 className="section-title">{section.title}</h3>
            <nav className="sidebar-nav">
              {section.items.map((item) => (
                <NavLink 
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <nav className="sidebar-nav">
          <NavLink to="/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Settings size={18} />
            <span>Configurações</span>
          </NavLink>
          <NavLink to="/feedback" className="nav-item">
            <MessageSquare size={18} />
            <span>Feedback</span>
          </NavLink>
        </nav>
        
        <div className="user-profile-bottom">
          <div className="avatar-small">
            <img src="https://i.pravatar.cc/150?img=47" alt="User" />
          </div>
          <span className="user-name">Jevline Kief</span>
          <button className="logout-icon">→</button>
        </div>
      </div>
    </aside>
  );
}
