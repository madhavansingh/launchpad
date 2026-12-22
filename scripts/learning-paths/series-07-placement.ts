import type { LearningPathSeed } from './types.ts';

export const SERIES_07_PLACEMENT: LearningPathSeed = {
  id: 'path-placement-90',
  slug: 'complete-placement-preparation',
  seriesNumber: 7,
  title: 'Complete Placement Preparation',
  shortTitle: 'Placement Prep 90',
  category: 'Core Placement',
  badge: 'Integrated career track',
  description:
    'A complete 90-day integrated career preparation program uniting DSA, SQL, aptitude, core CS, language revision, GitHub/portfolio polish, resume building, timed mocks, and interview readiness.',
  overview:
    'Campus and off-campus placements evaluate multiple skills simultaneously—aptitude speed, algorithmic reasoning, SQL accuracy, core CS fundamentals, clean project portfolios, resumes, and calm communication. Rather than studying them in disconnected silos, this 90-day track weaves every discipline into three structured stages across nine modules: Stage 1 builds unshakable foundations (Days 1–30), Stage 2 deepens technical execution across DSA, SQL, Core CS, and portfolio assets (Days 31–60), and Stage 3 transitions into timed online assessments, live technical and HR interviews, full mocks, and ethical placement execution (Days 61–90). No shortcuts or empty promises—just deliberate, verifiable daily progress.',
  durationDays: 90,
  estimatedHours: 100,
  level: 'Beginner to Placement-Ready',
  language: 'Multi-language',
  isDayByDay: true,
  prerequisites: [
    'Basic familiarity with variables, loops, conditionals, and functions in any programming language',
    'High-school algebra and arithmetic comfort for quantitative aptitude exercises',
    'Willingness to invest ~60–75 minutes daily across theory, hands-on practice, and periodic reviews',
  ],
  learningObjectives: [
    'Coordinate DSA, SQL, Aptitude, Core CS, and language revision inside one balanced 90-day cadence',
    'Solve foundational and medium algorithmic problems using verified patterns, complexity analysis, and dry runs',
    'Write reliable SQL queries from basic filtering and joins through correlated subqueries, CTEs, and window functions',
    'Defend OOP, DBMS, OS, Computer Networks, and introductory backend scaling concepts accurately in technical rounds',
    'Ship a clean GitHub portfolio, ATS-friendly resume, and authentic STAR behavioral story bank validated by full mock assessments',
  ],
  expectedOutcomes: [
    'Completed passes across core Launchpad DSA problems, SQL Sandbox challenges, and Aptitude Bank topics',
    'A finalized, evidence-backed resume and hardened GitHub portfolio with tested projects and crisp READMEs',
    'Timed assessment stamina across quantitative, logical, verbal, SQL, and coding mocks with root-cause error logs',
    'Confidence executing live coding, Core CS, project walkthrough, and HR interviews from a grounded understanding',
  ],
  completionCriteria: [
    'Complete all 90 daily lessons across Stages 1, 2, and 3',
    'Pass Stage Gate Assessments on Days 30, 60, and 90 with written gap-closure notes',
    'Complete the full-length mock coding, SQL, technical, and HR simulations in Stage 3',
  ],
  targetRoles: [
    'Software Development Engineer (Campus / Entry-Level)',
    'Graduate Engineer Trainee (Software / Backend)',
    'Full-Stack Developer Intern / Fresher',
    'Data & SQL Engineer Trainee',
  ],
  targetGoals: [
    'Build balanced readiness across every placement hiring stage',
    'Transition smoothly from fundamentals to timed tests and live interviews',
    'Strengthen resume, GitHub portfolio, and technical storytelling alongside coding',
  ],
  recommendedOrder: 7,
  featured: true,
  modules: [
    {
      id: 'mod-s07-m01',
      orderIndex: 1,
      title: 'Stage 1: Foundations — Roadmap, Language Revision & Complexity',
      dayRange: 'Days 1–10',
      summary:
        'Map the full hiring funnel, run a baseline audit, sharpen your primary programming language and memory model, master Big-O complexity, and kick off quantitative aptitude fundamentals.',
      estimatedMinutes: 640,
      assessmentNote:
        'Checkpoint 1 (Day 10): complete a timed language-syntax refresh, Big-O identification drill, and 15-question percentages/ratios/averages quiz.',
      lessons: [
        {
          id: 'lp-s07-d01',
          orderIndex: 1,
          dayNumber: 1,
          title: 'Understanding Campus & Off-Campus Placement Stages',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Map each hiring funnel stage across campus drives and off-campus applications so every week of prep has a clear target.',
          explanation:
            'Treating placement prep as "just solving random coding questions" leaves dangerous blind spots that eliminate strong coders in early aptitude tests or final project rounds. Campus and off-campus hiring funnels typically move through four distinct gates: resume/profile screening, timed online assessments (aptitude, CS MCQs, SQL, and coding), one to two live technical interviews (DSA, Core CS, project depth), and a managerial/HR round. Understanding the sequence and weighting across service, product, and startup roles helps you budget daily effort wisely across the next 90 days instead of cramming at the last minute.',
          keyConcepts: [
            'Four-gate funnel: Screening → Online Assessment → Technical Interviews → HR / Managerial Fit',
            'Role mix differences: aptitude-heavy graduate programs vs DSA/systems-heavy SDE loops vs SQL/data tracks',
            'Compounding prep principle: steady daily rotation beats cramming single subjects right before drives',
            'Integrated Stage roadmap: Foundations (1–30) → Technical Prep (31–60) → Interview Readiness (61–90)',
          ],
          examples: [
            {
              title: 'Comparing Two Entry-Level Hiring Loops',
              body: 'Track A (Campus Software Engineer): 60-min OA (quant + CS MCQs + 2 coding problems) → Technical Round 1 (live coding + OOP/DBMS) → Technical Round 2 (project deep dive + SQL) → HR round. Track B (Data/Backend Trainee): SQL + Python screening → Schema/API & debugging interview → Manager/HR round.',
              explanation:
                'Notice how neglecting SQL, aptitude, or Core CS blocks you even if your coding score is solid; this 90-day sequence covers every gate deliberately.',
            },
          ],
          practiceTask:
            'Write down 3 target role profiles you plan to apply for and map each expected hiring round alongside the Launchpad section you will use to train for it.',
          commonMistakes: [
            'Ignoring aptitude and Core CS until a week before campus drives open',
            'Waiting to build your resume and GitHub until interviews are already scheduled',
            'Comparing your Day 1 pace with someone who has practiced for two semesters instead of tracking your own delta',
          ],
          quickRevision: [
            'Name the four major gates of a typical software placement funnel.',
            'What distinguishes Stage 1, Stage 2, and Stage 3 of this 90-day program?',
          ],
          completionTask:
            'Save your 3-role funnel map inside your prep notebook and commit to a daily study slot for Week 1.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Explore topic guides across all hiring sections.' },
            { type: 'roadmap', label: 'Launchpad Roadmaps', note: 'See how DSA, SQL, and Core CS fit together.' },
          ],
        },
        {
          id: 'lp-s07-d02',
          orderIndex: 2,
          dayNumber: 2,
          title: 'Baseline Skill Audit & 90-Day Study Schedule',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective:
            'Measure your honest starting point across coding, SQL, Core CS, aptitude, and portfolio readiness to personalize daily time blocks.',
          explanation:
            'A smart 90-day plan starts with measurement, not optimism. Taking a low-stakes diagnostic across five pillars—language/DSA basics, SQL queries, Core CS theory, quantitative aptitude, and resume/project status—reveals which habits already exist and which need extra reps early. Once your baseline is recorded, pair a fixed 60–75 minute daily study block with a weekly review slot and an error log. Realistic schedules you keep for 12 weeks outperform ambitious 5-hour plans that collapse by Day 9.',
          keyConcepts: [
            'Five-pillar diagnostic: Coding/DSA, SQL/DBMS, Core CS, Aptitude/LR, Resume & Portfolio',
            'Sustainable daily cadence: consistent block + weekly spaced-repetition review',
            'Error-log habit: record mistake type (concept gap, careless bug, time pressure) rather than only score',
            'Binary daily check-in: mark done only after completing the tangible practice output',
          ],
          examples: [
            {
              title: 'Sample Weekday 70-Minute Block',
              body: 'Minutes 0–10: recall yesterday’s quick revision prompts without notes. Minutes 10–35: read and annotate today’s lesson + worked example. Minutes 35–60: complete the hands-on coding/SQL/aptitude task. Minutes 60–70: log one mistake or takeaway and verify the completion checkpoint.',
              explanation:
                'Front-loading 10 minutes of active recall locks concepts into long-term memory without lengthening your study day.',
            },
          ],
          practiceTask:
            'Rate yourself 1–5 across all five pillars honestly, then solve 5 quick diagnostic questions in Aptitude Bank (Programming Fundamentals) and write a 1-sentence reason for any wrong answer.',
          commonMistakes: [
            'Over-scheduling 4+ hours per day in Week 1 and burning out before Stage 2 starts',
            'Skipping the error log because revisiting wrong answers feels uncomfortable',
            'Counting passive reading time as finished preparation without solving a single exercise',
          ],
          quickRevision: [
            'What three columns make an error log actually useful during Stage 3 revision?',
            'Why do 10 minutes of daily active recall matter more than re-reading old notes?',
          ],
          completionTask:
            'Record your Day 2 baseline scores (all five pillars + 5-question check) so you can compare against Day 30, Day 60, and Day 90.',
          resources: [
            { type: 'aptitude', label: 'Programming Fundamentals Quiz', refId: 'Programming Fundamentals (1–20)' },
            { type: 'assessments', label: 'My Assessments', note: 'Review available diagnostic tests.' },
          ],
        },
        {
          id: 'lp-s07-d03',
          orderIndex: 3,
          dayNumber: 3,
          title: 'Primary Language Choice & Core Syntax Revision',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Lock in one primary interview language and refresh loops, slicing, functions, string ops, and common built-in idioms cleanly.',
          explanation:
            'Switching between Python, Java, and C++ every few days fractures fluency when the interview clock runs down. Pick one primary language aligned with your strengths and target roles—Python for concise expressiveness and rapid prototyping, Java for strongly typed enterprise/backend clarity, or C++ for low-level control and tight latency limits—and treat secondary languages as reading skills. Today focuses on Python-style problem-solving idioms (comprehensions, `enumerate`, `collections.Counter`, `defaultdict`, custom `key` sorting) plus writing equivalent clean loops so fundamentals stay crystal clear regardless of language.',
          keyConcepts: [
            'One-language commitment for timed coding rounds (minimize mental syntax switching)',
            'Essential idioms: safe iteration (`enumerate`, `zip`), frequency counting, custom sort keys',
            'Input/output fluency: parsing stdin lines, whitespace trimming, multi-test-case loops',
            'Integer/float division precision and string immutability costs inside loops',
          ],
          examples: [
            {
              title: 'Counting Frequencies & Multi-Key Sorting Idiomatically',
              body: 'Sort words by descending frequency, breaking ties alphabetically.',
              code: `from collections import Counter

def rank_words(words: list[str]) -> list[tuple[str, int]]:
    freq = Counter(words)
    return sorted(freq.items(), key=lambda pair: (-pair[1], pair[0]))

print(rank_words(["api", "sql", "api", "dsa", "sql", "api"]))
# Output: [('api', 3), ('sql', 2), ('dsa', 1)]`,
              language: 'python',
              explanation:
                'Negating numeric keys (`-pair[1]`) while keeping strings ascending (`pair[0]`) cleanly handles mixed sort directions in one pass of Timsort O(k log k).',
            },
          ],
          practiceTask:
            'Write three small utilities in your chosen primary language without searching docs: reverse words in a sentence, count character frequencies ignoring case, and sort `(name, score)` pairs by score desc then name asc.',
          commonMistakes: [
            'Switching languages mid-prep because a peer praised another language’s syntax',
            'Building strings via `s += ch` inside an O(n) loop in Python/Java instead of a list/StringBuilder',
            'Forgetting `sys.stdin` fast input habits when problems have 10^5+ lines',
          ],
          quickRevision: [
            'Why is `list.append` + `"".join(...)` faster than repeated string `+=` inside a loop?',
            'In Python `sorted()`, how do you sort descending on count and ascending on word?',
          ],
          completionTask:
            'Declare your primary interview language and verify all three utility functions pass custom edge tests (empty input, ties, mixed case).',
          refLessonId: 'les-lang-python',
          resources: [
            { type: 'lesson', label: 'Python Problem-Solving Idioms', refId: 'les-lang-python' },
          ],
        },
        {
          id: 'lp-s07-d04',
          orderIndex: 4,
          dayNumber: 4,
          title: 'Memory Model: Stack, Heap & References',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Build an accurate mental model of stack frames, heap allocation, pointers, references, and safe ownership across languages.',
          explanation:
            'Even if you interview in Python or Java, understanding stack vs heap memory turns mysterious bugs—aliasing mutations, recursion stack overflows, and dangling pointers—into predictable mechanics. Function calls push stack frames holding local variables and return addresses; dynamically sized arrays, graphs, and objects live on the heap and are accessed through addresses (pointers) or managed references. In C++, explicit ownership via `unique_ptr` and `shared_ptr` eliminates manual `delete` leaks while avoiding copying giant vectors accidentally into helper functions.',
          keyConcepts: [
            'Call stack frames (LIFO, fast, fixed size limit) vs heap (dynamic, slower allocator, shared across frames)',
            'Pass-by-value vs pass-by-reference (`const T&` in C++ avoids hidden O(n) copies inside recursion)',
            'Aliasing bugs: mutating a shared list/array affects every variable referencing that same heap object',
            'Smart pointers & RAII: `unique_ptr` (exclusive ownership), `shared_ptr` (ref-counted), `weak_ptr` (non-owning)',
          ],
          examples: [
            {
              title: 'Hidden O(n) Copy Bug in Recursion vs Const Reference',
              body: 'Passing a vector by value copies all elements at every recursive frame, silently turning O(n) work into O(n^2).',
              code: `// Slow: copies entire vector on every recursive call
int sumSlow(std::vector<int> nums, int i);

// Fast: passes a read-only alias (O(1) per frame)
int sumFast(const std::vector<int>& nums, int i) {
    if (i == static_cast<int>(nums.size())) return 0;
    return nums[i] + sumFast(nums, i + 1);
}`,
              language: 'cpp',
              explanation:
                'Always check parameter passing inside DFS/backtracking—copying vectors or strings silently ruins interview complexity bounds.',
            },
          ],
          practiceTask:
            'Trace memory boxes (Stack vs Heap) for a recursive function that appends into a shared result list and forgets to copy/snapshot on base case—explain why all saved results end up empty or identical.',
          commonMistakes: [
            'Returning a reference or pointer to a local stack variable after the function exits',
            'Doing `res.append(path)` in Python/Java backtracking without saving a snapshot copy (`path[:]` / `new ArrayList<>(path)`)',
            'Assuming `const int* p` and `int* const p` mean the same thing in C++',
          ],
          quickRevision: [
            'Why does appending a mutable list reference inside backtracking corrupt previously saved answers?',
            'When should you pass `const vector<int>&` instead of `vector<int>` to a helper function?',
          ],
          completionTask:
            'Draw a labeled Stack vs Heap trace showing the backtracking snapshot fix and note one pointer/reference pitfall in your primary language.',
          refLessonId: 'les-cpp-pointers',
          resources: [
            { type: 'lesson', label: 'Pointers, References & Smart Pointers', refId: 'les-cpp-pointers' },
          ],
        },
        {
          id: 'lp-s07-d05',
          orderIndex: 5,
          dayNumber: 5,
          title: 'Standard Library Containers & Fast I/O',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Select the right standard library container (dynamic array, ordered map/set, hash map/set, deque, heap) based on operation costs.',
          explanation:
            'Reinventing dynamic arrays or balanced trees during a 45-minute test wastes crucial time, while picking the wrong container silently causes Time Limit Exceeded. Memorize the exact guarantees behind your language’s STL/standard containers: contiguous dynamic arrays (`vector`/`list`/`ArrayList`) give O(1) random access and cache locality but O(n) front insertion; hash-based maps/sets give O(1) average lookup without order; tree-based ordered sets/maps (`std::map`, `TreeMap`) guarantee O(log n) sorted predecessor/successor queries; deques give O(1) push/pop on both ends; heaps give O(log n) top extraction.',
          keyConcepts: [
            'Contiguous array vs linked/deque memory layout and cache friendliness',
            'Hash table (unordered, O(1) avg) vs balanced BST (ordered, O(log n) worst-case + `lower_bound`)',
            'Fast I/O in C++: `ios::sync_with_stdio(false); cin.tie(nullptr);` and `\\n` over `endl`',
            'Amortized O(1) dynamic array doubling vs worst-case resize spike',
          ],
          examples: [
            {
              title: 'C++ STL Fast I/O + Ordered Lower-Bound Lookup',
              body: 'Using `std::set::lower_bound` finds the smallest element >= target in O(log n).',
              code: `#include <iostream>
#include <set>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    set<int> slots = {10, 25, 40, 55};
    auto it = slots.lower_bound(26);
    if (it != slots.end()) cout << *it << '\\n'; // prints 40
}`,
              language: 'cpp',
              explanation:
                'Always prefer member `slots.lower_bound(x)` (O(log n)) over free `std::lower_bound(slots.begin(), slots.end(), x)` (O(n) on bidirectional iterators!).',
            },
          ],
          practiceTask:
            'Build a 6-row container lookup table in your primary language listing: Array/List, Stack, Queue/Deque, Hash Map, Ordered Map/BST, and Priority Queue with exact insert/lookup/delete complexities.',
          commonMistakes: [
            'Calling `pop(0)` / `remove(0)` on a dynamic array inside a BFS loop (turns O(V+E) into O(V^2))',
            'Using `std::endl` in tight loops, forcing slow stdout flushes every line',
            'Assuming `unordered_map` never degrades on adversarial hash-collision inputs',
          ],
          quickRevision: [
            'Why is `deque.popleft()` O(1) while `list.pop(0)` is O(n)?',
            'When do you need an ordered map/BST instead of a hash map?',
          ],
          completionTask:
            'Save your 6-row container complexity table and verify you know your language’s exact syntax for a min-heap AND max-heap.',
          refLessonId: 'les-lang-cpp',
          resources: [
            { type: 'lesson', label: 'C++ STL Essentials & Fast I/O', refId: 'les-lang-cpp' },
          ],
        },
        {
          id: 'lp-s07-d06',
          orderIndex: 6,
          dayNumber: 6,
          title: 'Collections, Hashing & Object Equality',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Understand how hash-based collections work internally and avoid subtle equality, boxing, and concurrent-modification bugs.',
          explanation:
            'Hash tables show up in almost half of entry-level coding rounds, yet many students treat them as black magic until an interviewer asks "what happens on a hash collision?" Internally, a hash table hashes a key into a bucket index, handles collisions via separate chaining (linked lists, or balanced trees past a threshold in Java) or open addressing, and resizes when load factor crosses a threshold (commonly ~0.75) to keep lookups amortized O(1). Custom keys must honor the strict equality contract: if two objects are equal, their hash codes must match, and keys must stay immutable while stored.',
          keyConcepts: [
            'Bucket mapping, load factor, rehashing cost, and collision resolution (chaining vs open addressing)',
            'Java `HashMap` vs `LinkedHashMap` (insertion/access order) vs `TreeMap` (sorted keys)',
            'Equality contract: `equals()` & `hashCode()` (Java) or `__eq__` & `__hash__` (Python)',
            'Safe removal while iterating (use `Iterator.remove()` or collect keys first)',
          ],
          examples: [
            {
              title: 'Using `computeIfAbsent` & `getOrDefault` Cleanly in Java',
              body: 'Grouping anagrams or building adjacency lists cleanly without verbose null checks.',
              code: `Map<String, List<String>> groups = new HashMap<>();
for (String word : words) {
    char[] chars = word.toCharArray();
    Arrays.sort(chars);
    String key = new String(chars);
    groups.computeIfAbsent(key, k -> new ArrayList<>()).add(word);
}`,
              language: 'java',
              explanation:
                'Notice we compute a fresh canonical immutable `String` key; mutating an array or list used as a key would break bucket lookup forever.',
            },
          ],
          practiceTask:
            'Explain in your own words how a HashMap handles `put`, collision, and resize when capacity doubles from 16 to 32, and write a small snippet grouping strings by sorted signature.',
          commonMistakes: [
            'Removing elements from a Map/List inside a standard `for-each` loop (`ConcurrentModificationException`)',
            'Overriding `equals()` without overriding `hashCode()` on a custom key class',
            'Comparing Java `Integer` wrapper objects with `==` (breaks silently outside cached range `-128..127`)',
          ],
          quickRevision: [
            'Why does `Integer a = 128, b = 128; a == b` evaluate to `false` in Java?',
            'What triggers a hash table rehash and what is its single-step vs amortized complexity?',
          ],
          completionTask:
            'Write and run your anagram-grouping snippet and add a 3-bullet summary of the `equals`/`hashCode` contract to your notes.',
          refLessonId: 'les-lang-java',
          resources: [
            { type: 'lesson', label: 'Java Collections Framework', refId: 'les-lang-java' },
            { type: 'lesson', label: 'Map Implementations', refId: 'csf-oops-map-implementations' },
          ],
        },
        {
          id: 'lp-s07-d07',
          orderIndex: 7,
          dayNumber: 7,
          title: 'Time & Space Complexity Essentials',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Compute asymptotic time and auxiliary space bounds accurately, including nested shrinking loops, recursion trees, and input-constraint limits.',
          explanation:
            'Complexity analysis is how engineers predict whether a solution survives scale before running a single benchmark. Focus on dominant growth as input size `n` grows—dropping constants and lower-order terms—while watching closely for subtle cases like `O(n log n)` sorting, harmonic sums (`n + n/2 + n/3 + ... = O(n log n)`), geometric halving (`O(log n)`), and two-variable bounds like `O(V + E)` or `O(n * m)`. Equally crucial is translating constraints into allowed complexity: roughly `10^7–10^8` simple operations per second means `n = 10^5` rules out `O(n^2)`.',
          keyConcepts: [
            'Big-O (upper bound), amortized complexity, and auxiliary space vs total/output space',
            'Common growth hierarchy: O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)',
            'Recursion complexity = (total calls) × (work per call); space = max call-stack depth',
            'Constraint budgeting: n <= 20 → O(2^n), n <= 2000 → O(n^2), n <= 10^5 → O(n log n)/O(n)',
          ],
          examples: [
            {
              title: 'Why a Nested Loop Can Still Be O(n) (Sliding Window)',
              body: 'Students see `while` inside `for` and reflexively guess `O(n^2)`.',
              code: `int left = 0, sum = 0, best = 0;
for (int right = 0; right < n; right++) {
    sum += a[right];
    while (sum > k) {
        sum -= a[left++]; // left ONLY increments, max n times total
    }
    best = Math.max(best, right - left + 1);
}`,
              language: 'java',
              explanation:
                'Count total executions, not nesting depth: `right` increments `n` times and `left` increments at most `n` times across the entire run, yielding O(2n) = O(n) time and O(1) extra space.',
            },
          ],
          practiceTask:
            'Determine time and auxiliary space for 6 snippets: binary search, nested harmonic loop `j += i`, Fibonacci naive recursion, memoized Fibonacci, Merge Sort, and a sliding window with an inner `while`.',
          commonMistakes: [
            'Assuming every `while` inside a `for` loop automatically equals O(n^2)',
            'Forgetting recursion call-stack depth (O(h) for trees, O(n) skewed) in space complexity',
            'Combining two independent inputs as `O(n^2)` instead of `O(n * m)`',
          ],
          quickRevision: [
            'What is the time complexity of `for (i=1..n) for (j=i; j<=n; j+=i)`?',
            'If `n = 10^5`, why will an `O(n^2)` solution usually time out?',
          ],
          completionTask:
            'Solve the 6 complexity snippets and pass 5 quick Algorithm MCQs in the Aptitude Bank.',
          refLessonId: 'les-dsa-bigo',
          resources: [
            { type: 'lesson', label: 'Time & Space Complexity Essentials', refId: 'les-dsa-bigo' },
            { type: 'aptitude', label: 'Algorithms MCQ Practice', refId: 'Algorithms (41–60)' },
          ],
        },
        {
          id: 'lp-s07-d08',
          orderIndex: 8,
          dayNumber: 8,
          title: 'Quantitative Aptitude: Percentages & Ratios',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Master fraction-to-percentage conversions, successive percentage changes, and ratio balancing for fast, accurate online-test solving.',
          explanation:
            'Online placement tests routinely enforce 45–60 seconds per aptitude question, rewarding clean mental shortcuts over long arithmetic. Convert common percentages into fractions (`12.5% = 1/8`, `16.67% = 1/6`, `37.5% = 3/8`) so multipliers replace messy decimals. For successive changes of `a%` and `b%`, use multiplier chaining `(1 + a/100)(1 + b/100)` rather than adding percentages linearly. With ratios, introduce a single scale factor `k` or equate the shared entity across two ratios before summing.',
          keyConcepts: [
            'Core fraction table: 1/6, 1/7, 1/8, 1/9, 1/11, 1/12, 3/8, 5/6',
            'Base-shift awareness: a 25% rise requires a 20% drop (`1/4` up → `1/5` down) to return to original',
            'Successive percentage formula: `a + b + ab/100` (with negative signs for decreases)',
            'Ratio linking: aligning the common term via LCM (A:B and B:C → A:B:C)',
          ],
          examples: [
            {
              title: 'Price Increase Followed by Equal Percentage Drop',
              body: 'A product rises 20% and later drops 20%. Compare against starting price 100: `100 × 1.2 × 0.8 = 96`, giving a net **4% decrease** (or directly `20 + (-20) + (20 × -20)/100 = -4%`). Ratio linking: if `A:B = 2:3` and `B:C = 4:5`, scale `B` to LCM(3,4)=12 → `A:B:C = 8:12:15`.',
              explanation:
                'Notice mental multiplication beats treating percentage points symmetrically—a classic trap tested in campus assessments.',
            },
          ],
          practiceTask:
            'Complete 10 timed questions from Percentages and 10 from Ratios and Proportions in the Aptitude Bank, enforcing a 75-second ceiling per question.',
          commonMistakes: [
            'Treating `+20%` followed by `-20%` as zero net change',
            'Dividing percentage difference by the new value instead of the specified original baseline',
            'Adding ratios directly (`2:3 + 4:5`) without normalizing the common variable first',
          ],
          quickRevision: [
            'If salary drops 20%, by what percentage must it rise to return to the original amount?',
            'If `A:B = 3:4` and `B:C = 6:5`, what is `A:B:C` in lowest terms?',
          ],
          completionTask:
            'Score at least 14/20 across Percentages + Ratios in the Aptitude Bank and log any calculation slip.',
          refLessonId: 'les-apt-ratios',
          resources: [
            { type: 'lesson', label: 'Percentages, Ratios & Time-Speed-Distance', refId: 'les-apt-ratios' },
            { type: 'aptitude', label: 'Percentages Topic Bank', refId: 'Percentages' },
            { type: 'aptitude', label: 'Ratios and Proportions Bank', refId: 'Ratios and Proportions' },
          ],
        },
        {
          id: 'lp-s07-d09',
          orderIndex: 9,
          dayNumber: 9,
          title: 'Quantitative Aptitude: Averages, Profit & Loss',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Solve weighted average, replacement, markup-discount, and dishonest-weight profit questions swiftly using deviation and base-100 methods.',
          explanation:
            'Averages and Profit & Loss appear in almost every quantitative screening section because small wording shifts catch careless readers. For averages, think in terms of total sum or deviation from an assumed mean—when one member is replaced, `new_avg - old_avg = (new_val - old_val) / n`. For Profit & Loss, keep the three distinct anchors separate: Cost Price (CP, base for profit/loss %), Marked Price (MP, base for discount %), and Selling Price (SP, where both meet). Linking MP and CP cleanly cuts two-step algebra in half.',
          keyConcepts: [
            'Replacement shortcut: delta in sum equals `n × delta in average`',
            'Weighted average / alligation balancing around a combined mean',
            'CP → (+markup%) → MP → (-discount%) → SP chain; profit% always measured on CP',
            'Simple vs Compound Interest intuition: linear vs geometric growth on prior interest',
          ],
          examples: [
            {
              title: 'Markup + Discount Chain & Replacement Average',
              body: 'Profit/Loss: A seller marks goods 40% above CP and gives a 25% discount. Assume CP = 100 → MP = 140 → SP = `140 × 0.75 = 105` → **5% profit**. Average: Average age of 10 students increases by 0.5 when a 18-year-old is replaced → incoming age = `18 + 10 × 0.5 = 23`.',
              explanation:
                'Assuming CP = 100 eliminates fractions and prevents confusing discount base (MP) with profit base (CP).',
            },
          ],
          practiceTask:
            'Solve 10 questions from Averages and 10 questions from Profit and Loss in the Aptitude Bank under a 25-minute total timer.',
          commonMistakes: [
            'Computing profit percentage over Selling Price instead of Cost Price unless explicitly stated',
            'Averaging two group averages equally when group sizes differ',
            'Applying discount percentage to Cost Price instead of Marked Price',
          ],
          quickRevision: [
            'If a 40% markup is followed by a 25% discount, what is the exact profit percentage?',
            'Formula linking replacement value to change in average across `n` items?',
          ],
          completionTask:
            'Complete the 20-question Averages + Profit & Loss drill and log every formula error.',
          resources: [
            { type: 'aptitude', label: 'Averages Topic Bank', refId: 'Averages' },
            { type: 'aptitude', label: 'Profit and Loss Topic Bank', refId: 'Profit and Loss' },
            { type: 'aptitude', label: 'Simple and Compound Interest', refId: 'Simple and Compound Interest' },
          ],
        },
        {
          id: 'lp-s07-d10',
          orderIndex: 10,
          dayNumber: 10,
          title: 'Stage 1 Checkpoint 1: Language & Complexity Audit',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Consolidate Days 1–9 through active recall, syntax fluency checks, and a short timed quantitative warm-up before entering linear DSA.',
          explanation:
            'Spaced consolidation prevents the classic beginner trap of marching forward while Week 1 fundamentals fade quietly. Today requires zero new topics: test your primary language container table from memory, solve one quick Big-O identification set without notes, re-try the exact aptitude questions you missed on Days 8–9, and audit your study consistency over the first ten days. Adjust tomorrow’s block length if any evening felt unsustainable so your momentum carries cleanly through Day 90.',
          keyConcepts: [
            'Active recall without notes exposes true retention vs mere familiarity',
            'Error-type clustering: syntax slip vs complexity mistake vs arithmetic rush',
            'Cadence tuning before Stage 1 ramps into daily coding problems',
            'Zero-new-content consolidation protects deep comprehension',
          ],
          examples: [
            {
              title: '10-Day Audit Snapshot Template',
              body: 'Language syntax slips logged: ___. Container complexities recalled cleanly: ___/6. Missed aptitude questions re-solved correctly without hints: ___/___. Daily consistency streak: ___/10. Single adjustment for Days 11–20: ___.',
              explanation:
                'Quantifying actual friction points keeps adjustment concrete and guilt-free.',
            },
          ],
          practiceTask:
            'Write out from memory: (1) your 6-container complexity table, (2) Stack vs Heap summary, and (3) fraction equivalents for 12.5%, 16.67%, 33.33%, 37.5%. Re-attempt 5 previously wrong aptitude items.',
          commonMistakes: [
            'Skipping checkpoint days to "get ahead" while silently leaking retention',
            'Reading old notes passively instead of writing answers blank-page first',
            'Ignoring schedule friction until burnout hits around Day 25',
          ],
          quickRevision: [
            'Name one container operation in your main language whose complexity surprised you this week.',
            'What single study-habit tweak will make Days 11–20 smoother?',
          ],
          completionTask:
            'Complete the blank-page recall drill and save your 10-Day Audit Snapshot.',
          resources: [
            { type: 'aptitude', label: 'Number Systems Warm-up', refId: 'Number Systems' },
          ],
        },
      ],
    },
    {
      id: 'mod-s07-m02',
      orderIndex: 2,
      title: 'Stage 1: Foundations — Core Linear DSA, SQL Basics & Logical Reasoning',
      dayRange: 'Days 11–20',
      summary:
        'Build fluency across arrays, hashing, sliding window, strings, stacks, linked lists, introductory SQL queries, NULL/CASE handling, and logical reasoning.',
      estimatedMinutes: 660,
      assessmentNote:
        'Checkpoint 2 (Day 20): pass Pair Sum Indices, Balanced Brackets Validator, Detect Cycle in Linked List, and 4 Easy SQL Sandbox challenges without notes.',
      lessons: [
        {
          id: 'lp-s07-d11',
          orderIndex: 11,
          dayNumber: 11,
          title: 'Arrays, Prefix Sums & In-Place Scans',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Use contiguous indexing, prefix sums, and single-pass running invariants to eliminate redundant nested array loops.',
          explanation:
            'Arrays form the bedrock of technical screens because they reward clean index arithmetic and memory locality. Whenever a problem repeatedly sums contiguous ranges `[L..R]`, a precomputed prefix-sum array converts each O(n) query into O(1) subtraction (`pref[R+1] - pref[L]`). For in-place transformations, slow/fast write pointers separate valid kept items from scanned items in O(1) extra space. Always guard empty arrays, single-element arrays, and off-by-one boundary indexing (`0` to `n - 1`).',
          keyConcepts: [
            '1-indexed prefix sum array `pref[0] = 0` eliminates special `L == 0` branches',
            'Difference arrays for batch range-update problems',
            'In-place read/write pointer invariant (overwrite only finalized prefix)',
            'Running-state scans: tracking `min_so_far`, `max_so_far`, or total balance in one pass',
          ],
          examples: [
            {
              title: 'O(1) Range Sum Queries Using 1-Indexed Prefix Array',
              body: 'Precompute `pref` of length `n + 1` once in O(n).',
              code: `def range_sums(nums: list[int], queries: list[tuple[int, int]]) -> list[int]:
    pref = [0] * (len(nums) + 1)
    for i, x in enumerate(nums):
        pref[i + 1] = pref[i] + x
    return [pref[r + 1] - pref[l] for l, r in queries]`,
              language: 'python',
              explanation:
                'With `nums = [2, 5, -1, 4]`, `pref = [0, 2, 7, 6, 10]`. Sum `[0..2]` is `pref[3] - pref[0] = 6`; zero edge-case `if l == 0` checks required.',
            },
          ],
          practiceTask:
            'Implement prefix-sum range queries and an in-place zero-mover preserving relative order of non-zero elements, testing empty, all-zero, and single-element arrays.',
          commonMistakes: [
            'Allocating `pref` of length `n` and introducing ugly `l == 0` boundary bugs',
            'Mutating an array in-place while still needing original values ahead or behind',
            'Ignoring negative elements when computing running maximums (initializing `best = 0` instead of `nums[0]`)',
          ],
          quickRevision: [
            'Why is a prefix array of length `n + 1` safer than length `n`?',
            'What happens if you initialize `max_val = 0` on an array of all negative numbers?',
          ],
          completionTask:
            'Pass Pair Sum Indices (baseline scan first, then optimize tomorrow) and verify your in-place zero-mover handles 4 edge cases.',
          resources: [
            { type: 'problem', label: 'Pair Sum Indices', refId: 'pair-sum-indices' },
            { type: 'solutions', label: 'Arrays Solutions Reference', refId: 'Arrays' },
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
          ],
        },
        {
          id: 'lp-s07-d12',
          orderIndex: 12,
          dayNumber: 12,
          title: 'Hashing Patterns & Frequency Maps',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Apply complement lookup, frequency counting, and prefix-sum-plus-map patterns to cut quadratic scans down to linear average time.',
          explanation:
            'Hashing turns "have I already seen the exact counterpart I need?" from a linear scan into an O(1) average lookup. Three templates cover most interview hashing questions: (1) Complement map (pair target indices), (2) Frequency map / anagram signature comparison, and (3) Prefix-sum frequency map (`pref[i] - k` seen before counts subarrays summing to `k`, even with negative numbers!). Always seed `prefix_count = {0: 1}` when counting subarrays starting at index 0.',
          keyConcepts: [
            'Complement lookup vs duplicate index collision (check before insert)',
            'Prefix-sum + HashMap handles negative numbers where positive sliding windows fail',
            'Canonical grouping keys (sorted tuple or 26-letter frequency tuple)',
            'Set deduplication for O(n) streak/membership queries',
          ],
          examples: [
            {
              title: 'Counting Subarrays Summing to Exact K (With Negatives)',
              body: 'Each time `running_sum - k` appeared earlier `c` times, `c` valid subarrays end at the current index.',
              code: `def count_subarrays_sum_k(nums: list[int], k: int) -> int:
    counts = {0: 1}
    running = 0
    ans = 0
    for x in nums:
        running += x
        ans += counts.get(running - k, 0)
        counts[running] = counts.get(running, 0) + 1
    return ans`,
              language: 'python',
              explanation:
                'Notice `{0: 1}` captures any prefix `[0..i]` that itself equals `k`. Works seamlessly on negative values and zeros—unlike sliding window.',
            },
          ],
          practiceTask:
            'Solve Pair Sum Indices using a single-pass HashMap and test your `count_subarrays_sum_k` function on `[1, -1, 0], k = 0` (expected 3).',
          commonMistakes: [
            'Forgetting to initialize `counts = {0: 1}` when counting subarrays matching target `k`',
            'Inserting into the complement map before checking, accidentally matching an element with itself',
            'Using mutable lists as dictionary keys instead of immutable tuples/strings',
          ],
          quickRevision: [
            'Why does `[1, -1, 0], k = 0` return 3 subarrays and why must we store frequencies instead of booleans?',
            'When does Prefix Sum + HashMap succeed where Sliding Window fails?',
          ],
          completionTask:
            'Verify Pair Sum Indices accepted in O(n) average time and hand-trace `[1, -1, 0], k = 0`.',
          resources: [
            { type: 'problem', label: 'Pair Sum Indices', refId: 'pair-sum-indices' },
            { type: 'solutions', label: 'Hashing Solutions Reference', refId: 'Hashing' },
            { type: 'lesson', label: 'Hash Table Cheatsheet', refId: 'guide-guide-hash-table-cheatsheet-for-coding-interviews' },
          ],
        },
        {
          id: 'lp-s07-d13',
          orderIndex: 13,
          dayNumber: 13,
          title: 'Two Pointers & Sliding Window Foundations',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Apply opposite-end two pointers and fixed/variable sliding windows cleanly to achieve O(n) time and bounded space.',
          explanation:
            'Two pointers and sliding windows eliminate redundant inner loops whenever pointer movement is monotonic—meaning neither pointer ever needs to reset backward. Opposite-end pointers shine on sorted arrays (pair sum, container water, palindrome checks). Fixed-size windows add the entering element and drop the leaving element at `i - k`. Variable-size windows expand `right` to include elements and shrink `left` while an invariant breaks (or holds, depending on longest vs shortest goal).',
          keyConcepts: [
            'Fixed window: exact length `k`, slide both endpoints together',
            'Variable window (longest valid): expand `right`, shrink `left` while invalid, update answer outside `while`',
            'Variable window (shortest valid): expand `right`, shrink `left` while valid, update answer inside `while`',
            'Monotonicity requirement: check whether negatives break shrink-to-repair logic',
          ],
          examples: [
            {
              title: 'Longest Substring Without Repeating Characters',
              body: 'Maintain a window set or last-seen index map ensuring every character inside `[left..right]` is unique.',
              code: `def length_of_longest_substring(s: str) -> int:
    seen: set[str] = set()
    left = 0
    best = 0
    for right, ch in enumerate(s):
        while ch in seen:
            seen.remove(s[left])
            left += 1
        seen.add(ch)
        best = max(best, right - left + 1)
    return best`,
              language: 'python',
              explanation:
                'Each character enters and leaves `seen` at most once, proving O(n) total operations and O(min(n, alphabet)) auxiliary space.',
            },
          ],
          practiceTask:
            'Solve Longest Substring Without Repeating Characters in Launchpad and verify behavior on `""`, `"bbbbb"`, `"pwwkew"`, and `"dvdf"`.',
          commonMistakes: [
            'Updating `best` inside the shrink loop for a *longest* problem instead of after validity is restored',
            'Computing window length as `right - left` instead of inclusive `right - left + 1`',
            'Deleting the wrong element (`s[right]`) instead of `s[left]` when shrinking',
          ],
          quickRevision: [
            'Compare where `best = ...` sits for "longest valid window" vs "shortest valid window".',
            'What edge case breaks on `"dvdf"` if you clear the entire set instead of shrinking `left` incrementally?',
          ],
          completionTask:
            'Pass Longest Substring Without Repeating Characters and summarize the fixed vs variable window templates in 4 lines.',
          refLessonId: 'les-dsa-window',
          resources: [
            { type: 'lesson', label: 'Two Pointers & Sliding Window', refId: 'les-dsa-window' },
            { type: 'problem', label: 'Longest Substring Without Repeating Characters', refId: 'longest-substring-unique-chars' },
            { type: 'solutions', label: 'Sliding Window Solutions', refId: 'Sliding Window' },
          ],
        },
        {
          id: 'lp-s07-d14',
          orderIndex: 14,
          dayNumber: 14,
          title: 'Strings, Parsing & Edge-Case Handling',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Manipulate strings safely using frequency arrays, immutability-aware builders, and clean parsing invariants.',
          explanation:
            'String questions test careful engineering hygiene more than exotic tricks: character sets (lowercase ASCII vs full Unicode), whitespace normalization, empty strings, case folding, and avoiding quadratic string concatenation. For fixed alphabets like lowercase English letters, a 26-element integer array beats hash-map overhead. For palindromes, two inward pointers run in O(1) extra space while skipping non-alphanumeric noise cleanly when asked.',
          keyConcepts: [
            'Immutability cost: use mutable buffers (`list` + `join`, `StringBuilder`, `std::string`)',
            'Fixed-alphabet counting arrays (`ord(ch) - ord("a")`) for fast anagram/window tracking',
            'Safe parsing: trim edges, guard empty tokens, verify integer overflow during atoi-style loops',
            'Palindrome checks with O(1) extra space using left/right pointers',
          ],
          examples: [
            {
              title: 'Checking Anagrams in O(n) Time & O(1) Space (Lowercase ASCII)',
              body: 'Single balance array increments for `s` and decrements for `t`.',
              code: `def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    counts = [0] * 26
    for a, b in zip(s, t):
        counts[ord(a) - 97] += 1
        counts[ord(b) - 97] -= 1
    return all(c == 0 for c in counts)`,
              language: 'python',
              explanation:
                'Checking length first returns early on obvious mismatches; clarify with an interviewer whether inputs can contain uppercase or Unicode before hardcoding size 26.',
            },
          ],
          practiceTask:
            'Write clean implementations for (1) case-insensitive alphanumeric palindrome check in O(1) space and (2) string compression (`"aabcc"` → `"a2b1c2"`) without quadratic concatenation.',
          commonMistakes: [
            'Hardcoding ASCII size 26 when inputs contain digits, punctuation, or Unicode',
            'Using `split(" ")` without thinking about consecutive spaces creating empty tokens',
            'Reversing strings needlessly when two pointers accomplish the check in O(1) extra space',
          ],
          quickRevision: [
            'How does `s.split()` differ from `s.split(" ")` on `"a  b"` in Python?',
            'When should you choose a HashMap over a length-26 counting array?',
          ],
          completionTask:
            'Verify both string exercises on empty, single-character, whitespace-only, and punctuation-heavy inputs.',
          resources: [
            { type: 'lesson', label: 'String Cheatsheet for Coding Interviews', refId: 'guide-guide-string-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Strings Solutions Reference', refId: 'Strings' },
          ],
        },
        {
          id: 'lp-s07-d15',
          orderIndex: 15,
          dayNumber: 15,
          title: 'Stacks, Queues & Monotonic Thinking',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Use stacks for nested LIFO matching, queues for FIFO ordering, and monotonic stacks to solve next-greater-element problems in O(n).',
          explanation:
            'Whenever recent unresolved items must be closed or matched before older ones—balanced parentheses, undo history, expression evaluation, directory path simplification—a LIFO stack fits naturally. When you need "next greater element" or "nearest smaller bar" to the left or right, a monotonic stack stores indices in sorted value order so every element is pushed once and popped at most once (amortized O(n)). FIFO queues handle scheduling, rate windows, and level-order traversal.',
          keyConcepts: [
            'LIFO stack matching + checking stack is empty at end (catches unclosed `"((("`)',
            'Checking stack non-empty before `top()`/`pop()` (catches leading `")"`)',
            'Monotonic stack: storing indices rather than values unlocks distance/width math',
            'Circular queue / deque basics for O(1) amortized FIFO operations',
          ],
          examples: [
            {
              title: 'Balanced Brackets Validator With Closing-to-Opening Map',
              body: 'Map closing brackets directly to their required opening pair for crisp, branch-free code.',
              code: `def is_balanced(s: str) -> bool:
    pairs = {')': '(', ']': '[', '}': '{'}
    stack: list[str] = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        elif ch in '([{':
            stack.append(ch)
    return not stack`,
              language: 'python',
              explanation:
                'Handles empty strings (`True`), premature closing brackets (`")"`), mismatched nesting (`"([)]"`), and dangling opens (`"(()"`).',
            },
          ],
          practiceTask:
            'Solve Balanced Brackets Validator in Launchpad, then write a monotonic-stack function returning the Next Greater Element to the right for each index (`-1` if none).',
          commonMistakes: [
            'Returning `True` at the end without checking `len(stack) == 0`',
            'Popping from an empty stack on inputs starting with a closing delimiter',
            'Pushing values instead of indices onto a monotonic stack when you need distances between elements',
          ],
          quickRevision: [
            'Why is a monotonic stack O(n) overall despite having a `while` loop inside a `for` loop?',
            'Test `"([)]"`: why does counting opens vs closes fail where a stack succeeds?',
          ],
          completionTask:
            'Pass Balanced Brackets Validator and trace Next Greater Element on `[2, 1, 2, 4, 3]`.',
          resources: [
            { type: 'problem', label: 'Balanced Brackets Validator', refId: 'balanced-brackets-validator' },
            { type: 'lesson', label: 'Stack Cheatsheet', refId: 'guide-guide-stack-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Stacks Solutions Reference', refId: 'Stacks' },
          ],
        },
        {
          id: 'lp-s07-d16',
          orderIndex: 16,
          dayNumber: 16,
          title: 'Linked Lists & Pointer Discipline',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Manipulate singly linked lists safely using sentinel dummy nodes, slow/fast pointers, and three-pointer reversal.',
          explanation:
            'Linked lists trade random access for O(1) known-position relinking—and immediately punish careless pointer ordering. Three reusable tools remove 90% of bugs: (1) a **dummy sentinel head** eliminating special cases when deleting or inserting at index 0, (2) **three-pointer reversal** (`prev`, `curr`, `nxt`), always saving `nxt = curr.next` before redirecting `curr.next`, and (3) **Floyd’s slow/fast pointers** (`+1` vs `+2`) for finding the midpoint or detecting cycles in O(1) space.',
          keyConcepts: [
            'Always read and store `next` before overwriting `curr.next`',
            'Dummy node simplifies head deletion, list merging, and partitioned rebuilding',
            'Floyd’s Tortoise & Hare cycle detection: O(n) time, O(1) auxiliary space',
            'Null-guard condition: `while fast and fast.next:` before accessing `fast.next.next`',
          ],
          examples: [
            {
              title: 'Floyd’s Cycle Detection (O(1) Space)',
              body: 'If a cycle exists, `fast` closes the gap by 1 node per step and must eventually meet `slow`.',
              code: `def has_cycle(head) -> bool:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
              language: 'python',
              explanation:
                'Checking `fast is not None and fast.next is not None` safely handles empty lists, 1-node lists, and even/odd lengths without null dereferences.',
            },
          ],
          practiceTask:
            'Solve Detect Cycle in Linked List in Launchpad, then trace iterative 3-pointer reversal step-by-step on `1 → 2 → 3 → null` and on a 1-node list.',
          commonMistakes: [
            'Comparing node *values* (`slow.val == fast.val`) instead of node *references* (`slow is fast`)',
            'Writing `while fast.next:` without checking `fast` first (crashes on empty or even-length tails)',
            'Losing the rest of the list during reversal by flipping `curr.next` before caching `nxt`',
          ],
          quickRevision: [
            'Why can a cycle detector NOT compare `slow.val == fast.val`?',
            'What invariant stays true at the start of every iteration of iterative list reversal?',
          ],
          completionTask:
            'Pass Detect Cycle in Linked List and save your pointer-reversal box diagram.',
          resources: [
            { type: 'problem', label: 'Detect Cycle in Linked List', refId: 'linked-list-cycle-detection' },
            { type: 'lesson', label: 'Linked List Cheatsheet', refId: 'guide-guide-linked-list-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Linked Lists Solutions Reference', refId: 'Linked Lists' },
          ],
        },
        {
          id: 'lp-s07-d17',
          orderIndex: 17,
          dayNumber: 17,
          title: 'SQL Foundations: SELECT, WHERE & DISTINCT',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Write clean, deterministic SQL queries projecting exact columns, filtering rows, deduplicating values, and sorting ties.',
          explanation:
            'SQL is declarative: you tell the engine *what* result shape you want, not *how* to loop through rows. Start every query by reading the schema and primary keys, narrowing rows with `WHERE`, projecting only requested columns (never `SELECT *` in production or graded outputs), removing duplicate values via `DISTINCT`, and enforcing explicit tie-breakers in `ORDER BY` because relational tables carry zero guaranteed default row order.',
          keyConcepts: [
            'Logical execution order: `FROM → WHERE → SELECT → DISTINCT → ORDER BY → LIMIT`',
            'Exact column projection and aliases (`AS`) matching consumer expectations',
            'Compound predicates with parentheses when mixing `AND` and `OR` (`AND` binds tighter)',
            'Deterministic sorting: always include a secondary tie-breaker column when order matters',
          ],
          examples: [
            {
              title: 'Filtering, Projecting & Sorting Student Rows',
              body: 'Return name and cgpa for students at or above 8.5, highest first.',
              code: `SELECT name, cgpa
FROM students
WHERE cgpa >= 8.5
ORDER BY cgpa DESC, name ASC;`,
              language: 'sql',
              explanation:
                'Filtering with `>=` preserves boundary values (`8.5` itself); sorting `DESC` puts top scorers first while explicit aliases/projections match schema specs cleanly.',
            },
          ],
          practiceTask:
            'Complete High-Performing Students and Unique Active Branches in the SQL Sandbox without viewing hints first.',
          commonMistakes: [
            'Using `SELECT *` when an exercise specifies exact columns',
            'Mixing `AND` and `OR` without parentheses (`WHERE a = 1 OR b = 2 AND c = 3`)',
            'Assuming rows always return in insertion order without `ORDER BY`',
          ],
          quickRevision: [
            'In SQL precedence, which binds tighter: `AND` or `OR`?',
            'Why does `ORDER BY` execute after `SELECT` in logical query order?',
          ],
          completionTask:
            'Pass both High-Performing Students and Unique Active Branches in the SQL Sandbox.',
          resources: [
            { type: 'lesson', label: 'Basic SQL Queries', refId: 'csf-dbms-basic-sql-queries' },
            { type: 'sql', label: 'High-Performing Students', refId: 'sql-high-cgpa' },
            { type: 'sql', label: 'Unique Active Branches', refId: 'sql-distinct-order' },
          ],
        },
        {
          id: 'lp-s07-d18',
          orderIndex: 18,
          dayNumber: 18,
          title: 'SQL Foundations: NULL Handling & CASE Logic',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Handle missing (`NULL`) values safely with `IS NULL` and `COALESCE`, and build ordered branching expressions using `CASE`.',
          explanation:
            'In SQL, `NULL` means "unknown/missing," not zero or empty string—so `phone = NULL` and `phone != NULL` both evaluate to UNKNOWN and match nothing. Always check missingness with `IS NULL` / `IS NOT NULL` and substitute readable fallbacks using `COALESCE(col, fallback)`. When you need conditional categorization inside a query (bucketing scores into readiness tiers or computing conditional flags inside `SUM`), `CASE WHEN ... THEN ... ELSE ... END` evaluates branches strictly top-to-bottom and stops at the first match.',
          keyConcepts: [
            'Three-valued SQL logic: TRUE, FALSE, UNKNOWN (`= NULL` never returns TRUE)',
            '`COALESCE(a, b, c)` returns the first non-NULL expression in order',
            '`CASE WHEN` short-circuits top-to-bottom: put strictest thresholds first',
            'Always include `ELSE` (otherwise unmatched rows silently evaluate to `NULL`)',
          ],
          examples: [
            {
              title: 'Fallback Display + Readiness Tier Bucketing',
              body: 'Substitute missing contact info and classify scores into clean labels.',
              code: `SELECT name, COALESCE(phone, 'Not Provided') AS contact
FROM contacts
ORDER BY id ASC;

SELECT name, score,
       CASE
           WHEN score >= 85 THEN 'Ready'
           WHEN score >= 70 THEN 'Almost'
           ELSE 'Needs Practice'
       END AS tier
FROM mock_scores
ORDER BY score DESC, name ASC;`,
              language: 'sql',
              explanation:
                'Ordering `>= 85` before `>= 70` ensures a score of `92` lands in `Ready` instead of matching the broader `>= 70` branch first.',
            },
          ],
          practiceTask:
            'Solve Missing Phone Numbers Fallback and Classify Placement Readiness Tiers in the SQL Sandbox.',
          commonMistakes: [
            'Writing `WHERE phone = NULL` instead of `WHERE phone IS NULL`',
            'Placing `WHEN score >= 70` above `WHEN score >= 85` inside a `CASE` block',
            'Omitting `ELSE` and leaking unexpected `NULL` values into reports',
          ],
          quickRevision: [
            'What does `SELECT NULL = NULL;` evaluate to in SQL?',
            'Why does branch ordering matter inside `CASE WHEN`?',
          ],
          completionTask:
            'Pass Missing Phone Numbers Fallback and Classify Placement Readiness Tiers in the SQL Sandbox.',
          resources: [
            { type: 'sql', label: 'Missing Phone Numbers Fallback', refId: 'sql-null-coalesce' },
            { type: 'sql', label: 'Classify Placement Readiness Tiers', refId: 'sql-case-grade' },
          ],
        },
        {
          id: 'lp-s07-d19',
          orderIndex: 19,
          dayNumber: 19,
          title: 'Logical Reasoning: Number Series, Analogies & Coding-Decoding',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Recognize alternating, polynomial-difference, alphabetical-shift, and family-tree/direction patterns systematically under time pressure.',
          explanation:
            'Logical reasoning sections test pattern recognition speed and disciplined elimination rather than heavy algebra. On number series, immediately check first differences, second differences, ratios, squares/cubes ± offset, and interleaved odd/even subsequences. On coding-decoding, anchor A=1..Z=26 and verify forward shift, reverse pairing (A↔Z sum 27), or position-swap rules. For blood relations and directions, draw tiny labeled arrow diagrams—never hold three hops of left/right turns or family branches in working memory.',
          keyConcepts: [
            'Series playbook: first diff → second diff → multiplicative ratio → interleaved odd/even → n²±k / n³±k',
            'Letter coding anchor: EJOTY (5, 10, 15, 20, 25) and opposite pairs summing to 27',
            'Diagramming beats mental juggling for directions, seating, and blood relations',
            'Verify the hypothesized rule on *every* given transition, not just the first two',
          ],
          examples: [
            {
              title: 'Two-Layer Difference & Alternating Trap',
              body: 'Series: `4, 9, 19, 34, 54, ?`. First differences: `+5, +10, +15, +20` → next diff `+25` → `54 + 25 = 79`. Coding-decoding: if `CAT → XZG` (3→24, 1→26, 20→7), each pair sums to `27` (reverse alphabet mirror), so `DOG → WLT`.',
              explanation:
                'Always check the simplest hypothesis first; switching to a second-difference row takes 5 seconds and solves the majority of series prompts.',
            },
          ],
          practiceTask:
            'Solve 8 Series questions, 6 Coding-Decoding questions, and 6 Blood Relations questions in the Aptitude Bank under a 25-minute timer.',
          commonMistakes: [
            'Stopping after checking only the first two numbers without confirming the third and fourth fit',
            'Tracking multiple compass turns purely in your head and flipping left vs right when facing south',
            'Spending 3+ minutes on one stubborn puzzle instead of flagging and moving on',
          ],
          quickRevision: [
            'What is the opposite-letter sum rule for A↔Z, B↔Y, C↔X?',
            'Name the first three checks to run on an unfamiliar number series.',
          ],
          completionTask:
            'Complete the 20-question logical reasoning sprint and log any diagramming shortcuts you missed.',
          resources: [
            { type: 'aptitude', label: 'Series Topic Bank', refId: 'Series' },
            { type: 'aptitude', label: 'Coding-Decoding Bank', refId: 'Coding-Decoding' },
            { type: 'aptitude', label: 'Blood Relations Bank', refId: 'Blood Relations' },
          ],
        },
        {
          id: 'lp-s07-d20',
          orderIndex: 20,
          dayNumber: 20,
          title: 'Stage 1 Checkpoint 2: Linear DSA & SQL Drill',
          lessonType: 'PRACTICE',
          estimatedMinutes: 70,
          objective:
            'Verify end-to-end retention across linear DSA patterns and foundational SQL without consulting notes or hints.',
          explanation:
            'Before stepping into Core CS and GitHub/Resume setup, confirm that arrays, hashing, sliding windows, stacks, linked lists, and basic SQL are fluent under light time pressure. Re-solve one problem from a cold blank editor, explain the invariant aloud before typing, and check your SQL query results carefully against NULL and ordering edge cases. Any concept that still forces guesswork gets tagged explicitly inside your error log for a 15-minute revisit next weekend.',
          keyConcepts: [
            'Cold blank-editor re-solve proves implementation recall, not answer recognition',
            'Verifying complexity + edge cases before clicking Submit',
            'Pairing SQL logical order check with manual sample-table tracing',
            'Targeted remediation over blind re-reading',
          ],
          examples: [
            {
              title: 'Checkpoint Self-Grading Matrix',
              body: 'Mark each item: `[Green]` solved cleanly <15m with edge guards; `[Amber]` solved with minor bug caught via dry run; `[Red]` needed hints/syntax lookup. Items: (1) Pair Sum Indices, (2) Balanced Brackets Validator, (3) Detect Cycle in Linked List, (4) SQL High-Performing Students + Readiness Tiers.',
              explanation:
                'Two or more Amber/Red tags mean spend 30 extra minutes drilling that exact topic before Day 25 rather than dragging shaky fundamentals into Stage 2.',
            },
          ],
          practiceTask:
            'Execute the 4-item drill cold in a single 60-minute sitting (zero notes), then tag every problem Green/Amber/Red in your notebook.',
          commonMistakes: [
            'Opening your previous accepted submission right before retrying',
            'Ignoring a minor off-by-one bug just because tests eventually passed on try 4',
            'Moving forward with shaky SQL `IS NULL` / `CASE` syntax',
          ],
          quickRevision: [
            'Which linear DSA pattern felt least natural during today’s cold run?',
            'Can you write SQL logical execution order from `FROM` to `LIMIT` without peeking?',
          ],
          completionTask:
            'Save your Green/Amber/Red checkpoint matrix and schedule one 20-minute review for any Amber/Red item.',
          resources: [
            { type: 'problem', label: 'Balanced Brackets Validator', refId: 'balanced-brackets-validator' },
            { type: 'problem', label: 'Detect Cycle in Linked List', refId: 'linked-list-cycle-detection' },
            { type: 'sql', label: 'Classify Placement Readiness Tiers', refId: 'sql-case-grade' },
          ],
        },
      ],
    },
    {
      id: 'mod-s07-m03',
      orderIndex: 3,
      title: 'Stage 1: Foundations — Core CS Fundamentals, GitHub & Resume First Draft',
      dayRange: 'Days 21–30',
      summary:
        'Ground yourself in OOP, DBMS, OS, and Computer Networks essentials, complete SQL aggregation, build clean Git/GitHub portfolio hygiene, draft Resume v1, and pass the Stage 1 Gate.',
      estimatedMinutes: 660,
      assessmentNote:
        'Stage 1 Gate (Day 30): pass mixed foundations assessment across linear DSA, SQL basics/GROUP BY, Core CS MCQs, and aptitude, with Resume v1 and cleaned GitHub README live.',
      lessons: [
        {
          id: 'lp-s07-d21',
          orderIndex: 21,
          dayNumber: 21,
          title: 'Object-Oriented Pillars & Clean Interfaces',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Connect encapsulation, abstraction, inheritance, polymorphism, and core SOLID habits directly to maintainable application code.',
          explanation:
            'OOP is tested both as crisp theory questions in interviews and implicitly through how cleanly you organize your own projects. Encapsulation protects internal state invariants behind controlled methods; abstraction exposes clean contracts while hiding changing implementation details; inheritance captures true "is-a" reuse (used sparingly); and polymorphism dispatches behavior dynamically through shared interfaces. Favoring composition ("has-a") and Single Responsibility keeps small campus apps from collapsing into untestable thousand-line files.',
          keyConcepts: [
            'Four pillars: Encapsulation, Abstraction, Inheritance, Polymorphism (overloading vs overriding)',
            'Interface (contract, multiple implementation) vs Abstract Class (shared state + partial implementation)',
            'Composition over deep fragile inheritance chains',
            'SOLID basics: SRP, OCP, LSP, ISP, DIP',
          ],
          examples: [
            {
              title: 'Protecting Invariants With Encapsulation',
              body: 'Expose `withdraw(amount)` with validation rather than a public mutable `balance` field.',
              code: `class Wallet {
    private long balanceCents;
    public Wallet(long initialCents) {
        if (initialCents < 0) throw new IllegalArgumentException("negative balance");
        this.balanceCents = initialCents;
    }
    public boolean withdraw(long amountCents) {
        if (amountCents <= 0 || amountCents > balanceCents) return false;
        balanceCents -= amountCents;
        return true;
    }
}`,
              language: 'java',
              explanation:
                'Every state transition passes through one guarded gate—impossible for callers to put `Wallet` into a negative balance accidentally.',
            },
          ],
          practiceTask:
            'Audit one class/module from your own project and list 2 encapsulation or SRP improvements (e.g., separating validation from HTTP routing or database calls).',
          commonMistakes: [
            'Claiming "encapsulation just means making variables private and adding blind getters/setters for everything"',
            'Using inheritance simply to share two helper lines between unrelated concepts',
            'Confusing method overloading (compile-time, parameter list) with overriding (runtime, subclass signature)',
          ],
          quickRevision: [
            'Why do plain getters and setters on every field defeat encapsulation?',
            'Contrast compile-time polymorphism with runtime polymorphism in one sentence each.',
          ],
          completionTask:
            'Complete your 2-item OOP audit note on an existing project file and review OOP solutions reference.',
          refLessonId: 'les-oop-solid',
          resources: [
            { type: 'lesson', label: 'The Four OOP Pillars & SOLID', refId: 'les-oop-solid' },
            { type: 'lesson', label: 'Object-Oriented Programming Guide', refId: 'guide-guide-object-oriented-programming' },
          ],
        },
        {
          id: 'lp-s07-d22',
          orderIndex: 22,
          dayNumber: 22,
          title: 'DBMS Basics: Keys, ER Modeling & Normalization',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Model entities and cardinalities cleanly, distinguish primary/candidate/foreign keys, and remove anomalies through 1NF–3NF normalization.',
          explanation:
            'Poor database design infects every query and backend endpoint above it. Start from keys: a **super key** uniquely identifies a row, a **candidate key** is a minimal super key, the **primary key** is the chosen candidate key (unique + NOT NULL), and a **foreign key** enforces referential integrity across tables. ER modeling clarifies 1:1, 1:N, and M:N relationships (resolving M:N via a join table). Normalization (1NF atomic values → 2NF no partial dependencies → 3NF no transitive dependencies) prevents duplicate-data update, insert, and delete anomalies.',
          keyConcepts: [
            'Key hierarchy: Super Key ⊇ Candidate Key → Primary Key; Foreign Key maintains parent-child integrity',
            'Cardinality mapping: 1:N places FK on the "many" side; M:N uses a junction table',
            '1NF (atomic cells), 2NF (full dependency on composite PK), 3NF (no non-key → non-key dependency)',
            'Update, insertion, and deletion anomalies eliminated by normalization',
          ],
          examples: [
            {
              title: 'Resolving Many-to-Many Enrollment Schema to 3NF',
              body: 'Bad single table: `enroll(student_id, student_name, course_id, course_title, grade)`. Repeating `student_name` across 6 courses causes update anomalies if a name changes, and deleting the sole course drops the student record. Normalized 3NF: `students(student_id PK, name)`, `courses(course_id PK, title)`, `enrollments(student_id FK, course_id FK, grade, PK(student_id, course_id))`.',
              explanation:
                'Every non-key fact now depends on "the key, the whole key, and nothing but the key."',
            },
          ],
          practiceTask:
            'Design a 3NF ER schema (tables, PKs, FKs, cardinalities) for a Campus Placement Portal tracking students, companies, drives, and applications.',
          commonMistakes: [
            'Storing comma-separated skill lists inside a single column (violates 1NF)',
            'Placing a foreign key on the "one" side of a 1:N relationship',
            'Assuming every table requires a composite primary key to be in 2NF (single-column PK tables in 1NF automatically satisfy 2NF)',
          ],
          quickRevision: [
            'Why does a single-column primary key automatically prevent partial dependency violations?',
            'How do you model an M:N relationship in relational SQL?',
          ],
          completionTask:
            'Save your 3NF Campus Placement Portal schema diagram and list one anomaly prevented by splitting `applications` from `drives`.',
          refLessonId: 'les-cs-dbms',
          resources: [
            { type: 'lesson', label: 'Database Keys', refId: 'csf-dbms-database-keys' },
            { type: 'lesson', label: 'Normalization', refId: 'csf-dbms-normalization' },
            { type: 'lesson', label: 'ER Diagrams', refId: 'csf-dbms-er-diagrams' },
          ],
        },
        {
          id: 'lp-s07-d23',
          orderIndex: 23,
          dayNumber: 23,
          title: 'Operating Systems Basics: Processes vs Threads',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Explain process lifecycle states, threads vs processes, CPU scheduling trade-offs, and basic context-switching overhead.',
          explanation:
            'Every program you ship runs under the operating system’s scheduler and memory isolation boundary. A **process** is an executing program instance with its own virtual address space, file descriptors, and Process Control Block (PCB); a **thread** is a lightweight execution unit sharing the parent process’s code, heap, and open files while keeping its own registers and call stack. Processes transition across New, Ready, Running, Waiting (Blocked), and Terminated states as schedulers balance throughput, turnaround time, waiting time, response time, and starvation risks.',
          keyConcepts: [
            '5-state process lifecycle (New → Ready ↔ Running → Waiting → Terminated)',
            'Shared vs private segments: heap/code/data/files shared; stack/registers/PC private per thread',
            'Scheduling basics: FCFS (convoy effect), SJF (optimal avg wait, starvation risk), Round Robin (fair time quantum)',
            'Context switch saves/restores CPU state (PCB/TCB) and invalidates caches/TLB on process switch',
          ],
          examples: [
            {
              title: 'Why Round Robin Quantum Choice Matters',
              body: 'With a tiny time quantum (say 1 ms) and a 0.2 ms context-switch cost, the CPU spends nearly 20% of cycles merely switching tasks—killing throughput. With a massive quantum (say 10 s), Round Robin degenerates into FCFS, destroying interactive response time for short UI tasks.',
              explanation:
                'Every OS scheduler trades fairness and responsiveness against switch overhead and throughput.',
            },
          ],
          practiceTask:
            'Compute average waiting time and turnaround time for 3 processes (arrival 0, bursts 10, 4, 2) under FCFS, SJF, and Round Robin (quantum = 4).',
          commonMistakes: [
            'Forgetting that interactive systems optimize response time, not just average turnaround time',
            'Confusing Waiting (blocked on I/O) with Ready (waiting only for CPU core availability)',
            'Claiming threads avoid ALL crashes—an uncaught segfault in one thread kills the entire shared process',
          ],
          quickRevision: [
            'What happens to a process state transition when it issues a blocking disk read?',
            'Why can Shortest Job First starve a long batch job?',
          ],
          completionTask:
            'Finish the 3-algorithm scheduling worksheet and compare average waiting times across FCFS, SJF, and RR.',
          refLessonId: 'les-cs-os',
          resources: [
            { type: 'lesson', label: 'Process Vs Thread', refId: 'csf-os-coa-process-vs-thread' },
            { type: 'lesson', label: 'CPU Scheduling Algorithms', refId: 'csf-os-coa-cpu-scheduling' },
            { type: 'lesson', label: 'Process States & Transitions', refId: 'csf-os-coa-process-states' },
          ],
        },
        {
          id: 'lp-s07-d24',
          orderIndex: 24,
          dayNumber: 24,
          title: 'Computer Networks Basics: OSI, TCP/IP & DNS',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Map protocols cleanly across OSI and TCP/IP layers and trace DNS lookup plus TCP vs UDP transport trade-offs.',
          explanation:
            'Networking works through clean layered encapsulation so browsers do not care whether packets travel over Wi-Fi, fiber, or Ethernet. Learn the 7 OSI layers alongside the practical 4-layer TCP/IP stack: Application (HTTP, DNS, SMTP), Transport (TCP/UDP, ports), Internet/Network (IP, routing), and Link/Physical (MAC, frames, Ethernet/Wi-Fi). Know DNS translates human hostnames into IP addresses via hierarchical caches, and contrast TCP’s reliable byte stream (3-way handshake, sequence/ACK, retransmission) against UDP’s low-latency connectionless datagrams.',
          keyConcepts: [
            'OSI 7 layers mapped onto TCP/IP 4 layers + encapsulation (Header added per layer down, stripped up)',
            'Key well-known ports: DNS 53, HTTP 80, HTTPS 443, SSH 22, PostgreSQL 5432',
            'TCP (reliability, ordering, congestion control) vs UDP (speed, lower header overhead, no handshake)',
            'IP address (logical host routing across networks) vs MAC address (hop-by-hop link delivery)',
          ],
          examples: [
            {
              title: 'Packet Journey Across Two Routers',
              body: 'Source IP and Destination IP stay fixed from laptop to web server (barring NAT). By contrast, Source MAC and Destination MAC rewrite at *every single router hop* using ARP to reach the next local link interface.',
              explanation:
                'This crisp IP-vs-MAC distinction separates true networking understanding from rote acronym memorization.',
            },
          ],
          practiceTask:
            'Sketch a 2-column table mapping all 7 OSI layers to TCP/IP layers, listing one protocol and one hardware device/address type per layer.',
          commonMistakes: [
            'Thinking DNS only uses UDP (DNS falls back to TCP for large responses and zone transfers)',
            'Confusing ports (identifying processes on a host) with IP addresses (identifying hosts on the internet)',
            'Believing MAC addresses cross the public internet unchanged end-to-end',
          ],
          quickRevision: [
            'Which layer resolves port numbers to specific application processes?',
            'What stays constant vs changes at each router hop: IP address or MAC address?',
          ],
          completionTask:
            'Save your OSI-to-TCP/IP table and solve 5 quick Computer Networks MCQs in the Aptitude Bank.',
          refLessonId: 'les-cs-cn',
          resources: [
            { type: 'lesson', label: 'OSI Model', refId: 'csf-cn-osi-model' },
            { type: 'lesson', label: 'TCP Vs UDP', refId: 'csf-cn-tcp-vs-udp' },
            { type: 'aptitude', label: 'Computer Networks MCQs', refId: 'Computer Networks (71–80)' },
          ],
        },
        {
          id: 'lp-s07-d25',
          orderIndex: 25,
          dayNumber: 25,
          title: 'SQL Grouping: GROUP BY, HAVING & Aggregates',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Collapse row sets cleanly into summary buckets using `GROUP BY`, aggregate functions, and post-group `HAVING` filters.',
          explanation:
            'Reporting queries almost always summarize raw rows into counts, averages, sums, mins, or maxes per category. `GROUP BY` partitions rows sharing identical grouping keys and emits one summary row per bucket. Remember the golden rule: every non-aggregated expression in `SELECT` must appear inside `GROUP BY`, filter raw rows *before* grouping with `WHERE` (reduces work early and stays valid with indexes), and filter aggregated results *after* grouping with `HAVING`.',
          keyConcepts: [
            'Aggregates: `COUNT(*)`, `COUNT(col)`, `SUM`, `AVG`, `MIN`, `MAX` (all ignore NULLs except `COUNT(*)`)',
            '`WHERE` (row-level, pre-group) vs `HAVING` (bucket-level, post-group)',
            'Grouping-key rule: do not select ungrouped arbitrary columns',
            'Compound `ORDER BY`: sort by aggregate metric DESC, then key ASC for deterministic ties',
          ],
          examples: [
            {
              title: 'Finding Branches With At Least Two Students',
              body: 'Aggregate per branch, keep buckets of size >= 2, and tie-break alphabetically.',
              code: `SELECT branch, COUNT(*) AS cnt
FROM students
GROUP BY branch
HAVING COUNT(*) >= 2
ORDER BY cnt DESC, branch ASC;`,
              language: 'sql',
              explanation:
                'Filtering `HAVING COUNT(*) >= 2` must happen after grouping because individual student rows do not know their branch count yet.',
            },
          ],
          practiceTask:
            'Solve Departments With Multiple Students in the SQL Sandbox, then rewrite a mental query showing how adding `WHERE cgpa >= 7.0` changes the bucket counts differently from putting a filter in `HAVING`.',
          commonMistakes: [
            'Putting `COUNT(*) >= 2` inside `WHERE` (throws SQL error)',
            'Putting a plain row filter like `WHERE branch = "CSE"` inside `HAVING` unnecessarily after aggregating everything',
            'Forgetting `AVG()` skips `NULL` rows rather than treating them as `0`',
          ],
          quickRevision: [
            'How does `AVG(bonus)` behave on `[100, NULL, 200]`?',
            'Why is filtering `WHERE year = 2026` better before `GROUP BY` than inside `HAVING`?',
          ],
          completionTask:
            'Pass Departments With Multiple Students in the SQL Sandbox.',
          refLessonId: 'les-sql-joins',
          resources: [
            { type: 'lesson', label: 'GROUP BY, HAVING, ORDER BY', refId: 'csf-dbms-group-by-having-order' },
            { type: 'sql', label: 'Departments With Multiple Students', refId: 'sql-dept-counts' },
          ],
        },
        {
          id: 'lp-s07-d26',
          orderIndex: 26,
          dayNumber: 26,
          title: 'Aptitude: Time, Speed, Distance & Time-Work',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Solve relative-speed, average-speed, train-crossing, and LCM work-rate problems reliably without formula confusion.',
          explanation:
            'Time-Speed-Distance (TSD) and Time-Work are twin rate problems sharing `Output = Rate × Time`. For TSD, keep units uniform immediately (`km/h × 5/18 = m/s`), never average speeds arithmetically over equal distances (use `total distance / total time`, which reduces to harmonic mean `2uv/(u+v)`), and add lengths when trains cross platforms or each other. For Time-Work, pick total work = LCM of individual day counts so every person’s daily efficiency becomes a clean whole integer rather than messy fractions.',
          keyConcepts: [
            'Unit switch: `km/h → m/s` multiply by `5/18`; reverse multiply by `18/5`',
            'Relative speed: opposite directions add (`u+v`); same direction subtract (`|u-v|`)',
            'Average speed over equal distances is harmonic mean `2uv/(u+v)`, never `(u+v)/2`',
            'LCM Work method: assume total units = LCM(days), sum efficiencies cleanly',
          ],
          examples: [
            {
              title: 'LCM Method Beats Fraction Algebra in Time & Work',
              body: 'A finishes a job in 12 days, B in 18 days. Assume total work = LCM(12, 18) = 36 units. A does `3 units/day`, B does `2 units/day`. Together: `5 units/day` → `36 / 5 = 7.2 days`. Average speed check: going 150 km at 50 km/h (3h) and returning at 75 km/h (2h) → `300 / 5 = 60 km/h`.',
              explanation:
                'Integer rates cut careless fraction errors to nearly zero under exam countdown pressure.',
            },
          ],
          practiceTask:
            'Complete 10 questions from Time and Distance and 10 questions from Time and Work in the Aptitude Bank inside 28 minutes.',
          commonMistakes: [
            'Forgetting to convert `km/h` to `m/s` on train-length-in-meters problems',
            'Averaging `50` and `75` to `62.5 km/h` instead of weighting by total time',
            'Forgetting negative efficiency when solving inlet/outlet pipe problems',
          ],
          quickRevision: [
            'Quick check: convert `72 km/h` to `m/s`.',
            'Why does total work = LCM eliminate fraction arithmetic?',
          ],
          completionTask:
            'Finish the 20-question TSD + Time-Work sprint and record any unit-conversion errors.',
          refLessonId: 'les-apt-ratios',
          resources: [
            { type: 'lesson', label: 'Percentages, Ratios & Time-Speed-Distance', refId: 'les-apt-ratios' },
            { type: 'aptitude', label: 'Time and Distance Bank', refId: 'Time and Distance' },
            { type: 'aptitude', label: 'Time and Work Bank', refId: 'Time and Work' },
          ],
        },
        {
          id: 'lp-s07-d27',
          orderIndex: 27,
          dayNumber: 27,
          title: 'Git Workflow, Branching & Clean Commit History',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective:
            'Use feature branches, atomic commits, `.gitignore` hygiene, and safe conflict resolution like a collaborative engineer.',
          explanation:
            'Interviewers routinely peek at commit history on pinned GitHub repositories—seeing `final`, `final2`, `fix stuff`, and committed `node_modules` or `.env` secrets immediately raises red flags. Clean Git hygiene takes minimal effort: keep `main` runnable, branch per feature/fix, inspect `git status` and `git diff` before staging, write imperative single-purpose commit messages ("Add JWT expiry validation"), ignore build outputs and secrets via `.gitignore`, and know how to recover cleanly via `git revert` rather than destructive force-pushes.',
          keyConcepts: [
            'Working tree → Staging area (`git add`) → Local commit → Remote branch',
            'Atomic, imperative commit messages explaining *what/why*, not vague "update"',
            'Secret hygiene: NEVER commit `.env`, API keys, or service-account JSON (rotate immediately if leaked)',
            'Safe undo: `git revert` (shared history) vs `git reset` (local unpushed only)',
          ],
          examples: [
            {
              title: 'Before vs After Commit Log on a Student Repo',
              body: 'Messy: `update`, `asdf`, `pls work`, `final final upload`, `remove .env`. Clean: `Init Express API with health endpoint`, `Add PostgreSQL booking schema migration`, `Validate overlapping slot constraints in booking service`, `Add unit tests for double-booking edge case`, `Document local setup in README`.',
              explanation:
                'A reviewer scrolling a clean 5-commit sequence immediately trusts that you actually engineered the project iteratively.',
            },
          ],
          practiceTask:
            'Open your main project repo locally, inspect `git status` and `.gitignore`, remove any tracked build artifacts (`git rm -r --cached dist` if needed), and create one clean feature branch commit + merge.',
          commonMistakes: [
            'Leaving `.env` keys inside Git history thinking deleting them in a newer commit removes them safely',
            'Uploading entire zip extracts in one massive "Initial commit" instead of building iteratively',
            'Blindly clicking "Accept Current/Incoming" on merge conflicts without reading surrounding logic',
          ],
          quickRevision: [
            'Why is deleting a leaked API key in a *new* commit NOT sufficient to protect it?',
            'When should you prefer `git revert` over `git reset --hard`?',
          ],
          completionTask:
            'Verify `.gitignore` excludes secrets/build dirs on your main repository and push one clean atomic feature branch commit.',
          resources: [
            { type: 'blogs', label: 'Launchpad Blogs', note: 'Review engineering workflow habits for portfolio projects.' },
          ],
        },
        {
          id: 'lp-s07-d28',
          orderIndex: 28,
          dayNumber: 28,
          title: 'GitHub Profile & Project README Standards',
          lessonType: 'PROJECT',
          estimatedMinutes: 65,
          objective:
            'Curate pinned repositories and write clear, scannable READMEs that help reviewers run and evaluate your work in 60 seconds.',
          explanation:
            'Most recruiters and hiring managers spend under a minute checking a candidate’s GitHub. Pin 2–4 real, non-trivial repositories (hide empty tutorials and untouched forks), give each a sharp 1-line description, and write READMEs structured for busy readers: problem solved, key features, tech stack + architecture diagram, local setup commands that actually work on a fresh clone, screenshots or sample API payloads, known limitations, and next improvements. A clean honest README demonstrates stronger communication than ten cluttered unfinished repos.',
          keyConcepts: [
            'Signal-over-volume pinning: 2–4 substantial repos beat 25 empty tutorial copies',
            '60-second README anatomy: Problem → Architecture/Flow → Setup → Demo/API sample → Trade-offs/Tests',
            'Fresh-clone reproducibility: `.env.example`, exact runtime version, seed/test command',
            'No inflated badges or cloned boilerplate claims',
          ],
          examples: [
            {
              title: 'Minimal High-Signal README Skeleton',
              body: 'Title + 2-line pitch → Why I built it (real problem) → Architecture diagram (Client → API → DB) → Key technical highlights (e.g., transactional slot check, input validation, pagination) → Running locally (`cp .env.example .env`, install, migrate, test) → Sample request/response JSON → Current limitations & roadmap.',
              explanation:
                'Calling out one real technical constraint and one known limitation proves authorship faster than ten generic emojis.',
            },
          ],
          practiceTask:
            'Upgrade the README of your #1 pinned repository with a clear problem statement, architecture flow, `.env.example` note, exact run/test commands, and 2 honest limitations.',
          commonMistakes: [
            'Leaving default framework starter READMEs ("Create React App boilerplate") on your primary resume project',
            'Forgetting setup commands or env-var names so reviewers cannot run the repo',
            'Pinning forked repos you barely modified',
          ],
          quickRevision: [
            'Which six sections help a hiring manager judge a repo in under 60 seconds?',
            'Why should `.env.example` live inside Git while `.env` stays ignored?',
          ],
          completionTask:
            'Publish the upgraded README on your top pinned project and verify a fresh reader can understand what it does in 30 seconds.',
          resources: [
            { type: 'placement', label: 'Placement Prep Section', note: 'Pair portfolio presentation with project interview prep.' },
          ],
        },
        {
          id: 'lp-s07-d29',
          orderIndex: 29,
          dayNumber: 29,
          title: 'Resume Draft v1: Structure, ATS Formatting & Clarity',
          lessonType: 'PROJECT',
          estimatedMinutes: 70,
          objective:
            'Produce a clean, single-page, ATS-readable Resume Draft v1 using action–context–impact bullets grounded purely in truth.',
          explanation:
            'An entry-level resume has one job: earn an interview callback by proving engineering signal clearly in 10 seconds of scanning. Use a single-column text-selectable layout (avoid tables, multi-column graphics, skill-percentage bars, and photos that scramble Applicant Tracking Systems), clear section order (Header → Education → Technical Skills grouped by category → Projects → Experience/Activities), and bullet points formatted around Action + Technical Mechanism + Honest Result. Every printed term is an invitation for deep questioning.',
          keyConcepts: [
            'Single-page, single-column, standard fonts, text-selectable PDF export',
            'Zero fake skill bars ("Python: 85%")—group skills honestly by proficiency/category',
            'Bullet formula: Strong action verb + What you built/how + Verifiable outcome/scope',
            'Consistent dates, working links (GitHub/live demo), zero typos',
          ],
          examples: [
            {
              title: 'Before vs After Project Resume Bullet',
              body: 'Weak: "Made a student attendance website using React and Node. Responsible for backend and database." Stronger: "Built a REST API (Node.js, PostgreSQL) for lab attendance check-ins enforcing unique `(student_id, session_id)` constraints and transactional writes, eliminating duplicate entries across 120 seeded pilot records."',
              explanation:
                'Replaces vague duties ("responsible for") with exact engineering choices, database guarantees, and an honest measurable scope.',
            },
          ],
          practiceTask:
            'Draft Resume v1 on one clean single-column page featuring 2–3 projects (3 strong bullets each), grouped technical skills, education, and zero unverified claims. Copy-paste the exported PDF text into Notepad to verify reading order.',
          commonMistakes: [
            'Using flashy two-column infographic templates whose text extracts garbled in ATS parsers',
            'Writing vague objective paragraphs ("Seeking a challenging position in an esteemed organization...")',
            'Stuffing unverified keywords you cannot explain for 2 minutes straight',
          ],
          quickRevision: [
            'Why is pasting PDF text into a plain text editor a fast ATS sanity check?',
            'What three components turn a passive duty bullet into a strong engineering bullet?',
          ],
          completionTask:
            'Export `Resume_v1.pdf`, confirm clean plain-text extraction order, and verify every clickable link resolves.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Keep resume keywords aligned with topics you can defend.' },
          ],
        },
        {
          id: 'lp-s07-d30',
          orderIndex: 30,
          dayNumber: 30,
          title: 'Stage 1 Gate Assessment: Foundations Review',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 75,
          objective:
            'Validate readiness to advance from Foundations into Stage 2 Technical Prep across DSA, SQL, Core CS, Aptitude, and career artifacts.',
          explanation:
            'Marking Day 30 closes Stage 1 with an honest, timed cross-disciplinary gate rather than a checkbox. Test yourself across all four foundational tracks—one linear DSA problem, two SQL queries (filtering/CASE + GROUP BY/HAVING), 15 mixed Core CS + Aptitude MCQs, and a quick self-audit verifying Resume v1 and your GitHub README exist. Compare today’s scores directly against your Day 2 baseline to see concrete compounding progress and pin any leftover weak area onto your Stage 2 warm-up slot.',
          keyConcepts: [
            'Integrated timing across coding, SQL, and MCQ switching',
            'Baseline delta tracking: Day 30 vs Day 2 across all 5 pillars',
            'Readiness artifact verification: Resume v1 PDF + upgraded README + clean `.gitignore`',
            'Targeted Stage 2 carryover list (max 2 weak items so momentum stays high)',
          ],
          examples: [
            {
              title: 'Stage 1 Gate Checklist (75 Minutes)',
              body: '0–25m: Longest Substring Without Repeating Characters (cold solve + dry run). 25–40m: SQL Sandbox — High-Performing Students + Departments With Multiple Students. 40–65m: 15 mixed MCQs (5 Quant, 5 LR, 5 DBMS/OS/CN). 65–75m: Compare vs Day 2 baseline and record top 2 Stage 2 carryover topics.',
              explanation:
                'Replicating mixed switches trains your brain for real multi-section campus online tests early.',
            },
          ],
          practiceTask:
            'Run the 75-minute Stage 1 Gate without notes, score each block cleanly, and update your 5-pillar readiness chart (Day 30 column).',
          commonMistakes: [
            'Treating Stage 1 Gate as an open-book homework exercise',
            'Carrying five vague weak items forward instead of picking the top two actionable gaps',
            'Forgetting to verify that Resume v1 and GitHub updates are actually finished before starting Stage 2',
          ],
          quickRevision: [
            'Which single pillar improved most between Day 2 and Day 30?',
            'Which two specific concepts belong on your Stage 2 warm-up list?',
          ],
          completionTask:
            'Log your Stage 1 Gate score, Day 30 vs Day 2 delta, and mark Stage 1 Foundations complete.',
          resources: [
            { type: 'problem', label: 'Longest Substring Without Repeating Characters', refId: 'longest-substring-unique-chars' },
            { type: 'sql', label: 'Departments With Multiple Students', refId: 'sql-dept-counts' },
            { type: 'aptitude', label: 'Operating Systems Practice', refId: 'Operating Systems (81–90)' },
            { type: 'assessments', label: 'My Assessments', note: 'Record Stage 1 Gate progress.' },
          ],
        },
      ],
    },
    {
      id: 'mod-s07-m04',
      orderIndex: 4,
      title: 'Stage 2: Technical Prep — Searching, Sorting, Recursion & SQL Joins',
      dayRange: 'Days 31–40',
      summary:
        'Advance into binary search on arrays and answer spaces, sorting and intervals, greedy proofs, recursion/backtracking, bit manipulation, SQL joins, probability/P&C, and data interpretation.',
      estimatedMinutes: 665,
      assessmentNote:
        'Sprint Review (Day 40): verify accepted runs on Search Rotated Array, Merge Intervals, Maximum Non-Overlapping Meetings, Generate Power Set, Find Single Unique Element, and all 4 SQL Join exercises.',
      lessons: [
        {
          id: 'lp-s07-d31',
          orderIndex: 31,
          dayNumber: 31,
          title: 'Binary Search on Sorted Arrays & Answer Space',
          lessonType: 'LESSON',
          estimatedMinutes: 70,
          objective:
            'Apply invariant-safe binary search to sorted/rotated arrays and recognize monotonic feasibility predicates for binary search on the answer space.',
          explanation:
            'Binary search cuts search spaces in half every iteration—yielding O(log n) lookup—whenever a monotonic predicate splits candidates into `[False, False, ..., True, True]`. Beyond finding elements in plain sorted arrays, it powers two high-frequency placement variations: searching **rotated sorted arrays** (checking which half remains sorted at each step) and **binary search on the answer** (guessing a minimum capacity, maximum distance, or earliest day and validating feasibility greedily in O(n) for O(n log R) total time). Lock in one consistent interval convention (`[lo, hi]`) to eliminate infinite loops.',
          keyConcepts: [
            'Overflow-safe midpoint: `mid = lo + (hi - lo) // 2`',
            'Lower-bound / upper-bound templates for first/last occurrence with duplicates',
            'Rotated array invariant: at least one side `[lo, mid]` or `[mid, hi]` is sorted',
            'Binary search on answer: monotonic `canAchieve(mid)` predicate over `[minAns, maxAns]`',
          ],
          examples: [
            {
              title: 'Lower-Bound Template (First True in Monotonic Predicate)',
              body: 'Find the smallest index `i` where `nums[i] >= target`, returning `len(nums)` if none exists.',
              code: `def lower_bound(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums)  # half-open [lo, hi)
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] >= target:
            hi = mid       # keep mid as candidate
        else:
            lo = mid + 1   # discard mid safely
    return lo`,
              language: 'python',
              explanation:
                'Half-open `[lo, hi)` cleanly handles empty lists and targets larger than every element while guaranteeing termination because `hi - lo` strictly shrinks every step.',
            },
          ],
          practiceTask:
            'Solve Search in a Rotated Sorted Array in Launchpad, then trace a binary-search-on-answer design for "minimum ship capacity to deliver packages within D days" (bounds, greedy check, complexity).',
          commonMistakes: [
            'Mixing `while lo <= hi` with `hi = mid`, triggering infinite loops when `lo == hi`',
            'Using `(lo + hi) / 2` in C++/Java where large indices overflow 32-bit signed integers',
            'Applying binary search to a non-monotonic predicate without checking convexity or sortedness',
          ],
          quickRevision: [
            'When searching for the *first* index satisfying `ok(mid)`, why do we set `hi = mid` instead of `hi = mid - 1`?',
            'What are the lower and upper bounds for binary searching minimum shipping capacity?',
          ],
          completionTask:
            'Pass Search in a Rotated Sorted Array and document your `canShip(cap)` check function.',
          refLessonId: 'les-dsa-bsearch',
          resources: [
            { type: 'lesson', label: 'Binary Search on Sorted Arrays & Answer Space', refId: 'les-dsa-bsearch' },
            { type: 'problem', label: 'Search in a Rotated Sorted Array', refId: 'search-rotated-array' },
            { type: 'solutions', label: 'Binary Search Solutions', refId: 'Binary Search & Searching' },
          ],
        },
        {
          id: 'lp-s07-d32',
          orderIndex: 32,
          dayNumber: 32,
          title: 'Sorting Algorithms & Interval Sweeps',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Compare classic O(n log n) sorting trade-offs (stability, worst case, memory) and solve overlapping interval merging cleanly.',
          explanation:
            'Sorting unlocks clean linear sweeps across countless array and scheduling questions. Know the engineering trade-offs behind core sorts: Merge Sort guarantees stable O(n log n) worst-case time with O(n) buffer space (great for linked lists and external disk sorting), Quick Sort averages O(n log n) in-place with great cache locality (O(n^2) worst case without good pivots), and Counting/Radix Sort reaches O(n + k) on narrow integer ranges. On interval problems, sorting by start time aligns overlaps adjacently so one pass checks `curr_start <= last_end`.',
          keyConcepts: [
            'Stability (preserving equal-key order): Merge Sort/Timsort stable; basic Heap/Quick Sort unstable',
            'Interval overlap condition after sorting by start: `next[0] <= merged[-1][1]`',
            'Clarifying inclusive touching endpoints (`[1, 4]` and `[4, 5]`) before coding',
            'Sweep-line events (`+1` at start, `-1` at end) for peak simultaneous room/meeting counts',
          ],
          examples: [
            {
              title: 'Merge Overlapping Intervals',
              body: 'Sort intervals by start time, then extend the last merged end whenever the next interval overlaps.',
              code: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    if not intervals:
        return []
    intervals.sort(key=lambda iv: (iv[0], iv[1]))
    merged = [intervals[0][:]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`,
              language: 'python',
              explanation:
                'Using `max(merged[-1][1], end)` handles full containment like `[1, 10]` followed by `[2, 5]` without shrinking the end backward to `5`.',
            },
          ],
          practiceTask:
            'Solve Merge Overlapping Intervals in Launchpad and write a quick comparison table of Merge Sort, Quick Sort, Heap Sort, and Insertion Sort (best/avg/worst/space/stable).',
          commonMistakes: [
            'Assigning `merged[-1][1] = end` directly instead of `max(...)`, corrupting nested intervals',
            'Sorting intervals by end time when merging overlaps instead of start time',
            'Mutating caller-owned inner lists instead of copying `[intervals[0][:]]`',
          ],
          quickRevision: [
            'Why does Insertion Sort beat Merge Sort on tiny or nearly sorted arrays?',
            'What input breaks naive `merged[-1][1] = end` during interval merging?',
          ],
          completionTask:
            'Pass Merge Overlapping Intervals and save your 4-algorithm sorting trade-off table.',
          resources: [
            { type: 'problem', label: 'Merge Overlapping Intervals', refId: 'merge-overlapping-intervals' },
            { type: 'lesson', label: 'Interval Cheatsheet', refId: 'guide-guide-interval-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Sorting Solutions Reference', refId: 'Sorting' },
          ],
        },
        {
          id: 'lp-s07-d33',
          orderIndex: 33,
          dayNumber: 33,
          title: 'Greedy Choice Property & Activity Selection',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Distinguish problems where locally optimal greedy choices stay globally optimal from cases requiring counterexamples and DP.',
          explanation:
            'Greedy algorithms pick the best immediate option without backtracking—yielding ultra-clean O(n log n) or O(n) solutions when provably safe, and silent wrong answers when not. Always test an exchange-argument intuition plus one small counterexample before committing. On interval scheduling (maximum non-overlapping meetings), picking the **earliest finish time** leaves the maximum remaining timeline for future meetings, whereas earliest start time or shortest duration fail trivial counterexamples.',
          keyConcepts: [
            'Greedy ingredients: greedy-choice property + optimal substructure',
            'Exchange argument: swapping any non-greedy pick with earliest-finishing never worsens count',
            'Disproving bad greedy rules quickly with 3-item counterexamples',
            'Classic valid greedy patterns: activity selection, Jump Game reachability, Huffman coding, fractional knapsack',
          ],
          examples: [
            {
              title: 'Maximum Non-Overlapping Meetings (Sort by End Time)',
              body: 'Keep a meeting whenever `start >= last_end` (confirm strict `>` vs `>=` for back-to-back endpoints).',
              code: `def max_meetings(meetings: list[tuple[int, int]]) -> int:
    meetings.sort(key=lambda m: (m[1], m[0]))
    count = 0
    last_end = float('-inf')
    for start, end in meetings:
        if start >= last_end:
            count += 1
            last_end = end
    return count`,
              language: 'python',
              explanation:
                'Counterexample against sorting by *start* time: `[0, 10], [1, 2], [3, 4]` picks 1 meeting instead of 2; sorting by *end* time yields `[1, 2]` then `[3, 4]` = 2.',
            },
          ],
          practiceTask:
            'Solve Maximum Non-Overlapping Meetings in Launchpad and construct one counterexample showing why "pick shortest duration first" fails.',
          commonMistakes: [
            'Sorting by start time or duration instead of earliest finish time',
            'Initializing `last_end = 0` when meeting times could be negative or start at `0`',
            'Applying greedy blindly to 0/1 Knapsack or arbitrary coin denominations',
          ],
          quickRevision: [
            'Give a 3-interval counterexample breaking "shortest meeting first" greedy selection.',
            'Why must you initialize `last_end` below any valid timestamp instead of `0`?',
          ],
          completionTask:
            'Pass Maximum Non-Overlapping Meetings and write out your shortest-duration counterexample.',
          resources: [
            { type: 'problem', label: 'Maximum Non-Overlapping Meetings', refId: 'maximum-non-overlapping-meetings' },
            { type: 'solutions', label: 'Greedy Solutions Reference', refId: 'Greedy' },
          ],
        },
        {
          id: 'lp-s07-d34',
          orderIndex: 34,
          dayNumber: 34,
          title: 'Recursion, Call Stack & Backtracking Trees',
          lessonType: 'LESSON',
          estimatedMinutes: 70,
          objective:
            'Model exponential search problems as choose–explore–unchoose recursion trees with clean base cases, snapshot copies, and pruning.',
          explanation:
            'Recursion decomposes a problem into smaller self-similar subproblems resting on a terminating base case and the OS call stack. Backtracking builds candidate solutions step-by-step on top of recursion: **choose** an option, **explore** the remaining decisions recursively, then **unchoose** (undo state mutation) so sibling branches see the exact clean parent state. Always trace small inputs (`n = 2` or `3`) as a recursion tree, estimate leaf count (`2^n` subsets, `n!` permutations), and copy mutable paths on every base-case capture.',
          keyConcepts: [
            'Base case + strict progress toward termination (prevents `RecursionError` / stack overflow)',
            'Choose → Explore → Unchoose symmetry keeps shared state consistent across branches',
            'Snapshot copy (`path.copy()` / `new ArrayList<>(path)`) before storing into results',
            'Early pruning skips dead subtrees (e.g., remaining sum < 0 or sorted duplicate skipping)',
          ],
          examples: [
            {
              title: 'Generate Power Set (Include / Exclude Tree)',
              body: 'For each index, explore excluding then including `nums[i]`, copying `path` at leaf `i == n`.',
              code: `def power_set(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def dfs(i: int) -> None:
        if i == len(nums):
            res.append(path[:])  # snapshot copy!
            return
        dfs(i + 1)               # exclude nums[i]
        path.append(nums[i])     # choose
        dfs(i + 1)               # explore
        path.pop()               # unchoose

    dfs(0)
    return res`,
              language: 'python',
              explanation:
                'Produces all `2^n` subsets in O(n · 2^n) time (due to copying each subset of avg length n/2) and O(n) auxiliary stack space (excluding output).',
            },
          ],
          practiceTask:
            'Solve Generate Power Set in Launchpad, draw the complete recursion tree for `[1, 2, 3]`, and verify call-stack depth equals 3 (not 8).',
          commonMistakes: [
            'Forgetting `path.pop()` after the recursive call, leaking elements into sibling branches',
            'Appending `path` directly without copying (`res.append(path)` produces all empty lists at the end)',
            'Omitting index advancement (`dfs(i)` instead of `dfs(i + 1)`), blowing the call stack',
          ],
          quickRevision: [
            'Why is Generate Power Set time complexity O(n · 2^n) instead of O(2^n)?',
            'What happens to `res` if you omit `[:]` in `res.append(path[:])`?',
          ],
          completionTask:
            'Pass Generate Power Set and save your `[1, 2, 3]` recursion tree diagram.',
          resources: [
            { type: 'problem', label: 'Generate Power Set', refId: 'generate-power-set' },
            { type: 'lesson', label: 'Recursion Cheatsheet', refId: 'guide-guide-recursion-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Recursion & Backtracking Solutions', refId: 'Recursion & Backtracking' },
          ],
        },
        {
          id: 'lp-s07-d35',
          orderIndex: 35,
          dayNumber: 35,
          title: 'Bit Manipulation Essentials',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Apply AND, OR, XOR, shifts, and classic bit-mask tricks to solve constant-space parity, uniqueness, and subset-flag tasks cleanly.',
          explanation:
            'Bitwise operators manipulate integers directly at the hardware binary level in O(1) time and O(1) space. Four properties handle nearly every placement bit question: (1) XOR cancellation (`x ^ x = 0`, `x ^ 0 = x`, commutative and associative) isolates a lone unique element in O(n)/O(1); (2) `x & (x - 1)` clears the lowest set bit (instant power-of-two test and Brian Kernighan popcount); (3) shifts (`1 << k`) test, set, or toggle bit `k`; and (4) bitmasks compactly encode subsets when `n <= 20`.',
          keyConcepts: [
            'XOR identities: self-inverse (`a ^ a = 0`), identity (`a ^ 0 = a`), order-independent',
            'Power-of-two guard: `n > 0 and (n & (n - 1)) == 0` (must exclude `0` and negatives)',
            'Bit test/set/clear: `(x >> k) & 1`, `x | (1 << k)`, `x & ~(1 << k)`',
            'Operator precedence trap: wrap bitwise checks in parentheses around `==`',
          ],
          examples: [
            {
              title: 'Finding the Single Unique Element in O(1) Space',
              body: 'Every paired value cancels itself under XOR, leaving only the solitary value.',
              code: `def single_unique(nums: list[int]) -> int:
    acc = 0
    for x in nums:
        acc ^= x
    return acc`,
              language: 'python',
              explanation:
                'On `[4, 1, 2, 1, 2]`, pairs `(1^1)` and `(2^2)` collapse to `0`, leaving `4 ^ 0 = 4` with zero hash-map memory.',
            },
          ],
          practiceTask:
            'Solve Find Single Unique Element in Launchpad, then write functions for (1) `is_power_of_two(n)` and (2) `count_set_bits(n)` using `n &= n - 1`.',
          commonMistakes: [
            'Calling `0` a power of two by omitting `n > 0` before `(n & (n - 1)) == 0`',
            'Writing `x & 1 == 0` in C++/Java where `==` binds tighter than `&`',
            'Using `1 << 31` in signed 32-bit C++ causing undefined shift behavior',
          ],
          quickRevision: [
            'Why does `n = 0` pass `(n & (n - 1)) == 0` if you forget the `n > 0` check?',
            'How does `n &= n - 1` count set bits faster than checking all 32 bit positions?',
          ],
          completionTask:
            'Pass Find Single Unique Element and test both bit utilities on `0, 1, 2, 7, 16, -4`.',
          resources: [
            { type: 'problem', label: 'Find Single Unique Element', refId: 'find-single-unique-element' },
            { type: 'lesson', label: 'Binary Cheatsheet', refId: 'guide-guide-binary-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Bit Manipulation Solutions', refId: 'Bit Manipulation' },
          ],
        },
        {
          id: 'lp-s07-d36',
          orderIndex: 36,
          dayNumber: 36,
          title: 'SQL Joins: INNER, LEFT & Anti-Join Patterns',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Combine normalized relational tables accurately using INNER JOIN, LEFT JOIN, and NULL-safe anti-joins while verifying row cardinality.',
          explanation:
            'Real databases normalize facts across multiple tables, so nearly every interview query joins entities on primary/foreign keys. `INNER JOIN` keeps only matched pairs; `LEFT JOIN` preserves every row from the left table and fills unmatched right columns with `NULL`; an **anti-join** (`LEFT JOIN ... WHERE r.id IS NULL`) isolates unmatched left rows safely even when NULL values lurk inside the child table. Before running any join, predict the output cardinality (1:1, 1:N, or M:N) so unexpected row multiplication cannot skew sums or counts.',
          keyConcepts: [
            'INNER JOIN (intersection) vs LEFT JOIN (preserve all left) vs FULL OUTER / CROSS JOIN awareness',
            'Anti-join pattern (`WHERE right.key IS NULL`) beats `NOT IN` when NULLs exist',
            'Put optional right-table conditions inside `ON` (not `WHERE`) on LEFT JOINs',
            'Explicit table aliases (`s`, `o`) prevent ambiguous-column errors',
          ],
          examples: [
            {
              title: 'Placed Students vs Unplaced Students Side by Side',
              body: 'Two core join patterns over `students` and `offers`.',
              code: `-- Only placed students with their companies
SELECT s.name, o.company
FROM students s
INNER JOIN offers o ON s.id = o.student_id
ORDER BY s.name ASC;

-- Students with zero offers (anti-join)
SELECT s.name
FROM students s
LEFT JOIN offers o ON s.id = o.student_id
WHERE o.id IS NULL
ORDER BY s.name ASC;`,
              language: 'sql',
              explanation:
                'Always check the exact column semantics: if one student receives 2 offers, `INNER JOIN` emits 2 rows for that student—confirm whether `DISTINCT` is wanted.',
            },
          ],
          practiceTask:
            'Complete Placed Students & Companies and Students Without Offers (LEFT JOIN) in the SQL Sandbox.',
          commonMistakes: [
            'Forgetting the `ON` join condition, creating a Cartesian product (`CROSS JOIN`)',
            'Using `INNER JOIN` when the prompt asks to "include students with 0 offers"',
            'Filtering right-table attributes in `WHERE` and accidentally turning a `LEFT JOIN` into `INNER JOIN`',
          ],
          quickRevision: [
            'What happens to row count if a student has 3 offers and you run `students INNER JOIN offers`?',
            'Why is `LEFT JOIN ... WHERE o.id IS NULL` safer than `NOT IN`?',
          ],
          completionTask:
            'Pass both Placed Students & Companies and Students Without Offers in the SQL Sandbox.',
          refLessonId: 'les-sql-joins',
          resources: [
            { type: 'lesson', label: 'SQL JOINs Guide', refId: 'csf-dbms-sql-joins' },
            { type: 'sql', label: 'Placed Students & Companies', refId: 'sql-join-placements' },
            { type: 'sql', label: 'Students Without Offers (LEFT JOIN)', refId: 'sql-left-join-unplaced' },
          ],
        },
        {
          id: 'lp-s07-d37',
          orderIndex: 37,
          dayNumber: 37,
          title: 'SQL Self-Joins & Multi-Table Aggregation',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Query hierarchical relationships inside one table via self-joins and combine multi-table joins cleanly with rounded branch aggregates.',
          explanation:
            'Self-joins treat two aliases of the exact same table as distinct roles—such as employee/manager, student/mentor, or consecutive event pairs—unlocking hierarchy queries without extra tables. Meanwhile, multi-table aggregation chains `JOIN → GROUP BY → ROUND(AVG(...), 2)` to build real executive summaries. Watch carefully for fan-out errors: if joining a second 1:N child table multiplies parent rows before `SUM` or `COUNT`, pre-aggregate each child table in its own CTE before joining.',
          keyConcepts: [
            'Self-join role aliasing (`members s` joined with `members m ON s.mentor_id = m.id`)',
            'Choosing `INNER` vs `LEFT` on self-join depending on whether top-level roots (`mentor_id IS NULL`) stay',
            'Multi-table aggregation formatting: `ROUND(AVG(col), 2)` + tie-breaking `ORDER BY`',
            'Guard against join fan-out inflating `SUM`/`COUNT` totals across multiple 1:N joins',
          ],
          examples: [
            {
              title: 'Student–Mentor Pairing & Branch Offer Averages',
              body: 'Alias roles explicitly and round averages cleanly to two decimals.',
              code: `SELECT s.name AS student_name, m.name AS mentor_name
FROM members s
INNER JOIN members m ON s.mentor_id = m.id
ORDER BY s.name ASC;

SELECT s.branch,
       COUNT(*) AS offer_count,
       ROUND(AVG(o.package_lpa), 2) AS avg_package
FROM students s
INNER JOIN offers o ON s.id = o.student_id
GROUP BY s.branch
ORDER BY avg_package DESC, s.branch ASC;`,
              language: 'sql',
              explanation:
                'Note the root mentor (`mentor_id IS NULL`) drops out in `INNER JOIN` as requested; switching to `LEFT JOIN` would preserve them with `mentor_name = NULL`.',
            },
          ],
          practiceTask:
            'Solve Student-Mentor Pairs (Self Join) and Average Offer Package By Branch in the SQL Sandbox.',
          commonMistakes: [
            'Reversing `s.mentor_id = m.id` into `s.id = m.mentor_id` and printing mentor → student upside down',
            'Forgetting column aliases (`student_name`, `mentor_name`) when both columns originate from `name`',
            'Joining two independent 1:N tables together before summing, multiplying every row count',
          ],
          quickRevision: [
            'How do you keep a top-level member whose `mentor_id` is `NULL` in a self-join output?',
            'If table `A` joins 3 rows in `B` and 2 rows in `C`, how many rows emit before aggregation?',
          ],
          completionTask:
            'Pass both Student-Mentor Pairs and Average Offer Package By Branch in the SQL Sandbox.',
          resources: [
            { type: 'sql', label: 'Student-Mentor Pairs (Self Join)', refId: 'sql-self-join-mentor' },
            { type: 'sql', label: 'Average Offer Package By Branch', refId: 'sql-multi-table-offers' },
          ],
        },
        {
          id: 'lp-s07-d38',
          orderIndex: 38,
          dayNumber: 38,
          title: 'Quantitative Aptitude: Probability, Permutations & Combinations',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Distinguish ordered arrangements from unordered selections and compute exact probabilities using complements and sample-space counting.',
          explanation:
            'Counting errors usually stem from mixing up whether order matters: **Permutations** `nPr` count ordered arrangements (passwords, podium ranks, seating), while **Combinations** `nCr` count unordered committees or subsets (`nPr / r!`). For "at least one" probability questions, immediately flip to the complement `1 - P(none)` to avoid messy inclusion-exclusion sums. When items must stay together, tie them into one super-block first, then multiply by internal arrangements.',
          keyConcepts: [
            'Fundamental counting: multiply independent sequential stages (`AND`), add disjoint cases (`OR`)',
            'Order matters → `nPr`; order irrelevant → `nCr = n! / (r!(n-r)!)`',
            'Complement rule: `P(at least 1) = 1 - P(zero)`',
            'Gap method (keeping items separated) vs String/Block method (keeping items together)',
          ],
          examples: [
            {
              title: 'At-Least-One Probability & Block Arrangement',
              body: 'Probability of at least one Head in 3 fair coin tosses: `1 - P(TTT) = 1 - 1/8 = 7/8`. Arranging `MATH` with vowels/specific letters together: tie `(A, M)` as 1 block with `T, H` → `3! = 6` block orders × `2! = 2` internal orders = `12`.',
              explanation:
                'Complements and block bundling solve complex wording in 15 seconds with far fewer counting slips.',
            },
          ],
          practiceTask:
            'Solve 10 questions from Permutations and Combinations and 10 from Probability in the Aptitude Bank inside 30 minutes.',
          commonMistakes: [
            'Double-counting identical letters when arranging words with repeats (forgetting to divide by `k!`)',
            'Computing `P(A or B) = P(A) + P(B)` without subtracting `P(A and B)` for overlapping events',
            'Using permutations when picking an unordered team or pair of balls',
          ],
          quickRevision: [
            'How many distinct arrangements exist for the word `LEVEL`?',
            'When is `1 - P(complement)` drastically faster than direct counting?',
          ],
          completionTask:
            'Complete the 20-question P&C + Probability drill and note every order/complement mistake.',
          resources: [
            { type: 'aptitude', label: 'Permutations and Combinations', refId: 'Permutations and Combinations' },
            { type: 'aptitude', label: 'Probability Topic Bank', refId: 'Probability' },
          ],
        },
        {
          id: 'lp-s07-d39',
          orderIndex: 39,
          dayNumber: 39,
          title: 'Data Interpretation: Tables, Bar & Pie Charts',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Extract chart trends accurately and compute ratios, growth percentages, and weighted shares rapidly through smart approximation.',
          explanation:
            'Data Interpretation (DI) sets pack 4–5 questions onto one table or chart, rewarding upfront scan time and smart rounding instead of six-digit long division. Read axes, legends, units (thousands vs millions vs percentages!), and footnotes before touching question 1. Inspect answer-choice spread first: when options sit 10% apart, rounding `4,912 / 19,840` to `4.9 / 20 = 24.5%` beats exact arithmetic by a full minute. Always verify whether pie slices show percentages of *total* or *separate* yearly bases—you cannot compare raw slice percentages across two different totals!',
          keyConcepts: [
            '30-second chart scan: title, axis units, category labels, total denominators',
            'Option-gap rounding: approximate aggressively when choices are wide, precisely when tight',
            'Percentage-point difference vs relative percentage change (`(new - old)/old × 100`)',
            'Two-pie trap: identical % slices represent unequal absolute counts when totals differ',
          ],
          examples: [
            {
              title: 'Percentage Points vs Percentage Growth',
              body: 'If a company’s market share moves from `20%` in 2024 to `25%` in 2025, that is a **+5 percentage point** rise, OR a **+25% relative growth** (`5 / 20 = 0.25`). Reading the exact wording decides the mark.',
              explanation:
                'This wording distinction is the single most common DI error in campus assessments.',
            },
          ],
          practiceTask:
            'Complete 2 DI sets (5 questions each) mixing Table-Based, Bar Graph, and Pie Chart prompts in the Aptitude Bank inside 20 minutes.',
          commonMistakes: [
            'Comparing raw percentages from two pie charts whose total populations are completely different',
            'Ignoring axis scale labels ("in lakhs", "in thousands", or truncated y-axis baselines)',
            'Computing exact 5-digit division when rounding gives the unambiguous winner in 4 seconds',
          ],
          quickRevision: [
            'Distinguish "+5 percentage points" from "+5% relative increase" starting from 20%.',
            'What must you check first before comparing a slice of Pie Chart A with Pie Chart B?',
          ],
          completionTask:
            'Finish the timed DI sets and record your average time per question (target < 2 minutes).',
          resources: [
            { type: 'aptitude', label: 'Table-Based Questions', refId: 'Table-Based Questions (1–20)' },
            { type: 'aptitude', label: 'Bar Graph-Based Questions', refId: 'Bar Graph-Based Questions (21–40)' },
            { type: 'aptitude', label: 'Pie Chart-Based Questions', refId: 'Pie Chart-Based Questions (41–60)' },
          ],
        },
        {
          id: 'lp-s07-d40',
          orderIndex: 40,
          dayNumber: 40,
          title: 'Stage 2 Sprint Review: Searching, Sorting & Joins',
          lessonType: 'REVISION',
          estimatedMinutes: 65,
          objective:
            'Reinforce Days 31–39 through active recall, cold re-implementation, and a quick timed SQL + P&C refresher.',
          explanation:
            'Halfway through Stage 2 is the ideal checkpoint to prevent interference between closely related techniques—binary search boundaries vs interval sorting vs backtracking unchoose steps vs SQL join placement. Pick two problems you solved slightly slower this sprint, re-write them from scratch focusing on naming and edge invariants, and review your error log from Days 31–39. Keeping your slate clean before tackling Trees, Heaps, Graphs, and Dynamic Programming makes Module 5 noticeably smoother.',
          keyConcepts: [
            'Interleaving practice: distinguish Binary Search vs Greedy vs Backtracking cues side by side',
            'Zero-hint re-solve of your slowest Module 4 problem',
            'SQL join check: INNER vs LEFT vs anti-join vs self-join decision tree',
            'Updating error log status (Resolved vs Needs Re-drill)',
          ],
          examples: [
            {
              title: 'Module 4 Decision Cheat Card',
              body: 'Sorted/monotonic predicate → Binary Search. Overlapping ranges → Sort by start & merge. Max non-overlapping → Sort by end & greedy. All subsets/configs → Backtracking choose/explore/unchoose. Single unpaired duplicate → XOR. Unmatched DB rows → LEFT JOIN + IS NULL.',
              explanation:
                'Compressing a 10-day sprint onto six one-line triggers builds rapid exam-time recall.',
            },
          ],
          practiceTask:
            'Re-solve Search in a Rotated Sorted Array OR Generate Power Set cold in <20 minutes, and write out the 6-line Module 4 decision cheat card without peeking.',
          commonMistakes: [
            'Starting Trees/Graphs while still shaky on recursion base cases and `path.pop()`',
            'Only skimming old solutions instead of writing code fresh',
            'Skipping error-log pruning and letting stale mistakes pile up',
          ],
          quickRevision: [
            'Why do interval merging and maximum non-overlapping meetings sort by DIFFERENT endpoints?',
            'Which SQL join pattern safely replaces `NOT IN (subquery)` when NULLs may appear?',
          ],
          completionTask:
            'Complete your cold re-solve and save your Module 4 6-line decision card.',
          resources: [
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
            { type: 'aptitude', label: 'Data Structures MCQs', refId: 'Data Structures (21–40)' },
          ],
        },
      ],
    },
    {
      id: 'mod-s07-m05',
      orderIndex: 5,
      title: 'Stage 2: Technical Prep — Trees, Heaps, Graphs & Dynamic Programming',
      dayRange: 'Days 41–50',
      summary:
        'Master non-linear data structures and core algorithmic paradigms: DFS/BFS on trees, heaps, tries, graphs, Union-Find (DSU), dynamic programming, subqueries/CTEs, and a mixed medium practice marathon.',
      estimatedMinutes: 690,
      assessmentNote:
        'Practice Marathon (Day 50): pass Level Order Traversal, Kth Largest Element, Prefix Tree, Connected Land Regions, Minimum Coins, Max Subarray Sum, and 3 SQL subquery/CTE challenges.',
      lessons: [
        {
          id: 'lp-s07-d41',
          orderIndex: 41,
          dayNumber: 41,
          title: 'Binary Trees: DFS Traversals & Subtree Thinking',
          lessonType: 'LESSON',
          estimatedMinutes: 70,
          objective:
            'Think recursively in subtree contracts for preorder, inorder, postorder DFS, height, diameter, and lowest common ancestor.',
          explanation:
            'Almost every binary-tree interview problem collapses into one simple discipline: define exactly what `solve(node)` returns for a subtree assuming its left and right calls already returned the right answers. Preorder (`root → L → R`) handles top-down state passing and serialization; Inorder (`L → root → R`) produces sorted order on a Binary Search Tree; Postorder (`L → R → root`) gathers bottom-up results like height, diameter, or deletion. Always start with `if not node: return base_val` and remember recursion uses O(h) stack space—O(n) on a skewed tree!',
          keyConcepts: [
            'Three DFS orders: Preorder, Inorder (sorted for BST), Postorder (bottom-up aggregation)',
            'Subtree contract: separate what a helper *returns* to parent from global best tracking',
            'Height vs depth convention (nodes vs edges) stated clearly up front',
            'BST validation requires `(low, high)` ancestor bounds—not just local child checks',
          ],
          examples: [
            {
              title: 'Binary Tree Diameter in Single O(n) Postorder Pass',
              body: 'Each node computes left/right heights, updates global diameter `lh + rh`, and returns `1 + max(lh, rh)`.',
              code: `def tree_diameter(root) -> int:
    best = 0
    def height(node) -> int:
        nonlocal best
        if not node:
            return 0
        lh = height(node.left)
        rh = height(node.right)
        best = max(best, lh + rh)
        return 1 + max(lh, rh)
    height(root)
    return best`,
              language: 'python',
              explanation:
                'Recomputing `height()` inside a separate traversal would turn O(n) into O(n^2); combining both in one postorder pass stays linear.',
            },
          ],
          practiceTask:
            'Write recursive implementations for tree max depth, BST validation with `(min, max)` bounds, and single-pass diameter; dry-run on an empty tree, 1-node tree, and skewed 4-node chain.',
          commonMistakes: [
            'Validating a BST by only checking `node.left.val < node.val < node.right.val` (misses deep ancestor violations)',
            'Calling height recursively inside every node check (O(n^2) instead of O(n))',
            'Forgetting worst-case stack space is O(n) for unbalanced/skewed trees, not always O(log n)',
          ],
          quickRevision: [
            'Which DFS traversal yields sorted values on a valid Binary Search Tree?',
            'Why does BST validation need `(low, high)` bounds propagated downward?',
          ],
          completionTask:
            'Verify all three tree utilities on skewed, empty, and balanced test trees.',
          refLessonId: 'les-dsa-bfs-dfs',
          resources: [
            { type: 'lesson', label: 'BFS vs DFS Traversal Patterns', refId: 'les-dsa-bfs-dfs' },
            { type: 'lesson', label: 'Tree Cheatsheet', refId: 'guide-guide-tree-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Trees & BST Solutions', refId: 'Trees & BST' },
          ],
        },
        {
          id: 'lp-s07-d42',
          orderIndex: 42,
          dayNumber: 42,
          title: 'Binary Tree Level Order & BFS Queues',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Use a FIFO deque and level-size snapshots to traverse trees layer by layer cleanly in O(n) time.',
          explanation:
            'Whenever a tree problem asks for levels, right-side view, zigzag rows, or shortest depth to a leaf, Breadth-First Search (BFS) with a true O(1) FIFO queue (`deque` / `ArrayDeque` / `std::queue`) outperforms DFS. The key trick is snapshotting `level_size = len(queue)` at the start of each outer loop iteration—that inner `for _ in range(level_size)` pops strictly the current generation while appending the next generation behind it cleanly.',
          keyConcepts: [
            'Always guard `if not root: return []` before enqueuing root',
            'Level-size snapshot (`for _ in range(len(q))`) cleanly partitions levels without sentinel nulls',
            'Use `collections.deque.popleft()` (O(1)), never `list.pop(0)` (O(n))',
            'Peak BFS queue width reaches O(n/2) = O(n) on a complete binary tree’s bottom level',
          ],
          examples: [
            {
              title: 'Binary Tree Level Order Traversal',
              body: 'Emit one list of node values per tree depth.',
              code: `from collections import deque

def level_order(root) -> list[list[int]]:
    if not root:
        return []
    res: list[list[int]] = []
    q = deque([root])
    while q:
        level: list[int] = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        res.append(level)
    return res`,
              language: 'python',
              explanation:
                'Every node is enqueued and dequeued once: O(n) time and O(w) ≤ O(n) space.',
            },
          ],
          practiceTask:
            'Solve Binary Tree Level Order Traversal in Launchpad, then trace how adding `if i == size - 1:` gives the Right-Side View in one line.',
          commonMistakes: [
            'Enqueuing `None` children and crashing on `node.val`',
            'Writing `while i < len(q):` without snapshotting `size = len(q)` first, mixing levels together',
            'Using `list.pop(0)` in Python and degrading runtime to O(n^2)',
          ],
          quickRevision: [
            'What is the worst-case auxiliary space of BFS on a balanced complete tree vs a skewed chain?',
            'How do you adapt level-order BFS to compute minimum depth to a leaf efficiently?',
          ],
          completionTask:
            'Pass Binary Tree Level Order Traversal and note the 2-line change for Right-Side View and Zigzag Order.',
          resources: [
            { type: 'problem', label: 'Binary Tree Level Order Traversal', refId: 'binary-tree-level-order' },
            { type: 'lesson', label: 'Queue Cheatsheet', refId: 'guide-guide-queue-cheatsheet-for-coding-interviews' },
          ],
        },
        {
          id: 'lp-s07-d43',
          orderIndex: 43,
          dayNumber: 43,
          title: 'Heaps & Priority Queues for Top-K Problems',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Select min-heaps vs max-heaps properly to solve Kth-largest, streaming top-K, K-way merge, and scheduling problems in O(n log k).',
          explanation:
            'Full sorting takes O(n log n) even when you only care about the top `k` items. A **binary heap** stored inside a flat array maintains parent ≤ children (min-heap) or parent ≥ children (max-heap) with O(1) peek and O(log k) push/pop. Counter-intuitively, to find the **Kth largest** element you keep a **min-heap of size `k`**: whenever size exceeds `k`, evict the smallest survivor, so the heap root holds the exact Kth largest seen so far in O(n log k) time and O(k) memory.',
          keyConcepts: [
            'Counter-intuitive rule: Kth *largest* → min-heap of size `k`; Kth *smallest* → max-heap of size `k`',
            'Heapify array bottom-up runs in O(n), while n individual pushes take O(n log n)',
            'Language note: Python `heapq` is min-heap only (negate numbers or wrap keys for max-heap)',
            'Streaming advantage: handles unbounded streams with fixed O(k) memory',
          ],
          examples: [
            {
              title: 'Kth Largest Element With Bounded Min-Heap',
              body: 'Keep only the `k` largest values encountered so far.',
              code: `import heapq

def kth_largest(nums: list[int], k: int) -> int:
    min_heap: list[int] = []
    for x in nums:
        if len(min_heap) < k:
            heapq.heappush(min_heap, x)
        elif x > min_heap[0]:
            heapq.heapreplace(min_heap, x)
    return min_heap[0]`,
              language: 'python',
              explanation:
                '`heapreplace` pops the smallest and pushes `x` in one combined O(log k) sift instead of two separate heap ops.',
            },
          ],
          practiceTask:
            'Solve Kth Largest Element in Launchpad, then trace how a min-heap of `(value, list_idx, elem_idx)` merges `k` sorted arrays in O(N log k).',
          commonMistakes: [
            'Using a max-heap of size `n` when asked for streaming Kth largest (wastes O(n) space)',
            'Expecting a heap’s underlying array to be completely sorted beyond index `0`',
            'Forgetting tie-breaker elements inside tuple entries when objects are incomparable in Python `heapq`',
          ],
          quickRevision: [
            'Which heap type of size `k` finds the Kth *smallest* element in a stream?',
            'What is the time complexity of building a heap bottom-up (`heapq.heapify`)?',
          ],
          completionTask:
            'Pass Kth Largest Element and write the tuple structure for merging K sorted lists.',
          resources: [
            { type: 'problem', label: 'Kth Largest Element', refId: 'kth-largest-element' },
            { type: 'lesson', label: 'Heap Cheatsheet', refId: 'guide-guide-heap-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Heaps Solutions Reference', refId: 'Heaps' },
          ],
        },
        {
          id: 'lp-s07-d44',
          orderIndex: 44,
          dayNumber: 44,
          title: 'Tries & Prefix-Based Lookup',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Build a Prefix Tree supporting O(L) insert, exact search, and prefix queries for autocomplete and dictionary filtering.',
          explanation:
            'Hash sets test exact word membership in O(L) average time, but fail at prefix queries ("does any word start with `pre`?") without scanning every stored word. A **Trie (Prefix Tree)** shares common prefixes along edges from the root, marking complete words with an `is_end` boolean flag. Insert, exact search, and `startsWith` each run strictly in O(L) time—independent of how many thousands of words sit in the dictionary—trading extra pointer/node memory for predictable prefix speed.',
          keyConcepts: [
            'Edge shares common prefixes: each node stores `children` map/array + `is_end` flag',
            '`search(word)` checks `node.is_end` is True; `startsWith(prefix)` only checks path exists',
            'Fixed array `[None]*26` (fast, lowercase ASCII) vs dict (flexible Unicode, sparser memory)',
            'Classic use cases: autocomplete, spell-check prefixes, word-grid DFS pruning',
          ],
          examples: [
            {
              title: 'Clean Trie Implementation Using Dict Children',
              body: 'Supports arbitrary character sets with minimal boilerplate.',
              code: `class TrieNode:
    def __init__(self) -> None:
        self.children: dict[str, TrieNode] = {}
        self.is_end: bool = False

class Trie:
    def __init__(self) -> None:
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        cur = self.root
        for ch in word:
            cur = cur.children.setdefault(ch, TrieNode())
        cur.is_end = True

    def _walk(self, text: str) -> TrieNode | None:
        cur = self.root
        for ch in text:
            if ch not in cur.children:
                return None
            cur = cur.children[ch]
        return cur

    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> bool:
        return self._walk(prefix) is not None`,
              language: 'python',
              explanation:
                'Extracting `_walk()` eliminates duplicated traversal logic between `search` and `starts_with`.',
            },
          ],
          practiceTask:
            'Solve Implement Prefix Tree (Trie) in Launchpad and verify inserting `"app"` vs `"apple"` keeps `search("app") == True` and `search("ap") == False`.',
          commonMistakes: [
            'Forgetting `is_end`, causing `search("ap")` to falsely return `True` after inserting `"apple"`',
            'Sharing one mutable default `children={}` across all nodes via class-level attributes',
            'Choosing a Trie over a Hash Set when zero prefix queries are needed (unnecessary memory overhead)',
          ],
          quickRevision: [
            'What exact condition separates `search(s)` from `starts_with(s)`?',
            'When does a Hash Set beat a Trie for storing strings?',
          ],
          completionTask:
            'Pass Implement Prefix Tree (Trie) and test prefix vs full-word overlaps.',
          resources: [
            { type: 'problem', label: 'Implement Prefix Tree (Trie)', refId: 'implement-prefix-tree' },
            { type: 'lesson', label: 'Trie Cheatsheet', refId: 'guide-guide-trie-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Tries Solutions Reference', refId: 'Tries' },
          ],
        },
        {
          id: 'lp-s07-d45',
          orderIndex: 45,
          dayNumber: 45,
          title: 'Graph Representations & Connected Components',
          lessonType: 'LESSON',
          estimatedMinutes: 70,
          objective:
            'Model graphs via adjacency lists or implicit grids and traverse all connected components safely without revisiting cycles.',
          explanation:
            'Graphs generalize trees by allowing cycles and disconnected islands—so a `visited` guard becomes mandatory to avoid infinite loops. Sparse graphs belong in **adjacency lists** (`O(V + E)` space), while 2D maps act as **implicit grids** where each cell connects to 4 (or 8) neighbors. Counting connected land regions runs an outer scan over every cell; each unvisited land cell increments `count` and triggers DFS or BFS to flood-mark its entire component in O(R · C) total time.',
          keyConcepts: [
            'Adjacency list (`O(V+E)`) vs adjacency matrix (`O(V^2)`) vs implicit 2D grid directions',
            'Mark nodes `visited` **at enqueue time** in BFS to avoid duplicate queue blow-ups',
            'Directed vs undirected edge symmetry and disconnected-graph outer loop',
            'Grid bounds guard: `0 <= nr < rows and 0 <= nc < cols`',
          ],
          examples: [
            {
              title: 'Counting Connected Land Regions With Iterative BFS',
              body: 'Iterative BFS avoids Python recursion depth limits on large winding grids.',
              code: `from collections import deque

def count_regions(grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
        return 0
    rows, cols = len(grid), len(grid[0])
    seen = [[False] * cols for _ in range(rows)]
    dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
    regions = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1' and not seen[r][c]:
                regions += 1
                seen[r][c] = True
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in dirs:
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == '1' and not seen[nr][nc]:
                            seen[nr][nc] = True
                            q.append((nr, nc))
    return regions`,
              language: 'python',
              explanation:
                'Notice marking `seen[nr][nc] = True` *before* appending to `q` prevents the same cell from entering the queue multiple times from neighboring cells.',
            },
          ],
          practiceTask:
            'Solve Count Connected Land Regions in Launchpad and clarify whether mutating the input grid vs keeping a separate `seen` matrix is preferable in an interview.',
          commonMistakes: [
            'Marking `visited` on pop instead of push in BFS, causing exponential duplicate enqueues on dense grids',
            'Using recursive DFS on a `1000 × 1000` snake grid in Python/Java and overflowing the call stack',
            'Forgetting diagonal vs 4-directional clarification with the interviewer',
          ],
          quickRevision: [
            'Why must BFS mark a node visited when *enqueuing* rather than when *dequeuing*?',
            'When would you pick an adjacency matrix over an adjacency list?',
          ],
          completionTask:
            'Pass Count Connected Land Regions and summarize DFS vs BFS trade-offs for unweighted graphs.',
          resources: [
            { type: 'problem', label: 'Count Connected Land Regions', refId: 'count-connected-regions' },
            { type: 'lesson', label: 'Graph Cheatsheet', refId: 'guide-guide-graph-cheatsheet-for-coding-interviews' },
            { type: 'solutions', label: 'Graphs Solutions Reference', refId: 'Graphs' },
          ],
        },
        {
          id: 'lp-s07-d46',
          orderIndex: 46,
          dayNumber: 46,
          title: 'Disjoint Set Union (Union-Find)',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Maintain dynamic connected components and detect undirected cycles in near-constant amortized time using path compression and union by rank/size.',
          explanation:
            'When edges arrive dynamically and you repeatedly ask "are `u` and `v` already connected?" or build Kruskal’s Minimum Spanning Tree, re-running BFS/DFS per query is too slow. **Disjoint Set Union (DSU)** represents each component as a rooted parent tree. Combining **path compression** (flattening visited nodes straight to the root during `find`) with **union by size/rank** (attaching the smaller tree beneath the larger root) keeps every operation near O(α(n))—effectively O(1) amortized.',
          keyConcepts: [
            'Two optimizations: path compression in `find()` + union by rank/size in `union()`',
            'Undirected cycle detection: edge `(u, v)` creates a cycle iff `find(u) == find(v)` before union',
            'Tracking `components` count (starts at `n`, decrements on each successful merge)',
            'Limitation: DSU handles undirected unions well, not edge deletions or directed cycles',
          ],
          examples: [
            {
              title: 'Clean DSU Template With Component Counter',
              body: 'Returns `False` when uniting two already-connected vertices (cycle found!).',
              code: `class DSU:
    def __init__(self, n: int) -> None:
        self.parent = list(range(n))
        self.size = [1] * n
        self.components = n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]  # path halving
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.components -= 1
        return True`,
              language: 'python',
              explanation:
                'Iterative path halving avoids recursion overhead while matching full path compression’s amortized near-constant runtime.',
            },
          ],
          practiceTask:
            'Trace DSU unions on 6 nodes with edges `(0,1), (1,2), (3,4), (2,4), (0,3)` recording parent array, sizes, and component count after every edge—identify the exact cycle-forming edge.',
          commonMistakes: [
            'Forgetting to decrement `components` only when `ra != rb`',
            'Checking `parent[a] == parent[b]` instead of `find(a) == find(b)` (stale direct parents)',
            'Using DSU to detect cycles in a *directed* graph (use 3-color DFS or Kahn’s topological sort instead)',
          ],
          quickRevision: [
            'Why does `union` check `ra == rb` instead of `a == b`?',
            'Which graph cycle type CANNOT be solved with plain DSU?',
          ],
          completionTask:
            'Complete the 6-node DSU manual trace and review the Disjoint Set lesson notes.',
          refLessonId: 'les-dsa-dsu',
          resources: [
            { type: 'lesson', label: 'Disjoint Set Union (Union-Find)', refId: 'les-dsa-dsu' },
            { type: 'lesson', label: 'Kruskal’s Algorithm', refId: 'guide-algo-kruskal-s-algorithm' },
          ],
        },
        {
          id: 'lp-s07-d47',
          orderIndex: 47,
          dayNumber: 47,
          title: 'Dynamic Programming: Memoization to Tabulation',
          lessonType: 'LESSON',
          estimatedMinutes: 75,
          objective:
            'Translate brute-force recursion with overlapping subproblems into top-down memoization and bottom-up iterative DP tables.',
          explanation:
            'Dynamic Programming is simply disciplined caching of repeated subproblems when a problem has **optimal substructure** and **overlapping subproblems**. Follow a repeatable 4-step workflow instead of guessing tables blindly: (1) write the clear state meaning in plain English (`dp[a]` = minimum coins to sum to `a`), (2) define base cases (`dp[0] = 0`), (3) write the recurrence transition (`1 + min dp[a - c]`), and (4) pick bottom-up iteration order so every dependency finishes before it is read (plus compress space if only the prior row/two states matter).',
          keyConcepts: [
            '4-step DP recipe: State meaning → Base cases → Transition → Computation order',
            'Top-down memoization (easy to derive) vs bottom-up tabulation (no recursion stack overflow)',
            'Sentinel initialization (`amount + 1` or `INF`) for unreachable minimization states',
            'Time = `(number of states) × (transition choices per state)`',
          ],
          examples: [
            {
              title: 'Minimum Coins for Target Sum (Bottom-Up 1D DP)',
              body: 'Compute minimum coins from `0` up to `amount`.',
              code: `def min_coins(coins: list[int], amount: int) -> int:
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1
    return -1 if dp[amount] == INF else dp[amount]`,
              language: 'python',
              explanation:
                'Time complexity is O(amount × len(coins)) and auxiliary space is O(amount). Return `-1` whenever `dp[amount]` remains unreachable.',
            },
          ],
          practiceTask:
            'Solve Minimum Coins for Target Sum in Launchpad first bottom-up, then sketch the equivalent top-down memoized function and verify `amount = 0` returns `0`.',
          commonMistakes: [
            'Initializing a minimization DP table with `0` instead of a safe sentinel `INF`',
            'Returning `INF` instead of `-1` when the target sum cannot be formed',
            'Mixing up combinations (outer coin loop) vs permutations (outer amount loop) when *counting* ways',
          ],
          quickRevision: [
            'Why does the loop order differ between *counting combinations* vs *counting permutations* of coin sums?',
            'When does bottom-up tabulation beat top-down memoization in practice?',
          ],
          completionTask:
            'Pass Minimum Coins for Target Sum and write your 4-step DP state card.',
          refLessonId: 'les-dsa-dp',
          resources: [
            { type: 'lesson', label: 'Dynamic Programming: Memoization to Tabulation', refId: 'les-dsa-dp' },
            { type: 'problem', label: 'Minimum Coins for Target Sum', refId: 'minimum-coins-for-sum' },
            { type: 'solutions', label: 'Dynamic Programming Solutions', refId: 'Dynamic Programming' },
          ],
        },
        {
          id: 'lp-s07-d48',
          orderIndex: 48,
          dayNumber: 48,
          title: 'Subarray & Classic 1D DP Transitions',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Recognize space-optimized 1D DP recurrences including Kadane’s maximum subarray sum, House Robber, and climbing-step variants.',
          explanation:
            'Many 1D DP problems compress cleanly down to O(1) extra space once you notice `dp[i]` reads only `dp[i - 1]` (and sometimes `dp[i - 2]`). Kadane’s algorithm defines `curr = max subarray sum ENDING strictly at index i`: either extend the previous subarray (`curr + x`) or restart fresh at `x` (`max(x, curr + x)`). Initializing both `curr` and `best` to `nums[0]` ensures arrays containing solely negative numbers return the largest negative value instead of a bogus `0`.',
          keyConcepts: [
            'Defining `dp[i]` as "best ending *at* `i`" locks contiguous subarray constraints cleanly',
            'Kadane transition: `curr = max(x, curr + x)`; `best = max(best, curr)`',
            'All-negative safety: initialize with `nums[0]`, never `0`',
            'Rolling-variable compression turns O(n) DP arrays into O(1) space',
          ],
          examples: [
            {
              title: 'Kadane’s Maximum Subarray Sum (O(n) / O(1))',
              body: 'Works cleanly on mixed and all-negative integer arrays.',
              code: `def max_subarray_sum(nums: list[int]) -> int:
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
              language: 'python',
              explanation:
                'Trace `[-5, -2, -8]`: start `curr=-5, best=-5` → at `-2`, `max(-2, -7) = -2`, `best=-2` → at `-8`, `max(-8, -10) = -8`, `best=-2`. Returns `-2` correctly.',
            },
          ],
          practiceTask:
            'Solve Maximum Subarray Sum in Launchpad, then trace how House Robber (`rob_prev`, `skip_prev`) follows the exact same rolling-variable compression.',
          commonMistakes: [
            'Resetting `curr = 0` after updates when the array is all negative (returns `0` wrongly)',
            'Forgetting to clarify if an empty subarray is allowed (usually non-empty required)',
            'Tracking `best` only at the last index `curr` instead of running `max` across all endings',
          ],
          quickRevision: [
            'Explain in one sentence what `curr` represents inside Kadane’s algorithm.',
            'What does Kadane’s return on `[-3, -1, -4]` if initialized to `nums[0]`?',
          ],
          completionTask:
            'Pass Maximum Subarray Sum and write down the rolling-variable House Robber transition.',
          resources: [
            { type: 'problem', label: 'Maximum Subarray Sum', refId: 'maximum-subarray-sum' },
            { type: 'lesson', label: 'Dynamic Programming Cheatsheet', refId: 'guide-guide-dynamic-programming-cheatsheet-for-coding-interviews' },
          ],
        },
        {
          id: 'lp-s07-d49',
          orderIndex: 49,
          dayNumber: 49,
          title: 'SQL Subqueries, Correlated Filters & CTEs',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Compare scalar, correlated, and CTE-based decompositions to answer above-average and per-group benchmark queries cleanly.',
          explanation:
            'Real SQL interviews quickly move beyond single joins into multi-stage comparisons like "students scoring above the overall average" or "above *their own branch’s* average." A **scalar uncorrelated subquery** evaluates once (`WHERE score > (SELECT AVG(score) FROM scores)`). A **correlated subquery** references the outer row (`WHERE s2.branch = s1.branch`), conceptually re-evaluating per outer group. A **CTE (`WITH`)** names intermediate result sets at the top so complex filters stay readable, maintainable, and easy to verify step by step.',
          keyConcepts: [
            'Uncorrelated scalar subquery (computed once) vs correlated subquery (depends on outer alias)',
            'CTE (`WITH name AS (...)`) improves readability and step-wise debugging over deeply nested SQL',
            'Watch `>` vs `>=` strictness carefully in "strictly greater" vs "at least" prompts',
            'Always confirm tie-breaker sorting (`ORDER BY branch ASC, score DESC`)',
          ],
          examples: [
            {
              title: 'Correlated Subquery vs CTE Benchmark',
              body: 'Compare students against their own branch mean, and list high-scoring branches via CTE.',
              code: `-- Correlated subquery: own branch average
SELECT s1.branch, s1.name, s1.score
FROM scores s1
WHERE s1.score > (
    SELECT AVG(s2.score) FROM scores s2 WHERE s2.branch = s1.branch
)
ORDER BY s1.branch ASC, s1.score DESC;

-- Named CTE: branches averaging >= 80
WITH branch_avg AS (
    SELECT branch, AVG(score) AS avg_score
    FROM results
    GROUP BY branch
)
SELECT branch FROM branch_avg
WHERE avg_score >= 80
ORDER BY branch ASC;`,
              language: 'sql',
              explanation:
                'Both queries clarify intent instantly; for huge tables, rewriting correlated filters as a grouped CTE + join often improves execution plans too.',
            },
          ],
          practiceTask:
            'Solve Above Average Scorers, Above Branch Average (Correlated Subquery), and Branch Average With CTE in the SQL Sandbox.',
          commonMistakes: [
            'Forgetting to alias `s1` and `s2` distinctly in correlated subqueries (causes self-comparison bug)',
            'Returning extra helper columns (`avg_score`) when the prompt asks only for `branch`',
            'Using `>=` instead of `>` when asked for "strictly greater than average"',
          ],
          quickRevision: [
            'What breaks inside a correlated subquery if you omit table aliases `s1` and `s2`?',
            'Why are CTEs easier to review in a live SQL interview than 3-level nested subqueries?',
          ],
          completionTask:
            'Pass all three subquery/CTE exercises in the SQL Sandbox.',
          refLessonId: 'les-sql-window',
          resources: [
            { type: 'lesson', label: 'Subqueries Guide', refId: 'csf-dbms-subqueries' },
            { type: 'sql', label: 'Above Average Scorers', refId: 'sql-above-avg' },
            { type: 'sql', label: 'Above Branch Average', refId: 'sql-correlated-top-branch' },
            { type: 'sql', label: 'Branch Average With CTE', refId: 'sql-cte-top-branch' },
          ],
        },
        {
          id: 'lp-s07-d50',
          orderIndex: 50,
          dayNumber: 50,
          title: 'Stage 2 Practice Marathon: Mixed Medium Sets',
          lessonType: 'PRACTICE',
          estimatedMinutes: 80,
          objective:
            'Build multi-pattern switching stamina across trees, heaps, graphs, DP, and SQL without knowing which pattern comes next.',
          explanation:
            'Knowing it is "Tree Day" gives away half the interview puzzle. Today simulates unlabeled selection: solve three mixed medium challenges back-to-back, taking 3 full minutes before coding each to name the data structure cue, constraints, complexity target, and edge cases. Treat any wrong submission as diagnostic gold—pause, hand-trace the failing case, and log the root cause before moving on.',
          keyConcepts: [
            'Unlabeled cue detection: read constraints before picking Heap vs BFS vs DP vs Trie',
            'Time discipline: ~20 minutes per medium problem including dry run',
            'No hint peeking for the first 15 minutes of productive struggle',
            'Root-cause logging: concept gap vs edge-case oversight vs syntax bug',
          ],
          examples: [
            {
              title: 'Today’s 3-Problem Mixed Marathon Slate',
              body: 'Mix 1: Binary Tree Level Order Traversal (queue snapshot). Mix 2: Kth Largest Element (bounded min-heap). Mix 3: Minimum Coins for Target Sum (1D DP sentinel). Bonus speed check: SQL Branch Average With CTE.',
              explanation:
                'Switching between pointer/tree, heap, DP state, and declarative SQL mirrors the cognitive agility needed in multi-round interviews.',
            },
          ],
          practiceTask:
            'Run the 3-problem marathon plus 1 SQL query inside 75 uninterrupted minutes, grading every solution on edge-case hygiene and complexity.',
          commonMistakes: [
            'Opening solution notes after 3 minutes of feeling stuck',
            'Skipping edge-case tests (`empty`, `single element`, `unreachable`, `ties`) after passing the sample',
            'Burning all energy debugging silently without jotting down state traces on paper',
          ],
          quickRevision: [
            'Which pattern took longest to recognize today and what cue will speed it up next time?',
            'Did you pass every case on Submission #1, or what defect forced a retry?',
          ],
          completionTask:
            'Complete all 4 marathon items and log your submission counts and root-cause takeaways.',
          resources: [
            { type: 'problem', label: 'Binary Tree Level Order Traversal', refId: 'binary-tree-level-order' },
            { type: 'problem', label: 'Kth Largest Element', refId: 'kth-largest-element' },
            { type: 'problem', label: 'Minimum Coins for Target Sum', refId: 'minimum-coins-for-sum' },
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
          ],
        },
      ],
    },
    {
      id: 'mod-s07-m06',
      orderIndex: 6,
      title: 'Stage 2: Technical Prep — Deep Core CS, Advanced SQL & Portfolio Hardening',
      dayRange: 'Days 51–60',
      summary:
        'Finish advanced SQL window functions, deepen DBMS/OS/CN internals, learn entry-level scalable backend architecture, harden your portfolio project and Resume v2, drill verbal ability, and pass the Stage 2 Gate.',
      estimatedMinutes: 675,
      assessmentNote:
        'Stage 2 Gate (Day 60): complete the technical readiness check spanning advanced SQL windows, Core CS internals, verbal reasoning, and verified Resume v2 + tested portfolio repository.',
      lessons: [
        {
          id: 'lp-s07-d51',
          orderIndex: 51,
          dayNumber: 51,
          title: 'Advanced SQL: CTE Chains & Window Ranking',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Chain multi-step CTEs and apply `DENSE_RANK()` / `RANK()` over partitions to solve top-N-per-group analytics accurately.',
          explanation:
            'Window functions let you compute rankings and comparisons *alongside* original row detail without collapsing groups like `GROUP BY` does. Combining CTE pipelines with `OVER (PARTITION BY ... ORDER BY ...)` handles nearly all hard interview SQL prompts: top scorer per branch, second-highest salary per department, or branches outperforming the mean-of-branch-totals. Always compute the rank inside a CTE first, then filter `WHERE rnk = 1` outside, because SQL evaluates `WHERE` before window functions.',
          keyConcepts: [
            'Window syntax anatomy: `FUNC() OVER (PARTITION BY group ORDER BY sort)`',
            '`DENSE_RANK()` (1, 1, 2) vs `RANK()` (1, 1, 3) vs `ROW_NUMBER()` (1, 2, 3)',
            'Chained CTEs (`WITH a AS (...), b AS (...)`) referencing earlier steps cleanly',
            'Filtering windowed columns requires an outer SELECT / CTE wrapper',
          ],
          examples: [
            {
              title: 'Top Scorer Per Branch With `DENSE_RANK()`',
              body: 'Preserves ties if two students share the highest mark in the same branch.',
              code: `WITH ranked AS (
    SELECT branch, name, score,
           DENSE_RANK() OVER (PARTITION BY branch ORDER BY score DESC) AS rnk
    FROM marks
)
SELECT branch, name, score
FROM ranked
WHERE rnk = 1
ORDER BY branch ASC;`,
              language: 'sql',
              explanation:
                'Notice `PARTITION BY branch` resets ranking to 1 for each department independently.',
            },
          ],
          practiceTask:
            'Solve Top Branch Share Of Total Offers and Top Scorer Per Branch (Window Function) in the SQL Sandbox.',
          commonMistakes: [
            'Forgetting `PARTITION BY`, ranking all branches in one global pool',
            'Writing `WHERE DENSE_RANK() OVER (...) = 1` directly inside the inner query',
            'Choosing `ROW_NUMBER()` when tied top scorers should both appear',
          ],
          quickRevision: [
            'If scores are `[98, 98, 90]`, what is the rank of `90` under `RANK()` vs `DENSE_RANK()`?',
            'Why do multi-step CTEs eliminate repeated subquery duplication?',
          ],
          completionTask:
            'Pass both Top Branch Share Of Total Offers and Top Scorer Per Branch in the SQL Sandbox.',
          refLessonId: 'les-sql-window',
          resources: [
            { type: 'lesson', label: 'CTEs & Window Functions', refId: 'les-sql-window' },
            { type: 'sql', label: 'Top Branch Share Of Total Offers', refId: 'sql-cte-chain' },
            { type: 'sql', label: 'Top Scorer Per Branch', refId: 'sql-window-rank' },
          ],
        },
        {
          id: 'lp-s07-d52',
          orderIndex: 52,
          dayNumber: 52,
          title: 'Advanced SQL: LAG Growth & ROW_NUMBER Top-N',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Compute period-over-period growth deltas with `LAG`/`LEAD` and deduplicate or fetch exact latest-K records per entity via `ROW_NUMBER`.',
          explanation:
            'Two operational patterns dominate analytics and backend reporting rounds: comparing consecutive time snapshots (`LAG` previous row / `LEAD` next row) and grabbing the exact `k` latest events per user (`ROW_NUMBER` ordered by timestamp descending). With `LAG(col, 1, fallback)`, choosing a smart default (e.g., `solved_count` itself so Day 1 delta = `0`, or `NULL` when growth rate is undefined) keeps downstream math clean without divide-by-zero crashes.',
          keyConcepts: [
            '`LAG(expr, offset, default)` retrieves prior row values without self-joins',
            '`ROW_NUMBER()` guarantees strictly at most `k` rows per partition (unlike `RANK` on timestamp ties)',
            'Safe percentage growth: guard denominator with `NULLIF(prev, 0)`',
            'Window frames vs `GROUP BY` mental distinction',
          ],
          examples: [
            {
              title: 'Latest 2 Submissions Per Student + Daily Delta',
              body: 'Fetch exact recent-K records safely with `ROW_NUMBER()`.',
              code: `WITH ranked AS (
    SELECT student_id, problem_title, submitted_at,
           ROW_NUMBER() OVER (
               PARTITION BY student_id ORDER BY submitted_at DESC
           ) AS rn
    FROM submissions
)
SELECT student_id, problem_title, submitted_at
FROM ranked
WHERE rn <= 2
ORDER BY student_id ASC, submitted_at DESC;`,
              language: 'sql',
              explanation:
                'Always include deterministic outer sorting (`student_id ASC, submitted_at DESC`) so grading and UI display remain stable.',
            },
          ],
          practiceTask:
            'Solve Day-Over-Day Solved Delta (LAG) and Top 2 Latest Submissions Per Student in the SQL Sandbox—completing all 16 sandbox exercises!',
          commonMistakes: [
            'Leaving the 3rd `LAG` fallback argument omitted and returning unexpected `NULL` instead of `0`',
            'Sorting `submitted_at ASC` instead of `DESC` and accidentally fetching the *oldest* 2 rows',
            'Using `RANK()` when the spec requires strictly 2 rows maximum per student',
          ],
          quickRevision: [
            'What happens if you pass `0` vs `solved_count` as the 3rd argument to `LAG(solved_count, 1, ...)`?',
            'Why does `NULLIF(prev_val, 0)` protect percentage-change division?',
          ],
          completionTask:
            'Pass both Day-Over-Day Solved Delta and Top 2 Latest Submissions Per Student (confirming 16/16 SQL Sandbox complete).',
          resources: [
            { type: 'sql', label: 'Day-Over-Day Solved Delta (LAG)', refId: 'sql-window-lag-growth' },
            { type: 'sql', label: 'Top 2 Latest Submissions Per Student', refId: 'sql-window-row-number' },
          ],
        },
        {
          id: 'lp-s07-d53',
          orderIndex: 53,
          dayNumber: 53,
          title: 'DBMS Internals: ACID, Isolation & B+ Tree Indexes',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Explain transaction logs, MVCC/locking isolation trade-offs, B+ tree disk-page fan-out, and practical query-plan diagnostics.',
          explanation:
            'Underneath SQL syntax sits a storage engine juggling durability against concurrency. Atomicity and Durability rely on Write-Ahead Logging (WAL): changes hit sequential disk logs before returning commit success so crashes recover cleanly. Isolation relies on locking (2PL) or MVCC snapshots balancing throughput against dirty, non-repeatable, and phantom reads. Meanwhile, B+ tree indexes keep tree heights tiny (3–4 page reads for millions of rows) and link leaf pages sequentially for rapid range scans (`BETWEEN`, `ORDER BY`).',
          keyConcepts: [
            'WAL (Write-Ahead Log) ensures crash-safe Atomicity and Durability',
            'Isolation hierarchy: Read Uncommitted < Read Committed < Repeatable Read < Serializable',
            'B+ tree high fan-out + linked leaf nodes vs hash indexes (equality only)',
            'Index write cost, selectivity, and covering indexes (avoiding extra table lookups)',
          ],
          examples: [
            {
              title: 'Why Low-Selectivity Indexes Often Hurt Performance',
              body: 'Indexing a boolean `is_active` column where 95% of rows are `TRUE` forces the engine to chase random heap lookups for almost the entire table—often slower than a sequential scan—while slowing every `INSERT`/`UPDATE`.',
              explanation:
                'Indexes shine when queries filter down to a small selective slice or match composite prefixes `(tenant_id, created_at)`.',
            },
          ],
          practiceTask:
            'Read `EXPLAIN` output concepts and document: (1) sequential scan vs index scan vs index-only scan, (2) 3 read anomalies, and (3) one case where a composite index `(a, b)` helps `a` but not `b` alone.',
          commonMistakes: [
            'Assuming Durability requires flushing every scattered data page synchronously on commit (WAL sequential write suffices)',
            'Forgetting composite index leftmost-prefix rules',
            'Thinking adding indexes speeds up bulk `INSERT` workloads',
          ],
          quickRevision: [
            'Why is a B+ tree height typically only 3–4 levels even for millions of rows?',
            'What extra lookup does a covering index eliminate?',
          ],
          completionTask:
            'Complete your 3-part DBMS internals note and solve 5 Database Basics MCQs.',
          refLessonId: 'les-cs-dbms',
          resources: [
            { type: 'lesson', label: 'Normalization, Transactions & B+ Tree Indexing', refId: 'les-cs-dbms' },
            { type: 'lesson', label: 'Concurrency Problems', refId: 'csf-dbms-concurrency-problems' },
            { type: 'aptitude', label: 'Database Basics MCQs', refId: 'Database Basics (61–70)' },
          ],
        },
        {
          id: 'lp-s07-d54',
          orderIndex: 54,
          dayNumber: 54,
          title: 'OS Internals: Virtual Memory, Paging & Deadlocks',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Trace logical-to-physical address translation via page tables and TLB, understand page replacement/thrashing, and eliminate deadlocks systematically.',
          explanation:
            'Virtual memory lets every process operate inside an isolated, contiguous logical address space even while physical RAM is fragmented or smaller than combined demand. Hardware divides addresses into page numbers and offsets; the **TLB** caches hot translations, while a **page fault** traps into the OS to fetch a missing page from disk (evicting victims via LRU/Clock policies). Under severe overcommitment, constant disk swapping triggers **thrashing**, collapsing CPU utilization. Pair this with deadlock theory: mutual exclusion, hold & wait, no preemption, and circular wait—breaking even one guarantees deadlock freedom.',
          keyConcepts: [
            'Paging vs Segmentation: fixed-size pages prevent external fragmentation (only minor internal fragmentation)',
            'TLB effective access time (`h(c+m) + (1-h)(c+2m)`)',
            'Page fault lifecycle + LRU vs Belady’s anomaly in FIFO replacement',
            'Deadlock prevention (break Coffman condition), avoidance (Banker’s), detection & recovery',
          ],
          examples: [
            {
              title: 'Why FIFO Suffers Belady’s Anomaly While LRU Does Not',
              body: 'With FIFO replacement, allocating *more* physical frames can paradoxically increase page faults on certain reference strings (`1,2,3,4,1,2,5,1,2,3,4,5`). LRU obeys the stack inclusion property (frames kept with `k` slots are always a subset of `k+1` slots), preventing Belady’s anomaly.',
              explanation:
                'Knowing *why* LRU satisfies the stack property turns a memorized fact into genuine understanding.',
            },
          ],
          practiceTask:
            'Trace page faults for `7, 0, 1, 2, 0, 3, 0, 4` with 3 frames under both FIFO and LRU, then write one concrete deadlock-prevention rule for a multi-resource backend worker.',
          commonMistakes: [
            'Confusing internal fragmentation (unused tail inside an allocated page) with external fragmentation (unusable gaps between segments)',
            'Claiming virtual memory makes RAM physically infinite without acknowledging page-fault latency penalties',
            'Ignoring hold-and-wait or lock-ordering fixes in real synchronization code',
          ],
          quickRevision: [
            'Which type of fragmentation does fixed-size paging eliminate?',
            'What happens to CPU utilization when thrashing begins?',
          ],
          completionTask:
            'Verify your FIFO vs LRU fault counts and review the Virtual Memory & Deadlocks lessons.',
          refLessonId: 'les-cs-os',
          resources: [
            { type: 'lesson', label: 'Processes, Virtual Memory & Deadlocks', refId: 'les-cs-os' },
            { type: 'lesson', label: 'Virtual Memory & Page Replacement', refId: 'csf-os-coa-virtual-memory' },
            { type: 'lesson', label: 'Deadlock Management', refId: 'csf-os-coa-deadlock-management' },
          ],
        },
        {
          id: 'lp-s07-d55',
          orderIndex: 55,
          dayNumber: 55,
          title: 'CN Internals: HTTP/HTTPS, TLS Handshake & REST',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Master HTTP methods, idempotency, status codes, stateless auth cookies/JWTs, TLS handshakes, and REST resource design.',
          explanation:
            'Most modern SDE roles build networked HTTP services, so interviewers probe protocol precision constantly. Understand HTTP method semantics (`GET` safe & idempotent, `PUT`/`DELETE` idempotent, `POST` non-idempotent without idempotency keys), status codes (`200/201/204`, `301/302/304`, `400/401/403/404/409/429`, `500/502/503`), stateless continuity (cookies + server sessions vs signed JWTs), and how TLS protects confidentiality and integrity via CA-verified asymmetric key exchange followed by fast symmetric encryption.',
          keyConcepts: [
            'Idempotency: repeating the same request yields identical server state (critical for safe retries)',
            'Auth semantics: `401 Unauthorized` (missing/bad identity) vs `403 Forbidden` (insufficient role)',
            'Session cookies (`httpOnly`, `Secure`, `SameSite`) vs Bearer JWT revocation trade-offs',
            'TCP 3-way handshake + congestion slow-start vs HTTP/2 multiplexing over single connection',
          ],
          examples: [
            {
              title: 'Designing Clean REST Endpoints & Status Codes',
              body: '`POST /orders` → `201 Created` (with `Location` header). Duplicate retry with identical `Idempotency-Key` returns original order without double-charging. `GET /orders/42` with expired token → `401`. Valid user fetching someone else’s order → `403` (or `404` to hide existence). Rate-limit exceeded → `429 Too Many Requests` + `Retry-After`.',
              explanation:
                'Every endpoint reflects HTTP contracts accurately—instant backend engineering credibility.',
            },
          ],
          practiceTask:
            'Audit 5 API endpoints from your portfolio project for HTTP verb correctness, exact status codes, pagination (`limit`/cursor), and idempotency on retry.',
          commonMistakes: [
            'Returning `200 OK` with `{ "error": "not found" }` inside the JSON body instead of `404`',
            'Using `GET` endpoints to mutate state or delete records',
            'Storing sensitive passwords or raw secrets inside Base64-encoded JWT payloads',
          ],
          quickRevision: [
            'Distinguish `502 Bad Gateway` from `503 Service Unavailable`.',
            'Why is `PUT /users/7` idempotent while `POST /payments` generally is not?',
          ],
          completionTask:
            'Save your 5-endpoint REST audit notes and read the HTTP/HTTPS & REST lessons.',
          refLessonId: 'les-cs-cn',
          resources: [
            { type: 'lesson', label: 'TCP/UDP, DNS, HTTP/HTTPS & TLS', refId: 'les-cs-cn' },
            { type: 'lesson', label: 'HTTP/HTTPS Overview', refId: 'csf-cn-http-https' },
            { type: 'lesson', label: 'Idempotency in REST APIs', refId: 'csf-rest-api-idempotency' },
          ],
        },
        {
          id: 'lp-s07-d56',
          orderIndex: 56,
          dayNumber: 56,
          title: 'Scalable Backend Fundamentals: Caching & Queues',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Apply horizontal scaling, load balancers, cache-aside patterns, TTL/invalidation trade-offs, and asynchronous message queues to entry-level architecture prompts.',
          explanation:
            'Even freshers are asked lightweight design questions ("how would you keep a URL shortener or notification service responsive at 10× traffic?"). Start from bottlenecks instead of drawing 20 trendy boxes: scale stateless app servers horizontally behind a load balancer, cache hot read-heavy payloads with cache-aside + TTLs (remembering stale-data invalidation and cache stampedes), offload slow emails/PDFs/webhooks to async message queues so HTTP calls return immediately, and add database read replicas only when reads actually saturate the primary.',
          keyConcepts: [
            'Vertical scaling (bigger machine, hard ceiling) vs Horizontal scaling (stateless nodes + load balancer)',
            'Cache-aside flow: check cache → miss reads DB → populate with TTL → invalidate/update on write',
            'Async queues decouple slow/bursty work (`202 Accepted` + background worker + retries/dead-letter queue)',
            'Rate limiting basics (token bucket / sliding window) protect APIs from spikes',
          ],
          examples: [
            {
              title: 'Cache-Aside Read & Invalidation Path',
              body: 'Read: check Redis key `profile:{id}` → hit returns in ~1 ms; miss queries PostgreSQL, caches JSON with TTL 300s, returns response. Write: update PostgreSQL row inside transaction, then **delete** `profile:{id}` so the next reader repopulates fresh data (deleting avoids race-condition overwrites compared to blindly setting).',
              explanation:
                'Always pair every cache box you draw with its exact invalidation rule and TTL fallback.',
            },
          ],
          practiceTask:
            'Sketch a clean 1-page design for a URL Shortener covering: read/write ratio, base62 key generation, DB index, cache-aside hot redirects, and one rate-limiting guard.',
          commonMistakes: [
            'Drawing Kafka, Kubernetes, and 6 microservices for a problem solved cleanly by one Postgres + cache + worker',
            'Adding caching with zero mention of staleness, eviction policy (LRU), or TTL',
            'Storing user session state only in one server’s local RAM behind a round-robin load balancer',
          ],
          quickRevision: [
            'Why is deleting a cache key on write usually safer than blindly overwriting it under concurrency?',
            'Name two tasks that belong on an async worker queue instead of inside a synchronous HTTP request.',
          ],
          completionTask:
            'Save your 1-page URL Shortener sketch with explicit read/write paths and bottleneck reasoning.',
          refLessonId: 'les-sd-scale',
          resources: [
            { type: 'lesson', label: 'Load Balancing, Caching & Async Queues', refId: 'les-sd-scale' },
            { type: 'lesson', label: 'Caching Strategies', refId: 'csf-system-design-caching-strategies' },
            { type: 'lesson', label: 'Rate Limiting Basics', refId: 'csf-system-design-rate-limiting' },
          ],
        },
        {
          id: 'lp-s07-d57',
          orderIndex: 57,
          dayNumber: 57,
          title: 'Portfolio Project Hardening: Tests, Architecture & Metrics',
          lessonType: 'PROJECT',
          estimatedMinutes: 75,
          objective:
            'Upgrade your primary portfolio project from "it works on my laptop" into a verifiable, tested, cleanly documented engineering artifact.',
          explanation:
            'Between Resume Draft v1 and real applications, spend one focused session hardening quality signals interviewers notice immediately: add input validation and consistent error responses, write 5–8 meaningful automated tests covering core logic plus edge/failure cases (empty input, unauthorized access, duplicate write), seed reproducible sample data, measure one honest local benchmark (e.g., API latency before/after an index on seeded rows), and draw one crisp architecture diagram right inside the README.',
          keyConcepts: [
            'Verifiable reliability: automated unit/integration tests covering happy path + failure cases',
            'Consistent API error shape + boundary validation (never raw stack traces to users)',
            'Honest benchmark measurement: record exact row count, tool, and before/after latency',
            'Simple architecture diagram linking client, API boundaries, storage, and background tasks',
          ],
          examples: [
            {
              title: 'Three High-Value Tests to Add Today',
              body: '1. Boundary input test (negative price / empty email / oversized string rejected with `400`). 2. Authorization isolation test (User A cannot edit/delete User B’s record → `403`). 3. Idempotency/conflict test (duplicate booking for the same slot returns `409`, zero orphan rows).',
              explanation:
                'These three tests give you concrete production-grade engineering stories during project interviews.',
            },
          ],
          practiceTask:
            'Add at least 3 edge/failure tests and 1 crisp architecture diagram to your #1 pinned repository, run the full test suite cleanly, and commit atomically.',
          commonMistakes: [
            'Writing trivial tests that assert `true == true` or test only mock stubs without checking behavior',
            'Hardcoding absolute local file paths or missing seed scripts so clones fail immediately',
            'Claiming "production-ready" while returning raw database exceptions in HTTP responses',
          ],
          quickRevision: [
            'Which three categories of automated tests impress reviewers most on a small backend project?',
            'How do you record an honest benchmark without fabricating live traffic?',
          ],
          completionTask:
            'Push your new tests + architecture diagram to GitHub and capture one real passing test summary / benchmark note.',
          resources: [
            { type: 'lesson', label: 'Testing REST APIs', refId: 'csf-rest-api-api-testing' },
          ],
        },
        {
          id: 'lp-s07-d58',
          orderIndex: 58,
          dayNumber: 58,
          title: 'Resume v2: Impact Bullets & Technical Keyword Alignment',
          lessonType: 'PROJECT',
          estimatedMinutes: 65,
          objective:
            'Refine Resume v1 into a sharp, defensible Resume v2 integrating your hardened tests, honest metrics, and role-relevant terminology.',
          explanation:
            'Now that you have hardened your portfolio project and refreshed Core CS + SQL, tighten every bullet on Resume v1. Replace vague phrases ("worked on backend", "used SQL") with crisp mechanisms and verified outcomes ("Added composite `(branch, score)` index and 8 integration tests covering auth/conflict paths, dropping seeded 50k-row lookup from 112 ms to 4 ms"). Also trim noise—drop outdated school achievements or weak tutorial clones—and align skills truthfully against your target job descriptions.',
          keyConcepts: [
            'Mechanism + measurement upgrade using Day 57 real numbers (zero fabricated metrics)',
            'Role alignment: tailor skill grouping & bullet order subtly for backend vs data vs full-stack roles',
            'White-space & scanability: 1-line or 2-line bullets, consistent verb tense (past for completed, present for ongoing)',
            'Defensibility sweep: delete every single buzzword you cannot explain for 2 minutes',
          ],
          examples: [
            {
              title: 'Resume v1 → v2 Bullet Upgrade',
              body: 'v1: "Created APIs and tested my project using Postman." v2: "Implemented validation and 6 automated integration tests covering auth isolation and duplicate-slot conflicts; added a composite `(room_id, start_time)` PostgreSQL index reducing local conflict-check query latency from 48 ms to 3 ms on 20k seeded bookings."',
              explanation:
                'Every word is specific, modest, technically accurate, and sparks strong follow-up interviews.',
            },
          ],
          practiceTask:
            'Revise Resume v1 into `Resume_v2.pdf`, check verb tenses, typo-proof by reading backwards sentence by sentence, and verify every link opens cleanly in an incognito window.',
          commonMistakes: [
            'Leaving generic claims ("optimized performance significantly") with zero concrete technique',
            'Spilling 3 lines onto page 2 instead of tightening margins/wording cleanly onto 1 page',
            'Listing tools used only inside a guided tutorial as core proficient skills',
          ],
          quickRevision: [
            'Why should completed projects use past tense while active ongoing roles use present tense?',
            'What is the fastest final check before submitting a PDF resume?',
          ],
          completionTask:
            'Export `Resume_v2.pdf` and verify clean 1-page layout, text extraction order, and working links.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Confirm Resume v2 skills match topics you actively practice.' },
          ],
        },
        {
          id: 'lp-s07-d59',
          orderIndex: 59,
          dayNumber: 59,
          title: 'Verbal Ability & Reading Comprehension for Online Tests',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Improve accuracy on error spotting, sentence completion, jumbled paragraphs, and reading comprehension passages under timed test constraints.',
          explanation:
            'Many capable programmers clear coding rounds yet lose cutoff eligibility in verbal sections due to careless rushing. For **Spotting Errors**, scan systematically through subject-verb agreement, tense consistency, pronoun-antecedent clarity, parallelism, and preposition idioms. For **Reading Comprehension**, read the question stem first, locate the exact evidence line inside the passage, and reject extreme traps ("always", "never", "solely") unsupported by the author. For **Para-Jumbles**, anchor opening sentences (independent topic noun) and pronoun/connector links (`However`, `This shift`, `Consequently`).',
          keyConcepts: [
            'Grammar checklist: subject-verb agreement, tense match, parallelism, modifiers, prepositions',
            'RC elimination: reject out-of-scope, reversed-cause, and extreme-modifier choices',
            'Para-jumble pairing: mandatory links via pronouns, chronology, and contrast words',
            'Time discipline: read crisp logical tone rather than "what sounds slightly fancy"',
          ],
          examples: [
            {
              title: 'Subject-Verb Agreement Trap With Prepositional Phrases',
              body: '"The list of available backend servers **are** down." Incorrect—the true subject is singular `list`, not plural `servers`. Correct: "The list of available backend servers **is** down." Similarly, `Neither A nor B` agrees strictly with the *closer* subject `B`.',
              explanation:
                'Mentally crossing out prepositional phrases (`of ...`) immediately reveals the true subject.',
            },
          ],
          practiceTask:
            'Complete 10 Spotting Errors, 8 Jumbled Sentences, and 2 Reading Comprehension passages in the Aptitude Bank inside 25 minutes.',
          commonMistakes: [
            'Choosing RC answers based on outside world knowledge rather than what the passage literally states',
            'Relying solely on "ear feel" for grammar instead of checking subject-verb pairing',
            'Spending 5 minutes re-reading an entire passage word-for-word on every single sub-question',
          ],
          quickRevision: [
            'In `Neither the manager nor the engineers ___ notified`, should the verb be `was` or `were`?',
            'Name two clue types that lock consecutive sentence pairs in Para-Jumbles.',
          ],
          completionTask:
            'Finish the timed verbal sprint and log 3 recurring grammar or RC trap patterns.',
          resources: [
            { type: 'aptitude', label: 'Spotting Errors Bank', refId: 'Spotting Errors' },
            { type: 'aptitude', label: 'Jumbled Sentences Bank', refId: 'Jumbled Sentences' },
            { type: 'aptitude', label: 'Reading Comprehension Bank', refId: 'Reading Comprehension' },
          ],
        },
        {
          id: 'lp-s07-d60',
          orderIndex: 60,
          dayNumber: 60,
          title: 'Stage 2 Gate Assessment: Full Technical Readiness Check',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 80,
          objective:
            'Assess end-to-end technical maturity across medium DSA, window-function SQL, Core CS internals, verbal reasoning, and Resume v2 readiness before entering Stage 3.',
          explanation:
            'Day 60 marks a major transition: Stage 2 built your full technical toolkit, and Stage 3 converts that toolkit into timed test execution and live interview poise. Run a strict 80-minute closed-book assessment simulating a tough campus technical screening: one unseen or re-solved medium graph/DP problem, one window-function SQL query, 20 mixed Core CS + verbal + quant MCQs, and a 5-minute check verifying Resume v2 and Day 57 project tests pass cleanly. Record your Day 60 pillar ratings alongside Days 2 and 30.',
          keyConcepts: [
            'Closed-book timing across DSA, SQL, Core CS, and Verbal/Quant switching',
            'Three-point progression chart: Day 2 → Day 30 → Day 60',
            'Verifying portfolio readiness artifacts exist before Stage 3 mock interviews',
            'Pinpointing top 2–3 Stage 3 mock repair priorities',
          ],
          examples: [
            {
              title: 'Stage 2 Gate Format (80 Minutes)',
              body: '0–30m: Maximum Subarray Sum + Count Connected Land Regions (cold run). 30–42m: SQL Top Scorer Per Branch (DENSE_RANK). 42–70m: 20 MCQs (5 OS, 5 DBMS, 5 CN, 5 Verbal/Quant). 70–80m: Update 5-pillar chart + list top 3 focus gaps for Days 61–90.',
              explanation:
                'Measurable milestones replace anxious guessing about whether you are "ready enough" to start mocks.',
            },
          ],
          practiceTask:
            'Execute the 80-minute Stage 2 Gate strictly timed with zero hints, then grade honestly and update your Day 60 readiness table.',
          commonMistakes: [
            'Avoiding timed assessments until feeling "100% ready" (you calibrate *by* testing)',
            'Over-indexing on one strong DSA problem while ignoring missed OS/DBMS/CN MCQs',
            'Moving to Stage 3 without finalizing Resume v2',
          ],
          quickRevision: [
            'How far have each of your 5 pillars moved since Day 2?',
            'Which single technical topic needs the sharpest repair during Stage 3?',
          ],
          completionTask:
            'Record your Stage 2 Gate scores, Day 60 vs Day 30 delta, and mark Stage 2 Technical Prep complete.',
          resources: [
            { type: 'problem', label: 'Count Connected Land Regions', refId: 'count-connected-regions' },
            { type: 'sql', label: 'Top Scorer Per Branch', refId: 'sql-window-rank' },
            { type: 'assessments', label: 'My Assessments', note: 'Review Stage 2 readiness scores.' },
          ],
        },
      ],
    },
    {
      id: 'mod-s07-m07',
      orderIndex: 7,
      title: 'Stage 3: Interview Readiness — Timed Online Assessments & Pressure Execution',
      dayRange: 'Days 61–70',
      summary:
        'Convert knowledge into reliable exam performance through triage strategy, timed aptitude/SQL/coding mocks, root-cause error logging, Core CS rapid-fire drills, and high-pressure debugging.',
      estimatedMinutes: 675,
      assessmentNote:
        'Stage 3 Checkpoint (Day 70): verify two timed coding mocks, one timed SQL/DBMS mock, one timed aptitude mock, and a cleaned root-cause error log showing zero repeat defects.',
      lessons: [
        {
          id: 'lp-s07-d61',
          orderIndex: 61,
          dayNumber: 61,
          title: 'Online Assessment Strategy: Time Allocation & Triage',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Apply structured round-based triage during timed online assessments so easy marks are always banked before tackling hard problems.',
          explanation:
            'Strong coders routinely fail online assessments not because problems were impossible, but because they burned 42 minutes on Problem 1 while leaving an easier Problem 2 unread and failing half of hidden tests. Treat every OA with two-pass triage: spend the first 4 minutes scanning ALL coding prompts and reading constraints, solve the highest-confidence problem first cleanly (passing edge cases too), allocate a firm time-box before pivoting, and reserve the final 5 minutes for partial-score brute-force fallbacks and boundary sanity checks.',
          keyConcepts: [
            'Two-pass triage: 4-minute full scan → lock easiest points first → time-box tough twists',
            'Constraint reading: checking `n = 10^5`, integer overflow (`long long`), duplicate/negative rules immediately',
            'Sunk-cost cutoff rule: if zero progress after 15 minutes, switch or drop down to verified partial solution',
            'Sectional cutoff protection: never leave an entire MCQ/aptitude section starved',
          ],
          examples: [
            {
              title: 'Sample 90-Minute OA Budget (3 Coding Problems)',
              body: 'Minutes 0–4: read all 3 statements & constraints; rank Easy / Med / Hard. Minutes 4–24: Easy (aim 100% + edge tests). Minutes 24–54: Medium (aim 100%). Minutes 54–82: Hard (optimal attempt, or clean brute-force/DP partial credit by min 72). Minutes 82–90: verify edge inputs, overflow types, and zero leftover debug prints.',
              explanation:
                'Banking Easy + Medium + partial Hard beats getting 0% on a rushed Hard while leaving Easy unsubmitted.',
            },
          ],
          practiceTask:
            'Write your personal OA Triage Card for both a 60-minute aptitude+coding test and a 90-minute 3-problem coding test, specifying exact cutoff minutes.',
          commonMistakes: [
            'Clicking straight into Question 1 and forgetting Question 3 might be dramatically easier',
            'Submitting `int` sums in Java/C++ when `10^5 × 10^9` overflows 32-bit signed range',
            'Leaving print/debug logs inside stdout and breaking strict output graders',
          ],
          quickRevision: [
            'What should you do in the first four minutes of ANY timed multi-problem coding test?',
            'If a 32-bit `int` max is ~2.1 × 10^9, when must you switch accumulators to 64-bit `long` / `long long`?',
          ],
          completionTask:
            'Save your OA Triage Card and keep it beside your desk during Days 62–66 mocks.',
          resources: [
            { type: 'assessments', label: 'My Assessments', note: 'Check available timed assessment formats.' },
            { type: 'placement', label: 'Placement Prep Hub', note: 'Review test-pattern tips for campus drives.' },
          ],
        },
        {
          id: 'lp-s07-d62',
          orderIndex: 62,
          dayNumber: 62,
          title: 'Timed Aptitude & Data Interpretation Mock 1',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 65,
          objective:
            'Execute a strict 45-minute mixed Quantitative, Logical Reasoning, DI, and Verbal mock while practicing skip-and-return pacing.',
          explanation:
            'Real aptitude tests punish perfectionism—getting stuck for 4 minutes on one heavy permutation problem costs four fast percentage or verbal marks elsewhere. Run a strict 45-minute mixed set of 30 questions drawn evenly across Quant, LR, DI, and Verbal with zero calculator shortcuts if your target exams disallow them. Use the 90-second skip rule: flag ugly arithmetic immediately, finish crisp wins first, then return with remaining buffer.',
          keyConcepts: [
            '90-second skip rule prevents one stubborn puzzle from ruining section accuracy',
            'Negative-marking discipline: guess only when elimination raises expected value above zero',
            'Clean scratch-paper zoning: number each problem neatly so returning takes 2 seconds',
            'Sectional stamina across math → logic → chart reading → grammar',
          ],
          examples: [
            {
              title: 'Expected-Value Check for Negative Marking',
              body: 'On a 4-option MCQ with +1 correct / -0.25 wrong, pure random guessing has EV = `0`. Eliminating even 1 impossible choice raises EV to `1/3(+1) + 2/3(-0.25) = +0.17`. On -0.33 or -0.5 penalty formats, require eliminating 2 choices before guessing.',
              explanation:
                'Simple probability decides guessing strategy calmly instead of emotional panic in the last two minutes.',
            },
          ],
          practiceTask:
            'Run a 30-question mixed sprint (8 Quant, 8 LR, 7 DI, 7 Verbal) in the Aptitude Bank within 45 strict minutes, then spend 15 minutes reviewing every skipped or wrong item.',
          commonMistakes: [
            'Refusing to skip a time-sink calculation out of pride',
            'Reading "NOT true" or "EXCEPT" quickly and picking the first true statement',
            'Checking answer keys before completing the entire 45-minute mock',
          ],
          quickRevision: [
            'Why does eliminating 1 option on a +1/-0.25 test shift guessing to positive expected value?',
            'What accuracy and pace benchmark did you hit across today’s 30 questions?',
          ],
          completionTask:
            'Record your mock score by sub-section (Quant / LR / DI / Verbal) and list your 3 slowest question types.',
          resources: [
            { type: 'aptitude', label: 'Data Sufficiency Bank', refId: 'Data Sufficiency' },
            { type: 'aptitude', label: 'Critical Reasoning Bank', refId: 'Critical Reasoning' },
            { type: 'aptitude', label: 'Syllogisms Bank', refId: 'Syllogisms' },
          ],
        },
        {
          id: 'lp-s07-d63',
          orderIndex: 63,
          dayNumber: 63,
          title: 'Timed Coding Mock 1: Arrays, Hashing & Window',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 70,
          objective:
            'Complete a 55-minute closed-book coding mock covering arrays, hashing, sliding window, and intervals with clean first-attempt submissions.',
          explanation:
            'Today tests speed and precision on high-frequency Stage 1–2 linear patterns under an authentic countdown. Run three problems back-to-back in 55 minutes with zero hints, zero old submissions open, and a self-imposed rule: do NOT click Submit until you hand-trace one normal case and two edge cases against your literal code. Afterward, track both completion time AND submission count—aiming for accepted code in 1–2 tries rather than trial-and-error patching.',
          keyConcepts: [
            'First-try correctness beats frantic submit-fix-submit loops (many tests score submission penalties)',
            'Pre-submit check: empty input, duplicates, negatives, integer overflow, return format',
            'Strict 55-minute clock with Day 61 triage applied',
            'Logging exact minutes spent reading vs designing vs coding vs debugging',
          ],
          examples: [
            {
              title: 'Coding Mock 1 Slate (55 Minutes)',
              body: '1. Pair Sum Indices (target: 8–10m). 2. Longest Substring Without Repeating Characters (target: 15–18m). 3. Merge Overlapping Intervals (target: 18–22m). Remaining buffer: dry runs & edge audits.',
              explanation:
                'Notice all three test foundational patterns interviewers expect fluently with minimal hesitation.',
            },
          ],
          practiceTask:
            'Execute Coding Mock 1 strictly timed for 55 minutes, logging start time, design-done time, first-submit result, and final accepted time for each problem.',
          commonMistakes: [
            'Using the online grader as a substitute for thinking through edge cases yourself',
            'Rushing straight into code on Problem 3 and breaking nested-interval `max` end updates',
            'Forgetting to reset mental state if Problem 2 hits a minor snag',
          ],
          quickRevision: [
            'How many total submissions did it take across all 3 problems today?',
            'Which phase (reading, design, coding, or edge testing) consumed the most wasted minutes?',
          ],
          completionTask:
            'Save your Coding Mock 1 timing sheet with pass/attempt counts for all 3 problems.',
          resources: [
            { type: 'problem', label: 'Pair Sum Indices', refId: 'pair-sum-indices' },
            { type: 'problem', label: 'Longest Substring Without Repeating Characters', refId: 'longest-substring-unique-chars' },
            { type: 'problem', label: 'Merge Overlapping Intervals', refId: 'merge-overlapping-intervals' },
          ],
        },
        {
          id: 'lp-s07-d64',
          orderIndex: 64,
          dayNumber: 64,
          title: 'Error Log & Post-Mock Root-Cause Analysis',
          lessonType: 'REVISION',
          estimatedMinutes: 55,
          objective:
            'Turn mock mistakes from Days 62–63 into concrete preventative rules using systematic 5-category root-cause tagging.',
          explanation:
            'Taking ten mocks without reviewing mistakes just reinforces bad habits faster. Today is dedicated entirely to forensic analysis: inspect every wrong answer, slow solve, or failed submission from Days 62–63 and assign exactly one root-cause bucket—**(1) Concept Gap**, **(2) Wrong Pattern Choice**, **(3) Boundary/Edge Oversight**, **(4) Syntax/API Slip**, or **(5) Time Mismanagement**. For every item, write one crisp, actionable "If I see X again, I will Y" trigger rule so errors shrink measurably in upcoming mocks.',
          keyConcepts: [
            'Five root-cause buckets: Concept, Pattern Selection, Edge Case, Syntax/API, Pacing',
            'Actionable trigger rule ("If interval overlap, check `max(end)`") > vague wish ("be careful")',
            'Re-solving missed problems 48 hours later checks genuine repair',
            'Reviewing both failed attempts *and* messy slow accepted runs',
          ],
          examples: [
            {
              title: 'Sample Root-Cause Error Log Row',
              body: 'Mock: Day 63 | Problem: Merge Intervals | Failure: WA on `[[1,4],[2,3]]` | Root Cause: Edge Case | Fix Rule: "Whenever extending an interval end, always write `max(last_end, curr_end)`, never bare assignment, and always test a containment pair before submitting."',
              explanation:
                'Specific trigger rules catch errors automatically before your finger touches Submit.',
            },
          ],
          practiceTask:
            'Classify every mistake from Days 62 and 63 into the 5 buckets, write one concrete trigger rule per mistake, and re-solve your weakest single problem from scratch in <15 minutes.',
          commonMistakes: [
            'Writing generic reflections like "silly mistake" (hides the exact repeatable trigger)',
            'Fixing only problems you failed while ignoring slow clumsy accepted ones',
            'Never reading your error log right before the next mock',
          ],
          quickRevision: [
            'Which of the 5 root-cause buckets accounted for most of your lost points this week?',
            'Why is "be more careful next time" useless as an error-log takeaway?',
          ],
          completionTask:
            'Produce your updated Days 62–63 Root-Cause Table with at least 3 concrete trigger rules.',
          resources: [
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
          ],
        },
        {
          id: 'lp-s07-d65',
          orderIndex: 65,
          dayNumber: 65,
          title: 'Timed SQL & DBMS Assessment',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 65,
          objective:
            'Write accurate analytical SQL queries and answer DBMS theory questions cleanly inside a strict 45-minute test window.',
          explanation:
            'Backend, full-stack, and data trainee assessments routinely combine 3–4 progressive SQL queries with DBMS normalization/indexing/ACID MCQs. Execute a strict 45-minute simulation: solve 3 SQL Sandbox challenges covering joins/NULLs, correlated subqueries/CTEs, and window ranking/deltas without checking hints, then answer 10 Database Basics MCQs. Verify every query’s output columns, tie-breakers, and boundary operators (`>` vs `>=`) against sample tables before clicking submit.',
          keyConcepts: [
            'SQL accuracy checklist: exact column names/aliases, grain check, NULL safety, `ORDER BY` ties',
            'Splitting 45 minutes: ~30 min for 3 SQL queries, ~15 min for 10 DBMS MCQs',
            'Double-checking `RANK` vs `DENSE_RANK` vs `ROW_NUMBER` semantics',
            'Reading DBMS transaction schedules patiently on paper',
          ],
          examples: [
            {
              title: 'SQL + DBMS Assessment Slate (45 Minutes)',
              body: 'SQL 1 (8m): Average Offer Package By Branch (JOIN + GROUP BY + ROUND). SQL 2 (10m): Above Branch Average (Correlated Subquery). SQL 3 (12m): Top 2 Latest Submissions Per Student (ROW_NUMBER CTE). MCQs (15m): 10 Database Basics items.',
              explanation:
                'Progressive difficulty mirrors real enterprise and product-team SQL screening rounds.',
            },
          ],
          practiceTask:
            'Run the full 45-minute SQL + DBMS assessment closed-book, track submission tries per query, and review every missed MCQ explanation.',
          commonMistakes: [
            'Dropping `ROUND(..., 2)` or mismatching column alias order against the prompt',
            'Forgetting `ORDER BY` tie-breakers when two rows share equal averages',
            'Confusing Dirty Read vs Non-Repeatable Read vs Phantom Read under countdown pressure',
          ],
          quickRevision: [
            'What exact SQL clause order runs logically when you mix `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, and `ORDER BY`?',
            'Which window function guarantees at most 2 rows per student even when timestamps tie?',
          ],
          completionTask:
            'Log accepted verdicts for all 3 SQL queries plus your 10-question DBMS MCQ score.',
          resources: [
            { type: 'sql', label: 'Average Offer Package By Branch', refId: 'sql-multi-table-offers' },
            { type: 'sql', label: 'Above Branch Average', refId: 'sql-correlated-top-branch' },
            { type: 'sql', label: 'Top 2 Latest Submissions Per Student', refId: 'sql-window-row-number' },
            { type: 'aptitude', label: 'Database Basics MCQs', refId: 'Database Basics (61–70)' },
          ],
        },
        {
          id: 'lp-s07-d66',
          orderIndex: 66,
          dayNumber: 66,
          title: 'Timed Coding Mock 2: Trees, Graphs & DP',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 75,
          objective:
            'Execute a demanding 65-minute closed-book mock spanning rotated binary search, graph traversal, and dynamic programming.',
          explanation:
            'Coding Mock 2 raises difficulty to mirror harder product-company online assessments. Review your Day 64 trigger rules for 2 minutes before starting the clock, then solve three medium problems cleanly in 65 minutes with no hints or reference sheets. Focus sharply on loop/recursion invariants, marking `visited` at enqueue time, DP sentinel initialization, and dry-running boundary cases (`[]`, unreachable sum `-1`, single-cell grid).',
          keyConcepts: [
            'Pre-flight review of personal Day 64 error-log triggers before timer starts',
            'Handling harder medium problems calmly via Day 61 time-boxing',
            'Double-checking graph visited placement, binary-search `<=`, and DP unreachable sentinels',
            'Comparing mock-2 first-try hit rate directly against mock-1',
          ],
          examples: [
            {
              title: 'Coding Mock 2 Slate (65 Minutes)',
              body: '1. Search in a Rotated Sorted Array (target: 18m). 2. Count Connected Land Regions (target: 22m). 3. Minimum Coins for Target Sum (target: 25m).',
              explanation:
                'Tests three orthogonal algorithmic paradigms—divide/prune, graph flood-fill, and optimal-substructure DP—inside one realistic assessment window.',
            },
          ],
          practiceTask:
            'Run Coding Mock 2 strictly under 65 minutes without notes, then spend 10 minutes writing root-cause log entries for any failed attempt or stall.',
          commonMistakes: [
            'Getting stuck perfecting Grid DFS syntax for 35 minutes and starving DP',
            'Returning `INF` instead of `-1` when coin change target is unreachable',
            'Skipping small-array boundary traces (`[3, 1], target=1`) in rotated binary search',
          ],
          quickRevision: [
            'How did your submission efficiency and composure compare between Mock 1 (Day 63) and Mock 2 (Day 66)?',
            'Which invariant almost slipped during today’s timer?',
          ],
          completionTask:
            'Save your Coding Mock 2 scorecard and append any new trigger rules to your error log.',
          resources: [
            { type: 'problem', label: 'Search in a Rotated Sorted Array', refId: 'search-rotated-array' },
            { type: 'problem', label: 'Count Connected Land Regions', refId: 'count-connected-regions' },
            { type: 'problem', label: 'Minimum Coins for Target Sum', refId: 'minimum-coins-for-sum' },
          ],
        },
        {
          id: 'lp-s07-d67',
          orderIndex: 67,
          dayNumber: 67,
          title: 'Core CS Rapid-Fire Drill: OS, DBMS, CN & OOP',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Sharpen instant verbal recall and MCQ accuracy across all four Core CS subjects under tight time constraints.',
          explanation:
            'Online assessments test Core CS via tricky nuance MCQs while interviews fire rapid 60-second conceptual follow-ups. Drilling all four subjects interleaved—switching from virtual memory paging straight to B+ tree leftmost prefixes, TCP congestion, and Liskov substitution—prevents context-switch lag. Aim to explain *why* each distractor option is wrong, not merely pick the right letter.',
          keyConcepts: [
            'Interleaved 4-subject rotation builds rapid recall under live round transitions',
            'Eliminating wrong MCQ distractors reinforces deep boundary knowledge',
            '60-second spoken answer rule: headline definition + mechanism + concrete example',
            'High-yield hotspot list: deadlocks, paging, isolation, indexing, TLS, HTTP codes, SOLID',
          ],
          examples: [
            {
              title: 'Rapid-Fire 4-Subject Warm-Up Set',
              body: 'OS: What causes thrashing and how do you fix it? DBMS: Why does a function call like `LOWER(email)` bypass a plain B+ tree index? CN: Difference between HTTP `401` and `403` plus `PUT` vs `POST` idempotency? OOP: When does inheritance hurt maintainability more than composition?',
              explanation:
                'If any single prompt takes >10 seconds of hesitation, flag that exact lesson for a 10-minute revisit today.',
            },
          ],
          practiceTask:
            'Answer 15 MCQs split evenly across Operating Systems, Database Basics, and Computer Networks in the Aptitude Bank inside 15 minutes, then speak answers to the 4 warm-up prompts aloud.',
          commonMistakes: [
            'Memorizing right answer letters without understanding why the other three choices fail',
            'Giving meandering 3-minute answers to basic definitions during rapid-fire checks',
            'Reviewing only your favorite CS subject while avoiding weaker ones',
          ],
          quickRevision: [
            'Which Core CS subject produced your lowest MCQ score today?',
            'Name one high-yield concept you can now explain cleanly in under 45 seconds.',
          ],
          completionTask:
            'Log your 15-MCQ Core CS accuracy and complete 1 short review of your lowest-scoring subject lesson.',
          resources: [
            { type: 'aptitude', label: 'Operating Systems MCQs', refId: 'Operating Systems (81–90)' },
            { type: 'aptitude', label: 'Database Basics MCQs', refId: 'Database Basics (61–70)' },
            { type: 'aptitude', label: 'Computer Networks MCQs', refId: 'Computer Networks (71–80)' },
          ],
        },
        {
          id: 'lp-s07-d68',
          orderIndex: 68,
          dayNumber: 68,
          title: 'Quantitative & Logical Reasoning Speed Drill',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Raise throughput per question across percentages, TSD, probability, puzzles, and series while holding accuracy above 80%.',
          explanation:
            'Once accuracy settles, online-test readiness depends on speed without panic. Run high-tempo mini-sprints of 10 questions in 10 minutes—forcing smart shortcuts (fraction equivalents, LCM work units, deviation averages, option elimination, quick diagrams) instead of exhaustive algebra. Rest 2 minutes between sprints, check exact errors, and compare pace directly against your Day 62 Mock 1 baseline.',
          keyConcepts: [
            'Speed = Shortcut recognition + Clean scratch layout + Decisive skipping',
            'Two 10-minute high-tempo sprints beat one unfocused 40-minute drift',
            'Target floor: >= 80% accuracy while cutting average seconds per item',
            'Back-solving / plugging in answer options on messy word problems',
          ],
          examples: [
            {
              title: 'Option Back-Solving Shortcut',
              body: 'When a word problem gives neat integer options (e.g., "find present age"), testing the middle option `C` first takes 5 seconds and immediately tells you whether to go higher or lower—avoiding multi-variable linear equations entirely.',
              explanation:
                'Smart option plugging is completely fair and often halves time per quantitative question.',
            },
          ],
          practiceTask:
            'Run Sprint A (10 Quant from Percentages/Time-Work/Probability in 11 min) and Sprint B (10 LR from Puzzles/Directions/Analogies in 11 min) in the Aptitude Bank.',
          commonMistakes: [
            'Trading away accuracy into careless reading errors just to chase speed',
            'Solving algebra symbolically from scratch when plugging option B or C verifies instantly',
            'Skipping error review after a speed drill',
          ],
          quickRevision: [
            'Compare your average seconds per question today against Day 62.',
            'Which single shortcut saved you the most clock time?',
          ],
          completionTask:
            'Record Sprint A and Sprint B scores and accuracy percentages inside your tracker.',
          resources: [
            { type: 'aptitude', label: 'Puzzles Topic Bank', refId: 'Puzzles' },
            { type: 'aptitude', label: 'Directions Topic Bank', refId: 'Directions' },
            { type: 'aptitude', label: 'Analogies Topic Bank', refId: 'Analogies' },
          ],
        },
        {
          id: 'lp-s07-d69',
          orderIndex: 69,
          dayNumber: 69,
          title: 'Debugging Under Pressure & Hidden Edge Cases',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Systematically locate runtime errors, wrong answers, and TLEs in unfamiliar code instead of making random panicked edits.',
          explanation:
            'Watching 11/15 test cases pass with 6 minutes left on a hidden Wrong Answer often triggers wild guessing—swapping `<=` to `<` randomly and breaking passing tests. Replace panic with a 4-step debugging protocol: (1) check the **verdict signature** (WA → edge/logic invariant; TLE → complexity/infinite loop/unmarked visited; MLE → extra copies; RE → null/empty/index bounds), (2) craft the smallest failing adversarial input yourself (size 0, 1, 2, duplicates, negatives, max constraint), (3) hand-trace variable states, and (4) change *one* root-cause line and re-verify prior invariants.',
          keyConcepts: [
            'Verdict triage: WA vs TLE vs RE vs MLE immediately narrows root-cause search space',
            'Minimal adversarial input construction (always try `0`, `1`, all equal, sorted/reverse, negative)',
            'Binary-search-style invariant inspection across code halves instead of line-by-line panic',
            'One-change discipline: never mutate three unrelated guards simultaneously',
          ],
          examples: [
            {
              title: 'Quick Adversarial Edge-Case Battery',
              body: 'Arrays/Subarrays: `[]`, `[5]`, `[-5, -2]`, `[2, 2, 2]`. Strings: `""`, `"a"`, `"aa"`, `"([)]"`. Linked Lists/Trees: `null`, 1 node, 2-node cycle, skewed 5-node chain. Graphs: all water `0`, all land `1`, single cell `[["1"]]`. SQL: NULL values, 0 matching rows, tied top scores, duplicate child rows.',
              explanation:
                'Running the right 4-case battery for the data structure catches 90% of hidden grader traps in under 90 seconds.',
            },
          ],
          practiceTask:
            'Re-open two past problems you solved in >1 attempt (or generate two small intentional bugs in Kth Largest Element and Generate Power Set) and walk through the 4-step debugging protocol on paper before fixing.',
          commonMistakes: [
            'Randomly flipping `<` and `<=` until the grader magically turns green',
            'Debugging with a 12-element input when a 2-element input exposes the exact bug immediately',
            'Assuming a hidden TLE means constant-factor micro-tweaks instead of checking algorithmic complexity or missing `visited` marks',
          ],
          quickRevision: [
            'Which single verdict immediately suggests missing `visited` mark or an unshrinking loop?',
            'Name the 4 minimal edge inputs you would run against any array/DP problem.',
          ],
          completionTask:
            'Build your 1-page Adversarial Edge-Case Card covering Arrays, Strings, Trees, Graphs, DP, and SQL.',
          resources: [
            { type: 'problem', label: 'Kth Largest Element', refId: 'kth-largest-element' },
            { type: 'problem', label: 'Generate Power Set', refId: 'generate-power-set' },
          ],
        },
        {
          id: 'lp-s07-d70',
          orderIndex: 70,
          dayNumber: 70,
          title: 'Stage 3 Checkpoint: Assessment Readiness Review',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Verify online-assessment stamina, review Days 61–69 error trends, and shift focus cleanly from silent testing into live verbal interviews.',
          explanation:
            'Today closes Module 7’s assessment sprint and bridges into live technical and HR interviews (Days 71–90). Compare your Mock 1 vs Mock 2 coding times, SQL accuracy, Core CS MCQ percentages, and Aptitude speed against Day 60. Verify zero repeat mistakes remain unresolved in your error log, and spend the final 15 minutes checking one subtle shift: online tests reward silent accuracy, whereas Modules 8–9 reward *audible reasoning, collaboration, and honest storytelling*.',
          keyConcepts: [
            'Trend review over isolated snapshots: Mock 2 vs Mock 1 delta',
            'Closing repeat error-log items cleanly before live interview mocks',
            'Mindset pivot: silent test execution → collaborative think-aloud engineering',
            'Maintaining a light 15-minute daily OA maintenance habit during Weeks 11–12',
          ],
          examples: [
            {
              title: 'Module 7 Assessment Exit Summary',
              body: 'Coding Mock 1 → Mock 2 first-try passes: ___ → ___. SQL/DBMS Mock (Day 65): ___/3 SQL + ___/10 MCQ. Core CS Rapid-Fire (Day 67): ___/15. Quant/LR Sprint (Day 68): ___% accuracy. Repeat defect eliminated: ___.',
              explanation:
                'Entering live interview prep with clear metrics keeps confidence grounded in real evidence.',
            },
          ],
          practiceTask:
            'Complete the Exit Summary table, clear one remaining unresolved error-log item with a fresh blank-editor solve, and preview tomorrow’s 5-step live coding framework.',
          commonMistakes: [
            'Stopping aptitude/SQL completely once interview prep starts (run light 15m warm-ups instead)',
            'Carrying silence habits from online tests straight into live interviews',
            'Ignoring mental fatigue—ensure steady sleep ahead of mock interview modules',
          ],
          quickRevision: [
            'How does the evaluation rubric change when moving from an OA to a live technical interview?',
            'Which single metric improved most across Module 7?',
          ],
          completionTask:
            'Save your Module 7 Exit Summary and confirm all linked Day 62–68 drills are recorded.',
          resources: [
            { type: 'assessments', label: 'My Assessments', note: 'Confirm all assessment diagnostics are complete.' },
          ],
        },
      ],
    },
    {
      id: 'mod-s07-m08',
      orderIndex: 8,
      title: 'Stage 3: Interview Readiness — Technical Interviews, System Basics & HR Stories',
      dayRange: 'Days 71–80',
      summary:
        'Transition into live verbal engineering: execute the 5-step live coding framework, narrate complexity trade-offs, defend projects and LLD/system basics, build honest STAR stories, research companies, and record your first mock.',
      estimatedMinutes: 640,
      assessmentNote:
        'Checkpoint (Day 80): complete one self-recorded technical + behavioral run featuring live coding narration, one project walkthrough, and two STAR stories.',
      lessons: [
        {
          id: 'lp-s07-d71',
          orderIndex: 71,
          dayNumber: 71,
          title: 'The 5-Step Live Coding Interview Framework',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Run every live coding prompt through Clarify → Brute Force → Optimize → Clean Code → Dry Run while collaborating naturally.',
          explanation:
            'In a live interview, a quiet correct submission often scores lower than a well-narrated near-complete collaboration because reviewers need visible evidence of how you reason. Follow the 5-step framework rigorously: (1) Clarify constraints, edge cases, and return format on a tiny example; (2) Share a simple brute-force baseline; (3) Identify repeated work and confirm the optimal strategy before coding; (4) Write readable, modular code narrating key invariants concisely; and (5) Dry-run with normal + adversarial edge cases before finishing. Think aloud cleanly—share signposts, not frantic self-criticism.',
          keyConcepts: [
            'Step 1–5 sequence prevents rushed syntax errors and misaligned assumptions',
            'Alignment check before typing: "Does this approach sound good to implement?"',
            'Readable structure + brief invariant narration beats unbroken silence or nonstop chatter',
            'Finishing with complexity recap + manual state-table trace',
          ],
          examples: [
            {
              title: 'Signpost Dialogue During a Live Coding Session',
              body: 'Clarify: "Can the input contain negative values or duplicates? Should I return indices or values?" Optimize: "Brute force checks all pairs in O(n^2); caching seen values in a hash map cuts inner lookup to O(1) average using O(n) space—okay if I code that?" Verify: "Let me trace `[3, 3], target = 6` line by line to confirm I don’t pair index 0 with itself."',
              explanation:
                'Short calm checkpoints keep the interviewer engaged as a collaborator rather than a silent grader.',
            },
          ],
          practiceTask:
            'Re-solve Maximum Non-Overlapping Meetings OR Balanced Brackets Validator strictly aloud from scratch using all 5 steps under a 25-minute timer.',
          commonMistakes: [
            'Typing code while the interviewer is still clarifying edge conditions',
            'Apologizing repeatedly or calling yourself "bad at coding" during normal pauses',
            'Leaving the interviewer staring at silence for 10+ minutes without signposting progress',
          ],
          quickRevision: [
            'What single question should you ask right before starting to type code?',
            'Name all five steps of the live coding framework in order.',
          ],
          completionTask:
            'Deliver one full 5-step verbal solve and check off every phase completed cleanly.',
          refLessonId: 'les-pl-framework',
          resources: [
            { type: 'lesson', label: '5-Step Live Coding Interview Framework', refId: 'les-pl-framework' },
            { type: 'problem', label: 'Maximum Non-Overlapping Meetings', refId: 'maximum-non-overlapping-meetings' },
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
          ],
        },
        {
          id: 'lp-s07-d72',
          orderIndex: 72,
          dayNumber: 72,
          title: 'Explaining Trade-Offs & Complexity Out Loud',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Compare competing approaches clearly along time, auxiliary space, worst-case vs average-case guarantees, and maintainability.',
          explanation:
            'Senior engineers never call an algorithm "optimal" in a vacuum—they state *optimal for what constraint*. When asked "can we do better?" or "which approach would you ship?", compare two concrete options cleanly: Hash Map (O(n) average time, O(n) space, handles unsorted input) vs Sorting + Two Pointers (O(n log n) worst-case time, O(1) extra space if in-place allowed, loses original indices), or Trie vs Hash Set for string lookup. Articulating both what you *gain* and what you *give up* proves engineering maturity.',
          keyConcepts: [
            'Balanced trade-off framing: gain vs cost vs constraint condition',
            'Average-case (hash collision caveat) vs worst-case guarantees',
            'Auxiliary space vs input mutation vs output allocation',
            'Readability/maintainability matters when inputs are small (avoiding premature complexity)',
          ],
          examples: [
            {
              title: 'Comparing Two Solutions for Kth Largest Element',
              body: 'Option A (Full Sort): O(n log n) time, O(1)–O(n) space—3 lines, cleanest when `n` is small and one-shot. Option B (Min-Heap of size `k`): O(n log k) time, O(k) space—decisively better when `k << n` or data arrives as an unbounded stream. Option C (Quickselect): O(n) average, O(n^2) worst-case unless randomized pivot—mutates array in-place.',
              explanation:
                'Explaining all three options in 30 seconds shows depth far beyond memorizing one accepted submission.',
            },
          ],
          practiceTask:
            'Write and speak a 30-second trade-off comparison for: (1) Hash Set vs Trie, (2) Top-Down DP vs Bottom-Up DP, and (3) Recursive DFS vs Iterative BFS on large grids.',
          commonMistakes: [
            'Calling Quickselect "always O(n)" without mentioning worst-case pivot degradation',
            'Ignoring recursion stack depth or output list size when asked for space complexity',
            'Picking complex approaches when a simpler one satisfies stated constraints cleanly',
          ],
          quickRevision: [
            'When does sorting + two pointers beat a hash map for finding a pair target?',
            'When does a bounded min-heap beat full sorting for Kth largest?',
          ],
          completionTask:
            'Save your 3 crisp trade-off comparisons (30-second spoken length each).',
          refLessonId: 'les-dsa-bigo',
          resources: [
            { type: 'lesson', label: 'Time & Space Complexity Essentials', refId: 'les-dsa-bigo' },
            { type: 'problem', label: 'Kth Largest Element', refId: 'kth-largest-element' },
          ],
        },
        {
          id: 'lp-s07-d73',
          orderIndex: 73,
          dayNumber: 73,
          title: 'Deep-Dive Project Walkthroughs & Design Decisions',
          lessonType: 'PROJECT',
          estimatedMinutes: 65,
          objective:
            'Prepare crisp architecture-first walkthroughs for your top two resume projects ready for deep follow-up probing on schema, auth, bugs, and limitations.',
          explanation:
            'Resume projects often consume 30–50% of entry-level interviews because they reveal how you actually work beyond puzzles. Prepare a structured 3-minute mental map for your top two projects: user problem & scope, 4–5 box system flow, your exact individual ownership, one hard bug or edge case you solved, one deliberate database/API trade-off, and two honest limitations you would address next. Never read code line-by-line during an opening pitch—invite the interviewer to pick which component to inspect deeply.',
          keyConcepts: [
            'Top-down arc: Problem → Data/Request flow → Hardest technical choice → Outcome & known gap',
            'Strict individual ownership clarity ("I built the booking transaction layer and tests")',
            'Concrete bug story with diagnostic steps and regression test added afterward',
            'Honest limitation framing demonstrates maturity without bluffing',
          ],
          examples: [
            {
              title: 'Follow-Up Defense Card for One Project',
              body: 'Prep 5 likely follow-ups before any call: (1) Why this database over an alternative? (2) Walk through what happens when two users submit simultaneously. (3) How are passwords/tokens handled safely? (4) What is the slowest endpoint and how would you measure + speed it up? (5) If traffic grew 20× tomorrow, which component breaks first?',
              explanation:
                'Drafting honest answers to these 5 questions transforms project interrogation into your strongest interview segment.',
            },
          ],
          practiceTask:
            'Build a 1-page Follow-Up Defense Card (architecture sketch + 5 tough questions answered truthfully) for each of your top 2 Resume v2 projects.',
          commonMistakes: [
            'Explaining folder names and CSS styling while skipping schema, validation, and error handling',
            'Unable to explain code generated or borrowed from docs/templates',
            'Pretending a student project has zero weaknesses or bottlenecks',
          ],
          quickRevision: [
            'What are the five most predictable follow-up probes after a backend/full-stack project overview?',
            'Why should you pause after a 90-second overview instead of delivering a 7-minute monologue?',
          ],
          completionTask:
            'Save Defense Cards for both top projects and practice walking through each aloud in under 3 minutes.',
          resources: [
            { type: 'lesson', label: 'RESTful Vs Non-RESTful Design', refId: 'csf-rest-api-restful-design' },
          ],
        },
        {
          id: 'lp-s07-d74',
          orderIndex: 74,
          dayNumber: 74,
          title: 'OOP & Low-Level Class Design in Interviews',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Translate practical requirements into cohesive, extensible class hierarchies and interfaces during 20-minute entry-level LLD rounds.',
          explanation:
            'Low-level design rounds ask "model a Parking Lot / Splitwise / LRU Cache / Rate Limiter cleanly." Avoid over-engineering abstract factories nobody asked for. Start by listing 3–4 core requirements, naming clean domain entities and value objects, isolating changing rules behind small interfaces (Strategy pattern), picking appropriate underlying data structures (e.g., HashMap + Doubly Linked List for O(1) LRU Cache), and checking one edge/concurrency invariant.',
          keyConcepts: [
            'Minimal viable modeling: clarify 3–4 core flows before sketching classes',
            'Separation of data entities, service coordinators, and pluggable policies/strategies',
            'Clean SOLID rationale: explain *why* extracting an interface eases future change or testing',
            'Naming exact collections + time complexity for core operations',
          ],
          examples: [
            {
              title: 'O(1) LRU Cache Class Design Sketch',
              body: 'Combine `dict[key -> Node]` for O(1) lookup with a sentinel-headed/tailed Doubly Linked List storing recency order (head.next = most recent, tail.prev = least recent). `get(k)` moves node to front; `put(k, v)` inserts/updates at front and evicts `tail.prev` when `len > capacity`. Dummy `head`/`tail` eliminate every null-boundary branch.',
              explanation:
                'Explaining *why* singly linked lists fail (cannot delete a middle node or tail in O(1) without its predecessor!) seals the answer.',
            },
          ],
          practiceTask:
            'Design class responsibilities, core fields, method signatures, and data structures for an LRU Cache AND an Elevator or Notification Service inside 35 minutes on paper.',
          commonMistakes: [
            'Drawing 12 empty classes with zero clear method contracts or data structures',
            'Suggesting a singly linked list or array for O(1) middle eviction in LRU Cache',
            'Ignoring edge cases like `capacity == 0` or updating an existing key in `put()`',
          ],
          quickRevision: [
            'Why does an LRU Cache require a *doubly* linked list instead of a singly linked list?',
            'What benefit do dummy `head` and `tail` sentinels add?',
          ],
          completionTask:
            'Complete your LRU Cache and Notification Service class sketches and explain the eviction/dispatch flow aloud.',
          refLessonId: 'les-oop-solid',
          resources: [
            { type: 'lesson', label: 'The Four OOP Pillars & SOLID', refId: 'les-oop-solid' },
            { type: 'lesson', label: 'Abstract Classes Guide', refId: 'csf-oops-abstract-classes' },
          ],
        },
        {
          id: 'lp-s07-d75',
          orderIndex: 75,
          dayNumber: 75,
          title: 'Entry-Level System Design Conversations',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Structure junior system design prompts cleanly: requirements → back-of-the-envelope scale → API & schema → core flow → bottlenecks.',
          explanation:
            'Freshers are rarely expected to architect global multi-region infrastructure, yet interviewers love watching whether you can structure an open-ended scaling conversation logically. Use a calm 5-step arc: (1) Clarify functional scope + rough read/write ratio, (2) Sketch core REST API endpoints & relational/document schema, (3) Draw the simple single-region architecture (Client → LB → Stateless API → DB), (4) Trace read and write paths, and (5) Evolve bottlenecks deliberately—adding indexes, caching, CDN, async queues, or partitioning *only* when a concrete bottleneck demands it.',
          keyConcepts: [
            'Start simple, evolve on bottlenecks (single Postgres before premature sharding)',
            'Rough capacity sanity math: requests/sec (`1M req/day ≈ 12 req/sec avg`, peak `3–5×`)',
            'Core building blocks: Load Balancer, Stateless App Servers, DB Replication, Cache-Aside, Async Queue',
            'Trade-off framing: consistency vs availability, latency vs freshness, cost vs simplicity',
          ],
          examples: [
            {
              title: 'Quick Read-Heavy Scaling Evolution (Paste / Link Service)',
              body: 'Step 1: `POST /links` writes unique short code + long URL; `GET /:code` returns `302` redirect (or `301` noting browser caching hides analytics). Step 2: 100:1 read-to-write ratio → add unique index on `short_code` + cache-aside Redis for hot links. Step 3: async event queue logs click counts in batches so redirects stay sub-10 ms and writes never choke the primary table.',
              explanation:
                'Every component introduced directly solves a stated read/write bottleneck with zero buzzword bloat.',
            },
          ],
          practiceTask:
            'Walk through a 10-minute whiteboard sketch for either a Notification Service OR Pastebin/Snippet Sharer following all 5 steps aloud.',
          commonMistakes: [
            'Dumping load balancers, sharding, and queues on slide one before defining a single API endpoint or schema',
            'Forgetting rough read/write ratio estimates before choosing caching or indexing strategy',
            'Choosing `301 Permanent Redirect` when the prompt requires counting every click accurately on the server',
          ],
          quickRevision: [
            'Approximately how many requests per second is `864,000` requests per day (average)?',
            'Why does `301` vs `302` redirect matter for click analytics on a URL shortener?',
          ],
          completionTask:
            'Save your 1-page 5-step architecture sketch with one explicit scaling trade-off.',
          refLessonId: 'les-sd-scale',
          resources: [
            { type: 'lesson', label: 'Load Balancing, Caching & Async Queues', refId: 'les-sd-scale' },
            { type: 'lesson', label: 'System Design Interview Tips', refId: 'csf-system-design-interview-tips' },
          ],
        },
        {
          id: 'lp-s07-d76',
          orderIndex: 76,
          dayNumber: 76,
          title: 'SQL & Language Trivia Interviews',
          lessonType: 'REVISION',
          estimatedMinutes: 55,
          objective:
            'Deliver accurate, concise answers to rapid-fire SQL nuances and primary-language runtime internals without bluffing.',
          explanation:
            'Technical screens often spend the last 10 minutes firing short, sharp language and SQL sanity checks: `DELETE` vs `TRUNCATE` vs `DROP`, `UNION` vs `UNION ALL`, `WHERE` vs `HAVING`, `INNER` vs `LEFT JOIN` counts, plus runtime questions like JVM memory regions (Heap, Stack, Metaspace), garbage collection reachability, pass-by-value semantics, and mutable default traps. Answer crisply with one concrete behavioral consequence for each comparison—and if you genuinely do not recall an obscure flag, say so honestly and reason from first principles.',
          keyConcepts: [
            'SQL distinctions: `DELETE` (DML, row-wise, WHERE, rollbackable) vs `TRUNCATE` (DDL, resets table) vs `DROP` (removes schema)',
            '`UNION` (deduplicates, extra sort/hash cost) vs `UNION ALL` (keeps duplicates, faster)',
            'Runtime fluency: JDK vs JRE vs JVM, Heap vs Stack vs Metaspace, GC roots & memory leaks',
            'Integrity rule: never invent syntax or pretend to know a feature—reason transparently',
          ],
          examples: [
            {
              title: 'Crisp SQL & JVM Comparison Answers',
              body: '`UNION` vs `UNION ALL`: `UNION ALL` concatenates both result sets directly in O(n); `UNION` additionally sorts or hashes to remove duplicate rows—use `UNION ALL` when duplicates are impossible or desired. JDK vs JRE vs JVM: JVM executes bytecode per platform; JRE bundles JVM + runtime core libraries; JDK adds compiler (`javac`) and developer tools on top of JRE.',
              explanation:
                'Two crisp sentences with exact behavioral cost beat meandering guesses every time.',
            },
          ],
          practiceTask:
            'Answer 10 rapid-fire prompts aloud (5 SQL comparisons + 5 primary-language runtime internals), flagging any answer that took over 10 seconds to tighten.',
          commonMistakes: [
            'Calling `TRUNCATE` identical to `DELETE` (misses DDL/rollback differences and triggers)',
            'Confusing JDK, JRE, and JVM layers or claiming Python/Java pass objects "by reference"',
            'Bluffing an uncertain detail instead of stating what you know and how you would verify',
          ],
          quickRevision: [
            'When should you prefer `UNION ALL` over `UNION`?',
            'State the exact containment relationship among JDK, JRE, and JVM.',
          ],
          completionTask:
            'Save a 10-row quick-recall card pairing 5 SQL distinctions and 5 runtime mechanics in your primary language.',
          refLessonId: 'les-java-jvm',
          resources: [
            { type: 'lesson', label: 'JDK vs JRE vs JVM & Memory Areas', refId: 'les-java-jvm' },
            { type: 'lesson', label: 'Views, Stored Procedures & Triggers', refId: 'csf-dbms-views-procedures-triggers' },
          ],
        },
        {
          id: 'lp-s07-d77',
          orderIndex: 77,
          dayNumber: 77,
          title: 'Behavioral Foundations: The STAR Reflection Method',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Build structured, truthful behavioral anchor cards using Situation, Task, Action, and Result without relying on fake scripts.',
          explanation:
            'HR and hiring-manager rounds evaluate whether you will be reliable, coachable, honest, and effective inside a team. Rather than memorizing canned answers off the internet—which interviewers detect within ten seconds—organize your *own* real academic, club, project, or internship moments into STAR bullet cards: short **Situation** context (15%), your exact **Task** (10%), specific **Actions** you personally took (60%), and observable **Result** + takeaway (15%). Bullet cards keep answers truthful, warm, and adaptable to unexpected follow-up twists.',
          keyConcepts: [
            'Balanced pacing: majority of speaking time stays inside *your* concrete Actions',
            'Anchor cards (4–6 bullets) beat memorized paragraphs that break on interruption',
            'Authentic campus/project examples beat invented corporate fiction',
            'Closing with one reflective lesson turns even small projects into growth signals',
          ],
          examples: [
            {
              title: 'STAR Card Breakdown: Stepping Up on a Late Module',
              body: 'S: Two days before our database project demo, a teammate fell ill leaving the reporting SQL module incomplete. T: I needed to deliver accurate summary views without breaking the completed auth endpoints. A: I triaged the 3 essential demo queries first, wrote them using CTEs tested on seeded edge cases (NULL phones, zero-offer branches), paired briefly with the teammate who owned the frontend to wire exact JSON keys, and skipped optional PDF export. R: Demo queries passed faculty checks accurately with zero errors, and we documented setup steps cleanly so the teammate caught up smoothly afterward.',
              explanation:
                'Modest, completely believable, technically grounded, and highlights composure, empathy, and scope prioritization.',
            },
          ],
          practiceTask:
            'Draft 3 STAR bullet cards from your own real experiences covering: (1) tough technical debugging, (2) deadline/scope prioritization, and (3) teamwork or helping a peer.',
          commonMistakes: [
            'Memorizing word-for-word templates from peers or blogs so every candidate sounds identical',
            'Using "we" exclusively so the interviewer cannot isolate your personal contribution',
            'Leaving out the Result and lesson learned completely',
          ],
          quickRevision: [
            'Why do interviewers quickly notice copied/memorized behavioral scripts?',
            'Roughly what share of a 2-minute STAR answer belongs to Situation vs Action?',
          ],
          completionTask:
            'Save your first 3 personal STAR bullet cards and time each aloud under 120 seconds.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Review HR interview themes and STAR guidance.' },
          ],
        },
        {
          id: 'lp-s07-d78',
          orderIndex: 78,
          dayNumber: 78,
          title: 'Preparing Honest Stories: Conflict, Failure & Ownership',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Complete a balanced 6-story bank addressing tough prompts: disagreement, real mistake, ambiguity, critical feedback, and ownership.',
          explanation:
            'Tough HR questions check emotional maturity: how you behave when things go sideways rather than when everything succeeds. Build three additional honest anchor cards today: a respectful technical disagreement settled via objective trade-offs, a real mistake you owned cleanly (plus the permanent habit/safeguard you adopted afterward), and an ambiguous goal you decomposed into small validated steps. Pair these with an honest growth area—never clichés like "I work too hard"—and the concrete system you use to manage it today.',
          keyConcepts: [
            'Conflict: represent the peer’s concern fairly, resolve with objective criteria, preserve trust',
            'Failure: own your share explicitly, repair fast, show durable preventative habit',
            'Weakness honesty: real developing skill + active coping habit (zero disguised brags)',
            'Ownership: stepping up on gaps, docs, testing, or broken flows without waiting to be told',
          ],
          examples: [
            {
              title: 'Honest Growth-Area Framing',
              body: 'Weak cliché: "My weakness is I am a perfectionist." Honest engineering answer: "Earlier in projects I sometimes delayed asking for feedback until code felt polished, which led to late rework once on a schema layout. Now I share a rough 10-line contract or diagram after the first two hours so mismatches surface cheaply."',
              explanation:
                'Demonstrates self-awareness, coachability, and a real working fix instead of vanity.',
            },
          ],
          practiceTask:
            'Add Conflict, Mistake/Failure, and Ambiguity/Learning-Agility STAR cards to your Day 77 bank (6 total), plus a 3-sentence honest growth-area reflection.',
          commonMistakes: [
            'Painting teammates negatively to make yourself look heroic in conflict stories',
            'Refusing to name a real flaw or technical error',
            'Ending a failure story before describing the preventative safeguard you now practice',
          ],
          quickRevision: [
            'Why is "I am a perfectionist" usually scored negatively in HR interviews?',
            'What must always follow acknowledging a mistake inside a failure STAR story?',
          ],
          completionTask:
            'Complete all 6 personal STAR anchor cards and verify each maps to a distinct real memory.',
          resources: [
            { type: 'placement', label: 'Placement Prep Behavioral Topics', note: 'Cross-check core behavioral prompts against your 6 cards.' },
          ],
        },
        {
          id: 'lp-s07-d79',
          orderIndex: 79,
          dayNumber: 79,
          title: 'Company Research, Role Fit & Questions for Interviewers',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Conduct focused 20-minute company research before each application or interview so motivation answers and closing questions feel specific and informed.',
          explanation:
            'Standing out in final rounds rarely needs theatrical charm—simply showing you actually read the role description and understand what product problems the team solves separates you from generic applicants. Spend 20 focused minutes before any interview checking: core product/users, primary technical domain, role expectations (backend, full-stack, data, embedded), and recent public engineering notes or changelogs. Connect 2 concrete dots to your own work, and prepare 4 thoughtful questions covering onboarding success, review culture, and real team challenges.',
          keyConcepts: [
            '20-minute research brief: Product/Customer → Tech stack/domain → Role expectations → Team question',
            'Evidence-linked motivation: tie their real domain directly to projects you already built',
            'Smart reverse-interviewing: test mentorship, code-review quality, and first-90-day clarity',
            'Avoid asking basics answered directly on the homepage or job post',
          ],
          examples: [
            {
              title: 'Tailored "Why Us?" vs Generic Flattery',
              body: 'Generic: "I want to join a prestigious global innovator where I can learn." Tailored: "Your role emphasizes reliable billing workflows and SQL reporting. Working on transactional slot booking and query indexing last semester showed me I enjoy correctness-heavy backend problems far more than static UI work, so contributing to your ledger/API team fits both what I have practiced and where I want to deepen next."',
              explanation:
                'Specific, grounded, realistic, and proves mutual role fit rather than blind spray-and-pray applying.',
            },
          ],
          practiceTask:
            'Pick 2 real job postings or target companies and prepare a 20-minute Research Brief for each including 2 role-fit links and 4 tailored questions to ask interviewers.',
          commonMistakes: [
            'Reading identical copy-pasted "Why this company?" notes into completely different roles',
            'Closing an interview with "No, I have no questions" instead of checking team fit',
            'Asking overly blunt pay/leave questions as your very first question in a technical round',
          ],
          quickRevision: [
            'What four details belong inside a 20-minute pre-interview company brief?',
            'Give two closing questions that reveal whether a team mentors junior engineers well.',
          ],
          completionTask:
            'Save two completed 20-minute Company Research Briefs with 4 tailored questions each.',
          resources: [
            { type: 'placement', label: 'Placement Prep Section', note: 'Pair target role research with topic focus areas.' },
          ],
        },
        {
          id: 'lp-s07-d80',
          orderIndex: 80,
          dayNumber: 80,
          title: 'Mock Technical & Behavioral Self-Recording',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 65,
          objective:
            'Record a realistic 35-minute mini-mock combining intro, project walkthrough, live coding narration, and 2 STAR prompts, then critique objective playback cues.',
          explanation:
            'You never notice rushed speech, eyes locked downward, buried headlines, or silent typing pauses until you actually watch or listen back to yourself. Treat Day 80 as a low-stakes dress rehearsal before full simulations on Days 81–82. Hit record for 35 uninterrupted minutes covering: (1) 90-second intro, (2) 3-minute project overview + 1 trade-off defense, (3) 20-minute aloud solve of an unseen or cold problem, and (4) 2 random STAR cards. Grade strictly from playback evidence—zero harsh self-judgment, purely observable tweaks.',
          keyConcepts: [
            'Playback audits catch filler loops, rushing, buried headlines, and silent gaps immediately',
            'Camera framing, lighting, clear mic level, and eye contact with lens (not own corner tile)',
            'Separating delivery polish from technical accuracy',
            'Picking strictly top 2 adjustments ahead of Days 81–82 full mocks',
          ],
          examples: [
            {
              title: 'Quick Playback Tally Sheet',
              body: 'Intro length: ___s (target 60–90s). Longest silent gap during coding: ___s (target <45s). Filler bursts ("um/like/basically"): low / mod / high. Did I dry-run before declaring done? Y/N. STAR card duration: ___s / ___s (target 90–120s). Top 2 tweaks for tomorrow: ___.',
              explanation:
                'Objective counts replace vague feelings like "I sounded bad" with easy fixable levers.',
            },
          ],
          practiceTask:
            'Record the full 35-minute mini-mock on phone or laptop, review 10 key minutes of playback with the tally sheet, and log your top 2 delivery adjustments.',
          commonMistakes: [
            'Restarting the recording five times seeking perfection instead of finishing one honest take',
            'Skipping playback review because hearing your own voice feels awkward',
            'Writing down 12 flaws instead of selecting the top 2 highest-impact adjustments',
          ],
          quickRevision: [
            'What single verbal or pacing habit surprised you most during playback?',
            'Which two concrete tweaks will you apply immediately in Day 81’s full mock?',
          ],
          completionTask:
            'Complete the 35-minute recording, save your Playback Tally Sheet, and finish Module 8.',
          resources: [
            { type: 'problem', label: 'Implement Prefix Tree (Trie)', refId: 'implement-prefix-tree' },
            { type: 'assessments', label: 'My Assessments', note: 'Track rehearsal completion ahead of full mocks.' },
          ],
        },
      ],
    },
    {
      id: 'mod-s07-m09',
      orderIndex: 9,
      title: 'Stage 3: Interview Readiness — Full Mocks, Resume Finalization & Placement Execution',
      dayRange: 'Days 81–90',
      summary:
        'Execute full-length technical and HR simulations, repair final gaps, audit resume and GitHub assets, manage applications ethically, understand offers, polish GD/communication, and finish with a Day-90 capstone readiness audit.',
      estimatedMinutes: 645,
      assessmentNote:
        'Day-90 Capstone Audit: complete both full mocks, finalize Resume & GitHub audit, verify application tracker and offer literacy checklist, and record your Day 2 → 30 → 60 → 90 growth arc.',
      lessons: [
        {
          id: 'lp-s07-d81',
          orderIndex: 81,
          dayNumber: 81,
          title: 'Full-Length Mock Interview Simulation 1: Coding + CS',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 75,
          objective:
            'Execute an authentic 60-minute technical mock blending live coding, SQL query writing, and rapid-fire OOP/DBMS/OS/CN questioning.',
          explanation:
            'Full-length mocks mimic real fatigue, topic transitions, and live pressure without safety nets. Run 60 continuous minutes with a peer, mentor, or strict solo camera timer: 30 minutes solving one medium DSA problem using the complete 5-step loop (clarify, brute force, optimize, code, dry run), 12 minutes writing and explaining one window-function SQL query, and 18 minutes answering interleaved OOP, DBMS, OS, and Networking prompts with follow-ups. Spend the final 15 minutes logging a concrete 5-axis rubric scorecard.',
          keyConcepts: [
            'Full stamina test: coding → declarative SQL → Core CS oral reasoning with zero breaks',
            'Strict no-hints / no-search realism',
            'Five-axis rubric (1–4): Problem Solving, Code/SQL Hygiene, CS Accuracy, Communication, Edge Testing',
            'Timestamped evidence notes for every score below 4',
          ],
          examples: [
            {
              title: 'Full Mock 1 Blueprint (60 Minutes)',
              body: '0–30m: Generate Power Set OR Kth Largest Element (5-step aloud loop). 30–42m: SQL Sandbox — Top Scorer Per Branch (DENSE_RANK) + oral tie check. 42–60m: 6 Core CS questions (SOLID example, 3NF vs BCNF, MVCC/isolation, B+ tree range scan, deadlock lock ordering, TLS hybrid crypto).',
              explanation:
                'Scoring all three disciplines together reflects real product and campus SDE round-one loops.',
            },
          ],
          practiceTask:
            'Complete Full Mock 1 strictly timed with zero notes, then write your 5-axis rubric scorecard citing specific timestamps or missed edge cases.',
          commonMistakes: [
            'Using hints early instead of practicing 60-second calm recovery moves',
            'Forgetting SQL logical order or tie semantics when rushing between DSA and SQL',
            'Leaving zero buffer time for written post-mock feedback',
          ],
          quickRevision: [
            'Which single segment (DSA, SQL, or Core CS) dipped lowest during Full Mock 1?',
            'Did you execute your full Day 80 playback adjustments consistently under pressure?',
          ],
          completionTask:
            'Save your Full Mock 1 5-axis scorecard with top 2 concrete technical fixes.',
          resources: [
            { type: 'problem', label: 'Generate Power Set', refId: 'generate-power-set' },
            { type: 'problem', label: 'Kth Largest Element', refId: 'kth-largest-element' },
            { type: 'sql', label: 'Top Scorer Per Branch', refId: 'sql-window-rank' },
          ],
        },
        {
          id: 'lp-s07-d82',
          orderIndex: 82,
          dayNumber: 82,
          title: 'Full-Length Mock Interview Simulation 2: Project + HR',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 70,
          objective:
            'Simulate a 50-minute hiring-manager & HR loop evaluating architecture defense, trade-off honesty, behavioral depth, and reverse-interview questions.',
          explanation:
            'Round 2 and HR loops frequently decide final offers between two candidates with identical coding scores. Run an uninterrupted 50-minute conversation (peer/mentor or recorded solo): 5 min intro + motivation, 20 min deep architecture walkthrough & 5-layer follow-up interrogation on one Resume v2 project, 20 min randomized behavioral STAR questions with probing follow-ups ("what would you change?"), and 5 min asking your tailored closing questions. Grade honesty, action clarity, conciseness, and composure.',
          keyConcepts: [
            'Bridging technical depth (project trade-offs) smoothly into human collaboration (STAR)',
            'Resilience under probing ("why not NoSQL?", "what specifically did YOU write?")',
            'No answer exceeding ~2 minutes before checking in with the interviewer',
            'Composed closing questions evaluating team mentorship and expectations',
          ],
          examples: [
            {
              title: 'Full Mock 2 Prompt Flow (50 Minutes)',
              body: '0–5m: Authentic 3-beat intro + why this role. 5–25m: Top project walkthrough + schema/concurrency/bug/scaling interrogation. 25–45m: 5 randomized STAR prompts (deadline, conflict, real mistake, ambiguity, feedback). 45–50m: Ask 3 tailored reverse-interview questions.',
              explanation:
                'Mixing project rigor with behavioral honesty mirrors realistic hiring-manager evaluations.',
            },
          ],
          practiceTask:
            'Run Full Mock 2 uninterrupted, then grade every section (1–4) on Clarity, Honesty, Technical Rigor, Timing, and Ownership.',
          commonMistakes: [
            'Getting defensive when probed on project shortcuts instead of acknowledging trade-offs calmly',
            'Reusing the exact same project incident for every single HR prompt',
            'Running past 3 minutes per answer and starving the closing Q&A',
          ],
          quickRevision: [
            'Which follow-up probe during your project defense exposed the biggest gap?',
            'Were all 5 behavioral answers distinct, honest, and under 2 minutes?',
          ],
          completionTask:
            'Save your Full Mock 2 scorecard plus top 2 narrative/behavioral adjustments.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Double-check HR and project readiness checklist.' },
          ],
        },
        {
          id: 'lp-s07-d83',
          orderIndex: 83,
          dayNumber: 83,
          title: 'Feedback Synthesis & Targeted Weak-Area Repair',
          lessonType: 'REVISION',
          estimatedMinutes: 65,
          objective:
            'Convert Mock 1 and Mock 2 feedback into focused, surgical repairs—fixing highest-leverage gaps without scattering attention.',
          explanation:
            'Attempting to "review everything again" in the final week creates anxiety and shallow skimming. Instead, pool the exact findings from Day 81 and Day 82 into a ruthless top-3 priority queue: spend ~20 minutes drilling each concrete gap cleanly (re-implementing a weak pattern cold, tightening one shaky DBMS/OS explanation, or sharpening a soft project trade-off defense). Verify each repair with one quick mini-check rather than passive rereading.',
          keyConcepts: [
            'Pareto focus: closing top 3 mock defects yields more lift than skimming 30 mastered chapters',
            'Active verification check for every single repaired item',
            'Distinguishing one-time fatigue slips from genuine knowledge gaps',
            'Pruning already-green notes so final-week revision stays tiny and sharp',
          ],
          examples: [
            {
              title: 'Three-Slot Surgical Repair Plan',
              body: 'Slot 1 (Technical — 20m): Re-code Search in Rotated Sorted Array + trace length-2 edge `[3,1]`. Slot 2 (Core CS — 20m): Re-draw isolation anomalies table + practice 60s MVCC summary. Slot 3 (Project/HR — 20m): Tighten JWT revocation trade-off answer + rewrite Weak Result line on Conflict STAR card.',
              explanation:
                'Sixty focused minutes turns mock feedback into permanent gains before live drives start.',
            },
          ],
          practiceTask:
            'Select your exact top 3 defects from Days 81–82 and complete all three 20-minute surgical repair drills with one verifiable pass per slot.',
          commonMistakes: [
            'Opening 10 browser tabs of random new hard problems instead of closing known gaps',
            'Marking a topic "repaired" just because you read a summary without re-testing aloud or in code',
            'Neglecting communication/STAR fixes in favor of coding tweaks only',
          ],
          quickRevision: [
            'List the exact 3 defects you repaired today and how you verified each fix.',
            'Which note page can you officially archive because you have mastered it consistently?',
          ],
          completionTask:
            'Complete all 3 surgical repair slots and log verification results.',
          resources: [
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
          ],
        },
        {
          id: 'lp-s07-d84',
          orderIndex: 84,
          dayNumber: 84,
          title: 'Resume & GitHub Final Audit Before Applications',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective:
            'Perform a strict pre-flight quality audit across Resume PDF, GitHub repos, live demo URLs, and contact details so zero preventable friction blocks shortlisting.',
          explanation:
            'Broken GitHub links, outdated email typos, private repositories, or a PDF named `new_resume_FINAL(3).pdf` silently sink great candidates at screening. Run a cold stranger test: open your resume in an incognito browser, click *every* link, confirm public repos have crisp READMEs and zero committed secrets, check PDF text extraction order, verify consistent dates/GPA/phone/filename (`Firstname_Lastname_SDE_Resume.pdf`), and ensure your pinned demo apps actually wake up without 500 errors.',
          keyConcepts: [
            'Incognito stranger test: confirm repos are public, links resolve, demos load cleanly',
            'Filename hygiene: `Firstname_Lastname_Role.pdf` (single page, <1 MB, crisp selectable text)',
            'Cross-consistency: dates, titles, and tech stacks match cleanly between resume and GitHub',
            'Zero stale secrets, unpolished placeholder text, or broken image embeds',
          ],
          examples: [
            {
              title: '10-Point Final Submission Checklist',
              body: '[1] 1-page single-column selectable PDF. [2] Professional filename. [3] Email + phone verified. [4] GitHub/portfolio links open in incognito. [5] Zero typos (read aloud backward). [6] Every bullet defensible for 2+ min. [7] Zero secrets/node_modules in repos. [8] README setup tested fresh. [9] Consistent verb tenses. [10] No fake percentages/skill bars.',
              explanation:
                'Running this 10-point sweep once saves countless missed recruiter callbacks.',
            },
          ],
          practiceTask:
            'Execute every item of the 10-point pre-flight audit on `Resume_v2.pdf` and all pinned GitHub repos; fix any broken link or formatting flaw immediately and lock `Final_Resume.pdf`.',
          commonMistakes: [
            'Linking a private repository or localhost URL on a public resume',
            'Exporting Canva/image PDFs where text cannot be selected or parsed by ATS tools',
            'Leaving inconsistent graduation years or duplicate bullet typos',
          ],
          quickRevision: [
            'Why should every resume link be tested inside an incognito/logged-out browser tab?',
            'What filename format should your final exported PDF follow?',
          ],
          completionTask:
            'Archive your audited `Firstname_Lastname_Resume.pdf` and check off all 10 audit items.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Confirm application readiness before active drives.' },
          ],
        },
        {
          id: 'lp-s07-d85',
          orderIndex: 85,
          dayNumber: 85,
          title: 'Placement Strategy: Campus, Off-Campus & Application Tracker',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Build an organized, sustainable application workflow balancing campus drives, targeted off-campus applications, referrals, and honest follow-ups.',
          explanation:
            'Sending 200 blind copy-paste applications drains energy and yields minimal response; pairing campus drives with a disciplined weekly pipeline of targeted off-campus applications produces far steadier momentum. Track every application in one simple sheet (Company, Role, Channel, Resume Variant, Date Applied, OA/Interview Stage, Next Action, Post-Round Notes). Request referrals politely and concisely—state the exact role link, 2 lines of relevant evidence, and an easy out—without spamming strangers or feeling entitled to replies.',
          keyConcepts: [
            'Balanced pipeline: campus drives + role-matched off-campus apps + concise warm referrals',
            'Centralized tracker avoids missed OA deadlines and duplicate applications',
            'Respectful referral etiquette: role ID + 2-line proof + resume link + zero nagging',
            'Healthy batch cadence: maintain daily 45-min prep even during active hiring weeks',
          ],
          examples: [
            {
              title: 'Concise 4-Line Referral Request Note',
              body: 'Subject: Referral inquiry — Junior Backend Engineer (Role #1234). "Hi [Name], I noticed your team is hiring a Junior Backend Engineer ([link]). I am a final-year CS student focused on Python/PostgreSQL APIs—recently built a tested lab-booking service handling conflict-free slot transactions ([GitHub link]). If my background looks relevant, would you feel comfortable referring me? Totally fine if busy—thanks for reading!"',
              explanation:
                'Short, verifiable, respectful of their time, and immediately gives the referrer context to say yes or pass gracefully.',
            },
          ],
          practiceTask:
            'Create your Application Tracker (columns above) and populate your first 5 target companies/roles (campus or off-campus) with realistic role links and tailored resume notes.',
          commonMistakes: [
            'Sending bare "please refer me sir" messages with zero job ID, resume, or relevant background',
            'Missing OA expiration windows because emails were buried without a tracker',
            'Dropping all revision the day applications open and getting caught rusty in Round 1',
          ],
          quickRevision: [
            'What three concrete details must accompany any respectful referral request?',
            'Why should you log interview dates and notes inside one tracker even for rejected applications?',
          ],
          completionTask:
            'Save your populated Application Tracker with 5 verified target roles and a 4-line polite referral template.',
          resources: [
            { type: 'blogs', label: 'Launchpad Blogs', note: 'Keep sharpening technical writing and role discovery habits.' },
          ],
        },
        {
          id: 'lp-s07-d86',
          orderIndex: 86,
          dayNumber: 86,
          title: 'Ethical Offers, Compensation Literacy & Professional Emails',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Read offer letters accurately (base vs variable vs ESOPs vs bond terms) and communicate scheduling, negotiation, and accept/decline decisions professionally.',
          explanation:
            'When offers arrive, headline CTC numbers rarely match monthly take-home pay. Read every offer clause carefully: separate fixed annual base salary, performance bonus/variable pay, joining bonus (check clawback period), equity/ESOP vesting schedules (4-year vest / 1-year cliff), taxes/deductions, probation terms, location, and any service agreement/bond obligations. Always handle scheduling, clarifications, and offer accept/decline emails promptly, politely, and in writing—reputation travels fast inside small engineering communities.',
          keyConcepts: [
            'CTC breakdown: Fixed Base + Variable/Bonus + Equity (vesting, illiquidity) + Benefits/One-time items',
            'Contract literacy: notice period, clawback clauses, non-compete/IP assignment, location terms',
            'Respectful communication: confirm interviews clearly, ask clarification questions neutrally, reply before deadlines',
            'Ethical commitment: avoid ghosting or reneging casually after formally accepting an offer',
          ],
          examples: [
            {
              title: 'Reading Two Offers Beyond Headline CTC',
              body: 'Offer A: "12 LPA" = 7 LPA fixed base + 2 LPA performance variable + 3 LPA vested over 4 years (0.75/yr equity, illiquid) + 18-month bond. Offer B: "10.5 LPA" = 9.5 LPA fixed base + 1 LPA variable, zero bond, strong engineering mentorship. Monthly cash flow and career flexibility differ starkly from headline CTC.',
              explanation:
                'Always evaluate fixed cash, growth/learning quality, contract flexibility, and team engineering rigor together.',
            },
          ],
          practiceTask:
            'Draft a 5-point Offer Review Worksheet and write two short professional email drafts: (1) politely asking 3 clarifying questions on an offer letter, and (2) gratefully declining a role you chose not to join.',
          commonMistakes: [
            'Comparing offers strictly by headline CTC without reading fixed base, variable, and vesting terms',
            'Ghosting recruiters on scheduled interviews or declining via silence instead of a courteous email',
            'Signing complex service bonds without understanding exit penalties or notice requirements',
          ],
          quickRevision: [
            'Name three components that make headline CTC look larger than monthly fixed take-home pay.',
            'What does a "4-year vesting with 1-year cliff" mean if someone leaves after 10 months?',
          ],
          completionTask:
            'Save your Offer Review Worksheet and both professional email templates.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Keep career logistics organized alongside technical prep.' },
          ],
        },
        {
          id: 'lp-s07-d87',
          orderIndex: 87,
          dayNumber: 87,
          title: 'Group Discussion & Technical Communication Poise',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Contribute constructively inside campus Group Discussions (GDs) and multi-panel technical debates using structured points, active listening, and synthesis.',
          explanation:
            'Many campus drives still run Group Discussions or panel brainstorming rounds to check clarity under social pressure. Winning a GD is *not* about speaking loudest or cutting peers off—evaluators deduct heavily for aggression and reward balanced contribution: concise structured points (Claim → Reason → Real example), inviting quieter voices cleanly, building on peers’ valid points while disagreeing respectfully with data, and summarizing consensus at the close without hijacking the floor.',
          keyConcepts: [
            'Quality over volume: 3 crisp, well-reasoned entries beat talking over everyone 12 times',
            'PREP frame: Point → Reason → Example → Tie-back to prompt',
            'Disagreeing with ideas without attacking speakers ("I see the speed benefit; my concern is cost because...")',
            'Balanced synthesis: summarizing both trade-off sides neutrally near minute 12',
          ],
          examples: [
            {
              title: 'Constructive Pivot Inside a Tech GD',
              body: 'Topic: "Should AI coding assistants replace introductory CS assignments?" Instead of declaring "Yes!" or "No!", use PREP: "I’d split the question by learning stage (Point). Beginners need core mental models—pointers, complexity, debugging—that stick only when written firsthand (Reason). Just like calculators enter math after arithmetic fluency, structured labs can stay manual early while later capstone courses integrate assistants with strict verification and tests (Example/Synthesis)."',
              explanation:
                'Nuanced, balanced, grounded in an everyday analogy, and advances the group conversation productively.',
            },
          ],
          practiceTask:
            'Pick 2 tech/career GD topics (e.g., open-source vs proprietary software; remote vs hybrid onboarding for junior devs). Write 3 PREP bullet points (1 pro, 1 con, 1 balanced synthesis) and speak a 45-second opening + 30-second summary aloud for each.',
          commonMistakes: [
            'Interrupting peers aggressively to grab airtime (triggers instant teamwork penalties)',
            'Repeating a point someone just made using slightly different filler words',
            'Taking an extreme one-sided stance incapable of acknowledging trade-offs',
          ],
          quickRevision: [
            'What do the four letters in PREP stand for?',
            'How can you enter a noisy GD gracefully without shouting over another speaker?',
          ],
          completionTask:
            'Save your 2 GD PREP sheets and practice both 45-second openings aloud.',
          resources: [
            { type: 'blogs', label: 'Engineering Blogs', note: 'Practice framing balanced technical opinions clearly.' },
          ],
        },
        {
          id: 'lp-s07-d88',
          orderIndex: 88,
          dayNumber: 88,
          title: 'Final Mixed Revision: High-Frequency DSA, SQL & Core CS',
          lessonType: 'REVISION',
          estimatedMinutes: 65,
          objective:
            'Refresh your distilled personal cheat cards across all high-frequency DSA patterns, SQL idioms, Core CS invariants, and aptitude shortcuts without cramming novelty.',
          explanation:
            'Today replaces thick textbooks with rapid active recall over the compact artifacts you built across 87 days: your Module 4 & 5 pattern cues, Adversarial Edge-Case Card, 16-exercise SQL mental patterns (especially anti-join, CTEs, `DENSE_RANK`, `LAG`, `ROW_NUMBER`), Core CS 4-subject one-liners, and 6 STAR anchor cards. Walk through each sheet asking "why?" rather than skimming lines passively—if one card feels fuzzy, do a crisp 5-minute drill and move on.',
          keyConcepts: [
            'Recall-first sweep across your own distilled notes (zero brand-new hard rabbit holes)',
            'Pattern cue verification: linear window vs binary search vs heap vs graph BFS vs 1D DP',
            'SQL safety sweep: NULLs, join fan-out, window tie behavior, logical execution order',
            'Core CS crisp definitions: ACID/MVCC, B+ trees, paging/deadlocks, TLS/REST, SOLID',
          ],
          examples: [
            {
              title: '1-Hour Active Recall Sweep Split',
              body: '0–20m: Name time/space/cue/edge case for 8 DSA patterns aloud. 20–35m: Recite SQL anti-join, `DENSE_RANK` vs `RANK`, `LAG` default, and `GROUP BY`/`HAVING`. 35–50m: Answer 12 Core CS one-liners. 50–60m: Glancing check of 6 STAR titles + project defense trade-offs.',
              explanation:
                'Consolidating all pillars in one brisk hour proves everything sits cleanly within easy reach.',
            },
          ],
          practiceTask:
            'Execute the 60-minute Active Recall Sweep strictly aloud, marking any card needing a final 5-minute glance tomorrow morning.',
          commonMistakes: [
            'Opening brand-new intimidating topics on Day 88 and eroding confidence',
            'Reading notes silently instead of testing blank-page or spoken recall',
            'Skipping SQL or Core CS because DSA feels more dramatic',
          ],
          quickRevision: [
            'Without looking, recite the 4 Coffman deadlock conditions and the 3 SQL read anomalies.',
            'What is the key difference between `ROW_NUMBER()` and `DENSE_RANK()` on tied rows?',
          ],
          completionTask:
            'Complete the 60-minute Active Recall Sweep and assemble your compact "Interview-Morning 1-Pager."',
          resources: [
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
            { type: 'sql', label: 'Top 2 Latest Submissions Per Student', refId: 'sql-window-row-number' },
          ],
        },
        {
          id: 'lp-s07-d89',
          orderIndex: 89,
          dayNumber: 89,
          title: 'Interview-Eve Logistics, Calm Execution & Sleep Plan',
          lessonType: 'REVISION',
          estimatedMinutes: 40,
          objective:
            'Lock down technical environment checks, distraction-free workspace setup, calming breathing routines, and sleep discipline for peak retrieval tomorrow.',
          explanation:
            'Cognitive performance in live coding and behavioral recall drops sharply after sleep deprivation or panicked midnight cramming. Use Day 89 intentionally as a short calm-prep day: review your 1-page reminder sheet briefly (max 25 minutes), verify camera/mic/internet/backup hotspot/quiet lighting/screen-sharing permissions, test your blank IDE font size, place water and blank scratch paper beside your laptop, set backup alarms, and disconnect from coding screens early so restorative sleep locks in everything you practiced for twelve weeks.',
          keyConcepts: [
            'Zero late-night cramming: sleep consolidates retrieval speed and emotional poise',
            'Pre-flight tech check: audio, camera angle, lighting, clean desktop, muted notifications, backup hotspot',
            'Warm-up vs burnout: 1 tiny easy problem or SQL check tomorrow morning wakes up fluency safely',
            'In-interview reset breath: 4s inhale / 4s pause / 6s exhale whenever nerves spike',
          ],
          examples: [
            {
              title: 'Interview-Morning Calm Checklist',
              body: 'T-2h: Eat light balanced meal, hydrate, glance at 1-pager (10m). T-60m: One easy array/string warm-up (zero hard problems!). T-20m: Close messaging apps, restart noisy background tabs, confirm mic + blank IDE + notebook + water. T-5m: Join link calmly, steady posture, slow exhale.',
              explanation:
                'Removing environmental friction frees 100% of working memory for problem solving and warm conversation.',
            },
          ],
          practiceTask:
            'Run a real 10-minute workspace/audio/camera/screen-share dress check right now, assemble your Interview-Morning Checklist, and schedule an early screen-off tonight.',
          commonMistakes: [
            'Pulling an all-nighter watching marathon tutorials right before an assessment or interview',
            'Joining a video call on a flaky connection with zero mobile hotspot backup ready',
            'Forgetting OS/browser screen-sharing permissions until the interviewer asks you to share',
          ],
          quickRevision: [
            'What three backup items eliminate last-minute technical panic on an online interview?',
            'Why is 7–8 hours of sleep higher leverage than 2 extra hours of midnight problem cramming?',
          ],
          completionTask:
            'Verify your tech/workspace checklist is green and lock your sleep plan.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Keep calm quick-reference links handy for morning warm-ups.' },
          ],
        },
        {
          id: 'lp-s07-d90',
          orderIndex: 90,
          dayNumber: 90,
          title: 'Day-90 Capstone Readiness Audit & Ongoing Growth Plan',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 70,
          objective:
            'Measure full 90-day growth across all five career pillars, audit completed Launchpad artifacts, and establish a sustainable post-Day-90 maintenance cadence.',
          explanation:
            'Reaching Day 90 marks a durable transformation in habits—not a magical promise of instant offers, because real hiring involves timing, role fit, and market noise beyond any candidate’s control. What *is* fully inside your control is readiness: compare your Day 90 pillar ratings directly against Day 2, Day 30, and Day 60; verify your DSA problem completions, 16/16 SQL Sandbox solves, Core CS recall, finalized Resume PDF, hardened GitHub portfolio, 6 STAR stories, and application tracker; then lock a light weekly maintenance loop (3 DSA problems + 2 SQL queries + 1 project polish/blog read + ongoing applications) until you land the right role and continue growing after.',
          keyConcepts: [
            'Evidence-based growth arc: Day 2 → Day 30 → Day 60 → Day 90 across all 5 pillars',
            'Control-focus mindset: process quality, consistency, and honest iteration over outcome anxiety',
            'Light sustainable post-90 cadence prevents skill decay during active hiring weeks',
            'Post-interview journaling loop feeds every real round back into continuous improvement',
          ],
          examples: [
            {
              title: 'Capstone 90-Day Audit Card & Maintenance Rhythm',
              body: 'Artifacts checked: [ ] Core Launchpad DSA problems accepted [ ] 16/16 SQL Sandbox passed [ ] Aptitude Quant/LR/DI/Verbal drills logged [ ] Final Resume PDF verified [ ] Pinned GitHub repos hardened with tests + README [ ] 6 authentic STAR cards [ ] Mock 1 & Mock 2 scored [ ] Application Tracker live. Weekly maintenance: Tue/Thu 1 unseen medium DSA, Wed 2 SQL queries, Fri 1 Core CS or system-design review, Sat 1 project improvement or mock.',
              explanation:
                'A lightweight weekly rhythm sustains peak sharpness without burning you out while interviewing.',
            },
          ],
          practiceTask:
            'Complete the Day-90 Capstone Audit Card honestly alongside one fresh timed capstone check (1 medium DSA + 1 SQL query + 1 spoken STAR prompt), then write your weekly maintenance calendar.',
          commonMistakes: [
            'Stopping every practice habit completely after Day 90 while waiting for interview callbacks',
            'Judging your 90 days of real skill growth solely by a single rejection email',
            'Skipping post-interview journaling after real campus/off-campus rounds',
          ],
          quickRevision: [
            'Compare your Day 90 confidence across all five pillars against Day 2—what compounded most?',
            'What exact weekly maintenance cadence will keep your skills sharp starting Monday?',
          ],
          completionTask:
            'Complete your Day-90 Capstone Audit Card and weekly maintenance calendar to finish Series 07.',
          resources: [
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
            { type: 'assessments', label: 'My Assessments', note: 'Compare final assessment scores against Day 2 baseline.' },
            { type: 'placement', label: 'Placement Prep Hub', note: 'Continue targeted topic refreshes alongside active applications.' },
          ],
        },
      ],
    },
  ],
};
