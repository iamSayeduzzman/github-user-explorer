import { useState } from 'react';
import './SearchBar.scss';

function SearchBar({ onSearch, isSearching, initialValue = '' }) {
  const [value, setValue] = useState(initialValue);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSearch(trimmed);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <label htmlFor="username-search" className="search-bar__label">
        GitHub username
      </label>
      <div className="search-bar__row">
        <svg
          className="search-bar__icon"
          viewBox="0 0 16 16"
          width="16"
          height="16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" />
        </svg>
        <input
          id="username-search"
          type="text"
          className="search-bar__input"
          placeholder="e.g. octocat"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          autoFocus
          disabled={isSearching}
        />
        <button
          type="submit"
          className="search-bar__button"
          disabled={isSearching || !value.trim()}
        >
          {isSearching ? 'Searching…' : 'Search'}
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
