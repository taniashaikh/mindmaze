import React, { useEffect, useState } from 'react';
import { IoTrash, IoCheckmarkCircle } from 'react-icons/io5';
import {
  getActiveReminders,
  getCompletedReminders,
  removeReminder,
  getTimeRemaining,
} from '../services/reminderService';
import './FavoritesReminders.css';

const Reminders = ({ user, updateUserData }) => {
  const [activeReminders, setActiveReminders] = useState([]);
  const [completedReminders, setCompletedReminders] = useState([]);
  const [showCompleted, setShowCompleted] = useState(false);

  useEffect(() => {
    if (user?.reminders) {
      setActiveReminders(getActiveReminders(user.reminders));
      setCompletedReminders(getCompletedReminders(user.reminders));
    }
  }, [user?.reminders]);

  const handleRemoveReminder = (reminderId) => {
    const updated = removeReminder(reminderId, user.reminders);
    updateUserData({ reminders: updated });
  };

  const handleCompleteReminder = (reminderId) => {
    const updated = user.reminders.map(r =>
      r.id === reminderId ? { ...r, status: 'completed', notificationSent: true } : r
    );
    updateUserData({ reminders: updated });
  };

  if (activeReminders.length === 0 && completedReminders.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔔</div>
        <h2>No Reminders Yet</h2>
        <p>Add words to your reminders to review them after 7 days!</p>
      </div>
    );
  }

  return (
    <div className="reminders-container content-container">
      <div className="container-header">
        <h2>🔔 My Reminders</h2>
        <div className="reminder-stats">
          <span className="stat-badge active">
            {activeReminders.length} Active
          </span>
          {completedReminders.length > 0 && (
            <span className="stat-badge completed">
              {completedReminders.length} Completed
            </span>
          )}
        </div>
      </div>

      {activeReminders.length > 0 && (
        <div className="reminders-section">
          <h3>Active Reminders</h3>
          <div className="reminders-list">
            {activeReminders.map((reminder) => (
              <div
                key={reminder.id}
                className="reminder-card"
              >
                <div className="reminder-header">
                  <h4>{reminder.word}</h4>
                  <div className="reminder-actions">
                    <button
                      className="complete-btn"
                      onClick={() => handleCompleteReminder(reminder.id)}
                      title="Mark as reviewed"
                    >
                      <IoCheckmarkCircle />
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveReminder(reminder.id)}
                      title="Remove reminder"
                    >
                      <IoTrash />
                    </button>
                  </div>
                </div>

                <p className="definition">{reminder.definition}</p>

                <div className="reminder-timeline">
                  <p className="time-remaining">
                    ⏰ {getTimeRemaining(reminder.dueDate)}
                  </p>
                  <p className="due-date">
                    Due: {new Date(reminder.dueDate).toLocaleDateString()}
                  </p>
                </div>

                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {completedReminders.length > 0 && (
        <div className="reminders-section">
          <h3>
            <button
              className="expand-btn"
              onClick={() => setShowCompleted(!showCompleted)}
            >
              {showCompleted ? '▼' : '▶'} Completed Reminders
            </button>
          </h3>

          {showCompleted && (
            <div className="reminders-list completed">
              {completedReminders.map((reminder) => (
                <div key={reminder.id} className="reminder-card completed">
                  <div className="reminder-header">
                    <h4>{reminder.word}</h4>
                    <button
                      className="remove-btn"
                      onClick={() => handleRemoveReminder(reminder.id)}
                      title="Remove reminder"
                    >
                      <IoTrash />
                    </button>
                  </div>
                  <p className="definition">{reminder.definition}</p>
                  <p className="completed-date">
                    ✓ Reviewed: {new Date(reminder.dueDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Reminders;
