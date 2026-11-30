import { useCallback, useEffect, useState } from 'react';
import { byId } from './data';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import SubjectPage from './components/SubjectPage';

function parseHash(raw) {
  const h = (raw || '').replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean);
  if (parts[0] === 's' && parts[1]) return { sid: parts[1], chid: parts[2] || null };
  return { sid: null, chid: null };
}

export default function App() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  const [openSubjects, setOpenSubjects] = useState(() => new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Navigation renders the target view directly in JS and keeps the hash in
  // sync — a plain "#/..." anchor tap can silently do nothing in some phone
  // webviews, which is why the original site navigated this way too.
  const navigateTo = useCallback((hash) => {
    try {
      if (window.location.hash !== hash) window.location.hash = hash;
    } catch (err) {
      /* ignore */
    }
    setRoute(parseHash(hash));
    setDrawerOpen(false);
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!route.sid) window.scrollTo(0, 0);
  }, [route.sid]);

  const toggleSubject = useCallback((id) => {
    setOpenSubjects((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const subject = route.sid ? byId(route.sid) : null;
  const chapter = subject
    ? subject.chapters.find((c) => c.id === route.chid) || subject.chapters[0]
    : null;

  // The active subject is always expanded in the tree.
  const effectiveOpen = new Set(openSubjects);
  if (subject) effectiveOpen.add(subject.id);

  return (
    <>
      <TopBar onMenu={() => setDrawerOpen((o) => !o)} onNavigate={navigateTo} />
      <div
        className={`backdrop${drawerOpen ? ' show' : ''}`}
        id="backdrop"
        onClick={() => setDrawerOpen(false)}
      ></div>
      <div className="layout">
        <Sidebar
          activeSid={subject ? subject.id : null}
          activeChid={chapter ? chapter.id : null}
          openSubjects={effectiveOpen}
          onToggleSubject={toggleSubject}
          onNavigate={navigateTo}
          drawerOpen={drawerOpen}
        />
        <main id="main">
          {subject && chapter ? (
            <SubjectPage subject={subject} chapter={chapter} onNavigate={navigateTo} />
          ) : (
            <Home onNavigate={navigateTo} />
          )}
        </main>
      </div>
      <footer>
        <div>
          CS Concepts — চাকরির প্রস্তুতির জন্য বাংলায় সাজানো CSE নোট। সহজ ব্যাখ্যা, বাস্তব
          উদাহরণ আর diagram — পড়লেই concept পরিষ্কার।
        </div>
      </footer>
    </>
  );
}
