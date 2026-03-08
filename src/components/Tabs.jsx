import React, { useState } from 'react';
import Favorites from './Favorites';
import Reminders from './Reminders';
import SuggestedToday from './SuggestedToday';
import DailyChallenges from './DailyChallenges';
import ProgressBoard from './ProgressBoard';
import QuickQuiz from './QuickQuiz';
import SearchWord from './SearchWord';
import WordDetail from './WordDetail';
import './Tabs.css';

const Tabs = ({ activeTab, setActiveTab, user, updateUserData, selectedWord, onWordSelect }) => {
  const tabs = [
    { id: 'search', label: '🔍 Search', icon: 'search' },
    { id: 'suggested', label: '✨ Suggested Today', icon: 'suggested' },
    { id: 'challenges', label: '⚡ Daily Challenges', icon: 'challenges' },
    { id: 'progress', label: '📊 Progress', icon: 'progress' },
    { id: 'favorites', label: '⭐ Favorites', icon: 'favorites' },
    { id: 'reminders', label: '🔔 Reminders', icon: 'reminders' },
    { id: 'quiz', label: '🧠 Quick Quiz', icon: 'quiz' },
  ];

  return (
    <div className="tabs-container">
      <div className="tabs-header">
        <div className="tabs-list">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tabs-content">
        {activeTab === 'search' && (
          <div className="search-wrapper">
            <SearchWord
              onWordSelect={(wordData) => {
                // Let parent (Dashboard) set the selected word for display
                if (typeof onWordSelect === 'function') {
                  onWordSelect(wordData);
                }

                // Also persist to user search history
                if (wordData) {
                  const updatedHistory = [
                    ...user.searchHistory,
                    { ...wordData, searchedAt: new Date().toISOString() },
                  ];
                  updateUserData({ searchHistory: updatedHistory });
                }
              }}
              user={user}
              updateUserData={updateUserData}
            />
            {selectedWord && (
              <WordDetail
                wordData={selectedWord}
                user={user}
                updateUserData={updateUserData}
              />
            )}
          </div>
        )}

        {activeTab === 'suggested' && (
          <SuggestedToday user={user} updateUserData={updateUserData} />
        )}

        {activeTab === 'challenges' && (
          <DailyChallenges user={user} updateUserData={updateUserData} />
        )}

        {activeTab === 'progress' && (
          <ProgressBoard user={user} />
        )}

        {activeTab === 'favorites' && (
          <Favorites user={user} updateUserData={updateUserData} />
        )}

        {activeTab === 'reminders' && (
          <Reminders user={user} updateUserData={updateUserData} />
        )}

        {activeTab === 'quiz' && (
          <QuickQuiz user={user} updateUserData={updateUserData} />
        )}
      </div>
    </div>
  );
};

export default Tabs;
