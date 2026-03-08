# 📚 Dictionary Plus - Complete Web Application

A full-featured dictionary application built with React 18, featuring search, favorites, reminders, AI suggestions, daily challenges, quiz system, and progress tracking.

## 🎯 Features

### 1. **Authentication System**
- Entry Landing Page with Sign In & Sign Up options
- Secure sign-up with name, email, and password
- Login authentication
- Session persistence using localStorage
- Auto-redirect to dashboard for logged-in users

### 2. **Word Search & Dictionary**
- Search for any English word
- Get comprehensive word definition with:
  - Pronunciation (phonetic)
  - Audio pronunciation (playable)
  - Part of speech
  - Multiple definitions
  - Synonyms and antonyms
  - Usage examples
- Recent search history
- Search suggestions

### 3. **Favorites Management**
- Add/remove words to favorites with one click
- View all favorite words in a organized grid
- See at a glance: pronunciation, definition, synonyms
- Track date when word was added

### 4. **7-Day Reminder System**
- Set reminders for words you want to review
- **How it works:**
  - When you add a word to reminders, it's scheduled for 7 days later
  - After 7 days, you receive a browser notification
  - You can mark reminders as reviewed
  - Reminders are stored in browser's localStorage and persist across sessions
  - Active reminders show time remaining
  - Completed reminders are moved to a separate section

### 5. **AI-Powered Suggested Today**
- Get daily word suggestions based on your search history
- AI analyzes your learning patterns
- Click to learn each suggestion
- Quickly add suggested words to your favorites

### 6. **Daily Challenges**
- New word challenge set each day
- 5 words to learn per day
- Track which challenges you've completed
- Visual progress bar showing daily completion
- Dedicated meaning and example for each challenge word

### 7. **Progress Board**
- **Statistics:**
  - Total words searched
  - Favorite words count
  - Active reminders count
  - Quizzes completed
  
- **Quiz Performance:**
  - Average quiz score
  - Best score achieved
  - Recent quiz scores list
  
- **Achievements:**
  - Unlock badges for reaching milestones
  - Track which achievements you've earned
  - Motivational badges unlocked at certain thresholds

### 8. **Quick Quiz (AI-Powered)**
- **Quiz Format:**
  - 10 mixed questions per session
  - 5-minute time limit
  - Based on your search history
  - Two question types:
    - Definition → Word (What word means...?)
    - Word → Definition (What's the meaning of...?)

- **Quiz Experience:**
  - Real-time timer with warning when time is low
  - Progress indicator showing current question
  - Navigate between questions
  - Prevents accidental early submission

- **Results & Analytics:**
  - Overall percentage score
  - Correct vs. Incorrect answers breakdown
  - Detailed review of each question with:
    - Your answer vs. Correct answer
    - Meaning/definition for each
  - Score is automatically saved to your progress board
  - Take quiz again to improve your score

## 🚀 How to Use

### Getting Started
1. Navigate to the landing page
2. Click "Create Account" or "Sign In"
3. Fill in your details and sign up
4. You'll be automatically logged in and redirected to the dashboard

### Searching Words
1. Go to the "🔍 Search" section
2. Type a word in the search box
3. Press Enter or click the search button
4. View the complete definition with pronunciation and synonyms

### Managing Favorites
1. While viewing a word, click the **Heart (❤️)** icon to add to favorites
2. Go to **⭐ Favorites** tab to see all saved words
3. Click trash icon to remove from favorites

### Setting Reminders
1. While viewing a word, click the **Bell (🔔)** icon
2. Confirm that you want to set a 7-day reminder
3. You'll receive a browser notification after 7 days
4. Go to **🔔 Reminders** tab to see all active reminders with countdown
5. Mark as reviewed or delete reminders as needed

### Using Daily Challenges
1. Go to **⚡ Daily Challenges** tab
2. Click on any word card to view details
3. Word meanings are shown with examples
4. Progress bar shows how many challenges you've completed today
5. The same 5 challenges reset daily

### Viewing Suggestions
1. Go to **✨ Suggested Today** tab
2. See AI-recommended words based on your search history
3. Click "Learn" to see the full definition
4. Save to favorites directly from suggestions

### Taking the Quiz
1. Go to **🧠 Quick Quiz** tab
2. Click "Start Quiz" to begin
3. Read each question carefully
4. Select your answer by clicking an option
5. Navigate between questions using Previous/Next buttons
6. When finished, click "Finish Quiz"
7. View your results and detailed review
8. Take the quiz again to improve your score

### Checking Progress
1. Go to **📊 Progress** tab
2. See your overall statistics
3. Check your quiz performance and scores
4. View which badges/achievements you've unlocked

## 🔔 Important Notes About Reminders

### Browser Notifications
- The app requires permission to show notifications
- You'll be asked for notification permission on first reminder
- **Allow notifications** to receive 7-day reminders

### How Reminders Work
1. When you add a word to reminders, it's stored locally
2. A timer is set for exactly 7 days
3. After 7 days, a browser notification appears
4. The notification includes the word and its definition
5. Reminders persist even if you close the app
6. Go to Reminders tab to see when each reminder is due

### Reminder Management
- **Active Reminders**: Words waiting for the 7-day mark
- **Completed Reminders**: Words you've been notified about
- You can manually mark reminders as reviewed
- You can delete any reminder at any time

## 📊 Quiz Scoring System

### How Answers Are Evaluated
- Each question has one correct answer
- Your selection is compared to the correct answer
- Score = (Correct Answers / Total Questions) × 100

### Question Mix
- 60% Definition-to-Word questions (What word means...?)
- 40% Word-to-Definition questions (What's the meaning of...?)
- Questions are randomized and shuffled
- Options for multiple choice are randomized

### Score Tracking
- Every quiz is saved with:
  - Score percentage
  - Timestamp
  - Detailed results for each question
- Historical scores are shown in Progress Board
- Average score calculated from all quizzes

## 💾 Data Storage

### What's Stored?
All data is stored locally in your browser using **localStorage**:
- User account (name, email, password)
- Search history
- Favorite words
- Reminders with 7-day timesetting
- Quiz scores and results
- Daily challenge completion

### Data Privacy
- All data stays on your device
- No server upload
- No cloud synchronization
- Data persists until you clear browser localStorage
- Reminders work even if you close the app

## 🎨 User Interface

### Responsive Design
- Works on desktop, tablet, and mobile
- Adapts to different screen sizes
- Touch-friendly buttons and interactive elements
- Dark/light theme compatible

### Navigation
- Tab-based interface for easy section switching
- Quick access to all features
- Clear visual indicators for current section
- Smooth animations and transitions

## 🔧 Technical Details

### Built With
- **React 18**: Modern UI framework
- **React Router**: Navigation and routing
- **Vite**: Fast build tool and dev server
- **Free Dictionary API**: Word definitions and data
- **Browser APIs**:
  - localStorage: Data persistence
  - Notification API: Reminder notifications
  - Audio API: Pronunciation playback

### Performance Features
- Lazy loading of word details
- Cached search results
- Optimized component rendering
- Fast API calls with error handling

## ⚙️ Settings & Customization

### Browser Settings
- Enable notifications for reminders
- Allow localStorage access
- Audio playback for pronunciations

### App Settings
You can easily modify:
- Quiz duration (currently 5 minutes)
- Number of quiz questions (currently 10)
- Reminder duration (currently 7 days)
- Number of daily challenges (currently 5)

To change these, edit the service files:
- `src/services/dictionaryService.js`
- `src/services/reminderService.js`

## 🆘 Troubleshooting

### Reminders Not Working
1. **Notifications not permitted**: Go to browser settings and allow notifications
2. **App closed**: Reminders work even if app is closed
3. **Check time**: Ensure 7 days have actually passed

### Words Not Found
- The app uses the Free Dictionary API
- Some uncommon words may not be available
- Try alternative spellings or check word availability

### Quiz Not Saving Scores
- Ensure localStorage is enabled in your browser
- Check if browser has enough storage space
- Clear browser cache if needed

## 🚀 Future Enhancements

Possible improvements:
- Multi-language support
- Spaced repetition algorithm
- Voice search feature
- Custom word lists
- Multiplayer quiz mode
- Leaderboard system
- Dark mode theme
- Export progress reports

## 📞 Support

For issues or suggestions:
1. Check the troubleshooting section
2. Review the localStorage data
3. Clear cache and refresh the page
4. Check browser console for errors

---

**Happy Learning! 🎓**

Start with the search feature, build your favorites, set reminders for words you want to remember, and challenge yourself with the daily quiz to become a vocabulary master!
