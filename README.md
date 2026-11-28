# Java Interview Practice

A React + Vite coding-practice dashboard for the fixed 100-question Java interview bank.

## Features
- 100 numbered questions across the 10 locked fingerprints
- Dashboard counters and fingerprint completion
- Search and status filters
- Java editor with local draft autosave
- Review notes, dated attempt history, and restore previous attempts
- Mark solved / needs retry / save attempt
- Responsive desktop and mobile layout

## Run
Install Node.js 18+, then:
```bash
cd frontend
npm install
npm run dev
```

## Current scope
This version records self-review decisions; it does not yet compile or execute Java code. Question statements are practice prompts and can be expanded. Progress is stored in browser localStorage; no login or cloud database is configured.

For an automatic judge, run untrusted Java in an isolated sandbox with networking disabled and CPU, memory, and time limits.
