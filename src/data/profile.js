// Interactive lab copy. Keep in sync with index.html and the two-page resume.
export const profile = {
  name: 'Jayesh Kumar Singh',
  first: 'Jayesh',
  role: 'Full-Stack AI Engineer',
  available: 'Open to new roles',
  heroLine: 'Explore the stack.',
  heroSub: 'Pick a technology to follow a simulated build, from code to a working example.',
  aboutHead: 'From access requests to code review.',
  about: [
    'I build data-backed features for enterprise teams. At EESL I work on access approvals, document search and employee offboarding. My work spans the Angular screens, .NET APIs and SQL queries behind them.',
    'On SPECTRA Remediate I test whether a proposed patch actually changes the result of a static check. On Soft Wellness our team has to decide when the evidence is too weak to make an imaging task available.',
  ],
  facts: [
    { k: '3+ yrs', v: 'shipping production software' },
    { k: '8.6', v: 'CGPA, B.Tech Information Technology' },
    { k: '3', v: 'featured projects' },
    { k: '20', v: 'interactive technology demos' },
  ],
  cta: {
    label: 'Start a conversation',
    href: 'mailto:jayesh.singh431@gmail.com?subject=About%20a%20role',
  },
  links: [
    { label: 'Email', short: 'jayesh.singh431@gmail.com', href: 'mailto:jayesh.singh431@gmail.com' },
    { label: 'LinkedIn', short: 'in/singhkjayesh', href: 'https://www.linkedin.com/in/singhkjayesh/' },
    { label: 'GitHub', short: 'Jayesh049', href: 'https://github.com/Jayesh049' },
    { label: 'Resume', short: 'PDF, two pages', href: 'Resume.pdf' },
  ],
};

// The header over the six cards. `hi` is the part of the title set in gold.
export const skillsHead = {
  eyebrow: 'Skills and expertise',
  title: 'Full-stack capabilities, real-world impact.',
  hi: 'real-world impact.',
  lede: 'Six disciplines I work across every week, from the interface a user touches to the query plan underneath it, and the client call when it breaks.',
};

// Each card's `more` link goes to the part of the page that shows the work.
export const disciplines = [
  {
    title: 'Frontend',
    more: { label: 'See the work', href: '#work' },
    line: 'Interfaces that stay quick once the data is real.',
    skills: [
      'React.js and Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Redux, component-driven UI',
      'REST integration, responsive UX',
    ],
  },
  {
    title: 'Backend',
    more: { label: 'See the work', href: '#work' },
    line: 'APIs, auth and the schema they sit on.',
    skills: [
      'Node.js, Express.js, Fastify',
      '.NET (C#) REST APIs',
      'JWT and Azure AD role-based access',
      'PostgreSQL, MySQL, MSSQL, MongoDB, Prisma',
      'File uploads, aggregations',
      'Query and API performance',
    ],
  },
  {
    title: 'Design and structure',
    more: { label: 'See it in a fix', href: '#film' },
    line: 'Decided before the first file, not after the first bug.',
    skills: [
      'System design and service boundaries',
      'OOP that models the real domain',
      'Data structures and algorithms',
      'Schema design and normalisation',
      'Code review and refactoring',
    ],
  },
  {
    title: 'Data and analysis',
    more: { label: 'See the roles', href: '#experience' },
    line: 'Reading what the system is actually doing.',
    skills: [
      'SQL, joins and window functions',
      'MongoDB aggregation pipelines',
      'Query plans and index tuning',
      'Reporting dashboards from live data',
      'Turning logs into a number someone can act on',
    ],
  },
  {
    title: 'Tickets and clients',
    more: { label: 'See the roles', href: '#experience' },
    line: 'Follow a report from triage through verification.',
    skills: [
      'Live triage and root cause',
      'Client calls during the incident',
      'SLA timers and approval routing',
      'Audit trails and verify or reject flows',
      'Compliance review dashboards',
    ],
  },
  {
    title: 'AI in the loop',
    more: { label: 'See it in a fix', href: '#film' },
    line: 'Fast when it helps, checked because it can be wrong.',
    skills: [
      'OpenAI and Claude APIs in .NET and Node.js',
      'RAG: embeddings and vector search',
      'MCP servers and tool calling',
      'Evaluation gates before a model is served',
      'Safety checks before the model is called',
    ],
  },
];

export const work = [
  {
    name: 'SPECTRA Remediate',
    question: 'Why did two fixes stop at review?',
    steps: ['Finding', 'Patch', 'Recheck', 'Review'],
    decision: 'Two queries had an uncertain SQL dialect. Rewriting them could change their meaning, so the tool left both for a developer. The example pull request shows what the reviewer sees.',
    evidence: 'https://github.com/Jayesh049/spectra-demo/pull/1',
    evidenceLabel: 'Inspect the example pull request',
    year: '2026',
    kind: 'AppSec remediation agent',
    description:
      'I built a review workflow for proposed security fixes. SPECTRA detected all 21 findings in my seeded benchmark. Of 14 eligible patches, 12 passed static checks. The checks rejected all 14 comment-only controls. These results apply only to my project fixtures.',
    stack: ['TypeScript', 'Next.js', 'Fastify', 'PostgreSQL', 'GitHub App'],
    image: 'work/spectra.webp',
    code: 'https://github.com/Jayesh049/spectra-remediate',
    live: 'https://spectra-remediate-site.onrender.com/',
    video: 'https://youtu.be/y8e8Ws2NfEU',
  },
  {
    name: 'Soft Wellness',
    question: 'When does the platform withhold a result?',
    steps: ['Test set', 'Metrics', 'Policy', 'Decision'],
    decision: 'Each imaging task has its own evaluation record. The serving policy checks that record before enabling inference. A passing report parser test alone cannot qualify an imaging model.',
    evidence: 'https://github.com/Jayesh049/soft-wellness/blob/main/data/imaging-test/metrics-summary.json',
    evidenceLabel: 'Inspect the evaluation results',
    year: '2026',
    kind: 'Educational AI platform · co-built',
    description:
      'I co-built a learning tool with cited retrieval, report tests and an MCP server. Seven of twelve imaging tasks are withheld in the evaluation summary and two of the five available tasks have caveats. Use fictional data only. No clinical validation.',
    stack: ['TypeScript', 'MCP', 'Next.js', 'RAG', 'PostgreSQL', 'Python'],
    image: 'work/soft-wellness.webp',
    code: 'https://github.com/Jayesh049/soft-wellness',
    live: 'https://github.com/Jayesh049/soft-wellness/tree/5b2a2c2490bf5920d4c8f099c904f33e6e58e604#try-the-mcp-server',
    liveLabel: 'Local demo',
  },
  {
    name: 'Eat Fit',
    question: 'What if the buyer closes the tab?',
    steps: ['Plan', 'Price', 'Payment', 'Reconcile'],
    decision: 'A payment can finish after the browser disappears. The server can learn the outcome through a webhook or a later status check. A repeated confirmation should leave a single confirmed booking.',
    evidence: 'https://github.com/Jayesh049/FoodApp_Backend/blob/main/controller/bookingController.js',
    evidenceLabel: 'Trace the booking controller',
    year: '2023',
    kind: 'Food ordering, end to end',
    description:
      'The browser displays an estimate. The API calculates prices from stored plans and reconciles payments when confirmation arrives later.',
    stack: ['React', 'MongoDB', 'Express', 'Node'],
    image: 'work/eatfit.webp',
    code: 'https://github.com/Jayesh049/FoodApp_Frontend',
    live: 'https://foodapp-frontend-z1zg.onrender.com/',
  },
];

export const experience = [
  {
    title: 'Consultant – IT',
    company: 'Utility Powertech Ltd (UPL) · Client: EESL, Govt. of India PSU',
    date: 'Sep 2026 to present',
    current: true,
    points: [
      'Integrate OpenAI and Claude APIs into .NET (C#) services for a client-facing feature, owning prompt design, testing and iteration until the output is production-ready.',
      'Added summary previews to the document assistant for reviewers.',
      'Build Angular screens on .NET REST APIs and React components for the product AI-assisted features, working directly with product and design.',
    ],
  },
  {
    title: 'Consultant – IT (contract)',
    company: 'GA Digital Web Word Pvt. Ltd. · Client: EESL',
    date: 'Apr 2026 to Aug 2026',
    points: [
      'Combined embeddings and vector search with role-based access and summary checks.',
      'Connected document search to the enterprise portal through REST APIs.',
      'Built approval workflows with authenticated APIs and role-based access.',
    ],
  },
  {
    title: 'Consultant – IT',
    company: 'SISL Infotech Pvt. Ltd.',
    date: 'Feb 2025 to Mar 2026',
    points: [
      'Built Dockerised email-notification microservices with retries, health checks and structured logging, so notifications arrive reliably.',
      'Added LLM summaries of compliance findings to the email pipeline for review.',
      'Resolved compliance findings and added role-based access to enterprise dashboards.',
    ],
  },
  {
    title: 'Database Engineer',
    company: 'iONE IT Solution Pvt. Ltd.',
    date: 'May 2024 to Jan 2025',
    points: [
      'Ran high-availability production databases: backups, point-in-time recovery and standby replication.',
      'Tuned slow queries with EXPLAIN ANALYZE and indexing, and applied scikit-learn to telemetry for anomaly detection.',
    ],
  },
  {
    title: 'Backend Engineer',
    company: 'AAL Infotech Pvt. Ltd.',
    date: 'Jul 2023 to Apr 2024',
    points: [
      'Built Node.js/Express REST APIs on MongoDB with JWT auth, and tuned their response times.',
    ],
  },
];

// SPECTRA FILM. The section now runs the six-stage film from the AISecurity
// site (site/index.html, the .hero-six "watch-film" hero) instead of the older
// four-step 720p cut. Play-driven rather than scroll-scrubbed: the reference
// maps scroll position to currentTime over an 1100vh sticky stage and runs a
// rAF loop that scrolls the page itself, which would add a second scroll
// authority beside the page peel and useScrollMotion. Same pixels, own clock.
//
// `at`/`out` are seconds. The source expresses band edges as scroll progress
// and converts through data-knots; these are that knot function evaluated at
// each edge, so every caption still sits exactly on its plateau. The gaps
// between bands are deliberate: that is where the camera moves and the cuts
// happen, and no caption is allowed on top of one.
// THE FILM SECTION IS NO LONGER A FILM. It is a four-card deck: the same four
// steps the heading and the lede above it have always claimed, one card each,
// with auth.py in its state at that step. Drag or swipe the top card away and
// the next rises; the buttons do the same thing without a pointer.
//
// The SPECTRA six-stage player it replaces is commented out below, and its
// assets stay on disk per the standing rule: public/film/spectra-film.mp4 (8 MB)
// and spectra-poster.jpg are referenced ONLY by that commented block and by the
// commented component body at the bottom of src/ui/Film.jsx. Uncomment both and
// the player returns with its footage intact.
export const film = {
  source: 'db.execute(query, (username,))',
  head: 'How a bug goes from found to shipped.',
  // The part of the heading set in gold, and the cue at the foot of the column.
  headHi: 'found to shipped.',
  scroll: 'Scroll to keep reading',
  lede: [
    // The video is gone, so "Thirty-three seconds here" became a lie about the
    // section. Same sentence, counting cards instead of seconds.
    // 'Same four steps every time. ... Thirty-three seconds here, one real SQL injection in auth.py.',
    'Same four steps every time. Read the whole file before touching it, name the fault precisely enough to search for it, fix the cause instead of the symptom, then prove it with a test that fails without the fix. Four cards here, one real SQL injection in auth.py.',
    'The step most people skip is the first one. A ticket names a symptom, and the line it points at is usually not the line at fault. I read the code around it until I can say what is wrong in one sentence, because a fix I cannot explain is a fix I cannot defend in review.',
  ],
  label: 'One SQL injection in auth.py: read, found, fixed and shipped',
  // Shortened to fit inside the top card beside the buttons, as the reference
  // has it. Was: 'Drag or swipe a card away. The buttons do the same.'
  hint: 'Drag or swipe a card away',
  file: 'auth.py',

  // `alt` is read instead of the code by a screen reader. .fs-vh uses clip
  // rather than display:none, so these strings are in body.innerText and go
  // through the copy gate too.
  steps: [
    {
      no: '01', title: 'Read', snippet: 'auth:bad', mark: null, note: null,
      say: 'Open the whole file, not the line in the ticket.',
      hi: 'whole file',
      tip: 'Read the code around the reported line first. The fault is rarely on the line the ticket points at.',
      alt: 'auth.py as found: three lines, a function that builds a query from a username and runs it.',
    },
    {
      no: '02', title: 'Found', snippet: 'auth:bad', mark: 'bad',
      note: 'line 2 · SQL injection, CWE-89',
      say: 'Name it exactly. A concatenated query: SQL injection, CWE-89.',
      hi: 'SQL injection',
      tip: 'If searching the exact name of the fault turns up the fix, it has been named precisely enough.',
      alt: 'auth.py with line 2 called out: the username is joined straight into the SQL string.',
    },
    {
      no: '03', title: 'Fixed', snippet: 'auth:good', mark: 'good',
      note: 'line 2 · bound parameter, tests green',
      say: 'Fix the cause. A bound parameter, not an escaped string, and the tests go green.',
      hi: 'bound parameter',
      tip: 'Change the shape of the query, not the input. Bind values separately from the query text.',
      alt: 'auth.py with line 2 replaced: the query carries a placeholder and the username travels as a parameter.',
    },
    {
      no: '04', title: 'Shipped', snippet: 'auth:good', mark: null,
      note: 'diff · one line changed, nothing else touched',
      say: 'Leave it readable. The next person to open this file is the real reviewer.',
      hi: 'readable',
      tip: 'One line changed, one test added, nothing else touched. A small diff is the easiest one to trust.',
      alt: 'auth.py after the fix, with no line called out: it is just the file now.',
    },
  ],

  // The closing beat, once the deck is empty. Same words and the same green the
  // SPECTRA player ended on.
  closing: { line: 'Fixed.', sub: 'One query closed, on real code.', again: 'Start again' },

  notes: [
    { k: '4', v: 'steps, same order, every bug' },
    { k: '1', v: 'root cause named before the first edit' },
    { k: '1', v: 'parameter bound in this example' },
  ],
};
