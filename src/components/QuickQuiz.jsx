import React, { useState, useEffect } from 'react';
import {
  generateQuizQuestions,
  calculateQuizScore,
} from '../services/dictionaryService';
import { IoPlay, IoCheckmark, IoClose, IoRefresh } from 'react-icons/io5';
import { v4 as uuidv4 } from 'uuid';
import './QuickQuiz.css';

const QuickQuiz = ({ user, updateUserData }) => {
  const [quizState, setQuizState] = useState('ready'); // ready, running, finished
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizResult, setQuizResult] = useState(null);
  const QUIZ_DURATION = 5 * 60; // 5 minutes in seconds

  // Timer effect
  useEffect(() => {
    if (quizState !== 'running') return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          finishQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizState]);

  const startQuiz = () => {
    const quizQuestions = generateQuizQuestions(user?.searchHistory || []);
    setQuestions(quizQuestions);
    setAnswers(new Array(quizQuestions.length).fill(null));
    setCurrentQuestion(0);
    setTimeLeft(QUIZ_DURATION);
    setQuizState('running');
    setQuizResult(null);
  };

  const handleAnswer = (answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);

    // Move to next question if all questions not answered
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const finishQuiz = () => {
    if (questions.length === 0) return;

    const scoreData = calculateQuizScore(questions, answers);
    setQuizResult(scoreData);
    setQuizState('finished');

    // Save score to user data
    const updatedScores = [
      ...(user.quizScores || []),
      scoreData,
    ];
    updateUserData({ quizScores: updatedScores });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const getProgressPercentage = () => {
    return Math.round(((currentQuestion + 1) / questions.length) * 100);
  };

  if (quizState === 'ready') {
    return (
      <div className="quick-quiz content-container ready-state">
        <div className="quiz-welcome">
          <h1>🧠 Quick Quiz</h1>
          <p>Test your vocabulary knowledge!</p>

          <div className="quiz-info">
            <div className="info-item">
              <div className="info-icon">🎯</div>
              <div>
                <h3>10 Questions</h3>
                <p>Based on your search history</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">⏱️</div>
              <div>
                <h3>5 Minutes</h3>
                <p>Time limit for the quiz</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">🎓</div>
              <div>
                <h3>Mixed Format</h3>
                <p>Definition & word based questions</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📊</div>
              <div>
                <h3>Track Score</h3>
                <p>See your results & improvements</p>
              </div>
            </div>
          </div>

          <button className="start-btn" onClick={startQuiz}>
            <IoPlay /> Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (quizState === 'running' && questions.length > 0) {
    const question = questions[currentQuestion];
    const selectedAnswer = answers[currentQuestion];

    return (
      <div className="quick-quiz content-container quiz-running">
        <div className="quiz-header">
          <div className="quiz-progress">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <div className="progress-bar-container">
              <div
                className="progress-bar-fill"
                style={{ width: `${getProgressPercentage()}%` }}
              ></div>
            </div>
          </div>

          <div className="quiz-timer">
            <span className={timeLeft < 60 ? 'warning' : ''}>
              ⏱️ {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        <div className="question-container">
          <h2 className="question-text">{question.question}</h2>

          <div className="options-list">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                className={`option-button ${
                  selectedAnswer === option ? 'selected' : ''
                }`}
                onClick={() => handleAnswer(option)}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>

          <div className="question-nav">
            <button
              className="nav-btn"
              onClick={() =>
                setCurrentQuestion(Math.max(0, currentQuestion - 1))
              }
              disabled={currentQuestion === 0}
            >
              ← Previous
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button className="nav-btn finish-btn" onClick={finishQuiz}>
                Finish Quiz
              </button>
            ) : (
              <button
                className="nav-btn"
                onClick={() =>
                  setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))
                }
              >
                Next →
              </button>
            )}
          </div>
        </div>

        <div className="answered-status">
          Answered: {answers.filter(a => a !== null).length}/{questions.length}
        </div>
      </div>
    );
  }

  if (quizState === 'finished' && quizResult) {
    return (
      <div className="quick-quiz content-container result-state">
        <div className="result-header">
          <h1>Quiz Results</h1>
          <div
            className={`score-circle ${
              quizResult.percentage >= 70 ? 'excellent' : 'good'
            }`}
          >
            <div className="score-value">{quizResult.percentage}%</div>
            <div className="score-label">Score</div>
          </div>
        </div>

        <div className="result-summary">
          <div className="summary-item">
            <IoCheckmark className="correct-icon" />
            <div>
              <span>{quizResult.correctCount}</span>
              <p>Correct Answers</p>
            </div>
          </div>

          <div className="summary-item">
            <IoClose className="wrong-icon" />
            <div>
              <span>{quizResult.totalCount - quizResult.correctCount}</span>
              <p>Wrong Answers</p>
            </div>
          </div>

          <div className="summary-item">
            <span className="total-icon">{quizResult.totalCount}</span>
            <div>
              <span>Total</span>
              <p>Questions</p>
            </div>
          </div>
        </div>

        <div className="result-details">
          <h3>Review Answers</h3>
          <div className="answers-review">
            {quizResult.results.map((result, idx) => (
              <div
                key={idx}
                className={`answer-review ${
                  result.isCorrect ? 'correct' : 'incorrect'
                }`}
              >
                <div className="review-header">
                  <span className="question-num">Q{idx + 1}</span>
                  <span className="question-type">{result.type}</span>
                  {result.isCorrect ? (
                    <IoCheckmark className="result-icon correct" />
                  ) : (
                    <IoClose className="result-icon incorrect" />
                  )}
                </div>

                <p className="review-question">{result.question}</p>

                {!result.isCorrect && (
                  <div className="answer-comparison">
                    <div className="user-answer">
                      <strong>Your Answer:</strong> {result.userAnswer}
                    </div>
                    <div className="correct-answer">
                      <strong>Correct Answer:</strong> {result.correctAnswer}
                    </div>
                  </div>
                )}

                {result.meaning && (
                  <p className="answer-meaning">
                    <strong>Meaning:</strong> {result.meaning}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="result-actions">
          <button
            className="btn-primary"
            onClick={() => setQuizState('ready')}
          >
            <IoRefresh /> Take Quiz Again
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default QuickQuiz;
