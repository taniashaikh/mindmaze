import React, { useMemo } from 'react';
import {
  IoBarChart,
  IoHeart,
  IoNotifications,
  IoTrendingUp,
  IoCheckmark,
} from 'react-icons/io5';
import './ProgressBoard.css';

const ProgressBoard = ({ user }) => {
  const stats = useMemo(() => {
    const searchedWords = user?.searchHistory?.length || 0;
    const favoriteWords = user?.favorites?.length || 0;
    const remindersCount = user?.reminders?.filter(r => r.status === 'active').length || 0;
    const quizScores = user?.quizScores || [];
    const avgScore = quizScores.length > 0
      ? Math.round(quizScores.reduce((sum, q) => sum + q.score, 0) / quizScores.length)
      : 0;
    const totalQuizzesCompleted = quizScores.length;
    const bestScore = quizScores.length > 0
      ? Math.max(...quizScores.map(q => q.score))
      : 0;

    return {
      searchedWords,
      favoriteWords,
      remindersCount,
      avgScore,
      totalQuizzesCompleted,
      bestScore,
    };
  }, [user]);

  return (
    <div className="progress-board content-container">
      <div className="container-header">
        <h2>📊 Progress Board</h2>
        <p>Track your learning journey</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon search-icon">
            <IoBarChart />
          </div>
          <div className="stat-content">
            <h3>{stats.searchedWords}</h3>
            <p>Words Searched</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon favorite-icon">
            <IoHeart />
          </div>
          <div className="stat-content">
            <h3>{stats.favoriteWords}</h3>
            <p>Favorite Words</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon reminder-icon">
            <IoNotifications />
          </div>
          <div className="stat-content">
            <h3>{stats.remindersCount}</h3>
            <p>Active Reminders</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon quiz-icon">
            <IoCheckmark />
          </div>
          <div className="stat-content">
            <h3>{stats.totalQuizzesCompleted}</h3>
            <p>Quizzes Completed</p>
          </div>
        </div>
      </div>

      <div className="score-section">
        <h3>Quiz Performance</h3>

        {stats.totalQuizzesCompleted === 0 ? (
          <div className="no-scores">
            <p>No quizzes completed yet. Start a quiz to see your scores!</p>
          </div>
        ) : (
          <>
            <div className="performance-cards">
              <div className="perf-card average">
                <h4>Average Score</h4>
                <div className="score-display">{stats.avgScore}%</div>
              </div>

              <div className="perf-card best">
                <h4>Best Score</h4>
                <div className="score-display">{stats.bestScore}%</div>
              </div>
            </div>

            <div className="quiz-history">
              <h4>Recent Quiz Scores</h4>
              <div className="score-list">
                {user?.quizScores?.slice(-5).reverse().map((quiz, idx) => (
                  <div key={idx} className="score-item">
                    <div className="score-info">
                      <span className="quiz-num">Quiz {idx + 1}</span>
                      <span className="quiz-date">
                        {new Date(quiz.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <div className={`score-badge ${quiz.score >= 70 ? 'good' : 'average'}`}>
                      {quiz.score}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <div className="achievements-section">
        <h3>🏆 Achievements</h3>
        <div className="achievements-grid">
          <div className={`achievement ${stats.searchedWords >= 10 ? 'unlocked' : 'locked'}`}>
            <div className="achievement-badge">📚</div>
            <p>10 Words Searched</p>
          </div>

          <div className={`achievement ${stats.favoriteWords >= 5 ? 'unlocked' : 'locked'}`}>
            <div className="achievement-badge">⭐</div>
            <p>5 Favorites</p>
          </div>

          <div className={`achievement ${stats.totalQuizzesCompleted >= 3 ? 'unlocked' : 'locked'}`}>
            <div className="achievement-badge">🧠</div>
            <p>3 Quizzes Completed</p>
          </div>

          <div className={`achievement ${stats.avgScore >= 80 ? 'unlocked' : 'locked'}`}>
            <div className="achievement-badge">⚡</div>
            <p>80% Average Score</p>
          </div>

          <div className={`achievement ${stats.remindersCount >= 10 ? 'unlocked' : 'locked'}`}>
            <div className="achievement-badge">🔔</div>
            <p>10 Reminders Set</p>
          </div>

          <div className={`achievement ${stats.searchedWords >= 50 ? 'unlocked' : 'locked'}`}>
            <div className="achievement-badge">🌟</div>
            <p>50 Words Searched</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressBoard;
