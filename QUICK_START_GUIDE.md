# Dictionary Plus - Quick Start Guide

## First Time Setup

### Step 1: Create Your Account
1. Open the app at `http://localhost:3001`
2. Click **"Create Account"**
3. Enter your details:
   - Full Name
   - Email Address
   - Password (min 6 characters)
   - Confirm Password
4. Click **"Sign Up"**
5. You're automatically logged in!

### Step 2: Explore Your Dashboard
Once logged in, you'll see the main dashboard with:
- Search bar at the top
- Tab navigation for different features
- Your user info and logout button

---

## Feature Quick Guide

### 🔍 Search Words (Default Tab)
**What it does**: Look up any English word definition

**How to use**:
1. Type a word in the search box (e.g., "serendipity")
2. Press Enter or click the search button
3. See:
   - Word pronunciation (audio available)
   - Definitions
   - Synonyms (similar words)
   - Antonyms (opposite words)
   - Usage examples

**Pro Tip**: Click the play button to hear pronunciation!

### ⭐ Favorites
**What it does**: Save important words for later review

**How to use**:
1. While viewing a word, click the **Heart icon** (❤️)
2. Go to **⭐ Favorites** tab
3. See all your saved words in a grid
4. Click trash icon to remove

**Use Case**: Save words you struggle with or want to remember

### 🔔 Reminders (The 7-Day Feature)
**What it does**: Get notifications to review words after 7 days

**How it works**:
1. Click the **Bell icon** (🔔) while viewing a word
2. Confirm you want a 7-day reminder
3. **A timer starts for exactly 7 days**
4. After 7 days, **you get a browser notification** 📲
5. The notification includes the word and definition
6. The reminder moves to "Completed" section

**To manage reminders**:
- Go to **🔔 Reminders** tab
- See "Active" reminders with countdown timer
- See "Completed" reminders you've been notified about
- Delete any reminder anytime

**Requirements**:
- ✅ Allow notifications when asked
- ✅ Keep browser open at least once every 7 days

### ✨ Suggested Today
**What it does**: Get AI-recommended words based on what you search

**How to use**:
1. Go to **✨ Suggested Today** tab
2. See cards with suggested words
3. Click **"Learn"** to see full definition
4. Add to favorites directly from suggestions

**Why it's useful**: Discover related words automatically!

### ⚡ Daily Challenges
**What it does**: 5 new words to learn every day

**How to use**:
1. Go to **⚡ Daily Challenges** tab
2. See 5 word cards for today
3. Click each to view:
   - Definition
   - Examples
   - Synonyms
4. See progress at top (e.g., "3 / 5 completed")
5. Challenges refresh daily (same 5 words reset tomorrow)

**Gaming Element**: Try to complete all 5 daily challenges!

### 📊 Progress Board
**What it does**: Track your learning statistics

**Shows You**:
1. **Stats Cards**:
   - Total words searched
   - Words in favorites
   - Active reminders
   - Quizzes completed

2. **Quiz Performance**:
   - Average score
   - Best score
   - Recent quiz scores list

3. **Achievements**:
   - 📚 10 Words Searched
   - ⭐ 5 Favorites
   - 🧠 3 Quizzes Completed
   - ⚡ 80% Average Score
   - 🔔 10 Reminders Set
   - 🌟 50 Words Searched

**Use Case**: Motivate yourself by tracking progress!

### 🧠 Quick Quiz
**What it does**: Test your vocabulary with AI-powered quizzes

**Quiz Details**:
- **10 Questions** mixed format
- **5 Minute Timer** ⏱️
- **Two Question Types**:
  - "What word means..." (pick the word)
  - "What's the meaning..." (pick the definition)

**How to Play**:
1. Go to **🧠 Quick Quiz** tab
2. Click **"Start Quiz"**
3. Read each question carefully
4. Select your answer by clicking an option
5. Use Previous/Next to navigate
6. When done, click **"Finish Quiz"**
7. See your results:
   - Overall percentage
   - Correct vs. Wrong answers
   - Detailed review of each question
8. **Click "Take Quiz Again"** to improve

**Scoring**:
- Each question = 10% (10 questions = 100%)
- 70%+ = Good score
- 80%+ = Excellent score

**Your Best Strategy**:
- Answer questions you know first
- Mark uncertain ones and come back
- Review the results to learn

---

## Common Tasks

### I forgot a word's meaning
1. Go to Search tab
2. Type the word
3. Click on a synonym or antonym to explore related words

### I want to practice tomorrow
1. Go to Reminders tab
2. Add the word to reminders (7 days)
3. Or save to favorites to study manually

### How do I improve my quiz score?
1. Take the **Daily Challenges** to learn new words
2. Add challenging words to **Favorites**
3. Review your quiz results carefully
4. Take **Quick Quiz** again - you can take unlimited quizzes!

### Can I access my data on another device?
- **Currently**: Data is stored locally on your device only
- **Workaround**: Manually note down your favorite words
- **Future**: We may add cloud sync

### What if test notifications don't work?
1. Check browser notifications are enabled
2. Allow notifications when popup appears
3. Try test by adding to reminders

---

## Tips & Tricks

### ⚡ Power User Tips
1. **Build habit**: Do Daily Challenges every day
2. **Smart learning**: Add unknown words to Reminders
3. **Test yourself**: Take Quiz daily to reinforce learning
4. **Track progress**: Check Progress Board weekly
5. **Learn synonyms**: Related words help faster learning

### 📱 Mobile Tips
- Use landscape mode for better quiz experience
- Tap options carefully (they're touch-friendly)
- Notifications work on mobile too!

### 🎯 Learning Strategy
**Suggested workflow**:
1. **Morning**: Do Daily Challenge (5 min)
2. **Throughout day**: Search words you encounter
3. **Week**: Review Favorites
4. **Weekly**: Take Quick Quiz to test yourself
5. **Check reminders**: See 7-day words you saved

---

## Keyboard Shortcuts

While taking quiz:
- **1, 2, 3, 4**: Select option A, B, C, D (coming soon)
- **Enter**: Submit answer (coming soon)

---

## Frequently Asked Questions

**Q: Are my reminders saved after I log out?**
A: Yes! Reminders are stored locally and persist even if you close the app.

**Q: Can I change the 7-day reminder period?**
A: Not through the UI, but developers can edit `src/services/reminderService.js`

**Q: What if I don't get a notification after 7 days?**
A: Ensure:
- You allowed notifications
- Browser/app was open at least once before 7 days
- Check browser notification settings

**Q: Can I delete reminders?**
A: Yes! Go to Reminders tab and click the trash icon on any reminder.

**Q: Do quiz scores affect my achievements?**
A: Yes! Achievements unlock at thresholds (80% avg score, 3 quizzes, etc.)

**Q: How many quizzes can I take?**
A: Unlimited! Take as many as you want to practice.

---

## Need Help?

1. **Word not found**: Try different spelling or common words
2. **Quiz too hard**: Do Daily Challenges first to learn words
3. **Reminders not working**: Check notifications are enabled
4. **Missing data**: Use browser's developer tools to check localStorage

---

**Happy Learning! 🎓**

Start with a search, build your favorites, add reminders, and challenge yourself with daily quizzes!
