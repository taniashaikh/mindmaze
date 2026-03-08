import React, { useState } from 'react';
import {
  IoHeart,
  IoHeartOutline,
  IoNotifications,
  IoPlay,
  IoCheckmark,
} from 'react-icons/io5';
import { addReminder } from '../services/reminderService';
import { v4 as uuidv4 } from 'uuid';
import './WordDetail.css';

const WordDetail = ({ wordData, user, updateUserData }) => {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [playingDef, setPlayingDef] = useState(null);
  const [reminderAdded, setReminderAdded] = useState(false);
  const [showReminderConfirm, setShowReminderConfirm] = useState(false);

  if (!wordData) {
    return null;
  }

  const isFavorite =
    user?.favorites?.some(f => f.word === wordData.word) || false;

  const hasReminder =
    user?.reminders?.some(r => r.word === wordData.word && r.status === 'active') || false;

  const handleToggleFavorite = () => {
    let updatedFavorites;

    if (isFavorite) {
      updatedFavorites = user.favorites.filter(f => f.word !== wordData.word);
    } else {
      updatedFavorites = [
        ...user.favorites,
        {
          id: uuidv4(),
          ...wordData,
          addedAt: new Date().toISOString(),
        },
      ];
    }

    updateUserData({ favorites: updatedFavorites });
  };

  const handleAddReminder = () => {
    if (hasReminder) {
      // Remove reminder
      const updatedReminders = user.reminders.filter(
        r => r.word !== wordData.word
      );
      updateUserData({ reminders: updatedReminders });
    } else {
      setShowReminderConfirm(true);
    }
  };

  const confirmAddReminder = () => {
    const definition =
      wordData.definitions?.[0]?.definition ||
      'Definition not found';
    
    const newReminders = addReminder(
      wordData.word,
      definition,
      user.reminders || []
    );

    updateUserData({ reminders: newReminders });
    setReminderAdded(true);
    setShowReminderConfirm(false);

    setTimeout(() => {
      setReminderAdded(false);
    }, 3000);
  };

  const playAudio = () => {
    if (wordData.audioUrl) {
      const audio = new Audio(wordData.audioUrl);
      setAudioPlaying(true);
      audio.play().catch(() => {
        setAudioPlaying(false);
      });
      audio.onended = () => {
        setAudioPlaying(false);
      };
    }
  };

  const playDefinition = (text, id) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    try {
      // stop any previous utterances
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      setPlayingDef(id);
      utter.onend = () => setPlayingDef(null);
      utter.onerror = () => setPlayingDef(null);
      window.speechSynthesis.speak(utter);
    } catch (e) {
      setPlayingDef(null);
    }
  };

  return (
    <div className="word-detail-container">
      <div className="word-header">
        <div className="word-title">
          <h1>{wordData.word}</h1>
          <p className="phonetic">{wordData.phonetic}</p>
        </div>

        <div className="word-actions">
          <button
            className={`action-button ${audioPlaying ? 'playing' : ''}`}
            onClick={playAudio}
            disabled={!wordData.audioUrl || audioPlaying}
            title="Play pronunciation"
          >
            <IoPlay />
          </button>

          <button
            className={`action-button favorite-button ${isFavorite ? 'active' : ''}`}
            onClick={handleToggleFavorite}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? <IoHeart /> : <IoHeartOutline />}
          </button>

          <button
            className={`action-button reminder-button ${hasReminder ? 'active' : ''}`}
            onClick={handleAddReminder}
            title={hasReminder ? 'Remove reminder' : 'Add 7-day reminder'}
          >
            {hasReminder && <IoCheckmark className="check-icon" />}
            <IoNotifications />
          </button>
        </div>
      </div>

      {showReminderConfirm && (
        <div className="reminder-confirm">
          <p>
            You will receive a notification 7 days from now to review this word.
          </p>
          <div className="confirm-buttons">
            <button
              className="btn btn-primary"
              onClick={confirmAddReminder}
            >
              Confirm
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setShowReminderConfirm(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {reminderAdded && (
        <div className="reminder-success">
          ✓ Reminder set! You will be notified in 7 days.
        </div>
      )}

      {wordData.meanings && wordData.meanings.length > 0 && (
        <div className="meanings-section">
          {wordData.meanings.map((meaning, idx) => (
            <div key={idx} className="meaning-group">
              <h3 className="part-of-speech">
                <em>{meaning.partOfSpeech}</em>
              </h3>

              {meaning.definitions && meaning.definitions.length > 0 && (
                <div className="definitions">
                  <h4>Meanings</h4>
                  <ul>
                    {meaning.definitions.slice(0, 5).map((def, i) => {
                      const defId = `${idx}-${i}`;
                      return (
                        <li key={i}>
                          <p className="definition">{def.definition}</p>
                          <button
                            className={`def-play-button ${playingDef === defId ? 'playing' : ''}`}
                            onClick={() => playDefinition(def.definition, defId)}
                            title="Play meaning pronunciation"
                            aria-label="Play meaning pronunciation"
                          >
                            <IoPlay />
                          </button>
                          {def.example && (
                            <p className="example">Example: "{def.example}"</p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {meaning.synonyms && meaning.synonyms.length > 0 && (
                <div className="synonyms">
                  <h4>Synonyms</h4>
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
                  <h4>Antonyms</h4>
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

      {wordData.definitions && wordData.definitions.length > 0 && (
        <div className="all-definitions">
          <h3>All Definitions</h3>
          <ul>
            {wordData.definitions.slice(0, 3).map((def, i) => (
              <li key={i}>
                <p>{def.definition}</p>
                {def.example && (
                  <p className="example">Example: "{def.example}"</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default WordDetail;
