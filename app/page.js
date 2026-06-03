'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './home.module.css';

function CountUp({ target, duration = 1600, suffix = '' }) {
  const [count, setCount] = useState(0);
  const elRef = useRef(null);
  useEffect(() => {
    const el = elRef.current;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        const eased = p < 1 ? 1 - Math.pow(1 - p, 3) : 1;
        setCount(Math.floor(eased * target));
        if (p < 1) requestAnimationFrame(tick);
        else setCount(target);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);
  return <span ref={elRef}>{count}{suffix}</span>;
}

function MeshBackground() {
  return (
    <div className={styles['home__mesh']} aria-hidden="true">
      <div className={`${styles['home__mesh-blob']} ${styles['home__mesh-blob--1']}`} />
      <div className={`${styles['home__mesh-blob']} ${styles['home__mesh-blob--2']}`} />
      <div className={`${styles['home__mesh-blob']} ${styles['home__mesh-blob--3']}`} />
      <div className={styles['home__mesh-grid']} />
    </div>
  );
}

const STATS = [
  { n: 10,  s: '',  label: 'Users',    icon: '👥', color: '#6366f1' },
  { n: 100, s: '+', label: 'Posts',    icon: '📝', color: '#d946ef' },
  { n: 200, s: '+', label: 'Todos',    icon: '✅', color: '#10b981' },
  { n: 100, s: '%', label: 'API Live', icon: '⚡', color: '#f59e0b' },
];

const FEATURES = [
  { icon: '▲',  title: 'Next.js 16',          desc: 'App Router, Server Components, ISR, and built-in API routes — zero-config production deployment.',      color: '#6366f1' },
  { icon: '⚛️', title: 'React 19',             desc: 'Hooks, Suspense, and the latest React features powering a fast, responsive UI.',                         color: '#8b5cf6' },
  { icon: '🪝', title: 'Custom Hooks',         desc: 'useUsers() and useUser(id) abstract all API logic with module-level caching and cleanup via useRef.',    color: '#d946ef' },
  { icon: '🌐', title: 'Context API',          desc: 'SearchContext lifts search/filter/sort state to the provider level — no prop drilling needed.',          color: '#f59e0b' },
  { icon: '📡', title: 'JSONPlaceholder API',  desc: 'Live REST data fetched client-side + proxied through /api/users with ISR revalidation.',                 color: '#10b981' },
  { icon: '🎨', title: 'Modern UI/UX',         desc: 'Glassmorphism surfaces, gradient accents, skeleton loaders, CSS animations, and full responsiveness.',   color: '#0ea5e9' },
];

const STEPS = [
  { n: '01', title: 'Next.js Setup',       desc: 'create-next-app with App Router, TypeScript off, src-dir off — mirrors original CRA structure.' },
  { n: '02', title: 'API Route',           desc: 'app/api/users/route.js proxies JSONPlaceholder, adds ISR revalidation and server-side metadata.' },
  { n: '03', title: 'App Router Pages',    desc: 'app/page.js, app/users/page.js, app/users/[id]/page.js, app/about/page.js — same routes, new paradigm.' },
  { n: '04', title: 'Client Components',   desc: "Every interactive component gets 'use client' — hooks, event handlers, and browser APIs work as before." },
  { n: '05', title: 'next/navigation',     desc: 'useRouter → useRouter from next/navigation. <Link> replaces <NavLink>. usePathname for active states.' },
  { n: '06', title: 'Vercel Deploy',       desc: 'Push to GitHub → connect on Vercel → auto CI/CD pipeline with zero config. Live in minutes.' },
];

export default function Home() {
  const router = useRouter();
  return (
    <div className={styles.home}>
      <MeshBackground />
      <section className={styles['home__hero']}>
        <div className={styles['home__hero-left']}>
          <div className={`${styles['home__badge']} mono`}>
            <span className={styles['home__badge-dot']} />
            Final Year Project · BS Computer Science
          </div>
          <h1 className={`${styles['home__h1']} display`}>
            <span className={styles['home__h1-small']}>Welcome to</span>
            <span className={`${styles['home__h1-main']} grad-text`}>UserVerse</span>
            <span className={styles['home__h1-sub']}>Now on Next.js 16</span>
          </h1>
          <p className={styles['home__desc']}>
            Explore <strong>10 real users</strong> fetched live from a REST API.
            Migrated from React to <strong>Next.js 16</strong> with App Router,
            API routes, and ISR caching.
          </p>
          <div className={styles['home__ctas']}>
            <button className={styles['home__btn-primary']} onClick={() => router.push('/users')}>
              Explore Users<span className={styles['home__btn-arrow']}>→</span>
            </button>
            <button className={styles['home__btn-ghost']} onClick={() => router.push('/about')}>
              View Docs
            </button>
          </div>
          <div className={styles['home__techs']}>
            {['Next.js 16', 'React 19', 'App Router', 'API Routes', 'Custom Hooks', 'ISR'].map(t => (
              <span key={t} className={`${styles['home__tech']} mono`}>{t}</span>
            ))}
          </div>
        </div>
        <div className={styles['home__hero-right']}>
          <div className={styles['home__mockcard']}>
            <div className={styles['home__mockcard-top']}>
              <div className={styles['home__mockcard-dots']}>
                <span style={{ background: '#ef4444' }} /><span style={{ background: '#f59e0b' }} /><span style={{ background: '#10b981' }} />
              </div>
              <span className={`${styles['home__mockcard-url']} mono`}>/api/users → jsonplaceholder</span>
            </div>
            <div className={`${styles['home__mockcard-status']} mono`}>
              <span className={styles['home__mockcard-status-dot']} />200 OK — 10 records
            </div>
            <div className={styles['home__mockcard-list']}>
              {[
                { name: 'Leanne Graham',    u: 'bret',      c: '#6366f1' },
                { name: 'Ervin Howell',     u: 'antonette', c: '#d946ef' },
                { name: 'Clementine B.',    u: 'samantha',  c: '#10b981' },
                { name: 'Patricia L.',      u: 'karianne',  c: '#f59e0b' },
                { name: 'Chelsey Dietrich', u: 'kamren',    c: '#0ea5e9' },
              ].map((u, i) => (
                <div key={u.u} className={styles['home__mockcard-row']} style={{ animationDelay: `${i * 110}ms` }}>
                  <div className={styles['home__mockcard-av']} style={{ background: `${u.c}22`, color: u.c, border: `1px solid ${u.c}44` }}>{u.name[0]}</div>
                  <div className={styles['home__mockcard-info']}>
                    <p className={styles['home__mockcard-name']}>{u.name}</p>
                    <p className={`${styles['home__mockcard-user']} mono`}>@{u.u}</p>
                  </div>
                  <span className={styles['home__mockcard-arr']} style={{ color: u.c }}>›</span>
                </div>
              ))}
            </div>
            <button className={styles['home__mockcard-cta']} onClick={() => router.push('/users')}>View all 10 users →</button>
          </div>
        </div>
      </section>

      <section className={styles['home__stats']}>
        {STATS.map(s => (
          <div key={s.label} className={styles['home__stat']} style={{ '--sc': s.color }}>
            <span className={styles['home__stat-icon']}>{s.icon}</span>
            <div className={`${styles['home__stat-num']} display`} style={{ color: s.color }}>
              <CountUp target={s.n} suffix={s.s} />
            </div>
            <p className={styles['home__stat-label']}>{s.label}</p>
          </div>
        ))}
      </section>

      <section className={styles['home__features']}>
        <div className={styles['home__section-head']}>
          <span className={`${styles['home__eyebrow']} mono`}>WHAT&apos;S INSIDE</span>
          <h2 className={`${styles['home__section-h2']} display`}>Every Concept<br />Demonstrated</h2>
          <p className={styles['home__section-p']}>From hooks to API routes — all key Next.js patterns in one project.</p>
        </div>
        <div className={styles['home__feat-grid']}>
          {FEATURES.map((f, i) => (
            <div key={f.title} className={styles['home__feat-card']} style={{ '--fc': f.color, animationDelay: `${i * 70}ms` }}>
              <div className={styles['home__feat-icon']} style={{ background: `${f.color}15`, color: f.color }}>{f.icon}</div>
              <h3 className={`${styles['home__feat-title']} display`} style={{ color: f.color }}>{f.title}</h3>
              <p className={styles['home__feat-desc']}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles['home__steps']}>
        <div className={styles['home__section-head']}>
          <span className={`${styles['home__eyebrow']} mono`}>MIGRATION JOURNEY</span>
          <h2 className={`${styles['home__section-h2']} display`}>React → Next.js</h2>
        </div>
        <div className={styles['home__steps-grid']}>
          {STEPS.map((s, i) => (
            <div key={s.n} className={styles['home__step']} style={{ animationDelay: `${i * 80}ms` }}>
              <div className={`${styles['home__step-num']} mono`}>{s.n}</div>
              <div>
                <h4 className={`${styles['home__step-title']} display`}>{s.title}</h4>
                <p className={styles['home__step-desc']}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles['home__banner']}>
        <div className={styles['home__banner-glow']} aria-hidden="true" />
        <span className={`${styles['home__eyebrow']} mono`} style={{ color: 'rgba(255,255,255,0.5)' }}>🎓 FINAL YEAR PROJECT</span>
        <h2 className={`${styles['home__banner-h2']} display`}>
          Built by <span className="grad-text">Iqra Aslam</span><br />with Next.js 16
        </h2>
        <p className={styles['home__banner-p']}>
          Migrated from React CRA to Next.js App Router — same design, better performance, full-stack capability.
        </p>
        <div className={styles['home__ctas']}>
          <button className={styles['home__btn-primary']} onClick={() => router.push('/users')}>Open User Directory →</button>
          <button className={styles['home__btn-ghost']} onClick={() => router.push('/about')}>View Documentation</button>
        </div>
      </section>
    </div>
  );
}
