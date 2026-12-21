import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();

const Q_BANK = {
  'subj-dsa': [
    ['Arrays & Prefix Sums', 'Easy', 'What is the worst-case time complexity of binary search on a sorted array of n elements?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Binary search halves the remaining search space on each comparison.'],
    ['Sorting Algorithms', 'Easy', 'Which sorting algorithm guarantees O(n log n) time in the worst case and is stable?', ['Quicksort', 'Heapsort', 'Merge Sort', 'Selection Sort'], 2, 'Merge Sort always splits and merges in O(n log n) and preserves equal-element order.'],
    ['Sliding Window', 'Medium', 'Why does a variable-size sliding window run in O(n) time?', ['It sorts first', 'Each pointer advances at most n times', 'It uses binary search', 'It uses a heap'], 1, 'Both left and right pointers only move monotonically forward across the array.'],
    ['Stacks & Monotonic Stacks', 'Medium', 'Which data structure solves Next Greater Element in O(n) time?', ['Queue', 'Monotonic Stack', 'Binary Search Tree', 'Trie'], 1, 'Each element is pushed and popped from the monotonic stack at most once.'],
    ['Heaps & Priority Queues', 'Medium', 'What is the time complexity of building a binary heap from n unsorted elements?', ['O(n)', 'O(n log n)', 'O(log n)', 'O(n^2)'], 0, 'Bottom-up heapify runs in linear O(n) time.'],
    ['Shortest Paths (Dijkstra/Bellman-Ford)', 'Medium', 'When does Dijkstra’s algorithm fail to guarantee shortest paths?', ['Undirected graphs', 'Dense graphs', 'Negative edge weights', 'Disconnected graphs'], 2, 'Greedy finalization assumes adding edges cannot reduce an already finalized distance.'],
    ['Minimum Spanning Trees & DSU', 'Medium', 'What is the amortized complexity of DSU with path compression and union by rank?', ['O(log n)', 'O(n)', 'O(α(n))', 'O(1) worst-case'], 2, 'α(n) is the inverse Ackermann function, practically constant for all realistic n.'],
    ['Dynamic Programming (1D/2D)', 'Hard', 'What two properties indicate a problem fits dynamic programming?', ['Greedy choice & sorting', 'Optimal substructure & overlapping subproblems', 'DAG & bipartiteness', 'Unique elements & hashing'], 1, 'DP caches answers to repeated subproblems whose optimal solutions compose cleanly.'],
    ['Tries & Prefix Trees', 'Medium', 'Time complexity of searching a word of length L in a Trie?', ['O(L)', 'O(log n)', 'O(n)', 'O(L * n)'], 0, 'Each character follows a single child edge from root down to depth L.'],
    ['Bit Manipulation', 'Easy', 'Which expression checks whether a positive integer n is a power of two?', ['(n & (n - 1)) == 0', '(n | 1) == 0', '(n ^ n) == 1', 'n % 2 == 1'], 0, 'Powers of two have exactly one set bit; subtracting 1 flips it and sets lower bits.'],
  ],
  'subj-cpp': [
    ['Pointers & Address Arithmetic', 'Easy', 'Which statement accurately distinguishes a C++ reference from a pointer?', ['References can be null', 'References cannot be reseated after initialization', 'Pointers cannot be reassigned', 'References require dereference (*)'], 1, 'A reference is a permanent alias bound to an existing object at initialization.'],
    ['Smart Pointers & RAII', 'Easy', 'Which smart pointer breaks reference cycles between std::shared_ptr objects?', ['std::unique_ptr', 'std::weak_ptr', 'std::raw_ptr', 'std::move_ptr'], 1, 'std::weak_ptr observes an object without incrementing its strong reference count.'],
    ['STL Containers (vector, deque, list)', 'Easy', 'Amortized time complexity of std::vector::push_back?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, 'Geometric capacity doubling yields O(1) amortized append cost.'],
    ['STL Associative Containers (map, set)', 'Medium', 'What underlying structure typically implements std::map in C++?', ['Hash table', 'Balanced BST (Red-Black Tree)', 'Dynamic array', 'Skip list'], 1, 'std::map keeps keys sorted with guaranteed O(log n) operations.'],
    ['Destructors & Rule of Five', 'Medium', 'Why should a polymorphic base class declare a virtual destructor?', ['Faster allocation', 'Ensures derived destructor runs when deleting via base pointer', 'Allows overloading', 'Disables copying'], 1, 'Without a virtual destructor, deleting through a base pointer causes undefined behavior/leaks.'],
    ['Templates & Generic Programming', 'Medium', 'When are C++ function templates instantiated?', ['At runtime via reflection', 'At link time only', 'At compile time for each deduced type', 'By the garbage collector'], 2, 'Templates generate type-specific code during compilation.'],
  ],
  'subj-java': [
    ['JVM, JRE & JDK Architecture', 'Easy', 'Which component executes Java bytecode (.class files)?', ['javac', 'JVM', 'javadoc', 'Maven'], 1, 'javac compiles source to bytecode; the JVM interprets and JIT-compiles it.'],
    ['Map Implementations & Hashing', 'Easy', 'Which contract must hold if two Java objects are equal via equals()?', ['They must share the same hashCode()', 'They must be identical references (==)', 'They must implement Comparable', 'They must be immutable'], 0, 'Hash-based collections rely on equal objects mapping to the same hash bucket.'],
    ['Arrays & Strings (StringBuilder)', 'Easy', 'Why prefer StringBuilder over String concatenation inside a loop?', ['String is synchronized', 'String is immutable, creating O(n) copies per append', 'StringBuilder uses less syntax', 'String cannot store Unicode'], 1, 'StringBuilder mutates an internal buffer in amortized O(1) per append.'],
    ['Abstract Classes & Interfaces', 'Medium', 'Can a Java class implement multiple interfaces?', ['No', 'Yes', 'Only abstract classes can', 'Only inside packages'], 1, 'Java supports multiple interface inheritance while restricting classes to single inheritance.'],
    ['JVM Memory Areas & Garbage Collection', 'Medium', 'Where are per-thread method call frames and local primitive variables stored?', ['Heap', 'JVM Stack', 'Metaspace', 'Constant Pool'], 1, 'Each thread has its own stack for frames; objects live on the shared heap.'],
    ['Multithreading & Synchronization', 'Medium', 'What does the volatile keyword guarantee in Java?', ['Atomicity of i++', 'Visibility of writes across threads & ordering', 'Exclusive locking', 'Thread pooling'], 1, 'volatile ensures reads always see the latest write from main memory, not stale CPU caches.'],
  ],
  'subj-python': [
    ['Lists & List Operations', 'Easy', 'Time complexity of list.pop(0) on a Python list of length n?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 2, 'Removing index 0 shifts all remaining elements left; use collections.deque.popleft() for O(1).'],
    ['Functions, *args & **kwargs', 'Easy', 'Why should you avoid mutable default arguments like def f(items=[]):?', ['SyntaxError', 'The default object is created once and shared across calls', 'It slows imports', 'It breaks recursion'], 1, 'Always default to None and initialize a fresh list inside the function body.'],
    ['Iterators & Generators', 'Medium', 'What advantage does a generator function (using yield) have over returning a full list?', ['Always sorts output', 'Produces values lazily with O(1) extra memory', 'Runs on GPU automatically', 'Bypasses Python syntax checks'], 1, 'Generators compute one item on demand without allocating the whole sequence in RAM.'],
    ['Collections Module (deque, Counter)', 'Easy', 'Which stdlib class is ideal for BFS queue operations in Python?', ['list', 'tuple', 'collections.deque', 'set'], 2, 'deque supports O(1) append and popleft at both ends.'],
    ['Python Memory Management & GIL', 'Medium', 'What is the Global Interpreter Lock (GIL) in CPython?', ['A SQL table lock', 'A mutex allowing only one thread to execute Python bytecode at a time', 'A network firewall', 'A garbage collector algorithm'], 1, 'Use multiprocessing for CPU-bound parallelism in standard CPython.'],
  ],
  'subj-dbms': [
    ['Database Keys (Primary, Candidate, Foreign)', 'Easy', 'Can a PRIMARY KEY column contain NULL values?', ['Yes, once', 'Yes, unlimited', 'No', 'Only in 1NF'], 2, 'Entity integrity requires primary keys to be unique and NOT NULL.'],
    ['Normalization (1NF, 2NF, 3NF, BCNF)', 'Easy', 'Which anomaly occurs when deleting the last student in a course erases the course metadata?', ['Update anomaly', 'Insertion anomaly', 'Deletion anomaly', 'Lock anomaly'], 2, 'Poorly normalized schemas couple unrelated facts, causing unintended data loss on delete.'],
    ['ACID Properties', 'Easy', 'What does Atomicity ensure in a database transaction?', ['All operations commit or none do', 'Data is encrypted', 'Queries use indexes', 'Tables are normalized'], 0, 'Atomicity enforces all-or-nothing execution across transaction steps.'],
    ['Concurrency Control Problems', 'Medium', 'Reading uncommitted changes from another transaction that later rolls back is called:', ['Phantom read', 'Dirty read', 'Lost update', 'Deadlock'], 1, 'Read Committed isolation and above prevent dirty reads.'],
    ['B-Trees & B+ Trees', 'Medium', 'Why do relational databases favor B+ trees over B trees for indexes?', ['No pointers needed', 'All data sits in linked leaf nodes for fast range scans', 'Always O(1)', 'Smaller keys only'], 1, 'Linked leaf nodes make ORDER BY and BETWEEN range queries sequential and cache-friendly.'],
    ['SQL vs NoSQL, CAP & Sharding', 'Medium', 'In the CAP theorem, when a network partition occurs, a distributed store must choose between:', ['Consistency and Availability', 'Speed and Storage', 'Normalization and Indexing', 'Read and Write'], 0, 'Partition tolerance (P) is mandatory in distributed networks, forcing a C vs A trade-off.'],
  ],
  'subj-os': [
    ['Processes & Process States', 'Easy', 'What do threads within the same process share?', ['Call stack', 'CPU registers', 'Heap memory & code segment', 'Program counter'], 2, 'Each thread keeps its own stack/registers/PC while sharing the parent process address space.'],
    ['CPU Scheduling Algorithms', 'Easy', 'Which scheduling algorithm gives the best average waiting time if burst times are known?', ['FCFS', 'Round Robin', 'Shortest Job First (SJF)', 'Priority'], 2, 'SJF minimizes average waiting time but can starve long CPU-burst jobs.'],
    ['Deadlock Conditions & Handling', 'Easy', 'How many Coffman conditions must hold simultaneously for a deadlock to occur?', ['2', '3', '4', '5'], 2, 'Mutual exclusion, hold-and-wait, no preemption, and circular wait must all hold.'],
    ['Paging & Page Tables', 'Medium', 'What is internal fragmentation?', ['Free gaps between partitions', 'Wasted space inside an allocated fixed-size page/frame', 'Disk head seek delay', 'TLB miss overhead'], 1, 'The final page of a process may only be partially filled, wasting the remainder.'],
    ['Virtual Memory & Demand Paging', 'Medium', 'What happens during thrashing?', ['CPU hits 100% useful work', 'OS spends more time swapping pages than executing processes', 'Caches overflow', 'Network drops packets'], 1, 'Thrashing occurs when active working sets exceed available physical RAM frames.'],
    ['Mutexes, Spinlocks & Semaphores', 'Medium', 'Key difference between a binary mutex and a counting semaphore?', ['Mutex has ownership (locked/unlocked by same thread)', 'Semaphore cannot block', 'Mutex works only on disk', 'No difference'], 0, 'Semaphores act as signaling counters across threads; mutexes guard ownership of a critical section.'],
  ],
  'subj-cn': [
    ['OSI 7-Layer Model', 'Easy', 'At which OSI layer does a standard IP router operate?', ['Data Link (Layer 2)', 'Network (Layer 3)', 'Transport (Layer 4)', 'Session (Layer 5)'], 1, 'Routers forward packets using Layer 3 IP addresses.'],
    ['TCP vs UDP', 'Easy', 'Which protocol guarantees ordered, reliable byte-stream delivery?', ['UDP', 'IP', 'TCP', 'ICMP'], 2, 'TCP uses sequence numbers, acknowledgments, and retransmissions.'],
    ['TCP 3-Way Handshake & Termination', 'Easy', 'Correct sequence of flags in a TCP 3-way handshake?', ['SYN → ACK → FIN', 'SYN → SYN-ACK → ACK', 'ACK → SYN → ACK', 'FIN → FIN-ACK → ACK'], 1, 'Client sends SYN, server replies SYN-ACK, client confirms with ACK.'],
    ['Subnetting & CIDR Notation', 'Medium', 'How many usable host IPv4 addresses are in a /26 subnet?', ['30', '62', '64', '126'], 1, '32 - 26 = 6 host bits → 2^6 - 2 = 62 usable addresses (excluding network & broadcast).'],
    ['HTTP vs HTTPS & Status Codes', 'Easy', 'Which HTTP status code indicates a resource was not found?', ['301', '401', '404', '500'], 2, '404 Not Found indicates the requested resource does not exist on the server.'],
    ['DNS Resolution', 'Easy', 'Which DNS record maps a domain name to an IPv4 address?', ['A', 'MX', 'TXT', 'CNAME'], 0, 'A maps to IPv4; AAAA maps to IPv6; CNAME creates an alias.'],
  ],
  'subj-oop': [
    ['Encapsulation & Data Hiding', 'Easy', 'Which OOP pillar protects internal object state behind controlled methods?', ['Inheritance', 'Encapsulation', 'Polymorphism', 'Overloading'], 1, 'Encapsulation bundles data with behavior and restricts direct external mutation.'],
    ['Composition vs Aggregation', 'Medium', 'Why do experienced engineers often prefer composition over deep inheritance?', ['Less typing', 'Looser coupling and greater runtime flexibility', 'Faster CPU cycles', 'No constructors needed'], 1, 'Composition ("has-a") avoids fragile base-class hierarchies.'],
    ['Method Overloading (Compile-time)', 'Easy', 'Method overloading is an example of:', ['Runtime polymorphism', 'Compile-time polymorphism', 'Encapsulation', 'Abstraction'], 1, 'The compiler picks the matching overload signature statically.'],
    ['SOLID Design Principles', 'Medium', 'What does the "S" in SOLID stand for?', ['Static Typing', 'Single Responsibility Principle', 'Synchronized Methods', 'Strict Inheritance'], 1, 'Each class/module should have only one reason to change.'],
    ['Core Design Patterns (Factory, Strategy, Observer)', 'Medium', 'Which pattern lets you swap algorithms interchangeably at runtime?', ['Singleton', 'Strategy', 'Prototype', 'Builder'], 1, 'Strategy encapsulates interchangeable behaviors behind a common interface.'],
  ],
  'subj-sql': [
    ['GROUP BY & HAVING', 'Easy', 'Which clause filters groups AFTER aggregation?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 1, 'WHERE filters individual rows before GROUP BY; HAVING filters grouped rows afterward.'],
    ['INNER, LEFT, RIGHT & FULL Joins', 'Easy', 'Which join returns all rows from the left table and matched rows (or NULL) from the right?', ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'RIGHT JOIN'], 1, 'LEFT JOIN preserves every left-table record even when no match exists on the right.'],
    ['Aggregate Functions (COUNT, SUM, AVG)', 'Easy', 'How does COUNT(col) differ from COUNT(*)?', ['No difference', 'COUNT(col) skips NULL values', 'COUNT(*) skips NULLs', 'COUNT(col) is always larger'], 1, 'COUNT(*) counts all rows; COUNT(column) counts only non-NULL values.'],
    ['Window Functions (ROW_NUMBER, RANK, DENSE_RANK)', 'Medium', 'For scores [100, 100, 90], what does DENSE_RANK() return?', ['1, 1, 2', '1, 1, 3', '1, 2, 3', '2, 2, 1'], 0, 'DENSE_RANK does not leave gaps after tied ranks; RANK would return 1, 1, 3.'],
    ['Common Table Expressions (CTEs)', 'Medium', 'What keyword introduces a Common Table Expression?', ['LET', 'WITH', 'TEMP', 'VIEW'], 1, 'CTEs begin with WITH cte_name AS (...).'],
    ['Indexes, Views & Query Plans', 'Medium', 'What is a primary trade-off of adding many indexes to a write-heavy table?', ['Slower reads', 'Extra disk usage and slower INSERT/UPDATE/DELETE', 'Breaks ACID', 'Prevents JOINs'], 1, 'Every write must also maintain each associated index structure.'],
  ],
  'subj-sysdesign': [
    ['Load Balancing & Reverse Proxies', 'Easy', 'What is the primary purpose of a load balancer?', ['Encrypt passwords', 'Distribute incoming traffic across multiple healthy servers', 'Replace SQL databases', 'Compile code'], 1, 'Load balancers prevent single-node overload and improve fault tolerance.'],
    ['Caching Strategies & Invalidation', 'Medium', 'In the Cache-Aside pattern, what happens on a cache miss?', ['Return 404 immediately', 'App reads from DB, writes to cache, and returns data', 'DB pushes automatically', 'Cache deletes all keys'], 1, 'Cache-aside lazily populates the cache only when requested data is missing.'],
    ['Database Replication & Sharding', 'Medium', 'Horizontal partitioning of rows across multiple independent database nodes is called:', ['Indexing', 'Sharding', 'Normalization', 'Pooling'], 1, 'Sharding splits data across nodes by a shard key to scale writes and storage.'],
    ['Circuit Breaker & Fault Tolerance', 'Medium', 'Why use a circuit breaker when calling a flaky downstream microservice?', ['Compress JSON', 'Fail fast to prevent cascading outages and give downstream time to recover', 'Sort logs', 'Cache HTML'], 1, 'Open circuits shed load immediately instead of exhausting caller threads.'],
    ['Authentication, JWT & OAuth2', 'Easy', 'Which HTTP status code means a request lacks valid authentication credentials?', ['400', '401', '403', '429'], 1, '401 Unauthorized indicates missing/invalid auth; 403 Forbidden indicates insufficient permissions.'],
    ['Rate Limiting & DDoS Protection', 'Easy', 'Which HTTP status code signals that a client exceeded its rate limit?', ['403', '408', '429', '502'], 2, '429 Too Many Requests communicates rate-limit throttling.'],
  ],
  'subj-placement': [
    ['Behavioral STAR Storytelling', 'Easy', 'What does the acronym STAR stand for in behavioral interviews?', ['Skill, Team, Action, Review', 'Situation, Task, Action, Result', 'Summary, Topic, Answer, Reflection', 'Strategy, Timeline, Analysis, Report'], 1, 'STAR structures concrete stories clearly around your actions and measurable outcomes.'],
    ['Live Coding Communication Framework', 'Easy', 'What should you do FIRST after hearing a coding interview prompt?', ['Immediately type optimal code', 'Clarify constraints, edge cases, and expected output', 'Ask for the answer', 'Skip straight to DP'], 1, 'Clarifying assumptions avoids solving the wrong problem or missing boundary cases.'],
    ['Resume Structure & Impact Bullets', 'Easy', 'Which resume bullet is strongest for a software engineering role?', ['Worked on backend APIs', 'Built Node.js APIs reducing p95 latency by 35% for 200+ campus users', 'Used React and MongoDB', 'Good team player'], 1, 'Concrete actions + tech stack + measurable outcome carry the highest signal.'],
    ['Handling Unknown Questions Professionally', 'Easy', 'Best response if you do not know a technical interview question?', ['Bluff confidently', 'Stay silent', 'State clearly what you do know and reason through the problem logically', 'Change the subject'], 2, 'Honesty combined with structured reasoning demonstrates engineering maturity.'],
    ['Complexity Justification in Interviews', 'Easy', 'Why should you always mention both time and space complexity?', ['To memorize terms', 'To show awareness of scalability and resource trade-offs', 'Because IDEs require it', 'Only needed for hard problems'], 1, 'Interviewers evaluate whether you understand trade-offs before shipping code.'],
  ],
};

const records = [];
let idx = 1;
for (const [subjectId, items] of Object.entries(Q_BANK)) {
  for (const [topic, difficulty, question, options, correctIndex, explanation] of items) {
    records.push({
      content_id: `lpq-${subjectId.replace(/^subj-/, '')}-${idx++}`,
      subject_id: subjectId,
      topic,
      difficulty,
      question_type: 'MCQ',
      question,
      options,
      correct_index: correctIndex,
      answer: options[correctIndex],
      explanation,
      origin: 'ORIGINAL_LAUNCHPAD',
      license: 'Internal / Original Launchpad Educational Content',
      verification_status: 'VERIFIED',
      publication_status: 'PUBLISHED',
      version: 1,
    });
  }
}

fs.writeFileSync(
  path.join(ROOT, 'data/normalized/launchpad-question-bank.json'),
  JSON.stringify(records, null, 2),
  'utf8'
);

const bySubject = {};
for (const r of records) {
  bySubject[r.subject_id] = (bySubject[r.subject_id] || 0) + 1;
}
console.log(JSON.stringify({ totalQuestions: records.length, bySubject }, null, 2));
