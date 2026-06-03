'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { avatarColor, avatarColor2, initials, fmtUrl } from '../utils/helpers';
import styles from './UserCard.module.css';

export default function UserCard({ user, index = 0 }) {
  const router = useRouter();
  const c1 = avatarColor(user.name);
  const c2 = avatarColor2(user.name);

  const handleClick = () => router.push(`/users/${user.id}`);
  const handleKey   = e => e.key === 'Enter' && handleClick();

  return (
    <article
      className={styles.ucard}
      style={{ animationDelay: `${Math.min(index * 55, 440)}ms` }}
      onClick={handleClick}
      onKeyDown={handleKey}
      role="button"
      tabIndex={0}
      aria-label={`View profile for ${user.name}`}
    >
      <div className={styles['ucard__border']} style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }} />
      <span className={`${styles['ucard__num']} mono`}>{String(user.id).padStart(2, '0')}</span>
      <div
        className={`${styles['ucard__avatar']} display`}
        style={{ background: `linear-gradient(135deg, ${c1}22, ${c2}22)`, color: c1, boxShadow: `0 0 0 1.5px ${c1}44` }}
      >
        {initials(user.name)}
      </div>
      <div className={styles['ucard__body']}>
        <h3 className={`${styles['ucard__name']} display`}>{user.name}</h3>
        <p className={`${styles['ucard__username']} mono`}>@{user.username}</p>
        <div className={styles['ucard__meta']}>
          <span className={styles['ucard__tag']}>
            <span className={styles['ucard__tag-dot']} style={{ background: c1 }} />
            {user.address.city}
          </span>
          <span className={styles['ucard__tag']}>
            <span className={styles['ucard__tag-dot']} style={{ background: c2 }} />
            {user.company.name}
          </span>
        </div>
      </div>
      <span className={`${styles['ucard__site']} mono`}>{fmtUrl(user.website)}</span>
      <div className={styles['ucard__arrow']} style={{ color: c1 }} aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </article>
  );
}
