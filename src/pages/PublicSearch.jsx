import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchWord } from '../services/dictionaryService';
import { IoSearch, IoPlay, IoLogIn, IoPersonAdd } from 'react-icons/io5';
import './PublicSearch.css';

const PublicSearch = () => {
  const [searchInput, setSearchInput] = useState('');
  const [selectedWord, setSelectedWord] = useState(null);
  const [wordDetail, setWordDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [playingAudio, setPlayingAudio] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (word) => {
    if (!word.trim()) {
      setError('Please enter a word');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await searchWord(word);
      if (result) {
        setWordDetail(result);
        setSelectedWord(word);
        setSearchInput('');
      } else {
        setError(`Word "${word}" not found. Try another word.`);
      }
    } catch (err) {
      setError('Failed to search word. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(searchInput);
  };

  const playAudio = (audioUrl, isDefinition = false) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      setPlayingAudio(true);
      audio.play().catch(() => {
        setPlayingAudio(false);
      });
      audio.onended = () => {
        setPlayingAudio(false);
      };
    } else if (isDefinition) {
      // Use Text-to-Speech for definition
      const definition = wordDetail.definitions?.[0]?.definition || 'No definition available';
      const utterance = new SpeechSynthesisUtterance(definition);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="public-search-container">
      <header className="public-header">
        <div className="header-content">
          <h1>🧠 MINDMAZE</h1>
          <p>Master every word with intelligent learning</p>
        </div>
        <div className="auth-buttons">
          <button className="btn-signin" onClick={() => navigate('/login')}>
            <IoLogIn /> Sign In
          </button>
          <button className="btn-signup" onClick={() => navigate('/signup')}>
            <IoPersonAdd /> Sign Up
          </button>
        </div>
      </header>

      <main className="public-main">
        <div className="search-section">
          <form onSubmit={handleSubmit} className="search-form">
            <div className="search-input-wrapper">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Enter a word to search..."
                className="search-input"
                disabled={loading}
              />
              <button type="submit" className="search-btn" disabled={loading}>
                {loading ? 'Searching...' : <IoSearch />}
              </button>
            </div>
          </form>

          {error && <div className="error-message">{error}</div>}

          {!selectedWord && !loading && (
            <div className="welcome-message">
              <div className="welcome-icon">🧠</div>
              <h2>Navigate the MINDMAZE</h2>
              <p>Search any word to unlock its definition, pronunciation, synonyms, and antonyms. Expand your vocabulary intelligently.</p>
              <div className="example-words">
                <button onClick={() => handleSearch('serendipity')}>Serendipity</button>
                <button onClick={() => handleSearch('ephemeral')}>Ephemeral</button>
                <button onClick={() => handleSearch('benevolent')}>Benevolent</button>
                <button onClick={() => handleSearch('paradigm')}>Paradigm</button>
              </div>
            </div>
          )}

          {selectedWord && wordDetail && (
            <div className="word-detail-section">
              <button
                className="back-btn"
                onClick={() => {
                  setSelectedWord(null);
                  setWordDetail(null);
                }}
              >
                ← Search Another Word
              </button>

              <div className="word-header">
                <div>
                  <h2>{wordDetail.word}</h2>
                  <p className="phonetic">{wordDetail.phonetic}</p>
                </div>

                {wordDetail.audioUrl && (
                  <button
                    className={`audio-btn ${playingAudio ? 'playing' : ''}`}
                    onClick={() => playAudio(wordDetail.audioUrl)}
                    disabled={playingAudio}
                    title="Play pronunciation"
                  >
                    <IoPlay /> Pronunciation
                  </button>
                )}
              </div>

              {wordDetail.meanings && wordDetail.meanings.length > 0 && (
                <div className="meanings-container">
                  {wordDetail.meanings.map((meaning, idx) => (
                    <div key={idx} className="meaning-block">
                      <h4>
                        <em>{meaning.partOfSpeech}</em>
                      </h4>

                      {meaning.definitions && meaning.definitions.length > 0 && (
                        <div className="definitions">
                          <h5>Meanings</h5>
                          <ul>
                            {meaning.definitions.slice(0, 5).map((def, i) => (
                              <li key={i}>
                                <p className="definition">{def.definition}</p>
                                {def.example && (
                                  <p className="example">Example: "{def.example}"</p>
                                )}
                                <button
                                  className="hear-btn"
                                  onClick={() => {
                                    const utterance = new SpeechSynthesisUtterance(def.definition);
                                    utterance.rate = 0.9;
                                    window.speechSynthesis.speak(utterance);
                                  }}
                                  title="Hear meaning"
                                >
                                  🔊 Hear
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {meaning.synonyms && meaning.synonyms.length > 0 && (
                        <div className="synonyms">
                          <h5>Synonyms</h5>
                          <div className="tags">
                            {meaning.synonyms.slice(0, 8).map((syn, i) => (
                              <span key={i} className="tag synonym-tag">
                                {syn}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {meaning.antonyms && meaning.antonyms.length > 0 && (
                        <div className="antonyms">
                          <h5>Antonyms</h5>
                          <div className="tags">
                            {meaning.antonyms.slice(0, 8).map((ant, i) => (
                              <span key={i} className="tag antonym-tag">
                                {ant}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="sign-up-prompt">
                <h3>Ready to Master the Maze?</h3>
                <p>Create your account to unlock MINDMAZE's full power: save words, get AI suggestions, daily challenges, and intelligent quizzes!</p>
                <div className="prompt-buttons">
                  <button className="btn-signup-large" onClick={() => navigate('/signup')}>
                    <IoPersonAdd /> Create Free Account
                  </button>
                  <button className="btn-signin-large" onClick={() => navigate('/login')}>
                    <IoLogIn /> Sign In
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="public-footer">
        <p>🧠 MINDMAZE - Master vocabulary intelligently</p>
        <p className="feature-list">
          <span className="feature-badge">✓ Free Search</span>
          <span className="feature-badge">✓ Pronunciation</span>
          <span className="feature-badge">✓ Synonyms & Antonyms</span>
          <span className="feature-badge">✓ Audio Learning</span>
        </p>
      </footer>
    </div>
  );
};

export default PublicSearch;
