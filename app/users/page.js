'use client';
import React, { useMemo, useState } from 'react';
import { useUsers } from '../../hooks/useUsers';
import { useSearch } from '../../context/SearchContext';
import UserCard from '../../components/UserCard';
import { SkeletonCard, ErrorState } from '../../components/Loader';
import styles from './userlist.module.css';

const FILTERS = [
  { key: 'all',     label: 'All Fields' },
  { key: 'name',    label: 'Name' },
  { key: 'company', label: 'Company' },
  { key: 'city',    label: 'City' },
];
const SORTS = [
  { key: 'id',      label: 'ID' },
  { key: 'name',    label: 'Name' },
  { key: 'company', label: 'Company' },
  { key: 'city',    label: 'City' },
];

export default function UserList() {
  const { users, loading, error, refresh } = useUsers();
  const { query, setQuery, filter, setFilter, sortBy, setSortBy } = useSearch();
  const [view, setView] = useState('list');

  const filtered = useMemo(() => {
    let list = [...users];
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(u => {
        const inName    = u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q);
        const inCompany = u.company.name.toLowerCase().includes(q);
        const inCity    = u.address.city.toLowerCase().includes(q);
        if (filter === 'all')     return inName || inCompany || inCity;
        if (filter === 'name')    return inName;
        if (filter === 'company') return inCompany;
        if (filter === 'city')    return inCity;
        return true;
      });
    }
    list.sort((a, b) => {
      if (sortBy === 'id')      return a.id - b.id;
      if (sortBy === 'name')    return a.name.localeCompare(b.name);
      if (sortBy === 'company') return a.company.name.localeCompare(b.company.name);
      if (sortBy === 'city')    return a.address.city.localeCompare(b.address.city);
      return 0;
    });
    return list;
  }, [users, query, filter, sortBy]);

  return (
    <div className={`${styles.ul} page-wrapper`}>
      <header className={styles['ul__header']}>
        <div>
          <span className={`${styles['ul__eyebrow']} mono`}>// DIRECTORY</span>
          <h1 className={`${styles['ul__title']} display`}>User List</h1>
          <p className={styles['ul__subtitle']}>
            {loading ? 'Fetching from API…' : `Showing ${filtered.length} of ${users.length} users`}
          </p>
        </div>
        <button className={`${styles['ul__refresh']} mono`} onClick={refresh} aria-label="Refresh user data" title="Refresh data">
          ↻ REFRESH
        </button>
      </header>

      <div className={styles['ul__toolbar']}>
        <div className={styles['ul__search-wrap']}>
          <svg className={styles['ul__search-icon']} viewBox="0 0 18 18" fill="none">
            <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 12l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            className={`${styles['ul__search']} mono`}
            type="text"
            placeholder="Search users…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            spellCheck={false}
            aria-label="Search users"
          />
          {query && <button className={styles['ul__search-clear']} onClick={() => setQuery('')} aria-label="Clear search">✕</button>}
        </div>

        <div className={styles['ul__filters']} role="group" aria-label="Filter by field">
          {FILTERS.map(f => (
            <button
              key={f.key}
              className={`${styles['ul__filter-btn']} mono ${filter === f.key ? styles['ul__filter-btn--active'] : ''}`}
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
            >{f.label}</button>
          ))}
        </div>

        <div className={styles['ul__sort-wrap']}>
          <span className={`${styles['ul__sort-label']} mono`}>SORT:</span>
          <select className={`${styles['ul__sort']} mono`} value={sortBy} onChange={e => setSortBy(e.target.value)} aria-label="Sort users by">
            {SORTS.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </div>

        <div className={styles['ul__view-toggle']} role="group" aria-label="View layout">
          <button className={`${styles['ul__view-btn']} ${view === 'list' ? styles['ul__view-btn--active'] : ''}`} onClick={() => setView('list')} aria-label="List view" title="List view">
            <svg viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="2" rx="1" fill="currentColor" /><rect x="2" y="7" width="12" height="2" rx="1" fill="currentColor" /><rect x="2" y="11" width="12" height="2" rx="1" fill="currentColor" /></svg>
          </button>
          <button className={`${styles['ul__view-btn']} ${view === 'grid' ? styles['ul__view-btn--active'] : ''}`} onClick={() => setView('grid')} aria-label="Grid view" title="Grid view">
            <svg viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="5" height="5" rx="1" fill="currentColor" /><rect x="9" y="2" width="5" height="5" rx="1" fill="currentColor" /><rect x="2" y="9" width="5" height="5" rx="1" fill="currentColor" /><rect x="9" y="9" width="5" height="5" rx="1" fill="currentColor" /></svg>
          </button>
        </div>
      </div>

      {!loading && query && (
        <p className={`${styles['ul__results']} mono`} aria-live="polite">
          {filtered.length > 0 ? `${filtered.length} result${filtered.length !== 1 ? 's' : ''} for "${query}"` : `No results for "${query}"`}
        </p>
      )}

      {error && <ErrorState message={error} onRetry={refresh} />}

      {!error && (
        <div className={`${styles['ul__list']} ${view === 'grid' ? styles['ul__list--grid'] : ''}`}>
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          ) : filtered.length === 0 ? (
            <div className={styles['ul__empty']}>
              <div className={styles['ul__empty-icon']}>◎</div>
              <p className={styles['ul__empty-text']}>No users match your search</p>
              <button className={`${styles['ul__empty-btn']} mono`} onClick={() => setQuery('')}>CLEAR SEARCH</button>
            </div>
          ) : (
            filtered.map((u, i) => <UserCard key={u.id} user={u} index={i} />)
          )}
        </div>
      )}
    </div>
  );
}
