// Every word on the profile. Copy is fixed by the design spec in the portfolio repo.

// momenali.com src/content/site.ts focusPhrases, in order.
export const phrases = [
  'embedded firmware on STM32',
  'real-time systems on QNX',
  'digital data parsers in C#',
  'test & build tooling',
  'RAG and developer tooling in TypeScript',
];

export const banner = {
  title: 'momen@momenali: ~',
  location: 'OTTAWA, ON',
  kicker: '// SOFTWARE ENGINEER · SYSTEMS TO TOOLING',
  name: 'Momen Ali',
  line: 'I build software that holds up, from firmware to the tools around it.',
  bands: [
    { layer: 'tooling', stack: 'java swing test automation', place: 'CRA' },
    { layer: 'application', stack: 'c# · .net · sqlite', place: 'MAGNET' },
    { layer: 'real-time', stack: 'c · qnx · posix', place: 'WI-FI ANALYZER' },
    { layer: 'firmware', stack: 'c++11 · stm32h745', place: 'SIEMENS' },
  ],
};

export const intro = 'Computer Systems Engineering student at Carleton University, graduating June 2028. '
  + 'I write software from the hardware up. At my co-ops: C++ STM32 firmware with its C# desktop and Java Android hosts at **Siemens Healthineers**, '
  + 'Java test tooling at the **CRA**, and C# forensic libraries over SQLite, plist and raw binary at **Magnet Forensics**. '
  + 'On my own: real-time C on QNX and TypeScript developer tools.';

export const links = [
  { icon: 'mark', label: 'momenali.com', href: 'https://momenali.com' },
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/momen-m-ali/' },
  { icon: 'resume', label: 'Résumé', href: 'https://momenali.com/Momen-Ali-Resume.pdf' },
];

export const railKicker = '// WHERE THE CODE RAN · 2025 → 2028';
export const rail = [
  { dates: 'SEP 2025 – APR 2026', org: 'Siemens Healthineers', detail: 'stm32 firmware' },
  { dates: 'JUN – AUG 2026', org: 'Canada Revenue Agency', detail: 'java test tooling' },
  { dates: 'SEP – DEC 2026', org: 'Magnet Forensics', detail: 'c# parsers' },
  { dates: 'JUN 2028', org: 'B.Eng., Carleton', detail: 'computer systems', future: true },
];

export const experience = [
  {
    company: 'Magnet Forensics', role: 'Software Developer Co-op', dates: 'Sep – Dec 2026',
    bullets: [
      "C# parsers on .NET 8/10 in the API layer behind Magnet's products",
      'Recovered evidence from mobile app data: SQLite, JSON, XML, plist and raw binary',
      'xUnit coverage, shipped through Azure DevOps PR builds and Jenkins',
    ],
  },
  {
    company: 'Canada Revenue Agency', role: 'Software Developer', dates: 'Jun – Aug 2026',
    bullets: [
      'Sole developer of an input recording and playback feature for an in-house Java Swing test-automation library, requested by adjacent teams to script tests without code',
      'JSON recording schema keyed to the Swing containment hierarchy, stable across runs',
      'EDT-safe replay pacing that never blocks the UI thread',
    ],
  },
  {
    company: 'Siemens Healthineers', role: 'Embedded Software Co-op', dates: 'Sep 2025 – Apr 2026',
    bullets: [
      'C++11 firmware for the epoc® Blood Analysis System on a dual-core STM32H745',
      'C#/.NET code generator: 100+ protocol data types per platform across C++, C# and Java',
      'Flash use cut from 96% to ~80% by moving ~70 unit tests to the IAR simulator',
    ],
  },
];

export const mentoring = {
  summary: '🤝 Mentoring · Dev.0 hackathon mentor · First Year Connections mentor, 2024 – 2026',
  items: [
    { org: 'SCESoc Dev.0', role: 'Hackathon Mentor', dates: 'Oct 2025 – Feb 2026', text: "guided 3 student teams from idea to demo over 3 months, and TutorLink won CGI's Best Demo" },
    { org: 'Carleton First Year Connections', role: 'Senior Peer Mentor', dates: 'Aug – Oct 2026', text: 'led 9 peer mentors in the Engineering stream and mentored 4 first-years directly' },
    { org: 'Carleton First Year Connections', role: 'Peer Mentor', dates: 'Fall 2024, Fall 2025', text: 'weekly one-on-ones with up to 5 first-year engineering students per cohort' },
  ],
};

const item = (name, slug, href) => ({ name, slug, href });
export const stack = [
  {
    label: 'Low-level',
    items: [
      item('C', 'c', 'https://en.cppreference.com/w/c'),
      item('C++', 'cplusplus', 'https://isocpp.org'),
      item('STM32', 'stm32', 'https://www.st.com/stm32'),
      item('Arm', 'arm', 'https://developer.arm.com'),
      item('QNX', 'qnx', 'https://blackberry.qnx.com'),
      item('Raspberry Pi', 'raspberrypi', 'https://www.raspberrypi.com'),
      item('Linux', 'linux', 'https://kernel.org'),
    ],
  },
  {
    label: 'Application',
    items: [
      item('C#', 'csharp', 'https://learn.microsoft.com/dotnet/csharp/'),
      item('.NET', 'dotnet', 'https://dotnet.microsoft.com'),
      item('Java', 'java', 'https://dev.java'),
      item('TypeScript', 'typescript', 'https://www.typescriptlang.org'),
      item('Node.js', 'nodejs', 'https://nodejs.org'),
      item('Python', 'python', 'https://www.python.org'),
      item('SQLite', 'sqlite', 'https://sqlite.org'),
      item('Next.js', 'nextjs', 'https://nextjs.org'),
      item('MongoDB', 'mongodb', 'https://www.mongodb.com'),
    ],
  },
  {
    label: 'Tooling',
    items: [
      item('Git', 'git', 'https://git-scm.com'),
      item('GitHub Actions', 'githubactions', 'https://github.com/features/actions'),
      item('CMake', 'cmake', 'https://cmake.org'),
      item('Azure DevOps', 'azuredevops', 'https://azure.microsoft.com/products/devops'),
      item('Jenkins', 'jenkins', 'https://www.jenkins.io'),
      item('Vitest', 'vitest', 'https://vitest.dev'),
      item('xUnit', 'xunit', 'https://xunit.net'),
      item('JFrog', 'jfrog', 'https://jfrog.com'),
    ],
  },
];

export const projects = [
  {
    title: 'Wi-Fi Spectrum Analyzer', context: 'Personal · RTOS', year: '2026',
    href: 'https://github.com/omen-mali/RPI4-Wi-Fi-Spectrum-Analyzer',
    description: 'Real-time Wi-Fi analyzer on QNX Neutrino for a Raspberry Pi 4: scans on a fixed 10 s schedule, scores channel congestion, recommends a channel.',
    impact: 'zero drift over 10 min, sub-ms wake under full CPU load',
    tags: ['C', 'QNX', 'POSIX', 'RPi 4', 'CMake'],
    links: [
      { label: 'repo', href: 'https://github.com/omen-mali/RPI4-Wi-Fi-Spectrum-Analyzer' },
      { label: 'case study', href: 'https://momenali.com/work/wifi-spectrum-analyzer' },
    ],
  },
  {
    title: 'ParallaX', context: 'OpenAI Build Week', year: '2026',
    href: 'https://github.com/omen-mali/ParallaX',
    description: 'Turns AI chat exports into an evidence-backed, git-versioned project brain any coding assistant can read.',
    impact: 'model output stays untrusted until its quote is verified · 165 Vitest tests',
    tags: ['TypeScript', 'Node 24', 'MCP', 'Zod', 'Vitest'],
    links: [
      { label: 'repo', href: 'https://github.com/omen-mali/ParallaX' },
      { label: 'demo', href: 'https://omen-mali.github.io/ParallaX/' },
      { label: 'case study', href: 'https://momenali.com/work/parallax' },
    ],
  },
  {
    title: 'VoxAssist', context: 'cuHacking', year: '2026',
    href: 'https://github.com/VoxAssist-by-Void-Stars/VoxAssist',
    description: 'Voice-first RAG assistant over Obsidian notes, with teammate-shared notes scoped and enforced server-side.',
    impact: 'hybrid vector + lexical search fused with Reciprocal Rank Fusion',
    tags: ['TypeScript', 'Next.js', 'MongoDB Atlas', 'RAG'],
    links: [
      { label: 'repo', href: 'https://github.com/VoxAssist-by-Void-Stars/VoxAssist' },
      { label: 'Devpost', href: 'https://devpost.com/software/voxassist-ibwgkt' },
    ],
  },
  {
    title: 'epoc® Protocol Code Generator', context: 'Siemens Healthineers', year: '2025',
    href: 'https://momenali.com/#work',
    description: 'C#/.NET generator that turns Word and Excel protocol specs into strongly typed classes, shipped through JFrog Artifactory.',
    impact: '100+ protocol data types per platform across C++, C# and Java',
    tags: ['C#', '.NET', 'OpenXML SDK', 'NuGet', 'JFrog'],
    links: [{ label: 'momenali.com', href: 'https://momenali.com/#work' }],
  },
];

// momenali.com src/content/projects.ts `more`.
export const more = [
  { name: 'roadsense', context: 'MSA hackathon', description: 'Backend lead: YOLOv8 road-damage detection over dashcam video, geolocated into Supabase.', href: 'https://github.com/omaribrahim6/roadsense' },
  { name: 'os-scheduling-sim', context: 'SYSC 4001', description: 'RR, FCFS and priority scheduling over PCBs, with Matplotlib charts of throughput and wait times.' },
  { name: 'rt-lab-msp432', context: 'SYSC 3310', description: 'Bare-metal C on the MSP432, from register-level polling to interrupt-driven systems.' },
  { name: 'arm-processor', context: 'SYSC 2320', description: 'A basic ARM processor built up in Logisim, programmed in ARM assembly.' },
];

export const moreSummary = 'More · roadsense · os-scheduling-sim · rt-lab-msp432 · arm-processor';

export const footer = { text: 'Case studies and more at', label: 'momenali.com', href: 'https://momenali.com' };
