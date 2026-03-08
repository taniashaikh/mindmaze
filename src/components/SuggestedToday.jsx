import React, { useState, useEffect } from 'react';
import { generateAISuggestions } from '../services/dictionaryService';
import { searchWord } from '../services/dictionaryService';
import { v4 as uuidv4 } from 'uuid';
import { IoArrowForward } from 'react-icons/io5';
import './SuggestedToday.css';

const SuggestedToday = ({ user, updateUserData }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [selectedWord, setSelectedWord] = useState(null);
  const [wordDetails, setWordDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const suggestionWords = generateAISuggestions(user?.searchHistory || []);
    setSuggestions(suggestionWords);
  }, [user?.searchHistory]);

  const handleSelectSuggestion = async (word) => {
    setLoading(true);
    try {
      const details = await searchWord(word);
      if (details) {
        setWordDetails(details);
        setSelectedWord(word);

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
    } finally {
      setLoading(false);
    }
  };

  const handleAddToFavorites = () => {
    if (wordDetails) {
      const updatedFavorites = [
        ...(user.favorites || []),
        {
          id: uuidv4(),
          ...wordDetails,
          addedAt: new Date().toISOString(),
        },
      ];
      updateUserData({ favorites: updatedFavorites });
    }
  };

  return (
    <div className="suggested-container content-container">
      <div className="container-header">
        <h2>✨ Suggested Today</h2>
        <p>AI-powered word suggestions based on your search history</p>
      </div>

      {!selectedWord ? (
        <div className="suggestions-grid">
          {suggestions.map((word) => (
            <div key={word} className="suggestion-item">
              <p className="suggestion-word">{word}</p>
              <button
                className="suggestion-button"
                onClick={() => handleSelectSuggestion(word)}
                disabled={loading}
              >
                <IoArrowForward /> Learn
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="word-detail-view">
          <button
            className="back-btn"
            onClick={() => {
              setSelectedWord(null);
              setWordDetails(null);
            }}
          >
            ← Back to Suggestions
          </button>

          {loading ? (
            <div className="loading">Loading word details...</div>
          ) : (
            wordDetails && (
              <div className="detail-card">
                <h2>{wordDetails.word}</h2>
                <p className="phonetic">{wordDetails.phonetic}</p>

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
                              <li key={i}>{def.definition}</li>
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

                <button
                  className="favorite-btn"
                  onClick={handleAddToFavorites}
                >
                  ⭐ Add to Favorites
                </button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default SuggestedToday;
