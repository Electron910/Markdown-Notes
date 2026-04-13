require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const { getDb, runMigrations } = require('../config/database');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const seed = () => {
  runMigrations();
  const db = getDb();

  console.log('Seeding database...');

  const existingUser = db
    .prepare('SELECT id FROM users WHERE email = ?')
    .get('demo@notes.com');

  if (existingUser) {
    console.log('');
    console.log('Demo user already exists. Skipping seed.');
    console.log('  Email:    demo@notes.com');
    console.log('  Password: demo1234');
    console.log('');
    console.log('To reseed: delete backend/data/notes.db and run npm run seed again');
    process.exit(0);
  }

  const userId = uuidv4();
  const passwordHash = bcrypt.hashSync('demo1234', 12);

  db.prepare(
    'INSERT INTO users (id, username, email, password_hash) VALUES (?, ?, ?, ?)'
  ).run(userId, 'demouser', 'demo@notes.com', passwordHash);

  console.log('Created user  -> demo@notes.com / demo1234');

  const tagData = [
    { id: uuidv4(), name: 'Work',      color: '#9AB17A' },
    { id: uuidv4(), name: 'Personal',  color: '#C3CC9B' },
    { id: uuidv4(), name: 'Ideas',     color: '#FBE8CE' },
    { id: uuidv4(), name: 'Reference', color: '#E4DFB5' },
    { id: uuidv4(), name: 'Archive',   color: '#a8c5a0' },
  ];

  tagData.forEach((tag) => {
    db.prepare(
      'INSERT INTO tags (id, user_id, name, color) VALUES (?, ?, ?, ?)'
    ).run(tag.id, userId, tag.name, tag.color);
  });

  console.log('Created tags  ->', tagData.map((t) => t.name).join(', '));

  const notes = [
    {
      id: uuidv4(),
      title: 'Welcome to Markdown Notes',
      isPinned: 1,
      tagNames: ['Reference'],
      content: [
        '# Welcome to Markdown Notes',
        '',
        'This is your personal Markdown-powered notebook.',
        '',
        '## What you can do',
        '',
        '- **Create** notes with rich Markdown formatting',
        '- **Preview** your Markdown in real time',
        '- **Organise** notes with color-coded tags',
        '- **Search** across all your notes instantly',
        '- **Pin** important notes to the top',
        '- **Restore** previous versions any time',
        '',
        '## Keyboard Shortcuts',
        '',
        '| Shortcut | Action    |',
        '|----------|-----------|',
        '| Ctrl + S | Save note |',
        '| Tab      | Indent    |',
        '',
        '## Text Formatting',
        '',
        '**Bold** uses double asterisks.',
        '_Italic_ uses underscores.',
        '',
        '## Inline Code',
        '',
        'Use `backticks` for inline code.',
        '',
        '## Code Block',
        '',
        '```javascript',
        'const greet = (name) => `Hello, ${name}!`;',
        'console.log(greet("World"));',
        '```',
        '',
        '## Blockquote',
        '',
        '> "The best way to predict the future is to invent it."',
        '> — Alan Kay',
        '',
        '## Links',
        '',
        'Visit [GitHub](https://github.com).',
        '',
        '---',
        '',
        'Happy writing!',
      ].join('\n'),
    },

    {
      id: uuidv4(),
      title: 'Project Roadmap Q1 2025',
      isPinned: 1,
      tagNames: ['Work'],
      content: [
        '# Project Roadmap Q1 2025',
        '',
        '## Overview',
        '',
        'Engineering goals for the first quarter.',
        '',
        '## January',
        '',
        '- [x] Set up monorepo structure',
        '- [x] Implement CI/CD pipeline',
        '- [x] Complete API design review',
        '- [ ] Launch internal beta',
        '',
        '## February',
        '',
        '- [ ] User authentication hardening',
        '- [ ] Performance audit',
        '- [ ] Accessibility pass (WCAG 2.1 AA)',
        '- [ ] Load testing',
        '',
        '## March',
        '',
        '- [ ] Public launch',
        '- [ ] Onboard first 100 users',
        '- [ ] Set up error monitoring',
        '- [ ] Retrospective',
        '',
        '## Team',
        '',
        '| Name  | Role             | Focus          |',
        '|-------|------------------|----------------|',
        '| Alice | Engineering Lead | Backend, Infra |',
        '| Bob   | Frontend         | React, UI      |',
        '| Carol | Design           | UX, Figma      |',
        '| Dave  | DevOps           | Docker, CI     |',
        '',
        '## Risk Register',
        '',
        '> High Risk: Third-party API rate limits may affect sync.',
        '> Mitigation: Implement request queuing with exponential backoff.',
        '',
        '```bash',
        'k6 run --vus 50 --duration 30s load-test.js',
        '```',
      ].join('\n'),
    },

    {
      id: uuidv4(),
      title: 'JavaScript Tips and Tricks',
      isPinned: 0,
      tagNames: ['Work', 'Reference'],
      content: [
        '# JavaScript Tips and Tricks',
        '',
        'A living reference of patterns and gotchas.',
        '',
        '## Nullish Coalescing vs OR',
        '',
        '```javascript',
        'const a = null ?? "default";   // "default"',
        'const b = 0 ?? "default";      // 0',
        'const c = 0 || "default";      // "default"',
        '```',
        '',
        '## Optional Chaining',
        '',
        '```javascript',
        'const city = user?.address?.city ?? "Unknown";',
        'const first = arr?.[0]?.name;',
        '```',
        '',
        '## Array Methods',
        '',
        '| Method  | Returns | Mutates | Use Case            |',
        '|---------|---------|---------|---------------------|',
        '| map     | Array   | No      | Transform items     |',
        '| filter  | Array   | No      | Keep matching items |',
        '| reduce  | Any     | No      | Accumulate value    |',
        '| find    | Item    | No      | First match         |',
        '| some    | Boolean | No      | Any match?          |',
        '| every   | Boolean | No      | All match?          |',
        '',
        '## Debounce',
        '',
        '```javascript',
        'const debounce = (fn, delay) => {',
        '  let timer;',
        '  return (...args) => {',
        '    clearTimeout(timer);',
        '    timer = setTimeout(() => fn(...args), delay);',
        '  };',
        '};',
        '```',
        '',
        '## Promise.allSettled',
        '',
        '```javascript',
        'const results = await Promise.allSettled(',
        '  urls.map((url) => fetch(url).then((r) => r.json()))',
        ');',
        'const successes = results',
        '  .filter((r) => r.status === "fulfilled")',
        '  .map((r) => r.value);',
        '```',
      ].join('\n'),
    },

    {
      id: uuidv4(),
      title: 'Reading List 2025',
      isPinned: 0,
      tagNames: ['Personal'],
      content: [
        '# Reading List 2025',
        '',
        '## Currently Reading',
        '',
        '- **The Pragmatic Programmer** — David Thomas and Andrew Hunt',
        '- **Designing Data-Intensive Applications** — Martin Kleppmann',
        '',
        '## To Read',
        '',
        '### Technical',
        '',
        '- Clean Architecture — Robert C. Martin',
        '- A Philosophy of Software Design — John Ousterhout',
        '- Database Internals — Alex Petrov',
        '',
        '### Non-Technical',
        '',
        '- Deep Work — Cal Newport',
        '- Atomic Habits — James Clear',
        '- The Art of Thinking Clearly — Rolf Dobelli',
        '',
        '## Finished',
        '',
        '| Title                   | Author            | Rating  |',
        '|-------------------------|-------------------|---------|',
        '| The Phoenix Project     | Gene Kim          | 5 stars |',
        '| You Don\'t Know JS       | Kyle Simpson      | 5 stars |',
        '| The Lean Startup        | Eric Ries         | 4 stars |',
        '| Zero to One             | Peter Thiel       | 4 stars |',
        '| Sapiens                 | Yuval Noah Harari | 5 stars |',
        '',
        '## Note',
        '',
        '> A book a month is 12 books a year. That is 120 books in a decade.',
        '',
        'Track progress every Sunday.',
      ].join('\n'),
    },

    {
      id: uuidv4(),
      title: 'App Ideas Brainstorm',
      isPinned: 0,
      tagNames: ['Ideas'],
      content: [
        '# App Ideas Brainstorm',
        '',
        'Raw ideas — no filtering, just capture.',
        '',
        '## SaaS Ideas',
        '',
        '1. **Posture Coach** — webcam and ML to detect bad posture',
        '2. **Async Standup** — voice-first async standups for remote teams',
        '3. **Contract Summariser** — paste legal text, get plain English',
        '4. **Mood Journal** — private journaling with mood trend charts',
        '5. **Focus Blocks** — time-blocking that syncs with Google Calendar',
        '',
        '## CLI Tools',
        '',
        '- Git commit message linter',
        '- Local environment variable manager with encryption',
        '- AI-powered TODO pruner',
        '',
        '## Evaluation Criteria',
        '',
        '| Idea             | Pain | Market | Build  | Revenue  |',
        '|------------------|------|--------|--------|----------|',
        '| Posture Coach    | 7    | Large  | 3 mos  | Yes      |',
        '| Async Standup    | 8    | Medium | 2 mos  | Yes      |',
        '| Contract Summary | 9    | Large  | 1 mo   | Yes      |',
        '| Focus Blocks     | 6    | Large  | 1 mo   | Freemium |',
      ].join('\n'),
    },

    {
      id: uuidv4(),
      title: 'SQL Quick Reference',
      isPinned: 0,
      tagNames: ['Reference', 'Work'],
      content: [
        '# SQL Quick Reference',
        '',
        '## Basic Select',
        '',
        '```sql',
        'SELECT column1, column2',
        'FROM table_name',
        'WHERE condition',
        'ORDER BY column1 DESC',
        'LIMIT 10 OFFSET 20;',
        '```',
        '',
        '## Joins',
        '',
        '```sql',
        'SELECT u.name, n.title',
        'FROM users u',
        'INNER JOIN notes n ON u.id = n.user_id',
        'LEFT  JOIN tags  t ON t.user_id = u.id',
        'WHERE u.created_at > \'2024-01-01\';',
        '```',
        '',
        '## Aggregations',
        '',
        '```sql',
        'SELECT user_id,',
        '       COUNT(*)             AS total_notes,',
        '       MAX(updated_at)      AS last_activity',
        'FROM notes',
        'GROUP BY user_id',
        'HAVING COUNT(*) > 5',
        'ORDER BY total_notes DESC;',
        '```',
        '',
        '## CTEs',
        '',
        '```sql',
        'WITH active_users AS (',
        '  SELECT user_id, COUNT(*) AS cnt',
        '  FROM notes',
        '  WHERE updated_at > datetime(\'now\', \'-30 days\')',
        '  GROUP BY user_id',
        ')',
        'SELECT u.username, a.cnt',
        'FROM users u',
        'JOIN active_users a ON u.id = a.user_id',
        'ORDER BY a.cnt DESC;',
        '```',
        '',
        '## SQLite Specifics',
        '',
        '| Feature       | Syntax                         |',
        '|---------------|--------------------------------|',
        '| Current time  | datetime(\'now\')                |',
        '| Relative time | datetime(\'now\', \'-7 days\')   |',
        '| FTS search    | WHERE tbl MATCH \'keyword*\'    |',
      ].join('\n'),
    },

    {
      id: uuidv4(),
      title: 'Weekly Journal Week 3',
      isPinned: 0,
      tagNames: ['Personal'],
      content: [
        '# Weekly Journal Week 3',
        '',
        '## What went well',
        '',
        '- Shipped the notes app MVP ahead of schedule',
        '- Finally understood SQLite FTS5 triggers',
        '- Had a great 1:1 with my mentor',
        '- Ran 4 times this week, target was 3',
        '',
        '## What was hard',
        '',
        '- Debugging the SQL migration parsing took 2 hours',
        '- Sleep schedule slipped to 6h instead of 7.5h',
        '',
        '## What I learned',
        '',
        '1. better-sqlite3 uses synchronous I/O',
        '2. SQLite WAL mode is essential for concurrent reads',
        '3. CSS custom properties make theming very easy',
        '4. Debounce fires after quiet period ends',
        '5. Throttle fires at most once per interval',
        '',
        '## Next Week Goals',
        '',
        '- [ ] Write unit tests for the Notes model',
        '- [ ] Add Dockerfile and docker-compose',
        '- [ ] Read chapter 5 of Designing Data-Intensive Applications',
        '',
        '## Quote of the Week',
        '',
        '> "Make it work, make it right, make it fast — in that order."',
        '> — Kent Beck',
      ].join('\n'),
    },

    {
      id: uuidv4(),
      title: 'Docker and Deployment Notes',
      isPinned: 0,
      tagNames: ['Work', 'Reference'],
      content: [
        '# Docker and Deployment Notes',
        '',
        '## Basic Commands',
        '',
        '```bash',
        'docker build -t myapp:latest .',
        'docker run -p 5000:5000 --env-file .env myapp:latest',
        'docker ps',
        'docker logs <container_id> -f',
        'docker exec -it <container_id> sh',
        '```',
        '',
        '## Multi-stage Dockerfile',
        '',
        '```dockerfile',
        'FROM node:20-alpine AS builder',
        'WORKDIR /app',
        'COPY package*.json ./',
        'RUN npm ci --only=production',
        '',
        'FROM node:20-alpine',
        'WORKDIR /app',
        'COPY --from=builder /app/node_modules ./node_modules',
        'COPY . .',
        'EXPOSE 5000',
        'CMD ["node", "server.js"]',
        '```',
        '',
        '## Environment Checklist',
        '',
        '- [ ] NODE_ENV set to production',
        '- [ ] Strong JWT_SECRET (32 plus characters)',
        '- [ ] DB_PATH points to persistent volume',
        '- [ ] FRONTEND_URL set to actual domain',
        '- [ ] HTTPS enabled',
        '',
        '## Health Check',
        '',
        '```bash',
        'curl https://your-api.com/api/health',
        '```',
      ].join('\n'),
    },
  ];

  const insertNote = db.prepare(
    'INSERT INTO notes (id, user_id, title, content, is_pinned) VALUES (?, ?, ?, ?, ?)'
  );

  const insertNoteTag = db.prepare(
    'INSERT OR IGNORE INTO note_tags (note_id, tag_id) VALUES (?, ?)'
  );

  const insertVersion = db.prepare(
    'INSERT INTO note_versions (id, note_id, title, content, version_number) VALUES (?, ?, ?, ?, ?)'
  );

  const seedAll = db.transaction(() => {
    notes.forEach((note) => {
      insertNote.run(
        note.id,
        userId,
        note.title,
        note.content,
        note.isPinned
      );

      note.tagNames.forEach((tagName) => {
        const tag = tagData.find((t) => t.name === tagName);
        if (tag) insertNoteTag.run(note.id, tag.id);
      });

      insertVersion.run(
        uuidv4(),
        note.id,
        note.title,
        note.content,
        1
      );
    });
  });

  seedAll();

  console.log('Seeded notes  ->', notes.length, 'notes created');
  console.log('');
  console.log('-----------------------------');
  console.log('  Demo credentials');
  console.log('  Email:    demo@notes.com');
  console.log('  Password: demo1234');
  console.log('-----------------------------');
  console.log('');
  console.log('Done! Start the server with: npm run dev');
};

seed();