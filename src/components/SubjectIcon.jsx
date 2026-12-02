// Per-subject icon chips. The glyph SVGs in ../assets/icons/ were designed as
// one consistent line-icon set in Figma ("CS Concepts — Subject Icons") and
// exported from there; each subject also has its own colour, used for the
// glyph stroke (baked into the SVG) and for the chip's soft background tint.
import os from '../assets/icons/os.svg';
import net from '../assets/icons/net.svg';
import dbms from '../assets/icons/dbms.svg';
import ds from '../assets/icons/ds.svg';
import algo from '../assets/icons/algo.svg';
import oop from '../assets/icons/oop.svg';
import arch from '../assets/icons/arch.svg';
import compiler from '../assets/icons/compiler.svg';
import se from '../assets/icons/se.svg';
import sec from '../assets/icons/sec.svg';
import ai from '../assets/icons/ai.svg';
import ml from '../assets/icons/ml.svg';
import dl from '../assets/icons/dl.svg';
import nlp from '../assets/icons/nlp.svg';
import llm from '../assets/icons/llm.svg';
import sys from '../assets/icons/sys.svg';
import cloud from '../assets/icons/cloud.svg';
import bank from '../assets/icons/bank.svg';
import clang from '../assets/icons/clang.svg';
import web from '../assets/icons/web.svg';
import tel from '../assets/icons/tel.svg';
import gov from '../assets/icons/gov.svg';
import ict from '../assets/icons/ict.svg';

export const SUBJECT_COLORS = {
  os: '#6366f1',
  net: '#0284c7',
  dbms: '#d97706',
  ds: '#7c3aed',
  algo: '#e11d48',
  oop: '#c026d3',
  arch: '#0891b2',
  compiler: '#65a30d',
  se: '#ea580c',
  sec: '#dc2626',
  ai: '#9333ea',
  ml: '#059669',
  dl: '#2563eb',
  nlp: '#be185d',
  llm: '#ca8a04',
  sys: '#64748b',
  cloud: '#0369a1',
  bank: '#0d9488',
  clang: '#00599c',
  web: '#795548',
  tel: '#15803d',
  gov: '#831843',
  ict: '#06b6d4',
};

const ICONS = {
  os,
  net,
  dbms,
  ds,
  algo,
  oop,
  arch,
  compiler,
  se,
  sec,
  ai,
  ml,
  dl,
  nlp,
  llm,
  sys,
  cloud,
  bank,
  clang,
  web,
  tel,
  gov,
  ict,
};

export default function SubjectIcon({ id }) {
  const color = SUBJECT_COLORS[id];
  if (!color || !ICONS[id]) return null;
  return (
    <span
      className="mono subj-icon"
      style={{
        background: `color-mix(in srgb, ${color} 15%, var(--surface2))`,
        borderColor: `color-mix(in srgb, ${color} 38%, transparent)`,
      }}
    >
      <img src={ICONS[id]} alt="" aria-hidden="true" />
    </span>
  );
}
