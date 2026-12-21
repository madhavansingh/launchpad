import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();

const SUBJECT_TOPICS = {
  'subj-dsa': [
    'Complexity Analysis & Big-O', 'Mathematics for Programming', 'Arrays & Prefix Sums', 'Strings & Pattern Matching',
    'Sorting Algorithms', 'Binary Search & Search Space', 'Two Pointers', 'Sliding Window',
    'Hashing & Frequency Maps', 'Linked Lists', 'Stacks & Monotonic Stacks', 'Queues & Deques',
    'Recursion Fundamentals', 'Backtracking & Pruning', 'Bit Manipulation', 'Heaps & Priority Queues',
    'Greedy Algorithms', 'Binary Trees & Traversals', 'Binary Search Trees', 'Graph Representations & BFS/DFS',
    'Shortest Paths (Dijkstra/Bellman-Ford)', 'Minimum Spanning Trees & DSU', 'Dynamic Programming (1D/2D)', 'Tries & Prefix Trees',
  ],
  'subj-cpp': [
    'C++ Compilation & Execution Model', 'Variables, Data Types & Constants', 'Operators & Expressions', 'Input/Output & Fast I/O',
    'Conditional Statements', 'Loops & Iteration', 'Functions & Parameter Passing', 'Arrays & C-Strings',
    'std::string & String Manipulation', 'Pointers & Address Arithmetic', 'References & Const Correctness', 'Dynamic Memory (new/delete)',
    'Smart Pointers & RAII', 'Classes, Objects & Constructors', 'Destructors & Rule of Five', 'Inheritance & Virtual Functions',
    'Polymorphism & Abstract Classes', 'Templates & Generic Programming', 'STL Containers (vector, deque, list)', 'STL Associative Containers (map, set)',
    'STL Unordered Containers & Hashing', 'STL Stacks, Queues & Priority Queues', 'Iterators & STL Algorithms', 'Exception Handling & File I/O',
  ],
  'subj-java': [
    'Java Fundamentals & Syntax', 'JVM, JRE & JDK Architecture', 'Variables, Primitives & Type Casting', 'Operators & Control Flow',
    'Methods & Recursion', 'Arrays & Strings (StringBuilder)', 'Classes, Objects & Constructors', 'Static, Final, This & Super',
    'Encapsulation & Access Modifiers', 'Inheritance & Method Overriding', 'Polymorphism & Dynamic Dispatch', 'Abstract Classes & Interfaces',
    'Exception Hierarchy & Try-Catch', 'Custom Exceptions & Throws', 'Collections Framework Overview', 'List, Set & Queue Implementations',
    'Map Implementations & Hashing', 'Generics & Comparators', 'Lambda Expressions & Streams API', 'Wrapper Classes & Autoboxing',
    'Multithreading & Synchronization', 'JVM Memory Areas & Garbage Collection', 'File Handling & Serialization', 'Advanced Java & Concurrency Utilities',
  ],
  'subj-python': [
    'Python Syntax & Execution Model', 'Variables & Built-in Data Types', 'Operators & Truthiness', 'Conditional Statements',
    'Loops, range & enumerate', 'Functions, *args & **kwargs', 'Lists & List Operations', 'Tuples & Unpacking',
    'Sets & Set Algebra', 'Dictionaries & Hash Tables', 'Strings & Formatting', 'List, Dict & Set Comprehensions',
    'Lambda, map, filter & reduce', 'Object-Oriented Programming in Python', 'Magic/Dunder Methods', 'Modules, Packages & Virtual Environments',
    'Exception Handling & Custom Errors', 'File Handling & Context Managers', 'Iterators & Generators', 'Decorators & Closures',
    'Collections Module (deque, Counter)', 'heapq & bisect for DSA', 'Typing & Dataclasses', 'Python Memory Management & GIL',
  ],
  'subj-dbms': [
    'Introduction to DBMS & Data Models', 'Three-Schema Architecture', 'ER Modeling & Cardinality', 'Relational Model & Integrity Constraints',
    'Database Keys (Primary, Candidate, Foreign)', 'Functional Dependencies', 'Normalization (1NF, 2NF, 3NF, BCNF)', 'Relational Algebra Basics',
    'Transactions & Transaction States', 'ACID Properties', 'Schedules & Serializability', 'Concurrency Control Problems',
    'Locking Mechanisms & 2PL', 'Deadlock Handling in DBMS', 'Database Indexing Fundamentals', 'Clustered vs Non-Clustered Indexes',
    'B-Trees & B+ Trees', 'Query Processing & Optimization', 'Database Recovery & WAL', 'SQL vs NoSQL, CAP & Sharding',
  ],
  'subj-os': [
    'OS Architecture & Kernel Modes', 'System Calls & Interrupts', 'Processes & Process States', 'Threads & Multithreading Models',
    'CPU Scheduling Algorithms', 'Inter-Process Communication (IPC)', 'Race Conditions & Critical Sections', 'Mutexes, Spinlocks & Semaphores',
    'Classic Synchronization Problems', 'Deadlock Conditions & Handling', 'Contiguous Memory Allocation', 'Internal & External Fragmentation',
    'Paging & Page Tables', 'TLB & Address Translation', 'Segmentation', 'Virtual Memory & Demand Paging',
    'Page Replacement & Thrashing', 'File Organization & Directory Structures', 'Disk Scheduling & RAID Levels', 'Cache Memory, Pipelining & COA Basics',
  ],
  'subj-cn': [
    'Networking Fundamentals & Topologies', 'LAN, WAN & Transmission Media', 'Hub, Switch & Router', 'OSI 7-Layer Model',
    'TCP/IP Model & Encapsulation', 'MAC Protocols & Error Detection', 'ARP & ICMP', 'IP Addressing (IPv4/IPv6)',
    'Subnetting & CIDR Notation', 'NAT & DHCP', 'Routing Algorithms & Protocols', 'Port Numbers & Sockets',
    'TCP vs UDP', 'TCP 3-Way Handshake & Termination', 'Flow Control & Congestion Control', 'DNS Resolution',
    'HTTP vs HTTPS & Status Codes', 'Cookies, Sessions & Web Security', 'SSL/TLS & Cryptography Basics', 'Firewalls, VPN, CDN & Load Balancing',
  ],
  'subj-oop': [
    'Classes & Objects', 'Fields, Methods & State', 'Encapsulation & Data Hiding', 'Access Modifiers',
    'Constructors & Initialization', 'Destructors & Resource Cleanup', 'Abstraction Concepts', 'Abstract Classes',
    'Interfaces & Contracts', 'Inheritance & Hierarchies', 'Multiple Inheritance & Diamond Problem', 'Method Overloading (Compile-time)',
    'Method Overriding (Runtime)', 'Polymorphism & Dynamic Binding', 'Composition vs Aggregation', 'Association & Dependency',
    'Static & Final Semantics', 'Exception Safety in OOP', 'SOLID Design Principles', 'Core Design Patterns (Factory, Strategy, Observer)',
  ],
  'subj-sql': [
    'SQL Fundamentals & Schema Types', 'SELECT, DISTINCT & Aliases', 'WHERE Filtering & Operators', 'ORDER BY, LIMIT & OFFSET',
    'String, Date & Math Functions', 'NULL Handling & COALESCE', 'CASE Expressions', 'Aggregate Functions (COUNT, SUM, AVG)',
    'GROUP BY & HAVING', 'INNER, LEFT, RIGHT & FULL Joins', 'Self Joins & Cross Joins', 'SET Operations (UNION, INTERSECT)',
    'Correlated & Non-Correlated Subqueries', 'Common Table Expressions (CTEs)', 'Recursive CTEs', 'Window Functions (ROW_NUMBER, RANK, DENSE_RANK)',
    'Window Analytics (LAG, LEAD, Running Sums)', 'Constraints, Primary & Foreign Keys', 'Indexes, Views & Query Plans', 'Transactions, Triggers & Query Optimization',
  ],
  'subj-sysdesign': [
    'SDLC & Requirements Engineering', 'SOLID & Clean Architecture', 'Scalability & Performance Metrics', 'Load Balancing & Reverse Proxies',
    'Caching Strategies & Invalidation', 'CDN & Static Asset Delivery', 'SQL vs NoSQL & Data Modeling', 'Database Replication & Sharding',
    'CAP Theorem & Consistency Patterns', 'ACID vs BASE', 'Message Queues & Async Communication', 'Event-Driven Architecture & CQRS',
    'Microservices & API Gateway', 'Service Discovery & Service Mesh', 'Circuit Breaker & Fault Tolerance', 'Rate Limiting & DDoS Protection',
    'Authentication, JWT & OAuth2', 'REST API Design & Pagination', 'Monitoring, Logging & Distributed Tracing', 'High-Level Design Case Studies',
  ],
  'subj-aptitude': [
    'Number Systems & Divisibility', 'Percentages & Fractions', 'Profit, Loss & Discount', 'Ratio, Proportion & Variation',
    'Averages & Weighted Mean', 'Simple & Compound Interest', 'Time & Work', 'Time, Speed & Distance',
    'Permutations & Combinations', 'Probability Fundamentals', 'Mixtures & Alligations', 'Linear & Quadratic Algebra',
    'Geometry & Mensuration', 'Data Interpretation (Tables & Charts)', 'Number & Letter Series', 'Blood Relations & Direction Sense',
    'Seating Arrangements & Puzzles', 'Syllogisms & Logical Deduction', 'Verbal Grammar & Sentence Correction', 'Reading Comprehension & Vocabulary',
  ],
  'subj-placement': [
    'Campus Placement Preparation Roadmap', 'Resume Structure & Impact Bullets', 'ATS Formatting & Project Highlights', 'Technical Interview Fundamentals',
    'Live Coding Communication Framework', 'Complexity Justification in Interviews', 'DSA Pattern Recognition', 'Core CS Rapid Revision Strategy',
    'SQL & DBMS Interview Approach', 'OS & Networks Interview Approach', 'OOP & Clean Code Discussion', 'C++ / Java / Python Language Checkpoints',
    'Explaining Architecture of Your Projects', 'Debugging & Testing Under Time Pressure', 'System Design Discussion Basics', 'HR Interview Introduction & Motivation',
    'Behavioral STAR Storytelling', 'Teamwork, Conflict & Ownership Questions', 'Handling Unknown Questions Professionally', 'Mock Interview Self-Evaluation Rubric',
  ],
};

const dsaGuides = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/dsa-reference-guides.json'), 'utf8'));
const csLessons = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/normalized/cs-fundamentals-lessons.json'), 'utf8'));
const allGuides = [...dsaGuides, ...csLessons];

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
}

const catalog = [];
for (const [subjectId, topicTitles] of Object.entries(SUBJECT_TOPICS)) {
  const subjectGuides = allGuides.filter((g) => g.subject_id === subjectId);
  topicTitles.forEach((title, idx) => {
    const keywords = title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 3);
    const linked = subjectGuides
      .filter((g) => keywords.some((kw) => g.title.toLowerCase().includes(kw)))
      .map((g) => g.content_id);
    catalog.push({
      topic_id: `tp-${subjectId.replace(/^subj-/, '')}-${slugify(title)}`,
      subject_id: subjectId,
      title,
      order_index: idx + 1,
      description: `Structured learning topic covering ${title}.`,
      linked_guide_ids: linked,
      origin: 'ORIGINAL_LAUNCHPAD',
      publication_status: 'PUBLISHED',
    });
  });
}

fs.writeFileSync(
  path.join(ROOT, 'data/normalized/subject-topic-catalog.json'),
  JSON.stringify(catalog, null, 2),
  'utf8'
);

const perSubject = {};
for (const t of catalog) {
  perSubject[t.subject_id] = (perSubject[t.subject_id] || 0) + 1;
}
console.log(JSON.stringify({ totalTopics: catalog.length, perSubject }, null, 2));
