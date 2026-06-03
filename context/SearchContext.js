'use client';
// context/SearchContext.js — Global search & filter state
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [query,  setQuery]  = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('id');

  const clear = useCallback(() => {
    setQuery(''); setFilter('all'); setSortBy('id');
  }, []);

  const value = useMemo(() => ({
    query, setQuery, filter, setFilter, sortBy, setSortBy, clear,
  }), [query, filter, sortBy, clear]);

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearch must be inside <SearchProvider>');
  return ctx;
}
