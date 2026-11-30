import { SUBJECTS } from '../data';
import SubjectIcon from './SubjectIcon';

// PDF-style expandable tree: subjects expand/collapse, chapters are listed
// underneath, and tapping a chapter opens it directly.
export default function Sidebar({
  activeSid,
  activeChid,
  openSubjects,
  onToggleSubject,
  onNavigate,
  drawerOpen,
}) {
  const link = (e, href) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <nav className={`rail${drawerOpen ? ' open' : ''}`} id="rail" aria-label="Subjects">
      <a
        href="#/"
        className={`tree-home ${!activeSid ? 'on' : ''}`}
        onClick={(e) => link(e, '#/')}
      >
        <span className="mono">⌂</span>
        <span>সব Subject (Home)</span>
      </a>
      <h4>Subjects — Chapter Tree</h4>
      {SUBJECTS.map((s) => {
        const open = openSubjects.has(s.id);
        return (
          <div className="tree-subj" key={s.id}>
            <div className={`tree-srow ${activeSid === s.id ? 'active' : ''}`}>
              <button
                type="button"
                className="tree-arrow"
                aria-expanded={open}
                aria-label={`${s.name} chapter তালিকা`}
                onClick={() => onToggleSubject(s.id)}
              >
                {open ? '⌄' : '›'}
              </button>
              <a
                className="tree-sname"
                href={`#/s/${s.id}`}
                onClick={(e) => link(e, `#/s/${s.id}`)}
              >
                <SubjectIcon id={s.id} />
                <span>
                  {s.name}
                  <small>{s.bn}</small>
                </span>
              </a>
            </div>
            {open && (
              <div className="tree-chaps">
                {s.chapters.map((c) => (
                  <a
                    key={c.id}
                    className={`tree-ch ${activeSid === s.id && activeChid === c.id ? 'on' : ''}`}
                    href={`#/s/${s.id}/${c.id}`}
                    onClick={(e) => link(e, `#/s/${s.id}/${c.id}`)}
                  >
                    {c.title}
                  </a>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
