import type { LearningPathSeed } from './types.ts';

export const SERIES_08_INTERVIEW: LearningPathSeed = {
  id: 'path-interview-30',
  slug: 'technical-hr-interview-mastery',
  seriesNumber: 8,
  title: 'Technical & HR Interview Mastery',
  shortTitle: 'Interview Mastery',
  category: 'Career & Interviews',
  badge: '30-day live round track',
  description:
    'A focused 30-day track teaching how to reason out loud in live coding, core CS, SQL, language, system basics, and behavioral interviews without memorized scripts.',
  overview:
    'Passing an online test gets you into a live conversation, where interviewers evaluate how you think, communicate trade-offs, validate assumptions, and own past engineering work. Across six structured modules and thirty distinct daily lessons, you will progress from dissecting hiring formats and building honest project walkthroughs through live DSA problem solving, OOP/DBMS/OS/CN theory rounds, SQL and runtime deep dives, STAR-based behavioral storytelling, and full mock technical and HR simulations.',
  durationDays: 30,
  estimatedHours: 25,
  level: 'Beginner to Intermediate',
  language: 'Multi-language',
  isDayByDay: true,
  prerequisites: [
    'Basic fluency in one general-purpose programming language (Python, Java, or C++)',
    'Familiarity with core data structures (arrays, hash maps, stacks, queues, trees, graphs)',
    'At least one academic or personal software project you can explain end to end',
  ],
  learningObjectives: [
    'Decode technical, managerial, and HR interview formats so every answer targets the actual evaluation rubric',
    'Run the 5-step live coding loop calmly: clarify, analyze brute force, optimize, implement cleanly, and dry-run edge cases',
    'Articulate OOP, DBMS, OS, Computer Networks, SQL, and language runtime mechanics clearly under follow-up probing',
    'Craft truthful, evidence-backed STAR stories covering ownership, conflict, failure, ambiguity, and role alignment',
    'Self-diagnose pacing, clarity, and technical gaps through full mock technical and HR simulations',
  ],
  expectedOutcomes: [
    'Structured architecture-first project explanations ready for deep follow-up questioning',
    'A personal bank of 6–8 verified behavioral stories mapped to real engineering events',
    'Repeatable communication habits for narrating bottlenecks, testing code, and handling hints gracefully',
    'A calibrated mock debrief rubric you can reuse before any future interview loop',
  ],
  completionCriteria: [
    'Complete all 30 daily lessons and associated practice checkpoints',
    'Solve and verbally narrate the linked live coding and SQL sandbox exercises',
    'Complete both the Day 28 mock technical simulation and the Day 29 mock HR simulation with written debrief notes',
  ],
  targetRoles: [
    'Software Development Engineer (Entry-Level / Intern)',
    'Backend Developer',
    'Full-Stack Developer',
    'Data / SQL Analyst Intern',
  ],
  targetGoals: [
    'Crack live technical coding and core CS rounds',
    'Defend resume projects with clear trade-off reasoning',
    'Communicate clearly and authentically in HR and managerial interviews',
  ],
  recommendedOrder: 8,
  featured: false,
  modules: [
    {
      id: 'mod-s08-m01',
      orderIndex: 1,
      title: 'Interview Formats & Project Storytelling',
      dayRange: 'Days 1–5',
      summary:
        'Understand what each hiring round scores and learn to present your technical identity and projects with architecture-first clarity and honest evidence.',
      estimatedMinutes: 250,
      assessmentNote:
        'Exit check: record a 2-minute technical introduction and a 4-minute architecture walkthrough for your strongest project, then annotate every trade-off you skipped.',
      lessons: [
        {
          id: 'lp-s08-d01',
          orderIndex: 1,
          dayNumber: 1,
          title: 'Anatomy of Technical & HR Hiring Loops',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Map each typical interview round to the specific hiring signals reviewers record on their scorecards.',
          explanation:
            'Different rounds test fundamentally different engineering traits, so giving the same style of answer everywhere wastes time. A screening call verifies baseline eligibility and project honesty, a live DSA round scores problem decomposition and bug-free execution, a core CS round probes mental models beneath frameworks, and an HR round checks collaboration maturity and reliability. When you know which rubric column an interviewer is filling out, you stop rambling about irrelevant details and answer at the right depth and altitude.',
          keyConcepts: [
            'Signal categories: problem solving, code quality, computer science depth, ownership, and communication',
            'Round differentiation: online assessment vs phone screen vs live coding vs project/design vs HR',
            'Altitude matching: high-level intent first, low-level implementation details when probed',
            'Feedback asymmetry: interviewers score observable reasoning, not silent correctness',
          ],
          examples: [
            {
              title: 'Matching Depth to the Round',
              body: 'Prompt: "Explain your attendance tracker project." Compare how the same candidate adapts the opening 45 seconds depending on who is sitting across the table.',
              explanation:
                'To a backend interviewer, lead with schema design, authentication flow, and how you prevented duplicate check-ins under concurrent requests. To an HR interviewer, lead with the campus problem you noticed, how you coordinated with two teammates to deliver on deadline, and what changed for users after launch. Both answers are completely honest—they simply prioritize the signal that round measures.',
            },
          ],
          practiceTask:
            'List the last three roles or placement tracks you want to target and write a 2-column table mapping each expected round to the top 3 signals it evaluates and your current confidence (1–5).',
          commonMistakes: [
            'Treating HR questions as casual small talk instead of structured reliability evaluations',
            'Jumping straight into library versions and CSS tweaks when an interviewer asks for system overview',
            'Spending 5 minutes on a weak coursework project while barely mentioning your strongest engineering work',
          ],
          quickRevision: [
            'What are the three core signals a live coding interviewer observes beyond passing test cases?',
            'Why should your opening answer to a project question differ between a systems engineer and a hiring manager?',
          ],
          completionTask:
            'Create your round-to-signal mapping table and flag your two lowest-confidence rounds for extra focus over the next 29 days.',
          resources: [
            { type: 'placement', label: 'Placement Prep Overview', note: 'Review common interview tracks and core topics.' },
            { type: 'assessments', label: 'My Assessments', note: 'Check scheduled mock tests and practice rounds.' },
          ],
        },
        {
          id: 'lp-s08-d02',
          orderIndex: 2,
          dayNumber: 2,
          title: 'Building an Authentic Technical Introduction',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Craft a concise 60–90 second technical introduction anchored in real evidence rather than generic adjectives.',
          explanation:
            'The opening prompt—"Tell me about yourself"—sets the agenda for the next 20 minutes of conversation because interviewers almost always pull their first follow-up question from the hooks you plant. Instead of reciting your resume chronologically from high school or reading buzzwords like "passionate hard worker," structure your introduction around three beats: who you are right now technically, one or two concrete projects or skills with measurable evidence, and why this type of engineering problem excites you. Keep every claim anchored in something you can defend under five layers of follow-up questions.',
          keyConcepts: [
            'Three-beat arc: Present technical focus → Concrete proof → Forward direction',
            'Evidence over adjectives: replace "fast learner" with an actual stack you picked up and shipped with',
            'Intentional hooks: mention only technologies and systems you are happy to be grilled on',
            'Natural pacing: target 60–90 seconds so the interviewer takes the steering wheel quickly',
          ],
          examples: [
            {
              title: 'Before vs After Opening Introduction',
              body: 'Weak: "I am a final-year CSE student. I am passionate about coding, a quick learner, and a team player. I know C++, Java, Python, React, Node, ML, and SQL. My hobby is cricket." Stronger: "I am a final-year computer science student focused on backend engineering with Python and PostgreSQL. Last semester I built a campus lab-booking API handling conflict-free slot reservations with row-level transactions and automated tests, which cut double-booking bugs we saw during pilot testing. Right now I am deepening my SQL query tuning and DSA problem solving, and I am looking for a software engineering role where I can work on reliable data-backed services."',
              explanation:
                'The stronger version drops filler adjectives and unverified language lists. It gives the interviewer clear, defensible hooks: transaction handling, testing, SQL tuning, and backend reliability.',
            },
          ],
          practiceTask:
            'Write out bullet points (not a rigid word-for-word paragraph) for your 3-beat introduction, then deliver it aloud three times with different wording while staying between 60 and 90 seconds.',
          commonMistakes: [
            'Memorizing a monologue word-for-word so you freeze or sound robotic when interrupted',
            'Reciting GPA, school name, and family background for two minutes before mentioning a single engineering skill',
            'Listing eight technologies you only watched tutorials for, inviting instant depth failures',
          ],
          quickRevision: [
            'Why are bullet-point anchors safer than a memorized word-for-word intro?',
            'What makes a skill mention a good "follow-up hook"?',
          ],
          completionTask:
            'Save your 3-beat intro bullet sheet and verify every single noun in it is something you can explain for 3 minutes straight.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Pair your introduction with role-aligned interview topics.' },
          ],
        },
        {
          id: 'lp-s08-d03',
          orderIndex: 3,
          dayNumber: 3,
          title: 'Structuring Architecture-First Project Walkthroughs',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Present any software project top-down from user problem and data flow to core component boundaries.',
          explanation:
            'Students frequently explain projects file-by-file ("first I made index.js, then login.jsx"), which forces the interviewer to reconstruct the system mentally. Strong engineers explain top-down: start with the problem and target user, trace the primary request or data flow across client, API, database, and background jobs, highlight the one or two components that carry real complexity, and finish with current limitations. This framing immediately demonstrates systems thinking and makes every follow-up question feel structured rather than chaotic.',
          keyConcepts: [
            'Four-layer flow: Problem & scope → High-level architecture → Tricky component deep dive → Outcome & next step',
            'Request tracing: follow one real user action from UI click through validation, storage, and response',
            'Boundary ownership: distinguish what your code does versus what libraries or managed services handle',
            'Honest scope framing: clarify solo vs team ownership on line one',
          ],
          examples: [
            {
              title: 'Tracing One Request in an Expense-Sharing App',
              body: '1. Problem: Roommates tracked group bills in spreadsheets and argued over uneven splits. 2. Architecture: React client → REST API (Express) → PostgreSQL tables (users, groups, expenses, settlements). 3. Hardest part: computing minimal net transfers using a greedy balance-matching step inside a database transaction so concurrent edits never desync balances. 4. Limitation: currently lacks idempotency keys on retries, which I would add before handling real payments.',
              explanation:
                'In under 60 seconds, the interviewer understands the domain, the schema, your exact algorithmic contribution, transactional integrity, and your engineering maturity about gaps.',
            },
          ],
          practiceTask:
            'Sketch a 5-box data-flow diagram on paper for your primary resume project (without peeking at code), then walk through one end-to-end user request using the four-layer flow.',
          commonMistakes: [
            'Reading off the folder structure instead of describing data flow and responsibilities',
            'Claiming "we built the whole platform" without clarifying which modules you personally wrote',
            'Hiding behind frameworks ("Express handles auth") instead of explaining how tokens/sessions actually flow',
          ],
          quickRevision: [
            'What are the four layers of an architecture-first project walkthrough?',
            'Why does naming a known limitation actually increase interviewer trust?',
          ],
          completionTask:
            'Write a crisp 1-page architecture card for your top two projects covering problem, boxes/arrows, one tricky flow, your exact ownership, and two known limitations.',
          resources: [
            { type: 'lesson', label: 'Load Balancing, Caching & Async Queues', refId: 'les-sd-scale' },
            { type: 'lesson', label: 'REST Principles & Constraints', refId: 'csf-rest-api-rest-principles' },
          ],
        },
        {
          id: 'lp-s08-d04',
          orderIndex: 4,
          dayNumber: 4,
          title: 'Defending Trade-Offs, Bugs & Metrics Honestly',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Answer "Why did you choose X over Y?" and "What broke?" using real constraints and verifiable measurements.',
          explanation:
            'Once you explain what you built, experienced interviewers probe why you made specific choices and whether your claims hold up under pressure. Saying "I used PostgreSQL because it is fast and popular" signals passive copying; explaining "our data was relational with foreign-key invariants across orders and inventory, and we needed ACID rollbacks, so a relational engine beat a document store for this workload" signals deliberate engineering. Likewise, fabricated metrics ("improved speed by 90%") collapse instantly when asked how you measured them—always state baseline, method, and exact sample size.',
          keyConcepts: [
            'Decision formula: Constraint + Options considered + Chosen trade-off + Revisit trigger',
            'Cost awareness: every choice gives something up (memory, complexity, consistency, or write speed)',
            'Root-cause debugging narrative: Symptom → Hypothesis → Isolation tool → Fix → Regression check',
            'Honest metrics: distinguish production traffic, local benchmarks, and small test datasets',
          ],
          examples: [
            {
              title: 'Defending an Index and Debugging a Latency Spike',
              body: 'Question: "Why did you add a composite index on (group_id, created_at)?" Answer: "Our feed query always filtered by group_id and sorted newest-first. Without it, local testing on 50,000 seeded rows triggered a full table scan taking ~110 ms; adding the composite index switched the plan to an index scan under 4 ms at the cost of extra disk space and slightly slower inserts. I chose (group_id, created_at) order rather than the reverse because equality filters must narrow the key range before ordering."',
              explanation:
                'Every piece of this answer is falsifiable, grounded in a real local benchmark (not invented user traffic), and explicitly names both the upside and the downside.',
            },
          ],
          practiceTask:
            'Pick 3 technical decisions in your top project (database, auth mechanism, state/caching approach, or data structure) and document: alternative considered, why you picked yours, and one condition that would make you switch.',
          commonMistakes: [
            'Inventing impressive percentages without knowing the baseline or measurement tool',
            'Claiming a technology is "universally better" instead of tying it to your workload constraints',
            'Blaming a teammate or library bug when asked what went wrong instead of explaining how you diagnosed it',
          ],
          quickRevision: [
            'What four elements belong in a strong technical trade-off answer?',
            'If you have no real users yet, how can you report an honest performance metric?',
          ],
          completionTask:
            'Add a Trade-Off Table and one real Root-Cause Bug story to your project architecture card from Day 3.',
          resources: [
            { type: 'lesson', label: 'Query Optimization', refId: 'csf-dbms-query-optimization' },
          ],
        },
        {
          id: 'lp-s08-d05',
          orderIndex: 5,
          dayNumber: 5,
          title: 'Practice: End-to-End Resume & Project Interrogation',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Stress-test every line on your resume against realistic 5-layer follow-up grilling.',
          explanation:
            'A surprising share of interview rejections happen not because a candidate failed a hard algorithm, but because they could not defend a bullet point they personally put on page one. Treating your resume as an interview contract means running a deliberate interrogation before a stranger does. Walk through each skill, framework, metric, and project bullet asking "how does that work under the hood?", "what happens if this fails?", and "what specifically did you write?"—then trim or study anything that causes hesitation.',
          keyConcepts: [
            'The Resume-as-Contract rule: every printed term is fair game for deep questioning',
            'Five-Why technical drill: peeling away abstractions until you reach core CS or actual code',
            'Trimming liability bullets: removing minor tools that distract from your strongest work',
            'Red-flag detection: hesitations, contradictions, or fuzzy "we" phrasing',
          ],
          examples: [
            {
              title: 'Five-Layer Drill on "Implemented JWT Authentication"',
              body: 'L1: What goes inside a JWT? (Header, payload claims, signature.) L2: Is the payload encrypted? (No, Base64URL-encoded—never put secrets in it.) L3: How does the server verify it without a DB lookup? (Recomputes HMAC/verifies RSA signature with secret/public key.) L4: Where do you store it and what is the XSS vs CSRF trade-off? (httpOnly SameSite cookie resists XSS theft vs localStorage.) L5: How do you revoke a compromised token before expiry? (Short TTL + refresh token revocation list/rotation.)',
              explanation:
                'If you stop understanding at L2, that bullet is a liability—either learn L3–L5 cleanly or stop foregrounding it as a core design highlight.',
            },
          ],
          practiceTask:
            'Run a 5-layer interrogation on 4 bullets from your resume with a peer or solo on paper. Record a 15-minute mock walkthrough of your top two projects and replay it to mark every vague sentence.',
          commonMistakes: [
            'Leaving course-template boilerplate lines on your resume that you wrote zero logic for',
            'Saying "I forget" without walking through how you would reason or look it up cleanly',
            'Defending an outdated design choice stubbornly instead of acknowledging better alternatives now',
          ],
          quickRevision: [
            'What is the difference between honesty ("I did not implement refresh rotation yet") and bluffing during a drill?',
            'Which single resume bullet currently carries your highest follow-up risk?',
          ],
          completionTask:
            'Rewrite or annotate at least 3 weak resume bullets after your interrogation and list 5 follow-up questions you can now answer cleanly.',
          resources: [
            { type: 'placement', label: 'Placement Prep Section', note: 'Cross-check core CS follow-up areas.' },
          ],
        },
      ],
    },
    {
      id: 'mod-s08-m02',
      orderIndex: 2,
      title: 'DSA Live Coding Rounds',
      dayRange: 'Days 6–10',
      summary:
        'Master live algorithmic communication from clarifying constraints and narrating brute-force bottlenecks to implementing bug-free solutions, dry-running edge cases, and recovering cleanly when stuck.',
      estimatedMinutes: 270,
      assessmentNote:
        'Exit check: solve one unseen medium problem under a 35-minute timer while narrating every step aloud and finishing with a full hand-traced dry run.',
      lessons: [
        {
          id: 'lp-s08-d06',
          orderIndex: 6,
          dayNumber: 6,
          title: 'Executing the 5-Step Live Coding Loop',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Internalize a repeatable five-phase pacing protocol so you never rush blindly into coding.',
          explanation:
            'Most live coding failures happen in the first three minutes when a nervous candidate reads a prompt half-way and starts typing syntax. Following the five-step loop keeps both your brain and the interviewer synchronized: (1) Clarify requirements, input bounds, duplicates, nulls, and return format; (2) Propose a working brute-force baseline and state its complexity; (3) Identify the repeated work and optimize to the target pattern; (4) Write clean, modular code while briefly narrating invariants; and (5) Dry-run with a normal case and edge cases before declaring done. This discipline converts chaotic 45-minute sessions into calm engineering collaboration.',
          keyConcepts: [
            'Time budgeting (45 min): ~5m clarify, ~10m approach/trade-offs, ~18m code, ~7m dry-run/edge cases, ~5m Q&A',
            'Question checklist: sortedness, negative/zero values, duplicates, empty input, integer overflow, mutability',
            'Signpost transitions aloud so the interviewer knows which phase you are in',
            'Do not type until both you and the interviewer agree on the core approach',
          ],
          examples: [
            {
              title: 'Opening 3 Minutes on a Pair-Target Problem',
              body: 'Before typing: "Let me clarify a few assumptions. Can the array contain negative numbers or duplicate values? Should I return indices or values? If multiple pairs match, is any single pair acceptable, and what should I return if none exists? Also, can I assume n fits up to 10^5 so O(n^2) would likely be too slow?" Once confirmed, test a tiny example like [2, 7, 11, 15], target = 9.',
              explanation:
                'Every question directly changes which data structure and edge guards you write—zero filler, total engineering signal.',
            },
          ],
          practiceTask:
            'Open Pair Sum Indices and run all 5 steps strictly in order using a timer: spend at least 3 full minutes clarifying and sketching before touching the editor.',
          commonMistakes: [
            'Coding silently for 20 minutes and leaving the interviewer unable to offer timely course-correction',
            'Asking zero clarifying questions and assuming inputs are always positive, sorted, and non-empty',
            'Saying "done" the instant the last brace closes without tracing a single input',
          ],
          quickRevision: [
            'What are the five phases of the live coding loop in order?',
            'Name four input constraints you should almost always check before designing an algorithm.',
          ],
          completionTask:
            'Solve Pair Sum Indices and write down a 5-bullet checklist of the clarifying questions you asked and the exact time spent in each phase.',
          refLessonId: 'les-pl-framework',
          resources: [
            { type: 'lesson', label: '5-Step Live Coding Interview Framework', refId: 'les-pl-framework' },
            { type: 'problem', label: 'Pair Sum Indices', refId: 'pair-sum-indices' },
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
          ],
        },
        {
          id: 'lp-s08-d07',
          orderIndex: 7,
          dayNumber: 7,
          title: 'Brute Force to Optimal: Narrating Bottlenecks',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Move systematically from a naive solution to an optimal one by pinpointing exact repeated work (BUD).',
          explanation:
            'Jumping magically to an optimal trick looks rehearsed; worse, when faced with an unfamiliar twist you have no ladder to climb. Instead, start from a clear brute-force solution and diagnose what is wasteful: Bottlenecks (which inner loop dominates time), Unnecessary work (recomputing values already determined), and Duplicated work (visiting the same state repeatedly). Explaining the exact transition—"the inner loop scans for `target - x` in O(n), so trading O(n) space for a hash map drops lookup to O(1) average"—proves genuine algorithmic reasoning rather than recall.',
          keyConcepts: [
            'Time–space trade-off articulation: state what extra memory buys you in runtime',
            'BUD lens: Bottlenecks, Unnecessary checks, Duplicated subproblems',
            'Complexity precision: distinguish worst-case, average-case (hash tables), and auxiliary space vs output space',
            'Explicitly confirming when sorting helps (O(n log n)) versus when it breaks index requirements',
          ],
          examples: [
            {
              title: 'Narrating the Hash Map Upgrade',
              body: 'Python single-pass complement lookup after explaining the O(n^2) nested-loop baseline.',
              code: `def pair_sum_indices(nums: list[int], target: int) -> list[int]:
    # Maps value -> index seen so far (auxiliary space O(n))
    seen: dict[int, int] = {}
    for i, val in enumerate(nums):
        need = target - val
        if need in seen:
            return [seen[need], i]
        seen[val] = i
    return []`,
              language: 'python',
              explanation:
                'Explain why inserting AFTER checking prevents pairing an element with itself (e.g., val = 3 when target = 6). Runtime drops from O(n^2) to O(n) average; auxiliary space grows from O(1) to O(n).',
            },
          ],
          practiceTask:
            'For Pair Sum Indices and Merge Overlapping Intervals, speak aloud: (1) naive complexity, (2) exact repeated work, (3) data structure or sorting invariant that removes it, and (4) final time/space bounds.',
          commonMistakes: [
            'Forgetting to mention auxiliary space consumed by recursion stacks, hash maps, or copies',
            'Calling hash-map lookup O(1) worst-case instead of O(1) average-case',
            'Sorting an array before noticing the problem asks for original unsorted indices',
          ],
          quickRevision: [
            'What does the BUD framework stand for when optimizing brute force?',
            'Why do we check `need in seen` before inserting `seen[val] = i`?',
          ],
          completionTask:
            'Submit Pair Sum Indices and record a written bottleneck-to-optimization trace for Merge Overlapping Intervals.',
          refLessonId: 'les-dsa-bigo',
          resources: [
            { type: 'lesson', label: 'Time & Space Complexity Essentials', refId: 'les-dsa-bigo' },
            { type: 'problem', label: 'Pair Sum Indices', refId: 'pair-sum-indices' },
            { type: 'problem', label: 'Merge Overlapping Intervals', refId: 'merge-overlapping-intervals' },
          ],
        },
        {
          id: 'lp-s08-d08',
          orderIndex: 8,
          dayNumber: 8,
          title: 'Pattern Recognition Under Time Pressure',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Identify the right algorithmic family from problem cues and input constraints in under two minutes.',
          explanation:
            'Under interview pressure, candidates often grab the last pattern they practiced instead of letting problem signals guide them. Build a cue-to-pattern reflex: contiguous subarray/substring constraints suggest sliding window or prefix sums; sorted data or monotonic yes/no predicates suggest binary search; nested matching or next-greater queries suggest stacks; optimal choices across overlapping subproblems suggest dynamic programming; shortest unweighted path suggests BFS; dynamic connectivity suggests DSU. Crucially, verify the constraint sizes—n <= 20 points toward backtracking, while n <= 10^5 forbids O(n^2).',
          keyConcepts: [
            'Contiguous constraint + monotonic validity → Sliding Window',
            'Constraint-driven pruning: n <= 20 (exponential), n <= 2000 (quadratic), n <= 10^5 (O(n log n) or O(n))',
            'Disqualifying patterns quickly when an invariant fails (e.g., negatives breaking pure positive-sum windows)',
            'Stating your hypothesis and checking one counterexample before committing',
          ],
          examples: [
            {
              title: 'Choosing Sliding Window Over Brute Force',
              body: 'Problem: Longest Substring Without Repeating Characters. Signal: "longest contiguous substring" + validity property ("all unique") is monotonic under shrinking—if window [L..R] contains a duplicate, extending R only keeps it invalid until L moves past the previous occurrence.',
              code: `def longest_unique_len(s: str) -> int:
    last_idx: dict[str, int] = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last_idx and last_idx[ch] >= left:
            left = last_idx[ch] + 1
        last_idx[ch] = right
        best = max(best, right - left + 1)
    return best`,
              language: 'python',
              explanation:
                'Highlight the guard `last_idx[ch] >= left`—without it, a stale character from before the current window would pull `left` backward and corrupt the invariant.',
            },
          ],
          practiceTask:
            'Read the titles and prompts of Balanced Brackets Validator, Longest Substring Without Repeating Characters, and Kth Largest Element. For each, write down two cues that select its pattern and one counter-case that would break a naive variant.',
          commonMistakes: [
            'Applying sliding window to subarray-sum problems that contain negative numbers',
            'Blindly jumping to DP before checking whether a simple greedy invariant works',
            'Ignoring input size bounds and missing obvious complexity hints',
          ],
          quickRevision: [
            'Which single guard prevents `left` from moving backward in a jump-based sliding window?',
            'What input constraint typically signals backtracking or bitmask DP is intended?',
          ],
          completionTask:
            'Solve Longest Substring Without Repeating Characters and Balanced Brackets Validator, noting the exact pattern cue for each.',
          refLessonId: 'les-dsa-window',
          resources: [
            { type: 'lesson', label: 'Two Pointers & Sliding Window', refId: 'les-dsa-window' },
            { type: 'problem', label: 'Longest Substring Without Repeating Characters', refId: 'longest-substring-unique-chars' },
            { type: 'problem', label: 'Balanced Brackets Validator', refId: 'balanced-brackets-validator' },
          ],
        },
        {
          id: 'lp-s08-d09',
          orderIndex: 9,
          dayNumber: 9,
          title: 'Clean Code, Dry Runs & Edge-Case Verification',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Write readable, invariant-safe code and catch off-by-one defects through disciplined state-table dry runs.',
          explanation:
            'Interviewers judge code as future teammates who have to maintain it. Meaningful variable names (`lo`, `hi`, `mid`, `window_sum`), shallow nesting with early returns, and concise helper functions make logic obvious and sharply reduce bugs. After writing the final line, never skim your code nodding—execute a state table tracking every variable iteration by iteration on both a non-trivial case and adversarial edge cases: empty input, single element, all duplicates, target missing, and boundary indices.',
          keyConcepts: [
            'State-table tracing: write variable columns and update values strictly from the code you wrote, not what you meant',
            'Off-by-one invariants: closed `[lo, hi]` vs half-open `[lo, hi)` binary search consistency',
            'Overflow safety: `lo + (hi - lo) // 2` habit for fixed-width languages (Java/C++)',
            'Edge-case battery: empty, length 1, length 2, sorted/reverse, duplicates, missing answer',
          ],
          examples: [
            {
              title: 'Rotated Binary Search Invariant & Dry Run',
              body: 'At every step, at least one half—`[lo, mid]` or `[mid, hi]`—is strictly sorted. Check with `[4,5,6,7,0,1,2], target = 0`.',
              code: `def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:  # left half sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:  # right half sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
              language: 'python',
              explanation:
                'Trace: (lo=0,hi=6,mid=3,val=7) left [4..7] sorted, 0 not in [4,7) → lo=4. (lo=4,hi=6,mid=5,val=1) left [0..1] sorted, 0 in [0,1) → hi=4. (lo=4,hi=4,mid=4,val=0) → return 4. Also trace length-2 `[3,1], target=1` to confirm why `<=` in `nums[lo] <= nums[mid]` is vital when `lo == mid`.',
            },
          ],
          practiceTask:
            'Solve Search in a Rotated Sorted Array and trace your finished code on paper against `[3, 1]` with targets `3`, `1`, and `2`, plus an empty array `[]`.',
          commonMistakes: [
            'Dry-running your mental intent instead of executing the literal comparison operators written in code',
            'Using strict `<` in `nums[lo] < nums[mid]`, failing when a 2-element slice sets `lo == mid`',
            'Using cryptic names like `i1`, `temp2`, `ans1` that confuse both you and the interviewer',
          ],
          quickRevision: [
            'Why does `[3, 1]` searching for `1` fail if you write `nums[lo] < nums[mid]` instead of `<=`?',
            'Name five edge cases you should test automatically before finishing any coding round.',
          ],
          completionTask:
            'Pass Search in a Rotated Sorted Array and record a complete state-table trace for `[5, 1, 3]` searching for `5` and `2`.',
          refLessonId: 'les-dsa-bsearch',
          resources: [
            { type: 'lesson', label: 'Binary Search on Sorted Arrays & Answer Space', refId: 'les-dsa-bsearch' },
            { type: 'problem', label: 'Search in a Rotated Sorted Array', refId: 'search-rotated-array' },
          ],
        },
        {
          id: 'lp-s08-d10',
          orderIndex: 10,
          dayNumber: 10,
          title: 'Recovering Gracefully When Stuck or Given a Hint',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Use structured unblocking moves and convert interviewer hints into collaborative progress without panicking.',
          explanation:
            'Getting stuck on a tough question is normal—what separates strong hires from rejections is how cleanly they unstick themselves. When your mind goes blank for 60 seconds, resist silent staring: return to a small concrete example, restate the exact bottleneck, test whether pre-sorting/hashing/recursion clarifies the recurrence, or ask a tightly scoped checkpoint question ("I notice greedy picks the largest coin first, which breaks on `[1, 3, 4]` for amount `6`; that suggests overlapping subproblems—should I explore DP state over remaining amount?"). When an interviewer offers a hint, absorb it immediately, explain why it helps, and build on it cleanly.',
          keyConcepts: [
            '60-second stall rule: switch from abstract thinking to concrete small-case simulation',
            'Counterexample testing: prove quickly why greedy fails before pivoting to DP',
            'Hint receptiveness: listen fully, restate the hint in your words, apply it without defensiveness',
            'Graceful partial completion: coding a verified fallback beats leaving half-broken optimal syntax',
          ],
          examples: [
            {
              title: 'Pivoting From Greedy to DP on Minimum Coins',
              body: 'Candidate checks coins `[1, 3, 4]`, target `6`: "Greedy takes `4 + 1 + 1` (3 coins), but `3 + 3` uses only 2 coins. That proves local largest-coin choice is unsafe. Instead, `dp[a]` = minimum coins to form amount `a`, transitioning `1 + min(dp[a - c])` across every coin `c <= a`, base case `dp[0] = 0`."',
              code: `def coin_change(coins: list[int], amount: int) -> int:
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return dp[amount] if dp[amount] != INF else -1`,
              language: 'python',
              explanation:
                'Using `INF = amount + 1` avoids float infinity quirks and safely signals unreachable states (e.g., coins `[2]`, amount `3`).',
            },
          ],
          practiceTask:
            'Attempt Minimum Coins for Target Sum without looking up notes first. Whenever you stall for 60 seconds, speak a recovery move aloud and write down the exact transition from greedy counterexample to DP table.',
          commonMistakes: [
            'Going completely silent for four minutes hoping inspiration strikes',
            'Brushing off an interviewer hint and defending a broken idea out of ego',
            'Forgetting unreachable-target handling (`-1`) and initializing DP with `0` instead of sentinel `INF`',
          ],
          quickRevision: [
            'Give a 3-coin counterexample showing greedy fails on Minimum Coins for Target Sum.',
            'What three steps should you take immediately after receiving a hint from an interviewer?',
          ],
          completionTask:
            'Submit Minimum Coins for Target Sum and draft three calm recovery phrases you will use whenever you stall in a real interview.',
          refLessonId: 'les-dsa-dp',
          resources: [
            { type: 'lesson', label: 'Dynamic Programming: Memoization to Tabulation', refId: 'les-dsa-dp' },
            { type: 'problem', label: 'Minimum Coins for Target Sum', refId: 'minimum-coins-for-sum' },
            { type: 'solutions', label: 'Dynamic Programming Solutions', refId: 'Dynamic Programming' },
          ],
        },
      ],
    },
    {
      id: 'mod-s08-m03',
      orderIndex: 3,
      title: 'Core CS — OOP, DBMS, OS & Networking Rounds',
      dayRange: 'Days 11–16',
      summary:
        'Turn textbook definitions into sharp, example-backed explanations covering OOP design, database internals, operating system concurrency, and end-to-end web request lifecycles.',
      estimatedMinutes: 300,
      assessmentNote:
        'Exit check: answer 12 rapid-fire Core CS prompts (3 per subject) in under 90 seconds each, including one concrete real-world example and one trade-off per answer.',
      lessons: [
        {
          id: 'lp-s08-d11',
          orderIndex: 11,
          dayNumber: 11,
          title: 'Explaining OOP Pillars & SOLID With Real Code',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Demonstrate encapsulation, abstraction, inheritance, polymorphism, and SOLID principles using concrete software scenarios instead of animal analogies.',
          explanation:
            'Saying "a Dog extends Animal and barks" tells an interviewer you memorized a slide, not that you design maintainable code. Anchor every OOP pillar in real engineering modules: encapsulation guards account-balance invariants inside methods rather than exposing mutable fields; abstraction hides payment-gateway SDK details behind a clean `PaymentProcessor` interface; polymorphism lets checkout invoke `charge()` without `if/else` provider branches; and composition keeps hierarchies flexible. Pair each pillar with the SOLID principle it enforces—especially Single Responsibility, Open/Closed, and Dependency Inversion—so your answers read like production judgment.',
          keyConcepts: [
            'Encapsulation (invariant protection) vs Abstraction (complexity hiding at module boundary)',
            'Compile-time overloading vs runtime virtual/dynamic dispatch overriding',
            'Composition ("has-a") over deep fragile inheritance ("is-a")',
            'SOLID in practice: SRP, OCP, Liskov substitution, ISP, and Dependency Inversion',
          ],
          examples: [
            {
              title: 'Replacing Rigid Conditionals With Polymorphism (OCP + DIP)',
              body: 'A notification service that switches on strings breaks every time a new channel arrives. Injecting a `Notifier` contract keeps core business logic closed to modification.',
              code: `interface Notifier {
    void send(String recipient, String message);
}

class OrderService {
    private final Notifier notifier;
    OrderService(Notifier notifier) { this.notifier = notifier; }
    void confirm(String user) { notifier.send(user, "Order confirmed"); }
}`,
              language: 'java',
              explanation:
                'Adding SMS or Push only adds a new class implementing `Notifier`; `OrderService` never changes and unit tests can pass a fake `Notifier` trivially.',
            },
          ],
          practiceTask:
            'Rewrite one textbook animal/shape analogy you used to give into a realistic backend example (payments, loggers, caches, or parsers) covering all four pillars plus two SOLID violations.',
          commonMistakes: [
            'Confusing encapsulation (access control protecting invariants) with abstraction (hiding implementation)',
            'Defaulting to abstract classes when an interface fits stateless behavioral contracts better',
            'Giving a textbook definition with zero explanation of what breaks when the rule is ignored',
          ],
          quickRevision: [
            'What breaks when a subclass violates the Liskov Substitution Principle?',
            'When would you pick an abstract class over an interface in Java/C++?',
          ],
          completionTask:
            'Write short production-style code examples for Encapsulation, Runtime Polymorphism, and Dependency Inversion.',
          refLessonId: 'les-oop-solid',
          resources: [
            { type: 'lesson', label: 'The Four OOP Pillars & SOLID', refId: 'les-oop-solid' },
            { type: 'solutions', label: 'OOP Practice References', refId: 'OOP' },
          ],
        },
        {
          id: 'lp-s08-d12',
          orderIndex: 12,
          dayNumber: 12,
          title: 'Low-Level Design Mini-Exercises & Class Modeling',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Design clean, extensible classes for entry-level interview prompts like Parking Lot, Library, or LRU Cache.',
          explanation:
            'Junior and intern interviews increasingly include 20-minute low-level design prompts to see whether you can structure multiple collaborating classes before writing code. Follow a lightweight sequence: confirm core use cases (skip unasked billing/UI extras), identify key nouns as entities, assign clear single responsibilities to each class, separate data/state from policy/strategy (such as spot allocation or eviction), and trace one core operation end-to-end. Interviewers value clean boundaries, sensible data structures, and explicit edge checks far above diagram perfection.',
          keyConcepts: [
            'Entity extraction vs policy isolation (Strategy pattern for variable rules)',
            'Avoiding "God classes" that mix storage, validation, pricing, and I/O in one object',
            'Data structure pairing: HashMap + Doubly Linked List for O(1) LRU Cache',
            'Concurrency awareness: mention which operations need atomicity in multi-threaded use',
          ],
          examples: [
            {
              title: 'Minimal Class Responsibilities for a Parking Lot',
              body: 'Entities: `Vehicle(plate, size)`, `ParkingSpot(id, size, isOccupied)`, `Ticket(id, vehicle, spot, entryTime)`. Coordinator: `ParkingLot` delegates selection to `SpotAllocationStrategy` (e.g., nearest compatible spot) and pricing to `FeeCalculator` (hourly vs flat). Core flow `park(vehicle)`: acquire lock/transaction → ask strategy for free spot → mark occupied → emit ticket.',
              explanation:
                'By pulling allocation and fee rules out of `ParkingLot`, adding EV charging spots or weekend surge pricing requires zero rewrites to core parking orchestration.',
            },
          ],
          practiceTask:
            'Spend 25 minutes sketching classes, key methods, fields, and one race-condition guard for a Library Book Lending System (borrow, return, overdue check, reservation queue).',
          commonMistakes: [
            'Over-engineering six design patterns for a 3-class problem',
            'Putting database queries, pricing math, and console prints inside one manager class',
            'Skipping edge cases like concurrent booking of the last available spot or returning an unknown ticket',
          ],
          quickRevision: [
            'Which two data structures combine to give O(1) `get` and `put` in an LRU Cache?',
            'What is the first sign a class is turning into a "God object"?',
          ],
          completionTask:
            'Complete the Library Lending System class design card and walk through `borrowBook` and `returnBook` aloud in 3 minutes.',
          resources: [
            { type: 'lesson', label: 'Abstract Classes & Interfaces', refId: 'csf-oops-interfaces' },
            { type: 'lesson', label: 'The Four OOP Pillars & SOLID', refId: 'les-oop-solid' },
          ],
        },
        {
          id: 'lp-s08-d13',
          orderIndex: 13,
          dayNumber: 13,
          title: 'DBMS Theory Rounds: Normalization, ACID & Isolation',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Explain relational anomalies, normal forms, ACID guarantees, and concurrency anomalies accurately with concrete transaction timelines.',
          explanation:
            'DBMS interviewers move quickly beyond "what does ACID stand for?" to "show me a concrete schedule where a dirty read or phantom read happens." Ground your answers in a tiny bank-transfer or inventory-booking table. Explain 1NF (atomic columns), 2NF (no partial dependency on part of a composite key), and 3NF (no transitive dependency through non-key attributes) by naming the update, insert, and delete anomalies they eliminate. Then connect Isolation levels—Read Uncommitted, Read Committed, Repeatable Read, and Serializable—to which anomaly each prevents and why engines avoid Serializable by default.',
          keyConcepts: [
            'Update, insert, and delete anomalies driving 1NF → 2NF → 3NF (and BCNF)',
            'ACID mechanics: write-ahead logging/undo for Atomicity & Durability, locks/MVCC for Isolation',
            'Read anomalies: dirty read, non-repeatable read, phantom read',
            'Intentional denormalization: trading controlled redundancy for faster read-heavy reporting',
          ],
          examples: [
            {
              title: 'Dirty Read vs Non-Repeatable Read Timeline',
              body: 'Dirty read: T1 updates balance from 500 to 200 (uncommitted); T2 reads 200 and rejects a purchase; T1 rolls back to 500—T2 acted on data that never existed. Non-repeatable read: T2 reads balance = 500; T1 commits update to 200; T2 reads the same row again inside the same transaction and gets 200. Phantom read: T2 counts rows `WHERE price < 100` (gets 3); T1 inserts a new $50 item and commits; T2 re-runs the range query and gets 4.',
              explanation:
                'Two-line timelines prove real comprehension far faster than repeating definitions from memory.',
            },
          ],
          practiceTask:
            'Take an unnormalized spreadsheet table `orders(order_id, customer_name, customer_city, product_id, product_name, qty)` and normalize it step-by-step to 3NF, naming one anomaly fixed at each step.',
          commonMistakes: [
            'Stating "Read Committed prevents non-repeatable reads" (it prevents dirty reads only)',
            'Treating Isolation as all-or-nothing instead of a throughput-vs-correctness spectrum',
            'Assuming every database should always be in BCNF even when analytics queries benefit from read replicas or pre-aggregation',
          ],
          quickRevision: [
            'Which normal form eliminates partial dependencies on a composite primary key?',
            'Explain the exact difference between a non-repeatable read and a phantom read.',
          ],
          completionTask:
            'Write out the 3NF schema decomposition for `orders` and draw a quick table matching all four SQL isolation levels to the three read anomalies.',
          refLessonId: 'les-cs-dbms',
          resources: [
            { type: 'lesson', label: 'Normalization, Transactions & B+ Tree Indexing', refId: 'les-cs-dbms' },
            { type: 'lesson', label: 'ACID Properties', refId: 'csf-dbms-acid-properties' },
            { type: 'aptitude', label: 'Database Basics Practice', refId: 'Database Basics (61–70)' },
          ],
        },
        {
          id: 'lp-s08-d14',
          orderIndex: 14,
          dayNumber: 14,
          title: 'Indexing, Query Plans & SQL vs NoSQL Trade-Offs',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Explain why B+ trees power database indexes, apply leftmost-prefix rules, and compare relational vs document/key-value stores objectively.',
          explanation:
            'When an interviewer asks how to speed up a slow query, blindly saying "add an index" earns half credit; explaining B+ tree fan-out, leaf-node linked lists for range scans, leftmost-prefix selectivity on composite indexes, and write-amplification trade-offs earns strong hire marks. Similarly, when asked SQL vs NoSQL, avoid tribal answers ("NoSQL scales better"): contrast schema rigidity, multi-row ACID transactions, joins, and horizontal partitioning patterns against concrete access patterns like event logs, shopping carts, or ledgers.',
          keyConcepts: [
            'Why B+ trees beat binary trees and hash indexes for disk-backed range queries',
            'Clustered vs non-clustered (secondary) index lookup indirection',
            'Composite index leftmost prefix rule: `(a, b)` serves `a`, `a AND b`, not `b` alone efficiently',
            'SQL vs NoSQL decision criteria: query predictability, relational joins, transaction scope, sharding needs',
          ],
          examples: [
            {
              title: 'Why an Existing Index Can Still Be Ignored',
              body: 'Suppose you indexed `(branch, cgpa)`. Query A: `WHERE branch = "CSE" AND cgpa >= 8.5` uses the index cleanly. Query B: `WHERE cgpa >= 8.5` skips the leading column `branch`, so the planner often falls back to a sequential scan. Query C: `WHERE LOWER(branch) = "cse"` wraps the column in a function, disabling a plain B+ tree index unless you create a functional/expression index.',
              explanation:
                'Naming specific cases that defeat an index shows you actually think like a query planner.',
            },
          ],
          practiceTask:
            'Design minimal indexes for a `bookings(id, user_id, room_id, start_time, status)` table serving three queries: user history sorted newest-first, room conflict range check, and active booking count.',
          commonMistakes: [
            'Indexing every column in a write-heavy table and ignoring INSERT/UPDATE maintenance overhead',
            'Forgetting that hash indexes cannot accelerate `BETWEEN` or `ORDER BY` range queries',
            'Claiming NoSQL databases cannot support transactions at all instead of describing multi-partition trade-offs',
          ],
          quickRevision: [
            'Why do B+ tree leaf nodes link horizontally to their neighbors?',
            'Why can `WHERE UPPER(email) = ...` bypass a standard index on `email`?',
          ],
          completionTask:
            'Write out the three index definitions for `bookings` along with one write-cost downside and one SQL-vs-NoSQL comparison table.',
          refLessonId: 'les-cs-dbms',
          resources: [
            { type: 'lesson', label: 'Clustered vs Non-Clustered Index', refId: 'csf-dbms-clustered-vs-nonclustered' },
            { type: 'lesson', label: 'SQL vs NoSQL', refId: 'csf-dbms-sql-vs-nosql' },
          ],
        },
        {
          id: 'lp-s08-d15',
          orderIndex: 15,
          dayNumber: 15,
          title: 'OS Theory Rounds: Processes, Threads, Sync & Deadlocks',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Clearly differentiate processes, threads, mutexes, semaphores, virtual memory paging, and deadlock prevention.',
          explanation:
            'Operating system questions test whether you understand where your code actually executes. Focus on mental models tied to cost: a process isolates virtual address space (safer, heavier context switch flushing TLB), while threads share code, heap, and file descriptors (cheaper switch, own stack/registers, vulnerable to data races). Explain synchronization tools by intent—mutexes enforce single-owner mutual exclusion, semaphores coordinate resource counts/signaling—and connect all four Coffman deadlock conditions directly to practical prevention like global lock ordering.',
          keyConcepts: [
            'Shared vs private state between threads (shared heap/globals/files; private stack/PC/registers)',
            'Mutex (ownership-based lock) vs counting semaphore (permit/signal counter)',
            'Virtual memory: page tables, TLB caching, page faults, and thrashing under memory pressure',
            'Coffman conditions: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait',
          ],
          examples: [
            {
              title: 'Breaking Circular Wait in a Transfer Function',
              body: 'If Thread 1 calls `transfer(A, B)` locking A then B while Thread 2 calls `transfer(B, A)` locking B then A, both stall forever. Fix: acquire locks strictly in ascending account-ID order (`first = min(A.id, B.id)`, `second = max(A.id, B.id)`). Because no cycle can exist in a strict total order, circular wait—and therefore deadlock—is mathematically impossible.',
              explanation:
                'Tie theory straight back to 5 lines of concrete lock ordering rather than listing four bullet names without application.',
            },
          ],
          practiceTask:
            'Explain aloud (90 seconds each): (1) what happens during a context switch, (2) why virtual memory lets processes see identical addresses safely, and (3) mutex vs binary semaphore.',
          commonMistakes: [
            'Saying "threads share stacks" (every thread requires its own call stack for local frames)',
            'Treating a mutex and a binary semaphore as completely interchangeable (mutex tracks lock ownership)',
            'Confusing concurrency (interleaved progress) with parallelism (simultaneous multi-core execution)',
          ],
          quickRevision: [
            'Which single hardware cache makes context switches between different processes pricier than between sibling threads?',
            'What condition defines OS thrashing?',
          ],
          completionTask:
            'Document concise 3-sentence interview answers for Process vs Thread, Mutex vs Semaphore, Paging & Page Fault, and Deadlock Prevention.',
          refLessonId: 'les-cs-os',
          resources: [
            { type: 'lesson', label: 'Processes, Virtual Memory & Deadlocks', refId: 'les-cs-os' },
            { type: 'lesson', label: 'Semaphores & Mutex', refId: 'csf-os-coa-semaphores-mutex' },
            { type: 'aptitude', label: 'Operating Systems Practice', refId: 'Operating Systems (81–90)' },
          ],
        },
        {
          id: 'lp-s08-d16',
          orderIndex: 16,
          dayNumber: 16,
          title: 'Computer Networks: From URL Entry to TLS Response',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Walk coherently through DNS resolution, TCP 3-way handshake, TLS negotiation, HTTP exchange, and connection teardown.',
          explanation:
            '"What happens when you type a URL into a browser?" is the classic Computer Networks anchor because it lets an interviewer steer naturally into DNS, TCP/UDP, TLS, caching, HTTP methods, or load balancing. Narrate the exact packet chronology cleanly: cache check and recursive DNS resolution, TCP 3-way handshake (SYN, SYN-ACK, ACK) establishing sequence numbers, TLS handshake authenticating the server certificate and deriving symmetric session keys, HTTP request/response (status codes, headers, stateless cookies/tokens), and rendering/keep-alive reuse.',
          keyConcepts: [
            'DNS lookup hierarchy: browser/OS cache → resolver → root → TLD → authoritative server',
            'TCP (ordered, reliable, flow/congestion control) vs UDP (low-overhead datagrams)',
            'TLS hybrid crypto: asymmetric certs for key exchange/auth, fast symmetric cipher for bulk traffic',
            'HTTP idempotency & status codes: 2xx success, 3xx redirect/cache, 4xx client error, 5xx server error',
          ],
          examples: [
            {
              title: 'Why TLS Uses Both Asymmetric and Symmetric Encryption',
              body: 'During the handshake, asymmetric cryptography (public/private key + CA certificate chain) proves server identity and safely agrees on a shared session secret. Once established, the connection switches to symmetric encryption (e.g., AES-GCM) because symmetric ciphers are orders of magnitude faster and lower-CPU for megabytes of HTTP payloads.',
              explanation:
                'This directly answers the #1 follow-up after "HTTPS encrypts data with TLS."',
            },
          ],
          practiceTask:
            'Draw the full URL-to-response sequence on one page labeling exact layers (Application, Transport, Network, Link), port numbers (53, 80, 443), and one failure mode at each stage (NXDOMAIN, timeout, cert mismatch, 502).',
          commonMistakes: [
            'Claiming HTTPS encrypts the entire HTTP payload with RSA public keys',
            'Forgetting TCP is connection-oriented and confusing HTTP statelessness with TCP connection state',
            'Calling POST idempotent or mixing up 401 (unauthenticated) vs 403 (forbidden)',
          ],
          quickRevision: [
            'Which HTTP status code distinguishes "not logged in" from "logged in but lacking permission"?',
            'Give two real workloads where UDP is preferred over TCP and explain why.',
          ],
          completionTask:
            'Practice narrating the full URL-to-response lifecycle aloud in under 2.5 minutes without checking your diagram.',
          refLessonId: 'les-cs-cn',
          resources: [
            { type: 'lesson', label: 'TCP/UDP, DNS, HTTP/HTTPS & TLS', refId: 'les-cs-cn' },
            { type: 'lesson', label: 'SSL/TLS Handshake', refId: 'csf-cn-ssl-tls' },
            { type: 'aptitude', label: 'Computer Networks Practice', refId: 'Computer Networks (71–80)' },
          ],
        },
      ],
    },
    {
      id: 'mod-s08-m04',
      orderIndex: 4,
      title: 'SQL & Programming Language Rounds',
      dayRange: 'Days 17–21',
      summary:
        'Execute live SQL queries calmly across joins, NULL edge cases, CTEs, and window functions, and defend memory, reference, concurrency, and GC nuances in your primary language.',
      estimatedMinutes: 255,
      assessmentNote:
        'Exit check: pass 4 linked SQL sandbox problems from scratch while stating logical execution order, and answer 6 language runtime traps without guessing.',
      lessons: [
        {
          id: 'lp-s08-d17',
          orderIndex: 17,
          dayNumber: 17,
          title: 'Live SQL Strategy: Joins, NULLs & Anti-Joins',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Write accurate multi-table SQL under interview scrutiny by checking join cardinality, filtering placement, and SQL three-valued NULL logic.',
          explanation:
            'Live SQL rounds punish silent bugs far more than syntax errors: accidentally dropping unmatched rows with a WHERE filter on a LEFT JOIN, multiplying totals in a many-to-many join, or breaking `NOT IN` when a subquery contains a single `NULL`. Always start by stating the output grain ("one row per unplaced student"), confirm join keys and uniqueness, narrate SQL logical execution order (`FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`), and explicitly test NULL edge cases before submitting.',
          keyConcepts: [
            'Output grain check: state what a single output row represents before typing SELECT',
            'Anti-join safety: `LEFT JOIN ... WHERE right.id IS NULL` or `NOT EXISTS` beats `NOT IN` with NULLs',
            'WHERE filter on right table silently converts a LEFT JOIN into an INNER JOIN',
            'Three-valued logic: `NULL = NULL` evaluates to UNKNOWN, never TRUE; use `IS NULL` / `COALESCE`',
          ],
          examples: [
            {
              title: 'Anti-Join Pattern for Unplaced Students',
              body: 'Goal: list every student without any row in `offers`, sorted alphabetically.',
              code: `SELECT s.name
FROM students s
LEFT JOIN offers o ON s.id = o.student_id
WHERE o.id IS NULL
ORDER BY s.name ASC;`,
              language: 'sql',
              explanation:
                'Checking `o.id IS NULL` works even if `offers` has duplicate rows per student or nullable columns—just be cautious if `o` can have multiple rows when counting, using `DISTINCT` or `NOT EXISTS` where needed.',
            },
          ],
          practiceTask:
            'Solve Students Without Offers (LEFT JOIN) and Missing Phone Numbers Fallback in the SQL Sandbox, verifying row counts manually against the preview tables.',
          commonMistakes: [
            'Filtering a LEFT JOIN right-table column in `WHERE` (e.g., `WHERE o.status = "ACCEPTED"`) instead of inside `ON`',
            'Using `NOT IN (SELECT col ...)` without realizing one `NULL` makes the entire predicate return empty',
            'Forgetting `ORDER BY` ties when deterministic ordering is requested',
          ],
          quickRevision: [
            'Why can `WHERE x NOT IN (1, 2, NULL)` return zero rows?',
            'Where should you place a right-table filter if you still want unmatched left rows preserved?',
          ],
          completionTask:
            'Pass both Students Without Offers and Missing Phone Numbers Fallback in the SQL Sandbox.',
          refLessonId: 'les-sql-joins',
          resources: [
            { type: 'lesson', label: 'Joins, GROUP BY & HAVING', refId: 'les-sql-joins' },
            { type: 'sql', label: 'Students Without Offers (LEFT JOIN)', refId: 'sql-left-join-unplaced' },
            { type: 'sql', label: 'Missing Phone Numbers Fallback', refId: 'sql-null-coalesce' },
          ],
        },
        {
          id: 'lp-s08-d18',
          orderIndex: 18,
          dayNumber: 18,
          title: 'Aggregation, Subqueries & CTE Decomposition',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Decompose multi-step analytical questions into readable, testable CTEs instead of deeply nested subqueries.',
          explanation:
            'In live SQL interviews, cramming three aggregations inside nested parentheses causes mistakes you cannot debug aloud. Common Table Expressions (`WITH`) turn a complex question into named, self-documenting pipeline steps—aggregate first, compute overall benchmarks second, filter and join last. Also remind yourself of aggregate quirks: `COUNT(*)` counts rows including NULLs while `COUNT(col)` skips NULLs, `WHERE` cannot see aggregate aliases, and integer division in some dialects truncates averages unless you cast cleanly.',
          keyConcepts: [
            'Pipeline readability: one logical transformation per named CTE',
            '`COUNT(*)` vs `COUNT(col)` vs `COUNT(DISTINCT col)` NULL semantics',
            'Correlated subquery mental model (inner query depends on outer row) vs uncorrelated CTE',
            '`WHERE` (pre-group row filter) vs `HAVING` (post-group aggregate filter)',
          ],
          examples: [
            {
              title: 'Multi-Step Branch Offer Share Using Two CTEs',
              body: 'Goal: return branches whose total offers exceed the average offers across all branches.',
              code: `WITH branch_counts AS (
    SELECT branch, COUNT(*) AS offers_cnt
    FROM offers
    GROUP BY branch
),
avg_cnt AS (
    SELECT AVG(offers_cnt) AS avg_offers
    FROM branch_counts
)
SELECT branch, offers_cnt
FROM branch_counts
WHERE offers_cnt > (SELECT avg_offers FROM avg_cnt)
ORDER BY offers_cnt DESC, branch ASC;`,
              language: 'sql',
              explanation:
                'Separating `branch_counts` from `avg_cnt` makes verifying intermediate outputs trivial in an interview conversation.',
            },
          ],
          practiceTask:
            'Solve Average Offer Package By Branch and Top Branch Share Of Total Offers in the SQL Sandbox, explaining the grain of each intermediate CTE aloud.',
          commonMistakes: [
            'Referencing a `SELECT` alias inside `WHERE` (invalid in standard SQL logical order)',
            'Mixing non-aggregated columns with `GROUP BY` without including them in the grouping key',
            'Averaging row-level salaries directly when you meant the average of branch averages (Simpson-style distortion)',
          ],
          quickRevision: [
            'Difference between `COUNT(*)` and `COUNT(phone)` when 2 of 5 rows have NULL phone?',
            'When does a correlated subquery behave differently from a single uncorrelated CTE?',
          ],
          completionTask:
            'Pass Average Offer Package By Branch and Top Branch Share Of Total Offers in the SQL Sandbox.',
          resources: [
            { type: 'sql', label: 'Average Offer Package By Branch', refId: 'sql-multi-table-offers' },
            { type: 'sql', label: 'Top Branch Share Of Total Offers', refId: 'sql-cte-chain' },
          ],
        },
        {
          id: 'lp-s08-d19',
          orderIndex: 19,
          dayNumber: 19,
          title: 'Window Functions in Live Data Interviews',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Choose accurately between `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`, and `LEAD` for top-N-per-group and delta questions.',
          explanation:
            'Whenever an interviewer asks for "top scorer per branch," "second highest salary," or "day-over-day change without collapsing rows," window functions are the clean idiomatic tool. Unlike `GROUP BY`, `OVER (PARTITION BY ... ORDER BY ...)` preserves every input row while attaching group-scoped rankings or neighbor values. You must also articulate tie semantics crisply: `ROW_NUMBER` breaks ties arbitrarily into `1, 2, 3`; `RANK` ties and skips (`1, 1, 3`); `DENSE_RANK` ties without gaps (`1, 1, 2`). Wrap the windowed query in a CTE before filtering `WHERE rnk <= k`, because window functions execute after `WHERE`.',
          keyConcepts: [
            'Tie behavior: `ROW_NUMBER()` (unique sequence), `RANK()` (gaps), `DENSE_RANK()` (no gaps)',
            'Filtering rule: window functions cannot appear inside `WHERE`—compute in a CTE, filter outside',
            'Offset functions: `LAG(col, offset, default)` and `LEAD(col, offset, default)` for sequential deltas',
            'Partitioning resets counters/lookbacks cleanly per entity without leaking across groups',
          ],
          examples: [
            {
              title: 'Top Scorer Per Branch + Day-Over-Day Delta',
              body: 'Two classic interview window templates side by side.',
              code: `-- Top scorer per branch (preserves ties)
WITH ranked AS (
    SELECT branch, name, score,
           DENSE_RANK() OVER (PARTITION BY branch ORDER BY score DESC) AS rnk
    FROM marks
)
SELECT branch, name, score
FROM ranked
WHERE rnk = 1
ORDER BY branch ASC;

-- Day-over-day delta (defaulting first day to 0)
SELECT study_date, solved_count,
       solved_count - LAG(solved_count, 1, solved_count) OVER (ORDER BY study_date) AS delta
FROM daily_logs
ORDER BY study_date ASC;`,
              language: 'sql',
              explanation:
                'Explain why `DENSE_RANK()` beats `LIMIT 1` (handles per-group ties) and why passing `solved_count` as the third argument to `LAG` yields a clean `0` delta on day one rather than `NULL`.',
            },
          ],
          practiceTask:
            'Solve Top Scorer Per Branch and Day-Over-Day Solved Delta in the SQL Sandbox, then explain orally how your first query output would change if two students tied at 95.',
          commonMistakes: [
            'Putting `WHERE DENSE_RANK() OVER (...) = 1` directly inside the same query block',
            'Using `RANK()` instead of `DENSE_RANK()` when asked for "all second-highest salaries"',
            'Forgetting `PARTITION BY` when computing deltas across multiple independent users',
          ],
          quickRevision: [
            'For scores `[95, 95, 91]`, what values do `ROW_NUMBER`, `RANK`, and `DENSE_RANK` assign?',
            'Why must a window-function filter live outside the query block that computes it?',
          ],
          completionTask:
            'Pass both Top Scorer Per Branch and Day-Over-Day Solved Delta in the SQL Sandbox.',
          refLessonId: 'les-sql-window',
          resources: [
            { type: 'lesson', label: 'CTEs & Window Functions', refId: 'les-sql-window' },
            { type: 'sql', label: 'Top Scorer Per Branch', refId: 'sql-window-rank' },
            { type: 'sql', label: 'Day-Over-Day Solved Delta', refId: 'sql-window-lag-growth' },
          ],
        },
        {
          id: 'lp-s08-d20',
          orderIndex: 20,
          dayNumber: 20,
          title: 'Language Deep Dive: Memory, References & Runtime',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Explain stack vs heap allocation, parameter passing, immutability, and equality semantics in your primary interview language.',
          explanation:
            'Language rounds separate developers who merely use syntax from those who know what the runtime does when code executes. Know how your primary language stores locals versus objects, how arguments cross function boundaries (Java always passes by value—even object references are copied values; Python binds names to objects via pass-by-object-reference; C++ offers explicit value, pointer, and reference semantics), why string immutability enables interning and thread safety, and the exact contract binding `equals`/`hashCode` (or `__eq__`/`__hash__`).',
          keyConcepts: [
            'Stack frames (scoped locals, return addresses) vs heap (dynamically sized objects)',
            'Parameter passing semantics without myths ("Java passes references by value")',
            'Equality vs identity (`==` vs `.equals()` in Java; `==` vs `is` in Python)',
            'Hash contract: equal objects must produce identical hash codes or map lookups silently break',
          ],
          examples: [
            {
              title: 'JVM Memory Layout & The String Immutability Question',
              body: 'In Java, each thread owns its own JVM Stack and PC Register, while all threads share the Heap (objects/arrays) and Metaspace (class metadata). Reassigning a parameter reference inside a method (`list = new ArrayList<>()`) does NOT rebind the caller variable—though mutating through the copied reference (`list.add(x)`) IS visible to the caller. Breaking the `equals`/`hashCode` contract strands keys inside the wrong HashMap bucket.',
              explanation:
                'This precision immediately disarms three of the most frequently asked Java/Python/C++ interview questions.',
            },
          ],
          practiceTask:
            'Write a 6-row cheat sheet for YOUR primary language covering: stack vs heap, pass-by semantics, mutable vs immutable types, string concatenation cost in a loop, value vs identity comparison, and hash-key contract.',
          commonMistakes: [
            'Claiming "Java is pass-by-reference for objects" (it copies the reference value)',
            'Concatenating immutable strings with `+=` inside a large loop creating O(n^2) intermediate copies',
            'Mutating a key object after inserting it into a dictionary/HashMap, making it unreachable',
          ],
          quickRevision: [
            'If a Java method reassigns its parameter `arr = new int[]{9}`, what does the caller see?',
            'What happens in a hash map if two objects are equal under `.equals()` but return different `hashCode()` values?',
          ],
          completionTask:
            'Complete your 6-row primary-language runtime sheet and explain each row aloud using a 5-line snippet.',
          refLessonId: 'les-java-jvm',
          resources: [
            { type: 'lesson', label: 'JDK vs JRE vs JVM & Memory Areas', refId: 'les-java-jvm' },
            { type: 'lesson', label: 'String Handling & Immutability', refId: 'csf-oops-string-handling' },
          ],
        },
        {
          id: 'lp-s08-d21',
          orderIndex: 21,
          dayNumber: 21,
          title: 'Concurrency, Garbage Collection & Idiomatic Traps',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Explain automatic vs deterministic resource cleanup, common concurrency pitfalls, and subtle language gotchas clearly.',
          explanation:
            'Round-two language probes often target resource safety and bugs that only appear in production: memory leaks even inside garbage-collected languages (unbounded caches, unclosed listeners/streams), RAII and smart pointers (`unique_ptr` vs `shared_ptr` reference cycles) in C++, Python mutable default arguments and GIL trade-offs for CPU-bound vs I/O-bound workloads, and race conditions in shared-state threads. Being able to state why a bug occurs and the idiomatic fix earns immediate senior-style credibility.',
          keyConcepts: [
            'GC reachability roots vs C++ RAII deterministic destruction',
            'Memory leaks in GC languages: retained references (static lists, forgotten listeners, unclosed handles)',
            'Classic traps: Python mutable defaults (`def f(x=[])`), shallow vs deep copy, C++ dangling pointers',
            'CPU-bound vs I/O-bound concurrency choices (threads vs async I/O vs processes)',
          ],
          examples: [
            {
              title: 'Python Mutable Default Trap & Smart Pointer Cycle',
              body: 'In Python, default arguments are evaluated once at function definition time—not per call.',
              code: `# Bug: shares the same list across calls
def add_item(item, bucket=[]):
    bucket.append(item)
    return bucket

# Fix: create a fresh list per call
def add_item_safe(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket`,
              language: 'python',
              explanation:
                'Compare with C++: two `std::shared_ptr` nodes pointing at each other keep refcounts >= 1 forever—breaking one edge with `std::weak_ptr` eliminates the cycle cleanly.',
            },
          ],
          practiceTask:
            'Review 3 subtle traps specific to your primary language (e.g., C++ `unique_ptr`/`weak_ptr` + Rule of 5, Java checked exceptions + `finally` + `ConcurrentHashMap`, or Python mutable defaults + late-binding closures + GIL) and explain one minimal buggy snippet and its fix for each.',
          commonMistakes: [
            'Assuming garbage collection eliminates all memory leaks',
            'Treating Python multithreading as parallel multi-core acceleration for heavy pure-Python math loops',
            'Forgetting to close file/socket/DB connections in error paths (`with` / `try-with-resources` / RAII)',
          ],
          quickRevision: [
            'How can a Java or Python service still run out of memory despite having a garbage collector?',
            'When do you reach for `std::weak_ptr` over `std::shared_ptr`?',
          ],
          completionTask:
            'Write short buggy-vs-fixed snippets for three traps in your main language and add them to your interview revision notes.',
          refLessonId: 'les-cpp-pointers',
          resources: [
            { type: 'lesson', label: 'Pointers, References & Smart Pointers', refId: 'les-cpp-pointers' },
            { type: 'lesson', label: 'Garbage Collection in Java', refId: 'csf-oops-garbage-collection' },
          ],
        },
      ],
    },
    {
      id: 'mod-s08-m05',
      orderIndex: 5,
      title: 'Behavioral, HR & STAR Framework',
      dayRange: 'Days 22–26',
      summary:
        'Build an authentic, evidence-backed story bank using the STAR structure to navigate ownership, conflict, failure, ambiguity, motivation, and smart candidate questions.',
      estimatedMinutes: 250,
      assessmentNote:
        'Exit check: finalize 6 distinct STAR stories in bullet form—covering teamwork, conflict, failure, ambiguity, initiative, and technical challenge—zero recycled fiction.',
      lessons: [
        {
          id: 'lp-s08-d22',
          orderIndex: 22,
          dayNumber: 22,
          title: 'How Interviewers Evaluate Behavioral Signals',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Decode the hidden trait behind common HR and managerial questions so your answers directly address real engineering habits.',
          explanation:
            'Behavioral interviews operate on one practical premise: recent concrete behavior predicts future team behavior far better than hypothetical wishes. When an interviewer asks "tell me about a disagreement," they are not checking whether you won—they are looking for emotional regulation, respect for peers, data-driven resolution, and willingness to commit once decided. Treat HR prompts as structured case evidence about how you communicate, handle mistakes, prioritize under limits, and grow from feedback.',
          keyConcepts: [
            'Trait mapping: every behavioral prompt probes a concrete work habit (ownership, humility, clarity, follow-through)',
            'Past behavior > hypothetical ("what I actually did" beats "what I would usually do")',
            '"I" vs "we" calibration: credit the team for context, specify "I" for your exact actions',
            'Self-awareness signal: reflecting clearly on what you would refine next time',
          ],
          examples: [
            {
              title: 'Mapping Five HR Prompts to Actual Evaluated Traits',
              body: '1. "Tight deadline?" → scoping & communication under constraint. 2. "Disagreed with teammate?" → respectful debate & data-led resolution. 3. "Made a mistake?" → accountability without blame & preventative habits. 4. "Ambiguous task?" → asking clarifying questions & shipping incrementally. 5. "Why this team?" → informed curiosity beyond pay or brand.',
              explanation:
                'Once you see the trait behind the prompt, picking the right real memory takes seconds instead of guesswork.',
            },
          ],
          practiceTask:
            'Write down 6 real events from college projects, labs, hackathons, clubs, internships, or part-time roles—even small ones count—and tag each event with the behavioral traits it honestly demonstrates.',
          commonMistakes: [
            'Answering in generalities ("I always communicate well") with zero specific incident',
            'Saying "we" throughout the whole answer so the interviewer cannot tell what you personally did',
            'Inventing dramatic corporate-sounding stories when an honest campus-project story is far more believable',
          ],
          quickRevision: [
            'Why do behavioral interviewers reject answers starting with "Usually I would..."?',
            'How should you balance "we" and "I" inside a team-project story?',
          ],
          completionTask:
            'Produce a raw inventory of 6 real personal engineering/team events tagged by trait.',
          resources: [
            { type: 'placement', label: 'Placement Prep Behavioral Guide', note: 'Review HR interview themes and STAR structure.' },
          ],
        },
        {
          id: 'lp-s08-d23',
          orderIndex: 23,
          dayNumber: 23,
          title: 'Building a Real Story Bank With STAR (Situation–Task–Action–Result)',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Structure raw experiences into crisp, balanced 90–120 second STAR stories weighted heavily toward your concrete actions.',
          explanation:
            'Unstructured stories ramble for four minutes of backstory and forget the punchline. The STAR framework keeps answers tight and measurable: **Situation** (brief 15% context so the stakes make sense), **Task** (10% your exact responsibility), **Action** (60% the specific steps, choices, and trade-offs *you* executed), and **Result** (15% observable outcome plus one concise lesson learned). Store stories as bulleted anchor cards rather than rigid scripts so you can pivot flexibly across slightly different prompts.',
          keyConcepts: [
            'Time weighting: ~15% Situation, ~10% Task, ~60% Action, ~15% Result & reflection',
            'Action specificity: name tools, conversations, experiments, and decisions—not vague effort',
            'Multi-use stories: one rich project event can honestly answer deadline, debugging, or learning prompts from different angles',
            'Verifiable results: counts, test outcomes, saved hours, or concrete feedback (never invented metrics)',
          ],
          examples: [
            {
              title: 'Worked STAR Card: Fixing Broken Team Integration Before Demo',
              body: 'S: During a 4-person final-year project sprint, our frontend and API failed to integrate two days before faculty evaluation because endpoint payloads diverged. T: As backend lead, I owned getting core booking flows working reliably for the live demo without dropping validation. A: I paused new features, exported a shared JSON contract table listing exact request/response fields, ran a 30-minute walkthrough with the frontend peer to align on error shapes, wrote 8 integration smoke tests covering edge cases, and deferred dark-mode polish. R: All 5 core demo flows passed cleanly during evaluation with zero runtime crashes, and our team adopted contract-first mock payloads for the next milestone.',
              explanation:
                'Notice the Action section dominates, uses concrete engineering behaviors (contract doc, smoke tests, scope triage), and ends with a modest, believable result and durable habit.',
            },
          ],
          practiceTask:
            'Convert 3 of your Day 22 raw events into structured STAR bullet cards, timing each spoken delivery so it lands cleanly between 90 and 120 seconds.',
          commonMistakes: [
            'Spending 75 seconds explaining project setup and only 10 seconds on what you actually did',
            'Ending with "and it went fine" instead of stating a concrete outcome and takeaway',
            'Reciting a memorized paragraph word-for-word, losing warmth and stalling if interrupted',
          ],
          quickRevision: [
            'What percentage of speaking time should go to the Action section in a strong STAR story?',
            'Why is a bullet-card story bank more adaptable than fixed Q&A scripts?',
          ],
          completionTask:
            'Save your first 3 complete STAR anchor cards with explicit Situation, Task, Action, and Result bullets.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Cross-reference HR competencies with your story bank.' },
          ],
        },
        {
          id: 'lp-s08-d24',
          orderIndex: 24,
          dayNumber: 24,
          title: 'Handling Conflict, Feedback & Ownership Questions',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Navigate interpersonal friction, tough feedback, and ownership prompts constructively without blaming peers or sounding passive.',
          explanation:
            'Conflict questions expose maturity fast. Two opposite extremes fail immediately: posing as someone who "never disagrees with anyone" (sounds disengaged or dishonest) and portraying yourself as the lone hero surrounded by lazy teammates (signals toxicity). Strong engineers describe disagreement over *ideas and trade-offs*, not personalities: explain the other person’s valid concern fairly, describe the experiment or criterion you proposed to evaluate both options objectively, note how you reached agreement or escalated calmly, and show how the relationship stayed intact.',
          keyConcepts: [
            'Steel-man the other viewpoint: prove you listened to why your teammate favored another approach',
            'Objective tie-breakers: prototype, benchmark, deadline constraint, or user requirement',
            'Receiving feedback cleanly: non-defensive pause → clarify → behavior change → measurable follow-up',
            'Healthy escalation: solve 1-on-1 first, involve mentors/leads with options rather than complaints',
          ],
          examples: [
            {
              title: 'Disagreement Over Tech Stack in a Capstone Team',
              body: 'A teammate wanted microservices with three databases for a small campus portal; I worried deployment complexity would jeopardize our 5-week deadline. Instead of dismissing their goal (scalability learning), I suggested writing down both architectures alongside deployment steps and weekly milestones. Seeing setup alone took two weeks, we agreed on a clean modular monolith with clear service boundaries and separated schemas so we met the deadline while preserving a future split path.',
              explanation:
                'Zero ego, fair representation of the peer’s intent, pragmatic criteria, and preserved collaboration.',
            },
          ],
          practiceTask:
            'Draft STAR bullet cards for (1) a constructive disagreement with a peer or reviewer, and (2) a specific piece of critical feedback you received and turned into a concrete habit.',
          commonMistakes: [
            'Picking a conflict where you obviously sabotaged or condescended toward a teammate',
            'Describing a fake conflict ("we disagreed about button blue vs green") with zero stakes',
            'Claiming "no one has ever given me negative feedback"',
          ],
          quickRevision: [
            'What does it mean to "steel-man" a teammate’s viewpoint in a conflict story?',
            'Name two weak patterns that instantly hurt a disagreement answer.',
          ],
          completionTask:
            'Add your Conflict and Feedback STAR cards to your story bank (5 cards total).',
          resources: [
            { type: 'blogs', label: 'Engineering Blogs', note: 'Read practical engineering collaboration perspectives.' },
          ],
        },
        {
          id: 'lp-s08-d25',
          orderIndex: 25,
          dayNumber: 25,
          title: 'Failure, Ambiguity & Learning-Agility Conversations',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Discuss real setbacks and unfamiliar problems with candor, personal accountability, and concrete safeguards built afterward.',
          explanation:
            'Disguised brags like "my biggest weakness is working too hard" erode credibility instantaneously. Interviewers respect candidates who can name a real technical or planning failure—breaking a demo, missing an edge case, underestimating schema migration time, or hesitating to ask for help early—own their exact share of the miss without excuses, explain what they fixed immediately, and highlight the permanent safeguard they carry today (checklists, tests, early time-boxed spikes). Same for ambiguity: show how you turn fuzzy requests into small testable assumptions rather than waiting frozen for perfect specs.',
          keyConcepts: [
            'Genuine failure criteria: real stakes, personal contribution, zero blame shifting, durable safeguard',
            'Weakness honesty: name an actual developing skill + the system you use to manage it today',
            'Ambiguity playbook: frame unknowns → propose default assumption → validate smallest slice quickly',
            'Learning agility evidence: how you broke down an unfamiliar stack via docs, tiny spikes, and verification',
          ],
          examples: [
            {
              title: 'Genuine Mistake With a Lasting Safeguard',
              body: 'During a club hackathon submission, I committed an API fix directly onto the main branch without testing empty database state, crashing the judge startup check on the first run. I owned the error immediately, rolled back to the last working commit while fixing the null check locally, verified startup from a fresh seed script, and set up a simple two-step rule on future projects: never push directly before running a clean-start smoke check on a feature branch.',
              explanation:
                'Credible, grounded, zero deflection, and highlights practical engineering hygiene built directly from experience.',
            },
          ],
          practiceTask:
            'Write STAR bullet cards for (1) a genuine mistake or missed target, and (2) a task with unclear requirements or an unfamiliar tool you learned quickly.',
          commonMistakes: [
            'Using cliché pseudo-weaknesses ("I am a perfectionist") instead of an honest growth area',
            'Stopping at the apology without explaining what preventative habit changed afterward',
            'Spending half the story arguing why someone else caused the failure',
          ],
          quickRevision: [
            'What four elements turn a real mistake story into a strong trust signal?',
            'When given an ambiguous task, why is proposing a concrete assumption better than asking ten vague questions?',
          ],
          completionTask:
            'Complete your 6+ card STAR story bank covering every core behavioral theme.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Verify every behavioral theme has a matching real event.' },
          ],
        },
        {
          id: 'lp-s08-d26',
          orderIndex: 26,
          dayNumber: 26,
          title: 'Motivation, Values, Role Alignment & Questions to Ask Back',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Prepare informed, genuine answers for "Why this role/company?" and ask thoughtful reverse-interview questions that evaluate team fit.',
          explanation:
            'Interviews are two-way decisions. Generic flattery ("you are a leading global innovative company") signals zero research and blends in with hundreds of applicants. Connect concrete facts—a product surface, engineering challenge, team domain, or learning environment—directly to what you have already built and want to grow into next. At the end, when invited to ask questions, avoid items answered on the homepage; ask about onboarding milestones, how code reviews and mentorship work, how the team defines success in the first 90 days, and what hard engineering problems sit on the roadmap.',
          keyConcepts: [
            'Alignment formula: Specific company/team signal + Your demonstrated evidence + Mutual growth fit',
            'Two-way evaluation: spotting healthy mentorship, engineering rigor, and realistic expectations',
            'High-signal closing questions: first-90-day success, review culture, incident handling, product roadmap',
            'Compensation/logistics poise: stay professional, ask timelines calmly, research bands privately',
          ],
          examples: [
            {
              title: 'Three Sharp Reverse-Interview Questions',
              body: '1. "What distinguishes an entry-level engineer who thrives in their first six months on this team from one who struggles?" 2. "Could you walk me through a recent design review or bug post-mortem—how do junior engineers participate?" 3. "Which part of this system currently carries the most interesting scaling or data-quality challenge?"',
              explanation:
                'Every question invites a real story from the interviewer, reveals culture honestly, and signals professional curiosity.',
            },
          ],
          practiceTask:
            'Pick one real target company or role description, list 3 concrete facts about its product/engineering work, connect 2 of them to your actual projects, and write 5 tailored closing questions (2 technical, 2 team-culture, 1 process).',
          commonMistakes: [
            'Saying "No questions, everything was super clear" at the end of a hiring manager round',
            'Reading homepage marketing slogans verbatim when asked why you applied',
            'Opening compensation debates aggressively before understanding the full role scope and offer stage',
          ],
          quickRevision: [
            'What three ingredients make a "Why this role?" answer believable?',
            'Name two questions you can ask an interviewer to reveal real mentorship quality.',
          ],
          completionTask:
            'Save your 5 tailored closing questions and practice a 45-second honest role-alignment answer.',
          resources: [
            { type: 'placement', label: 'Placement Prep Section', note: 'Review company-readiness checklist before applying.' },
          ],
        },
      ],
    },
    {
      id: 'mod-s08-m06',
      orderIndex: 6,
      title: 'Communication, Mock Tech & Mock HR Interviews',
      dayRange: 'Days 27–30',
      summary:
        'Polish vocal clarity and active listening, then run full-length timed mock technical and HR simulations and turn feedback into a calm day-before protocol.',
      estimatedMinutes: 245,
      assessmentNote:
        'Capstone check: complete both full mocks with scored rubrics (problem solving, CS accuracy, communication, STAR depth) and close your top 3 repeating gaps.',
      lessons: [
        {
          id: 'lp-s08-d27',
          orderIndex: 27,
          dayNumber: 27,
          title: 'Clear Technical Communication & Active Listening',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Tighten pacing, eliminate filler overload, answer the exact question asked, and handle interruptions gracefully.',
          explanation:
            'Smart candidates routinely lose points simply by burying their answer under three minutes of unfocused preamble. Practice the headline-first habit: deliver a direct 1-sentence answer first, support it with two concrete reasons or examples, then pause and let the interviewer pull deeper if desired. Just as important is active listening—notice when an interviewer nudges you toward a constraint, changes scale requirements, or interrupts to redirect time; pivoting immediately shows coachability rather than stubbornness.',
          keyConcepts: [
            'Headline-first delivery: Answer → Reason/Evidence → Optional detail or check-in',
            'Checking understanding: "Should I go deeper into the locking scheme or stay at API level?"',
            'Pacing hygiene: a calm 2-second pause beats frantic "um/like" loops every time',
            'Signal reading: adapting when an interviewer redirects scope or speeds up the clock',
          ],
          examples: [
            {
              title: 'Headline-First vs Rambling Explanation',
              body: 'Question: "Should we cache user profile reads in memory or Redis?" Rambling: starts with CPU history, mentions browsers, circles back to TTLs, forgets the verdict. Headline-first: "For a multi-instance backend, I would pick a shared Redis cache so all servers stay consistent after profile updates. Single-process in-memory caching is faster with zero network hop, so it fits immutable config, but profiles mutate and would diverge across instances unless synced. The trade-off is one extra network round-trip and handling cache invalidation on writes."',
              explanation:
                'Direct answer in sentence one, exact trade-off in sentence two, subtle edge case in sentence three—under 25 seconds total.',
            },
          ],
          practiceTask:
            'Record yourself answering 5 random technical questions on your phone (90-second cap each). Replay with a tally sheet counting: filler words, seconds until headline answer, and moments you answered something slightly different than asked.',
          commonMistakes: [
            'Treating a 2-second thinking pause as awkward silence and blurting out half-formed guesses',
            'Talking straight through an interviewer’s clarifying hint without noticing',
            'Delivering 4-minute answers when the round only has 20 minutes left for coding',
          ],
          quickRevision: [
            'What are the three parts of headline-first technical communication?',
            'Why does asking "Would you like me to go deeper on X?" help time management?',
          ],
          completionTask:
            'Complete your 5-question audio review and note the single verbal habit to fix in tomorrow’s mock.',
          resources: [
            { type: 'lesson', label: '5-Step Live Coding Interview Framework', refId: 'les-pl-framework' },
          ],
        },
        {
          id: 'lp-s08-d28',
          orderIndex: 28,
          dayNumber: 28,
          title: 'Full Mock Technical Interview Simulation',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 75,
          objective:
            'Simulate a realistic 60-minute live technical interview combining project deep dive, DSA live coding, SQL, and Core CS probing.',
          explanation:
            'Practice fragments build ingredients, but only an uninterrupted simulation exposes stamina loss, clock anxiety, and context-switching fatigue between coding and theory. Run a strict 60-minute block with zero notes, zero browser searches, and audible narration throughout: 10 minutes of intro + project interrogation, 30 minutes on one unseen medium DSA problem using the full 5-step loop, 10 minutes on one live SQL query, and 10 minutes of rapid-fire OOP/DBMS/OS/CN questions. Record audio or video if practicing solo so you can grade evidence honestly afterward.',
          keyConcepts: [
            'Strict realism: no peeking at hints, docs, or pre-written code during the clock',
            'Context switching: resetting composure quickly between DSA, SQL, and CS rounds',
            'Five-axis rubric (1–4): Clarifying, Technical Correctness, Edge Cases/Testing, Communication, Recovery',
            'Mandatory 15-minute cooldown review right after finishing while memory is fresh',
          ],
          examples: [
            {
              title: 'Sample 60-Minute Technical Mock Scorecard',
              body: 'Segment 1 (0–10m): Intro + 1 project trade-off defense (target: 90s intro, clear constraints). Segment 2 (10–40m): Count Connected Land Regions OR Kth Largest Element (target: 5-step loop + hand trace). Segment 3 (40–50m): Top 2 Latest Submissions Per Student in SQL Sandbox. Segment 4 (50–60m): ACID vs Isolation, Process vs Thread, TCP vs UDP, HashMap equality contract.',
              explanation:
                'Scoring each segment separately prevents hiding a weak SQL or testing habit behind a strong DSA score.',
            },
          ],
          practiceTask:
            'Execute the full 60-minute simulation right now with a peer or solo camera recording. Grade all 5 rubric axes honestly (1–4) with one timestamped quote justifying each score.',
          commonMistakes: [
            'Pausing the timer mid-problem to check syntax or peek at solutions',
            'Skipping the hand dry-run when the timer nears 40 minutes instead of verifying what exists',
            'Recording vague feedback like "need to study more DSA" instead of naming the exact breakdown step',
          ],
          quickRevision: [
            'What five rubric axes should you grade immediately after a technical mock?',
            'Why must every mock note cite at least one specific moment or timestamp?',
          ],
          completionTask:
            'Finish the 60-minute mock technical round, pass the linked SQL/DSA problems, and write your 5-axis scorecard with top 3 fixes.',
          resources: [
            { type: 'problem', label: 'Count Connected Land Regions', refId: 'count-connected-regions' },
            { type: 'problem', label: 'Kth Largest Element', refId: 'kth-largest-element' },
            { type: 'sql', label: 'Top 2 Latest Submissions Per Student', refId: 'sql-window-row-number' },
            { type: 'assessments', label: 'My Assessments', note: 'Log timed mock completion and compare scores.' },
          ],
        },
        {
          id: 'lp-s08-d29',
          orderIndex: 29,
          dayNumber: 29,
          title: 'Full Mock HR & Managerial Interview Simulation',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 65,
          objective:
            'Run a realistic 40-minute behavioral and managerial conversation evaluating story depth, honesty, self-awareness, and closing questions.',
          explanation:
            'Behavioral skills decay quickly when only practiced inside your head. Run an uninterrupted 40-minute mock using random prompts drawn across all themes: intro + motivation (5 min), 4–5 deep STAR questions with realistic follow-ups like "what would you do differently?" and "who disagreed with you?" (25 min), role logistics & values check (5 min), and your closing reverse-interview questions (5 min). Watch for rambling beyond 2 minutes, vague "we" phrasing, defensive tone during probing, or inconsistent details across stories.',
          keyConcepts: [
            'Follow-up resilience: answering unplanned probes without repeating the same sentence',
            'Timing discipline: keeping each STAR core answer near 90–120 seconds',
            'Vocal warmth & steadiness: natural cadence, eye contact with camera/interviewer, composed posture',
            'Closing ownership: landing 3 specific, thoughtful questions naturally',
          ],
          examples: [
            {
              title: 'Realistic HR & Managerial Prompt Set (8 Questions)',
              body: '1. Tell me about yourself and what engineering work energizes you right now. 2. Walk me through a project decision you changed mid-way. 3. Tell me about a teammate disagreement and how it ended. 4. Describe a real technical mistake and what changed afterward. 5. Give an example of handling ambiguity or incomplete specs. 6. Tell me about a tight deadline where you had to cut scope. 7. Why this role and domain? 8. What questions do you have for us?',
              explanation:
                'Mix these in random order so you practice retrieving the right real anchor card spontaneously rather than in fixed sequence.',
            },
          ],
          practiceTask:
            'Run the full 40-minute HR mock aloud (with a friend/mentor or recorded solo), scoring every answer on Clarity, Honesty/Specificity, Action Focus, Timing (<2 min), and Composure.',
          commonMistakes: [
            'Using the exact same single project story for four consecutive prompts when you have others',
            'Answering follow-up questions defensively instead of reflecting thoughtfully',
            'Ending abruptly once you finish answering Question 7 without preparing real questions back',
          ],
          quickRevision: [
            'Why should you randomize behavioral prompt order during a mock?',
            'What warning sign indicates a STAR story has drifted too heavily into Situation?',
          ],
          completionTask:
            'Complete the 40-minute HR simulation and document 2 concrete delivery adjustments plus 1 story that needs sharper Result wording.',
          resources: [
            { type: 'placement', label: 'Placement Prep Hub', note: 'Review behavioral evaluation checklist.' },
          ],
        },
        {
          id: 'lp-s08-d30',
          orderIndex: 30,
          dayNumber: 30,
          title: 'Debrief Rubric, Feedback Loops & Day-Before Protocol',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Synthesize mock findings into a prioritized gap-closure plan and a calm, distraction-free protocol for the 24 hours before any real interview.',
          explanation:
            'Finishing a series does not end learning—it gives you a durable calibration system. Consolidate every gap revealed on Days 28 and 29 into a three-bucket debrief table: Quick Polish (fixing habits like missing edge-case traces or long intros), Targeted Study (specific CS/SQL/DSA gaps drilled cleanly over a few focused hours), and Long-Term Growth (bigger skills like system design depth). Finally, write your calm day-before protocol: light revision only, zero cramming of unfamiliar hard problems, environment/audio/editor checks, hydration, and full sleep so your working memory actually shows up tomorrow.',
          keyConcepts: [
            'Three-bucket debrief: Quick Polish vs Targeted Study vs Long-Term Growth',
            'Post-interview log (within 2 hours): exact questions asked, stumble points, what went cleanly',
            'Day-before anti-cram rule: preserve mental sharpness over last-minute novelty panic',
            'Technical logistics check: webcam, mic, quiet lighting, blank IDE tab, water, backup hotspot',
          ],
          examples: [
            {
              title: '24-Hour Calm Execution Timeline',
              body: 'T-24h: Skim your 1-page project cards, 6 STAR bullet cards, and top 5 personal mistake reminders (45 min max). T-12h: Step away from coding; dinner, screen break, 7–8 hours sleep. T-2h: Light warm-up (one easy array or SQL query just to wake up typing fluency—zero hard grinders). T-15m: Test mic/camera/network, silence notifications, keep blank scratchpad and water beside you.',
              explanation:
                'Consistent calm routines beat frantic late-night cramming every single time because interviews test live retrieval and composure.',
            },
          ],
          practiceTask:
            'Build your permanent Interview Debrief Sheet summarizing your Day 28 and Day 29 gaps across the 3 buckets, and draft your personal 24-hour pre-interview checklist.',
          commonMistakes: [
            'Attempting 8 unfamiliar hard problems at midnight before an interview and exhausting working memory',
            'Skipping post-interview journaling, guaranteeing you repeat the exact same blind spot next month',
            'Testing microphone, screen sharing, or IDE settings only two minutes before joining the call',
          ],
          quickRevision: [
            'What belongs in your 45-minute T-24h light review—and what should stay closed?',
            'Why should you log real interview questions within two hours of ending the call?',
          ],
          completionTask:
            'Finalize your Debrief Sheet, 3-bucket repair plan, and 24-hour logistics checklist to mark Series 08 complete.',
          resources: [
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
            { type: 'placement', label: 'Placement Prep Hub', note: 'Keep practicing targeted weak areas ahead of drives.' },
          ],
        },
      ],
    },
  ],
};
