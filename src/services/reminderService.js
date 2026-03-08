// Reminders Service - Handles 7-day notifications
import { v4 as uuidv4 } from 'uuid';

// Request notification permission from user
const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
};

// Send browser notification
const sendNotification = (title, options = {}) => {
  if (Notification.permission === 'granted') {
    new Notification(title, {
      icon: '/favicon.ico',
      ...options,
    });
  }
};

// Add word to reminders with 7-day timer
const addReminder = (word, definition, existingReminders = []) => {
  const reminder = {
    id: uuidv4(),
    word,
    definition,
    addedAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    notificationSent: false,
    status: 'active',
  };

  const updatedReminders = [...existingReminders, reminder];
  
  // Schedule notification
  scheduleReminder(reminder);
  
  return updatedReminders;
};

// Schedule reminder notification for 7 days later
const scheduleReminder = (reminder) => {
  const now = new Date();
  const dueDate = new Date(reminder.dueDate);
  const timeUntilDue = dueDate.getTime() - now.getTime();

  if (timeUntilDue > 0) {
    // Set timeout for 7 days
    setTimeout(() => {
      sendNotification(`Dictionary Reminder: ${reminder.word}`, {
        body: `You added "${reminder.word}" 7 days ago. Its definition: ${reminder.definition}`,
        tag: `reminder-${reminder.id}`,
        requireInteraction: true,
      });

      // Mark as notified in localStorage
      const userData = JSON.parse(localStorage.getItem('dictionaryUser'));
      const updatedReminders = userData.reminders.map(r =>
        r.id === reminder.id ? { ...r, notificationSent: true } : r
      );
      userData.reminders = updatedReminders;
      localStorage.setItem('dictionaryUser', JSON.stringify(userData));
    }, timeUntilDue);
  }
};

// Check and reschedule reminders on app load
const initializeReminders = (reminders) => {
  reminders.forEach((reminder) => {
    if (!reminder.notificationSent) {
      scheduleReminder(reminder);
    }
  });
};

// Remove reminder
const removeReminder = (reminderId, reminders) => {
  return reminders.filter(r => r.id !== reminderId);
};

// Update reminder status
const updateReminderStatus = (reminderId, status, reminders) => {
  return reminders.map(r =>
    r.id === reminderId ? { ...r, status } : r
  );
};

// Get active reminders
const getActiveReminders = (reminders) => {
  return reminders.filter(r => r.status === 'active' && !r.notificationSent);
};

// Get upcoming reminders (within next 24 hours)
const getUpcomingReminders = (reminders) => {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  return reminders.filter((r) => {
    const dueDate = new Date(r.dueDate);
    return r.status === 'active' && dueDate <= tomorrow && dueDate >= now;
  });
};

// Get completed reminders (notification already sent)
const getCompletedReminders = (reminders) => {
  return reminders.filter(r => r.notificationSent);
};

// Format remainder time left
const getTimeRemaining = (dueDate) => {
  const now = new Date();
  const due = new Date(dueDate);
  const diff = due.getTime() - now.getTime();

  if (diff <= 0) {
    return 'Due now';
  }

  const days = Math.floor(diff / (24 * 60 * 60 * 1000));
  const hours = Math.floor((diff / (60 * 60 * 1000)) % 24);
  const minutes = Math.floor((diff / (60 * 1000)) % 60);

  if (days > 0) {
    return `${days}d ${hours}h remaining`;
  } else if (hours > 0) {
    return `${hours}h ${minutes}m remaining`;
  } else {
    return `${minutes}m remaining`;
  }
};

export {
  requestNotificationPermission,
  sendNotification,
  addReminder,
  scheduleReminder,
  initializeReminders,
  removeReminder,
  updateReminderStatus,
  getActiveReminders,
  getUpcomingReminders,
  getCompletedReminders,
  getTimeRemaining,
};
