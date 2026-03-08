import React from 'react';
import { IoTrash, IoHeart } from 'react-icons/io5';
import './FavoritesReminders.css';

const Favorites = ({ user, updateUserData }) => {
  const favorites = user?.favorites || [];

  const handleRemoveFavorite = (word) => {
    const updatedFavorites = favorites.filter(f => f.word !== word);
    updateUserData({ favorites: updatedFavorites });
  };

  if (favorites.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">⭐</div>
        <h2>No Favorites Yet</h2>
        <p>Search for words and add them to your favorites to see them here!</p>
      </div>
    );
  }

  return (
    <div className="favorites-container content-container">
      <div className="container-header">
        <h2>⭐ My Favorite Words</h2>
        <p>{favorites.length} word{favorites.length !== 1 ? 's' : ''} saved</p>
      </div>

      <div className="favorites-grid">
        {favorites.map((word) => (
          <div key={word.id} className="favorite-card">
            <div className="card-header">
              <h3>{word.word}</h3>
              <button
                className="remove-btn"
                onClick={() => handleRemoveFavorite(word.word)}
                title="Remove from favorites"
              >
                <IoTrash />
              </button>
            </div>

            <p className="phonetic">{word.phonetic}</p>

            {word.definitions && word.definitions.length > 0 && (
              <p className="definition">
                {word.definitions[0].definition}
              </p>
            )}

            {word.meanings && word.meanings[0]?.synonyms && (
              <div className="synonyms-preview">
                <strong>Synonyms:</strong>
                <div className="mini-tags">
                  {word.meanings[0].synonyms.slice(0, 3).map((syn, i) => (
                    <span key={i} className="mini-tag">
                      {syn}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <p className="added-date">
              Added: {new Date(word.addedAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
