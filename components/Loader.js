'use client';
import React from 'react';
import styles from './Loader.module.css';

export function Loader({ message = 'Loading…' }) {
  return (
    <div className={styles['loader-wrap']}>
      <div className={styles['loader-spinner']}>
        <div className={styles['loader-ring']} />
        <div className={`${styles['loader-ring']} ${styles['loader-ring--2']}`} />
        <div className={styles['loader-dot']} />
      </div>
      <p className={`${styles['loader-msg']} mono`}>{message}</p>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className={styles['skel-card']}>
      <div className={`${styles.skel} ${styles['skel-avatar']}`} />
      <div className={styles['skel-lines']}>
        <div className={`${styles.skel} ${styles['skel-line']} ${styles['skel-line--lg']}`} />
        <div className={`${styles.skel} ${styles['skel-line']} ${styles['skel-line--md']}`} />
        <div className={`${styles.skel} ${styles['skel-line']} ${styles['skel-line--sm']}`} />
      </div>
      <div className={`${styles.skel} ${styles['skel-chip']}`} />
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className={styles['error-state']}>
      <div className={styles['error-icon']}>⚠</div>
      <h3 className={styles['error-title']}>Something went wrong</h3>
      <p className={`${styles['error-msg']} mono`}>{message}</p>
      {onRetry && (
        <button className={`${styles['error-btn']} mono`} onClick={onRetry}>
          ↻ RETRY
        </button>
      )}
    </div>
  );
}

export default Loader;
