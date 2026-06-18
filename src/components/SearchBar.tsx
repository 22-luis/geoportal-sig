import { useState, useRef, useEffect } from 'react';
import { searchData } from '../data/layers';

interface SearchBarProps {
  onSearchResult: (latlng: [number, number], name: string) => void;
}

export default function SearchBar({ onSearchResult }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof searchData>([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }
    const filtered = searchData.filter(item =>
      item.name.toLowerCase().includes(value.toLowerCase()) ||
      item.layer?.toLowerCase().includes(value.toLowerCase())
    );
    setResults(filtered);
    setIsOpen(filtered.length > 0);
  };

  const handleSelect = (item: typeof searchData[0]) => {
    setQuery(item.name);
    setIsOpen(false);
    onSearchResult(item.latlng, item.name);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setIsOpen(false);
  };

  return (
    <div className="search-bar" ref={wrapperRef}>
      <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        placeholder="Buscar lugares, capas..."
        value={query}
        onChange={e => handleSearch(e.target.value)}
        onFocus={() => { if (results.length > 0) setIsOpen(true); }}
      />
      {query && (
        <button className="search-clear" onClick={handleClear} title="Limpiar">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
      {isOpen && results.length > 0 && (
        <div className="search-results">
          {results.map((item, i) => (
            <button key={i} className="search-result-item" onClick={() => handleSelect(item)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div className="result-info">
                <span className="result-name">{item.name}</span>
                <span className="result-layer">{item.layer}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
