'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import styles from './Navbar.module.css';

const LINKS = [
  { to: '/',      label: 'Home',  exact: true  },
  { to: '/users', label: 'Users', exact: false },
  { to: '/about', label: 'About', exact: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const pathname = usePathname();
  const router   = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const isActive = (to, exact) =>
    exact ? pathname === to : pathname.startsWith(to);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles['nav--scrolled'] : ''}`} role="navigation" aria-label="Main navigation">
        <div className={styles['nav__inner']}>
          <Link href="/" className={styles['nav__brand']} aria-label="UserVerse home">
            <div className={styles['nav__logo']}>
              <svg viewBox="0 0 28 28" fill="none" className={styles['nav__logo-svg']}>
                <circle cx="14" cy="14" r="13" stroke="url(#lg)" strokeWidth="1.5" />
                <circle cx="10" cy="11" r="3" fill="url(#lg)" />
                <circle cx="18" cy="11" r="3" fill="url(#lg)" opacity="0.6" />
                <path d="M4 22c0-4 4-7 10-7s10 3 10 7" stroke="url(#lg)" strokeWidth="1.5" strokeLinecap="round" />
                <defs>
                  <linearGradient id="lg" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6366f1" />
                    <stop offset="1" stopColor="#d946ef" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className={styles['nav__brand-text']}>
              <span className={`${styles['nav__brand-name']} display`}>UserVerse</span>
              <span className={`${styles['nav__brand-sub']} mono`}>v2.0</span>
            </div>
          </Link>

          <ul className={styles['nav__links']} role="list">
            {LINKS.map(({ to, label, exact }) => (
              <li key={to}>
                <Link
                  href={to}
                  className={`${styles['nav__link']} ${isActive(to, exact) ? styles['nav__link--active'] : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles['nav__right']}>
            <div className={`${styles['nav__api-pill']} mono`}>
              <span className={styles['nav__api-dot']} aria-hidden="true" />
              API Live
            </div>
            <button className={styles['nav__cta']} onClick={() => router.push('/users')} aria-label="Explore users">
              Explore Users
              <span className={styles['nav__cta-arrow']} aria-hidden="true">→</span>
            </button>
          </div>

          <button
            className={`${styles['nav__burger']} ${open ? styles['nav__burger--open'] : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            <span /><span /><span />
          </button>
        </div>
        <div className={styles['nav__progress']} style={{ transform: `scaleX(${scrolled ? 1 : 0})` }} aria-hidden="true" />
      </nav>

      <div className={`${styles['nav__drawer']} ${open ? styles['nav__drawer--open'] : ''}`} aria-hidden={!open}>
        <div className={styles['nav__drawer-header']}>
          <div className={`${styles['nav__drawer-avatar']} display`}>UV</div>
          <div>
            <p className={`${styles['nav__drawer-name']} display`}>UserVerse</p>
            <p className={`${styles['nav__drawer-role']} mono`}>Next.js · React 19</p>
          </div>
        </div>
        <nav>
          {LINKS.map(({ to, label, exact }) => (
            <Link
              key={to}
              href={to}
              className={`${styles['nav__drawer-link']} ${isActive(to, exact) ? styles['nav__drawer-link--active'] : ''}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button className={styles['nav__drawer-cta']} onClick={() => { router.push('/users'); setOpen(false); }}>
          Explore Users →
        </button>
      </div>

      {open && <div className={styles['nav__overlay']} onClick={() => setOpen(false)} aria-hidden="true" />}
    </>
  );
}
