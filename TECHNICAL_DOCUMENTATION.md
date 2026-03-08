# Technical Documentation - Reminders & Quiz System

## 🔔 7-Day Reminder System - How It Works

### Architecture Overview

```
User Input (Add to Reminders)
    ↓
Create Reminder Object
    ↓
Schedule JavaScript setTimeout (7 days)
    ↓
Store in localStorage
    ↓
After 7 days → Browser Notification
    ↓
Mark as Completed
```

### 1. Reminder Object Structure

```javascript
{
  id: "uuid-string",                    // Unique identifier
  word: "serendipity",                  // The word
  definition: "finding something good...", // Short definition
  addedAt: "2026-02-15T12:00:00Z",      // When added (ISO string)
  dueDate: "2026-02-22T12:00:00Z",      // 7 days from now
  notificationSent: false,              // Has notification been sent?
  status: "active"                      // "active" or "completed"
}
```

### 2. How Reminders Are Created

When user clicks the Bell icon (🔔):

```javascript
// File: src/services/reminderService.js

const addReminder = (word, definition, existingReminders = []) => {
  const reminder = {
    id: uuidv4(),
    word,
    definition,
    addedAt: new Date().toISOString(),
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    // 7 * 24 * 60 * 60 * 1000 = 7 days in milliseconds
    notificationSent: false,
    status: 'active',
  };
  
  // Store reminders in localStorage
  const updatedReminders = [...existingReminders, reminder];
  localStorage.setItem('dictionaryUser', JSON.stringify(userData));
  
  // Schedule the notification
  scheduleReminder(reminder);
  
  return updatedReminders;
};
```

### 3. How Scheduling Works

```javascript
const scheduleReminder = (reminder) => {
  const now = new Date();
  const dueDate = new Date(reminder.dueDate);
  const timeUntilDue = dueDate.getTime() - now.getTime();

  if (timeUntilDue > 0) {
    setTimeout(() => {
      // After 7 days, send notification
      sendNotification(`Dictionary Reminder: ${reminder.word}`, {
        body: `You added "${reminder.word}" 7 days ago...`,
        tag: `reminder-${reminder.id}`,
        requireInteraction: true,
      });
      
      // Mark as notified in localStorage
      updateReminderStatus(reminder.id, 'notified');
    }, timeUntilDue);
  }
};
```

### 4. Browser Notification API

```javascript
const sendNotification = (title, options = {}) => {
  if (Notification.permission === 'granted') {
    new Notification(title, {
      icon: '/favicon.ico',
      requireInteraction: true, // User must click to dismiss
      ...options,
    });
  }
};
```

### 5. Data Persistence

**Where data is stored**: Browser's `localStorage`

```javascript
// Reminders are part of user data:
localStorage.setItem('dictionaryUser', JSON.stringify({
  id: "user-id",
  name: "John",
  email: "john@example.com",
  searchHistory: [...],
  favorites: [...],
  reminders: [        // Array of reminder objects
    {
      id: "rem-1",
      word: "serendipity",
      definition: "...",
      dueDate: "2026-02-22T...",
      notificationSent: false,
      status: "active"
    },
    ...
  ],
  quizScores: [...]
}));
```

### 6. Key Points About Reminders

| Aspect | Details |
|--------|---------|
| **Duration** | 7 days = 604,800,000 milliseconds |
| **Storage** | localStorage (persists across sessions) |
| **Timer Type** | JavaScript `setTimeout` |
| **Notification** | Browser Notification API |
| **Persistence | Works even after browser closes |
| **Limits** | Browser storage limits (~5-10MB) |
| **Limitation** | Timers don't persist across browser restart |

### 7. Handling Reminders on App Load

When user opens the app again:

```javascript
// File: src/pages/Dashboard.jsx

useEffect(() => {
  // On component mount
  if (user?.reminders) {
    // Reinitialize reminders that haven't been notified yet
    reminders.forEach((reminder) => {
      if (!reminder.notificationSent) {
        scheduleReminder(reminder);
      }
    });
  }
}, [user]);
```

### 8. Customizing Reminder Duration

To change from 7 days to a different duration:

**File: `src/services/reminderService.js`** (line ~65)

```javascript
// Current (7 days):
const dueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

// Change to 3 days:
const dueDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

// Change to 1 day:
const dueDate = new Date(Date.now() + 1 * 24 * 60 * 60 * 1000);

// Change to 1 hour (for testing):
const dueDate = new Date(Date.now() + 60 * 60 * 1000);
```

---

## 🧠 Quick Quiz System - Architecture

### Quiz Flow Diagram

```
User Clicks "Start Quiz"
    ↓
Generate 10 Questions
    ↓
Start 5-Minute Timer
    ↓
Display Questions One by One
    ↓
User Selects Answers
    ↓
Timer Ends OR User Clicks "Finish"
    ↓
Calculate Score
    ↓
Save to User Data
    ↓
Display Results & Review
```

### 1. Question Generation

**File: `src/services/dictionaryService.js`**

```javascript
const generateQuizQuestions = (searchHistory) => {
  // If user has search history, use it
  // Otherwise, use default words
  
  const questions = [];
  
  // 60% Definition-to-Word questions (6 questions)
  const defQuestions = generateDefinitionQuestions(
    searchHistory,
    allWords
  ).slice(0, 6);
  
  // 40% Word-to-Definition questions (4 questions)
  const wordQuestions = generateWordQuestions(
    searchHistory
  ).slice(0, 4);
  
  return [...defQuestions, ...wordQuestions].slice(0, 10);
};
```

### 2. Question Types

#### Type A: Definition → Word
```javascript
{
  id: Math.random(),
  type: 'definition-to-word',
  question: 'What word means: "Finding something good by chance"?',
  correctAnswer: 'serendipity',
  options: ['serendipity', 'nostalgia', 'ephemeral', 'paradigm'],
  meaning: 'Finding something good by chance',
}
```

#### Type B: Word → Definition
```javascript
{
  id: Math.random(),
  type: 'word-to-definition',
  question: 'What is the meaning of "ephemeral"?',
  correctAnswer: 'Lasting for a very short time',
  options: [
    'Lasting for a very short time',
    'Kind and generous',
    'Present everywhere',
    'Typical example'
  ],
}
```

### 3. Quiz State Management

```javascript
// File: src/components/QuickQuiz.jsx

const [quizState, setQuizState] = useState('ready');
// Three states: 'ready' | 'running' | 'finished'

const [questions, setQuestions] = useState([]);
// Array of 10 question objects

const [answers, setAnswers] = useState([]);
// User's selected answers: [answer1, answer2, ..., answer10]
// null if not answered, string if answered

const [timeLeft, setTimeLeft] = useState(0);
// Seconds remaining (0 to 300)

const [quizResult, setQuizResult] = useState(null);
// Scoring result object
```

### 4. Timer Implementation

```javascript
// 5 minutes in seconds
const QUIZ_DURATION = 5 * 60; // 300 seconds

useEffect(() => {
  if (quizState !== 'running') return;

  const timer = setInterval(() => {
    setTimeLeft(prev => {
      if (prev <= 1) {
        finishQuiz(); // Auto-finish when time's up
        return 0;
      }
      return prev - 1;
    });
  }, 1000); // Update every 1000ms

  return () => clearInterval(timer);
}, [quizState]);
```

### 5. Answer Tracking

```javascript
const handleAnswer = (answer) => {
  const newAnswers = [...answers];
  newAnswers[currentQuestion] = answer; // Mark answer
  setAnswers(newAnswers);

  // Auto-advance to next question
  if (currentQuestion < questions.length - 1) {
    setCurrentQuestion(currentQuestion + 1);
  }
};

// Example answers array after answering 3 questions:
// ['serendipity', null, 'ephemeral', null, null, null, null, null, null, null]
```

### 6. Score Calculation

```javascript
const calculateQuizScore = (questions, answers) => {
  let correctCount = 0;
  const results = [];

  questions.forEach((question, index) => {
    const userAnswer = answers[index];
    const isCorrect = userAnswer === question.correctAnswer;

    if (isCorrect) correctCount++;

    results.push({
      question: question.question,
      type: question.type,
      userAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
      meaning: question.meaning || question.options[0],
    });
  });

  return {
    score: Math.round((correctCount / questions.length) * 100),
    correctCount,
    totalCount: questions.length,
    percentage: Math.round((correctCount / questions.length) * 100),
    results,
    timestamp: new Date().toISOString(),
  };
};
```

### 7. Score Object Structure

```javascript
{
  score: 70,                    // 0-100 percentage
  correctCount: 7,              // Number correct (0-10)
  totalCount: 10,               // Total questions
  percentage: 70,               // Same as score
  results: [
    {
      question: "What word means...",
      type: "definition-to-word",
      userAnswer: "selected option",
      correctAnswer: "correct option",
      isCorrect: true/false,
      meaning: "definition for learning"
    },
    ...
  ],
  timestamp: "2026-02-15T12:46:00Z"
}
```

### 8. Saving Scores

```javascript
// When quiz finishes:
const updatedScores = [
  ...(user.quizScores || []),
  quizResult,  // New score
];
updateUserData({ quizScores: updatedScores });

// User data in localStorage now includes:
{
  ...userData,
  quizScores: [
    { score: 70, correctCount: 7, ... },
    { score: 85, correctCount: 8, ... },
    { score: 60, correctCount: 6, ... },
  ]
}
```

### 9. Customizing Quiz Parameters

**File: `src/components/QuickQuiz.jsx`**

```javascript
// Current settings:
const QUIZ_DURATION = 5 * 60;  // 5 minutes in seconds

// To change duration:
const QUIZ_DURATION = 10 * 60; // 10 minutes
const QUIZ_DURATION = 3 * 60;  // 3 minutes
const QUIZ_DURATION = 60;      // 1 minute (hard mode!)
```

**File: `src/services/dictionaryService.js`**

```javascript
// Number of questions (line ~150):
return [...definitionQuestions, ...wordQuestions].slice(0, 10);
// Change 10 to different number:
return [...definitionQuestions, ...wordQuestions].slice(0, 20); // 20 questions

// Ratio of question types:
.slice(0, 6);  // 6 definition-to-word questions
.slice(0, 4);  // 4 word-to-definition questions
// Change ratio:
.slice(0, 8);  // 8 definition-to-word
.slice(0, 2);  // 2 word-to-definition
```

---

## 📊 Data Flow Diagram

### Reminder Flow
```
AddButton 
  → WordDetail.jsx 
    → handleAddReminder() 
      → addReminder() (service) 
        → scheduleReminder() 
        → updateUserData() 
          → localStorage
```

### Quiz Flow
```
StartButton 
  → QuickQuiz.jsx 
    → generateQuizQuestions() (service) 
      → displayQuestion (UI) 
        → handleAnswer() 
          → finishQuiz() 
            → calculateQuizScore() (service) 
              → updateUserData() 
                → localStorage
```

---

## 🔧 Debugging Tips

### Check Reminder Status
```javascript
// In browser console:
const user = JSON.parse(localStorage.getItem('dictionaryUser'));
console.log(user.reminders); // See all reminders
```

### Check Quiz Scores
```javascript
const user = JSON.parse(localStorage.getItem('dictionaryUser'));
console.log(user.quizScores); // See all quiz scores
```

### Manually Trigger Notification (for testing)
```javascript
// In browser console:
new Notification("Test Title", {
  body: "This is a test notification",
  icon: "/favicon.ico"
});
```

### Test Reminder without 7-day wait (for testing only)
Edit `src/services/reminderService.js` line 65:
```javascript
// Change from:
dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),

// To (10 seconds for testing):
dueDate: new Date(Date.now() + 10 * 1000).toISOString(),
```

---

## 🐛 Known Limitations

1. **Timers reset on browser restart**: setTimeout doesn't persist
   - **Solution**: Reminders are rescheduled on app load using stored dueDate

2. **localStorage limits**: ~5-10MB max
   - **Limitation**: Can store ~1000 words max

3. **Notifications require user action**: Most browsers require notification permission first

4. **Quiz questions limited to predefined words**: Used Free Dictionary API
   - **Improvement**: Add more words to default pool

5. **No sync across devices**: Data is local only
   - **Improvement**: Could add cloud sync in future

---

## 🚀 Future Enhancements

1. **Spaced Repetition Algorithm**: 
   - Adjust reminder times based on answer correctness
   
2. **Adaptive Quiz:**
   - Difficulty increases/decreases based on performance
   
3. **Backend Integration:**
   - Sync data across devices
   - Persistent user accounts with real authentication
   
4. **Machine Learning:**
   - Better suggestion algorithm
   - Predict weak vocabulary areas

---

**End of Technical Documentation**
