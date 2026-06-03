# UserVerse — Next.js 16

Migrated from React CRA (React Router v6) to **Next.js 16 App Router**.  
Same pages, same design, same custom hooks — now with API routes and ISR.

## Pages

| Route | File | Notes |
|-------|------|-------|
| `/` | `app/page.js` | Home hero + stats |
| `/users` | `app/users/page.js` | Search / filter / sort directory |
| `/users/:id` | `app/users/[id]/page.js` | User profile with tabs |
| `/about` | `app/about/page.js` | Docs + tech stack |
| `404` | `app/not-found.js` | Next.js catch-all |
| `/api/users` | `app/api/users/route.js` | **API route** — proxies JSONPlaceholder with ISR |

## Key Migration Changes

| React CRA | Next.js |
|-----------|---------|
| `react-router-dom` | Next.js filesystem router |
| `<BrowserRouter>` + `<Routes>` | `app/` directory |
| `useNavigate()` | `useRouter()` from `next/navigation` |
| `<NavLink>` | `<Link>` + `usePathname()` |
| `useParams()` | `useParams()` from `next/navigation` |
| No API layer | `app/api/users/route.js` |
| CRA `public/index.html` | `app/layout.js` |

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm i -g vercel
vercel          # follow prompts — done in ~60 seconds
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repo → **Deploy**
4. Vercel auto-detects Next.js — zero config needed

Every `git push` after that triggers a new deployment automatically.

---
by Iqra Aslam · BS Computer Science · Final Year Project
