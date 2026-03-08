import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import SearchWord from '../components/SearchWord';
import WordDetail from '../components/WordDetail';
import Tabs from '../components/Tabs';
import ProgressBoard from '../components/ProgressBoard';
import { IoLogOut, IoChevronBack, IoChevronForward } from 'react-icons/io5';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout, updateUserData } = useAuth();
  const [selectedWord, setSelectedWord] = useState(null);
  const [activeTab, setActiveTab] = useState('search');
  const [searchLoading, setSearchLoading] = useState(false);
  const [sideCollapsed, setSideCollapsed] = useState(false);

  useEffect(() => {
    // Initialize reminders on app load
    if (user?.reminders) {
      // Reminders are scheduled automatically by the reminder service
    }
  }, [user]);

  const handleWordSelect = (wordData) => {
    setSelectedWord(wordData);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      window.location.href = '/';
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>🧭 MINDMAZE PLUS</h1>
          <p>Welcome, {user?.name}!</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          <IoLogOut /> Logout
        </button>
      </header>

      <div className="dashboard-content">
        <div className="main-column">
          <Tabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            user={user}
            updateUserData={updateUserData}
            selectedWord={selectedWord}
            onWordSelect={handleWordSelect}
          />
        </div>

        <aside className={`side-column ${sideCollapsed ? 'collapsed' : ''}`}>
          <button
            className={`collapse-toggle ${sideCollapsed ? 'collapsed' : ''}`}
            onClick={() => setSideCollapsed(prev => !prev)}
            aria-label={sideCollapsed ? 'Expand scoreboard' : 'Collapse scoreboard'}
            title={sideCollapsed ? 'Expand' : 'Collapse'}
          >
            {sideCollapsed ? <IoChevronForward size={18} /> : <IoChevronBack size={18} />}
          </button>

          <ProgressBoard user={user} />
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
