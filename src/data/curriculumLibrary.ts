import type { Subject } from '../types/launchpad.ts';

const UPDATED = '2026-12-21T00:00:00.000Z';

export const SEED_SUBJECTS: Subject[] = [
  // 1. DSA
  {
    id: 'subj-dsa',
    slug: 'data-structures-algorithms',
    title: 'Data Structures & Algorithms',
    category: 'DSA',
    description:
      'Complete independent DSA curriculum from complexity fundamentals and linear structures to trees, graphs, dynamic programming, tries, and DSU.',
    level: 'Beginner',
    estimatedHours: 80,
    status: 'PUBLISHED',
    version: 2,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-dsa-arrays',
        subjectId: 'subj-dsa',
        title: 'Complexity, Arrays & Sliding Window',
        orderIndex: 1,
        description: 'Asymptotic analysis, prefix sums, hashing, binary search, and linear window scans.',
        lessons: [
          {
            id: 'les-dsa-bigo',
            moduleId: 'mod-dsa-arrays',
            title: 'Time & Space Complexity Essentials',
            orderIndex: 1,
            estimatedMinutes: 15,
            summary: 'Analyze worst-case growth rates with Big-O notation before writing code.',
            content:
              'Big-O notation describes how runtime or auxiliary memory grows relative to input size n. Always drop constant factors and lower-order terms. In campus interviews, derive constraints first: n ≤ 10^5 typically requires O(n) or O(n log n), while n ≤ 10^3 often allows O(n^2). Distinguish between amortized time (e.g., dynamic array resizing) and worst-case time.',
            keyTakeaways: [
              'Single loop over n items is O(n); halving the search space each step is O(log n).',
              'Hash map lookup is O(1) average time and O(n) extra space.',
              'Recursive depth adds call-stack space equal to the maximum recursion depth.',
            ],
            examples: [
              {
                language: 'javascript',
                label: 'Prefix Sum — O(n) build, O(1) range sum query',
                code: 'function buildPrefix(nums) {\n  const pre = [0];\n  for (const x of nums) pre.push(pre[pre.length - 1] + x);\n  return pre;\n}\n// Sum of nums[l..r] = pre[r + 1] - pre[l]',
              },
            ],
            complexity: { time: 'O(n)', space: 'O(n)' },
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
          {
            id: 'les-dsa-window',
            moduleId: 'mod-dsa-arrays',
            title: 'Two Pointers & Sliding Window',
            orderIndex: 2,
            estimatedMinutes: 20,
            summary: 'Replace nested loops with monotonic window pointers on contiguous subarrays.',
            content:
              'When a problem asks for the longest, shortest, or count of contiguous subarrays/substrings satisfying a monotonic condition, maintain a window [left, right]. Expand right to include elements and advance left only when the window violates or exceeds the target condition. Opposite-end two pointers also solve sorted pair-sum, palindrome, and container-area problems in O(n) time.',
            keyTakeaways: [
              'Both pointers only move forward, yielding O(n) total work.',
              'Works for non-negative sums, frequency maps, and unique-character windows.',
            ],
            examples: [
              {
                language: 'python',
                label: 'Fixed-Size Maximum Window Sum',
                code: 'def max_window_sum(nums, k):\n    win = sum(nums[:k])\n    best = win\n    for i in range(k, len(nums)):\n        win += nums[i] - nums[i - k]\n        best = max(best, win)\n    return best',
              },
            ],
            complexity: { time: 'O(n)', space: 'O(1)' },
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
          {
            id: 'les-dsa-bsearch',
            moduleId: 'mod-dsa-arrays',
            title: 'Binary Search on Sorted Arrays & Answer Space',
            orderIndex: 3,
            estimatedMinutes: 20,
            summary: 'Apply monotonic predicates to cut search spaces in half every iteration.',
            content:
              'Binary search extends beyond finding a target in a sorted array. Whenever a feasibility check ok(mid) transitions monotonically from false to true (or true to false), you can binary search the minimum or maximum valid answer (e.g., minimum capacity to ship packages within D days). Always compute mid = low + Math.floor((high - low) / 2) to prevent integer overflow.',
            keyTakeaways: [
              'Define search bounds [low, high] and loop invariant carefully.',
              'For lower bound (first true), keep high = mid when ok(mid) is true.',
            ],
            examples: [
              {
                language: 'cpp',
                label: 'Lower Bound Binary Search (C++)',
                code: 'int lowerBound(const vector<int>& a, int target) {\n  int lo = 0, hi = (int)a.size();\n  while (lo < hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] < target) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo;\n}',
              },
            ],
            complexity: { time: 'O(log n)', space: 'O(1)' },
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 1,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [
          {
            id: 'mcq-dsa-1',
            moduleId: 'mod-dsa-arrays',
            question: 'What is the time complexity of looking up a range sum using a precomputed prefix-sum array?',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
            correctIndex: 0,
            explanation: 'Range sum [l..r] is simply prefix[r+1] - prefix[l], which takes constant O(1) time.',
            difficulty: 'Easy',
            status: 'PUBLISHED',
          },
        ],
      },
      {
        id: 'mod-dsa-trees-graphs',
        subjectId: 'subj-dsa',
        title: 'Trees, Graphs, DP & Disjoint Set Union',
        orderIndex: 2,
        description: 'BFS/DFS traversals, Dijkstra, dynamic programming states, and union-find.',
        lessons: [
          {
            id: 'les-dsa-bfs-dfs',
            moduleId: 'mod-dsa-trees-graphs',
            title: 'BFS vs DFS Traversal Patterns',
            orderIndex: 1,
            estimatedMinutes: 20,
            summary: 'Choose queues (BFS) for shortest unweighted paths and stacks/recursion (DFS) for exploration.',
            content:
              'Breadth-First Search explores nodes level by level using a FIFO queue, guaranteeing the shortest path in unweighted graphs. Depth-First Search explores one branch as far as possible before backtracking, making it ideal for connected components, cycle detection, and topological ordering.',
            keyTakeaways: [
              'Always mark a node visited when enqueuing in BFS to avoid duplicate pushes.',
              'Both BFS and DFS run in O(V + E) time on adjacency lists.',
            ],
            examples: [
              {
                language: 'cpp',
                label: 'Graph BFS Template (C++)',
                code: 'vector<int> bfs(int start, const vector<vector<int>>& adj) {\n  vector<int> order, vis(adj.size(), 0);\n  queue<int> q;\n  q.push(start); vis[start] = 1;\n  while (!q.empty()) {\n    int u = q.front(); q.pop();\n    order.push_back(u);\n    for (int v : adj[u]) if (!vis[v]) { vis[v] = 1; q.push(v); }\n  }\n  return order;\n}',
              },
            ],
            complexity: { time: 'O(V + E)', space: 'O(V)' },
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
          {
            id: 'les-dsa-dp',
            moduleId: 'mod-dsa-trees-graphs',
            title: 'Dynamic Programming: Memoization to Tabulation',
            orderIndex: 2,
            estimatedMinutes: 25,
            summary: 'Identify optimal substructure and overlapping subproblems systematically.',
            content:
              'Solve DP problems in four repeatable steps: (1) Define the state dp[i] clearly in words, (2) Write the recurrence/transition connecting smaller states, (3) Identify base cases, and (4) Decide iteration order for bottom-up tabulation (often allowing space optimization to O(1) or O(n)).',
            keyTakeaways: [
              'Top-down memoization skips unreachable states; bottom-up tabulation avoids recursion stack overhead.',
              'Common patterns: 1D Fibonacci/House Robber, Knapsack/Subsets, LCS/Edit Distance, Grid DP.',
            ],
            examples: [
              {
                language: 'python',
                label: '0/1 Knapsack (Space Optimized)',
                code: 'def knapsack(weights, values, cap):\n    dp = [0] * (cap + 1)\n    for w, v in zip(weights, values):\n        for c in range(cap, w - 1, -1):\n            dp[c] = max(dp[c], dp[c - w] + v)\n    return dp[cap]',
              },
            ],
            complexity: { time: 'O(n * W)', space: 'O(W)' },
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 1,
            updatedAt: UPDATED,
          },
          {
            id: 'les-dsa-dsu',
            moduleId: 'mod-dsa-trees-graphs',
            title: 'Disjoint Set Union (Union-Find)',
            orderIndex: 3,
            estimatedMinutes: 15,
            summary: 'Track dynamic connected components in near-constant amortized time.',
            content:
              'DSU maintains a collection of disjoint sets supporting find(x) and union(a, b). Combining path compression (flattening parent pointers during find) with union by rank/size achieves O(α(n)) amortized time per operation—practically constant. Used heavily in Kruskal’s MST and cycle detection in undirected graphs.',
            keyTakeaways: [
              'Always combine both path compression and union by rank/size.',
              'Tracks number of connected components easily by decrementing on each successful merge.',
            ],
            examples: [
              {
                language: 'java',
                label: 'Union-Find with Path Compression (Java)',
                code: 'class DSU {\n  int[] p, sz;\n  DSU(int n) { p = new int[n]; sz = new int[n]; for (int i = 0; i < n; i++) { p[i] = i; sz[i] = 1; } }\n  int find(int x) { return p[x] == x ? x : (p[x] = find(p[x])); }\n  boolean union(int a, int b) {\n    a = find(a); b = find(b);\n    if (a == b) return false;\n    if (sz[a] < sz[b]) { int t = a; a = b; b = t; }\n    p[b] = a; sz[a] += sz[b]; return true;\n  }\n}',
              },
            ],
            complexity: { time: 'O(α(n)) amortized', space: 'O(n)' },
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 1,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [
          {
            id: 'mcq-dsa-2',
            moduleId: 'mod-dsa-trees-graphs',
            question: 'Which traversal finds the shortest path (fewest edges) in an unweighted graph?',
            options: ['DFS', 'BFS', 'Inorder Traversal', 'Postorder Traversal'],
            correctIndex: 1,
            explanation: 'BFS explores vertices in non-decreasing order of edge distance from the source.',
            difficulty: 'Easy',
            status: 'PUBLISHED',
          },
        ],
      },
    ],
  },

  // 2. C++
  {
    id: 'subj-cpp',
    slug: 'cpp-learning-path',
    title: 'C++ Complete Learning Path',
    category: 'Languages',
    description: 'From C++ syntax, pointers, and memory model to OOP, templates, and STL mastery for coding interviews.',
    level: 'Beginner',
    estimatedHours: 32,
    status: 'PUBLISHED',
    version: 1,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-cpp-core',
        subjectId: 'subj-cpp',
        title: 'Foundations, Memory & STL',
        orderIndex: 1,
        description: 'References vs pointers, RAII, smart pointers, and core STL containers.',
        lessons: [
          {
            id: 'les-lang-cpp',
            moduleId: 'mod-cpp-core',
            title: 'C++ STL Essentials & Fast I/O',
            orderIndex: 1,
            estimatedMinutes: 18,
            summary: 'Use vector, unordered_map, set, priority_queue, and sort effectively.',
            content:
              'C++ STL provides high-performance generic containers and algorithms. Prefer vector for contiguous storage, unordered_map for O(1) average hashing, map/set for ordered O(log n) lookup, and priority_queue for heaps (max-heap by default). Add ios::sync_with_stdio(false); cin.tie(nullptr); for fast competitive/assessment I/O.',
            keyTakeaways: [
              'vector::push_back is amortized O(1).',
              'Use priority_queue<int, vector<int>, greater<int>> for a min-heap.',
              'Pass large containers by const reference (const vector<int>&) to avoid O(n) copies.',
            ],
            examples: [
              {
                language: 'cpp',
                label: 'Frequency Counter & Custom Sort',
                code: 'unordered_map<int, int> freq;\nfor (int x : nums) freq[x]++;\nsort(nums.begin(), nums.end(), [&](int a, int b) {\n  return freq[a] != freq[b] ? freq[a] > freq[b] : a < b;\n});',
              },
            ],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
          {
            id: 'les-cpp-pointers',
            moduleId: 'mod-cpp-core',
            title: 'Pointers, References & Smart Pointers',
            orderIndex: 2,
            estimatedMinutes: 20,
            summary: 'Understand stack vs heap allocation, dangling pointers, and RAII ownership.',
            content:
              'A reference is a non-null alias that cannot be reseated after initialization, while a pointer stores a memory address and can be nullptr or reassigned. In modern C++, avoid raw new/delete; use std::unique_ptr for exclusive ownership and std::shared_ptr for shared reference-counted ownership (watch out for cyclic references solved by std::weak_ptr).',
            keyTakeaways: [
              'RAII ties resource lifetime to object scope so destructors prevent leaks.',
              'Prefer references when an argument must always refer to a valid object.',
            ],
            examples: [
              {
                language: 'cpp',
                label: 'unique_ptr Ownership Example',
                code: 'auto node = std::make_unique<Node>(42);\n// Automatically freed when `node` leaves scope.',
              },
            ],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 1,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [
          {
            id: 'mcq-cpp-1',
            moduleId: 'mod-cpp-core',
            question: 'Which smart pointer enforces exclusive ownership with zero reference-counting overhead?',
            options: ['std::shared_ptr', 'std::unique_ptr', 'std::weak_ptr', 'std::auto_ref'],
            correctIndex: 1,
            explanation: 'std::unique_ptr owns a heap object exclusively and frees it deterministically on scope exit.',
            difficulty: 'Easy',
            status: 'PUBLISHED',
          },
        ],
      },
    ],
  },

  // 3. Java
  {
    id: 'subj-java',
    slug: 'java-learning-path',
    title: 'Java Complete Learning Path',
    category: 'Languages',
    description: 'Core Java, JVM architecture, Collections, Streams, exception handling, and multithreading essentials.',
    level: 'Beginner',
    estimatedHours: 32,
    status: 'PUBLISHED',
    version: 1,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-java-core',
        subjectId: 'subj-java',
        title: 'JVM, Collections & Concurrency',
        orderIndex: 1,
        description: 'Collections trade-offs, Streams API, and thread-safety fundamentals.',
        lessons: [
          {
            id: 'les-lang-java',
            moduleId: 'mod-java-core',
            title: 'Java Collections Framework',
            orderIndex: 1,
            estimatedMinutes: 18,
            summary: 'Master ArrayList, HashMap, HashSet, ArrayDeque, and PriorityQueue.',
            content:
              'Know the trade-offs between HashMap (unordered O(1) avg), TreeMap (sorted O(log n)), and LinkedHashMap (insertion order). Prefer ArrayDeque over legacy synchronized Stack for stack/queue operations. Whenever overriding equals(), always override hashCode() to maintain hash-collection invariants.',
            keyTakeaways: [
              'Use map.getOrDefault(k, 0) + 1 for clean frequency counting.',
              'Strings are immutable; use StringBuilder inside loops.',
            ],
            examples: [
              {
                language: 'java',
                label: 'Frequency Counter in Java',
                code: 'Map<Integer, Integer> freq = new HashMap<>();\nfor (int x : nums) freq.put(x, freq.getOrDefault(x, 0) + 1);',
              },
            ],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
          {
            id: 'les-java-jvm',
            moduleId: 'mod-java-core',
            title: 'JDK vs JRE vs JVM & Memory Areas',
            orderIndex: 2,
            estimatedMinutes: 15,
            summary: 'How Java compiles to bytecode and executes with garbage collection.',
            content:
              'javac compiles .java source into platform-independent bytecode (.class). The JVM executes bytecode (interpreting and JIT-compiling hot paths). Runtime memory is divided into Heap (shared objects, GC-managed), Stack (per-thread call frames and local primitives), and Metaspace (class metadata).',
            keyTakeaways: [
              'JDK = JRE + developer tools (javac, javadoc, debugger).',
              'GC reclaims unreachable objects on the heap automatically.',
            ],
            examples: [],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 1,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [],
      },
    ],
  },

  // 4. Python
  {
    id: 'subj-python',
    slug: 'python-learning-path',
    title: 'Python Complete Learning Path',
    category: 'Languages',
    description: 'Python fundamentals, built-in data structures, comprehensions, generators, decorators, and Python for DSA.',
    level: 'Beginner',
    estimatedHours: 28,
    status: 'PUBLISHED',
    version: 1,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-python-core',
        subjectId: 'subj-python',
        title: 'Idiomatic Python & DSA Toolkit',
        orderIndex: 1,
        description: 'Built-in collections, generators, and performance pitfalls.',
        lessons: [
          {
            id: 'les-lang-python',
            moduleId: 'mod-python-core',
            title: 'Python Problem-Solving Idioms',
            orderIndex: 1,
            estimatedMinutes: 15,
            summary: 'Leverage dict, set, collections.deque, Counter, and heapq cleanly.',
            content:
              'Python enables concise, readable interview code. Use collections.deque for O(1) popleft() in BFS, Counter for frequency maps, and heapq for min-heaps (negate values to simulate a max-heap). Beware of mutable default arguments like def f(arr=[])—always default to None.',
            keyTakeaways: [
              'Avoid list.pop(0) inside loops—it is O(n). Use deque.popleft().',
              'Generators (yield) produce items lazily with O(1) memory overhead.',
            ],
            examples: [
              {
                language: 'python',
                label: 'Counter & heapq Top-K',
                code: 'from collections import Counter\nimport heapq\nfreq = Counter([1, 2, 2, 3])\ntop_two = heapq.nlargest(2, freq.keys(), key=freq.get)',
              },
            ],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [],
      },
    ],
  },

  // 5. DBMS
  {
    id: 'subj-dbms',
    slug: 'database-management-systems',
    title: 'Database Management Systems',
    category: 'Core CS',
    description: 'ER modeling, normalization, transactions, ACID guarantees, concurrency control, indexing, and query optimization.',
    level: 'Intermediate',
    estimatedHours: 26,
    status: 'PUBLISHED',
    version: 1,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-dbms-core',
        subjectId: 'subj-dbms',
        title: 'Relational Design, Transactions & Indexing',
        orderIndex: 1,
        description: 'Core DBMS theory tested in technical interviews.',
        lessons: [
          {
            id: 'les-cs-dbms',
            moduleId: 'mod-dbms-core',
            title: 'Normalization, Transactions & B+ Tree Indexing',
            orderIndex: 1,
            estimatedMinutes: 22,
            summary: 'Eliminate anomalies, guarantee ACID properties, and optimize lookups.',
            content:
              'Normalization organizes relational schemas to reduce redundancy: 1NF requires atomic values, 2NF removes partial dependencies on composite keys, 3NF removes transitive dependencies, and BCNF ensures every determinant is a candidate key. Transactions enforce ACID via write-ahead logging (WAL) and MVCC/locking. Most relational engines use B+ trees for indexes because leaf nodes are linked for fast range scans.',
            keyTakeaways: [
              'Isolation levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable.',
              'Composite index column order follows the leftmost prefix rule.',
            ],
            examples: [],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [
          {
            id: 'mcq-dbms-1',
            moduleId: 'mod-dbms-core',
            question: 'Which normal form eliminates transitive dependencies of non-key attributes on candidate keys?',
            options: ['1NF', '2NF', '3NF', 'UNF'],
            correctIndex: 2,
            explanation: 'Third Normal Form (3NF) removes transitive functional dependencies.',
            difficulty: 'Easy',
            status: 'PUBLISHED',
          },
        ],
      },
    ],
  },

  // 6. Operating Systems
  {
    id: 'subj-os',
    slug: 'operating-systems',
    title: 'Operating Systems',
    category: 'Core CS',
    description: 'Processes, threads, CPU scheduling, synchronization, deadlocks, virtual memory, paging, and file systems.',
    level: 'Intermediate',
    estimatedHours: 24,
    status: 'PUBLISHED',
    version: 1,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-os-core',
        subjectId: 'subj-os',
        title: 'Processes, Synchronization & Memory',
        orderIndex: 1,
        description: 'Concurrency primitives, deadlock prevention, and virtual memory.',
        lessons: [
          {
            id: 'les-cs-os',
            moduleId: 'mod-os-core',
            title: 'Processes, Virtual Memory & Deadlocks',
            orderIndex: 1,
            estimatedMinutes: 20,
            summary: 'Process vs thread isolation, page tables, TLB caching, and Coffman conditions.',
            content:
              'An operating system multiplexes CPU, memory, and I/O across competing programs. Virtual memory isolates processes and maps virtual pages to physical frames via page tables (accelerated by the TLB). Synchronization primitives such as mutexes and semaphores protect critical sections from race conditions. Deadlock requires all four Coffman conditions: mutual exclusion, hold-and-wait, no preemption, and circular wait.',
            keyTakeaways: [
              'Thrashing occurs when the system spends more time paging than executing.',
              'Enforcing a global lock acquisition order prevents circular wait and deadlocks.',
            ],
            examples: [],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [
          {
            id: 'mcq-cs-1',
            moduleId: 'mod-os-core',
            question: 'Which hardware structure caches recent virtual-to-physical page translations?',
            options: ['ALU', 'TLB', 'DMA Controller', 'Program Counter'],
            correctIndex: 1,
            explanation: 'The Translation Lookaside Buffer (TLB) accelerates virtual address translation.',
            difficulty: 'Medium',
            status: 'PUBLISHED',
          },
        ],
      },
    ],
  },

  // 7. Computer Networks
  {
    id: 'subj-cn',
    slug: 'computer-networks',
    title: 'Computer Networks',
    category: 'Core CS',
    description: 'OSI & TCP/IP models, IP addressing, subnetting, routing, TCP/UDP, HTTP/HTTPS, TLS, DNS, and network security.',
    level: 'Intermediate',
    estimatedHours: 22,
    status: 'PUBLISHED',
    version: 1,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-cn-core',
        subjectId: 'subj-cn',
        title: 'Protocols, HTTP & Request Lifecycle',
        orderIndex: 1,
        description: 'End-to-end journey of a web request and transport-layer trade-offs.',
        lessons: [
          {
            id: 'les-cs-cn',
            moduleId: 'mod-cn-core',
            title: 'TCP/UDP, DNS, HTTP/HTTPS & TLS',
            orderIndex: 1,
            estimatedMinutes: 18,
            summary: 'From DNS resolution to TCP 3-way handshake, TLS encryption, and HTTP response.',
            content:
              'When you visit a URL: (1) browser resolves the hostname via DNS (cache → recursive resolver → authoritative server), (2) establishes a TCP 3-way handshake (SYN, SYN-ACK, ACK), (3) completes a TLS handshake for HTTPS to negotiate encryption keys and verify certificates, and (4) sends HTTP requests and receives responses.',
            keyTakeaways: [
              'TCP guarantees ordered, reliable delivery; UDP favors low latency without handshakes.',
              'HTTP is stateless; cookies, sessions, or signed tokens preserve client state.',
            ],
            examples: [],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [],
      },
    ],
  },

  // 8. OOP
  {
    id: 'subj-oop',
    slug: 'object-oriented-programming',
    title: 'Object-Oriented Programming',
    category: 'Core CS',
    description: 'Classes, encapsulation, abstraction, inheritance, polymorphism, composition, SOLID, and classic design patterns.',
    level: 'Beginner',
    estimatedHours: 18,
    status: 'PUBLISHED',
    version: 1,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-oop-core',
        subjectId: 'subj-oop',
        title: 'Pillars & SOLID Principles',
        orderIndex: 1,
        description: 'Write extensible, maintainable object-oriented designs.',
        lessons: [
          {
            id: 'les-oop-solid',
            moduleId: 'mod-oop-core',
            title: 'The Four OOP Pillars & SOLID',
            orderIndex: 1,
            estimatedMinutes: 18,
            summary: 'Apply encapsulation, polymorphism, composition, and SOLID design rules.',
            content:
              'Encapsulation protects internal state behind validated methods. Abstraction hides implementation complexity behind interfaces. Inheritance enables reuse via is-a relationships, though composition (has-a) is usually safer and easier to evolve. Polymorphism lets callers treat distinct implementations uniformly through a shared contract.',
            keyTakeaways: [
              'SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.',
              'Compile-time polymorphism uses overloading; runtime uses overriding/virtual dispatch.',
            ],
            examples: [],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 1,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [],
      },
    ],
  },

  // 9. SQL
  {
    id: 'subj-sql',
    slug: 'sql-mastery',
    title: 'SQL (Beginner to Advanced)',
    category: 'SQL',
    description:
      'Hands-on SQL lessons covering querying, joins, aggregations, subqueries, CTEs, window functions, transactions, and query optimization.',
    level: 'Beginner',
    estimatedHours: 24,
    status: 'PUBLISHED',
    version: 2,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-sql-queries',
        subjectId: 'subj-sql',
        title: 'Joins, CTEs & Window Functions',
        orderIndex: 1,
        description: 'Write readable, interview-ready analytical SQL queries.',
        lessons: [
          {
            id: 'les-sql-joins',
            moduleId: 'mod-sql-queries',
            title: 'Joins, GROUP BY & HAVING',
            orderIndex: 1,
            estimatedMinutes: 15,
            summary: 'Combine normalized tables and aggregate metrics cleanly.',
            content:
              'Logical query execution order in SQL is: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Because WHERE executes before grouping, aggregate conditions like COUNT(*) > 5 must live in HAVING.',
            keyTakeaways: [
              'INNER JOIN returns matching rows only; LEFT JOIN keeps unmatched left rows with NULLs.',
              'COUNT(*) counts all rows; COUNT(col) skips NULL values.',
            ],
            examples: [
              {
                language: 'sql',
                label: 'Departments with more than 5 students',
                code: 'SELECT d.name, COUNT(s.id) AS student_count\nFROM departments d\nLEFT JOIN students s ON s.dept_id = d.id\nGROUP BY d.id, d.name\nHAVING COUNT(s.id) > 5\nORDER BY student_count DESC;',
              },
            ],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
          {
            id: 'les-sql-window',
            moduleId: 'mod-sql-queries',
            title: 'CTEs & Window Functions',
            orderIndex: 2,
            estimatedMinutes: 20,
            summary: 'Rank rows, compute running totals, and compare neighboring rows without collapsing data.',
            content:
              'Common Table Expressions (WITH ...) decompose complex queries into named readable steps. Window functions operate over partitions defined by OVER (PARTITION BY ... ORDER BY ...) while keeping every original row intact.',
            keyTakeaways: [
              'ROW_NUMBER() is unique; RANK() skips after ties; DENSE_RANK() does not skip.',
              'LAG() and LEAD() inspect previous and next rows in the same partition.',
            ],
            examples: [
              {
                language: 'sql',
                label: 'Second Highest Score per Branch',
                code: 'WITH ranked AS (\n  SELECT branch, student_name, score,\n         DENSE_RANK() OVER (PARTITION BY branch ORDER BY score DESC) AS rnk\n  FROM results\n)\nSELECT branch, student_name, score\nFROM ranked\nWHERE rnk = 2;',
              },
            ],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [],
      },
    ],
  },

  // 10. System Design & Software Engineering
  {
    id: 'subj-sysdesign',
    slug: 'system-design-software-engineering',
    title: 'System Design & Software Engineering',
    category: 'Core CS',
    description: 'SDLC, UML, architectural patterns, caching, load balancing, sharding, message queues, and LLD/HLD fundamentals.',
    level: 'Intermediate',
    estimatedHours: 22,
    status: 'PUBLISHED',
    version: 1,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-sd-core',
        subjectId: 'subj-sysdesign',
        title: 'Scalability & Distributed Architecture',
        orderIndex: 1,
        description: 'Building reliable, horizontally scalable backend systems.',
        lessons: [
          {
            id: 'les-sd-scale',
            moduleId: 'mod-sd-core',
            title: 'Load Balancing, Caching & Async Queues',
            orderIndex: 1,
            estimatedMinutes: 20,
            summary: 'Core building blocks for scaling from hundreds to millions of users.',
            content:
              'Start with stateless application servers behind a load balancer so instances can scale horizontally. Introduce read-through/cache-aside caches (e.g., Redis) for hot data, read replicas for read-heavy databases, and message queues to decouple slow background tasks (email, grading, notifications) from user-facing API latency.',
            keyTakeaways: [
              'CAP theorem: during a network partition (P), choose between Consistency (C) and Availability (A).',
              'Idempotent consumers prevent duplicate side effects when retrying queued jobs.',
            ],
            examples: [],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 1,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [],
      },
    ],
  },

  // 11. Aptitude & Reasoning
  {
    id: 'subj-aptitude',
    slug: 'aptitude-reasoning',
    title: 'Aptitude & Reasoning',
    category: 'Aptitude',
    description:
      'Quantitative aptitude, logical reasoning, verbal ability, and data interpretation fundamentals—paired with the 1,717 published questions in the MIT Aptitude Bank (25 additional items quarantined in review).',
    level: 'Beginner',
    estimatedHours: 28,
    status: 'PUBLISHED',
    version: 2,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-apt-quant',
        subjectId: 'subj-aptitude',
        title: 'Quantitative & Logical Foundations',
        orderIndex: 1,
        description: 'Percentages, time-speed-distance, probability, and pattern deduction.',
        lessons: [
          {
            id: 'les-apt-ratios',
            moduleId: 'mod-apt-quant',
            title: 'Percentages, Ratios & Time-Speed-Distance',
            orderIndex: 1,
            estimatedMinutes: 15,
            summary: 'Fast mental formulas for campus placement screening tests.',
            content:
              'Convert percentages to clean fractions (25% = 1/4, 12.5% = 1/8) to reduce arithmetic errors under time pressure. For equal distances covered at speeds a and b, the average speed is the harmonic mean: 2ab / (a + b), not (a + b) / 2.',
            keyTakeaways: [
              'Successive percentage changes of x% and y% give net change x + y + (xy)/100%.',
              'Speed in m/s = speed in km/h × (5/18).',
            ],
            examples: [
              {
                language: 'text',
                label: 'Worked Example',
                code: 'A price increases by 20% and then drops by 20%.\nNet change = 20 + (-20) + (20 × -20)/100 = -4% (4% decrease).',
              },
            ],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [
          {
            id: 'mcq-apt-1',
            moduleId: 'mod-apt-quant',
            question: 'If an item is marked up by 25% and then discounted by 20%, what is the net change?',
            options: ['0% (no change)', '+5%', '-5%', '-2%'],
            correctIndex: 0,
            explanation: '1.25 × 0.80 = 1.00, so the final price equals the original price (0% net change).',
            difficulty: 'Easy',
            status: 'PUBLISHED',
          },
        ],
      },
    ],
  },

  // 12. Placement & Interview Preparation
  {
    id: 'subj-placement',
    slug: 'placement-interview-prep',
    title: 'Placement & Interview Preparation',
    category: 'Placement',
    description:
      'Independent preparation guide for technical coding rounds, project walkthroughs, resumes, and behavioral HR interviews.',
    level: 'Intermediate',
    estimatedHours: 20,
    status: 'PUBLISHED',
    version: 2,
    updatedAt: UPDATED,
    modules: [
      {
        id: 'mod-pl-interview',
        subjectId: 'subj-placement',
        title: 'Technical & HR Interview Strategy',
        orderIndex: 1,
        description: 'Structured communication for live coding and behavioral rounds.',
        lessons: [
          {
            id: 'les-pl-framework',
            moduleId: 'mod-pl-interview',
            title: '5-Step Live Coding Interview Framework',
            orderIndex: 1,
            estimatedMinutes: 12,
            summary: 'Clarify, design, analyze, implement cleanly, and dry-run edge cases.',
            content:
              'Strong candidates treat interviews as collaborative engineering discussions: (1) Clarify input constraints and edge cases, (2) Share a brute-force baseline, (3) Optimize with data structures/patterns and state time/space complexity, (4) Write readable code, and (5) Dry-run with normal and boundary inputs.',
            keyTakeaways: [
              'Never jump straight into coding without confirming assumptions.',
              'Always test empty input, single element, duplicates, and extremes.',
            ],
            examples: [],
            status: 'PUBLISHED',
            origin: 'ORIGINAL_LAUNCHPAD',
            version: 2,
            updatedAt: UPDATED,
          },
        ],
        quizzes: [],
      },
    ],
  },
];
