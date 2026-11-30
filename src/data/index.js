import subjects from './subjects.js';
import examQs from './examQs.json';
import chapterQa from './chapterQa.js';

export const SUBJECTS = subjects;
export const EXAM_QS = examQs;
export const CHAPTER_QA = chapterQa;

export const byId = (id) => SUBJECTS.find((s) => s.id === id);
export const chapCount = (s) => s.chapters.length;
export const conceptCount = (s) =>
  s.chapters.reduce((a, c) => a + c.concepts.length, 0);
