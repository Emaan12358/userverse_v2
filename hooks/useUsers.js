'use client';
// hooks/useUsers.js — Custom hooks for JSONPlaceholder API
import { useState, useEffect, useCallback, useRef } from 'react';

const BASE  = 'https://jsonplaceholder.typicode.com';
const CACHE = new Map();

async function cachedFetch(url) {
  if (CACHE.has(url)) return CACHE.get(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} — ${res.statusText}`);
  const data = await res.json();
  CACHE.set(url, data);
  return data;
}

export function useUsers() {
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const mountedRef = useRef(true);

  const load = useCallback(async (bust = false) => {
    if (bust) CACHE.delete(`${BASE}/users`);
    setLoading(true); setError(null);
    try {
      const data = await cachedFetch(`${BASE}/users`);
      if (mountedRef.current) setUsers(data);
    } catch (e) {
      if (mountedRef.current) setError(e.message);
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    load();
    return () => { mountedRef.current = false; };
  }, [load]);

  const refresh = useCallback(() => load(true), [load]);
  return { users, loading, error, refresh };
}

export function useUser(id) {
  const [user,    setUser]    = useState(null);
  const [posts,   setPosts]   = useState([]);
  const [todos,   setTodos]   = useState([]);
  const [albums,  setAlbums]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    if (!id) return;
    const load = async () => {
      setLoading(true); setError(null); setUser(null);
      try {
        const [userData, postsData, todosData, albumsData] = await Promise.all([
          cachedFetch(`${BASE}/users/${id}`),
          cachedFetch(`${BASE}/posts?userId=${id}`),
          cachedFetch(`${BASE}/todos?userId=${id}`),
          cachedFetch(`${BASE}/albums?userId=${id}`),
        ]);
        if (mountedRef.current) {
          setUser(userData); setPosts(postsData);
          setTodos(todosData); setAlbums(albumsData);
        }
      } catch (e) {
        if (mountedRef.current) setError(e.message);
      } finally {
        if (mountedRef.current) setLoading(false);
      }
    };
    load();
    return () => { mountedRef.current = false; };
  }, [id]);

  return { user, posts, todos, albums, loading, error };
}
