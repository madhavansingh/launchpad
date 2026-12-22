export interface PlacementTopic {
  id: string;
  section:
    | 'DSA'
    | 'Operating Systems'
    | 'DBMS'
    | 'Computer Networks'
    | 'OOP'
    | 'SQL'
    | 'Aptitude'
    | 'Logical Reasoning'
    | 'Technical Interview'
    | 'HR Interview';
  title: string;
  summary: string;
  keyPoints: string[];
  interviewQuestions: Array<{ q: string; a: string }>;
}

export interface AptitudeQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CompanyGuide {
  company: string;
  difficultyBand: string;
  rounds: string[];
  focusAreas: string[];
  preparationTip: string;
}

export const PLACEMENT_TOPICS: PlacementTopic[] = [
  {
    id: 'os-processes-threads',
    section: 'Operating Systems',
    title: 'Processes, Threads & Scheduling',
    summary: 'Process states, context switching, synchronization, and CPU scheduling fundamentals.',
    keyPoints: [
      'A process owns an isolated address space; threads within a process share heap and code segments.',
      'Context switching saves and restores CPU registers and PCB/TCB metadata.',
      'Deadlock requires four Coffman conditions: mutual exclusion, hold & wait, no preemption, and circular wait.',
    ],
    interviewQuestions: [
      {
        q: 'What is the difference between a process and a thread?',
        a: 'A process is an independent execution unit with isolated memory, while threads are lightweight units sharing the parent process memory space.',
      },
      {
        q: 'How can deadlock be prevented?',
        a: 'Break at least one Coffman condition—commonly by enforcing a strict global lock acquisition order to eliminate circular wait.',
      },
    ],
  },
  {
    id: 'dbms-normalization',
    section: 'DBMS',
    title: 'Normalization, Indexing & ACID',
    summary: 'Relational design forms, B-tree indexing trade-offs, and transaction guarantees.',
    keyPoints: [
      '1NF enforces atomic values; 2NF removes partial dependencies; 3NF removes transitive dependencies.',
      'ACID guarantees Atomicity, Consistency, Isolation, and Durability.',
      'Indexes speed up reads (SELECT/WHERE/JOIN) at the cost of extra storage and slower writes.',
    ],
    interviewQuestions: [
      {
        q: 'Why do we normalize relational tables?',
        a: 'To minimize redundancy and eliminate insert, update, and delete anomalies.',
      },
    ],
  },
  {
    id: 'cn-http-tcp',
    section: 'Computer Networks',
    title: 'TCP/UDP, HTTP & Request Lifecycle',
    summary: 'What happens from DNS lookup to TCP handshake, TLS, and HTTP response.',
    keyPoints: [
      'TCP is connection-oriented and reliable (3-way handshake); UDP is connectionless and lower-overhead.',
      'HTTP is stateless; cookies, tokens, and sessions provide continuity across requests.',
      'HTTPS adds TLS encryption and certificate verification over TCP.',
    ],
    interviewQuestions: [
      {
        q: 'When would you choose UDP over TCP?',
        a: 'For latency-sensitive streams like live video, voice, or DNS queries where occasional packet loss is preferable to retransmission delay.',
      },
    ],
  },
  {
    id: 'oop-pillars',
    section: 'OOP',
    title: 'Encapsulation, Abstraction, Inheritance & Polymorphism',
    summary: 'Core object-oriented principles for maintainable software design.',
    keyPoints: [
      'Encapsulation bundles state and methods while restricting direct access.',
      'Composition ("has-a") is often more flexible than deep inheritance ("is-a").',
      'Compile-time polymorphism uses overloading; runtime polymorphism uses method overriding.',
    ],
    interviewQuestions: [
      {
        q: 'What is the difference between an abstract class and an interface?',
        a: 'An abstract class can hold state and shared concrete methods; an interface defines a behavioral contract that unrelated classes can implement.',
      },
    ],
  },
  {
    id: 'sql-joins-windows',
    section: 'SQL',
    title: 'Joins, Grouping & Window Functions',
    summary: 'Essential query patterns for technical rounds and data analysis.',
    keyPoints: [
      'WHERE filters rows before grouping; HAVING filters groups after aggregation.',
      'LEFT JOIN preserves all left-table rows even when no matching right row exists.',
      'Window functions (ROW_NUMBER, RANK, LAG) compute values across partitions without collapsing rows.',
    ],
    interviewQuestions: [
      {
        q: 'Difference between RANK() and DENSE_RANK()?',
        a: 'Both assign equal ranks to ties, but RANK() skips subsequent numbers while DENSE_RANK() does not.',
      },
    ],
  },
  {
    id: 'hr-star-method',
    section: 'HR Interview',
    title: 'Structured Behavioral Answers (STAR)',
    summary: 'Present project ownership, teamwork, and challenges clearly and honestly.',
    keyPoints: [
      'Structure stories using Situation, Task, Action, and Result.',
      'Highlight your specific technical contribution and measurable outcomes.',
      'Prepare real examples for conflict resolution, learning a new stack, and tight deadlines.',
    ],
    interviewQuestions: [
      {
        q: 'How do you answer "Tell me about a challenging bug"?',
        a: 'State the symptom, how you isolated the root cause systematically, the fix applied, and what test/safeguard you added afterward.',
      },
    ],
  },
];

export const APTITUDE_QUIZ: AptitudeQuestion[] = [
  {
    id: 'quiz-os-1',
    category: 'Operating Systems',
    question: 'Which scheduling algorithm can cause starvation for long CPU-burst processes?',
    options: ['First-Come, First-Served', 'Round Robin', 'Shortest Job First', 'Highest Response Ratio Next'],
    correctIndex: 2,
    explanation: 'Shortest Job First (SJF) repeatedly prioritizes shorter jobs, potentially starving longer ones.',
  },
  {
    id: 'quiz-apt-1',
    category: 'Aptitude',
    question: 'A vehicle travels 150 km at 50 km/h and returns the same distance at 75 km/h. What is its average speed?',
    options: ['58 km/h', '60 km/h', '62.5 km/h', '65 km/h'],
    correctIndex: 1,
    explanation: 'Total distance = 300 km; total time = 3h + 2h = 5h; average speed = 300 / 5 = 60 km/h.',
  },
  {
    id: 'quiz-sql-1',
    category: 'SQL',
    question: 'Which clause filters aggregated groups produced by GROUP BY?',
    options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
    correctIndex: 1,
    explanation: 'HAVING applies conditions after aggregation; WHERE filters individual rows beforehand.',
  },
  {
    id: 'quiz-lr-1',
    category: 'Logical Reasoning',
    question: 'Find the next number in the sequence: 3, 6, 11, 18, 27, ?',
    options: ['36', '38', '40', '42'],
    correctIndex: 1,
    explanation: 'Differences are +3, +5, +7, +9, so the next difference is +11: 27 + 11 = 38.',
  },
];

// Neutral, role-based preparation tracks (no fabricated company interview experiences or unverified hiring criteria).
export const COMPANY_GUIDES: CompanyGuide[] = [
  {
    company: 'Product Engineering Roles (General)',
    difficultyBand: 'Medium–Hard',
    rounds: ['Online Coding Assessment', 'Data Structures & Algorithms', 'Core CS / System Design', 'Behavioral Interview'],
    focusAreas: ['Arrays, Trees & Graphs', 'Dynamic Programming', 'Time/Space Complexity', 'Clean Code'],
    preparationTip: 'Practice explaining brute-force vs optimal trade-offs aloud and test edge cases before finalizing code.',
  },
  {
    company: 'Software Developer Roles (Campus Drives)',
    difficultyBand: 'Easy–Medium',
    rounds: ['Aptitude & Core CS MCQ', 'Coding Round', 'Technical Interview', 'HR Interview'],
    focusAreas: ['Arrays & Strings', 'SQL & DBMS', 'OOP & OS Basics', 'Project Walkthroughs'],
    preparationTip: 'Revise your own project architecture thoroughly and balance DSA practice with SQL and aptitude drills.',
  },
];
