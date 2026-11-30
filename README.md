# CS Concepts

A Bangla study site for Assistant Programmer / IT job preparation, covering the core
Computer Science subjects in depth. Every concept starts with an English definition,
followed by a detailed Bangla explanation, real-life examples, comparison tables,
diagrams and a **Job Exam Focus** box. At the end of every chapter there are numbered
**Sample Questions** (Sample Question 1, 2, 3 …) with full worked answers.

**Live site:** https://rasel620.github.io/cs-concepts/

## Features

- 17 subjects, 81 chapters and 211 concepts, organised as a PDF-style expandable
  sidebar tree (subjects → chapters) — tapping a chapter opens it directly
- Concept search across all subjects, chapters and exam questions
- In-page diagrams and figures (SVG/CSS), comparison tables and step-by-step
  worked calculations (BST traversals, subnetting, scheduling, EMAT, and more)
- Light and dark appearance following the system setting
- Fully static — no backend or database

## Subjects

- Operating System
- Computer Networks
- DBMS & SQL
- Data Structure
- Algorithms
- Object-Oriented Programming
- Computer Architecture
- Compiler & Language Processors
- Software Engineering
- Cyber Security & Cryptography
- Artificial Intelligence
- Machine Learning
- Deep Learning
- Natural Language Processing
- Generative AI & LLM
- System Design & IT Systems
- Cloud Computing

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build

```bash
npm run build
```

The production build is written to `dist/` and is deployed to GitHub Pages by the
GitHub Actions workflow in `.github/workflows/deploy.yml` on every push to `main`.

## Tech

React + Vite. All content lives in `src/data/` as JSON, extracted from the original
single-file version of the site.


