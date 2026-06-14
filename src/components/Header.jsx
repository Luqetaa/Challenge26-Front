import React from 'react';
import { Bell, Search, Plus, Download } from 'lucide-react';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-search-container">
        <div className="header-search">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search" />
          <span className="search-shortcut">F ⌘</span>
        </div>
      </div>
      
      <div className="header-actions">
        <div className="avatar-group">
          <img src="https://i.pravatar.cc/150?img=32" alt="A1" className="avatar-small overlap" />
          <img src="https://i.pravatar.cc/150?img=12" alt="A2" className="avatar-small overlap" />
          <img src="https://i.pravatar.cc/150?img=5" alt="A3" className="avatar-small overlap" />
        </div>
        
        <button className="btn-icon-outline">
          <Plus size={18} />
        </button>
        
        <div className="notification-bell btn-icon-outline">
          <Bell size={18} />
          <span className="badge"></span>
        </div>
        
        <button className="btn-lynn">
          Export <Download size={16} style={{marginLeft: '0.5rem'}} />
        </button>
      </div>
    </header>
  );
}
