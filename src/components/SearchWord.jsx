import React, { useState } from 'react';
import { searchWord } from '../services/dictionaryService';
import { IoSearch } from 'react-icons/io5';
import './SearchWord.css';

const SearchWord = ({ onWordSelect, user }) => {
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
        onWordSelect(result);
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

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(searchInput);
  };

  return (
    <div className="search-word-container">
      <div className="search-header">
        <h2>🔍 Search Word</h2>
        <p>Discover meanings, pronunciations, synonyms, and antonyms</p>
      </div>

      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <input
            type="text"
            value={searchInput}
            onChange={handleInputChange}
            placeholder="Enter a word..."
            className="search-input"
            disabled={loading}
          />
          <button
            type="submit"
            className="search-button"
            disabled={loading}
          >
            {loading ? 'Searching...' : <IoSearch />}
          </button>
        </div>

        {/* Suggestions and recent searches removed per request */}
      </form>

      {error && <div className="search-error">{error}</div>}

      {/* Recent searches removed */}
    </div>
  );
};

export default SearchWord;
