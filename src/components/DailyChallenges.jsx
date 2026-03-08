import React, { useState, useEffect } from 'react';
import { generateDailyChallenges, searchWord } from '../services/dictionaryService';
import { v4 as uuidv4 } from 'uuid';
import './SuggestedToday.css';

const DailyChallenges = ({ user, updateUserData }) => {
  const [challenges, setChallenges] = useState([]);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [wordDetails, setWordDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [completedToday, setCompletedToday] = useState([]);

  useEffect(() => {
    const dailyChallenges = generateDailyChallenges();
    setChallenges(dailyChallenges);

    // Check which challenges were completed today
    const today = new Date().toDateString();
    const stored = localStorage.getItem(`challenges_${today}`);
    if (stored) {
      setCompletedToday(JSON.parse(stored));
    }
  }, []);

  const handleSelectChallenge = async (word) => {
    setLoading(true);
    try {
      const details = await searchWord(word);
      if (details) {
        setWordDetails(details);
        setSelectedChallenge(word);

        // Mark as completed
        const updated = [...completedToday, word];
        setCompletedToday(updated);
        localStorage.setItem(
          `challenges_${new Date().toDateString()}`,
          JSON.stringify(updated)
        );

        // Add to search history
        const updatedHistory = [
          ...(user.searchHistory || []),
          {
            ...details,
            searchedAt: new Date().toISOString(),
          },
        ];
        updateUserData({ searchHistory: updatedHistory });
      }
    } catch (err) {
      console.error('Error fetching word details:', err);
      setSelectedChallenge(null);
    } finally {
      setLoading(false);
    }
  };

  const getProgressPercentage = () => {
    return Math.round((completedToday.length / challenges.length) * 100);
  };

  return (
    <div className="challenges-container content-container">
      <div className="container-header">
        <h2>⚡ Daily Challenges</h2>
        <p>Complete today's word challenges and expand your vocabulary!</p>
      </div>

      <div className="progress-section">
        <div className="progress-info">
          <span>
            Progress: {completedToday.length} / {challenges.length} completed
          </span>
        </div>
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${getProgressPercentage()}%` }}
          ></div>
        </div>
      </div>

      {!selectedChallenge ? (
        <div className="challenges-grid">
          {challenges.map((word, idx) => (
            <div
              key={idx}
              className={`challenge-card ${
                completedToday.includes(word) ? 'completed' : ''
              }`}
            >
              <div className="challenge-number">{idx + 1}</div>
              <p className="challenge-word">{word}</p>
              <button
                className={`challenge-btn ${
                  completedToday.includes(word) ? 'completed-btn' : ''
                }`}
                onClick={() => handleSelectChallenge(word)}
                disabled={loading}
              >
                {completedToday.includes(word) ? '✓ Completed' : 'Start'}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="challenge-detail">
          <button
            className="back-btn"
            onClick={() => {
              setSelectedChallenge(null);
              setWordDetails(null);
            }}
          >
            ← Back to Challenges
          </button>

          {loading ? (
            <div className="loading">Loading word details...</div>
          ) : (
            wordDetails && (
              <div className="detail-card">
                <h2>{wordDetails.word}</h2>
                <p className="phonetic">{wordDetails.phonetic}</p>

                <div className="completed-badge">
                  ✓ Challenge Completed!
                </div>

                {wordDetails.meanings && wordDetails.meanings.length > 0 && (
                  <div className="meanings">
                    {wordDetails.meanings.slice(0, 2).map((meaning, idx) => (
                      <div key={idx}>
                        <h4>
                          <em>{meaning.partOfSpeech}</em>
                        </h4>
                        {meaning.definitions && (
                          <ul>
                            {meaning.definitions.slice(0, 2).map((def, i) => (
                              <li key={i}>
                                <p>{def.definition}</p>
                                {def.example && (
                                  <p className="example-text">
                                    Example: "{def.example}"
                                  </p>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {wordDetails.meanings?.[0]?.synonyms && (
                  <div className="synonyms-section">
                    <h4>Synonyms</h4>
                    <div className="tags-list">
                      {wordDetails.meanings[0].synonyms
                        .slice(0, 5)
                        .map((syn, i) => (
                          <span key={i} className="tag">
                            {syn}
                          </span>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default DailyChallenges;
