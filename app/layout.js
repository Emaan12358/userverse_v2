import './globals.css';
import './app.css';
import Navbar from '../components/Navbar';
import { SearchProvider } from '../context/SearchContext';

export const metadata = {
  title: 'UserVerse — Next.js',
  description: 'A production-grade Next.js app by Iqra Aslam · Final Year Project',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SearchProvider>
          <div className="app">
            <Navbar />
            <main className="app__main">
              {children}
            </main>
            <footer className="app__footer">
              <div className="app__footer-inner">
                <div className="app__footer-brand">
                  <div className="app__footer-logo display">UV</div>
                  <div>
                    <p className="app__footer-name display">UserVerse</p>
                    <p className="app__footer-by mono">by Iqra Aslam · Final Year Project</p>
                  </div>
                </div>
                <div className="app__footer-chips">
                  {['Next.js 16', 'React 19', 'App Router', 'API Routes', 'Custom Hooks', 'ISR'].map(c => (
                    <span key={c} className="app__footer-chip mono">{c}</span>
                  ))}
                </div>
                <p className="app__footer-copy mono">© 2025 Iqra Aslam · BS Computer Science</p>
              </div>
            </footer>
          </div>
        </SearchProvider>
      </body>
    </html>
  );
}
