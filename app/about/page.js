import React from 'react';
import styles from './about.module.css';

const TECH = [
  { icon: '▲',  name: 'Next.js 16',          color: '#6366f1', desc: 'App Router, Server Components, ISR revalidation, built-in API routes, and Vercel-native deployment.' },
  { icon: '⚛️', name: 'React 19',             color: '#8b5cf6', desc: 'Component model, hooks (useState, useEffect, useCallback, useMemo, useRef), Suspense, and StrictMode.' },
  { icon: '🪝', name: 'Custom Hooks',         color: '#d946ef', desc: 'useUsers() and useUser(id) encapsulate all API calls with caching and cleanup via useRef.' },
  { icon: '🌐', name: 'Context API',          color: '#f59e0b', desc: 'SearchContext lifts query/filter/sort state to the layout level — zero prop drilling.' },
  { icon: '📡', name: 'JSONPlaceholder API',  color: '#10b981', desc: 'Fetches users, posts, todos, and albums via Promise.all. Proxied through /api/users with ISR.' },
  { icon: '🎨', name: 'Modern CSS',           color: '#0ea5e9', desc: 'CSS custom properties, glassmorphism, skeleton loaders, micro-interactions, and responsive design.' },
];

const STRUCTURE = [
  { path: 'app/layout.js',              desc: 'Root layout — HTML shell, Navbar, footer, SearchProvider wrapper' },
  { path: 'app/page.js',               desc: 'Home route (/) — hero, stats, features, migration steps, CTA' },
  { path: 'app/users/page.js',         desc: 'Users list (/users) — search, filter, sort, view toggle' },
  { path: 'app/users/[id]/page.js',    desc: 'User detail (/users/:id) — 4 tabs, donut chart, progress bar' },
  { path: 'app/about/page.js',         desc: 'Documentation (/about) — this page' },
  { path: 'app/not-found.js',          desc: 'Next.js 404 handler — catch-all with navigation actions' },
  { path: 'app/api/users/route.js',    desc: 'API route — proxies JSONPlaceholder, adds ISR + metadata' },
  { path: 'hooks/useUsers.js',         desc: 'useUsers() list hook; useUser(id) detail hook with cache Map' },
  { path: 'context/SearchContext.js',  desc: 'SearchProvider & useSearch() for global search/filter/sort state' },
  { path: 'utils/helpers.js',          desc: 'Pure helpers: avatarColor, initials, fmtUrl, truncate, completionRate' },
  { path: 'components/Navbar.js',      desc: 'Responsive navbar using next/link, usePathname, useRouter' },
  { path: 'components/UserCard.js',    desc: 'Accessible, animated user card using next/navigation' },
  { path: 'components/Loader.js',      desc: 'Loader spinner, SkeletonCard, ErrorState — all reusable' },
];

const CONCEPTS = [
  {
    title: 'Next.js App Router vs React Router',
    body: 'Next.js uses the filesystem as the router. app/page.js = /, app/users/page.js = /users, app/users/[id]/page.js = /users/:id. No <Routes> or <Route> needed — just create files. useRouter from next/navigation replaces useNavigate.',
  },
  {
    title: "'use client' — Server vs Client Components",
    body: "Next.js components are Server Components by default. Add 'use client' at the top for anything using hooks (useState, useEffect), browser APIs, or event handlers. Layout and static pages can be server components; interactive pages get 'use client'.",
  },
  {
    title: 'API Routes in Next.js',
    body: 'app/api/users/route.js exports GET (and other HTTP method handlers). These run on the server — perfect for proxying external APIs, adding auth, or enriching data. The next: { revalidate: 60 } option enables ISR (Incremental Static Regeneration).',
  },
  {
    title: 'Context API in App Router',
    body: "Providers must be client components. SearchProvider is wrapped in layout.js, giving all child pages access to search state via useSearch(). This is identical to the React version — the only change is 'use client' on the context file.",
  },
  {
    title: 'next/link vs react-router NavLink',
    body: "Next.js <Link> prefetches pages on hover for near-instant navigation. Active state detection uses usePathname() from next/navigation instead of NavLink's isActive prop. The pattern is nearly identical.",
  },
  {
    title: 'Deployment to Vercel',
    body: 'Push to GitHub → import on vercel.com → automatic CI/CD. Every git push triggers a build. Preview deployments for every PR. Zero config needed — Vercel detects Next.js automatically and optimizes the build.',
  },
];

export default function About() {
  return (
    <div className={`${styles.abt} page-wrapper`}>
      <header className={styles['abt__header']}>
        <span className={`${styles['abt__eyebrow']} mono`}>// DOCUMENTATION</span>
        <h1 className={`${styles['abt__title']} display`}>About UserVerse</h1>
        <p className={styles['abt__sub']}>
          Migrated from React CRA to Next.js 16 App Router — same pages, same design, full-stack capability with API routes and ISR.
        </p>
      </header>

      <section className={styles['abt__section']}>
        <h2 className={`${styles['abt__section-title']} display`}>Tech Stack</h2>
        <div className={styles['abt__tech-grid']}>
          {TECH.map((t, i) => (
            <div key={t.name} className={styles['abt__tech-card']} style={{ animationDelay: `${i * 60}ms` }}>
              <div className={styles['abt__tech-icon']} style={{ background: `${t.color}15`, color: t.color }}>{t.icon}</div>
              <div>
                <h3 className={`${styles['abt__tech-name']} display`} style={{ color: t.color }}>{t.name}</h3>
                <p className={styles['abt__tech-desc']}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles['abt__section']}>
        <h2 className={`${styles['abt__section-title']} display`}>Project Structure</h2>
        <div className={styles['abt__tree']}>
          {STRUCTURE.map(s => (
            <div key={s.path} className={styles['abt__tree-row']}>
              <span className={`${styles['abt__tree-path']} mono`}>{s.path}</span>
              <span className={styles['abt__tree-desc']}>{s.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles['abt__section']}>
        <h2 className={`${styles['abt__section-title']} display`}>Key Concepts</h2>
        <div className={styles['abt__concepts']}>
          {CONCEPTS.map((c, i) => (
            <div key={c.title} className={styles['abt__concept']} style={{ animationDelay: `${i * 70}ms` }}>
              <h3 className={`${styles['abt__concept-title']} display`}>{c.title}</h3>
              <p className={styles['abt__concept-body']}>{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className={`${styles['abt__footer']} mono`}>
        Next.js 16 · React 19 · App Router · API Routes · JSONPlaceholder · No external UI library · by Iqra Aslam
      </div>
    </div>
  );
}
