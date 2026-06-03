'use client';
import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useUser } from '../../../hooks/useUsers';
import { avatarColor, avatarColor2, initials, completionRate, truncate, fmtUrl, fmtPhone } from '../../../utils/helpers';
import { Loader, ErrorState } from '../../../components/Loader';
import styles from './userdetail.module.css';

const TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'posts',    label: 'Posts'    },
  { key: 'todos',    label: 'Todos'    },
  { key: 'albums',   label: 'Albums'   },
];

function Row({ label, value }) {
  return (
    <div className={styles['det__row']}>
      <span className={`${styles['det__row-label']} mono`}>{label}</span>
      <span className={styles['det__row-value']}>{value}</span>
    </div>
  );
}

export default function UserDetail() {
  const { id }   = useParams();
  const router   = useRouter();
  const { user, posts, todos, albums, loading, error } = useUser(id);
  const [tab, setTab] = useState('overview');

  if (loading) return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Loader message={`Loading user #${id}…`} />
    </div>
  );

  if (error) return (
    <div style={{ padding: '120px 2rem 4rem' }}>
      <ErrorState message={error} onRetry={() => router.push('/users')} />
    </div>
  );

  if (!user) return null;

  const c1   = avatarColor(user.name);
  const c2   = avatarColor2(user.name);
  const rate = completionRate(todos);
  const done = todos.filter(t => t.completed).length;

  return (
    <div className={`${styles.det} page-wrapper`}>
      <button className={`${styles['det__back']} mono`} onClick={() => router.push('/users')} aria-label="Back to user list">
        ← BACK TO USERS
      </button>

      <div className={styles['det__hero']}>
        <div className={styles['det__hero-bg']} style={{ background: `linear-gradient(135deg, ${c1}12, ${c2}08)` }} aria-hidden="true" />
        <div className={`${styles['det__avatar']} display`} style={{ background: `linear-gradient(135deg, ${c1}22, ${c2}22)`, color: c1, boxShadow: `0 0 0 2px ${c1}40, 0 0 40px ${c1}20` }}>
          {initials(user.name)}
        </div>
        <div className={styles['det__hero-info']}>
          <span className={`${styles['det__id']} mono`}>USER #{String(user.id).padStart(2, '0')}</span>
          <h1 className={`${styles['det__name']} display`}>{user.name}</h1>
          <p className={`${styles['det__username']} mono`}>@{user.username}</p>
          <div className={styles['det__chips']}>
            <span className={styles['det__chip']} style={{ borderColor: `${c1}50`, color: c1 }}>📍 {user.address.city}</span>
            <span className={styles['det__chip']}>🏢 {user.company.name}</span>
            <span className={styles['det__chip']}>✉ {user.email}</span>
            <a href={`https://${fmtUrl(user.website)}`} target="_blank" rel="noreferrer" className={`${styles['det__chip']} ${styles['det__chip--link']}`}>
              🌐 {fmtUrl(user.website)}
            </a>
          </div>
        </div>
        <div className={styles['det__mini-stats']}>
          {[{ v: posts.length, l: 'Posts' }, { v: todos.length, l: 'Todos' }, { v: albums.length, l: 'Albums' }, { v: `${rate}%`, l: 'Done' }].map(({ v, l }) => (
            <div key={l} className={styles['det__mini-stat']}>
              <span className={`${styles['det__mini-val']} mono`} style={{ color: c1 }}>{v}</span>
              <span className={styles['det__mini-label']}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles['det__tabs']} role="tablist">
        {TABS.map(t => (
          <button key={t.key} role="tab" aria-selected={tab === t.key}
            className={`${styles['det__tab']} mono ${tab === t.key ? styles['det__tab--active'] : ''}`}
            onClick={() => setTab(t.key)}
            style={tab === t.key ? { color: c1, borderBottomColor: c1 } : {}}
          >
            {t.label}
            {t.key === 'posts'  && <span className={styles['det__tab-count']}>{posts.length}</span>}
            {t.key === 'todos'  && <span className={styles['det__tab-count']}>{todos.length}</span>}
            {t.key === 'albums' && <span className={styles['det__tab-count']}>{albums.length}</span>}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className={styles['det__overview']}>
          <div className={styles['det__card']}>
            <h3 className={styles['det__card-title']}>📬 Contact</h3>
            <Row label="Email"   value={user.email} />
            <Row label="Phone"   value={fmtPhone(user.phone)} />
            <Row label="Website" value={fmtUrl(user.website)} />
          </div>
          <div className={styles['det__card']}>
            <h3 className={styles['det__card-title']}>📍 Address</h3>
            <Row label="Street" value={`${user.address.street}, ${user.address.suite}`} />
            <Row label="City"   value={user.address.city} />
            <Row label="Zip"    value={user.address.zipcode} />
            <Row label="Lat/Lng" value={`${user.address.geo.lat}, ${user.address.geo.lng}`} />
          </div>
          <div className={styles['det__card']}>
            <h3 className={styles['det__card-title']}>🏢 Company</h3>
            <Row label="Name"   value={user.company.name} />
            <Row label="Phrase" value={user.company.catchPhrase} />
            <Row label="BS"     value={user.company.bs} />
          </div>
          <div className={styles['det__card']}>
            <h3 className={styles['det__card-title']}>✅ Task Completion</h3>
            <div className={styles['det__donut-wrap']}>
              <svg className={styles['det__donut']} viewBox="0 0 80 80" aria-label={`${rate}% tasks completed`}>
                <circle cx="40" cy="40" r="30" fill="none" stroke="var(--border-hi)" strokeWidth="8" />
                <circle cx="40" cy="40" r="30" fill="none" stroke={c1} strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 30}`}
                  strokeDashoffset={`${2 * Math.PI * 30 * (1 - rate / 100)}`}
                  transform="rotate(-90 40 40)"
                  style={{ transition: 'stroke-dashoffset 1.2s var(--ease)' }}
                />
                <text x="40" y="44" textAnchor="middle" fill={c1} fontSize="13" fontFamily="var(--font-mono)" fontWeight="600">{rate}%</text>
              </svg>
              <div className={styles['det__donut-info']}>
                <p className="mono" style={{ color: c1 }}>{done} completed</p>
                <p className="mono" style={{ color: 'var(--text-3)' }}>{todos.length - done} remaining</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'posts' && (
        <div className={styles['det__posts']}>
          {posts.map((p, i) => (
            <article key={p.id} className={styles['det__post']} style={{ animationDelay: `${i * 35}ms` }}>
              <span className={`${styles['det__post-id']} mono`} style={{ color: c1 }}>#{p.id}</span>
              <div>
                <h4 className={styles['det__post-title']}>{p.title}</h4>
                <p className={styles['det__post-body']}>{truncate(p.body, 130)}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === 'todos' && (
        <div className={styles['det__todos']}>
          <div className={styles['det__todos-head']}>
            <span className="mono" style={{ color: c1 }}>{done}/{todos.length} COMPLETED</span>
            <div className={styles['det__progress']}>
              <div className={styles['det__progress-fill']} style={{ width: `${rate}%`, background: c1 }} />
            </div>
          </div>
          {todos.map((t, i) => (
            <div key={t.id} className={`${styles['det__todo']} ${t.completed ? styles['det__todo--done'] : ''}`} style={{ animationDelay: `${i * 18}ms` }}>
              <span className={styles['det__todo-check']} style={{ borderColor: t.completed ? c1 : 'var(--border-hi)', background: t.completed ? c1 : 'transparent' }} aria-hidden="true">
                {t.completed && <span style={{ color: 'var(--bg)' }}>✓</span>}
              </span>
              <span className={styles['det__todo-text']}>{t.title}</span>
              <span className={`${styles['det__todo-id']} mono`}>#{t.id}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'albums' && (
        <div className={styles['det__albums']}>
          {albums.map((a, i) => (
            <div key={a.id} className={styles['det__album']} style={{ animationDelay: `${i * 30}ms`, '--ac': c1 }}>
              <div className={styles['det__album-icon']} style={{ background: `${c1}18`, color: c1 }}>📁</div>
              <div>
                <p className={`${styles['det__album-id']} mono`} style={{ color: c1 }}>Album #{a.id}</p>
                <p className={styles['det__album-title']}>{a.title}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
