import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoBook, IoLogIn } from 'react-icons/io5';
import './AuthPages.css';

const Entry = () => {
  const navigate = useNavigate();

  return (
    <div className="entry-container">
      <div className="entry-content">
        <div className="entry-header">
          <IoBook className="entry-icon" />
          <h1>MINDMAZE PLUS</h1>
          <p>Learn new words every day</p>
        </div>

        <div className="entry-description">
          <p>
            Discover meanings, pronunciations, synonyms, and antonyms of words.
            Save favorites, set reminders, and challenge yourself with quizzes!
          </p>
        </div>

        <div className="entry-buttons">
          <button
            className="btn btn-primary btn-large"
            onClick={() => navigate('/signup')}
          >
            Create Account
          </button>
          <button
            className="btn btn-secondary btn-large"
            onClick={() => navigate('/login')}
          >
            <IoLogIn /> Sign In
          </button>
        </div>

        <div className="entry-features">
          <div className="feature">
            <span className="feature-icon">📚</span>
            <h3>Explore Words</h3>
            <p>Search millions of words and their definitions</p>
          </div>
          <div className="feature">
            <span className="feature-icon">⭐</span>
            <h3>Save Favorites</h3>
            <p>Build your personal vocabulary list</p>
          </div>
          <div className="feature">
            <span className="feature-icon">✅</span>
            <h3>Daily Challenges</h3>
            <p>Test your knowledge every single day</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🧠</span>
            <h3>Smart Quiz</h3>
            <p>AI-powered quizzes based on your search history</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Entry;
