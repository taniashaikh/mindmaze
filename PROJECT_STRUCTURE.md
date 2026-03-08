# Project Structure & Extension Guide

## 📁 Complete File Structure

```
/workspaces/codespaces-react/
├── src/
│   ├── pages/                          # Page components (full page views)
│   │   ├── Entry.jsx                   # Landing page
│   │   ├── SignUp.jsx                  # Sign up form
│   │   ├── Login.jsx                   # Login form
│   │   ├── Dashboard.jsx               # Main dashboard (after login)
│   │   ├── AuthPages.css               # Styles for auth pages
│   │   └── Dashboard.css               # Dashboard styles
│   │
│   ├── components/                     # Reusable components
│   │   ├── SearchWord.jsx              # Word search feature
│   │   ├── SearchWord.css
│   │   ├── WordDetail.jsx              # Display word details
│   │   ├── WordDetail.css
│   │   ├── Tabs.jsx                    # Tab navigation
│   │   ├── Tabs.css
│   │   ├── Favorites.jsx               # Favorites management
│   │   ├── Reminders.jsx               # Reminders management
│   │   ├── FavoritesReminders.css      # Shared styles
│   │   ├── SuggestedToday.jsx          # AI suggestions
│   │   ├── SuggestedToday.css
│   │   ├── DailyChallenges.jsx         # Daily word challenges
│   │   ├── ProgressBoard.jsx           # Statistics board
│   │   ├── ProgressBoard.css
│   │   ├── QuickQuiz.jsx               # Quiz game
│   │   └── QuickQuiz.css
│   │
│   ├── context/                        # Global state management
│   │   └── AuthContext.jsx             # User authentication context
│   │
│   ├── services/                       # Business logic & API calls
│   │   ├── dictionaryService.js        # Dictionary API, quiz logic
│   │   └── reminderService.js          # Reminder scheduling logic
│   │
│   ├── App.jsx                         # Main app with routing
│   ├── App.css                         # Global styles
│   ├── index.jsx                       # React entry point
│   ├── index.css                       # Global CSS
│   └── ...other files
│
├── public/                             # Static files
│   ├── favicon.ico
│   ├── manifest.json
│   └── robots.txt
│
├── package.json                        # Dependencies & scripts
├── vite.config.js                      # Vite configuration
├── jsconfig.json                       # JavaScript config
│
├── README.md                           # Project README
├── README_DICTIONARY_APP.md            # Main documentation
├── QUICK_START_GUIDE.md                # User guide
├── TECHNICAL_DOCUMENTATION.md          # Tech details
└── this file                           # Structure guide
```

## 🎯 Component Responsibilities

### Pages (Full Screen Views)
- `Entry.jsx` - Landing page with feature showcase
- `SignUp.jsx` - User registration form
- `Login.jsx` - User login form
- `Dashboard.jsx` - Main app hub after login

### Components (Specific Features)
- `SearchWord.jsx` - Search input and recent searches
- `WordDetail.jsx` - Display word info, favorites, reminders
- `Tabs.jsx` - Tab navigation between features
- `Favorites.jsx` - Grid view of favorite words
- `Reminders.jsx` - Reminder management with countdown
- `SuggestedToday.jsx` - AI-generated word suggestions
- `DailyChallenges.jsx` - 5 daily word challenges
- `ProgressBoard.jsx` - Statistics and achievements
- `QuickQuiz.jsx` - 10-question vocabulary quiz

### Context (Global State)
- `AuthContext.jsx` - User data, authentication state

### Services (Business Logic)
- `dictionaryService.js` - All dictionary and quiz logic
- `reminderService.js` - Reminder scheduling and notifications

---

## 🔄 Data Flow

```
AuthContext (User Data)
    ↓
SearchWord → WordDetail
    ↓
updateUserData() → localStorage
    ↓
Favorites, Reminders, Suggestions, Challenges, Quiz all read from user data
```

### User Data Structure
```javascript
{
  id: "unique-id",
  name: "User Name",
  email: "email@example.com",
  password: "hashed-password",
  
  // Search history for quiz & suggestions
  searchHistory: [
    { word: "serendipity", definitions: [...], searchedAt: "..." },
    ...
  ],
  
  // Favorite words
  favorites: [
    { word: "ephemeral", definitions: [...], addedAt: "..." },
    ...
  ],
  
  // 7-day reminders
  reminders: [
    { word: "paradigm", dueDate: "...", status: "active", ... },
    ...
  ],
  
  // Quiz scores
  quizScores: [
    { score: 70, results: [...], timestamp: "..." },
    ...
  ],
  
  createdAt: "timestamp"
}
```

---

## 🛠️ How to Extend Features

### Add a New Page

1. **Create the page component:**
```javascript
// src/pages/NewPage.jsx
import React from 'react';
import './NewPage.css';

const NewPage = () => {
  return (
    <div className="new-page">
      <h1>New Page</h1>
    </div>
  );
};

export default NewPage;
```

2. **Add route to App.jsx:**
```javascript
<Route path="/newpage" element={<NewPage />} />
```

3. **Add navigation button:**
Add to tabs in Dashboard or create menu

### Add a New Feature to Tabs

1. **Create the component:**
```javascript
// src/components/NewFeature.jsx
const NewFeature = ({ user, updateUserData }) => {
  // Your feature logic here
  return <div>Feature content</div>;
};
export default NewFeature;
```

2. **Add to Tabs.jsx:**
```javascript
// In tabs array:
{ id: 'newfeature', label: '🎯 New Feature', icon: 'new' }

// In content:
{activeTab === 'newfeature' && (
  <NewFeature user={user} updateUserData={updateUserData} />
)}
```

### Modify Quiz Parameters

**File: `src/components/QuickQuiz.jsx`**
```javascript
// Change timer duration
const QUIZ_DURATION = 10 * 60; // 10 minutes instead of 5
```

**File: `src/services/dictionaryService.js`**
```javascript
// Change number of questions
.slice(0, 20); // 20 questions instead of 10

// Change question ratio
.slice(0, 8);  // 8 definition-to-word
.slice(0, 2);  // 2 word-to-definition
```

### Customize Reminder Duration

**File: `src/services/reminderService.js` (line 65)**
```javascript
// Change from 7 days to 3 days
dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
```

### Add More Default Words

**File: `src/services/dictionaryService.js`**
```javascript
// Add to the wordDefs object:
const wordDefs = {
  serendipity: 'Finding something good by chance',
  ephemeral: 'Lasting for a very short time',
  // ADD MORE HERE:
  mundane: 'Ordinary or lacking interest',
  voracious: 'Wanting a lot of food or knowledge',
  // ... more words
};
```

### Connect to Real Backend

**Replace localStorage with API calls:**

```javascript
// In AuthContext.jsx, replace:
localStorage.setItem('dictionaryUser', JSON.stringify(newUser));
setUser(newUser);

// With:
const response = await fetch('/api/users/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(newUser)
});
const userData = await response.json();
setUser(userData);
```

### Add Dark Mode

1. **Add theme state to AuthContext**
2. **Create theme CSS file**
3. **Toggle button in Dashboard header**
4. **Apply theme class to App**

---

## 📦 Dependencies Explanation

| Package | Purpose |
|---------|---------|
| `react` | UI framework |
| `react-dom` | React rendering |
| `react-router-dom` | Page routing & navigation |
| `axios` | API calls (currently not used, can be added) |
| `react-icons` | Icon library |
| `uuid` | Generate unique IDs |

---

## 🔌 API Integration Opportunities

### Current Setup
- Uses **Free Dictionary API** (free, no authentication needed)
- All data stored locally in browser

### Adding Backend API

1. **Replace dictionaryService with API calls:**
```javascript
// Current (local service)
const searchWord = async (word) => {
  const response = await axios.get(`https://api.dictionaryapi.dev/..`);
  // Returns word definition
};

// With backend:
const searchWord = async (word) => {
  const response = await axios.get(`http://yourserver.com/api/words/${word}`);
  // Your backend returns cached definitions
};
```

2. **Move user data to database:**
```javascript
// Instead of localStorage:
const saveUserData = async (userData) => {
  const response = await axios.post('/api/users/save', userData);
  return response.data;
};
```

3. **Add user authentication:**
```javascript
const login = async (email, password) => {
  const response = await axios.post('/api/auth/login', {email, password});
  const token = response.data.token;
  localStorage.setItem('authToken', token);
  return response.data.user;
};
```

---

## 🧪 Testing Structure

### Unit Testing (Jest + React Testing Library)

```javascript
// Example test file: SearchWord.test.jsx
import { render, screen } from '@testing-library/react';
import SearchWord from '../components/SearchWord';

test('renders search input', () => {
  render(<SearchWord onWordSelect={() => {}} user={{}} />);
  const input = screen.getByPlaceholderText('Enter a word...');
  expect(input).toBeInTheDocument();
});
```

### To run tests:
```bash
npm test
```

---

## 📈 Performance Optimization

### Current Optimizations
- Lazy loading of word details
- Cached API responses
- Minimal re-renders with React hooks

### Future Optimizations
1. **Code splitting**: Lazy load components
```javascript
const QuickQuiz = React.lazy(() => import('./components/QuickQuiz'));
```

2. **Memoization**: Prevent unnecessary renders
```javascript
const WordDetail = React.memo(({wordData}) => {...});
```

3. **Service Worker**: Cache API responses
```javascript
// For PWA features
```

---

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Output
- Static files in `dist/` folder
- Ready to deploy to Netlify, Vercel, GitHub Pages

### Environment Variables
Create `.env` file:
```
VITE_API_URL=https://api.example.com
VITE_APP_NAME=Dictionary Plus
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 📝 Common Tasks

### Debug User Data
```javascript
// In browser console:
console.log(JSON.parse(localStorage.getItem('dictionaryUser')));
```

### Clear All Data
```javascript
// In browser console:
localStorage.clear();
window.location.reload();
```

### Add Console Logging
```javascript
// In any component:
useEffect(() => {
  console.log('Current user:', user);
}, [user]);
```

### Check Network Requests
1. Open DevTools (F12)
2. Go to Network tab
3. Perform actions
4. See API calls to dictionaryapi.dev

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Free Dictionary API](https://dictionaryapi.dev)
- [MDN Web Docs](https://developer.mozilla.org)
- [JavaScript Tutorials](https://javascript.info)

---

## 🎓 Next Steps for Learning

1. **Understand the flow**: Read App.jsx and Dashboard.jsx
2. **Modify styles**: Edit .css files to customize appearance
3. **Add features**: Create new components following the pattern
4. **Connect backend**: Move from localStorage to API
5. **Deploy**: Push to GitHub and deploy to production

---

**Happy Coding! 🚀**

Feel free to fork, modify, and extend this project for your needs!
