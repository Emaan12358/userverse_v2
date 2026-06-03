'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import styles from './not-found.module.css';

export default function NotFound() {
  const router = useRouter();
  return (
    <div className={styles.nf}>
      <div className={styles['nf__glow']} aria-hidden="true" />
      <div className={`${styles['nf__code']} mono`}>404</div>
      <h1 className={`${styles['nf__title']} display`}>Page Not Found</h1>
      <p className={styles['nf__sub']}>The route you requested doesn&apos;t exist in this application.</p>
      <div className={styles['nf__btns']}>
        <button className={styles['nf__btn-primary']} onClick={() => router.push('/')}>← Go Home</button>
        <button className={styles['nf__btn-ghost']} onClick={() => router.push('/users')}>View Users</button>
      </div>
    </div>
  );
}
