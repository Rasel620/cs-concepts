import { SUBJECTS, EXAM_QS, byId } from './data';

// Search index over every concept, plus the exam questions mapped to their
// chapters — same coverage as the original site's search.
export const INDEX = [];

SUBJECTS.forEach((s) =>
  s.chapters.forEach((ch) =>
    ch.concepts.forEach((c) => {
      INDEX.push({
        s: s.id,
        ch: ch.id,
        subj: s.name,
        chap: ch.title,
        t: c.t,
        text: (c.t + ' ' + c.bn + ' ' + ch.title + ' ' + s.name + ' ' + c.def).toLowerCase(),
      });
    })
  )
);

EXAM_QS.forEach((q) => {
  const s = byId(q.s);
  if (!s) return;
  const ch = s.chapters.find((c) => c.id === q.ch);
  if (!ch) return;
  INDEX.push({
    s: q.s,
    ch: q.ch,
    subj: s.name,
    chap: ch.title,
    t: (q.q || '').replace(/^Combined Bank 2026:\s*/, ''),
    text: ('exam question recruitment test 2026 ' + q.q + ' ' + ch.title + ' ' + s.name).toLowerCase(),
  });
});

export function searchIndex(query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return null;
  return INDEX.filter((i) => i.text.includes(q)).slice(0, 10);
}
