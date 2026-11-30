import { useEffect, useRef, useState } from 'react';
import { searchIndex } from '../searchIndex';

export default function TopBar({ onMenu, onNavigate }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const hits = open ? searchIndex(query) : null;

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    setQuery('');
    onNavigate(href);
  };

  return (
    <div className="topbar">
      <div className="topbar-in">
        <button
          id="menuBtn"
          className="menu-btn"
          type="button"
          aria-label="Subject ও Chapter-এর তালিকা খুলুন"
          onClick={onMenu}
        >
          ☰
        </button>
        <a
          className="brand"
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/');
          }}
        >
          <img
            className="brand-mark"
            src={`${import.meta.env.BASE_URL}logo.svg`}
            alt="CS Concepts logo"
          />
          <span>
            <b>CS Concepts</b>
            <span>Assistant Programmer · Job Preparation</span>
          </span>
        </a>
        <div className="search" ref={wrapRef}>
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            id="searchInput"
            type="search"
            placeholder="Concept খুঁজুন — যেমন: deadlock, ACID, RAG, BST…"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
          />
          <div className={`search-results${open && hits ? ' open' : ''}`} id="searchResults">
            {hits &&
              (hits.length ? (
                hits.map((i, k) => (
                  <a key={k} href={`#/s/${i.s}/${i.ch}`} onClick={(e) => go(e, `#/s/${i.s}/${i.ch}`)}>
                    <b>{i.t}</b>
                    <small>
                      {i.subj} · {i.chap}
                    </small>
                  </a>
                ))
              ) : (
                <a>কিছু পাওয়া যায়নি — অন্য শব্দে চেষ্টা করুন</a>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
