# Java Interview Practice

React + Vite dashboard for the fixed 100-question Java interview bank and 10 locked fingerprints.

## Included
- Dashboard totals: 100 questions, solved, unsolved, and saved attempts
- Overall and fingerprint-wise progress
- Search and status filters
- Question details, approach hints, and examples
- Java solution editor with local autosave
- Personal review notes
- Save attempt / mark solved / needs retry
- Timestamped attempt history and restore previous code
- Responsive layout

## Run locally
Node.js 18+:
```bash
cd frontend
npm install
npm run dev
```

## Limitations
This MVP uses self-review verdicts. It does not yet compile or execute Java or use a secure judge. Browser localStorage is used; no login, cloud sync, or database is configured. The question numbers and fingerprint assignment are fixed; statements/examples are currently starter prompts and require detailed completion.

For a future automatic judge, use an isolated execution sandbox with network disabled and strict CPU, memory, and timeout limits.
