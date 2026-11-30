import { useEffect, useRef } from 'react';
import { CHAPTER_QA } from '../data';

// Renders a raw HTML string without adding a layout box of its own, so the
// markup flows exactly as it did in the original single-file site.
function Html({ html }) {
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;
}

function Concept({ c }) {
  return (
    <article className="concept">
      <h3>
        {c.t} <span className="bn">· {c.bn}</span>
      </h3>
      <div className="def">
        <span className="lbl">Definition (English)</span>
        <Html html={c.def} />
      </div>
      <Html html={c.body} />
      {c.exam ? (
        <div className="exambox">
          <span className="lbl">Job Exam Focus</span>
          <Html html={c.exam} />
        </div>
      ) : null}
    </article>
  );
}

function QaSection({ sid, chid }) {
  const qa = CHAPTER_QA[sid + '/' + chid];
  if (!qa) return null;
  return (
    <section className="qasec">
      <h2>Sample Questions — নমুনা প্রশ্ন ও পূর্ণ সমাধান</h2>
      <p className="qasec-sub">
        Concept আলোচনা শেষে এই chapter-এর নমুনা প্রশ্নগুলো ধারাবাহিকভাবে নম্বর দিয়ে সাজানো হলো —
        Sample Question 1, Sample Question 2, এভাবে সবগুলো। প্রতিটি প্রশ্নের ঠিক নিচেই আছে তার পূর্ণ
        উত্তর/সমাধান — figure, table ও ধাপে ধাপে হিসাবসহ। MCQ প্রশ্নগুলোতে সঠিক উত্তরের সঙ্গে কেন
        অন্য option গুলো ভুল, তাও ব্যাখ্যা করা আছে।
      </p>
      <Html html={qa} />
    </section>
  );
}

export default function SubjectPage({ subject: s, chapter: ch, onNavigate }) {
  const titleRef = useRef(null);

  useEffect(() => {
    const ct = titleRef.current;
    if (ct) {
      window.scrollTo(0, Math.max(0, ct.getBoundingClientRect().top + window.scrollY - 74));
    } else {
      window.scrollTo(0, 0);
    }
  }, [s.id, ch.id]);

  const idx = s.chapters.indexOf(ch);
  const prev = s.chapters[idx - 1];
  const next = s.chapters[idx + 1];

  const link = (e, href) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      <div className="crumb">
        <a href="#/" onClick={(e) => link(e, '#/')}>
          Home
        </a>{' '}
        › {s.name}
      </div>
      <div className="subj-head">
        <h1>{s.name}</h1>
        <p>
          <b>{s.bn}</b> — {s.desc}
        </p>
      </div>
      <div className="chapters" id="chapChips">
        {s.chapters.map((c) => (
          <button
            key={c.id}
            className={c.id === ch.id ? 'on' : ''}
            onClick={() => onNavigate(`#/s/${s.id}/${c.id}`)}
          >
            {c.title}
          </button>
        ))}
      </div>
      <h2 className="chap-title" ref={titleRef}>
        {ch.title}
      </h2>
      <p className="chap-intro">{ch.intro}</p>
      {ch.concepts.map((c, i) => (
        <Concept c={c} key={i} />
      ))}
      <QaSection sid={s.id} chid={ch.id} />
      <div className="pager">
        {prev ? (
          <a href={`#/s/${s.id}/${prev.id}`} onClick={(e) => link(e, `#/s/${s.id}/${prev.id}`)}>
            <small>← আগের chapter</small>
            {prev.title}
          </a>
        ) : (
          <span></span>
        )}
        {next ? (
          <a
            className="nx"
            href={`#/s/${s.id}/${next.id}`}
            onClick={(e) => link(e, `#/s/${s.id}/${next.id}`)}
          >
            <small>পরের chapter →</small>
            {next.title}
          </a>
        ) : (
          <span></span>
        )}
      </div>
    </>
  );
}
