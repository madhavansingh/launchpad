import type { LearningPathSeed } from './types';

export const SERIES_01_DSA: LearningPathSeed = {
  id: 'path-dsa-90',
  slug: 'dsa-in-90-days',
  seriesNumber: 1,
  title: 'DSA in 90 Days',
  shortTitle: 'DSA 90',
  category: 'DSA & Problem Solving',
  badge: 'Core placement track',
  description:
    'Build rock-solid Data Structures and Algorithms fluency in C++ over 90 structured daily lessons—from complexity analysis and arrays through graphs, dynamic programming, and timed mock interviews.',
  overview:
    'This 90-day track replaces random problem hopping with a deliberate, pattern-first progression. Every day teaches one core intuition, invariant, or data structure in C++, pairs it with a complete worked example, asks you to dry-run or implement a focused task, highlights common pitfalls, and closes with active-recall prompts and a concrete completion checkpoint. You will work through all core Launchpad DSA problems, reinforced by curated sheet tracks and post-attempt references.',
  durationDays: 90,
  estimatedHours: 90,
  level: 'Beginner to Intermediate',
  language: 'C++',
  isDayByDay: true,
  prerequisites: [
    'Basic C++ syntax: variables, loops, conditionals, and functions',
    'Comfort compiling and running a small C++17 program locally or in an editor',
    'Willingness to trace small inputs by hand before reading reference solutions',
  ],
  learningObjectives: [
    'Estimate time and space complexity accurately using Big-O before coding',
    'Select the right pattern—binary search, hashing, sliding window, two pointers, recursion, greedy, BFS/DFS, or DP—from problem constraints',
    'Implement and reason about arrays, strings, linked lists, stacks, queues, trees, BSTs, heaps, tries, DSU, and graphs in idiomatic C++ STL',
    'Communicate brute-force, optimization, edge cases, and complexity clearly under interview time limits',
  ],
  expectedOutcomes: [
    'Confidently translate problem statements into invariants and clean C++17 solutions',
    'Debug off-by-one, integer overflow, null pointer, and cycle edge cases systematically',
    'Complete timed coding rounds with structured clarification, dry runs, and complexity breakdowns',
    'Maintain a concise personal pattern notebook covering all 12 core algorithmic families',
  ],
  completionCriteria: [
    'Finish all 90 daily lessons and check off every module assessment checkpoint',
    'Solve all 15 linked Launchpad DSA practice problems independently before reviewing references',
    'Complete the 3 timed mock-interview simulations in Module 13 with written post-mortems',
  ],
  targetRoles: [
    'Software Development Engineer (SDE)',
    'Backend / Systems Engineer Intern',
    'Full-Stack Developer Trainee',
    'Campus Placement Technical Candidate',
  ],
  targetGoals: [
    'Build strong DSA fundamentals from scratch in C++',
    'Prepare systematically for online coding assessments and technical interviews',
    'Transition from brute-force coding to invariant-driven optimal solutions',
  ],
  recommendedOrder: 1,
  featured: true,
  modules: [
    {
      id: 'lp-s01-m01',
      orderIndex: 1,
      title: 'Foundations, Complexity & Arrays',
      dayRange: 'Days 1–7',
      summary:
        'Establish fast C++ STL habits, reason rigorously about Big-O time and space bounds, and master foundational contiguous-memory techniques including prefix sums, Kadane’s algorithm, and XOR uniqueness.',
      estimatedMinutes: 420,
      assessmentNote:
        'Explain the time/space complexity of any single or nested loop on sight and solve Maximum Subarray Sum plus Find Single Unique Element without hints.',
      lessons: [
        {
          id: 'lp-s01-d01',
          orderIndex: 1,
          dayNumber: 1,
          title: 'How to Think About Algorithms & C++ STL Setup',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Configure a reliable C++17 problem-solving workflow and adopt the five-step loop: clarify, brute-force, optimize, code, and dry-run.',
          explanation:
            'Strong algorithm solvers rarely jump straight to typing code. They treat each problem as a transformation from input constraints to a guaranteed invariant, starting with the simplest correct brute-force approach so they truly understand the problem boundary. In C++17, pairing fast standard I/O with core STL containers such as vector, string, unordered_map, and algorithm utilities removes boilerplate so your focus stays on logic. Setting up a repeatable template on day one prevents syntax friction from stealing mental energy in later weeks.',
          keyConcepts: [
            'Five-step workflow: read constraints, verify sample I/O, state brute force, spot repeated work, then optimize',
            'Use std::vector by default over raw arrays for automatic memory management and bounds awareness',
            'Untie cin/cout with ios::sync_with_stdio(false) and cin.tie(nullptr) for large input streams',
            'Prefer passing large containers by const reference (const vector<int>&) to avoid accidental O(n) copies',
          ],
          examples: [
            {
              title: 'Minimal C++17 Problem-Solving Harness',
              body: 'A clean starting template reads input efficiently, passes data by reference, and isolates logic inside a testable function.',
              language: 'cpp',
              code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int findMax(const vector<int>& nums) {
    int best = nums[0];
    for (int x : nums) {
        best = max(best, x);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    vector<int> sample = {4, -2, 9, 1, 7};
    cout << findMax(sample) << '\\n';
    return 0;
}`,
              explanation:
                'Passing sample as const vector<int>& avoids copying the vector while guaranteeing findMax cannot mutate caller state. Using \'\\n\' instead of endl prevents unnecessary buffer flushes on large outputs.',
            },
          ],
          practiceTask:
            'Extend findMax to guard against an empty vector and also return both the minimum and maximum values in a single loop using a pair<int, int>. Compile with -std=c++17 -Wall -Wextra and test with empty, single-element, and all-negative inputs.',
          commonMistakes: [
            'Initializing best = 0 instead of nums[0], which returns the wrong answer when every element is negative',
            'Forgetting the & in function parameters and accidentally turning an O(1) helper call into an O(n) copy',
            'Using endl inside tight output loops, causing severe I/O slowdowns on 10^5-line outputs',
          ],
          quickRevision: [
            'Why should large read-only containers be passed as const T& in C++?',
            'What happens if you initialize the running maximum to 0 on the array {-8, -3, -5}?',
            'What two lines speed up standard C++ stream I/O?',
          ],
          completionTask:
            'Save your reusable C++17 template, compile it cleanly with -Wall -Wextra, and write down the five problem-solving steps on the first page of your DSA notes.',
          refLessonId: 'les-lang-cpp',
          resources: [
            { type: 'lesson', label: 'C++ STL Essentials & Fast I/O', refId: 'les-lang-cpp' },
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
          ],
        },
        {
          id: 'lp-s01-d02',
          orderIndex: 2,
          dayNumber: 2,
          title: 'Time & Space Complexity and Big-O Intuition',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Read input constraints to predict acceptable asymptotic time complexities and distinguish auxiliary space from total input space.',
          explanation:
            'Big-O notation measures how an algorithm’s step count or memory usage grows as input size n scales toward infinity, ignoring constant factors and lower-order terms. In typical coding environments where roughly 10^8 simple operations execute per second, constraints immediately reveal viable algorithms: n up to 10^5 calls for O(n) or O(n log n), while n up to 500 often allows O(n^3). Space complexity should focus on auxiliary space—the extra memory your algorithm allocates, including recursion stack frames—separate from the input array itself.',
          keyConcepts: [
            'Complexity ordering: O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)',
            'Constraint guide: n <= 20 suggests exponential/backtracking, n <= 2000 fits O(n^2), n <= 2*10^5 needs O(n log n) or O(n)',
            'Inner loops that double or halve a variable run O(log n) times, not O(n)',
            'Always account for hidden costs such as string concatenation, vector resizing, and recursion call stacks',
          ],
          examples: [
            {
              title: 'Comparing Linear, Logarithmic, and Quadratic Loops',
              body: 'Inspect how loop update rules determine asymptotic growth rather than raw loop nesting count.',
              language: 'cpp',
              code: `// O(log n) time, O(1) auxiliary space
int countHalvings(int n) {
    int steps = 0;
    while (n > 1) {
        n /= 2;
        ++steps;
    }
    return steps;
}

// O(n log n) time, O(1) auxiliary space
long long nestedHarmonic(int n) {
    long long ops = 0;
    for (int i = 1; i <= n; ++i) {
        for (int j = i; j <= n; j += i) {
            ++ops; // Sum of n/i over i=1..n is O(n log n)
        }
    }
    return ops;
}`,
              explanation:
                'nestedHarmonic has two nested loops, yet it is O(n log n) instead of O(n^2) because the inner loop increments by i. The total work equals n * (1 + 1/2 + 1/3 + ... + 1/n), which grows like n ln n.',
            },
          ],
          practiceTask:
            'Classify the tight Big-O time and auxiliary space of five snippets: (a) loop doubling i *= 2 up to n, (b) checking all pairs (i < j), (c) nested loops where j resets outside the outer loop, (d) sorting then scanning once, (e) recursive Fibonacci without memoization.',
          commonMistakes: [
            'Assuming every double nested loop is automatically O(n^2) without checking how fast each index moves',
            'Ignoring hidden O(n) operations like erasing from the front of a std::vector inside a loop',
            'Forgetting to count the O(h) recursion call stack when reporting auxiliary space',
          ],
          quickRevision: [
            'If n = 10^5, why will an O(n^2) solution almost certainly time out?',
            'What is the difference between total space and auxiliary space?',
            'Why does j = i; j <= n; j += i run in O(n log n) total iterations?',
          ],
          completionTask:
            'Create a one-page constraint-to-complexity reference chart in your notebook and correctly classify all five practice snippets.',
          refLessonId: 'les-dsa-bigo',
          resources: [
            { type: 'lesson', label: 'Time & Space Complexity Essentials', refId: 'les-dsa-bigo' },
          ],
        },
        {
          id: 'lp-s01-d03',
          orderIndex: 3,
          dayNumber: 3,
          title: 'Arrays, Memory Layout & In-Place Mutations',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Understand why contiguous array layout delivers O(1) indexing and cache friendliness, and perform reversals and rotations in O(1) extra space.',
          explanation:
            'An array stores elements back-to-back in contiguous memory, which lets the CPU compute the address of index i in a single arithmetic step (base + i * elementSize) and pull neighboring elements together in CPU cache lines. The trade-off is that inserting or deleting at the front or middle must shift subsequent elements, costing O(n) time. When a task asks you to rearrange elements without allocating a second array, think in terms of swaps, reversals, and read/write cursors that maintain a clean partition invariant.',
          keyConcepts: [
            'Random access is O(1); middle/front insert or erase is O(n); amortized push_back is O(1)',
            'Three-reversal trick rotates an array right by k positions in O(n) time and O(1) extra space',
            'Always normalize rotation count with k %= n after checking n == 0 to avoid invalid indices',
            'std::vector doubles capacity when full, keeping push_back amortized O(1) over many appends',
          ],
          examples: [
            {
              title: 'In-Place Array Rotation Using Three Reversals',
              body: 'Rotate nums right by k positions without allocating an auxiliary vector.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

void rotateRight(vector<int>& nums, int k) {
    int n = static_cast<int>(nums.size());
    if (n == 0) return;
    k %= n;
    if (k == 0) return;

    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
}`,
              explanation:
                'Reversing the full array moves the last k elements to the front in reversed order. Reversing the first k elements restores their relative order, and reversing the remaining n - k elements restores theirs.',
            },
          ],
          practiceTask:
            'Write an in-place function moveZerosToEnd(vector<int>& nums) that shifts all non-zero elements to the front while preserving their relative order, filling trailing positions with zero. Trace it on {0, 1, 0, 3, 12} and {0, 0, 0}.',
          commonMistakes: [
            'Forgetting to check n == 0 before computing k %= n, which triggers a division-by-zero crash',
            'Using an extra vector of size n when the prompt explicitly requires O(1) auxiliary space',
            'Breaking relative order of non-zero elements by swapping blindly from both ends',
          ],
          quickRevision: [
            'Why is iterating through a vector faster than traversing the same number of scattered heap nodes?',
            'Explain why reversing [0..n-1], [0..k-1], and [k..n-1] achieves a right rotation by k.',
            'What is the amortized cost of push_back on std::vector, and why is an occasional push O(n)?',
          ],
          completionTask:
            'Implement both rotateRight and moveZerosToEnd in C++17, verifying each on empty, length-1, and k > n edge cases.',
          refLessonId: 'guide-guide-array-cheatsheet-for-coding-interviews',
          resources: [
            {
              type: 'lesson',
              label: 'Array Cheatsheet for Coding Interviews',
              refId: 'guide-guide-array-cheatsheet-for-coding-interviews',
            },
            {
              type: 'solutions',
              label: 'Solution Library: Arrays',
              refId: 'Arrays',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d04',
          orderIndex: 4,
          dayNumber: 4,
          title: 'Prefix Sums & Range Sum Queries',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Precompute cumulative sums to answer arbitrary static range sum queries in O(1) time after O(n) preprocessing.',
          explanation:
            'Whenever an algorithm repeatedly sums contiguous slices [l, r], recomputing the loop each time wastes O(n) work per query. By building a 1-indexed prefix array where pref[i] equals the sum of the first i elements (with pref[0] = 0), any range sum from l to r inclusive collapses to a single subtraction: pref[r + 1] - pref[l]. Storing prefix sums in long long prevents silent 32-bit integer overflow when array values can reach 10^9 and n reaches 10^5.',
          keyConcepts: [
            'Define pref of size n + 1 with pref[0] = 0 and pref[i + 1] = pref[i] + nums[i]',
            'Range sum [l, r] (0-indexed inclusive) equals pref[r + 1] - pref[l] in O(1) time',
            'Use long long for prefix totals whenever cumulative sums can exceed 2 * 10^9',
            'Equilibrium / pivot index checks become trivial: leftSum = pref[i], rightSum = total - pref[i + 1]',
          ],
          examples: [
            {
              title: 'O(1) Static Range Sum Query Builder',
              body: 'Precompute a 1-indexed prefix array and evaluate multiple slice queries without rescanning.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

vector<long long> buildPrefix(const vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; ++i) {
        pref[i + 1] = pref[i] + nums[i];
    }
    return pref;
}

long long rangeSum(const vector<long long>& pref, int l, int r) {
    // 0-indexed inclusive [l, r]
    return pref[r + 1] - pref[l];
}`,
              explanation:
                'Adding the leading 0 at pref[0] eliminates special-case if (l == 0) branches. Every query subtracts two adjacent entries in constant time.',
            },
          ],
          practiceTask:
            'Using buildPrefix, write findPivotIndex(const vector<int>& nums) returning the leftmost index i where the sum strictly to the left equals the sum strictly to the right (or -1 if none). Test on {1, 7, 3, 6, 5, 6} and {2, 1, -1}.',
          commonMistakes: [
            'Using int instead of long long for prefix sums, causing overflow on large positive or negative inputs',
            'Off-by-one confusion between pref[r] - pref[l - 1] (0-indexed without padding) and pref[r + 1] - pref[l] (padded)',
            'Applying static prefix sums when frequent point updates occur—updates invalidate the entire suffix in O(n)',
          ],
          quickRevision: [
            'Why is sizing the prefix array to n + 1 with pref[0] = 0 cleaner than sizing it to n?',
            'What formula gives the inclusive sum of indices [2, 5] in a padded prefix array?',
            'How does the total array sum let you compute rightSum without a separate suffix array?',
          ],
          completionTask:
            'Implement buildPrefix, rangeSum, and findPivotIndex, and hand-trace {2, 1, -1} to verify index 0 works seamlessly.',
        },
        {
          id: 'lp-s01-d05',
          orderIndex: 5,
          dayNumber: 5,
          title: 'Subarray Sums & Kadane’s Algorithm',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Eliminate O(n^2) subarray enumeration using Kadane’s local-vs-global invariant to find the maximum contiguous subarray sum in O(n) time.',
          explanation:
            'Checking every subarray (l, r) takes O(n^2) pairs even with prefix sums. Kadane’s algorithm collapses that search to a single pass by asking one sharper question at each index i: what is the maximum sum of any non-empty subarray ending right at i? That best ending sum is either nums[i] itself (start fresh) or curSum + nums[i] (extend the previous best), because a negative prefix can only drag down any future extension. Tracking the global maximum across all ending positions guarantees we never miss the optimal slice, even when all numbers are negative.',
          keyConcepts: [
            'Invariant: curSum is the maximum sum of a non-empty subarray ending exactly at index i',
            'Transition: curSum = max(x, curSum + x), then bestSum = max(bestSum, curSum)',
            'Initialize both curSum and bestSum from nums[0] so all-negative inputs return the least negative value',
            'Runs in O(n) time and O(1) auxiliary space—strictly optimal because every element must be inspected',
          ],
          examples: [
            {
              title: 'Kadane’s Algorithm Returning Best Sum',
              body: 'Compute the maximum non-empty subarray sum cleanly with 64-bit accumulators.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

long long maxSubarraySum(const vector<int>& nums) {
    long long curSum = nums[0];
    long long bestSum = nums[0];

    for (size_t i = 1; i < nums.size(); ++i) {
        long long x = nums[i];
        curSum = max(x, curSum + x);
        bestSum = max(bestSum, curSum);
    }
    return bestSum;
}`,
              explanation:
                'On {-2, 1, -3, 4, -1, 2, 1, -5, 4}, curSum resets to 4 at index 3 because -2 + 4 < 4, then grows through [4, -1, 2, 1] to reach bestSum = 6.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s Maximum Subarray Sum problem first, then modify your function to also return the start and end indices [bestL, bestR] of the winning subarray. Trace carefully on {-5, -2, -9}.',
          commonMistakes: [
            'Resetting curSum to 0 before updating bestSum, which wrongly outputs 0 for all-negative arrays',
            'Starting the loop at i = 0 after initializing curSum = nums[0], double-counting the first element',
            'Using 32-bit int when summing many large integers near INT_MAX or INT_MIN',
          ],
          quickRevision: [
            'What exact quantity does curSum represent after processing index i in Kadane’s algorithm?',
            'Why is it always safe to discard a prefix whose sum is negative when seeking the maximum sum?',
            'How does initializing from nums[0] protect against all-negative arrays?',
          ],
          completionTask:
            'Get an accepted submission on Maximum Subarray Sum and write down the step-by-step curSum/bestSum table for {-2, 1, -3, 4, -1, 2, 1}.',
          resources: [
            { type: 'problem', label: 'Maximum Subarray Sum', refId: 'maximum-subarray-sum' },
            {
              type: 'solutions',
              label: 'Solution Library: Arrays',
              refId: 'Arrays',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d06',
          orderIndex: 6,
          dayNumber: 6,
          title: 'Bitwise Basics & XOR Cancellation Pattern',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Use bitwise AND, OR, XOR, and shifts safely to achieve O(1)-space solutions for parity checks and duplicate cancellation.',
          explanation:
            'Bitwise operators manipulate integers directly at the binary level in constant CPU time. XOR (^) is especially powerful in array problems because it obeys three algebraic laws: x ^ x = 0, x ^ 0 = x, and both commutativity and associativity. That means order does not matter—every pair of identical values cancels to zero, leaving only the lone unmatched number in a single O(n) pass with O(1) memory instead of a hash map. Always be mindful of operator precedence in C++, because == binds tighter than & and ^.',
          keyConcepts: [
            'XOR identities: a ^ a = 0, a ^ 0 = a, and order independence (commutative & associative)',
            'Parity test: (x & 1) checks whether x is odd without division or negative modulo surprises',
            'Power-of-two test for positive x: (x > 0) && ((x & (x - 1)) == 0)',
            'In C++, always parenthesize bitwise expressions when mixing them with ==, !=, <, or >',
          ],
          examples: [
            {
              title: 'Finding the Unique Element With XOR',
              body: 'Scan an array where every value except one appears twice and isolate the single survivor.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

int singleUnique(const vector<int>& nums) {
    int acc = 0;
    for (int x : nums) {
        acc ^= x;
    }
    return acc;
}`,
              explanation:
                'For {4, 1, 2, 1, 2}, the pairs (1 ^ 1) and (2 ^ 2) cancel to 0, leaving 4 ^ 0 = 4 in O(n) time and O(1) extra space.',
            },
          ],
          practiceTask:
            'Solve Find Single Unique Element in Launchpad, then write a helper countSetBits(unsigned int x) using Brian Kernighan’s loop (x &= (x - 1)) and explain why it runs only once per 1-bit.',
          commonMistakes: [
            'Writing if (x & 1 == 0) instead of if ((x & 1) == 0); C++ parses the first as x & (1 == 0)',
            'Applying the XOR-pair cancellation trick when duplicates appear three times instead of twice',
            'Shifting signed negative integers or shifting by >= 32 bits, which causes undefined behavior in C++',
          ],
          quickRevision: [
            'State the two XOR identities that make duplicate cancellation work.',
            'Why does x & (x - 1) clear the lowest set bit of a positive integer?',
            'What bug hides inside the expression x & 1 == 0 in C++?',
          ],
          completionTask:
            'Pass Find Single Unique Element on Launchpad and trace Brian Kernighan’s loop on binary 101100 (decimal 44).',
          refLessonId: 'guide-guide-binary-cheatsheet-for-coding-interviews',
          resources: [
            { type: 'problem', label: 'Find Single Unique Element', refId: 'find-single-unique-element' },
            {
              type: 'lesson',
              label: 'Binary Cheatsheet for Coding Interviews',
              refId: 'guide-guide-binary-cheatsheet-for-coding-interviews',
            },
            {
              type: 'solutions',
              label: 'Solution Library: Bit Manipulation',
              refId: 'Bit Manipulation',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d07',
          orderIndex: 7,
          dayNumber: 7,
          title: '2D Arrays, Matrix Traversal & Week 1 Revision',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Master row-major traversal, matrix transpose/rotation, and boundary loops, then consolidate Week 1 foundations with a self-quiz.',
          explanation:
            'Two-dimensional arrays in C++ (vector<vector<int>>) are vectors of rows, so iterating row-by-row touches adjacent memory and maximizes cache hit rates compared to column-by-column scans. Many matrix transformations simplify into two easy steps: rotating a square matrix 90 degrees clockwise equals transposing across the main diagonal followed by reversing every row. For boundary traversals such as spiral order, maintain four shrinking fences (top, bottom, left, right) and re-check top <= bottom and left <= right before the return passes so odd-dimension matrices never duplicate their center strip.',
          keyConcepts: [
            'Row-major traversal (outer loop rows, inner loop cols) aligns with CPU cache lines',
            '90° clockwise square rotation: swap (r, c) with (c, r) for c > r, then reverse each row',
            'Spiral traversal maintains top, bottom, left, right bounds with guards on bottom and left passes',
            'Week 1 synthesis: match constraints -> Big-O -> array layout / prefix sum / Kadane / XOR',
          ],
          examples: [
            {
              title: 'In-Place 90° Clockwise Matrix Rotation',
              body: 'Rotate an n x n matrix in O(n^2) time and O(1) extra space without allocating a copy.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

void rotate90Clockwise(vector<vector<int>>& mat) {
    int n = static_cast<int>(mat.size());
    for (int r = 0; r < n; ++r) {
        for (int c = r + 1; c < n; ++c) {
            swap(mat[r][c], mat[c][r]);
        }
    }
    for (int r = 0; r < n; ++r) {
        reverse(mat[r].begin(), mat[r].end());
    }
}`,
              explanation:
                'Starting c at r + 1 ensures each off-diagonal pair is swapped exactly once. Swapping across the full matrix would swap every pair twice and leave the matrix unchanged.',
            },
          ],
          practiceTask:
            'Implement spiralOrder(const vector<vector<int>>& mat) and test it on a 1x4 row matrix, a 4x1 column matrix, and a 3x3 square matrix. Afterward, re-solve Maximum Subarray Sum from scratch without looking at Day 5 notes.',
          commonMistakes: [
            'Running the transpose inner loop from c = 0 to n - 1, swapping every element twice back to its origin',
            'Forgetting if (top <= bottom) or if (left <= right) in spiral traversal, duplicating elements in 1xM or Mx1 matrices',
            'Assuming mat[0] exists before checking mat.empty()',
          ],
          quickRevision: [
            'Why does transposing require starting the inner column loop at r + 1?',
            'Name one array technique you learned this week that achieves O(n) time and O(1) space.',
            'How do you answer 10^5 static subarray sum queries in O(1) each?',
          ],
          completionTask:
            'Verify spiralOrder on rectangular and single-row inputs, and write a 5-line Week 1 recap listing one mistake you caught and fixed.',
          refLessonId: 'guide-guide-matrix-cheatsheet-for-coding-interviews',
          resources: [
            {
              type: 'lesson',
              label: 'Matrix Cheatsheet for Coding Interviews',
              refId: 'guide-guide-matrix-cheatsheet-for-coding-interviews',
            },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m02',
      orderIndex: 2,
      title: 'Searching, Sorting & Binary Search',
      dayRange: 'Days 8–14',
      summary:
        'Transition from quadratic elementary sorts to O(n log n) divide-and-conquer sorting, then master exact binary search, boundary searches, rotated arrays, and binary search on the answer space.',
      estimatedMinutes: 420,
      assessmentNote:
        'Write bug-free binary search variants (exact, lower_bound, rotated, and monotonic answer space) with overflow-safe midpoint calculation.',
      lessons: [
        {
          id: 'lp-s01-d08',
          orderIndex: 1,
          dayNumber: 8,
          title: 'Elementary Sorts & Loop Invariants',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Compare selection, bubble, and insertion sort using loop invariants, stability, and nearly-sorted input performance.',
          explanation:
            'Although O(n^2) sorts are too slow for huge inputs, they teach how loop invariants prove correctness and why algorithm choice depends on data shape. Insertion sort maintains a sorted prefix on the left and shifts elements rightward until the current key lands in place; on nearly sorted arrays it performs close to O(n) comparisons and moves. Stability matters whenever equal keys carry secondary information (such as sorting students by grade while keeping original alphabetical order). Understanding these basics clarifies why library hybrid sorts switch to insertion sort for tiny subarrays.',
          keyConcepts: [
            'Insertion sort is stable, in-place, and adaptive—O(n) best case on already sorted input',
            'Selection sort minimizes swaps (at most n - 1) but always performs O(n^2) comparisons and is unstable',
            'Bubble sort with an early-exit swapped flag detects sorted arrays in one O(n) pass',
            'A sort is stable if two equal elements retain their original relative order after sorting',
          ],
          examples: [
            {
              title: 'Adaptive Insertion Sort',
              body: 'Maintain the invariant that nums[0..i-1] is always sorted before inserting nums[i].',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

void insertionSort(vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    for (int i = 1; i < n; ++i) {
        int key = nums[i];
        int j = i - 1;
        while (j >= 0 && nums[j] > key) {
            nums[j + 1] = nums[j];
            --j;
        }
        nums[j + 1] = key;
    }
}`,
              explanation:
                'Using strict > (not >=) ensures equal elements are never shifted past one another, preserving stability. When the array is already sorted, the inner while loop never runs.',
            },
          ],
          practiceTask:
            'Modify insertionSort to count the number of element shifts performed on {1, 2, 3, 4, 5}, {5, 4, 3, 2, 1}, and {2, 1, 4, 3}. Compare the counts with the number of inversions in each array.',
          commonMistakes: [
            'Using nums[j] >= key instead of nums[j] > key, unnecessarily breaking stability',
            'Forgetting j >= 0 before reading nums[j], causing an out-of-bounds read at index -1',
            'Assuming selection sort is stable; swapping the minimum with index i can jump over equal elements',
          ],
          quickRevision: [
            'Which elementary sort reaches O(n) time on an already sorted array without extra flags?',
            'Define stability in sorting with a quick two-record example.',
            'Why does insertion sort still appear inside production O(n log n) sorting libraries?',
          ],
          completionTask:
            'Run your shift-counting insertion sort on all three test arrays and note how shift count matches inversion count.',
          refLessonId: 'guide-guide-sorting-and-searching-cheatsheet-for-coding-interviews',
          resources: [
            {
              type: 'lesson',
              label: 'Sorting & Searching Cheatsheet',
              refId: 'guide-guide-sorting-and-searching-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d09',
          orderIndex: 2,
          dayNumber: 9,
          title: 'Merge Sort & Divide-and-Conquer Recurrences',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Implement stable O(n log n) Merge Sort and explain why T(n) = 2T(n/2) + O(n) always guarantees n log n time.',
          explanation:
            'Merge Sort applies divide-and-conquer cleanly: split the range in half recursively until subarrays hold one element (already sorted), then merge two sorted halves in linear time. Because the split always divides near the midpoint, the recursion tree always has depth O(log n), and every level touches all n elements once during merging, guaranteeing O(n log n) time even in the worst case. The price is O(n) auxiliary buffer space for merging. That exact merge step also unlocks classic counting problems like counting inversions in O(n log n).',
          keyConcepts: [
            'Divide-and-conquer steps: base case (lo >= hi), split mid, recurse left/right, merge sorted halves',
            'Time is guaranteed O(n log n) in best, average, and worst cases; auxiliary space is O(n)',
            'Using <= during merge (left[i] <= right[j]) keeps Merge Sort stable',
            'When left[i] > right[j], every remaining element in the left half forms an inversion with right[j]',
          ],
          examples: [
            {
              title: 'Merge Sort With Reusable Temporary Buffer',
              body: 'Allocate one temporary vector up front to avoid repeated heap allocations inside recursion.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

void mergeRanges(vector<int>& a, vector<int>& buf, int lo, int mid, int hi) {
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) buf[k++] = a[i++];
        else buf[k++] = a[j++];
    }
    while (i <= mid) buf[k++] = a[i++];
    while (j <= hi) buf[k++] = a[j++];
    for (int p = lo; p <= hi; ++p) a[p] = buf[p];
}

void mergeSortRec(vector<int>& a, vector<int>& buf, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSortRec(a, buf, lo, mid);
    mergeSortRec(a, buf, mid + 1, hi);
    mergeRanges(a, buf, lo, mid, hi);
}`,
              explanation:
                'Passing buf by reference keeps total heap allocations at exactly one instead of O(n) allocations across recursive calls, cutting constant-factor overhead dramatically.',
            },
          ],
          practiceTask:
            'Adapt mergeRanges to return a long long inversion count (pairs i < j with a[i] > a[j]). Verify it returns 6 on {4, 3, 2, 1} and 0 on {1, 2, 3, 4}.',
          commonMistakes: [
            'Computing (lo + hi) / 2 instead of lo + (hi - lo) / 2, risking overflow on large index ranges',
            'Writing < instead of <= when choosing from the left half, losing sort stability',
            'Allocating a brand-new vector inside every recursive merge call instead of reusing one buffer',
          ],
          quickRevision: [
            'Draw the recursion tree height and work-per-level for Merge Sort on n elements.',
            'Why does merging take O(n) and make stability easy to preserve?',
            'In mergeRanges, when a[i] > a[j], how many inversions are added in one step?',
          ],
          completionTask:
            'Implement and test inversion counting using Merge Sort on {4, 3, 2, 1}, {2, 4, 1, 3, 5}, and an already sorted array.',
          refLessonId: 'guide-algo-merge-sort',
          resources: [
            { type: 'lesson', label: 'Merge Sort', refId: 'guide-algo-merge-sort' },
            {
              type: 'solutions',
              label: 'Solution Library: Sorting',
              refId: 'Sorting',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d10',
          orderIndex: 3,
          dayNumber: 10,
          title: 'Quicksort, Partitioning & Custom Comparators',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Implement Lomuto/Hoare partitioning for Quicksort, understand worst-case triggers, and write strict-weak-ordering comparators for std::sort.',
          explanation:
            'Quicksort flips Merge Sort’s philosophy: it does the heavy work before recursing by partitioning elements around a pivot so smaller values move left and larger values move right, needing zero extra merge array. Expected time is O(n log n) with tiny constant factors, though consistently bad pivots on already-sorted input can degrade naive Quicksort to O(n^2). Randomized pivot selection prevents adversarial inputs. In daily C++ work, you rely on std::sort with a custom comparator—remembering the strict-weak-ordering rule that comp(a, a) must always be false.',
          keyConcepts: [
            'Lomuto partition places the pivot at its final sorted index in one O(n) pass with O(1) extra space',
            'Worst-case O(n^2) occurs when pivots split into sizes 0 and n - 1 repeatedly; randomization fixes this in expectation',
            'Custom std::sort comparators must implement strict weak ordering (<, never <=)',
            'Prefer std::stable_sort when preserving the input order of tied keys matters',
          ],
          examples: [
            {
              title: 'Quicksort Partition & Custom Comparator',
              body: 'Partition around a chosen pivot and also show safe multi-key sorting with std::sort.',
              language: 'cpp',
              code: `#include <algorithm>
#include <string>
#include <vector>
using namespace std;

int partitionLomuto(vector<int>& a, int lo, int hi) {
    int pivot = a[hi];
    int store = lo;
    for (int i = lo; i < hi; ++i) {
        if (a[i] < pivot) {
            swap(a[store], a[i]);
            ++store;
        }
    }
    swap(a[store], a[hi]);
    return store;
}

struct Student { string name; int score; };

void sortStudents(vector<Student>& list) {
    sort(list.begin(), list.end(), [](const Student& x, const Student& y) {
        if (x.score != y.score) return x.score > y.score; // higher score first
        return x.name < y.name; // tie-break alphabetically
    });
}`,
              explanation:
                'Every element strictly before store is guaranteed < pivot during the loop, and the final swap drops pivot directly into its sorted home. In sortStudents, returning false on identical objects satisfies strict weak ordering.',
            },
          ],
          practiceTask:
            'Sort a vector of 2D points {x, y} by distance squared from the origin ascending, breaking ties by smaller x then smaller y—without calling sqrt(). Explain why comparing distance squared avoids floating-point error.',
          commonMistakes: [
            'Returning <= instead of < inside a std::sort comparator, which triggers undefined behavior and crashes on duplicates',
            'Recursing on [lo, p] instead of [lo, p - 1] with Lomuto partition, causing infinite recursion',
            'Using sqrt() in geometry comparators when x*x + y*y (in long long) is exact and faster',
          ],
          quickRevision: [
            'Why does std::sort crash or misbehave if a comparator returns true when comparing equal elements?',
            'Compare Merge Sort and Quicksort on worst-case time, auxiliary space, and stability.',
            'How does choosing a random pivot protect Quicksort against sorted input?',
          ],
          completionTask:
            'Finish the distance-squared point sorter and verify tie-breaking on {(3, 4), (4, 3), (0, 5), (-5, 0)}.',
          refLessonId: 'guide-algo-quicksort',
          resources: [
            { type: 'lesson', label: 'Quicksort', refId: 'guide-algo-quicksort' },
          ],
        },
        {
          id: 'lp-s01-d11',
          orderIndex: 4,
          dayNumber: 11,
          title: 'Binary Search Template & Search-Space Invariants',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Write an exact iterative binary search whose loop invariant guarantees termination and O(log n) runtime.',
          explanation:
            'Binary search halves the remaining search interval on every comparison, shrinking a million sorted items down to at most 20 probes. Nearly every binary search bug stems from mixing inclusive [lo, hi] and half-open [lo, hi) conventions inside the same loop. Pick one invariant and commit completely: with inclusive bounds [lo, hi], the loop runs while lo <= hi, mid is computed as lo + (hi - lo) / 2, and every branch strictly shrinks the range to mid + 1 or mid - 1. That discipline eliminates infinite loops and missed single-element checks.',
          keyConcepts: [
            'Prerequisite: the predicate or array values must be monotonic across the search range',
            'Inclusive invariant [lo, hi]: loop condition lo <= hi, shrink via hi = mid - 1 or lo = mid + 1',
            'Overflow-safe midpoint: lo + (hi - lo) / 2 avoids signed 32-bit overflow',
            'Iterative binary search uses O(1) space, avoiding O(log n) recursion stack frames',
          ],
          examples: [
            {
              title: 'Exact Iterative Binary Search',
              body: 'Locate target in a sorted vector using strict inclusive bounds [lo, hi].',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

int binarySearch(const vector<int>& nums, int target) {
    int lo = 0;
    int hi = static_cast<int>(nums.size()) - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
              explanation:
                'If target exists anywhere in nums, it remains inside [lo, hi] after every iteration. Because mid is excluded whenever nums[mid] != target, the interval strictly shrinks until target is found or lo > hi.',
            },
          ],
          practiceTask:
            'Hand-trace binarySearch on {2, 5, 8, 12, 16, 23} for targets 2, 16, 10 (absent), and 30 (above max), recording (lo, mid, hi) at each iteration.',
          commonMistakes: [
            'Using while (lo < hi) with inclusive bounds and returning -1 without checking nums[lo]',
            'Updating lo = mid instead of lo = mid + 1 when target > nums[mid], stalling when hi == lo + 1',
            'Forgetting to handle empty input where hi starts at -1 (lo <= hi skips cleanly)',
          ],
          quickRevision: [
            'With inclusive bounds [lo, hi], why is the loop condition lo <= hi rather than lo < hi?',
            'Why is lo + (hi - lo) / 2 safer than (lo + hi) / 2?',
            'After roughly how many comparisons does binary search finish on 1,000,000 sorted elements?',
          ],
          completionTask:
            'Complete the four dry-run traces and verify your binarySearch returns -1 on an empty vector.',
          refLessonId: 'les-dsa-bsearch',
          resources: [
            { type: 'lesson', label: 'Binary Search on Sorted Arrays & Answer Space', refId: 'les-dsa-bsearch' },
            { type: 'lesson', label: 'Binary Search', refId: 'guide-algo-binary-search' },
          ],
        },
        {
          id: 'lp-s01-d12',
          orderIndex: 5,
          dayNumber: 12,
          title: 'Lower Bound, Upper Bound & First/Last Occurrence',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Find the exact first and last positions of duplicate targets in O(log n) time using half-open boundary binary search.',
          explanation:
            'Standard binary search stops at whichever copy of a duplicate target it hits first, which is useless when you need the leftmost index, rightmost index, or total count of target. Boundary search solves this by turning the array into a boolean predicate: lower_bound finds the first index i where nums[i] >= target, and upper_bound finds the first index i where nums[i] > target. Using half-open bounds [lo, hi) initialized to [0, n], whenever the predicate is true we keep mid inside the candidate set (hi = mid); otherwise we discard it (lo = mid + 1). The count of target is simply upper_bound - lower_bound.',
          keyConcepts: [
            'lower_bound(target): smallest index with nums[i] >= target (returns n if all elements < target)',
            'upper_bound(target): smallest index with nums[i] > target (returns n if all elements <= target)',
            'Frequency of target in a sorted array = upper_bound(target) - lower_bound(target)',
            'First occurrence exists iff idx < n && nums[idx] == target; last occurrence is upper_bound - 1',
          ],
          examples: [
            {
              title: 'Half-Open Lower Bound & Target Count',
              body: 'Compute lowerBound and upperBound cleanly without any separate ans variable.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

int lowerBound(const vector<int>& nums, int target) {
    int lo = 0, hi = static_cast<int>(nums.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] >= target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int upperBound(const vector<int>& nums, int target) {
    int lo = 0, hi = static_cast<int>(nums.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] > target) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
              explanation:
                'Because hi starts at n (one past the end), returning lo safely reports the insertion position even when target exceeds every element in nums. Since floor mid < hi whenever lo < hi, both hi = mid and lo = mid + 1 strictly shrink the range.',
            },
          ],
          practiceTask:
            'Write countOccurrences(nums, target) and findRange(nums, target) returning {first, last} or {-1, -1} if absent. Test on {1, 2, 2, 2, 5, 9} with targets 2, 0, 4, and 10.',
          commonMistakes: [
            'Returning lowerBound without checking idx < nums.size() && nums[idx] == target when verifying presence',
            'Initializing hi = n - 1 for half-open lowerBound, which prevents returning insertion index n',
            'Confusing >= (lower_bound) with > (upper_bound) when searching for last occurrence',
          ],
          quickRevision: [
            'What does lower_bound return when target is greater than every element in the array?',
            'How do you compute the number of occurrences of target in O(log n) once both bounds exist?',
            'Why does lo < hi with hi = mid never infinite-loop when mid rounds down?',
          ],
          completionTask:
            'Implement and verify findRange on all four targets, then compare your code against std::lower_bound and std::upper_bound.',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Binary Search & Searching',
              refId: 'Binary Search & Searching',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d13',
          orderIndex: 6,
          dayNumber: 13,
          title: 'Binary Search on Rotated Sorted Arrays',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Identify the guaranteed sorted half in a rotated sorted array with distinct elements to locate any target in O(log n) time.',
          explanation:
            'When a sorted array is rotated at an unknown pivot—like {4, 5, 6, 7, 0, 1, 2}—the whole array is no longer monotonic, yet splitting at mid always leaves at least one half completely sorted. You detect which half is sorted by comparing nums[lo] with nums[mid]: if nums[lo] <= nums[mid], the left half [lo..mid] is sorted; otherwise the right half [mid..hi] is sorted. Once you know which half is ordered, checking whether target lies inside that half’s endpoint range tells you unambiguously whether to keep it or discard it.',
          keyConcepts: [
            'At any split mid, either [lo..mid] or [mid..hi] is guaranteed sorted (for distinct elements)',
            'Use nums[lo] <= nums[mid] (inclusive <=) so the 2-element case where mid == lo classifies the left half cleanly',
            'Only perform range checks (nums[lo] <= target && target < nums[mid]) on the half proven to be sorted',
            'Time complexity stays O(log n) with O(1) auxiliary space',
          ],
          examples: [
            {
              title: 'Searching a Rotated Sorted Array',
              body: 'Discard half the array on every step by testing membership against the sorted half.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

int searchRotated(const vector<int>& nums, int target) {
    int lo = 0, hi = static_cast<int>(nums.size()) - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;

        if (nums[lo] <= nums[mid]) { // Left half [lo..mid] is sorted
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else { // Right half [mid..hi] is sorted
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
              explanation:
                'Suppose nums = {3, 1} and target = 1. lo = 0, hi = 1, mid = 0. Because nums[lo] <= nums[mid] (3 <= 3), we enter the left-sorted branch, see 1 is not in [3, 3), and move lo to 1, finding 1 next step.',
            },
          ],
          practiceTask:
            'Solve Search in a Rotated Sorted Array on Launchpad. Then adapt the idea to write findRotatedMin(nums) returning the minimum element index in O(log n).',
          commonMistakes: [
            'Writing nums[lo] < nums[mid] instead of <=, which misclassifies {3, 1} when mid equals lo',
            'Using strict < instead of <= against nums[lo] or nums[hi], accidentally discarding a target sitting on an endpoint',
            'Assuming this exact code handles duplicate elements—when nums[lo] == nums[mid] == nums[hi], neither half is provably sorted',
          ],
          quickRevision: [
            'Why is the <= in nums[lo] <= nums[mid] essential on a 2-element rotated array like {3, 1}?',
            'If the right half is sorted, what exact condition sends the search rightward?',
            'What happens to worst-case complexity if duplicates are allowed?',
          ],
          completionTask:
            'Pass Search in a Rotated Sorted Array on Launchpad and trace {6, 7, 0, 1, 2, 4, 5} looking for 0.',
          resources: [
            { type: 'problem', label: 'Search in a Rotated Sorted Array', refId: 'search-rotated-array' },
            {
              type: 'solutions',
              label: 'Solution Library: Binary Search & Searching',
              refId: 'Binary Search & Searching',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d14',
          orderIndex: 7,
          dayNumber: 14,
          title: 'Binary Search on the Answer Space & Week 2 Check',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective:
            'Recognize optimization problems with a monotonic feasibility predicate and solve them by binary searching the answer range.',
          explanation:
            'Binary search is not limited to sorted arrays—it works on any answer range [lo, hi] where a yes/no predicate can(x) flips from false to true (or true to false) once and never flips back. Whenever a problem asks for the "minimum capacity/speed/time such that..." or "maximum minimum distance such that...", write a clean O(n) greedy feasibility check can(mid) first. If mid works and you want the smallest valid answer, record it by shrinking hi = mid; otherwise push lo = mid + 1. Total runtime becomes O(n log(range)).',
          keyConcepts: [
            'Pattern trigger: "minimize the maximum" or "maximize the minimum" over a bounded integer answer',
            'Separate the algorithm cleanly into two parts: monotonic predicate can(mid) and binary search driver',
            'Set lo and hi tightly to real domain bounds (e.g., max(weights) to sum(weights) for package shipping)',
            'Use long long for lo, hi, mid, and accumulator variables inside can(mid)',
          ],
          examples: [
            {
              title: 'Minimum Shipping Capacity Within D Days',
              body: 'Binary search the smallest ship capacity that delivers all ordered packages within D days.',
              language: 'cpp',
              code: `#include <algorithm>
#include <numeric>
#include <vector>
using namespace std;

bool canShip(const vector<int>& w, int days, long long cap) {
    int used = 1;
    long long cur = 0;
    for (int x : w) {
        if (cur + x > cap) {
            ++used;
            cur = x;
        } else {
            cur += x;
        }
    }
    return used <= days;
}

long long minShipCapacity(const vector<int>& w, int days) {
    long long lo = *max_element(w.begin(), w.end());
    long long hi = accumulate(w.begin(), w.end(), 0LL);
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (canShip(w, days, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
              explanation:
                'If capacity cap ships everything within days, every capacity > cap also succeeds—proving monotonicity. Setting lo = max element ensures every single package fits alone on a day.',
            },
          ],
          practiceTask:
            'Week 2 self-check (40 min timed): solve Koko-style minimum eating speed (given pile sizes and H hours, find minimum integer k/hour to finish all piles) using can(k), then review your rotated search and Merge Sort code.',
          commonMistakes: [
            'Setting lo = 0 when a capacity or speed must be at least 1 or max(weights), causing division by zero or infinite loops',
            'Using 0 instead of 0LL in std::accumulate, silently overflowing sums inside int',
            'Applying binary search on the answer before verifying that can(x) is truly monotonic',
          ],
          quickRevision: [
            'What property must can(x) satisfy for binary search on the answer to be valid?',
            'For minShipCapacity, why is lo = max_element(w) and hi = sum(w)?',
            'How do you compute ceiling(pile / k) with integer math in C++?',
          ],
          completionTask:
            'Pass your self-timed eating-speed problem and confirm every Module 2 checkpoint (Merge Sort, lower_bound, rotated search, answer-space search) is solved.',
          resources: [
            { type: 'lesson', label: 'Binary Search on Sorted Arrays & Answer Space', refId: 'les-dsa-bsearch' },
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m03',
      orderIndex: 3,
      title: 'Strings, Hashing & Frequency Maps',
      dayRange: 'Days 15–21',
      summary:
        'Handle C++ strings without accidental quadratic copies, exploit fixed-size frequency arrays and hash maps for O(1) lookup, solve pair-sum and anagram grouping patterns, and build a Prefix Tree (Trie).',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Pair Sum Indices and Implement Prefix Tree (Trie) on Launchpad cleanly, and explain when a 26-slot array outperforms unordered_map.',
      lessons: [
        {
          id: 'lp-s01-d15',
          orderIndex: 1,
          dayNumber: 15,
          title: 'C++ Strings, Mutability & Character Counting',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Use std::string efficiently in C++17, avoiding accidental O(n^2) concatenation while counting ASCII characters in O(1) extra space.',
          explanation:
            'Unlike Java or Python where strings are immutable, C++ std::string is mutable—meaning s.push_back(ch) and s += ch run in amortized O(1) time. However, writing s = s + ch creates a full copy of s on every iteration and silently turns an O(n) loop into O(n^2)! When inputs consist solely of lowercase English letters or ASCII bytes, a fixed stack array of size 26 or 128 delivers O(1) indexing with zero hashing overhead and superb cache locality. Always cast signed char to unsigned char before passing it to <cctype> functions like isalnum or tolower.',
          keyConcepts: [
            'Use s += ch or s.push_back(ch) (amortized O(1)), never s = s + ch (O(n) per iteration)',
            'Map lowercase letters to 0..25 with c - \'a\' after validating islower or range',
            'Cast char to unsigned char when calling isalnum, isalpha, or tolower to avoid undefined behavior',
            'Use string::substr cautiously—it allocates a new copy of length k in O(k) time',
          ],
          examples: [
            {
              title: 'Normalized Alphanumeric Palindrome Check',
              body: 'Build a lowercase alphanumeric string in O(n) without accidental quadratic copies.',
              language: 'cpp',
              code: `#include <cctype>
#include <string>
using namespace std;

bool isCleanPalindrome(const string& raw) {
    string clean;
    clean.reserve(raw.size());
    for (unsigned char ch : raw) {
        if (isalnum(ch)) {
            clean.push_back(static_cast<char>(tolower(ch)));
        }
    }
    int l = 0, r = static_cast<int>(clean.size()) - 1;
    while (l < r) {
        if (clean[l++] != clean[r--]) return false;
    }
    return true;
}`,
              explanation:
                'Reserving raw.size() avoids internal buffer reallocations altogether, while iterating with unsigned char makes <cctype> calls strictly safe even on extended bytes.',
            },
          ],
          practiceTask:
            'Rewrite isCleanPalindrome to use O(1) auxiliary space by skipping non-alphanumeric characters directly with two indices l and r instead of constructing clean. Test on "A man, a plan, a canal: Panama" and "   ".',
          commonMistakes: [
            'Using s = s + c in a loop and suffering silent O(n^2) runtime on strings of length 10^5',
            'Passing a negative signed char directly to isalnum() or tolower(), which is undefined behavior in C++',
            'Indexing freq[c - \'a\'] on uppercase letters or digits, writing out of bounds into stack memory',
          ],
          quickRevision: [
            'Why is s += c fast in C++ while s = s + c is quadratic?',
            'When is a fixed array int freq[26] strictly better than unordered_map<char, int>?',
            'Why should char be cast to unsigned char before calling isalnum()?',
          ],
          completionTask:
            'Verify both the cleaned-copy and O(1)-space palindrome functions on punctuation-only and empty strings.',
          refLessonId: 'guide-guide-string-cheatsheet-for-coding-interviews',
          resources: [
            {
              type: 'lesson',
              label: 'String Cheatsheet for Coding Interviews',
              refId: 'guide-guide-string-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d16',
          orderIndex: 2,
          dayNumber: 16,
          title: 'Anagrams & Canonical String Signatures',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Detect anagrams in O(n) time with frequency deltas and group anagram families efficiently using canonical keys.',
          explanation:
            'Two strings are anagrams precisely when every character appears with the exact same multiplicity in both. Instead of sorting both strings in O(n log n) time, you can increment freq[a[i] - \'a\'] and decrement freq[b[i] - \'a\'] in a single pass and confirm every slot ends at zero. When grouping thousands of words into anagram buckets, you choose between two canonical signatures: sorting each word (cost O(L log L) per word) or serializing its 26-letter frequency vector with a delimiter (cost O(L) per word). The delimiter prevents counts like [1, 11] and [11, 1] from colliding.',
          keyConcepts: [
            'Always short-circuit anagram checks with if (a.size() != b.size()) return false',
            'Single 26-slot delta array verifies lowercase anagrams in O(n) time and O(1) extra space',
            'Canonical key with delimiter (e.g., "1#0#2#...") groups words in O(N * L) total time',
            'Sorted-word key is shorter to write and works cleanly for Unicode/mixed ASCII when L is small',
          ],
          examples: [
            {
              title: 'O(N * L) Anagram Grouping via Delimited Count Key',
              body: 'Build a collision-free frequency signature for every lowercase word.',
              language: 'cpp',
              code: `#include <array>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

string makeSignature(const string& word) {
    array<int, 26> cnt{};
    for (char c : word) ++cnt[c - 'a'];
    string key;
    key.reserve(64);
    for (int f : cnt) {
        key += to_string(f);
        key.push_back('#');
    }
    return key;
}

vector<vector<string>> groupAnagrams(const vector<string>& words) {
    unordered_map<string, vector<string>> buckets;
    for (const string& w : words) {
        buckets[makeSignature(w)].push_back(w);
    }
    vector<vector<string>> groups;
    groups.reserve(buckets.size());
    for (auto& [sig, vec] : buckets) {
        groups.push_back(move(vec));
    }
    return groups;
}`,
              explanation:
                'Appending # after each integer guarantees counts never blur together. Using move(vec) transfers bucket ownership into the output vector without copying strings.',
            },
          ],
          practiceTask:
            'Write a helper isAnagram(s, t) using a single array<int, 26> and test edge cases with identical strings, differing lengths, and strings containing repeated letters like "aabb" vs "abbb".',
          commonMistakes: [
            'Concatenating raw counts without a delimiter so "bdddddddddd" and "bbbbbbbbbbc" produce identical keys',
            'Forgetting to check length equality before counting characters in isAnagram',
            'Copying each word vector into groups instead of moving it, doubling memory use',
          ],
          quickRevision: [
            'What delimiter bug happens if you serialize frequency counts as plain digits without #?',
            'Compare sorting each string vs building a 26-count signature when L = 1000.',
            'Why does std::array<int, 26> cnt{} zero-initialize every slot?',
          ],
          completionTask:
            'Implement isAnagram and groupAnagrams, testing with {"eat", "tea", "tan", "ate", "nat", "bat"} and verifying empty strings group together.',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Strings',
              refId: 'Strings',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d17',
          orderIndex: 3,
          dayNumber: 17,
          title: 'String Parsing, Pattern Matching & Rolling Insight',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Parse integers and tokens safely without overflow, and understand naive substring matching versus rolling-hash intuition.',
          explanation:
            'String parsing problems fail less often on algorithm choice and more often on edge cases: leading whitespace, optional signs, multiple consecutive spaces, trailing junk, and 32-bit integer overflow. Check whether digit * 10 overflows BEFORE multiplying (val > (INT_MAX - digit) / 10) instead of checking after overflow has already happened. For substring search, scanning every start position costs O(n * m) in the worst case on repetitive inputs like "aaaaa...b". Rolling hashes treat a window of characters as a base-B number modulo a large prime, updating in O(1) when the window slides by subtracting the outgoing term and adding the incoming character.',
          keyConcepts: [
            'Pre-check overflow before multiplying: val > (INT_MAX - d) / 10 avoids signed overflow UB',
            'Track word boundaries with a state transition (skip spaces, then consume non-spaces) for clean tokenization',
            'Rolling hash updates window hash in O(1) using modular arithmetic; always verify exact equality on hash hits',
            'Double-modulo or 64-bit mixing slashes spurious hash collision probability',
          ],
          examples: [
            {
              title: 'Overflow-Safe String-to-Int (ASCII Parsing)',
              body: 'Parse an optional sign and decimal digits while clamping safely to 32-bit signed limits.',
              language: 'cpp',
              code: `#include <climits>
#include <string>
using namespace std;

int parseClampedInt(const string& s) {
    size_t i = 0, n = s.size();
    while (i < n && s[i] == ' ') ++i;
    int sign = 1;
    if (i < n && (s[i] == '+' || s[i] == '-')) {
        sign = (s[i] == '-') ? -1 : 1;
        ++i;
    }
    int acc = 0;
    while (i < n && s[i] >= '0' && s[i] <= '9') {
        int d = s[i] - '0';
        if (acc > (INT_MAX - d) / 10) {
            return (sign == 1) ? INT_MAX : INT_MIN;
        }
        acc = acc * 10 + d;
        ++i;
    }
    return sign * acc;
}`,
              explanation:
                'Testing acc > (INT_MAX - d) / 10 catches both 2147483648 (positive clamp to INT_MAX) and -2147483648 (negative return INT_MIN) before any signed overflow occurs.',
            },
          ],
          practiceTask:
            'Write a polynomial rolling hash function that finds all exact starting indices of pattern p inside text t using prime modulus 1000000007 and base 31 (confirming exact match with t.compare(i, m, p) == 0 on hash match).',
          commonMistakes: [
            'Performing acc = acc * 10 + d first and checking acc > INT_MAX afterward (signed overflow is UB)',
            'Accepting rolling-hash hits without checking exact character equality, risking rare false positives',
            'Leaving negative modulo values unhandled in rolling hash subtraction; always add MOD before taking % MOD',
          ],
          quickRevision: [
            'How do you guard against overflow right before computing acc * 10 + d?',
            'Why should rolling-hash subtraction do (hash - out + MOD) % MOD?',
            'When does naive substring search actually hit its worst-case O(n * m) runtime?',
          ],
          completionTask:
            'Test parseClampedInt on "   -42", "2147483648", "-2147483649", and "4193 with words", plus run your rolling-hash matcher on overlapping matches like "aa" in "aaaa".',
        },
        {
          id: 'lp-s01-d18',
          orderIndex: 4,
          dayNumber: 18,
          title: 'Hash Tables, Collisions & unordered_map vs map',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Understand how hash tables deliver amortized O(1) lookup, recognize collision trade-offs, and choose cleanly between unordered_map and std::map.',
          explanation:
            'A hash table maps each key through a hash function into a bucket index, giving O(1) average-case insert, erase, and lookup—versus O(log n) for balanced-BST std::map. The hidden catch is twofold: unordered_map offers no key ordering, and adversarial inputs that collide into the same bucket can degrade lookup toward O(n). In C++, indexing a missing key via mp[k] silently inserts a default-initialized entry (0 for ints), which bloats memory and skews mp.size() checks. Always prefer mp.find(k) != mp.end() or mp.count(k) when merely querying presence.',
          keyConcepts: [
            'unordered_map: average O(1) lookup/insert, unordered keys, higher memory overhead per node',
            'map (red-black tree): guaranteed O(log n) worst-case, keeps keys sorted for range/successor queries',
            'Never check presence with mp[key]—use mp.find(key) != mp.end() so you do not insert phantom keys',
            'Call mp.reserve(n) when final size is known to prevent repeated rehashing spikes',
          ],
          examples: [
            {
              title: 'Safe Frequency Lookup & First Unique Character',
              body: 'Use find() for read-only lookups and reserve() to reduce rehashing.',
              language: 'cpp',
              code: `#include <string>
#include <unordered_map>
using namespace std;

int firstUniqueChar(const string& s) {
    unordered_map<char, int> freq;
    freq.reserve(64);
    for (char c : s) ++freq[c];

    for (size_t i = 0; i < s.size(); ++i) {
        auto it = freq.find(s[i]);
        if (it != freq.end() && it->second == 1) {
            return static_cast<int>(i);
        }
    }
    return -1;
}`,
              explanation:
                'During counting, ++freq[c] intentionally inserts missing keys initialized to 0 before incrementing. During querying, find() reads without mutating the table.',
            },
          ],
          practiceTask:
            'Compare the output order of inserting {30, 10, 50, 20} into unordered_map vs std::map, and demonstrate in a short test program how reading mp[999] changes mp.size() while mp.find(999) does not.',
          commonMistakes: [
            'Calling if (mp[key] == 0) in a lookup loop, accidentally inserting thousands of zero-valued entries',
            'Mutating a container (inserting or erasing) while holding iterators or references invalidated by rehashing',
            'Trying to use pair<int, int> as an unordered_map key without supplying a custom hash functor',
          ],
          quickRevision: [
            'What silent side effect occurs when you read mp[missingKey] on std::unordered_map?',
            'When would you pick std::map over std::unordered_map despite the extra log n factor?',
            'Why does calling reserve(n) speed up bulk hash-map insertion?',
          ],
          completionTask:
            'Run your side-effect comparison test and document three situations where std::map is the safer choice.',
          refLessonId: 'guide-guide-hash-table-cheatsheet-for-coding-interviews',
          resources: [
            {
              type: 'lesson',
              label: 'Hash Table Cheatsheet for Coding Interviews',
              refId: 'guide-guide-hash-table-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d19',
          orderIndex: 5,
          dayNumber: 19,
          title: 'Complement Lookup & Pair Sum Indices',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Replace O(n^2) nested pair scans with single-pass complement hashing in O(n) average time and O(n) space.',
          explanation:
            'Whenever a problem asks whether two elements combine to equal target (a + b = target), algebra converts the search for b into a direct lookup for complement = target - a. Storing previously seen values mapped to their indices lets you check if the complement already passed by in O(1) average time. Inserting nums[i] AFTER checking for its complement is crucial: it prevents an element from pairing with itself when target == 2 * nums[i], while still allowing two distinct copies of the same value (like {3, 3} for target 6) to match cleanly.',
          keyConcepts: [
            'Transform condition a + b = target into lookup for need = target - nums[i]',
            'Check seen.find(need) BEFORE storing seen[nums[i]] = i to avoid self-pairing',
            'Use long long for need = static_cast<long long>(target) - nums[i] when extreme integers could overflow',
            'Single-pass hash map finds valid duplicate pairs like {3, 3} -> target 6 effortlessly',
          ],
          examples: [
            {
              title: 'Single-Pass Pair Sum Indices',
              body: 'Return the two distinct indices whose elements sum to target in O(n) average time.',
              language: 'cpp',
              code: `#include <unordered_map>
#include <vector>
using namespace std;

vector<int> pairSumIndices(const vector<int>& nums, int target) {
    unordered_map<long long, int> seen;
    seen.reserve(nums.size());

    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        long long need = static_cast<long long>(target) - nums[i];
        auto it = seen.find(need);
        if (it != seen.end()) {
            return {it->second, i};
        }
        seen[nums[i]] = i;
    }
    return {};
}`,
              explanation:
                'On nums = {3, 3}, target = 6: at i = 0, need = 3 is absent so seen[3] = 0. At i = 1, need = 3 hits seen[3] = 0, returning {0, 1} with zero self-pairing risk.',
            },
          ],
          practiceTask:
            'Solve Pair Sum Indices on Launchpad. Then explain how you would solve the same problem if the array were already sorted and extra space had to be O(1).',
          commonMistakes: [
            'Pre-populating the hash map before searching and accidentally returning {i, i} when target = 2 * nums[i]',
            'Sorting the array in place when original indices must be returned, losing original positions',
            'Forgetting long long subtraction when target is negative and nums[i] is near INT_MAX',
          ],
          quickRevision: [
            'Why must you look up target - nums[i] before inserting nums[i] into seen?',
            'How does {3, 3} with target 6 work under the single-pass check-then-insert loop?',
            'What trade-off separates hash-map pair sum from sorted two-pointer pair sum?',
          ],
          completionTask:
            'Achieve an accepted submission on Pair Sum Indices on Launchpad and trace {2, 7, 11, 15} with target 9 plus {3, 2, 4} with target 6.',
          resources: [
            { type: 'problem', label: 'Pair Sum Indices', refId: 'pair-sum-indices' },
            {
              type: 'solutions',
              label: 'Solution Library: Hashing',
              refId: 'Hashing',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d20',
          orderIndex: 6,
          dayNumber: 20,
          title: 'Prefix Sum + Hash Map for Subarray Sums',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Count subarrays summing to target k even when negative numbers are present by combining running prefix sums with a frequency map.',
          explanation:
            'Sliding window fails to count subarrays with sum k whenever the array contains negative numbers or zeros, because expanding the window does not monotonically increase the sum. Pairing prefix sums with a hash map solves this completely: a subarray ending at i sums to k exactly when an earlier prefix sum equals curSum - k. Keeping a map of how many times each prefix sum has appeared lets you add freq[curSum - k] in O(1) average time. Seeding freq[0] = 1 is essential so subarrays starting right at index 0 are counted accurately.',
          keyConcepts: [
            'Subarray (l..i] sums to k iff prefix[i] - prefix[l] == k, equivalently prefix[l] == prefix[i] - k',
            'Seed the map with freq[0] = 1 before iteration to represent the empty prefix',
            'Works with negative numbers, zeros, and duplicates—unlike two-pointer windows',
            'Same idea generalizes to divisible-by-k subarrays (normalize negative remainder with ((rem % k) + k) % k)',
          ],
          examples: [
            {
              title: 'Counting Subarrays With Sum Equal to K',
              body: 'Accumulate running prefix sum and count matching prior prefixes in O(n) average time.',
              language: 'cpp',
              code: `#include <unordered_map>
#include <vector>
using namespace std;

long long countSubarraysWithSum(const vector<int>& nums, long long k) {
    unordered_map<long long, long long> freq;
    freq.reserve(nums.size() + 1);
    freq[0] = 1; // Empty prefix

    long long prefix = 0;
    long long count = 0;
    for (int x : nums) {
        prefix += x;
        auto it = freq.find(prefix - k);
        if (it != freq.end()) {
            count += it->second;
        }
        ++freq[prefix];
    }
    return count;
}`,
              explanation:
                'On {1, -1, 1, 1} with k = 1, prefixes are 0, 1, 0, 1, 2. Seeding freq[0] = 1 lets index 0 match prefix - 1 = 0 immediately, and multiple zero prefixes count every overlapping slice ending later.',
            },
          ],
          practiceTask:
            'Trace countSubarraysWithSum on {3, 4, -7, 1, 3, 3, 1, -4} with k = 7. Then adapt the pattern to return the length of the longest subarray with sum equal to k (storing earliest index instead of count).',
          commonMistakes: [
            'Forgetting freq[0] = 1, which silently drops every valid subarray that starts at index 0',
            'Overwriting earliest index when looking for longest subarray instead of keeping the first occurrence only',
            'Updating ++freq[prefix] before querying freq.find(prefix - k), which breaks when k == 0 by matching empty slices',
          ],
          quickRevision: [
            'Why does sliding window break for subarray-sum-equals-k when negatives exist?',
            'What bug happens when k == 0 if you increment freq[prefix] before querying freq[prefix - k]?',
            'When finding the longest subarray summing to k, should the map store counts or earliest indices?',
          ],
          completionTask:
            'Implement both countSubarraysWithSum and longestSubarrayWithSum, verifying both on arrays containing 0 and negative values.',
        },
        {
          id: 'lp-s01-d21',
          orderIndex: 7,
          dayNumber: 21,
          title: 'Prefix Trees (Tries) & Week 3 Review',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Design and implement a Trie supporting insert, exact word search, and prefix lookup in O(L) time independent of dictionary size.',
          explanation:
            'When you store thousands of words for autocomplete or prefix matching, hashing checks exact words fast but cannot answer "does any word start with pre?" without scanning. A Trie (prefix tree) shares common prefixes along paths from a root node, so every operation walks at most L characters—the length of the query word—regardless of how many words are stored. Each node tracks 26 child pointers (or indices into a vector arena) and a boolean isEnd flag to distinguish complete words from mere prefixes such as "app" inside "apple".',
          keyConcepts: [
            'Trie operations (insert, search, startsWith) each take O(L) time where L is string length',
            'isEnd distinguishes complete inserted words from intermediate prefix paths',
            'Storing nodes inside a vector pool avoids manual delete/memory leaks in C++',
            'Trade-off: fast prefix sharing vs higher memory when alphabets are large and strings share few prefixes',
          ],
          examples: [
            {
              title: 'Leak-Free Arena-Backed Prefix Tree (Lowercase a–z)',
              body: 'Store Trie nodes inside a std::vector pool using integer indices instead of raw new pointers.',
              language: 'cpp',
              code: `#include <array>
#include <string>
#include <vector>
using namespace std;

class Trie {
    struct Node {
        array<int, 26> next;
        bool isEnd = false;
        Node() { next.fill(-1); }
    };
    vector<Node> nodes;

public:
    Trie() { nodes.emplace_back(); }

    void insert(const string& word) {
        int cur = 0;
        for (char c : word) {
            int idx = c - 'a';
            if (nodes[cur].next[idx] == -1) {
                nodes[cur].next[idx] = static_cast<int>(nodes.size());
                nodes.emplace_back();
            }
            cur = nodes[cur].next[idx];
        }
        nodes[cur].isEnd = true;
    }

    bool search(const string& word) const {
        int cur = 0;
        for (char c : word) {
            int idx = c - 'a';
            if (nodes[cur].next[idx] == -1) return false;
            cur = nodes[cur].next[idx];
        }
        return nodes[cur].isEnd;
    }

    bool startsWith(const string& prefix) const {
        int cur = 0;
        for (char c : prefix) {
            int idx = c - 'a';
            if (nodes[cur].next[idx] == -1) return false;
            cur = nodes[cur].next[idx];
        }
        return true;
    }
};`,
              explanation:
                'Using integer indices into nodes gives automatic RAII cleanup, zero raw pointer leaks, and better cache locality than scattered new Node() allocations.',
            },
          ],
          practiceTask:
            'Solve Implement Prefix Tree (Trie) on Launchpad. Verify search("app") returns false after inserting only "apple", then returns true once "app" is inserted. Also add a small helper note comparing Trie vs hash set.',
          commonMistakes: [
            'Forgetting to return nodes[cur].isEnd in search() and returning true for any valid prefix',
            'Taking a reference to nodes[cur] and holding it across nodes.emplace_back(), which can reallocate the vector and dangle the reference',
            'Omitting Node() initialization so next[] contains uninitialized garbage indices',
          ],
          quickRevision: [
            'Why is returning true at the end of search() wrong for a Trie?',
            'What advantage does storing Trie nodes in a vector<Node> have over raw Node* pointers?',
            'Why must you avoid holding Node& across nodes.emplace_back()?',
          ],
          completionTask:
            'Pass Implement Prefix Tree (Trie) on Launchpad and finish a quick Week 3 review of anagram grouping, Pair Sum Indices, and prefix-sum hashing.',
          refLessonId: 'guide-algo-trie',
          resources: [
            { type: 'problem', label: 'Implement Prefix Tree (Trie)', refId: 'implement-prefix-tree' },
            { type: 'lesson', label: 'Trie', refId: 'guide-algo-trie' },
            {
              type: 'lesson',
              label: 'Trie Cheatsheet for Coding Interviews',
              refId: 'guide-guide-trie-cheatsheet-for-coding-interviews',
            },
            {
              type: 'solutions',
              label: 'Solution Library: Tries',
              refId: 'Tries',
              note: 'Reference after attempting yourself',
            },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m04',
      orderIndex: 4,
      title: 'Two Pointers & Sliding Window',
      dayRange: 'Days 22–28',
      summary:
        'Convert brute-force O(n^2) and O(n^3) contiguous subarray and pair searches into single-pass O(n) algorithms using opposite-ends pointers, slow/fast write cursors, fixed windows, and shrink-on-violation variable windows.',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Longest Substring Without Repeating Characters independently and clearly state the exact window invariant before coding any sliding-window task.',
      lessons: [
        {
          id: 'lp-s01-d22',
          orderIndex: 1,
          dayNumber: 22,
          title: 'Opposite-Ends Two Pointers on Sorted Data',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Exploit monotonicity in sorted arrays to prune pairs in O(n) time and O(1) extra space.',
          explanation:
            'Opposite-ends two pointers place l at the smallest element and r at the largest. If nums[l] + nums[r] is smaller than target, moving r left could only shrink the sum further, so every pair involving the current l with indices <= r is eliminated at once—advance l++. Symmetrically, if the sum exceeds target, decrement r--. Because one boundary moves strictly inward each iteration, at most n - 1 steps execute in O(n) time and O(1) auxiliary space. The same greedy inward step powers Container With Most Water by always discarding the shorter boundary wall.',
          keyConcepts: [
            'Opposite-ends pointers require sorted order or a provable elimination argument',
            'Each comparison permanently eliminates an entire row or column of the pair search matrix',
            'For 3Sum, sort first, fix i, skip duplicate i values, then run two pointers on [i + 1..n - 1]',
            'Container With Most Water moves the shorter wall inward because moving the taller wall can only reduce width without raising height cap',
          ],
          examples: [
            {
              title: 'Sorted Pair Check & Container Area',
              body: 'Demonstrate the opposite-ends elimination invariant on Container With Most Water.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

int maxWaterArea(const vector<int>& h) {
    int l = 0, r = static_cast<int>(h.size()) - 1;
    int best = 0;
    while (l < r) {
        int width = r - l;
        int height = min(h[l], h[r]);
        best = max(best, width * height);
        if (h[l] < h[r]) ++l;
        else --r;
    }
    return best;
}`,
              explanation:
                'Suppose h[l] < h[r]. Any container formed using l and an inner index k < r has strictly smaller width and height still capped by h[l], so discarding l never misses the optimum.',
            },
          ],
          practiceTask:
            'Implement uniqueThreeSum(vector<int> nums) returning all distinct triplets summing to zero in O(n^2) time without using a std::set. Carefully skip duplicates for i, l, and r.',
          commonMistakes: [
            'Applying opposite-ends pair sum without sorting first when input order is arbitrary',
            'Forgetting to skip duplicate values in 3Sum, emitting repeated triplets',
            'Using while (l <= r) when a pair requires two distinct indices',
          ],
          quickRevision: [
            'Why is it safe to advance the shorter line in Container With Most Water?',
            'In 3Sum, why do we skip nums[i] == nums[i - 1] instead of nums[i] == nums[i + 1]?',
            'What complexity does sorted 3Sum achieve overall?',
          ],
          completionTask:
            'Verify uniqueThreeSum on {-1, 0, 1, 2, -1, -4} and {0, 0, 0, 0}, checking zero duplicate triplets appear.',
          refLessonId: 'les-dsa-window',
          resources: [
            { type: 'lesson', label: 'Two Pointers & Sliding Window', refId: 'les-dsa-window' },
            {
              type: 'solutions',
              label: 'Solution Library: Two Pointers',
              refId: 'Two Pointers',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d23',
          orderIndex: 2,
          dayNumber: 23,
          title: 'Same-Direction Pointers & In-Place Partitioning',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Use slow/fast read-write cursors and three-way Dutch National Flag partitioning to reshape arrays in one pass with O(1) space.',
          explanation:
            'Same-direction pointers split an array into two or three live regions: a finalized prefix written by slow and an unexplored suffix scanned by fast. When deduplicating a sorted array in place, slow marks the last unique element placed while fast searches for the next strictly different value. Extending this to three regions gives Dijkstra’s Dutch National Flag algorithm (Sort Colors): indices [0..low-1] hold 0s, [low..mid-1] hold 1s, [mid..high] are unknown, and [high+1..n-1] hold 2s. Notice why mid does not increment after swapping with high—the element pulled from high has not been inspected yet!',
          keyConcepts: [
            'Read/write invariant: everything strictly before write satisfies the kept condition',
            'Dutch National Flag uses three regions with 0s, 1s, unknown, and 2s in a single O(n) pass',
            'After swapping nums[mid] with nums[high], decrement high ONLY—never advance mid blindly',
            'Runs strictly in O(n) time and O(1) extra space',
          ],
          examples: [
            {
              title: 'Three-Way Partition (Sort 0s, 1s, and 2s)',
              body: 'Sort an array containing only 0, 1, and 2 in a single pass with zero extra storage.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

void sortColors(vector<int>& nums) {
    int low = 0, mid = 0;
    int high = static_cast<int>(nums.size()) - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            swap(nums[low++], nums[mid++]);
        } else if (nums[mid] == 1) {
            ++mid;
        } else {
            swap(nums[mid], nums[high--]);
            // Do not increment mid: element from high is unexamined
        }
    }
}`,
              explanation:
                'Every iteration shrinks the unknown range (high - mid + 1) by 1: either mid advances or high retreats. Swapping a 0 from low always puts a known 1 (or itself) at mid, making ++mid safe.',
            },
          ],
          practiceTask:
            'Implement removeDuplicatesAllowTwice(vector<int>& nums) on a sorted array so each distinct value appears at most twice in place, returning the new logical length. Test on {1, 1, 1, 2, 2, 3}.',
          commonMistakes: [
            'Incrementing mid after swapping with high in sortColors, skipping examination of the swapped-in value',
            'Using while (mid < high) instead of while (mid <= high), leaving the final middle element unsorted',
            'Forgetting empty array check before reading nums[0] in deduplication loops',
          ],
          quickRevision: [
            'In Dutch National Flag, what exact elements live inside [low..mid-1]?',
            'Why is it safe to increment mid after swapping with low, but NOT after swapping with high?',
            'How does the invariant check simplify removeDuplicatesAllowTwice to comparing nums[fast] != nums[slow - 2]?',
          ],
          completionTask:
            'Trace sortColors on {2, 0, 2, 1, 1, 0} step by step and verify removeDuplicatesAllowTwice returns 5 on {1, 1, 1, 2, 2, 3}.',
        },
        {
          id: 'lp-s01-d24',
          orderIndex: 3,
          dayNumber: 24,
          title: 'Trapping Rain Water: Two-Pointer Space Optimization',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Derive the O(1)-space two-pointer optimization from prefix-max/suffix-max arrays by maintaining leftMax and rightMax invariants.',
          explanation:
            'Above any bar i, trapped water equals min(leftMax[i], rightMax[i]) - height[i]. Precomputing leftMax and rightMax arrays already achieves O(n) time and O(n) space. To drop auxiliary space to O(1), place l at 0 and r at n - 1 while tracking running leftMax and rightMax. Whenever height[l] <= height[r], we already know the true right-side wall is at least height[r] >= height[l], so if we also know leftMax <= rightMax, the bottleneck at index l is provably leftMax regardless of unseen taller bars in the middle! Add max(0, leftMax - height[l]) and advance l.',
          keyConcepts: [
            'Water formula per bar: max(0, min(maxLeft, maxRight) - height[i])',
            'Start with the clear O(n)-space prefix/suffix solution first to anchor intuition',
            'Two pointers eliminate arrays because the smaller running max uniquely bottlenecks its side',
            'Each bar is processed once: O(n) time and O(1) auxiliary space',
          ],
          examples: [
            {
              title: 'O(1)-Space Trapping Rain Water',
              body: 'Compute total trapped rainwater using running boundary maxima.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

long long trapWater(const vector<int>& h) {
    int l = 0, r = static_cast<int>(h.size()) - 1;
    int leftMax = 0, rightMax = 0;
    long long water = 0;

    while (l < r) {
        if (h[l] <= h[r]) {
            if (h[l] >= leftMax) leftMax = h[l];
            else water += (leftMax - h[l]);
            ++l;
        } else {
            if (h[r] >= rightMax) rightMax = h[r];
            else water += (rightMax - h[r]);
            --r;
        }
    }
    return water;
}`,
              explanation:
                'When h[l] <= h[r], leftMax can never exceed the true right maximum at l (since h[r] is already >= h[l], and any earlier advance on the right only occurred when an even taller bar stood on the left). Thus leftMax safely determines the water level above l.',
            },
          ],
          practiceTask:
            'Write both the O(n)-space prefix/suffix version and trapWater side by side, then compare their outputs on {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1}, {4, 2, 0, 3, 2, 5}, and strictly increasing/decreasing arrays.',
          commonMistakes: [
            'Subtracting leftMax - h[l] when h[l] > leftMax, adding negative water instead of updating leftMax',
            'Using int for total water when tall walls over 10^5 bars can exceed 2 * 10^9',
            'Jumping straight to the two-pointer formula without being able to prove why the smaller side is safe',
          ],
          quickRevision: [
            'Write the per-bar water formula in terms of leftMax and rightMax.',
            'Why is it valid to finalize index l when h[l] <= h[r] without scanning the bars between l and r?',
            'What should trapWater return for a strictly monotonic array like {1, 2, 3, 4}?',
          ],
          completionTask:
            'Confirm both implementations agree across all four test cases and write a two-sentence proof of the bottleneck invariant.',
        },
        {
          id: 'lp-s01-d25',
          orderIndex: 4,
          dayNumber: 25,
          title: 'Fixed-Size Sliding Window Pattern',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Compute rolling sums, averages, and fixed-length frequency matches in O(n) time by updating one entering and one exiting element.',
          explanation:
            'A fixed-size sliding window of length k avoids recalculating k elements at every start position. Compute the initial window over indices [0..k-1], then slide right one step at a time: add nums[r] (entering) and subtract nums[r - k] (exiting). The same incremental update tracks character frequency arrays for finding all anagram substrings of a pattern p inside text s—comparing two 26-element arrays or maintaining a single matches counter to check validity in O(1) time per step.',
          keyConcepts: [
            'Always validate k > 0 && k <= nums.size() before building the initial window',
            'Slide step: apply effect of nums[r], remove effect of nums[r - k], then record window result',
            'Window [l..r] has size k when r - l + 1 == k (equivalently l = r - k + 1)',
            'Runs in O(n) time even for large k because each element enters once and exits once',
          ],
          examples: [
            {
              title: 'Maximum Sum of Any Contiguous Subarray of Size K',
              body: 'Slide a fixed window of width k across nums in O(n) time and O(1) space.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

long long maxSumWindowK(const vector<int>& nums, int k) {
    int n = static_cast<int>(nums.size());
    if (k <= 0 || k > n) return 0;

    long long winSum = 0;
    for (int i = 0; i < k; ++i) winSum += nums[i];
    long long best = winSum;

    for (int r = k; r < n; ++r) {
        winSum += nums[r] - nums[r - k];
        best = max(best, winSum);
    }
    return best;
}`,
              explanation:
                'When r reaches k, nums[r] enters and nums[r - k] = nums[0] exits simultaneously, keeping the active sum equal to nums[r-k+1..r].',
            },
          ],
          practiceTask:
            'Implement findAnagramStarts(const string& s, const string& p) returning every index where a permutation of p starts in s, using a fixed-size window of length p.size() and two array<int, 26> frequency tables.',
          commonMistakes: [
            'Removing nums[r - k + 1] instead of nums[r - k], shrinking the window to k - 1 elements',
            'Skipping the guard k > n and reading past the end of nums',
            'Initializing best = 0 instead of the first window sum, failing when all values are negative',
          ],
          quickRevision: [
            'When the loop adds nums[r], which exact index must be subtracted for a window of width k?',
            'Why is initializing best = winSum after the first k items safer than best = 0?',
            'How fast is comparing two array<int, 26> tables at every step?',
          ],
          completionTask:
            'Test findAnagramStarts on s = "cbaebabacd", p = "abc" and expect {0, 6}, plus handle p.size() > s.size().',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Sliding Window',
              refId: 'Sliding Window',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d26',
          orderIndex: 5,
          dayNumber: 26,
          title: 'Variable Sliding Window With Hash State',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Expand the right boundary to explore candidates and shrink the left boundary whenever uniqueness is violated to achieve O(n) runtime.',
          explanation:
            'Variable-size sliding windows find the longest (or shortest) valid contiguous segment when expanding preserves or worsens a monotonic condition. For Longest Substring Without Repeating Characters, the invariant is simple: window s[l..r] contains zero duplicate characters. Store each character’s most recent index inside a fixed 128/256-slot table (or unordered_map). When s[r] was last seen at an index >= l, jump l directly to lastSeen[ch] + 1—never letting l move backward! That guarantees both l and r only advance monotonically in O(n) time.',
          keyConcepts: [
            'Template: expand r, repair invariant by advancing l, then update best answer using r - l + 1',
            'When jumping l directly via lastSeen[c] + 1, ALWAYS guard with if (lastSeen[c] >= l) so l never retreats',
            'Use unsigned char indexing into a 256-entry array to handle spaces, punctuation, and symbols cleanly',
            'Works in O(n) time because each index enters the window at most once',
          ],
          examples: [
            {
              title: 'Longest Substring Without Repeating Characters',
              body: 'Jump the left fence directly past any duplicate inside the active window.',
              language: 'cpp',
              code: `#include <algorithm>
#include <array>
#include <string>
using namespace std;

int longestUniqueSubstr(const string& s) {
    array<int, 256> lastSeen;
    lastSeen.fill(-1);

    int l = 0, best = 0;
    for (int r = 0; r < static_cast<int>(s.size()); ++r) {
        unsigned char c = static_cast<unsigned char>(s[r]);
        if (lastSeen[c] >= l) {
            l = lastSeen[c] + 1;
        }
        lastSeen[c] = r;
        best = max(best, r - l + 1);
    }
    return best;
}`,
              explanation:
                'On "abba": at r = 2 (\'b\'), l jumps to 2. At r = 3 (\'a\'), lastSeen[\'a\'] is 0 which is < l (2), so l stays at 2 instead of wrongly regressing to 1.',
            },
          ],
          practiceTask:
            'Solve Longest Substring Without Repeating Characters on Launchpad. Then trace "abba" and "pwwkew" by hand recording (l, r, char, best) at every step.',
          commonMistakes: [
            'Writing l = lastSeen[c] + 1 without checking lastSeen[c] >= l, causing l to jump backward on "abba"',
            'Computing window length as r - l instead of r - l + 1, off by one on every single slice',
            'Using a 26-slot array when input strings include digits, spaces, or uppercase ASCII characters',
          ],
          quickRevision: [
            'Trace what breaks on "abba" if you omit the >= l guard.',
            'Why is the length of inclusive window [l..r] equal to r - l + 1?',
            'Why does this algorithm still run in O(n) even with an inner while-shrink loop?',
          ],
          completionTask:
            'Pass Longest Substring Without Repeating Characters on Launchpad and verify your hand trace of "abba" returns 2.',
          resources: [
            {
              type: 'problem',
              label: 'Longest Substring Without Repeating Characters',
              refId: 'longest-substring-unique-chars',
            },
            {
              type: 'solutions',
              label: 'Solution Library: Sliding Window',
              refId: 'Sliding Window',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d27',
          orderIndex: 6,
          dayNumber: 27,
          title: 'Minimum-Size Window & Shrink-While-Valid Pattern',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Invert the variable window template to minimize window length by shrinking inside a while (valid) loop.',
          explanation:
            'Longest-window problems repair an invalid window (while invalid: shrink l) and record the answer AFTER the while loop. Shortest-window problems flip that exact placement: expand r until the window becomes valid, then shrink l INSIDE while (valid), updating the best length before each shrink step removes the leftmost item! Examples include smallest subarray with sum >= target (for strictly positive numbers) and Minimum Window Substring. Checking the non-negativity requirement is mandatory: negative numbers destroy monotonicity and require a monotonic deque or prefix-sum approach instead.',
          keyConcepts: [
            'Longest-window pattern: while (!valid) shrink; update best',
            'Shortest-window pattern: while (valid) { update best; shrink; }',
            'Track formed count vs required distinct chars for O(1) validity checks in Minimum Window Substring',
            'Subarray sum >= target sliding window requires all elements >= 0 to guarantee shrinking reduces sum',
          ],
          examples: [
            {
              title: 'Smallest Subarray With Sum >= Target (Positive Numbers)',
              body: 'Expand r to meet the threshold, then greedily trim l while still meeting target.',
              language: 'cpp',
              code: `#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

int minSubarrayLen(int target, const vector<int>& nums) {
    int l = 0, best = INT_MAX;
    long long sum = 0;

    for (int r = 0; r < static_cast<int>(nums.size()); ++r) {
        sum += nums[r];
        while (sum >= target) {
            best = min(best, r - l + 1);
            sum -= nums[l++];
        }
    }
    return best == INT_MAX ? 0 : best;
}`,
              explanation:
                'Because every number is positive, advancing l strictly decreases sum. Once sum drops below target, no shorter slice ending at r can satisfy the constraint, so we safely advance r.',
            },
          ],
          practiceTask:
            'Write minWindowSubstring(const string& s, const string& t) using need/have frequency arrays and a formed counter so each character is touched at most twice (O(|s| + |t|)).',
          commonMistakes: [
            'Updating best AFTER shrinking inside the while loop instead of BEFORE, losing the actual shortest valid slice',
            'Forgetting to convert sentinel INT_MAX back to 0 when no valid window exists',
            'Using this sliding window when nums contains negative elements (non-monotonic sums break pruning)',
          ],
          quickRevision: [
            'Where does best = min(...) sit in shortest-window vs longest-window templates?',
            'Why does minSubarrayLen require non-negative numbers?',
            'In Minimum Window Substring, when do you decrement the formed counter?',
          ],
          completionTask:
            'Verify minWindowSubstring on s = "ADOBECODEBANC", t = "ABC" (-> "BANC") and on duplicate target characters t = "AABC".',
        },
        {
          id: 'lp-s01-d28',
          orderIndex: 7,
          dayNumber: 28,
          title: 'At-Most-K Trick & Week 4 Revision',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Compute exact-K distinct subarrays via atMost(K) - atMost(K - 1) and synthesize Module 4 patterns.',
          explanation:
            'Counting subarrays with EXACTLY k distinct elements directly with a sliding window is awkward because advancing l might stay valid or skip valid windows. Instead, notice that atMost(k) is cleanly monotonic: whenever distinct > k, shrink l until distinct <= k, and then EVERY subarray ending at r starting from l..r is valid—contributing exactly (r - l + 1) subarrays in one step! Subtracting atMost(k - 1) from atMost(k) leaves precisely those subarrays with exact count k in O(n) total time.',
          keyConcepts: [
            'exact(k) = atMost(k) - atMost(k - 1) converts non-monotonic exact constraints into two clean windows',
            'When window [l..r] is valid for atMost(k), it contributes (r - l + 1) valid subarrays ending at r',
            'Handle k == 0 cleanly inside atMost(k) by returning 0 immediately',
            'Week 4 checkpoint: match prompt wording to opposite-ends, same-direction, fixed, longest, shortest, or atMost(k)',
          ],
          examples: [
            {
              title: 'Counting Subarrays With Exactly K Distinct Integers',
              body: 'Subtract two monotonic atMost passes in O(n) average time.',
              language: 'cpp',
              code: `#include <unordered_map>
#include <vector>
using namespace std;

long long countAtMost(const vector<int>& nums, int k) {
    if (k <= 0) return 0;
    unordered_map<int, int> freq;
    int l = 0;
    long long total = 0;
    for (int r = 0; r < static_cast<int>(nums.size()); ++r) {
        ++freq[nums[r]];
        while (static_cast<int>(freq.size()) > k) {
            if (--freq[nums[l]] == 0) freq.erase(nums[l]);
            ++l;
        }
        total += (r - l + 1);
    }
    return total;
}

long long countExactlyK(const vector<int>& nums, int k) {
    return countAtMost(nums, k) - countAtMost(nums, k - 1);
}`,
              explanation:
                'Erasing a key once its frequency hits 0 ensures freq.size() always equals the exact number of distinct integers inside the active window [l..r].',
            },
          ],
          practiceTask:
            'Trace countExactlyK({1, 2, 1, 2, 3}, 2) to confirm atMost(2) = 12, atMost(1) = 5, and exact(2) = 7. Then re-solve one problem from Weeks 1–3 from memory as spaced repetition.',
          commonMistakes: [
            'Leaving zero-count keys inside freq so freq.size() overcounts distinct elements',
            'Forgetting the k <= 0 guard when calling countAtMost(nums, k - 1) for k = 0',
            'Adding +1 instead of +(r - l + 1) when counting subarrays ending at r',
          ],
          quickRevision: [
            'Why does exact(k) = atMost(k) - atMost(k - 1) work?',
            'How many valid subarrays end at index r when [l..r] has at most k distinct elements?',
            'What breaks if you decrement freq[nums[l]] without erasing entries that reach 0?',
          ],
          completionTask:
            'Verify countExactlyK on {1, 2, 1, 2, 3} with k = 2 and write a 6-row cheat table differentiating all sliding-window variants.',
          resources: [
            { type: 'lesson', label: 'Two Pointers & Sliding Window', refId: 'les-dsa-window' },
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m05',
      orderIndex: 5,
      title: 'Recursion & Backtracking',
      dayRange: 'Days 29–35',
      summary:
        'Build vivid mental models of the call stack, base cases, and recurrence trees; then master the choose-explore-unchoose backtracking template for subsets, combinations, permutations, and constraint satisfaction.',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Generate Power Set on Launchpad and sketch the full recursion tree (including pruning and undo steps) for N-Queens or Combination Sum.',
      lessons: [
        {
          id: 'lp-s01-d29',
          orderIndex: 1,
          dayNumber: 29,
          title: 'Recursion Fundamentals & the Call Stack',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Trace recursion stack frames step by step, distinguish pre-order vs post-order work, and guarantee termination with airtight base cases.',
          explanation:
            'Every recursive call pushes a fresh stack frame containing its parameters and local variables, pauses the caller, and resumes right where it left off once the base case returns. Understanding that two-phase motion—winding down into base cases and unwinding back up—unlocks everything from reversing linked lists to DFS on trees and graphs. Always verify two properties before trusting a recursive function: a reachable base case that stops recursion, and a strict progress step that moves every recursive call closer to that base case.',
          keyConcepts: [
            'Every valid recursion needs (1) a base case, (2) a smaller subproblem, and (3) a clear contract of what the call returns',
            'Work placed before the recursive call runs top-down (winding); work placed after runs bottom-up (unwinding)',
            'Call stack depth consumes O(d) auxiliary space—excessive depth causes stack overflow',
            'Fast exponentiation (binary exponentiation) cuts O(n) recursive power calculation down to O(log n)',
          ],
          examples: [
            {
              title: 'O(log n) Binary Exponentiation',
              body: 'Compute base^exp modulo MOD recursively by halving the exponent at every call.',
              language: 'cpp',
              code: `using ll = long long;

ll modPow(ll base, ll exp, ll mod) {
    if (exp == 0) return 1 % mod;
    ll half = modPow(base % mod, exp / 2, mod);
    ll res = (half * half) % mod;
    if (exp & 1) res = (res * (base % mod)) % mod;
    return res;
}`,
              explanation:
                'Calling modPow once and squaring half yields O(log exp) calls. Calling modPow(..., exp / 2) twice instead of saving half would explode back into O(exp) work!',
            },
          ],
          practiceTask:
            'Trace modPow(3, 13, 1000) call-by-call, showing each pushed frame and returned value. Then write a recursive reverseString(s, l, r) without creating any extra string copy.',
          commonMistakes: [
            'Calling the recursive function twice for the same subproblem (modPow(a, n/2) * modPow(a, n/2)), destroying O(log n) time',
            'Missing a base case for exp == 0 or passing negative inputs that never converge to zero',
            'Forgetting that stack frames count toward auxiliary space even when no vector or array is allocated',
          ],
          quickRevision: [
            'What three components prove a recursive function terminates cleanly?',
            'Why does storing half = modPow(b, e/2) cut runtime from O(e) to O(log e)?',
            'What is the difference between work done before vs after the recursive call?',
          ],
          completionTask:
            'Complete the call-stack trace diagram for modPow(3, 13, 1000) and verify reverseString on empty, odd, and even strings.',
          refLessonId: 'guide-guide-recursion-cheatsheet-for-coding-interviews',
          resources: [
            {
              type: 'lesson',
              label: 'Recursion Cheatsheet for Coding Interviews',
              refId: 'guide-guide-recursion-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d30',
          orderIndex: 2,
          dayNumber: 30,
          title: 'Recurrence Trees & Spot-Checking Overlapping Work',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Draw recursion trees to estimate branching time complexity and detect redundant overlapping subproblems early.',
          explanation:
            'Before writing any backtracking or divide-and-conquer function, draw the top three levels of its recursion tree. The total time roughly equals (number of nodes in the tree) × (non-recursive work per node). A binary branching tree of depth n produces 2^n leaves—explaining why naive recursive Fibonacci balloons into astronomical time even for n = 45. Spotting identical repeated subtrees (like fib(3) evaluated dozens of times) is the exact diagnostic signal that later tells you to switch to Dynamic Programming.',
          keyConcepts: [
            'Total runtime ≈ Σ (work done at each node of the recursion tree)',
            'Branching factor b and depth d produce roughly O(b^d) nodes without pruning or memoization',
            'Pass large read-only containers by const reference so every tree node pays O(1) call overhead instead of O(n)',
            'Disjoint subproblems -> Divide & Conquer; identical repeated subproblems -> Memoization / DP',
          ],
          examples: [
            {
              title: 'Instrumenting Recursive Calls to Measure Work',
              body: 'Compare exact call counts of naive Fibonacci vs a simple memo table.',
              language: 'cpp',
              code: `#include <iostream>
#include <vector>
using namespace std;

long long naiveCalls = 0, memoCalls = 0;

long long fibNaive(int n) {
    ++naiveCalls;
    if (n <= 1) return n;
    return fibNaive(n - 1) + fibNaive(n - 2);
}

long long fibMemo(int n, vector<long long>& dp) {
    ++memoCalls;
    if (n <= 1) return n;
    if (dp[n] != -1) return dp[n];
    return dp[n] = fibMemo(n - 1, dp) + fibMemo(n - 2, dp);
}

// For n = 25: naiveCalls = 242,785 vs memoCalls = 49`,
              explanation:
                'Both functions share the exact same mathematical recurrence, yet caching repeated states shrinks 242,785 calls down to 49—an exponential leap down to O(n).',
            },
          ],
          practiceTask:
            'Run the call-counter experiment for n = 10, 20, and 30 and record both call counts in your notebook. Then sketch the recursion tree for climbing stairs with step sizes {1, 2} when n = 4.',
          commonMistakes: [
            'Confusing recursion depth O(n) (space) with total tree nodes O(2^n) (time)',
            'Forgetting to check dp[n] != -1 before recursing, losing memoization speed completely',
            'Using pass-by-value vector<int> inside recursive calls, multiplying time by an extra hidden factor of n',
          ],
          quickRevision: [
            'In naive Fibonacci(n), what are the time complexity and the auxiliary stack-space complexity?',
            'How does drawing a recursion tree immediately distinguish Divide & Conquer from DP?',
            'Why does passing a vector by value inside recursion wreck complexity?',
          ],
          completionTask:
            'Log your measured naive vs memo call counts for n = 10, 20, 30 and identify the repeated nodes in your stairs(4) tree.',
        },
        {
          id: 'lp-s01-d31',
          orderIndex: 3,
          dayNumber: 31,
          title: 'The Backtracking Template: Choose, Explore, Unchoose',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Master the shared mutable-path backtracking skeleton that generates combinatorial solutions cleanly while keeping auxiliary memory tiny.',
          explanation:
            'Backtracking systematically explores a decision tree by building one partial candidate path at a time. At every node you loop through valid next choices: append the choice to path (choose), recurse deeper (explore), and pop it right back off upon returning (unchoose). That undo step restores path to the exact state the caller saw before trying that branch, so one single vector<int> serves every node in the entire tree instead of allocating millions of copies. You only snapshot path into results when you reach a valid solution.',
          keyConcepts: [
            'Three-line core: path.push_back(choice); dfs(nextState); path.pop_back();',
            'Snapshot path (ans.push_back(path)) at base/goal nodes; keep mutating the shared working path',
            'Include output size separately from auxiliary stack/path space when stating complexity',
            'Early pruning checks discard impossible branches before descending into wasted subtrees',
          ],
          examples: [
            {
              title: 'Balanced Parentheses Generator',
              body: 'Use open and close counters to prune invalid prefixes immediately during generation.',
              language: 'cpp',
              code: `#include <string>
#include <vector>
using namespace std;

void genParens(int n, int open, int close, string& path, vector<string>& out) {
    if (static_cast<int>(path.size()) == 2 * n) {
        out.push_back(path);
        return;
    }
    if (open < n) {
        path.push_back('(');
        genParens(n, open + 1, close, path, out);
        path.pop_back();
    }
    if (close < open) {
        path.push_back(')');
        genParens(n, open, close + 1, path, out);
        path.pop_back();
    }
}`,
              explanation:
                'The guard close < open ensures we never place a closing parenthesis without an unmatched opening one—guaranteeing every generated leaf is valid without needing a post-filter.',
            },
          ],
          practiceTask:
            'Run genParens with n = 3 and draw its pruned decision tree, noting how many leaves it visits (5, the 3rd Catalan number) vs unpruned 2^6 = 64 strings.',
          commonMistakes: [
            'Forgetting path.pop_back() after recursion, corrupting sibling branches with stale choices',
            'Checking close < n instead of close < open, generating invalid strings like ")("',
            'Creating a new string path + "(" on every branch instead of push/pop by reference',
          ],
          quickRevision: [
            'What invariant does path hold right before and right after each recursive call in backtracking?',
            'Why does close < open eliminate the need for a separate bracket-validation pass?',
            'How many valid parenthesis strings exist for n = 3?',
          ],
          completionTask:
            'Implement genParens, verify all 5 outputs for n = 3, and compare with the naive 64-string count.',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Recursion & Backtracking',
              refId: 'Recursion & Backtracking',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d32',
          orderIndex: 4,
          dayNumber: 32,
          title: 'Subsets & Power Set Generation',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Generate all 2^n subsets of distinct elements using both include/exclude backtracking and iterative/bitmask enumeration.',
          explanation:
            'The power set of n distinct elements contains exactly 2^n subsets, because each element independently faces a binary choice: include it or skip it. Recursively, starting at index i you branch twice (exclude i, then include nums[i] and pop back), recording path when i == n. Alternatively, the loop-based backtracking style records path at EVERY node and tries choices j = start..n-1, passing j + 1 so subsets never repeat in a different order. For small n <= 20, iterating bitmask from 0 to (1 << n) - 1 generates identical subsets iteratively with zero recursion.',
          keyConcepts: [
            'Exactly 2^n subsets exist; total output size across all subsets is O(n * 2^n)',
            'Passing j + 1 (not start + 1) prevents duplicate unordered subsets such as {1, 2} and {2, 1}',
            'For inputs with duplicate values, sort first and skip if (j > start && nums[j] == nums[j - 1])',
            'Bitmask check: (mask >> i) & 1 tests whether element i belongs to subset mask',
          ],
          examples: [
            {
              title: 'Generate Power Set (Include / Exclude Backtracking)',
              body: 'Enumerate every subset of distinct integers in O(n * 2^n) total time.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

void dfsSubsets(int idx, const vector<int>& nums, vector<int>& path, vector<vector<int>>& out) {
    if (idx == static_cast<int>(nums.size())) {
        out.push_back(path);
        return;
    }
    // Exclude nums[idx]
    dfsSubsets(idx + 1, nums, path, out);

    // Include nums[idx]
    path.push_back(nums[idx]);
    dfsSubsets(idx + 1, nums, path, out);
    path.pop_back();
}

vector<vector<int>> powerSet(const vector<int>& nums) {
    vector<vector<int>> out;
    out.reserve(1u << nums.size());
    vector<int> path;
    dfsSubsets(0, nums, path, out);
    return out;
}`,
              explanation:
                'When idx reaches nums.size(), every element has been decided, so path represents one unique subset. Reserving 2^n slots avoids repeated reallocations of out.',
            },
          ],
          practiceTask:
            'Solve Generate Power Set on Launchpad. Then write a duplicate-safe subsetsWithDup(nums) by sorting first and skipping repeated siblings at the same recursion depth.',
          commonMistakes: [
            'Using j > 0 instead of j > start when skipping duplicates, wrongly discarding valid subsets like {1, 1}',
            'Recursing with start + 1 instead of j + 1 inside a for-loop subset generator',
            'Using 1u << nums.size() when n can exceed 31 (though 2^32 subsets already overflows memory)',
          ],
          quickRevision: [
            'What is the exact time complexity to construct and store all subsets of length n?',
            'In duplicate-safe subsets, why is the skip condition j > start rather than j > 0?',
            'How does bitmask enumeration map an integer mask to a subset?',
          ],
          completionTask:
            'Pass Generate Power Set on Launchpad and verify subsetsWithDup({1, 2, 2}) produces 6 unique subsets.',
          resources: [
            { type: 'problem', label: 'Generate Power Set', refId: 'generate-power-set' },
            {
              type: 'solutions',
              label: 'Solution Library: Recursion & Backtracking',
              refId: 'Recursion & Backtracking',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d33',
          orderIndex: 5,
          dayNumber: 33,
          title: 'Combinations & Combination Sum Pruning',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Model reusable vs single-use combinations and prune dead branches early by sorting candidates.',
          explanation:
            'Combinations differ from permutations because order does not matter ({2, 3} equals {3, 2}), which you enforce by never looking backward before index start. When candidates may be reused an unlimited number of times (Combination Sum I), pass j—NOT j + 1—into the recursive call so the same coin/candidate can be picked again while still preventing earlier candidates from reordering the set. Sorting candidates up front enables an immediate break (not just continue) the moment candidates[j] > remaining target, cutting away large chunks of the tree.',
          keyConcepts: [
            'Reusable picks: recurse with next index j; single-use picks: recurse with j + 1',
            'Sorting positive candidates allows break when cand[j] > rem since all later values are also too large',
            'Target == 0 is the success base case; target < 0 (if not pruned before call) returns immediately',
            'Duplicate candidates in single-use Combination Sum II require j > start && cand[j] == cand[j - 1]',
          ],
          examples: [
            {
              title: 'Combination Sum With Sorted Break Pruning',
              body: 'Find all unique combinations of positive candidates that sum to target (reuse allowed).',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

void dfsComb(int start, int rem, const vector<int>& cand,
             vector<int>& path, vector<vector<int>>& out) {
    if (rem == 0) {
        out.push_back(path);
        return;
    }
    for (int j = start; j < static_cast<int>(cand.size()); ++j) {
        if (cand[j] > rem) break; // Prune remaining larger candidates
        path.push_back(cand[j]);
        dfsComb(j, rem - cand[j], cand, path, out); // j allows reuse
        path.pop_back();
    }
}

vector<vector<int>> combinationSum(vector<int> cand, int target) {
    sort(cand.begin(), cand.end());
    vector<vector<int>> out;
    vector<int> path;
    dfsComb(0, target, cand, path, out);
    return out;
}`,
              explanation:
                'Because cand is sorted ascending and positive, once cand[j] > rem no later element can fit either, so break cleanly exits the entire loop level.',
            },
          ],
          practiceTask:
            'Modify dfsComb to produce combinationSumUnique (each index used at most once, handling duplicate numbers in input). Test on {10, 1, 2, 7, 6, 1, 5} with target 8.',
          commonMistakes: [
            'Using start = 0 in the recursive call, generating duplicate permutations like [2, 3] and [3, 2]',
            'Using break when candidates are NOT sorted, missing valid smaller values later in the array',
            'Forgetting positive-value assumption—if 0 or negative candidates exist, reuse causes infinite recursion',
          ],
          quickRevision: [
            'What single parameter change switches Combination Sum between reusable and single-use elements?',
            'Why is break valid only after sorting positive candidates?',
            'Why would a candidate of 0 break the reusable Combination Sum recursion?',
          ],
          completionTask:
            'Verify combinationSumUnique({10, 1, 2, 7, 6, 1, 5}, 8) yields {[1,1,6],[1,2,5],[1,7],[2,6]}.',
        },
        {
          id: 'lp-s01-d34',
          orderIndex: 6,
          dayNumber: 34,
          title: 'Permutations & Used-State Tracking',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Generate all n! permutations cleanly using either a boolean used[] array or in-place swapping.',
          explanation:
            'In permutations, order matters completely, so every position may pick any element not yet used—yielding n! leaves. Unlike combinations, you always scan from index 0 and skip elements flagged in used[i]. To handle duplicate input values without producing duplicate permutations, sort the input first and skip when nums[i] == nums[i - 1] && !used[i - 1]: that enforces a canonical rule requiring identical copies to be selected strictly left-to-right at the same tree level.',
          keyConcepts: [
            'Distinct n-element input produces n! permutations; output copying takes O(n * n!) total time',
            'Used-array approach keeps input untouched and naturally preserves lexicographic order when sorted',
            'Duplicate rule: skip if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1])',
            'Always unmark used[i] = false right alongside path.pop_back() when unwinding',
          ],
          examples: [
            {
              title: 'Duplicate-Safe Permutations With used[]',
              body: 'Generate unique permutations in lexicographic order without hash sets.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

void dfsPerm(const vector<int>& nums, vector<bool>& used,
             vector<int>& path, vector<vector<int>>& out) {
    if (path.size() == nums.size()) {
        out.push_back(path);
        return;
    }
    for (size_t i = 0; i < nums.size(); ++i) {
        if (used[i]) continue;
        if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
        used[i] = true;
        path.push_back(nums[i]);
        dfsPerm(nums, used, path, out);
        path.pop_back();
        used[i] = false;
    }
}`,
              explanation:
                'Skipping nums[i] when its identical predecessor is currently unused prevents starting a second identical subtree at the same depth, while still allowing both copies to appear together in deeper calls.',
            },
          ],
          practiceTask:
            'Trace dfsPerm on {1, 1, 2} to confirm it outputs exactly 3 unique permutations instead of 6. Then implement the in-place swap variant for distinct elements and compare space usage.',
          commonMistakes: [
            'Forgetting used[i] = false during backtrack unwind, leaving elements permanently locked out',
            'Skipping without sorting nums first, so identical values are not adjacent',
            'Assuming !used[i - 1] and used[i - 1] have the same effect without realizing both prune duplicates differently (though !used prunes earlier at the sibling level)',
          ],
          quickRevision: [
            'Why do permutations scan i from 0 while combinations scan j from start?',
            'Explain in plain English what i > 0 && nums[i] == nums[i - 1] && !used[i - 1] enforces.',
            'How large is n! for n = 10, and what does that tell you about input constraints for backtracking?',
          ],
          completionTask:
            'Verify dfsPerm on {1, 1, 2} (3 outputs) and {1, 2, 3} (6 outputs in sorted order).',
        },
        {
          id: 'lp-s01-d35',
          orderIndex: 7,
          dayNumber: 35,
          title: 'Constraint Satisfaction (N-Queens) & Week 5 Review',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective:
            'Use O(1) conflict lookup arrays for N-Queens diagonal checks and review all Module 5 recursion/backtracking patterns.',
          explanation:
            'Constraint-satisfaction problems like N-Queens and Sudoku turn exponential search into fast practical solvers through O(1) validity checks. Placing one queen per row eliminates row conflicts automatically. Column conflicts need col[c]. Two diagonal arrays eliminate scanning the board: cells along the same main diagonal (\\) share constant (r - c + n - 1), while cells along the same anti-diagonal (/) share constant (r + c). Checking all three flags in O(1) keeps every branch lightweight before marking, recursing to row + 1, and unmarking on return.',
          keyConcepts: [
            'Placing one queen per row immediately eliminates row conflicts and bounds recursion depth to n',
            'Main diagonal index: r - c + (n - 1) in [0, 2n - 2]; anti-diagonal index: r + c in [0, 2n - 2]',
            'O(1) boolean arrays beat O(n) board-scanning conflict checks at every candidate cell',
            'Week 5 review: pick the right shape—include/exclude (subsets), start-index (combos), used[] (perms), constraint arrays (boards)',
          ],
          examples: [
            {
              title: 'Counting N-Queens Solutions With O(1) Diagonal Flags',
              body: 'Count all valid placements of n non-attacking queens on an n x n board.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

void solveQueens(int r, int n, vector<bool>& col,
                 vector<bool>& diag1, vector<bool>& diag2, int& count) {
    if (r == n) {
        ++count;
        return;
    }
    for (int c = 0; c < n; ++c) {
        int d1 = r - c + (n - 1);
        int d2 = r + c;
        if (col[c] || diag1[d1] || diag2[d2]) continue;

        col[c] = diag1[d1] = diag2[d2] = true;
        solveQueens(r + 1, n, col, diag1, diag2, count);
        col[c] = diag1[d1] = diag2[d2] = false;
    }
}`,
              explanation:
                'Adding (n - 1) shifts r - c from [-(n-1), n-1] into non-negative indices [0, 2n - 2], making diag1 safe to index directly.',
            },
          ],
          practiceTask:
            'Run solveQueens for n = 1, 2, 3, 4, and 8 (expect 1, 0, 0, 2, 92). Then adapt your thinking to list the three boolean tables (rows, cols, 3x3 boxes) needed for a 9x9 Sudoku solver.',
          commonMistakes: [
            'Sizing diag1 and diag2 to n instead of 2 * n - 1, causing out-of-bounds memory corruption',
            'Forgetting to add (n - 1) offset to r - c, producing negative array indices',
            'Unmarking col[c] on backtrack but forgetting diag1[d1] or diag2[d2]',
          ],
          quickRevision: [
            'Which invariant identifies all squares sharing a "/" diagonal vs a "\\\\" diagonal?',
            'Why must diag1 and diag2 have size 2n - 1?',
            'How do you compute the 3x3 box index (0..8) for cell (r, c) in Sudoku?',
          ],
          completionTask:
            'Verify solveQueens returns 92 for n = 8 and write down your Module 5 backtracking decision checklist.',
        },
      ],
    },
    {
      id: 'lp-s01-m06',
      orderIndex: 6,
      title: 'Linked Lists',
      dayRange: 'Days 36–42',
      summary:
        'Master C++ pointer discipline, dummy sentinel nodes, in-place reversal, Floyd’s fast/slow cycle detection, sorted list merging, and multi-pointer list rearrangements with zero null dereferences.',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Detect Cycle in Linked List on Launchpad and implement reverse, merge-two-sorted, and LRU cache intuition without leaking pointers or crashing on empty/1-node lists.',
      lessons: [
        {
          id: 'lp-s01-d36',
          orderIndex: 1,
          dayNumber: 36,
          title: 'Singly Linked Lists, Pointers & Dummy Head Nodes',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Manipulate ListNode pointers safely in C++ and eliminate head-deletion special cases using a stack-allocated dummy sentinel node.',
          explanation:
            'A singly linked list stores nodes scattered across memory, connected only by next pointers. That layout makes insertion/deletion at a known node O(1) without shifting elements, while random access drops to O(n) and cache locality lags behind std::vector. The single cleanest habit in linked-list coding is creating a stack-allocated dummy sentinel node whose next points to head: removing or inserting at the real head now follows the exact same prev->next rewiring as any middle node, and returning dummy.next handles empty lists effortlessly.',
          keyConcepts: [
            'Always verify ptr != nullptr before dereferencing ptr->val or ptr->next',
            'Stack-allocated ListNode dummy(0, head) requires zero heap allocation and zero delete cleanup',
            'Random access is O(n); front insert/delete is O(1); searching by value is O(n)',
            'Draw arrow diagrams before changing any pointer so you never lose the tail of the list',
          ],
          examples: [
            {
              title: 'Removing All Nodes Equal to Target Using a Dummy Node',
              body: 'Delete matching nodes—including the head or consecutive matches—in one uniform loop.',
              language: 'cpp',
              code: `struct ListNode {
    int val;
    ListNode* next;
    ListNode(int v, ListNode* n = nullptr) : val(v), next(n) {}
};

ListNode* removeValues(ListNode* head, int target) {
    ListNode dummy(0, head);
    ListNode* prev = &dummy;
    while (prev->next != nullptr) {
        if (prev->next->val == target) {
            prev->next = prev->next->next; // unlink (free if caller owns heap nodes)
        } else {
            prev = prev->next;
        }
    }
    return dummy.next;
}`,
              explanation:
                'Notice prev only advances when a node is KEPT. When a node is unlinked, the new prev->next still needs to be checked—handling consecutive matching values like 7 -> 7 -> 3 cleanly.',
            },
          ],
          practiceTask:
            'Write a helper buildList({1, 2, 3}), printList(head), and freeList(head) using safe C++ heap cleanup, then verify removeValues on {}, {7, 7, 7}, and {7, 1, 7, 2, 7}.',
          commonMistakes: [
            'Advancing prev = prev->next even after deleting prev->next, skipping the second of two consecutive target nodes',
            'Returning the original head pointer instead of dummy.next after the head itself was removed',
            'Accessing head->next when head is nullptr',
          ],
          quickRevision: [
            'Why is a stack-allocated dummy node safer and cleaner than if (head == target) loops?',
            'In removeValues, why must prev stay put right after unlinking prev->next?',
            'When does std::vector beat a singly linked list in practice?',
          ],
          completionTask:
            'Build and run your linked-list harness with removeValues across all three edge-case inputs and verify clean node deallocation.',
          refLessonId: 'les-cpp-pointers',
          resources: [
            { type: 'lesson', label: 'Pointers, References & Smart Pointers', refId: 'les-cpp-pointers' },
            {
              type: 'lesson',
              label: 'Linked List Cheatsheet for Coding Interviews',
              refId: 'guide-guide-linked-list-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d37',
          orderIndex: 2,
          dayNumber: 37,
          title: 'Reversing a Linked List (Iterative & Recursive)',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Reverse a singly linked list in place with three pointers in O(n) time and O(1) space, and understand the equivalent recursive post-order rewind.',
          explanation:
            'Reversing a linked list is the building block behind palindrome checks, k-group reversals, and adding numbers stored in reverse order. Iteratively, maintain three pointers: prev (already-reversed prefix, initially nullptr), curr (node being flipped), and nextNode (saved rest of the list). Saving nextNode = curr->next BEFORE reassigning curr->next = prev prevents severing and losing the entire remaining list. Then slide prev = curr and curr = nextNode. Once curr hits nullptr, prev holds the new head.',
          keyConcepts: [
            'Four-step loop order: save next -> flip curr->next = prev -> advance prev -> advance curr',
            'Iterative version uses O(1) extra space; recursive version uses O(n) call-stack space',
            'In recursive reverse, head->next->next = head flips the edge, and head->next = nullptr breaks the old link',
            'Empty (nullptr) and single-node lists should return immediately unchanged',
          ],
          examples: [
            {
              title: 'Iterative Three-Pointer Linked List Reversal',
              body: 'Flip all next links in a single linear pass with O(1) auxiliary memory.',
              language: 'cpp',
              code: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`,
              explanation:
                'Every node’s outgoing arrow is flipped exactly once. On 1 -> 2 -> 3 -> null, the loop ends with prev pointing to 3 -> 2 -> 1 -> null and curr equal to null.',
            },
          ],
          practiceTask:
            'Write both reverseList (iterative) and reverseBetween(head, left, right) that reverses only positions left..right (1-indexed) in place using a dummy node and head-insertion rewiring.',
          commonMistakes: [
            'Overwriting curr->next = prev before saving nextNode = curr->next, losing the tail permanently',
            'Forgetting head->next = nullptr in the recursive version, creating a 2-node cycle at the new tail',
            'Returning curr (always nullptr at loop exit) instead of prev',
          ],
          quickRevision: [
            'Write the exact 4 lines inside the iterative reversal while loop.',
            'What bug happens in recursive reversal if you omit head->next = nullptr?',
            'Compare space complexity of iterative vs recursive reversal on a 10^5-node list.',
          ],
          completionTask:
            'Test reverseBetween on {1,2,3,4,5} with (2,4), (1,5), and (3,3), verifying no lost or cyclic nodes.',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Linked Lists',
              refId: 'Linked Lists',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d38',
          orderIndex: 3,
          dayNumber: 38,
          title: 'Fast & Slow Pointers: Middle & Nth-From-End',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Locate the middle node and delete the nth node from the end in a single O(n) pass using two staggered pointers.',
          explanation:
            'Because singly linked lists cannot index backward or expose length in O(1), pairing two pointers avoids a redundant length-counting pass. To find the middle node, move slow by 1 step and fast by 2 steps while fast != nullptr && fast->next != nullptr; when fast hits the end, slow sits right at the middle (second middle on even lengths). To delete the nth node from the end, place fast n steps ahead of slow starting from a dummy node, then walk both together until fast->next == nullptr—leaving slow directly before the target node.',
          keyConcepts: [
            'Middle loop guard: while (fast != nullptr && fast->next != nullptr) prevents dereferencing nullptr->next',
            'Starting fast = head->next returns the FIRST middle on even-length lists (useful for Merge Sort splits)',
            'Fixed-gap trick: advance fast by n from dummy, then move both until fast->next == nullptr',
            'Both algorithms run in one O(n) pass with O(1) extra space',
          ],
          examples: [
            {
              title: 'Delete Nth Node From End in One Pass',
              body: 'Use a dummy sentinel plus a fixed n-step pointer gap to unlink safely, even at the head.',
              language: 'cpp',
              code: `ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0, head);
    ListNode* slow = &dummy;
    ListNode* fast = &dummy;

    for (int i = 0; i < n; ++i) {
        if (!fast->next) return head; // n exceeds list length
        fast = fast->next;
    }
    while (fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next;
    }
    ListNode* victim = slow->next;
    slow->next = victim->next;
    return dummy.next;
}`,
              explanation:
                'When fast stops at the tail node, slow sits exactly n nodes behind it—directly preceding the nth node from the end, even when that node is head itself.',
            },
          ],
          practiceTask:
            'Combine middle-finding and reversal to write isPalindromeList(ListNode* head) in O(n) time and O(1) extra space (restoring the second half afterward so caller data stays intact!).',
          commonMistakes: [
            'Writing fast->next != nullptr && fast != nullptr in the wrong order, crashing when fast is nullptr',
            'Stopping removeNthFromEnd when fast != nullptr instead of fast->next != nullptr, overshooting by one node',
            'Skipping the dummy node and crashing when removing the head node of a 1-node list',
          ],
          quickRevision: [
            'Why must fast != nullptr appear on the LEFT of && fast->next != nullptr?',
            'If you want to split an even-length list 1->2->3->4 into 1->2 and 3->4, where should fast start?',
            'In removeNthFromEnd, how many steps apart are slow and fast when the second loop runs?',
          ],
          completionTask:
            'Test isPalindromeList on {1,2,2,1}, {1,2,3,2,1}, {1,2}, and {}, confirming the list prints identically afterward.',
        },
        {
          id: 'lp-s01-d39',
          orderIndex: 4,
          dayNumber: 39,
          title: 'Cycle Detection & Floyd’s Tortoise and Hare',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Detect cycles and pinpoint the exact cycle entry node in O(n) time and O(1) extra space using Floyd’s algorithm.',
          explanation:
            'A hash set of visited ListNode* addresses detects cycles easily, yet uses O(n) extra memory. Floyd’s Tortoise and Hare achieves O(1) space: advance slow by 1 and fast by 2. If the list terminates at nullptr, there is no cycle. If a cycle of length C exists, once both enter the cycle fast closes the gap by exactly 1 step per iteration—so they are mathematically guaranteed to collide inside at most C iterations without ever jumping over each other! Even better: resetting one pointer to head and walking both by 1 step makes them meet right at the cycle entry node.',
          keyConcepts: [
            'Relative speed inside the cycle is 2 - 1 = 1 step/iteration, so fast can never skip over slow',
            'Cycle entry proof: if distance head->entry is L and meeting offset is k, L ≡ C - k (mod C)',
            'Check slow == fast only AFTER moving both pointers (never before the first step when both start at head)',
            'O(n) time, O(1) auxiliary space—no visited hash set required',
          ],
          examples: [
            {
              title: 'Detecting a Cycle & Returning Its Entry Node',
              body: 'Phase 1 detects collision; Phase 2 resets one pointer to head to locate the cycle start.',
              language: 'cpp',
              code: `bool hasCycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}

ListNode* findCycleStart(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            ListNode* entry = head;
            while (entry != slow) {
                entry = entry->next;
                slow = slow->next;
            }
            return entry;
        }
    }
    return nullptr;
}`,
              explanation:
                'At the meeting point, fast has traveled twice slow’s distance: 2(L + k) = L + k + mC, simplifying to L = mC - k. Walking entry from head and slow from the meeting point at equal speed lands both at the cycle start simultaneously.',
            },
          ],
          practiceTask:
            'Solve Detect Cycle in Linked List on Launchpad. Then trace findCycleStart on a 5-node list whose tail links back to node 2 (index 1) and confirm entry == slow occurs at node 2.',
          commonMistakes: [
            'Checking if (slow == fast) at the top of the loop before advancing, falsely flagging every non-empty list',
            'Forgetting to check fast->next != nullptr before calling fast->next->next',
            'Returning the meeting point from Phase 1 instead of running Phase 2 when asked for the cycle entry',
          ],
          quickRevision: [
            'Why is fast guaranteed not to step right past slow inside a cycle?',
            'After slow and fast collide, how do you locate the exact node where the cycle begins?',
            'What edge cases should you test first on cycle detection (empty, 1-node acyclic, 1-node self-loop)?',
          ],
          completionTask:
            'Pass Detect Cycle in Linked List on Launchpad and write out the 3-line algebraic proof for findCycleStart.',
          resources: [
            { type: 'problem', label: 'Detect Cycle in Linked List', refId: 'linked-list-cycle-detection' },
            {
              type: 'solutions',
              label: 'Solution Library: Linked Lists',
              refId: 'Linked Lists',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d40',
          orderIndex: 5,
          dayNumber: 40,
          title: 'Merging Sorted Lists & Sort List (Merge Sort)',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Splice two sorted linked lists in O(n + m) time with O(1) extra space and extend that merge to sort an entire linked list in O(n log n).',
          explanation:
            'Merging sorted linked lists is even cleaner than merging arrays because you only rewire next pointers—requiring zero extra buffer array! Start with a stack dummy node and a tail cursor, attach whichever front node has the smaller value, and once one list runs dry attach the entire remaining non-empty suffix in a single assignment (tail->next = a ? a : b). Combining middle-splitting (starting fast = head->next and severing mid->next = nullptr) with mergeTwoLists implements top-down Merge Sort on linked lists in O(n log n) time.',
          keyConcepts: [
            'Attach remaining suffix in O(1): tail->next = (a != nullptr) ? a : b',
            'Sever the first half explicitly (mid->next = nullptr) before recursing during linked-list Merge Sort',
            'Using a->val <= b->val preserves stability during merges',
            'Merging k sorted lists extends cleanly with a min-heap (explored in Module 9) for O(N log k) time',
          ],
          examples: [
            {
              title: 'O(1)-Space Sorted List Merge',
              body: 'Splice two sorted lists cleanly using a dummy sentinel and tail cursor.',
              language: 'cpp',
              code: `ListNode* mergeTwoLists(ListNode* a, ListNode* b) {
    ListNode dummy(0);
    ListNode* tail = &dummy;

    while (a != nullptr && b != nullptr) {
        if (a->val <= b->val) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
        }
        tail = tail->next;
    }
    tail->next = (a != nullptr) ? a : b;
    return dummy.next;
}`,
              explanation:
                'No new nodes are allocated. Existing nodes are simply threaded onto tail in ascending order, and the leftover tail of the longer list snaps on in O(1).',
            },
          ],
          practiceTask:
            'Write sortList(ListNode* head) using mergeTwoLists and a split function starting fast = head->next. Test on {4, 2, 1, 3}, {-1, 5, 3, 4, 0}, and a 2-node list {2, 1}.',
          commonMistakes: [
            'Starting slow = fast = head for splitting a 2-node list, leaving the left half with 2 nodes and causing infinite recursion',
            'Forgetting mid->next = nullptr after splitting, leaving overlapping lists',
            'Using a while loop to append the leftover list instead of a single tail->next assignment',
          ],
          quickRevision: [
            'Why does starting fast = head->next prevent infinite recursion on a 2-node list?',
            'Why can the leftover suffix of the non-empty list be attached in O(1)?',
            'What is the auxiliary space complexity of top-down recursive Merge Sort on a linked list?',
          ],
          completionTask:
            'Verify sortList cleanly handles 0, 1, 2, and odd/even-length unsorted lists without loops or lost nodes.',
        },
        {
          id: 'lp-s01-d41',
          orderIndex: 6,
          dayNumber: 41,
          title: 'Multi-Pointer Patterns: Intersection & Reorder List',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Find Y-shaped list intersections in O(1) space via path equalization and interleave folded list halves.',
          explanation:
            'Two linked lists that merge into a shared tail have lengths (a + c) and (b + c), where c is the common tail. Instead of counting both lengths first, send pointer pA down list A and switch it to headB when it reaches nullptr; symmetrically send pB down list B then headA. Both travel at most (a + b + c) steps—so they align at the exact intersection node (by pointer equality, NOT value equality!) or both reach nullptr together if disjoint. Similarly, Reorder List composes three primitives you already own: find middle, reverse second half, and zip-merge alternately.',
          keyConcepts: [
            'Intersection compares node addresses (pA == pB), never node values (pA->val == pB->val)',
            'Switching pA -> headB and pB -> headA equalizes total path length (a + c + b == b + c + a)',
            'Disjoint lists terminate cleanly because both pA and pB become nullptr after a + b steps',
            'Reorder List = split middle + reverse second half + alternating zip merge',
          ],
          examples: [
            {
              title: 'O(1)-Space Intersection of Two Linked Lists',
              body: 'Equalize traversal lengths automatically by swapping heads once each.',
              language: 'cpp',
              code: `ListNode* getIntersection(ListNode* headA, ListNode* headB) {
    ListNode* a = headA;
    ListNode* b = headB;
    while (a != b) {
        a = (a != nullptr) ? a->next : headB;
        b = (b != nullptr) ? b->next : headA;
    }
    return a; // Intersection node or nullptr if disjoint
}`,
              explanation:
                'If the lists share no node, a traverses lenA + lenB steps and lands on nullptr at the exact same moment b finishes lenB + lenA steps—so the loop exits cleanly returning nullptr.',
            },
          ],
          practiceTask:
            'Implement reorderList(head) transforming L0->L1->...->Ln into L0->Ln->L1->L(n-1)->... in O(n) time and O(1) space. Trace on {1,2,3,4} and {1,2,3,4,5}.',
          commonMistakes: [
            'Checking a->next == nullptr ? headB : a->next instead of checking a == nullptr, which loops forever on disjoint lists',
            'Comparing node values instead of pointer addresses when detecting intersections',
            'Leaving a self-cycle at the end of reorderList by forgetting to sever firstHalfEnd->next = nullptr',
          ],
          quickRevision: [
            'Why does switching on a == nullptr (rather than a->next == nullptr) prevent infinite loops on disjoint lists?',
            'What three building blocks combine to implement Reorder List?',
            'Why is checking pA->val == pB->val wrong for linked-list intersection?',
          ],
          completionTask:
            'Run getIntersection on both intersecting and disjoint lists, and verify reorderList on lengths 1, 2, 4, and 5.',
        },
        {
          id: 'lp-s01-d42',
          orderIndex: 7,
          dayNumber: 42,
          title: 'Doubly Linked Lists, LRU Cache Design & Week 6 Review',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Combine a doubly linked list with a hash map to achieve O(1) get and put in an LRU Cache, wrapping up Linked Lists.',
          explanation:
            'A doubly linked list gives every node both prev and next pointers, unlocking O(1) removal of ANY given node pointer without searching for its predecessor. Pairing a sentinel-bounded doubly linked list (keeping most-recent near head, least-recent near tail) with unordered_map<int, Node*> builds an LRU Cache where both get(key) and put(key, val) execute in O(1) average time. Sentinel head and tail nodes eliminate every null branch during insertion and eviction.',
          keyConcepts: [
            'Doubly linked list supports O(1) unlink and O(1) push-front once you hold a Node* pointer',
            'Hash map maps key -> Node* so get/put jump straight into the list in O(1) average time',
            'Sentinel head and tail guarantee node->prev and node->next are never nullptr for real entries',
            'Week 6 review: dummy sentinels, reversal, fast/slow, Floyd cycle, merge, intersection, LRU',
          ],
          examples: [
            {
              title: 'O(1) Doubly Linked List Helpers for LRU Cache',
              body: 'Unlink and promote nodes cleanly using sentinel head and tail nodes.',
              language: 'cpp',
              code: `struct DNode {
    int key, val;
    DNode *prev = nullptr, *next = nullptr;
    DNode(int k, int v) : key(k), val(v) {}
};

void unlinkNode(DNode* node) {
    node->prev->next = node->next;
    node->next->prev = node->prev;
}

void pushFront(DNode* head, DNode* node) {
    node->next = head->next;
    node->prev = head;
    head->next->prev = node;
    head->next = node;
}`,
              explanation:
                'With sentinels head <-> ... <-> tail always present, unlinking the only real node or inserting into an empty cache executes the exact same four pointer assignments with zero if-checks.',
            },
          ],
          practiceTask:
            'Wrap unlinkNode and pushFront inside a complete LRUCache class (get, put, destructor freeing heap nodes), plus erase from unordered_map BEFORE deleting the evicted tail node. Test capacity = 2 sequence: put(1,1), put(2,2), get(1), put(3,3), get(2).',
          commonMistakes: [
            'Deleting the evicted tail node before erasing tail->key from the hash map (use-after-free)',
            'Forgetting to update node’s position to most-recent on get(key) or on updating an existing key in put(key, val)',
            'Mixing up pointer update order in pushFront so head->next is overwritten before node->next reads it',
          ],
          quickRevision: [
            'Why can’t a singly linked list alone power an O(1) LRU Cache?',
            'What order must eviction follow between map.erase and delete victim?',
            'Why do sentinel head and tail nodes eliminate null checks?',
          ],
          completionTask:
            'Verify your LRUCache returns -1 for evicted key 2 in the test sequence and confirm clean teardown in its destructor.',
          resources: [
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m07',
      orderIndex: 7,
      title: 'Stacks, Queues & Monotonic Structures',
      dayRange: 'Days 43–49',
      summary:
        'Use LIFO stacks and FIFO queues for matching, expression evaluation, and BFS readiness, then master monotonic stacks and monotonic deques for linear-time span, rectangle, and sliding-window maximum problems.',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Balanced Brackets Validator on Launchpad and implement Next Greater Element and Sliding Window Maximum in amortized O(n) time.',
      lessons: [
        {
          id: 'lp-s01-d43',
          orderIndex: 1,
          dayNumber: 43,
          title: 'Stacks, Queues & STL Container Adaptors',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Choose between stack, queue, and deque in C++ STL and build a Min Stack supporting O(1) push, pop, top, and getMin.',
          explanation:
            'A stack enforces Last-In-First-Out (LIFO) ordering—ideal whenever the most recently opened context must close first (function calls, undo histories, nested brackets). A queue enforces First-In-First-Out (FIFO)—ideal for scheduling and level-by-level exploration. Both C++ STL adaptors default to std::deque underneath, giving O(1) push/pop without vector reallocation spikes. Always verify !st.empty() before calling top() or pop(), because popping an empty STL stack is undefined behavior. Storing {value, runningMin} pairs turns a standard stack into an O(1) Min Stack effortlessly.',
          keyConcepts: [
            'std::stack: push, pop, top (NOT front); std::queue: push, pop, front, back',
            'Never call top(), front(), or pop() without checking !container.empty() first',
            'Min Stack stores pair<int, int>{val, min(val, prevMin)} so getMin stays O(1) across pops',
            'std::deque offers O(1) push/pop at both ends and O(1) random access',
          ],
          examples: [
            {
              title: 'O(1) Min Stack Using Value–Minimum Pairs',
              body: 'Every stack frame remembers the minimum value at or below its depth.',
              language: 'cpp',
              code: `#include <algorithm>
#include <stack>
#include <utility>
using namespace std;

class MinStack {
    stack<pair<int, int>> st; // {value, minSoFar}
public:
    void push(int val) {
        int curMin = st.empty() ? val : min(val, st.top().second);
        st.push({val, curMin});
    }
    void pop() {
        if (!st.empty()) st.pop();
    }
    int top() const { return st.top().first; }
    int getMin() const { return st.top().second; }
};`,
              explanation:
                'When the minimum element gets popped, the frame directly underneath already holds the exact previous minimum—no rescanning needed.',
            },
          ],
          practiceTask:
            'Implement a Queue using two stacks (inStack and outStack) so enqueue, dequeue, and peek run in amortized O(1) time. Explain why each element moves from inStack to outStack at most once.',
          commonMistakes: [
            'Calling st.pop() expecting it to return the popped element (in C++, pop() returns void)',
            'Transferring inStack -> outStack even when outStack is non-empty, breaking FIFO order',
            'Forgetting !st.empty() guard before calling st.top().second during push()',
          ],
          quickRevision: [
            'Why does std::stack::pop() return void in C++?',
            'In a two-stack queue, when—and only when—should elements move from inStack to outStack?',
            'How does MinStack restore the previous minimum in O(1) after popping the current minimum?',
          ],
          completionTask:
            'Test both MinStack and your two-stack Queue on interleaved push/pop sequences including negative minimums.',
          refLessonId: 'guide-guide-stack-cheatsheet-for-coding-interviews',
          resources: [
            {
              type: 'lesson',
              label: 'Stack Cheatsheet for Coding Interviews',
              refId: 'guide-guide-stack-cheatsheet-for-coding-interviews',
            },
            {
              type: 'lesson',
              label: 'Queue Cheatsheet for Coding Interviews',
              refId: 'guide-guide-queue-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d44',
          orderIndex: 2,
          dayNumber: 44,
          title: 'Balanced Brackets & Nested Structure Validation',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Validate arbitrarily nested delimiters in O(n) time and check both premature closes and leftover unclosed openers.',
          explanation:
            'Nested bracket validation is the canonical LIFO problem: every closing delimiter must match the MOST RECENTLY opened unmatched delimiter. Push every opening bracket (\'(\', \'[\', \'{\') onto the stack. When encountering a closing bracket, fail immediately if the stack is empty (extra closer) or if the top opener does not match its pair (crossed nesting like "([)]"). Finishing the string is not enough on its own—you must return st.empty() at the end so dangling openers like "(((" are rejected properly.',
          keyConcepts: [
            'Odd-length pure-bracket strings fail immediately as a cheap pre-check',
            'Three failure modes: empty stack on close, mismatched pair type, non-empty stack at EOF',
            'Runs strictly in O(n) time and O(n) worst-case space (e.g., all opening brackets)',
            'Variant: pushing the expected closing bracket simplifies the match check to c == st.top()',
          ],
          examples: [
            {
              title: 'Balanced Brackets Validator',
              body: 'Validate (), [], and {} nesting in a single linear pass.',
              language: 'cpp',
              code: `#include <stack>
#include <string>
using namespace std;

bool isBalanced(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            st.push(c);
        } else if (c == ')' || c == ']' || c == '}') {
            if (st.empty()) return false;
            char top = st.top();
            st.pop();
            bool match = (c == ')' && top == '(') ||
                         (c == ']' && top == '[') ||
                         (c == '}' && top == '{');
            if (!match) return false;
        }
    }
    return st.empty();
}`,
              explanation:
                'Ignoring non-bracket characters makes this validator work on arithmetic expressions too, while still catching every structural mismatch immediately.',
            },
          ],
          practiceTask:
            'Solve Balanced Brackets Validator on Launchpad. Then trace "([{}])", "([)]", "]", and "(()" showing the stack contents after each character.',
          commonMistakes: [
            'Returning true at the end instead of st.empty(), wrongly accepting strings like "(("',
            'Checking st.top() before checking st.empty(), crashing on inputs starting with ")"',
            'Only counting bracket totals instead of using a stack, failing to catch crossed nesting like "([)]"',
          ],
          quickRevision: [
            'Why can simple open/close integer counters NOT validate multiple bracket types?',
            'Name all three failure conditions in balanced-bracket checking.',
            'What is the worst-case auxiliary space of isBalanced on a string of length n?',
          ],
          completionTask:
            'Pass Balanced Brackets Validator on Launchpad and finish tracing all four test strings.',
          resources: [
            { type: 'problem', label: 'Balanced Brackets Validator', refId: 'balanced-brackets-validator' },
            {
              type: 'solutions',
              label: 'Solution Library: Stacks',
              refId: 'Stacks',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d45',
          orderIndex: 3,
          dayNumber: 45,
          title: 'Postfix (RPN) Evaluation & Expression Parsing',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Evaluate Reverse Polish Notation safely with correct operand pop order and parse infix + - * / expressions using a stack.',
          explanation:
            'Postfix (Reverse Polish Notation) eliminates parentheses and precedence rules completely because operators appear right after their two operands. Push numbers onto a stack; on seeing an operator, pop the RIGHT operand first (b) and the LEFT operand second (a), then push (a op b). Reversing a and b silently breaks subtraction and division! For infix expressions without parentheses containing +, -, *, /, track the pending operator and resolve higher-precedence * and / immediately against st.top(), deferring + and - as signed terms to sum at the end.',
          keyConcepts: [
            'Pop order matters for non-commutative ops: b = pop(), a = pop(), compute a - b or a / b',
            'Use long long during intermediate calculations to avoid overflow on chained multiplications',
            'Infix calculator trick: push +num, -num, or replace top with top * num / (top / num)',
            'Runs in O(n) time and O(n) stack space',
          ],
          examples: [
            {
              title: 'Evaluating Reverse Polish Notation (RPN)',
              body: 'Handle negative numbers and correct pop ordering for all four arithmetic operators.',
              language: 'cpp',
              code: `#include <stack>
#include <string>
#include <vector>
using namespace std;

long long evalRPN(const vector<string>& tokens) {
    stack<long long> st;
    for (const string& tok : tokens) {
        if (tok == "+" || tok == "-" || tok == "*" || tok == "/") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            if (tok == "+") st.push(a + b);
            else if (tok == "-") st.push(a - b);
            else if (tok == "*") st.push(a * b);
            else st.push(a / b); // truncates toward zero in C++
        } else {
            st.push(stoll(tok));
        }
    }
    return st.top();
}`,
              explanation:
                'Testing tok == "-" rather than tok[0] == \'-\' prevents misclassifying negative numbers like "-11" as the subtraction operator!',
            },
          ],
          practiceTask:
            'Implement basicCalculator(const string& expr) supporting non-negative integers, spaces, +, -, *, and / without parentheses (e.g., "3+2*2" -> 7, " 3+5 / 2 " -> 5).',
          commonMistakes: [
            'Evaluating b - a instead of a - b when popping subtraction/division operands',
            'Checking tok[0] == \'-\' and accidentally treating negative literal "-5" as subtraction',
            'Forgetting to flush the last accumulated number when reaching the end of the string in infix parsing',
          ],
          quickRevision: [
            'In evalRPN, which operand pops first—the left operand or the right operand?',
            'Why does tok == "-" avoid a subtle bug with negative numbers?',
            'In Basic Calculator II, how do you enforce * and / precedence over + and - without a second pass?',
          ],
          completionTask:
            'Test evalRPN on {"10","6","9","3","+","-11","*","/","*","17","+","5","+"} (-> 22) and verify basicCalculator on multi-digit inputs with spaces.',
        },
        {
          id: 'lp-s01-d46',
          orderIndex: 4,
          dayNumber: 46,
          title: 'Monotonic Stack: Next Greater Element & Daily Temperatures',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Find the nearest greater or smaller element to the left/right for every array position in amortized O(n) time.',
          explanation:
            'A monotonic stack keeps indices whose values are strictly decreasing (or increasing) from bottom to top—representing elements still waiting for an answer. When a new element nums[i] arrives that is strictly larger than nums[st.top()], it immediately resolves st.top(): pop that index, record nums[i] (or distance i - idx) as its Next Greater Element, and repeat until the stack is empty or its top is >= nums[i]. Even though a while loop sits inside a for loop, EVERY index is pushed once and popped at most once, proving total runtime is strictly O(n)!',
          keyConcepts: [
            'Store INDICES (not values) in monotonic stacks so you can compute both value and distance (i - idx)',
            'Decreasing stack solves Next Greater Element; increasing stack solves Next Smaller Element',
            'Amortized O(n) proof: at most n pushes + n pops across the entire outer loop',
            'For circular arrays, iterate i from 0 to 2*n - 1 using i % n, pushing only when i < n',
          ],
          examples: [
            {
              title: 'Days Until Warmer Temperature (Next Greater Distance)',
              body: 'Maintain a decreasing stack of unresolved day indices.',
              language: 'cpp',
              code: `#include <stack>
#include <vector>
using namespace std;

vector<int> dailyTemperatures(const vector<int>& temps) {
    int n = static_cast<int>(temps.size());
    vector<int> ans(n, 0);
    stack<int> st; // indices of strictly non-increasing temps

    for (int i = 0; i < n; ++i) {
        while (!st.empty() && temps[i] > temps[st.top()]) {
            int prev = st.top();
            st.pop();
            ans[prev] = i - prev;
        }
        st.push(i);
    }
    return ans;
}`,
              explanation:
                'Any index left in st when the loop finishes has no warmer future day, so its pre-filled 0 in ans is already exact.',
            },
          ],
          practiceTask:
            'Write nextGreaterCircular(const vector<int>& nums) handling wrap-around arrays by scanning 2*n steps with idx = i % n. Test on {1, 2, 1} (-> {2, -1, 2}).',
          commonMistakes: [
            'Storing raw values instead of indices, making distance computation impossible',
            'Using >= instead of > when "strictly warmer" is required, wrongly resolving ties',
            'Misreading the inner while loop as O(n^2) instead of counting total pushes/pops',
          ],
          quickRevision: [
            'Why is dailyTemperatures O(n) despite having a while loop nested inside a for loop?',
            'Should you store values or indices inside a monotonic stack? Why?',
            'What monotonic order (increasing vs decreasing) finds the Next Smaller Element?',
          ],
          completionTask:
            'Trace dailyTemperatures({73,74,75,71,69,72,76,73}) and verify nextGreaterCircular({1,2,1}).',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Stacks',
              refId: 'Stacks',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d47',
          orderIndex: 5,
          dayNumber: 47,
          title: 'Largest Rectangle in Histogram',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Compute maximal bounded rectangle areas in O(n) time by extracting both left and right smaller boundaries upon popping.',
          explanation:
            'Any maximal rectangle takes its height from its shortest bar h[mid]. That bar can stretch left until the previous strictly smaller bar and right until the next strictly smaller bar. An increasing monotonic stack finds BOTH boundaries at once! The moment a shorter bar h[i] arrives, pop mid: its right boundary is i, and its left boundary is the new st.top() (or -1 if the stack became empty). Thus its maximum width equals i - left - 1! Appending a virtual 0-height sentinel at i == n forces every remaining bar to pop and be scored cleanly.',
          keyConcepts: [
            'Increasing stack invariant: bar heights increase from bottom to top',
            'When bar mid pops at index i: height = h[mid], width = st.empty() ? i : (i - st.top() - 1)',
            'Virtual trailing height 0 at i == n flushes every surviving bar cleanly with zero duplicate code',
            'Powers Maximal Rectangle in a binary 2D matrix by accumulating column heights row by row',
          ],
          examples: [
            {
              title: 'O(n) Largest Rectangle in Histogram',
              body: 'Use a virtual 0 sentinel at index n to flush remaining stack entries automatically.',
              language: 'cpp',
              code: `#include <algorithm>
#include <stack>
#include <vector>
using namespace std;

long long largestHistogramArea(const vector<int>& h) {
    int n = static_cast<int>(h.size());
    stack<int> st;
    long long best = 0;

    for (int i = 0; i <= n; ++i) {
        int cur = (i == n) ? 0 : h[i];
        while (!st.empty() && h[st.top()] > cur) {
            int mid = st.top();
            st.pop();
            long long width = st.empty() ? i : (i - st.top() - 1);
            best = max(best, width * h[mid]);
        }
        st.push(i);
    }
    return best;
}`,
              explanation:
                'Suppose h = {2, 1, 5, 6, 2, 3}. When i = 4 (height 2) pops 6 (mid = 3), st.top() is 2 (height 5), so width = 4 - 2 - 1 = 1 (area 6). Then it pops 5 (mid = 2), st.top() is 1 (height 1), so width = 4 - 1 - 1 = 2 (area 10).',
            },
          ],
          practiceTask:
            'Trace largestHistogramArea({2, 1, 5, 6, 2, 3}) fully through i = 6 (sentinel 0) and confirm the winning area is 10. Also explain how you would reuse it on a 2D binary matrix of \'0\' and \'1\'.',
          commonMistakes: [
            'Computing width as i - mid instead of i - st.top() - 1, forgetting that mid could also extend LEFT to st.top() + 1',
            'Stopping the loop at i < n instead of i <= n, leaving ascending bars stuck on the stack unscored',
            'Using 32-bit int for width * h[mid] on large heights',
          ],
          quickRevision: [
            'Why is width equal to i - st.top() - 1 rather than i - mid when popping bar mid?',
            'What purpose does the virtual height 0 at i == n serve?',
            'When the stack becomes empty after popping mid, what is mid’s width?',
          ],
          completionTask:
            'Complete the hand trace on {2, 1, 5, 6, 2, 3} and test strictly ascending {1, 2, 3, 4} (-> 6) and all-zero {0, 0}.',
        },
        {
          id: 'lp-s01-d48',
          orderIndex: 6,
          dayNumber: 48,
          title: 'Monotonic Deque & Sliding Window Maximum',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Maintain the maximum inside every k-sized window in O(n) total time using a decreasing deque of candidate indices.',
          explanation:
            'A heap can report sliding-window maxima in O(n log k), yet a monotonic deque hits true O(n) by throwing away useless candidates immediately. Store indices in strictly decreasing order of value: (1) evict dq.front() if it fell out of the window (dq.front() <= i - k); (2) pop from dq.back() while nums[dq.back()] <= nums[i], because the older, smaller element can NEVER become the maximum of the current or any future window once the newer, larger nums[i] arrives! Push i back, and starting at i >= k - 1 read nums[dq.front()] in O(1).',
          keyConcepts: [
            'Deque stores indices with values strictly decreasing from front (current max) to back',
            'Evict expired front index when dq.front() <= i - k',
            'Discard dominated back indices whenever nums[dq.back()] <= nums[i]',
            'Every index enters and leaves the deque at most once: O(n) time, O(k) space',
          ],
          examples: [
            {
              title: 'O(n) Sliding Window Maximum',
              body: 'Compute max of every contiguous slice of width k using std::deque.',
              language: 'cpp',
              code: `#include <deque>
#include <vector>
using namespace std;

vector<int> slidingWindowMax(const vector<int>& nums, int k) {
    int n = static_cast<int>(nums.size());
    if (k <= 0 || k > n) return {};
    deque<int> dq;
    vector<int> out;
    out.reserve(n - k + 1);

    for (int i = 0; i < n; ++i) {
        if (!dq.empty() && dq.front() <= i - k) {
            dq.pop_front();
        }
        while (!dq.empty() && nums[dq.back()] <= nums[i]) {
            dq.pop_back();
        }
        dq.push_back(i);
        if (i >= k - 1) {
            out.push_back(nums[dq.front()]);
        }
    }
    return out;
}`,
              explanation:
                'Using <= when popping dominated elements keeps the newest index among equal maxima so it remains valid inside future windows for as long as possible.',
            },
          ],
          practiceTask:
            'Trace slidingWindowMax({1, 3, -1, -3, 5, 3, 6, 7}, 3) step by step showing deque contents and output, then adapt it into slidingWindowMin by flipping one comparison.',
          commonMistakes: [
            'Evicting from the back instead of checking dq.front() <= i - k for expired indices',
            'Recording output for i >= k instead of i >= k - 1, dropping the very first window',
            'Storing values instead of indices, making window-expiry checks impossible',
          ],
          quickRevision: [
            'Why can an older element <= nums[i] be permanently deleted from the back of the deque?',
            'Which end of the deque holds the oldest index, and which end receives new indices?',
            'What condition checks whether dq.front() has slid out of the window ending at i?',
          ],
          completionTask:
            'Verify slidingWindowMax outputs {3, 3, 5, 5, 6, 7} and test k = 1 and k = n edge cases.',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Queues',
              refId: 'Queues',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d49',
          orderIndex: 7,
          dayNumber: 49,
          title: 'Circular Queues & Week 7 Revision',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Implement a fixed-capacity ring buffer queue without wasting slots and consolidate all stack/queue/monotonic patterns.',
          explanation:
            'A naive array-backed queue either wastes vacated front slots or shifts everything in O(n) on dequeue. A circular buffer (ring buffer) wraps front and rear indices cleanly using modulo arithmetic: rear = (rear + 1) % cap and front = (front + 1) % cap. Tracking an explicit count variable removes the classic ambiguity between "empty" and "full" when front == rear, allowing every single slot of the backing vector to be utilized. Ring buffers underlie bounded task queues, network buffers, and audio pipelines across systems engineering.',
          keyConcepts: [
            'Wrap indices via (idx + 1) % capacity for strict O(1) enqueue and dequeue',
            'Track explicit size counter so empty (size == 0) and full (size == cap) stay unambiguous',
            'Backing storage is a single contiguous vector<int>(cap)—zero dynamic allocation after construction',
            'Week 7 recap: LIFO matching, RPN pop order, MinStack, monotonic stack, histogram, monotonic deque',
          ],
          examples: [
            {
              title: 'Fixed-Capacity Circular Queue',
              body: 'Store elements in a ring buffer using head index and explicit count.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

class CircularQueue {
    vector<int> buf;
    int head = 0, sz = 0, cap;
public:
    explicit CircularQueue(int k) : buf(k), cap(k) {}

    bool enQueue(int val) {
        if (sz == cap) return false;
        int tail = (head + sz) % cap;
        buf[tail] = val;
        ++sz;
        return true;
    }

    bool deQueue() {
        if (sz == 0) return false;
        head = (head + 1) % cap;
        --sz;
        return true;
    }

    int front() const { return sz == 0 ? -1 : buf[head]; }
    int rear() const { return sz == 0 ? -1 : buf[(head + sz - 1) % cap]; }
};`,
              explanation:
                'Computing tail = (head + sz) % cap eliminates a separate tail pointer that could drift out of sync with head and sz.',
            },
          ],
          practiceTask:
            'Test CircularQueue capacity 3 with interleaved enQueue/deQueue wrapping around index 2 back to index 0. Then re-solve Balanced Brackets and Daily Temperatures from a blank file within 25 minutes.',
          commonMistakes: [
            'Computing rear index as (head + sz - 1) without % cap, reading past the vector end after wrap-around',
            'Forgetting to reject enQueue when sz == cap and silently overwriting the oldest unread element',
            'Assuming head == tail alone distinguishes empty from full without keeping sz',
          ],
          quickRevision: [
            'In CircularQueue, what is the index of the rear element in terms of head, sz, and cap?',
            'How does keeping sz avoid wasting one sentinel slot?',
            'Summarize in one line each when to use a standard stack, a monotonic stack, and a monotonic deque.',
          ],
          completionTask:
            'Pass your wrap-around ring-buffer test and complete the 25-minute Module 7 recall drill.',
        },
      ],
    },
    {
      id: 'lp-s01-m08',
      orderIndex: 8,
      title: 'Binary Trees & Traversal',
      dayRange: 'Days 50–56',
      summary:
        'Master recursive DFS orders (preorder, inorder, postorder), queue-driven level-order BFS, height/diameter bottom-up aggregations, Lowest Common Ancestor, path sums, and tree serialization.',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Binary Tree Level Order Traversal on Launchpad and implement height, diameter, and LCA with O(n) single-pass postorder recursion.',
      lessons: [
        {
          id: 'lp-s01-d50',
          orderIndex: 1,
          dayNumber: 50,
          title: 'Binary Tree Structure & Recursive DFS Traversals',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Distinguish preorder, inorder, and postorder traversals and recognize what real task each order naturally models.',
          explanation:
            'A binary tree is naturally recursive: every node is either nullptr (empty tree) or a value pointing to a left subtree and a right subtree. All three DFS traversals visit every node once in O(n) time and O(h) stack space—where h is log n for balanced trees and n for a skewed chain—differing only in when you process root: Preorder (root, left, right) serializes or copies structure; Inorder (left, root, right) yields sorted keys on BSTs; Postorder (left, right, root) computes child results before combining at the parent (heights, sizes, subtree deletions).',
          keyConcepts: [
            'Preorder: Root -> Left -> Right; Inorder: Left -> Root -> Right; Postorder: Left -> Right -> Root',
            'Auxiliary space is O(h): O(log n) balanced, O(n) skewed worst case',
            'Always handle node == nullptr as the base case first',
            'Number of edges in any n-node tree is exactly n - 1 (no cycles, connected)',
          ],
          examples: [
            {
              title: 'Recursive Preorder, Inorder & Postorder',
              body: 'Observe how moving one push_back line shifts the traversal semantics completely.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left = nullptr, *right = nullptr;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

void inorder(TreeNode* root, vector<int>& out) {
    if (!root) return;
    inorder(root->left, out);
    out.push_back(root->val);
    inorder(root->right, out);
}

void postorder(TreeNode* root, vector<int>& out) {
    if (!root) return;
    postorder(root->left, out);
    postorder(root->right, out);
    out.push_back(root->val);
}`,
              explanation:
                'Both functions execute the exact same Euler tour over the tree pointers—only the timing of out.push_back(root->val) differs.',
            },
          ],
          practiceTask:
            'Construct a 6-node sample binary tree by hand and write down its exact preorder, inorder, and postorder outputs. Then implement preorder(root, out) and verify with code.',
          commonMistakes: [
            'Claiming recursive tree DFS always uses O(log n) space instead of O(h) (skewed trees take O(n))',
            'Forgetting the null guard on root and dereferencing root->left on leaves’ children',
            'Deleting a parent node before freeing its children (use postorder for cleanup!)',
          ],
          quickRevision: [
            'Which DFS order must be used to delete/free every node in a tree safely?',
            'What is the worst-case auxiliary space of recursive DFS on an n-node binary tree?',
            'Which traversal produces sorted output on a valid Binary Search Tree?',
          ],
          completionTask:
            'Verify all three traversal orders on your 6-node tree and note which order corresponds to top-down vs bottom-up tasks.',
          refLessonId: 'guide-guide-tree-cheatsheet-for-coding-interviews',
          resources: [
            {
              type: 'lesson',
              label: 'Tree Cheatsheet for Coding Interviews',
              refId: 'guide-guide-tree-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d51',
          orderIndex: 2,
          dayNumber: 51,
          title: 'Iterative DFS Using an Explicit Stack',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Eliminate recursion stack-overflow risk on deep skewed trees by simulating preorder and inorder traversals with std::stack.',
          explanation:
            'A tree skewed into a 100,000-node linked list can overflow the OS thread call stack under recursive DFS. Converting DFS to an explicit heap-allocated std::stack<TreeNode*> solves that reliably. For iterative preorder, push root, pop/visit cur, then push cur->right BEFORE cur->left so the left child sits on top and runs first! For iterative inorder, walk as far left as possible pushing nodes along the spine, then pop one node, record its value, and pivot into cur->right.',
          keyConcepts: [
            'Iterative preorder pushes RIGHT child before LEFT child because stack is LIFO',
            'Iterative inorder uses the left-spine drill loop: while (cur) { st.push(cur); cur = cur->left; }',
            'Both achieve O(n) time and O(h) heap-stack space without risking call-stack overflow',
            'Two-stack postorder reverses a modified Root-Right-Left preorder',
          ],
          examples: [
            {
              title: 'Iterative Inorder Traversal',
              body: 'Walk down the left spine with an explicit stack to visit nodes left-root-right.',
              language: 'cpp',
              code: `#include <stack>
#include <vector>
using namespace std;

vector<int> inorderIterative(TreeNode* root) {
    vector<int> out;
    stack<TreeNode*> st;
    TreeNode* cur = root;

    while (cur != nullptr || !st.empty()) {
        while (cur != nullptr) {
            st.push(cur);
            cur = cur->left;
        }
        cur = st.top();
        st.pop();
        out.push_back(cur->val);
        cur = cur->right;
    }
    return out;
}`,
              explanation:
                'Every node is pushed once when sliding down its ancestor’s left chain, popped once to emit its value, and then its right subtree becomes the next spine to explore.',
            },
          ],
          practiceTask:
            'Write preorderIterative(TreeNode* root) pushing right before left, and verify both iterative functions match recursive output on an empty tree, a right-skewed chain, and a full 7-node tree.',
          commonMistakes: [
            'Pushing left before right in iterative preorder, producing Root-Right-Left instead of Root-Left-Right',
            'Using while (!st.empty()) alone in inorderIterative without || cur != nullptr, stopping early when moving into root->right',
            'Pushing nullptr onto the stack and dereferencing it after pop()',
          ],
          quickRevision: [
            'In iterative preorder, why must right be pushed before left?',
            'Why does inorderIterative loop while (cur != nullptr || !st.empty())?',
            'When does iterative DFS prevent a crash that recursive DFS suffers?',
          ],
          completionTask:
            'Verify preorderIterative and inorderIterative match recursive output across all three test shapes.',
        },
        {
          id: 'lp-s01-d52',
          orderIndex: 3,
          dayNumber: 52,
          title: 'BFS Level-Order Traversal of Binary Trees',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Group binary tree nodes level by level using a FIFO queue and a frozen per-level size snapshot.',
          explanation:
            'Depth-first traversal dives straight to leaves; Breadth-First Search (level-order) sweeps horizontally layer by layer using a FIFO queue. The secret to separating levels cleanly is snapshotting int levelSize = q.size() right at the top of each outer while iteration! Pushing children inside the inner for loop grows q.size(), yet freezing levelSize guarantees you pull strictly the current depth’s nodes into levelVec. That single template unlocks zigzag traversal, right-side view, minimum depth, and maximum level sum with one-line tweaks.',
          keyConcepts: [
            'Always guard if (!root) return {}; before pushing root onto the queue',
            'Snapshot int sz = q.size() BEFORE the inner loop so newly pushed children stay in the next level',
            'Time complexity O(n); auxiliary space O(w) where w is max tree width (up to n/2 on bottom level)',
            'Right-side view simply records the node where i == sz - 1 inside each level loop',
          ],
          examples: [
            {
              title: 'Binary Tree Level Order Traversal',
              body: 'Return a vector of levels using a frozen queue-size snapshot.',
              language: 'cpp',
              code: `#include <queue>
#include <vector>
using namespace std;

vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> levels;
    if (!root) return levels;

    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = static_cast<int>(q.size());
        vector<int> row;
        row.reserve(sz);
        for (int i = 0; i < sz; ++i) {
            TreeNode* node = q.front();
            q.pop();
            row.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        levels.push_back(move(row));
    }
    return levels;
}`,
              explanation:
                'Freezing sz captures the exact population of the current depth. Every child pushed inside the loop sits behind those sz nodes and waits cleanly for the next outer iteration.',
            },
          ],
          practiceTask:
            'Solve Binary Tree Level Order Traversal on Launchpad. Then derive zigzagLevelOrder (reverse every odd-indexed row) and rightSideView (keep only i == sz - 1).',
          commonMistakes: [
            'Calling for (int i = 0; i < q.size(); ++i) directly without snapshotting sz, mixing levels together',
            'Forgetting if (!root) return {}; and pushing nullptr into q',
            'Confusing DFS stack space O(h) with BFS queue space O(w) (a balanced tree uses O(n) queue space at the bottom row!)',
          ],
          quickRevision: [
            'Why does BFS on a complete binary tree take O(n) space rather than O(log n)?',
            'What breaks if you write i < q.size() instead of freezing sz = q.size()?',
            'Which single check extracts the Right Side View from the level-order loop?',
          ],
          completionTask:
            'Pass Binary Tree Level Order Traversal on Launchpad and implement rightSideView cleanly.',
          resources: [
            { type: 'problem', label: 'Binary Tree Level Order Traversal', refId: 'binary-tree-level-order' },
            {
              type: 'solutions',
              label: 'Solution Library: Trees & BST',
              refId: 'Trees & BST',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d53',
          orderIndex: 4,
          dayNumber: 53,
          title: 'Height, Balance Check & Tree Diameter (Bottom-Up DP)',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Avoid O(n^2) top-down recomputation by aggregating subtree heights and global answers together in one O(n) postorder pass.',
          explanation:
            'Calling a separate height() helper inside every node for balanced-tree checking or diameter calculation visits lower nodes repeatedly and degrades to O(n^2) on skewed trees. Instead, use a single bottom-up postorder DFS that returns the subtree height while updating the answer (or returning sentinel -1 when imbalanced!). The longest path through any node equals leftHeight + rightHeight edges; updating a global/reference best = max(best, lh + rh) as recursion unwinds computes exact diameter in one clean O(n) pass.',
          keyConcepts: [
            'Height of nullptr is 0 (node-count convention); height of leaf is 1; return 1 + max(lh, rh)',
            'Diameter in edges through node = leftHeight + rightHeight (under node-count height convention)',
            'Balanced check returns -1 immediately upward as soon as |lh - rh| > 1, giving O(n) time',
            'Pattern lesson: return one value to parent, update global optimum on the side',
          ],
          examples: [
            {
              title: 'Single-Pass O(n) Diameter & Balance Check',
              body: 'Compute both tree diameter (in edges) and height-balance status without repeated height scans.',
              language: 'cpp',
              code: `#include <algorithm>
#include <cstdlib>
using namespace std;

int heightForDiameter(TreeNode* node, int& bestEdges) {
    if (!node) return 0;
    int lh = heightForDiameter(node->left, bestEdges);
    int rh = heightForDiameter(node->right, bestEdges);
    bestEdges = max(bestEdges, lh + rh);
    return 1 + max(lh, rh);
}

int heightOrUnbalanced(TreeNode* node) {
    if (!node) return 0;
    int lh = heightOrUnbalanced(node->left);
    if (lh == -1) return -1;
    int rh = heightOrUnbalanced(node->right);
    if (rh == -1) return -1;
    if (abs(lh - rh) > 1) return -1;
    return 1 + max(lh, rh);
}`,
              explanation:
                'With leaf height = 1 and null height = 0, a 2-node tree (root + left) gives lh = 1, rh = 0, so bestEdges = 1 edge—exact without extra offsets.',
            },
          ],
          practiceTask:
            'Trace heightForDiameter on a tree whose longest path does NOT pass through the root (lies wholly inside root->left). Confirm bestEdges captures it cleanly in one pass.',
          commonMistakes: [
            'Calling height(root->left) and height(root->right) repeatedly at every node, incurring hidden O(n^2) time',
            'Mixing edge-count height and node-count height conventions and being off by 1 or 2 on diameter',
            'Forgetting to check if (lh == -1) before computing rh in heightOrUnbalanced',
          ],
          quickRevision: [
            'Why does the naive top-down isBalanced implementation run in O(n^2) on a skewed tree?',
            'If null has height 0 and leaf has height 1, what is the diameter (in edges) passing through a node with lh and rh?',
            'How does returning sentinel -1 eliminate needing a separate bool& flag?',
          ],
          completionTask:
            'Implement and test both diameterOfBinaryTree and isBalancedTree on an empty tree, single node, and lopsided tree.',
        },
        {
          id: 'lp-s01-d54',
          orderIndex: 5,
          dayNumber: 54,
          title: 'Lowest Common Ancestor (LCA) & Tree Equality',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Find the Lowest Common Ancestor of two nodes in a general binary tree in O(n) postorder time and reason cleanly about structural symmetry.',
          explanation:
            'In a general binary tree (no BST ordering assumed), postorder recursion finds LCA(root, p, q) with astonishing elegance. If root is nullptr, p, or q, return root immediately. Otherwise search both left and right subtrees. If BOTH left and right return non-null pointers, p and q live in opposite subtrees, making root their exact split point (LCA)! If only one side returns non-null, propagate that found node upward—which also naturally handles the case where p is an ancestor of q itself.',
          keyConcepts: [
            'LCA base case: if (!root || root == p || root == q) return root;',
            'If left && right are both non-null, root is the Lowest Common Ancestor',
            'Otherwise return left ? left : right (propagating whichever target or LCA was found)',
            'Prerequisite note: this concise version assumes BOTH p and q actually exist in the tree',
          ],
          examples: [
            {
              title: 'Postorder LCA in a General Binary Tree',
              body: 'Locate the deepest shared ancestor of nodes p and q in one O(n) pass.',
              language: 'cpp',
              code: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}

bool isSymmetricPair(TreeNode* a, TreeNode* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return isSymmetricPair(a->left, b->right) && isSymmetricPair(a->right, b->left);
}`,
              explanation:
                'Notice how isSymmetricPair compares outer children (a->left vs b->right) and inner children (a->right vs b->left), mirroring cleanly in O(n).',
            },
          ],
          practiceTask:
            'Write a safer LCA variant that also returns nullptr when only one of p or q exists in the tree (hint: track foundP and foundQ booleans across a full traversal without short-circuiting early).',
          commonMistakes: [
            'Returning p blindly when q might not exist in the tree (if existence is not guaranteed by the prompt)',
            'Comparing node values instead of node pointers when duplicate values can exist in the tree',
            'Calling isSymmetricPair(a->left, b->left) instead of mirroring against b->right',
          ],
          quickRevision: [
            'In lowestCommonAncestor, what does it mean when both recursive calls return non-null?',
            'What hidden assumption allows returning root immediately when root == p?',
            'How do you adapt LCA when p or q might be absent from the tree?',
          ],
          completionTask:
            'Test lowestCommonAncestor both when p is an ancestor of q and when they lie in sibling subtrees, plus your missing-node variant.',
        },
        {
          id: 'lp-s01-d55',
          orderIndex: 6,
          dayNumber: 55,
          title: 'Root-to-Leaf Path Sums & Maximum Path Sum',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Distinguish true leaf checks from null checks in path problems, and compute any-node-to-any-node maximum path sum using clamped gain.',
          explanation:
            'Tree path problems divide into two families: root-to-leaf paths (must terminate at a node with BOTH left and right equal to nullptr) and arbitrary paths (can bend through any node once). For Binary Tree Maximum Path Sum, define dfs(node) as the maximum downward single-branch gain starting at node (clamped at 0 so negative subtrees are ignored). At every node, a bending path through it totals node->val + leftGain + rightGain—update the global best with that! Then return node->val + max(leftGain, rightGain) upward because a parent path may only descend into ONE branch.',
          keyConcepts: [
            'A leaf check is !node->left && !node->right — NOT node == nullptr (which misfires on one-child nodes)',
            'Clamp negative child contributions: leftGain = max(0, dfs(node->left))',
            'Global best considers bending path (node->val + leftGain + rightGain); return value picks ONE arm only',
            'Initialize global best to INT_MIN so an all-negative tree still returns its least negative single node',
          ],
          examples: [
            {
              title: 'Binary Tree Maximum Path Sum',
              body: 'Score bending paths globally while propagating only the best single downward arm.',
              language: 'cpp',
              code: `#include <algorithm>
#include <climits>
using namespace std;

int maxGain(TreeNode* node, long long& best) {
    if (!node) return 0;
    long long leftGain = max(0, maxGain(node->left, best));
    long long rightGain = max(0, maxGain(node->right, best));

    best = max(best, node->val + leftGain + rightGain);
    return static_cast<int>(node->val + max(leftGain, rightGain));
}

int maxPathSum(TreeNode* root) {
    long long best = LLONG_MIN;
    maxGain(root, best);
    return static_cast<int>(best);
}`,
              explanation:
                'On a single node {-3}, leftGain = rightGain = 0, so best updates to -3 instead of wrongly returning 0.',
            },
          ],
          practiceTask:
            'Implement hasRootToLeafSum(root, targetSum) checking !node->left && !node->right && node->val == rem. Test on root = 1 with only a left child 2 and targetSum = 1 (must return false!).',
          commonMistakes: [
            'Checking root == nullptr && rem == 0 in hasRootToLeafSum, falsely accepting non-leaf nodes with one missing child',
            'Returning leftGain + rightGain + node->val to the parent, creating an illegal forked path',
            'Initializing best = 0 instead of LLONG_MIN/INT_MIN on all-negative trees',
          ],
          quickRevision: [
            'Why must maxGain clamp child gains with max(0, ...)?',
            'Why can a node update best using BOTH branches, yet return only ONE branch to its parent?',
            'Why does checking root == nullptr && target == 0 fail on a node that has one child?',
          ],
          completionTask:
            'Test hasRootToLeafSum and maxPathSum on all-negative trees and single-child edge cases.',
        },
        {
          id: 'lp-s01-d56',
          orderIndex: 7,
          dayNumber: 56,
          title: 'Tree Construction, Serialization & Week 8 Review',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Reconstruct a unique binary tree from preorder + inorder slices and serialize/deserialize trees using explicit null markers.',
          explanation:
            'A single preorder or inorder list alone cannot uniquely describe a binary tree—unless you include explicit null markers (like "#") for every missing child! With null markers in preorder, both serialization and deserialization take strict O(n) time. Without null markers, pairing preorder (which names the next root first) with inorder (which partitions left vs right subtrees around that root) rebuilds the exact tree in O(n) time when you pre-index inorder positions inside an unordered_map (for distinct node values).',
          keyConcepts: [
            'Preorder with null markers ("#") uniquely encodes ANY binary tree in O(n) space and time',
            'Preorder + Inorder reconstructs unique-value trees: pre[idx++] is root; inorder map splits left/right',
            'Always recurse LEFT before RIGHT when consuming preorder index sequentially',
            'Week 8 checkpoint: DFS orders, explicit stack, level-order snapshot, bottom-up height/diameter, LCA, max path, serialize',
          ],
          examples: [
            {
              title: 'Rebuilding a Binary Tree From Preorder & Inorder',
              body: 'Pre-hash inorder indices so every split takes O(1) average time.',
              language: 'cpp',
              code: `#include <unordered_map>
#include <vector>
using namespace std;

TreeNode* buildHelper(const vector<int>& pre, int& preIdx, int inL, int inR,
                      const unordered_map<int, int>& inPos) {
    if (inL > inR) return nullptr;
    int rootVal = pre[preIdx++];
    int mid = inPos.at(rootVal);
    TreeNode* node = new TreeNode(rootVal);
    node->left = buildHelper(pre, preIdx, inL, mid - 1, inPos);
    node->right = buildHelper(pre, preIdx, mid + 1, inR, inPos);
    return node;
}`,
              explanation:
                'Passing preIdx by reference advances monotonically through root -> entire left subtree -> entire right subtree, matching preorder layout identically.',
            },
          ],
          practiceTask:
            'Write serialize(root) and deserialize(data) using preorder traversal with "," separators and "#" for nulls, then round-trip test an asymmetric 5-node tree to confirm identical level-order output.',
          commonMistakes: [
            'Passing preIdx by value instead of by reference, causing right subtrees to reread left-subtree roots',
            'Building node->right before node->left while reading preorder sequentially',
            'Omitting explicit null markers when serializing, making reconstruction ambiguous',
          ],
          quickRevision: [
            'Why must buildHelper construct node->left before node->right?',
            'Why do preorder + inorder require distinct values unless null markers are stored?',
            'Name one tree problem solved cleanly with BFS and two solved cleanly with postorder DFS.',
          ],
          completionTask:
            'Verify your serialize/deserialize round-trip on empty, single-node, and skewed trees.',
          resources: [
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m09',
      orderIndex: 9,
      title: 'Binary Search Trees & Heaps',
      dayRange: 'Days 57–63',
      summary:
        'Exploit the strict BST ordering invariant for O(h) search, insertion, validation, and LCA; then master binary heaps and std::priority_queue for Top-K selection, k-way merging, and running medians.',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Kth Largest Element on Launchpad, validate BSTs using range bounds (not just parent checks), and explain the two-heap running-median invariant.',
      lessons: [
        {
          id: 'lp-s01-d57',
          orderIndex: 1,
          dayNumber: 57,
          title: 'BST Property, Search, Insert & Deletion',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Use the BST invariant to guide search, insert, and three-case node deletion cleanly in O(h) time.',
          explanation:
            'A Binary Search Tree strengthens a binary tree with a global ordering rule: every node in node->left is strictly smaller than node->val, and every node in node->right is strictly larger (under the standard distinct-key definition). Search and insertion follow a single root-to-leaf path in O(h) time—O(log n) when balanced, degrading to O(n) on sorted insertions. Deletion splits into three clean cases: (1) leaf returns nullptr; (2) one child returns that surviving child; (3) two children copies the inorder successor (minimum of the right subtree) into node->val, then recursively deletes that successor from node->right.',
          keyConcepts: [
            'Search and insert discard half the tree at every step in O(h) time',
            'Inorder traversal of any valid BST visits keys in strictly ascending sorted order',
            'Two-child deletion replaces key with min(root->right) (inorder successor) and deletes that successor',
            'Worst-case height on unbalanced BST inserted in sorted order is O(n), motivating balanced trees like AVL/red-black',
          ],
          examples: [
            {
              title: 'Recursive BST Insert & Three-Case Delete',
              body: 'Preserve the global BST invariant across leaf, one-child, and two-child removals.',
              language: 'cpp',
              code: `TreeNode* insertBST(TreeNode* root, int key) {
    if (!root) return new TreeNode(key);
    if (key < root->val) root->left = insertBST(root->left, key);
    else if (key > root->val) root->right = insertBST(root->right, key);
    return root;
}

TreeNode* minNode(TreeNode* node) {
    while (node && node->left) node = node->left;
    return node;
}

TreeNode* deleteBST(TreeNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->val) {
        root->left = deleteBST(root->left, key);
    } else if (key > root->val) {
        root->right = deleteBST(root->right, key);
    } else {
        if (!root->left) return root->right;
        if (!root->right) return root->left;
        TreeNode* succ = minNode(root->right);
        root->val = succ->val;
        root->right = deleteBST(root->right, succ->val);
    }
    return root;
}`,
              explanation:
                'Note that in production C++ code where nodes are heap-owned, capture the replaced child pointer and delete the removed node before returning to avoid leaks.',
            },
          ],
          practiceTask:
            'Insert {8, 3, 10, 1, 6, 14, 4, 7, 13} into your BST, verify inorder prints sorted order, then delete 3 (two children) and 14 (leaf) and re-check inorder.',
          commonMistakes: [
            'Ignoring the return value of insertBST/deleteBST instead of assigning root->left = deleteBST(...)',
            'Forgetting to delete the duplicate successor node from root->right after copying its value up',
            'Assuming BST operations are always O(log n) even without self-balancing rotations',
          ],
          quickRevision: [
            'What are the three deletion cases in a Binary Search Tree?',
            'Where is the inorder successor located for a node that has a right child?',
            'What input order turns a plain BST into a linked list of height n?',
          ],
          completionTask:
            'Run your insert/delete sequence and confirm inorder stays strictly ascending after both deletions.',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Trees & BST',
              refId: 'Trees & BST',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d58',
          orderIndex: 2,
          dayNumber: 58,
          title: 'Validating BSTs & Range-Bound Propagation',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Prove global BST validity by narrowing (low, high) open bounds down every branch—avoiding the classic local parent-only trap.',
          explanation:
            'A notorious beginner bug is validating a BST by only checking root->left->val < root->val < root->right->val. That misses illegal grand-children such as a node valued 12 sitting in the RIGHT child of 5 inside root 10’s LEFT subtree! Instead, pass down strict open interval bounds (lo, hi) using 64-bit long long (LLONG_MIN, LLONG_MAX) so INT_MIN and INT_MAX node values never trigger false failures. Going left tightens the upper cap to node->val; going right raises the lower cap to node->val.',
          keyConcepts: [
            'Local child comparisons fail on grandchild violations—always propagate global (lo, hi) bounds',
            'Use long long sentinels LLONG_MIN and LLONG_MAX so valid INT_MIN / INT_MAX nodes pass',
            'Strict inequality (lo < val && val < hi) enforces unique keys cleanly',
            'Alternative check: verify inorder traversal produces strictly increasing values (prev < cur)',
          ],
          examples: [
            {
              title: 'Range-Bounded BST Validator',
              body: 'Enforce strict ancestor bounds down every left and right subtree in O(n) time.',
              language: 'cpp',
              code: `#include <climits>

bool validateRange(TreeNode* node, long long lo, long long hi) {
    if (!node) return true;
    if (node->val <= lo || node->val >= hi) return false;
    return validateRange(node->left, lo, node->val) &&
           validateRange(node->right, node->val, hi);
}

bool isValidBST(TreeNode* root) {
    return validateRange(root, LLONG_MIN, LLONG_MAX);
}`,
              explanation:
                'Every node sitting anywhere inside root->left must satisfy val < root->val, no matter how deeply nested it is. Narrowing hi when descending left enforces that invariant globally.',
            },
          ],
          practiceTask:
            'Construct the classic trap tree (root = 5, left = 1, right = 4 with children 3 and 6; and root = 10, left = 5 with right = 12, right = 15) and verify validateRange catches both false BSTs.',
          commonMistakes: [
            'Checking only immediate left/right children instead of passing ancestor bounds downward',
            'Using INT_MIN / INT_MAX with strict <= / >= checks, falsely rejecting a valid single-node tree containing INT_MIN',
            'Forgetting to check <= / >= on duplicate keys when strict BST ordering is expected',
          ],
          quickRevision: [
            'Give a 4-node counterexample where local child checks wrongly say a tree is a valid BST.',
            'Why do we initialize (lo, hi) to (LLONG_MIN, LLONG_MAX) instead of (INT_MIN, INT_MAX)?',
            'What second O(n) method also validates a BST without range bounds?',
          ],
          completionTask:
            'Test isValidBST on both trap trees, a single node with INT_MAX, and a tree with duplicate keys.',
        },
        {
          id: 'lp-s01-d59',
          orderIndex: 3,
          dayNumber: 59,
          title: 'BST LCA, Kth Smallest & Successor Queries',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Exploit BST ordering to answer LCA and inorder-successor queries in O(h) time and early-stop kth-smallest scans.',
          explanation:
            'BST ordering lets you discard entire subtrees without visiting them. For LCA(p, q) in a BST, walk iteratively from root: if both p and q are smaller than cur, step left; if both are larger, step right; the very first node that splits them (or equals one of them) is the Lowest Common Ancestor—in O(h) time and O(1) space! For kth smallest element, run an inorder traversal counting visits and stop immediately when count == k, taking O(h + k) time instead of sorting the entire tree.',
          keyConcepts: [
            'BST LCA walks a single root-to-split path iteratively: O(h) time, O(1) auxiliary space',
            'Inorder successor of key x: whenever cur->val > x, record ans = cur and step left to tighten; else step right',
            'Kth smallest stops after k inorder pops: O(h + k) time',
            'Note the contrast: general-tree LCA needs O(n); BST LCA needs only O(h)',
          ],
          examples: [
            {
              title: 'O(h) Iterative BST LCA & Successor',
              body: 'Answer both queries cleanly in a single top-down loop with O(1) space.',
              language: 'cpp',
              code: `TreeNode* lcaBST(TreeNode* root, TreeNode* p, TreeNode* q) {
    TreeNode* cur = root;
    while (cur != nullptr) {
        if (p->val < cur->val && q->val < cur->val) cur = cur->left;
        else if (p->val > cur->val && q->val > cur->val) cur = cur->right;
        else return cur;
    }
    return nullptr;
}

TreeNode* inorderSuccessor(TreeNode* root, int target) {
    TreeNode* ans = nullptr;
    TreeNode* cur = root;
    while (cur != nullptr) {
        if (cur->val > target) {
            ans = cur;
            cur = cur->left;
        } else {
            cur = cur->right;
        }
    }
    return ans;
}`,
              explanation:
                'In inorderSuccessor, every time cur->val > target we found a strictly larger candidate, save it in ans, and search left for a tighter (smaller) one.',
            },
          ],
          practiceTask:
            'Write kthSmallest(TreeNode* root, int k) iteratively using the Day 51 left-spine stack loop so it returns the moment the k-th node is popped.',
          commonMistakes: [
            'Using O(n) general-tree postorder LCA when the problem explicitly hands you a BST',
            'Updating ans = cur when cur->val >= target instead of strictly > target in inorderSuccessor',
            'Not guarding against k <= 0 or k > tree size in kthSmallest',
          ],
          quickRevision: [
            'What makes BST LCA O(h) time and O(1) space instead of O(n)?',
            'In inorderSuccessor, why do we step left after finding cur->val > target?',
            'What is the time complexity of iterative kthSmallest in a BST of height h?',
          ],
          completionTask:
            'Verify lcaBST, inorderSuccessor, and iterative kthSmallest on a 7-node BST including the maximum node (successor = nullptr).',
        },
        {
          id: 'lp-s01-d60',
          orderIndex: 4,
          dayNumber: 60,
          title: 'Binary Heaps, Array Indexing & Heapify',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Understand how a complete binary tree maps cleanly into a flat vector with O(1) parent/child arithmetic and O(n) bottom-up build-heap.',
          explanation:
            'A binary heap is a complete binary tree satisfying the heap property (min-heap: every parent <= children; max-heap: parent >= children). Because it is complete with zero gaps, it stores compactly in a flat vector with NO pointers: for 0-indexed node i, parent = (i - 1) / 2, left = 2*i + 1, right = 2*i + 2. Push appends at the end and sifts up in O(log n); pop swaps root with last, shrinks, and sifts down in O(log n). Surprisingly, heapifying an unsorted array bottom-up from index n/2 - 1 down to 0 runs in O(n) time—not O(n log n)—because most nodes sit near the bottom with tiny sift distances.',
          keyConcepts: [
            '0-indexed formulas: parent = (i - 1) / 2, left = 2*i + 1, right = 2*i + 2',
            'Heap operations: top O(1), push O(log n), pop O(log n), arbitrary value search O(n)',
            'Bottom-up heapify (siftDown from n/2 - 1 down to 0) runs in linear O(n) time',
            'C++ std::priority_queue<T> is a MAX-heap; pass greater<T> for a MIN-heap',
          ],
          examples: [
            {
              title: 'Minimal 0-Indexed Min-Heap With Sift-Up / Sift-Down',
              body: 'Implement push, pop, and O(n) bottom-up build without pointer overhead.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

class MinHeap {
    vector<int> a;

    void siftUp(int i) {
        while (i > 0) {
            int p = (i - 1) / 2;
            if (a[p] <= a[i]) break;
            swap(a[p], a[i]);
            i = p;
        }
    }

    void siftDown(int i) {
        int n = static_cast<int>(a.size());
        while (true) {
            int l = 2 * i + 1, r = 2 * i + 2, best = i;
            if (l < n && a[l] < a[best]) best = l;
            if (r < n && a[r] < a[best]) best = r;
            if (best == i) break;
            swap(a[i], a[best]);
            i = best;
        }
    }

public:
    explicit MinHeap(vector<int> data = {}) : a(move(data)) {
        for (int i = static_cast<int>(a.size()) / 2 - 1; i >= 0; --i) {
            siftDown(i);
        }
    }
    void push(int x) { a.push_back(x); siftUp(static_cast<int>(a.size()) - 1); }
    int top() const { return a[0]; }
    void pop() {
        a[0] = a.back();
        a.pop_back();
        if (!a.empty()) siftDown(0);
    }
};`,
              explanation:
                'Starting heapify at size/2 - 1 skips all leaf nodes (which already satisfy the heap property trivially), giving mathematically proven O(n) build time.',
            },
          ],
          practiceTask:
            'Test MinHeap by constructing it from {9, 4, 7, 1, 3, 6, 2} and popping until empty (confirm sorted ascending output). Then declare the equivalent STL min-heap using std::priority_queue.',
          commonMistakes: [
            'Forgetting that C++ priority_queue<int> defaults to a MAX-heap, not a min-heap',
            'Calling siftDown(0) in pop() when the heap just became empty',
            'Assuming a heap keeps the entire array sorted—only a[0] is guaranteed to be the extreme element',
          ],
          quickRevision: [
            'Write the 0-indexed formulas for parent, left child, and right child in a binary heap.',
            'Why is bottom-up build-heap O(n) instead of O(n log n)?',
            'How do you declare a min-heap of integers with C++ std::priority_queue?',
          ],
          completionTask:
            'Confirm MinHeap sorts {9, 4, 7, 1, 3, 6, 2} correctly and write out the STL min-heap declaration from memory.',
          refLessonId: 'guide-algo-heap-data-structure',
          resources: [
            { type: 'lesson', label: 'Heap (Data Structure)', refId: 'guide-algo-heap-data-structure' },
            {
              type: 'lesson',
              label: 'Heap Cheatsheet for Coding Interviews',
              refId: 'guide-guide-heap-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d61',
          orderIndex: 5,
          dayNumber: 61,
          title: 'Custom Comparators in priority_queue & Merge K Sorted Lists',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Write correct inverted comparator functors for priority_queue and merge k sorted streams in O(N log k) time.',
          explanation:
            'One of C++’s sneakiest quirks is that priority_queue comparator polarity is OPPOSITE to std::sort! Because priority_queue puts the "greatest" element at top(), returning a.val > b.val makes the SMALLEST value rise to the top (min-heap). With that comparator, merging k sorted linked lists (or sorted arrays) is crystal clear: push the first node of each non-empty list into a min-heap of size at most k, repeatedly pop the smallest node, attach it to tail, and push its next node if non-null. Total work across N nodes is O(N log k) with O(k) heap space.',
          keyConcepts: [
            'priority_queue comparator polarity: return a > b builds a MIN-heap (reverse of std::sort!)',
            'Merge-K-Sorted keeps heap size bounded by k, achieving O(N log k) time and O(k) space',
            'Never push nullptr nodes into the heap—guard before every push',
            'Same pattern solves K Closest Points to Origin and Kth Smallest Element in a Sorted Matrix',
          ],
          examples: [
            {
              title: 'Merge K Sorted Linked Lists via Min-Heap',
              body: 'Keep at most k active list heads in a custom-comparator priority_queue.',
              language: 'cpp',
              code: `#include <queue>
#include <vector>
using namespace std;

struct NodeGreater {
    bool operator()(const ListNode* a, const ListNode* b) const {
        return a->val > b->val; // smaller val gets higher priority (top)
    }
};

ListNode* mergeKLists(const vector<ListNode*>& lists) {
    priority_queue<ListNode*, vector<ListNode*>, NodeGreater> pq;
    for (ListNode* head : lists) {
        if (head) pq.push(head);
    }

    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (!pq.empty()) {
        ListNode* node = pq.top();
        pq.pop();
        tail->next = node;
        tail = tail->next;
        if (node->next) pq.push(node->next);
    }
    return dummy.next;
}`,
              explanation:
                'At every moment, pq contains the smallest unconsumed node from each active list, so pq.top() is guaranteed to be the next global minimum across all k lists.',
            },
          ],
          practiceTask:
            'Adapt NodeGreater to find the K closest points to (0, 0) from a vector of 2D coordinates using a MAX-heap of size k (evicting the farthest point whenever pq.size() > k).',
          commonMistakes: [
            'Using a->val < b->val inside priority_queue expecting a min-heap (that actually yields a MAX-heap)',
            'Pushing empty list heads (nullptr) into pq and crashing inside NodeGreater::operator()',
            'Using a heap of size N instead of capping size at k when asked for Top-K',
          ],
          quickRevision: [
            'Why does operator()(a, b) returning a > b yield a min-heap in C++ std::priority_queue?',
            'What is the time complexity of merging k sorted lists containing N total nodes?',
            'To find the K closest points (smallest distances), should your bounded-size-k heap be a min-heap or a max-heap?',
          ],
          completionTask:
            'Test mergeKLists on lists containing empty entries and implement K Closest Points with a size-k max-heap.',
        },
        {
          id: 'lp-s01-d62',
          orderIndex: 6,
          dayNumber: 62,
          title: 'Top-K Selection & Kth Largest Element',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Compare sorting (O(n log n)), size-k min-heap (O(n log k)), and Quickselect (expected O(n)) for finding the kth largest element.',
          explanation:
            'To find the kth largest element, sorting the entire array works in O(n log n) but wastes effort ordering elements you never need. Maintaining a MIN-heap of size k keeps the k largest values seen so far; whenever the heap grows to k + 1, popping evicts the smallest of those k + 1—so after scanning all n elements, pq.top() is the exact kth largest in O(n log k) time and O(k) space! Notice that this also works on unbounded data streams where you cannot store all n numbers. Quickselect pushes expected time to O(n) in-place using randomized partitioning.',
          keyConcepts: [
            'For Kth LARGEST, use a MIN-heap of size k (top acts as the gatekeeper threshold)',
            'For Kth SMALLEST, use a MAX-heap of size k',
            'Heap beats sorting sharply when k << n and works seamlessly on infinite streams',
            'Randomized Quickselect gives O(n) average / O(n^2) worst-case when all elements fit in RAM',
          ],
          examples: [
            {
              title: 'O(n log k) Kth Largest Using a Bounded Min-Heap',
              body: 'Retain only the k largest elements seen so far; the heap top is the kth largest.',
              language: 'cpp',
              code: `#include <functional>
#include <queue>
#include <vector>
using namespace std;

int kthLargest(const vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHp;
    for (int x : nums) {
        minHp.push(x);
        if (static_cast<int>(minHp.size()) > k) {
            minHp.pop(); // Evict smallest; keep top k largest
        }
    }
    return minHp.top();
}`,
              explanation:
                'When nums = {3, 2, 1, 5, 6, 4} and k = 2, the heap finishes holding {5, 6} with top = 5—the 2nd largest element.',
            },
          ],
          practiceTask:
            'Solve Kth Largest Element on Launchpad. Afterward, also solve Top-K Frequent Elements in O(n log k) by counting frequencies in an unordered_map and feeding {freq, val} into a size-k min-heap.',
          commonMistakes: [
            'Using a MAX-heap of size k for Kth Largest, which evicts the largest values instead of keeping them',
            'Forgetting duplicate handling: 2nd largest in {5, 5, 4} is 5 (standard rank), not 4 (distinct rank) unless specified',
            'Forgetting to bound heap size to k, paying O(n log n) instead of O(n log k)',
          ],
          quickRevision: [
            'Why does Kth Largest pair with a MIN-heap rather than a MAX-heap?',
            'When does a size-k min-heap beat sorting the entire array?',
            'Compare average-case time, worst-case time, and streaming support between Min-Heap and Quickselect.',
          ],
          completionTask:
            'Pass Kth Largest Element on Launchpad and implement Top-K Frequent Elements cleanly.',
          resources: [
            { type: 'problem', label: 'Kth Largest Element', refId: 'kth-largest-element' },
            {
              type: 'solutions',
              label: 'Solution Library: Heaps',
              refId: 'Heaps',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d63',
          orderIndex: 7,
          dayNumber: 63,
          title: 'Two-Heap Running Median & Week 9 Review',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Track the live median of a growing number stream in O(log n) per insert and O(1) query using two balanced heaps.',
          explanation:
            'Computing the median of a growing stream by re-sorting costs O(n log n) per query. Splitting the stream into two balanced halves fixes that: lowerHalf (a MAX-heap storing the smaller half of numbers) and upperHalf (a MIN-heap storing the larger half). Maintain two strict invariants after every addNum: (1) every element in lowerHalf <= every element in upperHalf, and (2) lowerHalf.size() is either equal to upperHalf.size() or exactly 1 larger. Then findMedian() reads one or two heap tops in O(1) time!',
          keyConcepts: [
            'lowerHalf = max-heap (smaller values); upperHalf = min-heap (larger values)',
            'Push flow: push to lowerHalf -> move lowerHalf.top() to upperHalf -> if upperHalf.size() > lowerHalf.size(), move top back',
            'Median: lowerHalf.top() when odd count; (lowerHalf.top() + upperHalf.top()) / 2.0 when even count',
            'Week 9 checkpoint: BST range validation, O(h) LCA/successor, heapify O(n), comparator polarity, Top-K, two-heap median',
          ],
          examples: [
            {
              title: 'Two-Heap Streaming Median Finder',
              body: 'Keep ordering and size balance invariants automatically with a three-line push flow.',
              language: 'cpp',
              code: `#include <functional>
#include <queue>
#include <vector>
using namespace std;

class MedianFinder {
    priority_queue<int> lowerHalf; // max-heap
    priority_queue<int, vector<int>, greater<int>> upperHalf; // min-heap
public:
    void addNum(int num) {
        lowerHalf.push(num);
        upperHalf.push(lowerHalf.top());
        lowerHalf.pop();
        if (upperHalf.size() > lowerHalf.size()) {
            lowerHalf.push(upperHalf.top());
            upperHalf.pop();
        }
    }
    double findMedian() const {
        if (lowerHalf.size() > upperHalf.size()) {
            return static_cast<double>(lowerHalf.top());
        }
        return (static_cast<double>(lowerHalf.top()) + upperHalf.top()) / 2.0;
    }
};`,
              explanation:
                'Always bouncing the incoming number through lowerHalf into upperHalf guarantees the ordering invariant lowerMax <= upperMin without fragile if/else comparisons!',
            },
          ],
          practiceTask:
            'Trace MedianFinder on stream {5, 15, 1, 3, 8} showing both heaps and the median after every insert. Then re-solve isValidBST from scratch in under 8 minutes.',
          commonMistakes: [
            'Integer division (a + b) / 2 instead of / 2.0, truncating .5 medians to whole integers',
            'Inserting directly into lowerHalf or upperHalf without checking cross-heap ordering',
            'Forgetting static_cast<double> when adding two integers near INT_MAX',
          ],
          quickRevision: [
            'State the two invariants linking lowerHalf and upperHalf in MedianFinder.',
            'Why is lowerHalf a max-heap while upperHalf is a min-heap?',
            'How does the bounce-through push keep lowerHalf.top() <= upperHalf.top() automatically?',
          ],
          completionTask:
            'Verify MedianFinder on {5, 15, 1, 3, 8} (-> 5, 10, 5, 4, 5) and complete your timed isValidBST recall check.',
          resources: [
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m10',
      orderIndex: 10,
      title: 'Greedy Algorithms & Intervals',
      dayRange: 'Days 64–70',
      summary:
        'Learn how to justify greedy choices with exchange arguments (and spot when greedy fails!), sort intervals by start vs end time intentionally, and master scheduling, merging, sweep-line room counts, and jump reachability.',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Maximum Non-Overlapping Meetings and Merge Overlapping Intervals on Launchpad, explaining why one sorts by end time while the other sorts by start time.',
      lessons: [
        {
          id: 'lp-s01-d64',
          orderIndex: 1,
          dayNumber: 64,
          title: 'Greedy Thinking, Exchange Arguments & Counterexamples',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Distinguish problems where a local greedy choice yields a global optimum from traps that need Dynamic Programming.',
          explanation:
            'A greedy algorithm makes the locally best choice at each step and never reconsiders it. That speed is enticing—often O(n) or O(n log n)—yet greedy is only valid when the problem exhibits the greedy-choice property (proven via an exchange argument: swapping any optimal solution’s first move for the greedy move never makes it worse). Always try to break your greedy rule with a tiny 3-element counterexample! For instance, picking the largest coin first works for standard currency {1, 5, 10, 25}, yet fails catastrophically on {1, 3, 4} targeting 6 (greedy picks 4+1+1 = 3 coins; optimal picks 3+3 = 2).',
          keyConcepts: [
            'Two ingredients for valid greedy: greedy-choice property + optimal substructure',
            'Exchange argument: prove swapping optimal choice with greedy choice stays valid and no worse',
            'Counterexample test: always check coin-style {1, 3, 4} -> 6 before trusting a greedy hunch',
            'Fractional Knapsack is greedy (sort by value/weight ratio); 0/1 Knapsack needs DP',
          ],
          examples: [
            {
              title: 'Fractional Knapsack (Valid Greedy by Value Density)',
              body: 'Because items can be split arbitrarily, taking highest value-per-weight ratio first is provably optimal.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

struct Item { double value, weight; };

double fractionalKnapsack(vector<Item> items, double capacity) {
    sort(items.begin(), items.end(), [](const Item& a, const Item& b) {
        return (a.value / a.weight) > (b.value / b.weight);
    });
    double total = 0.0;
    for (const auto& it : items) {
        if (capacity <= 0.0) break;
        double take = min(capacity, it.weight);
        total += take * (it.value / it.weight);
        capacity -= take;
    }
    return total;
}`,
              explanation:
                'If an optimal packing omitted a fraction of the densest item in favor of a less dense item, exchanging equal weight would strictly raise value. In 0/1 Knapsack where splitting is forbidden, that swap can leave wasted gap space, breaking greedy.',
            },
          ],
          practiceTask:
            'Construct small counterexamples that break: (a) greedy coin change on {1, 3, 4} target 6; (b) 0/1 knapsack sorted by value/weight ratio with cap 50 and items {(60,10), (100,20), (120,30)}; (c) activity selection sorted by shortest duration or earliest start.',
          commonMistakes: [
            'Trusting a greedy heuristic just because it passed 2 sample cases without testing counterexamples',
            'Confusing Fractional Knapsack (greedy) with 0/1 Knapsack (DP)',
            'Dividing integers value / weight instead of double ratios, silently truncating densities',
          ],
          quickRevision: [
            'Give a 3-coin counterexample proving greedy largest-coin-first fails for general coin change.',
            'Why does Fractional Knapsack admit a greedy solution while 0/1 Knapsack does not?',
            'What is the purpose of an exchange argument?',
          ],
          completionTask:
            'Write out all three counterexamples in your notebook and keep them at the top of your Greedy notes.',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Greedy',
              refId: 'Greedy',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d65',
          orderIndex: 2,
          dayNumber: 65,
          title: 'Activity Selection & Sorting by End Time',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Maximize non-overlapping meetings or minimize dropped intervals by sorting strictly by earliest finish time.',
          explanation:
            'When choosing the maximum number of non-overlapping meetings, intuition tempts people to pick the earliest START time or the SHORTEST meeting—both have easy counterexamples. The true greedy invariant sorts intervals by earliest END time ascending! Why? Finishing as early as possible leaves the widest possible remaining timeline for every future meeting. Track lastEnd from the previous accepted meeting; whenever the next meeting’s start satisfies the non-overlap rule (check >= vs > against the problem statement!), accept it and update lastEnd.',
          keyConcepts: [
            'Sort by end time ASC (tie-break by start time ASC) to maximize non-overlapping intervals',
            'Exchange proof: replacing the first meeting of any optimal schedule with the earliest-ending meeting keeps all later meetings compatible',
            'Confirm strict vs inclusive boundary: can [1, 2] and [2, 3] both attend (start >= lastEnd) or not (start > lastEnd)?',
            'Minimum removals to eliminate overlaps = totalIntervals - maxNonOverlapping',
          ],
          examples: [
            {
              title: 'Maximum Non-Overlapping Meetings',
              body: 'Sort by finish time and greedily take every compatible interval in O(n log n) time.',
              language: 'cpp',
              code: `#include <algorithm>
#include <utility>
#include <vector>
using namespace std;

int maxMeetings(vector<pair<int, int>> intervals) {
    if (intervals.empty()) return 0;
    sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
        if (a.second != b.second) return a.second < b.second;
        return a.first < b.first;
    });

    int count = 1;
    int lastEnd = intervals[0].second;
    for (size_t i = 1; i < intervals.size(); ++i) {
        if (intervals[i].first >= lastEnd) {
            ++count;
            lastEnd = intervals[i].second;
        }
    }
    return count;
}`,
              explanation:
                'Updating lastEnd only when a meeting is ACCEPTED preserves compatibility with the latest scheduled meeting, running in O(n log n) time due to sorting and O(1) extra space.',
            },
          ],
          practiceTask:
            'Solve Maximum Non-Overlapping Meetings on Launchpad (double-checking whether touching endpoints count as overlapping or allowed in its statement!). Then compute minimum removals for {{1,2},{2,3},{3,4},{1,3}}.',
          commonMistakes: [
            'Sorting by start time instead of end time (fails on one long meeting [0, 100] blocking ten short ones)',
            'Misreading >= vs > for touching endpoints like [1, 2] and [2, 3]',
            'Initializing count = 0 when starting loop at i = 1, forgetting to count the very first accepted meeting',
          ],
          quickRevision: [
            'Why does sorting by end time beat sorting by start time or duration for activity selection?',
            'How do you convert "maximum non-overlapping intervals" into "minimum intervals to remove"?',
            'Give a 3-interval counterexample showing shortest-duration-first fails.',
          ],
          completionTask:
            'Pass Maximum Non-Overlapping Meetings on Launchpad and note its endpoint rule (>= vs >).',
          refLessonId: 'guide-guide-interval-cheatsheet-for-coding-interviews',
          resources: [
            {
              type: 'problem',
              label: 'Maximum Non-Overlapping Meetings',
              refId: 'maximum-non-overlapping-meetings',
            },
            {
              type: 'lesson',
              label: 'Interval Cheatsheet for Coding Interviews',
              refId: 'guide-guide-interval-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d66',
          orderIndex: 3,
          dayNumber: 66,
          title: 'Jump Game I & II (Reachability & Greedy BFS Levels)',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Determine array reachability and minimum jump count in O(n) time and O(1) space using farthest-reach frontiers.',
          explanation:
            'Jump Game I tracks a single integer farthest = maximum index reachable from indices 0..i. If ever i > farthest, index i is unreachable—return false immediately! Jump Game II minimizes jump count by treating each jump as an implicit BFS layer [0..curEnd]: while scanning inside the current layer, compute farthest = max(farthest, i + nums[i]). Reaching i == curEnd means the current jump’s layer is exhausted, so increment jumps and extend curEnd = farthest—stopping the loop at n - 2 so landing right on the last index does not trigger an extra phantom jump.',
          keyConcepts: [
            'Jump Game I: track farthest; if i > farthest return false; update farthest = max(farthest, i + nums[i])',
            'Jump Game II: [i..curEnd] behaves like one BFS level of equal jump distance',
            'Stop Jump Game II loop at i < n - 1 so landing on n - 1 never adds an extra jump',
            'Runs in strict O(n) time and O(1) space—beating O(n^2) DP',
          ],
          examples: [
            {
              title: 'O(n) Minimum Jumps (Jump Game II)',
              body: 'Sweep implicit BFS reach layers in one pass with constant auxiliary memory.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

int minJumps(const vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    if (n <= 1) return 0;

    int jumps = 0, curEnd = 0, farthest = 0;
    for (int i = 0; i < n - 1; ++i) {
        farthest = max(farthest, i + nums[i]);
        if (i == curEnd) {
            ++jumps;
            curEnd = farthest;
            if (curEnd >= n - 1) break;
        }
    }
    return jumps;
}`,
              explanation:
                'On {2, 3, 1, 1, 4}: at i = 0, farthest = 2 and i == curEnd (0), so jumps = 1, curEnd = 2. At i = 1, farthest = 4. At i = 2, i == curEnd (2), so jumps = 2, curEnd = 4 >= 4 -> break returning 2.',
            },
          ],
          practiceTask:
            'Write canJump(nums) for Jump Game I and trace both canJump and minJumps on {3, 2, 1, 0, 4} (unreachable) and {2, 3, 0, 1, 4}.',
          commonMistakes: [
            'Looping i < n instead of i < n - 1 in minJumps, adding an unnecessary jump when curEnd already equals n - 1',
            'Forgetting to check n <= 1 returning 0 jumps',
            'Trying to greedily jump to the largest nums[i] value instead of the largest landing position i + nums[i]',
          ],
          quickRevision: [
            'Why do we maximize i + nums[i] instead of nums[i] when choosing the next jump reach?',
            'Why must the Jump Game II loop stop at i < n - 1?',
            'What condition immediately detects an unreachable index in Jump Game I?',
          ],
          completionTask:
            'Verify canJump({3,2,1,0,4}) == false and minJumps({2,3,1,1,4}) == 2 plus {0} == 0.',
        },
        {
          id: 'lp-s01-d67',
          orderIndex: 4,
          dayNumber: 67,
          title: 'Gas Station & Two-Pass Candy Distribution',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Use prefix-deficit resetting for circular tour feasibility and two-directional sweeps for neighbor constraints.',
          explanation:
            'In Gas Station, net[i] = gas[i] - cost[i]. First invariant: if total net gas across the circle is negative, no start index can ever work. Second invariant: if starting at candidate start runs tank < 0 at station i, then NO intermediate station k in [start..i] can succeed either—because reaching k from start left a non-negative tank, so starting fresh at k with 0 would have even less fuel! Thus jump start = i + 1 and reset tank = 0. In Candy, neighbor rules pull both left and right, so one pass left-to-right satisfies left neighbors and a second pass right-to-left takes max(cur, right + 1) to satisfy right neighbors simultaneously.',
          keyConcepts: [
            'Gas Station: totalNet < 0 means impossible; tank < 0 at i eliminates ALL starts in [start..i]',
            'Candy requires two sweeps: L->R for left neighbor, then R->L keeping max(candies[i], candies[i + 1] + 1)',
            'Combining independent constraints with max() preserves previously satisfied left constraints',
            'Both problems run in O(n) time (O(1) space for Gas Station, O(n) for Candy)',
          ],
          examples: [
            {
              title: 'O(n) Circular Gas Station Start Finder',
              body: 'Track global net total and local tank deficit simultaneously in one pass.',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

int canCompleteCircuit(const vector<int>& gas, const vector<int>& cost) {
    long long total = 0, tank = 0;
    int start = 0;
    for (int i = 0; i < static_cast<int>(gas.size()); ++i) {
        long long diff = static_cast<long long>(gas[i]) - cost[i];
        total += diff;
        tank += diff;
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    return total >= 0 ? start : -1;
}`,
              explanation:
                'Because total >= 0 guarantees a valid circuit exists, the surviving start index at the end of the single pass must be able to finish the wrap-around segment too.',
            },
          ],
          practiceTask:
            'Implement distributeCandy(const vector<int>& ratings) using two sweeps (L->R then R->L with max). Test on {1, 0, 2} (-> 5), {1, 2, 2} (-> 4), and {1, 3, 2, 2, 1} (-> 7).',
          commonMistakes: [
            'Assigning candies[i] = candies[i + 1] + 1 directly during the right-to-left pass instead of max(), breaking left-neighbor rules',
            'Returning start without verifying total >= 0 in Gas Station',
            'Giving equal adjacent ratings strictly more candy instead of respecting strictly-higher rating rule',
          ],
          quickRevision: [
            'Why does running out of fuel at station i starting from start eliminate EVERY start between start and i?',
            'Why does the right-to-left Candy sweep use max() instead of direct assignment?',
            'What should distributeCandy({1, 2, 2}) return?',
          ],
          completionTask:
            'Verify canCompleteCircuit on both feasible and infeasible tours and distributeCandy on all three test arrays.',
        },
        {
          id: 'lp-s01-d68',
          orderIndex: 5,
          dayNumber: 68,
          title: 'Merging Overlapping Intervals',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Sort intervals by start time ascending and coalesce overlapping spans into a minimal disjoint union in O(n log n) time.',
          explanation:
            'Unlike Activity Selection (which sorts by END time), Merging Intervals sorts by START time ascending! Once sorted by start, any interval that overlaps the latest merged interval in out must satisfy next.start <= out.back().end. Merging simply extends out.back().end = max(out.back().end, next.end)—using max() is mandatory so a fully contained interval like [2, 3] inside [1, 10] never shrinks the end boundary backward! If next.start > out.back().end, push next as a brand-new disjoint span.',
          keyConcepts: [
            'Sort by start time ASC (contrast: Activity Selection sorts by END time ASC)',
            'Overlap condition: cur.start <= out.back().end (touching intervals [1, 4] and [4, 5] merge)',
            'Extend using max(out.back().end, cur.end) so nested intervals never truncate the merged span',
            'Insert Interval builds on this with three linear phases: before, overlapping-merge, after',
          ],
          examples: [
            {
              title: 'Merge Overlapping Intervals',
              body: 'Coalesce overlapping or touching [start, end] pairs in O(n log n) time.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

vector<vector<int>> mergeIntervals(vector<vector<int>> intervals) {
    if (intervals.empty()) return {};
    sort(intervals.begin(), intervals.end(), [](const auto& a, const auto& b) {
        if (a[0] != b[0]) return a[0] < b[0];
        return a[1] < b[1];
    });

    vector<vector<int>> out;
    out.push_back(intervals[0]);
    for (size_t i = 1; i < intervals.size(); ++i) {
        if (intervals[i][0] <= out.back()[1]) {
            out.back()[1] = max(out.back()[1], intervals[i][1]);
        } else {
            out.push_back(intervals[i]);
        }
    }
    return out;
}`,
              explanation:
                'On {{1, 10}, {2, 3}, {4, 8}}, max(10, 3) keeps 10, max(10, 8) keeps 10—producing {{1, 10}} cleanly.',
            },
          ],
          practiceTask:
            'Solve Merge Overlapping Intervals on Launchpad. Then write insertInterval(sortedDisjoint, newInterval) in O(n) time without re-sorting.',
          commonMistakes: [
            'Writing out.back()[1] = intervals[i][1] without max(), shrinking [1, 10] down to [1, 3] on nested intervals',
            'Using strict < instead of <= when touching spans like [1, 4] and [4, 5] must merge',
            'Forgetting empty input check before pushing intervals[0]',
          ],
          quickRevision: [
            'Contrast why Merge Intervals sorts by start time while Activity Selection sorts by end time.',
            'What input breaks out.back()[1] = intervals[i][1] when max() is omitted?',
            'In Insert Interval, what three disjoint groups partition the existing sorted intervals?',
          ],
          completionTask:
            'Pass Merge Overlapping Intervals on Launchpad and test insertInterval on inserting before start, after end, and spanning multiple intervals.',
          resources: [
            { type: 'problem', label: 'Merge Overlapping Intervals', refId: 'merge-overlapping-intervals' },
            {
              type: 'lesson',
              label: 'Interval Cheatsheet for Coding Interviews',
              refId: 'guide-guide-interval-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d69',
          orderIndex: 6,
          dayNumber: 69,
          title: 'Sweep Line & Minimum Meeting Rooms',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Compute peak simultaneous overlap across intervals using event sweep lines and end-time min-heaps.',
          explanation:
            'To find the minimum number of conference rooms required so NO meetings overlap, think in terms of peak concurrency along a timeline. Two equivalent O(n log n) tools solve it cleanly: (1) Sweep line—emit (start, +1) and (end, -1) events, sort by time (tie-breaking -1 BEFORE +1 so a meeting ending at 10 frees its room before another starts at 10!), and track the max running count. (2) Min-heap—sort meetings by start time, store active room end times in a min-heap, pop the earliest-ending room if minHeap.top() <= start, push current end, and answer with minHeap.size().',
          keyConcepts: [
            'Sweep-line tie-break: process END (-1) BEFORE START (+1) at equal timestamps when touching meetings share a room',
            'Peak active count across sorted events equals minimum required rooms',
            'Min-heap variant stores active end times; top <= nextStart means a room freed up for reuse',
            'Same event-sweep trick powers Car Pooling and My Calendar overlap tracking',
          ],
          examples: [
            {
              title: 'Sweep-Line Minimum Conference Rooms',
              body: 'Turn intervals into (+1, -1) timestamp deltas and track peak overlap.',
              language: 'cpp',
              code: `#include <algorithm>
#include <utility>
#include <vector>
using namespace std;

int minMeetingRooms(const vector<pair<int, int>>& meetings) {
    vector<pair<int, int>> events;
    events.reserve(meetings.size() * 2);
    for (const auto& [s, e] : meetings) {
        events.push_back({s, +1});
        events.push_back({e, -1});
    }
    sort(events.begin(), events.end()); // At equal time, -1 sorts BEFORE +1!

    int active = 0, peak = 0;
    for (const auto& [time, delta] : events) {
        active += delta;
        peak = max(peak, active);
    }
    return peak;
}`,
              explanation:
                'Because std::pair compares .first then .second, {-1} naturally sorts before {+1} at identical timestamps—automatically freeing the departing meeting’s room before seating the arriving meeting!',
            },
          ],
          practiceTask:
            'Implement Car Pooling (trips = {passengers, from, to}, fixed capacity): verify whether all trips fit simultaneously without exceeding capacity using a sweep line. Test touching drop-off and pick-up at the same stop.',
          commonMistakes: [
            'Using +1 for end and -1 for start, accidentally sorting arrivals before departures at equal timestamps',
            'Misreading inclusive vs half-open intervals when tie-breaking equal times',
            'Tracking only whether adjacent meetings overlap instead of tracking total concurrent meetings',
          ],
          quickRevision: [
            'At the same timestamp t, should a meeting ending (-1) be processed before or after one starting (+1)?',
            'Why does std::pair default sorting naturally handle that tie-break with +1/-1?',
            'In the min-heap meeting-rooms solution, what does minHeap.top() represent?',
          ],
          completionTask:
            'Verify minMeetingRooms on {{0,30},{5,10},{15,20}} (-> 2) and {{1,5},{5,10}} (-> 1), plus Car Pooling.',
        },
        {
          id: 'lp-s01-d70',
          orderIndex: 7,
          dayNumber: 70,
          title: 'Interval Intersections & Week 10 Revision',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Intersect two sorted disjoint interval lists in O(n + m) time with two pointers and consolidate all greedy/interval patterns.',
          explanation:
            'Intersecting two already-sorted lists of disjoint intervals A and B takes linear O(n + m) time with no re-sorting. Compare A[i] and B[j]: their overlap, if any, runs from lo = max(A[i].start, B[j].start) to hi = min(A[i].end, B[j].end); whenever lo <= hi, emit [lo, hi]. Which pointer advances next? Always advance the interval that finishes FIRST (if A[i].end < B[j].end then ++i else ++j), because the interval ending later might still overlap the next interval in the opposite list!',
          keyConcepts: [
            'Intersection of [a1, a2] and [b1, b2] exists iff max(a1, b1) <= min(a2, b2)',
            'Advance whichever interval ends earlier—the longer-lasting interval may still overlap the next partner',
            'Week 10 recap: exchange argument, Activity Selection (end ASC), Merge (start ASC), Sweep Line (-1 before +1), Jump Game, Gas Station',
          ],
          examples: [
            {
              title: 'O(n + m) Two-Pointer Interval Intersection',
              body: 'Advance the interval finishing earlier after testing overlap.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

vector<vector<int>> intervalIntersection(const vector<vector<int>>& a,
                                         const vector<vector<int>>& b) {
    vector<vector<int>> out;
    size_t i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        int lo = max(a[i][0], b[j][0]);
        int hi = min(a[i][1], b[j][1]);
        if (lo <= hi) out.push_back({lo, hi});
        if (a[i][1] < b[j][1]) ++i;
        else ++j;
    }
    return out;
}`,
              explanation:
                'When a[i] ends before b[j], a[i] cannot overlap b[j + 1] (since b is sorted and disjoint), so advancing i never misses an intersection.',
            },
          ],
          practiceTask:
            'Trace intervalIntersection on A = {{0,2},{5,10},{13,23}}, B = {{1,5},{8,12},{15,24}}. Then review your solutions to Maximum Non-Overlapping Meetings and Merge Overlapping Intervals side by side.',
          commonMistakes: [
            'Advancing BOTH pointers when intervals overlap, missing intersections with the longer interval’s tail',
            'Using lo < hi instead of lo <= hi when single-point intersections like [5, 5] count',
            'Confusing start-time sorting and end-time sorting across interval problems',
          ],
          quickRevision: [
            'Write the exact overlap bounds [lo, hi] for two intervals [a1, a2] and [b1, b2].',
            'Why do we advance only the pointer whose interval ends earlier?',
            'Fill in the blanks: Merge sorts by ___; Activity Selection sorts by ___; Sweep Line sorts equal times with ___ first.',
          ],
          completionTask:
            'Verify intervalIntersection produces {{1,2},{5,5},{8,10},{15,23}} and summarize Module 10 in a 4-line cheat sheet.',
          resources: [
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m11',
      orderIndex: 11,
      title: 'Graphs, BFS & DFS',
      dayRange: 'Days 71–77',
      summary:
        'Represent graphs with adjacency lists, traverse with BFS/DFS (including multi-source and grid flood fill), detect cycles, run topological sort (Kahn’s algorithm), compute shortest paths with Dijkstra, and connect components using DSU.',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Count Connected Land Regions on Launchpad and implement Kahn’s topo sort, Dijkstra with stale-entry skip, and path-compressed DSU cleanly.',
      lessons: [
        {
          id: 'lp-s01-d71',
          orderIndex: 1,
          dayNumber: 71,
          title: 'Graph Representations & BFS Shortest Path (Unweighted)',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Build adjacency lists for directed/undirected graphs and compute unweighted single-source shortest paths using BFS.',
          explanation:
            'Graphs generalize trees by allowing cycles, disconnected components, and multiple paths. Real-world graphs are usually sparse (E << V^2), so adjacency lists (vector<vector<int>>) take O(V + E) memory—far leaner than O(V^2) adjacency matrices. Because BFS explores vertices in strictly non-decreasing edge distance from the source, the FIRST time a node is discovered guarantees its shortest unweighted distance! Mark visited (or set dist[next] = dist[u] + 1) AT ENQUEUE TIME, never when popping, so duplicate entries never flood the queue.',
          keyConcepts: [
            'Adjacency list uses O(V + E) space; adjacency matrix uses O(V^2) space (prefer list unless dense)',
            'Undirected edges push both adj[u].push_back(v) and adj[v].push_back(u)',
            'Mark dist/visited WHEN PUSHING into the queue to prevent duplicate enqueues and exponential blowup',
            'Unweighted shortest path runs in O(V + E) time',
          ],
          examples: [
            {
              title: 'Unweighted Shortest Path via BFS',
              body: 'Initialize dist to -1 and update distance strictly at discovery/enqueue time.',
              language: 'cpp',
              code: `#include <queue>
#include <vector>
using namespace std;

vector<int> bfsDistances(int n, const vector<vector<int>>& adj, int src) {
    vector<int> dist(n, -1);
    queue<int> q;
    dist[src] = 0;
    q.push(src);

    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}`,
              explanation:
                'Using dist[v] == -1 simultaneously serves as the visited flag and stores unreachable vertices cleanly as -1.',
            },
          ],
          practiceTask:
            'Extend bfsDistances to also store a parent[v] array and reconstruct the exact shortest vertex path from src to target (handling unreachable targets cleanly).',
          commonMistakes: [
            'Marking visited[u] = true upon popping instead of pushing, enqueueing the same neighbor many times',
            'Forgetting to add the reverse edge adj[v].push_back(u) for undirected graphs',
            'Running BFS only from node 0 when asked to inspect a disconnected graph',
          ],
          quickRevision: [
            'Why must BFS mark a node visited when enqueueing rather than when dequeueing?',
            'Why does BFS find shortest paths on unweighted graphs but NOT on weighted graphs?',
            'Compare memory usage of adjacency list vs adjacency matrix when V = 10^5 and E = 2*10^5.',
          ],
          completionTask:
            'Implement shortest-path reconstruction with parent[] and verify on both connected and unreachable vertex pairs.',
          refLessonId: 'les-dsa-bfs-dfs',
          resources: [
            { type: 'lesson', label: 'BFS vs DFS Traversal Patterns', refId: 'les-dsa-bfs-dfs' },
            {
              type: 'lesson',
              label: 'Breadth-First Search (BFS)',
              refId: 'guide-algo-breadth-first-search-bfs',
            },
            {
              type: 'lesson',
              label: 'Graph Cheatsheet for Coding Interviews',
              refId: 'guide-guide-graph-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d72',
          orderIndex: 2,
          dayNumber: 72,
          title: 'DFS on Graphs & Connected Components',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Traverse disconnected graphs reliably in O(V + E) time and count connected components or check bipartiteness.',
          explanation:
            'Unlike trees where a single call from root visits every node, general graphs can split into isolated islands—so you always wrap DFS inside an outer loop for (int i = 0; i < n; ++i) if (!vis[i]). Each outer launch discovers one complete connected component. Beyond reachability, DFS/BFS two-coloring checks bipartiteness in O(V + E): assign color 0 to a component start, assign color 1 - c to every neighbor, and report non-bipartite the moment an edge connects two same-colored nodes (which proves an odd-length cycle exists!).',
          keyConcepts: [
            'Always loop over every vertex 0..n-1 to catch disconnected components',
            'Each DFS/BFS launch from an unvisited vertex marks one full connected component',
            'Bipartite graph iff 2-colorable iff contains zero odd-length cycles',
            'Time complexity O(V + E); space complexity O(V) for visited + recursion stack',
          ],
          examples: [
            {
              title: 'Counting Components & Two-Coloring Bipartite Check',
              body: 'Check every connected component so isolated odd cycles are never missed.',
              language: 'cpp',
              code: `#include <queue>
#include <vector>
using namespace std;

bool isBipartite(int n, const vector<vector<int>>& adj) {
    vector<int> color(n, -1);
    queue<int> q;

    for (int start = 0; start < n; ++start) {
        if (color[start] != -1) continue;
        color[start] = 0;
        q.push(start);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];
                    q.push(v);
                } else if (color[v] == color[u]) {
                    return false; // Odd cycle detected
                }
            }
        }
    }
    return true;
}`,
              explanation:
                'Testing color[v] == color[u] catches triangles and any other odd-length cycle in every component of the graph.',
            },
          ],
          practiceTask:
            'Write countComponents(n, edges) using recursive DFS on an adjacency list, and test on an empty graph (n = 5, 0 edges -> 5) and a single chain (n = 5, 4 edges -> 1).',
          commonMistakes: [
            'Launching DFS/BFS only from vertex 0 and missing disconnected components',
            'Checking only adjacent triangles instead of general two-coloring for bipartiteness',
            'Forgetting visited marks before recursing, causing infinite loops around cycles',
          ],
          quickRevision: [
            'What cycle property characterizes a bipartite graph?',
            'Why does graph DFS require an outer loop over 0..n-1?',
            'What happens in countComponents if you have n vertices and 0 edges?',
          ],
          completionTask:
            'Verify countComponents and isBipartite on disconnected graphs containing an isolated triangle.',
          refLessonId: 'guide-algo-depth-first-search-dfs',
          resources: [
            {
              type: 'lesson',
              label: 'Depth-First Search (DFS)',
              refId: 'guide-algo-depth-first-search-dfs',
            },
          ],
        },
        {
          id: 'lp-s01-d73',
          orderIndex: 3,
          dayNumber: 73,
          title: 'Grid Graphs, Flood Fill & Count Connected Regions',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Model a 2D matrix as an implicit 4-directional graph to count connected land regions and run multi-source BFS spreads.',
          explanation:
            'Every cell (r, c) in a grid is an implicit graph vertex connected to its 4 orthogonal neighbors via direction arrays dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1}. You never need to allocate an explicit adjacency list—just validate bounds (nr >= 0 && nr < rows && nc >= 0 && nc < cols) before stepping! To count connected land regions, scan every cell; when you hit unvisited land, increment count and flood-fill its entire region using BFS (preferred over deep recursion on huge 1000x1000 grids to avoid stack overflow!) or DFS.',
          keyConcepts: [
            'Direction arrays dr/dc replace 4 repetitive copy-pasted neighbor blocks and reduce typos',
            'Prefer iterative BFS over recursive DFS on large grids (e.g., 1000x1000 snake) to avoid stack overflow',
            'Use a separate visited grid if mutating the caller’s input matrix is undesirable',
            'Multi-source BFS pushes ALL initial sources (e.g., rotten oranges / gates) at distance 0 before looping',
          ],
          examples: [
            {
              title: 'Iterative BFS Grid Region Counter',
              body: 'Count 4-connected land regions without mutating the input grid or overflowing the call stack.',
              language: 'cpp',
              code: `#include <queue>
#include <utility>
#include <vector>
using namespace std;

int countRegions(const vector<vector<char>>& grid) {
    if (grid.empty() || grid[0].empty()) return 0;
    int rows = static_cast<int>(grid.size());
    int cols = static_cast<int>(grid[0].size());
    vector<vector<bool>> vis(rows, vector<bool>(cols, false));
    constexpr int dr[4] = {-1, 1, 0, 0};
    constexpr int dc[4] = {0, 0, -1, 1};

    int regions = 0;
    queue<pair<int, int>> q;
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            if (grid[r][c] != '1' || vis[r][c]) continue;
            ++regions;
            vis[r][c] = true;
            q.push({r, c});
            while (!q.empty()) {
                auto [cr, cc] = q.front(); q.pop();
                for (int d = 0; d < 4; ++d) {
                    int nr = cr + dr[d], nc = cc + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
                        grid[nr][nc] == '1' && !vis[nr][nc]) {
                        vis[nr][nc] = true;
                        q.push({nr, nc});
                    }
                }
            }
        }
    }
    return regions;
}`,
              explanation:
                'Every cell is marked visited once upon enqueueing and popped once, bounding time and memory tightly to O(rows * cols).',
            },
          ],
          practiceTask:
            'Solve Count Connected Land Regions on Launchpad. Then adapt BFS to multi-source Rotting Oranges (push all initial \'2\' cells at minute 0, spread layer by layer, return -1 if any \'1\' remains).',
          commonMistakes: [
            'Checking grid[nr][nc] before validating 0 <= nr < rows && 0 <= nc < cols (out-of-bounds crash)',
            'Using 8-directional diagonals when the prompt specifies 4-directional adjacency only',
            'Running sequential single-source BFS from each source instead of pushing all sources together at time 0',
          ],
          quickRevision: [
            'Why is iterative BFS safer than recursive DFS on a 1000x1000 grid of all land?',
            'How does multi-source BFS differ from normal BFS on line 1 before the while loop?',
            'Check your dr/dc arrays: how do you verify no diagonal offset crept in?',
          ],
          completionTask:
            'Pass Count Connected Land Regions on Launchpad and implement multi-source Rotting Oranges.',
          resources: [
            { type: 'problem', label: 'Count Connected Land Regions', refId: 'count-connected-regions' },
            {
              type: 'solutions',
              label: 'Solution Library: Graphs',
              refId: 'Graphs',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d74',
          orderIndex: 4,
          dayNumber: 74,
          title: 'Cycle Detection in Undirected & Directed Graphs',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Explain why undirected cycle detection tracks parent while directed cycle detection requires 3-color DFS states (unvisited, visiting, visited).',
          explanation:
            'Cycle detection differs sharply between undirected and directed graphs! In an undirected graph, every edge appears twice (u->v and v->u), so encountering a visited neighbor v is a cycle ONLY if v != parent. In a directed graph, a diamond shape (0->1->3 and 0->2->3) visits node 3 twice WITHOUT forming a cycle! Therefore directed DFS requires three states: 0 = unvisited, 1 = currently on the active recursion stack (gray), 2 = completely finished (black). A directed cycle exists iff an edge reaches a state-1 (gray) ancestor.',
          keyConcepts: [
            'Undirected DFS/BFS: cycle iff we see a visited neighbor v != parent',
            'Directed DFS 3-color rule: 0 = unvisited, 1 = on active path, 2 = finished',
            'Encountering state 2 (finished) in a directed graph is a cross/forward edge—NOT a cycle!',
            'Encountering state 1 (active) is a back edge—proves a directed cycle exists',
          ],
          examples: [
            {
              title: 'Three-Color Directed Cycle Detection',
              body: 'Distinguish harmless diamond merges (state 2) from true cycles (state 1).',
              language: 'cpp',
              code: `#include <vector>
using namespace std;

bool hasCycleDFS(int u, const vector<vector<int>>& adj, vector<int>& state) {
    state[u] = 1; // visiting (on current recursion stack)
    for (int v : adj[u]) {
        if (state[v] == 1) return true; // Back edge -> cycle
        if (state[v] == 0 && hasCycleDFS(v, adj, state)) return true;
    }
    state[u] = 2; // finished
    return false;
}

bool hasDirectedCycle(int n, const vector<vector<int>>& adj) {
    vector<int> state(n, 0);
    for (int i = 0; i < n; ++i) {
        if (state[i] == 0 && hasCycleDFS(i, adj, state)) return true;
    }
    return false;
}`,
              explanation:
                'On diamond 0->1->3, 0->2->3: when 2 checks 3, state[3] is already 2 (finished), NOT 1, so it returns false cleanly.',
            },
          ],
          practiceTask:
            'Trace hasDirectedCycle on both the acyclic diamond {0->1, 0->2, 1->3, 2->3} and the cycle {0->1, 1->2, 2->0}. Then write the undirected parent-tracking cycle detector.',
          commonMistakes: [
            'Using a simple 2-state visited boolean array for directed graphs, falsely flagging acyclic diamonds as cycles',
            'Forgetting to set state[u] = 2 before returning false',
            'Applying v != parent logic to directed graphs (fails on 2-node directed cycle 0->1->0? Actually needs 3-color for diamonds!)',
          ],
          quickRevision: [
            'Draw a 4-node directed acyclic graph where a 2-state visited array falsely reports a cycle.',
            'What do states 0, 1, and 2 represent in directed DFS cycle detection?',
            'In undirected cycle detection, why is seeing the immediate parent NOT a cycle?',
          ],
          completionTask:
            'Verify both directed and undirected cycle detectors on diamonds, self-loops, 2-cycles, and disconnected components.',
        },
        {
          id: 'lp-s01-d75',
          orderIndex: 5,
          dayNumber: 75,
          title: 'Topological Sort (Kahn’s BFS Algorithm)',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Order directed acyclic graph dependencies in O(V + E) time and detect circular dependencies simultaneously using in-degree counts.',
          explanation:
            'Whenever tasks have prerequisite edges (u -> v means u must happen before v), a valid linear ordering exists if and only if the graph is a Directed Acyclic Graph (DAG). Kahn’s algorithm builds that ordering cleanly with BFS: count indegree[v] for every node, push all nodes with indegree == 0 into a queue (no remaining prerequisites), pop u, append u to order, and decrement indegree[v] for each outgoing neighbor—enqueueing v the moment its indegree hits 0. If order.size() < n when the queue empties, a cycle trapped the remaining nodes!',
          keyConcepts: [
            'Edge direction matters: for prerequisite [course, prereq], add edge prereq -> course and increment indegree[course]',
            'Start queue with ALL vertices whose indegree == 0',
            'Valid topological ordering exists iff order.size() == n',
            'Runs in O(V + E) time and O(V + E) space without recursion stack limits',
          ],
          examples: [
            {
              title: 'Kahn’s Algorithm (Course Schedule Ordering)',
              body: 'Produce a valid prerequisite order or return empty vector if a cycle exists.',
              language: 'cpp',
              code: `#include <queue>
#include <vector>
using namespace std;

vector<int> topoSortKahn(int n, const vector<vector<int>>& adj) {
    vector<int> indeg(n, 0);
    for (int u = 0; u < n; ++u) {
        for (int v : adj[u]) ++indeg[v];
    }
    queue<int> q;
    for (int i = 0; i < n; ++i) {
        if (indeg[i] == 0) q.push(i);
    }

    vector<int> order;
    order.reserve(n);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indeg[v] == 0) q.push(v);
        }
    }
    return static_cast<int>(order.size()) == n ? order : vector<int>{};
}`,
              explanation:
                'Every node inside a cycle keeps at least one incoming dependency from another cycle member, so its indegree never drops to 0 and order.size() finishes strictly less than n.',
            },
          ],
          practiceTask:
            'Use topoSortKahn to solve Course Schedule II for n = 4 with prerequisites {{1,0},{2,0},{3,1},{3,2}} and verify a cyclic case {{1,0},{0,1}} returns empty {}.',
          commonMistakes: [
            'Reversing edge direction (adding course -> prereq) and outputting courses backwards',
            'Forgetting to check order.size() == n and returning a partial ordering when a cycle exists',
            'Using dfs postorder reverse without checking for cycles first',
          ],
          quickRevision: [
            'How does Kahn’s algorithm automatically detect a directed cycle?',
            'If course B requires course A, which vertex gets its indegree incremented?',
            'What if you need the lexicographically smallest topological order (hint: replace queue with min-heap!)?',
          ],
          completionTask:
            'Verify topoSortKahn on valid DAGs, disconnected graphs, and cyclic prerequisite inputs.',
        },
        {
          id: 'lp-s01-d76',
          orderIndex: 6,
          dayNumber: 76,
          title: 'Shortest Paths: Dijkstra’s Algorithm & Negative Weights',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Compute weighted single-source shortest paths in O((V + E) log V) using Dijkstra with lazy deletion, and know when Bellman-Ford is required.',
          explanation:
            'When edges carry non-negative weights, BFS no longer finds shortest paths because fewer hops can cost more weight. Dijkstra’s algorithm swaps the FIFO queue for a MIN-heap keyed by tentative distance (dist, node). Popping the closest unsettled vertex permanently finalizes its shortest distance—provided all edge weights are >= 0! Because C++ priority_queue lacks decrease-key, we push updated (newDist, v) pairs lazily and skip stale outdated entries right after popping via if (d != dist[u]) continue. If negative edges exist, Dijkstra breaks—switch to Bellman-Ford (O(V * E)) instead.',
          keyConcepts: [
            'Mandatory precondition: ALL edge weights >= 0 (negative edges invalidate greedy settlement)',
            'Lazy-deletion skip line: if (d != dist[u]) continue; prevents reprocessing obsolete heap entries',
            'Use long long and a large sentinel INF (e.g., 4e18) to avoid overflow during dist[u] + w',
            'Negative edges / negative-cycle detection -> Bellman-Ford (V - 1 relaxation rounds)',
          ],
          examples: [
            {
              title: 'Dijkstra’s Algorithm With Lazy Min-Heap Deletion',
              body: 'Compute shortest distances from src in a non-negative weighted graph.',
              language: 'cpp',
              code: `#include <functional>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

vector<long long> dijkstra(int n, const vector<vector<pair<int, int>>>& adj, int src) {
    constexpr long long INF = 4e18;
    vector<long long> dist(n, INF);
    using P = pair<long long, int>; // {distance, node}
    priority_queue<P, vector<P>, greater<P>> pq;

    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d != dist[u]) continue; // Skip stale entry

        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
              explanation:
                'Every time a shorter path to v is found, we push the tighter pair; the older larger pair stays in pq and is skipped immediately upon pop by if (d != dist[u]) continue.',
            },
          ],
          practiceTask:
            'Construct a 3-node graph with a negative edge where Dijkstra returns a wrong distance, then note how Bellman-Ford fixes it in V - 1 edge-relaxation sweeps.',
          commonMistakes: [
            'Omitting if (d != dist[u]) continue, degrading performance by re-expanding outdated nodes repeatedly',
            'Ordering pair as {node, dist} instead of {dist, node} so the min-heap sorts by vertex ID instead of distance!',
            'Initializing INF = INT_MAX and overflowing INT_MAX + w when relaxing edges',
          ],
          quickRevision: [
            'What happens in Dijkstra if you forget the stale-entry check d != dist[u]?',
            'Why must edge weights be non-negative for Dijkstra to be correct?',
            'Which algorithm handles negative edge weights and detects negative cycles?',
          ],
          completionTask:
            'Run dijkstra on a 5-node weighted graph and record your 3-node negative-weight counterexample.',
          refLessonId: 'guide-algo-dijkstra-s-algorithm',
          resources: [
            { type: 'lesson', label: "Dijkstra's Algorithm", refId: 'guide-algo-dijkstra-s-algorithm' },
            {
              type: 'lesson',
              label: 'Bellman–Ford Algorithm',
              refId: 'guide-algo-bellman-ford-algorithm',
            },
          ],
        },
        {
          id: 'lp-s01-d77',
          orderIndex: 7,
          dayNumber: 77,
          title: 'Disjoint Set Union (Union-Find) & Week 11 Review',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Track dynamic connectivity and Kruskal’s MST edges in nearly O(1) amortized time using path compression and union by size.',
          explanation:
            'Disjoint Set Union (DSU) maintains partitioned sets supporting two blazingly fast operations: find(x) (return representative root) and unite(a, b) (merge two sets). Combining path compression (parent[x] = find(parent[x]) flattens visited chains straight to the root) with union by size (attach the smaller tree under the larger root) gives amortized O(α(n)) time per operation—effectively constant (< 5 steps even for billions of nodes)! DSU powers dynamic component counting, undirected cycle detection (unite returns false if already connected), and Kruskal’s Minimum Spanning Tree.',
          keyConcepts: [
            'Path compression + union by size -> amortized O(α(n)) per operation',
            'unite(a, b) returns false when find(a) == find(b)—instantly flagging a cycle edge!',
            'Kruskal MST: sort edges by weight ASC, accept edge iff dsu.unite(u, v) succeeds, stop at n - 1 edges',
            'Week 11 checkpoint: adj list, BFS shortest path, DFS components, grids, 3-color cycle, Kahn, Dijkstra, DSU',
          ],
          examples: [
            {
              title: 'DSU With Path Compression & Union by Size',
              body: 'A reusable 25-line class ready for connectivity checks and Kruskal’s MST.',
              language: 'cpp',
              code: `#include <numeric>
#include <utility>
#include <vector>
using namespace std;

class DSU {
    vector<int> parent, sz;
public:
    explicit DSU(int n) : parent(n), sz(n, 1) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int x) {
        if (parent[x] == x) return x;
        return parent[x] = find(parent[x]);
    }
    bool unite(int a, int b) {
        a = find(a);
        b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        parent[b] = a;
        sz[a] += sz[b];
        return true;
    }
};`,
              explanation:
                'Returning false when a == b immediately reports redundant edges that would close a cycle, making Kruskal’s MST and Redundant Connection trivial.',
            },
          ],
          practiceTask:
            'Use DSU to implement kruskalMST(n, edges) returning minimum spanning tree weight (or -1 if disconnected, checking acceptedEdges == n - 1). Test on a 4-node connected graph and a disconnected one.',
          commonMistakes: [
            'Writing parent[b] = a without resolving roots a = find(a) and b = find(b) first',
            'Forgetting to add sz[a] += sz[b] when uniting trees',
            'Assuming Kruskal yields a spanning tree without verifying accepted == n - 1',
          ],
          quickRevision: [
            'What two optimizations bring DSU down to amortized O(α(n))?',
            'In Kruskal’s MST, how do you verify the graph was actually connected?',
            'What does dsu.unite(u, v) returning false signify?',
          ],
          completionTask:
            'Verify kruskalMST on both connected and disconnected graphs and complete your Module 11 pattern summary.',
          refLessonId: 'les-dsa-dsu',
          resources: [
            { type: 'lesson', label: 'Disjoint Set Union (Union-Find)', refId: 'les-dsa-dsu' },
            { type: 'lesson', label: "Kruskal's Algorithm", refId: 'guide-algo-kruskal-s-algorithm' },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m12',
      orderIndex: 12,
      title: 'Dynamic Programming Foundations',
      dayRange: 'Days 78–84',
      summary:
        'Turn brute-force recurrences into clean memoized and tabulated DP solutions: master 1D state transitions, House Robber, 0/1 Knapsack, unbounded Minimum Coin Change, 2D grids, Longest Common Subsequence, and Longest Increasing Subsequence.',
      estimatedMinutes: 420,
      assessmentNote:
        'Solve Minimum Coins for Target Sum on Launchpad and convert every DP recurrence from top-down memoization to bottom-up tabulation (plus space optimization where applicable).',
      lessons: [
        {
          id: 'lp-s01-d78',
          orderIndex: 1,
          dayNumber: 78,
          title: 'DP Mindset: State, Transition & Base Case (Memo to Tabulation)',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Define a DP state precisely in plain English, write its recurrence, memoize top-down, then translate to bottom-up iterative tabulation.',
          explanation:
            'Dynamic Programming is simply structured caching over overlapping subproblems with optimal substructure. Every DP solution rests on four explicit sentences written BEFORE typing code: (1) What does dp[state] mean? (2) What smaller states compute dp[state] (transition)? (3) What are the base cases? (4) In what order must states be filled so dependencies are already ready? Starting with top-down memoization matches natural recursion; converting to bottom-up tabulation removes call-stack overhead and often lets you compress space from O(n) down to O(1) using rolling variables.',
          keyConcepts: [
            'Always write the 4-part DP contract first: state meaning, transition, base case, evaluation order',
            'Memoization (top-down): computes only reachable states; Tabulation (bottom-up): zero stack overhead',
            'When dp[i] depends only on dp[i - 1] and dp[i - 2], replace the array with two variables for O(1) space',
            'Compare with greedy: DP evaluates ALL valid choices instead of committing greedily to one',
          ],
          examples: [
            {
              title: 'Min Cost Climbing Stairs: Bottom-Up & O(1) Space',
              body: 'Step 1 or 2 stairs at a time while minimizing total paid cost.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

int minCostStairs(const vector<int>& cost) {
    int n = static_cast<int>(cost.size());
    int prev2 = 0; // dp[i - 2]: min cost to reach step i - 2
    int prev1 = 0; // dp[i - 1]: min cost to reach step i - 1

    for (int i = 2; i <= n; ++i) {
        int cur = min(prev1 + cost[i - 1], prev2 + cost[i - 2]);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
              explanation:
                'Here dp[i] means the minimum cost to stand ON step i (with the roof at index n). Starting at step 0 or 1 is free, so prev2 = prev1 = 0, and each step chooses the cheaper jump from 1 or 2 steps below.',
            },
          ],
          practiceTask:
            'Write both the memoized and tabulated versions of Climbing Stairs (number of distinct ways to reach step n), then space-optimize it to two variables and verify for n = 1..6.',
          commonMistakes: [
            'Jumping into array indexing before clearly stating what dp[i] represents',
            'Initializing dp with 0 when 0 itself is a valid cached answer (use -1 for uncomputed memo states!)',
            'Off-by-one loop bounds between reaching step n - 1 vs roof n',
          ],
          quickRevision: [
            'What four questions define every Dynamic Programming solution?',
            'Why is -1 (or a separate flag) safer than 0 as the "uncomputed" sentinel in memoization?',
            'When can a 1D DP array safely compress down to O(1) variables?',
          ],
          completionTask:
            'Write the 4-part DP contract and verify memo, tabulated, and O(1)-space Climbing Stairs all agree.',
          refLessonId: 'les-dsa-dp',
          resources: [
            { type: 'lesson', label: 'Dynamic Programming: Memoization to Tabulation', refId: 'les-dsa-dp' },
            {
              type: 'lesson',
              label: 'Dynamic programming cheatsheet for coding interviews',
              refId: 'guide-guide-dynamic-programming-cheatsheet-for-coding-interviews',
            },
          ],
        },
        {
          id: 'lp-s01-d79',
          orderIndex: 2,
          dayNumber: 79,
          title: 'Take-or-Skip 1D DP: House Robber & Circular Variant',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Model non-adjacent selection constraints with take-or-skip transitions and break circular adjacency into two linear subproblems.',
          explanation:
            'House Robber captures the classic "take or skip" choice at index i: if you rob house i, you cannot rob i - 1 so you earn nums[i] + dp[i - 2]; if you skip house i, you carry forward dp[i - 1]. Taking max(skip, take) yields optimal loot in O(n) time and O(1) space. When houses form a circle (first and last are adjacent!), you cannot rob both house 0 and house n - 1—so simply solve two independent linear runs: max(robRange(0, n - 2), robRange(1, n - 1)), taking care to handle n == 1 separately!',
          keyConcepts: [
            'Transition: best = max(skip = prev1, take = prev2 + nums[i])',
            'Rolling update order: cur = max(prev1, prev2 + x); prev2 = prev1; prev1 = cur;',
            'Circular House Robber splits into [0..n-2] and [1..n-1] (guard n == 1 first!)',
            'Runs in O(n) time and O(1) auxiliary space',
          ],
          examples: [
            {
              title: 'Linear & Circular House Robber',
              body: 'Reuse one O(1)-space range helper for both linear and circular versions.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

long long robRange(const vector<int>& nums, int lo, int hi) {
    long long prev2 = 0, prev1 = 0;
    for (int i = lo; i <= hi; ++i) {
        long long cur = max(prev1, prev2 + nums[i]);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}

long long robCircular(const vector<int>& nums) {
    int n = static_cast<int>(nums.size());
    if (n == 0) return 0;
    if (n == 1) return nums[0];
    return max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1));
}`,
              explanation:
                'Because [0..n-2] excludes the last house and [1..n-1] excludes the first house, their union covers every valid subset where house 0 and house n - 1 are not both robbed.',
            },
          ],
          practiceTask:
            'Trace robRange({2, 7, 9, 3, 1}, 0, 4) (-> 12) and robCircular({2, 3, 2}) (-> 3). Explain why greedily robbing every other house fails on {2, 1, 1, 2}.',
          commonMistakes: [
            'Forgetting if (n == 1) return nums[0] in robCircular, passing empty ranges (0, -1) and (1, 0) returning 0',
            'Greedily picking even indices vs odd indices instead of DP (misses optimal gaps like index 0 + index 3 in {2, 1, 1, 2})',
            'Writing prev1 = cur before prev2 = prev1, losing the previous value',
          ],
          quickRevision: [
            'Give a 4-house example where max(evenSum, oddSum) fails compared to House Robber DP.',
            'Why does circular House Robber split cleanly into [0..n-2] and [1..n-1]?',
            'What happens in robCircular on a single-house input if the n == 1 guard is omitted?',
          ],
          completionTask:
            'Verify robRange and robCircular across {2,1,1,2}, {2,3,2}, and single-element {10}.',
          resources: [
            {
              type: 'solutions',
              label: 'Solution Library: Dynamic Programming',
              refId: 'Dynamic Programming',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d80',
          orderIndex: 3,
          dayNumber: 80,
          title: '0/1 Knapsack & Subset Sum DP',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Solve 0/1 Knapsack and Partition Equal Subset Sum using 2D tables and explain why 1D compression MUST iterate capacity backward.',
          explanation:
            'In 0/1 Knapsack, every item i may be taken AT MOST once within capacity W. Starting with 2D state dp[i][w] = max value using first i items with capacity w makes the recurrence transparent: skip gives dp[i - 1][w]; take (if wt[i] <= w) gives val[i] + dp[i - 1][w - wt[i]]. When compressing to a 1D array dp[w], you MUST sweep w BACKWARD from W down to wt[i]! Why? Sweeping forward overwrites dp[w - wt[i]] with row i values before you finish reading it, accidentally turning 0/1 Knapsack into Unbounded Knapsack (reusing the same item multiple times)!',
          keyConcepts: [
            '2D state: dp[i][w] reads strictly from previous row dp[i - 1]',
            '1D space-optimized 0/1 Knapsack loops capacity BACKWARD: for (int w = W; w >= wt; --w)',
            'Partition Equal Subset Sum reduces directly to Subset Sum targeting totalSum / 2 (reject odd totalSum!)',
            'Time O(n * W), compressed space O(W)',
          ],
          examples: [
            {
              title: '1D Space-Optimized 0/1 Knapsack',
              body: 'Iterate capacity backward so every item is considered at most once.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

int knapsack01(const vector<int>& wt, const vector<int>& val, int W) {
    vector<int> dp(W + 1, 0);
    for (size_t i = 0; i < wt.size(); ++i) {
        for (int w = W; w >= wt[i]; --w) { // BACKWARD for 0/1!
            dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
        }
    }
    return dp[W];
}`,
              explanation:
                'When updating dp[w] while descending from W to wt[i], dp[w - wt[i]] has NOT been touched yet in iteration i—so it still holds row i - 1’s exact value.',
            },
          ],
          practiceTask:
            'Implement canPartitionEqual(const vector<int>& nums) using a 1D boolean vector dp[target + 1] swept backward from target down to x. Test on {1, 5, 11, 5} (-> true) and {1, 2, 3, 5} (-> false).',
          commonMistakes: [
            'Sweeping capacity FORWARD (for w = wt; w <= W; ++w) in 0/1 Knapsack, accidentally allowing infinite reuse of the same item',
            'Forgetting to reject odd total sum before dividing by 2 in Partition Equal Subset Sum',
            'Skipping dp[0] = true initialization in Subset Sum boolean DP',
          ],
          quickRevision: [
            'What exact bug occurs if you loop w forward from wt to W in 1D 0/1 Knapsack?',
            'How does Partition Equal Subset Sum reduce to Subset Sum?',
            'State the time and compressed space complexity of 0/1 Knapsack.',
          ],
          completionTask:
            'Verify knapsack01 and canPartitionEqual on both test cases, plus trace why forward looping breaks canPartitionEqual({2}, target=4)!',
        },
        {
          id: 'lp-s01-d81',
          orderIndex: 4,
          dayNumber: 81,
          title: 'Unbounded Knapsack & Minimum Coins for Target Sum',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Solve Minimum Coins for Target Sum cleanly in O(amount * coins) time and contrast loop order for min-coins vs counting combinations/permutations.',
          explanation:
            'Unlike 0/1 Knapsack, Coin Change allows unlimited reuse of every denomination—making it Unbounded Knapsack! Define dp[a] = minimum number of coins required to form exact sum a, with base dp[0] = 0 and all other entries initialized to sentinel INF = amount + 1 (never INT_MAX, so dp[a - c] + 1 cannot overflow!). For every target sum a = 1..amount and coin c <= a, update dp[a] = min(dp[a], dp[a - c] + 1). If dp[amount] stays > amount, return -1 because the sum is unreachable.',
          keyConcepts: [
            'Initialize dp with sentinel INF = amount + 1 so INF + 1 never overflows 32-bit int',
            'Base case dp[0] = 0; unreachable amount returns -1 when dp[amount] > amount',
            'Unbounded 1D counting: coins OUTER + amount FORWARD counts COMBINATIONS; amount OUTER counts PERMUTATIONS',
            'Time complexity O(amount * |coins|), space O(amount)',
          ],
          examples: [
            {
              title: 'Minimum Coins for Target Sum (Bottom-Up DP)',
              body: 'Use overflow-free sentinel amount + 1 and handle unreachable targets cleanly.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

int minCoins(const vector<int>& coins, int amount) {
    const int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;

    for (int a = 1; a <= amount; ++a) {
        for (int c : coins) {
            if (c <= a) {
                dp[a] = min(dp[a], dp[a - c] + 1);
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
              explanation:
                'With coins = {1, 3, 4} and amount = 6, greedy wrongly picks 4+1+1 (3 coins), whereas DP computes dp[6] = min(dp[5]+1, dp[3]+1, dp[2]+1) = 2 (using 3+3).',
            },
          ],
          practiceTask:
            'Solve Minimum Coins for Target Sum on Launchpad. Then write countCoinWays(coins, amount) (unordered combinations) with coins in the OUTER loop and forward amount in the INNER loop, and test {1, 2, 5} for amount 5 (-> 4).',
          commonMistakes: [
            'Initializing dp to INT_MAX and computing dp[a - c] + 1, causing signed integer overflow wrap-around to INT_MIN!',
            'Swapping loops in Coin Change II (ways) and accidentally counting ordered permutations like 1+2 and 2+1 separately',
            'Returning INF instead of -1 when target amount cannot be formed',
          ],
          quickRevision: [
            'Why is INF = amount + 1 strictly better than INT_MAX in minCoins?',
            'In Coin Change II (counting ways), which loop order avoids double-counting permutations?',
            'What does minCoins({2}, 3) return?',
          ],
          completionTask:
            'Pass Minimum Coins for Target Sum on Launchpad and verify countCoinWays({1, 2, 5}, 5) returns 4.',
          resources: [
            { type: 'problem', label: 'Minimum Coins for Target Sum', refId: 'minimum-coins-for-sum' },
            {
              type: 'solutions',
              label: 'Solution Library: Dynamic Programming',
              refId: 'Dynamic Programming',
              note: 'Reference after attempting yourself',
            },
          ],
        },
        {
          id: 'lp-s01-d82',
          orderIndex: 5,
          dayNumber: 82,
          title: '2D Grid DP: Unique Paths & Minimum Path Sum',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Formulate 2D table transitions with explicit first-row/first-column initialization and compress to a single 1D rolling row.',
          explanation:
            'Grid DP applies whenever movement is strictly acyclic—typically only right (r, c + 1) or down (r + 1, c)—so cell (r, c) can only arrive from top (r - 1, c) or left (r, c - 1). Because row r reads exclusively from row r - 1 (same column) and row r (previous column), the entire R × C table compresses cleanly into one 1D row of length C: dp[c] = min(dp[c], dp[c - 1]) + grid[r][c]! Always handle obstacles separately by resetting dp[c] = 0 when a cell is blocked.',
          keyConcepts: [
            '2D grid DP requires DAG movement (e.g., right/down only); 4-direction movement requires Dijkstra/BFS instead!',
            'Base row/col in Min Path Sum accumulate prefix sums along top edge and left edge',
            '1D row compression cuts space from O(R * C) down to O(C)',
            'Obstacles reset dp[r][c] = 0 for Unique Paths II—even along the first row or column',
          ],
          examples: [
            {
              title: 'O(C)-Space Minimum Path Sum on a Grid',
              body: 'Compute minimum cost from top-left to bottom-right moving right or down.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

int minGridPathSum(const vector<vector<int>>& grid) {
    int rows = static_cast<int>(grid.size());
    int cols = static_cast<int>(grid[0].size());
    vector<int> dp(cols, 0);

    dp[0] = grid[0][0];
    for (int c = 1; c < cols; ++c) dp[c] = dp[c - 1] + grid[0][c];

    for (int r = 1; r < rows; ++r) {
        dp[0] += grid[r][0];
        for (int c = 1; c < cols; ++c) {
            dp[c] = min(dp[c], dp[c - 1]) + grid[r][c];
        }
    }
    return dp[cols - 1];
}`,
              explanation:
                'When the inner loop visits column c, dp[c] still holds the cell directly ABOVE (previous row), while dp[c - 1] already holds the cell directly to the LEFT (current row)!',
            },
          ],
          practiceTask:
            'Write uniquePathsWithObstacles(grid) handling obstacles along row 0, col 0, and even grid[0][0] == 1 (must return 0 immediately!).',
          commonMistakes: [
            'Applying grid DP when movement allows up/left/down/right (cycles break bottom-up evaluation order)',
            'Continuing to fill row 0 with 1s after hitting an obstacle at (0, k) in Unique Paths II',
            'Forgetting to update dp[0] += grid[r][0] at the start of each new row',
          ],
          quickRevision: [
            'Why does grid DP work for right/down movement but NOT arbitrary 4-direction movement?',
            'In minGridPathSum, what does dp[c] hold just before updating it on row r?',
            'What must uniquePathsWithObstacles return if the start cell or end cell is an obstacle?',
          ],
          completionTask:
            'Verify minGridPathSum on {{1,3,1},{1,5,1},{4,2,1}} (-> 7) and uniquePathsWithObstacles with blocked start/end/border cells.',
        },
        {
          id: 'lp-s01-d83',
          orderIndex: 6,
          dayNumber: 83,
          title: 'Two-String DP: Longest Common Subsequence & Edit Distance',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Build padded (m + 1) x (n + 1) DP tables comparing prefixes of two strings for LCS and Levenshtein Edit Distance.',
          explanation:
            'Whenever a problem compares two strings a and b, define dp[i][j] on their prefixes a[0..i-1] and b[0..j-1] using a padded (m + 1) × (n + 1) table—row 0 and column 0 cleanly encode empty-prefix base cases without messy ifs! In LCS: if a[i-1] == b[j-1], extend diagonal 1 + dp[i-1][j-1]; else take max(dp[i-1][j], dp[i][j-1]). In Edit Distance: matching chars cost 0 (dp[i-1][j-1]); mismatch takes 1 + min(replace, delete, insert).',
          keyConcepts: [
            'Use 1-indexed padded prefix table (m + 1) x (n + 1) so row 0 / col 0 represent empty prefixes',
            'LCS match: 1 + dp[i - 1][j - 1]; mismatch: max(dp[i - 1][j], dp[i][j - 1])',
            'Edit Distance base cases: dp[i][0] = i (delete all), dp[0][j] = j (insert all)',
            'Time O(m * n); compresses to O(min(m, n)) space with two rows',
          ],
          examples: [
            {
              title: 'Longest Common Subsequence (LCS)',
              body: 'Compare prefixes of a and b using a padded (m + 1) x (n + 1) DP table.',
              language: 'cpp',
              code: `#include <algorithm>
#include <string>
#include <vector>
using namespace std;

int longestCommonSubseq(const string& a, const string& b) {
    int m = static_cast<int>(a.size());
    int n = static_cast<int>(b.size());
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));

    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (a[i - 1] == b[j - 1]) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    return dp[m][n];
}`,
              explanation:
                'When a[i-1] == b[j-1], matching them simultaneously strictly beats skipping either character alone. Row 0 and col 0 stay 0 because an empty string shares length 0 with any prefix.',
            },
          ],
          practiceTask:
            'Implement editDistance(const string& a, const string& b) with insert, delete, and replace costing 1. Test on ("horse", "ros") (-> 3) and ("intention", "execution") (-> 5).',
          commonMistakes: [
            'Comparing a[i] == b[j] instead of a[i - 1] == b[j - 1] in a padded 1-indexed DP table',
            'Leaving dp[i][0] and dp[0][j] initialized to 0 in Edit Distance instead of i and j',
            'Confusing subsequence (non-contiguous allowed) with substring (must reset to 0 on mismatch!)',
          ],
          quickRevision: [
            'What single line change converts LCS (subsequence) into Longest Common Substring?',
            'In Edit Distance, what three neighbors correspond to replace, delete, and insert?',
            'Why do we pad the table to (m + 1) x (n + 1)?',
          ],
          completionTask:
            'Verify editDistance on both test pairs and practice reconstructing the actual LCS string by walking backward from dp[m][n].',
        },
        {
          id: 'lp-s01-d84',
          orderIndex: 7,
          dayNumber: 84,
          title: 'Longest Increasing Subsequence (O(n^2) & O(n log n)) & Week 12 Review',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Solve LIS via classic O(n^2) prefix DP and upgrade it to O(n log n) patience sorting with lower_bound.',
          explanation:
            'In O(n^2) DP, define dp[i] = length of the longest strictly increasing subsequence ENDING at index i; initialize to 1 and relax against every j < i with nums[j] < nums[i]. To break the O(n^2) barrier, maintain vector<int> tails where tails[k] holds the smallest possible ending value of any strictly increasing subsequence of length k + 1 seen so far. Because tails stays strictly sorted, finding lower_bound(tails, x) replaces the first >= x entry (or appends x if larger)—giving the exact LIS length in O(n log n)! (Remember: tails itself may not be a valid subsequence, only its LENGTH is exact.)',
          keyConcepts: [
            'O(n^2) DP state: dp[i] = best strictly increasing subsequence ENDING at i; final answer is max(dp)',
            'O(n log n) patience trick: tails[k] stores the smallest tail of length k + 1',
            'Use lower_bound for STRICTLY increasing (<); switch to upper_bound for non-decreasing (<=)',
            'Caveat: tails.size() equals exact LIS length, NOT necessarily the actual elements of the LIS',
          ],
          examples: [
            {
              title: 'O(n log n) LIS Length via lower_bound',
              body: 'Maintain minimal tail values for every achievable subsequence length.',
              language: 'cpp',
              code: `#include <algorithm>
#include <vector>
using namespace std;

int lengthOfLIS(const vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return static_cast<int>(tails.size());
}`,
              explanation:
                'Replacing a larger tail with a smaller value x of the same length never hurts future extensions—it only makes longer subsequences easier to form later.',
            },
          ],
          practiceTask:
            'Trace lengthOfLIS({10, 9, 2, 5, 3, 7, 101, 18}) noting the exact tails array after each element (and notice why the final tails contents may differ from a real subsequence!). Then review all 6 Module 12 DP archetypes.',
          commonMistakes: [
            'Returning dp[n - 1] instead of *max_element(dp.begin(), dp.end()) in O(n^2) LIS',
            'Using upper_bound instead of lower_bound for strictly increasing subsequences, allowing duplicates like {2, 2}',
            'Assuming the final tails vector itself is guaranteed to be a valid increasing subsequence in original order',
          ],
          quickRevision: [
            'What invariant does tails[k] satisfy in O(n log n) LIS?',
            'Why is returning tails.size() valid even though tails might not be a valid subsequence of nums?',
            'Which STL bound switches from strictly increasing to non-decreasing LIS?',
          ],
          completionTask:
            'Complete your trace on {10,9,2,5,3,7,101,18} and fill out a 1-page DP family cheat sheet (1D, take/skip, 0/1, unbounded, 2D grid, 2-string, LIS).',
          resources: [
            { type: 'lesson', label: 'Dynamic Programming: Memoization to Tabulation', refId: 'les-dsa-dp' },
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
          ],
        },
      ],
    },
    {
      id: 'lp-s01-m13',
      orderIndex: 13,
      title: 'Mixed Revision, Timed Practice & Mock Interviews',
      dayRange: 'Days 85–90',
      summary:
        'Convert topic-by-topic knowledge into interview-ready pattern recognition under realistic time pressure through mixed sets, structured dry runs, bug-hunting checklists, and three timed mock-interview simulations.',
      estimatedMinutes: 360,
      assessmentNote:
        'Complete all three mock-interview sessions within 45 minutes each, articulating brute force, invariant, edge cases, and complexity clearly, and write a candid post-mortem for every missed edge case.',
      lessons: [
        {
          id: 'lp-s01-d85',
          orderIndex: 1,
          dayNumber: 85,
          title: 'Constraint-to-Pattern Recognition Drill',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Rapidly map unlabeled problem statements and input constraints to candidate algorithmic patterns in under 2 minutes.',
          explanation:
            'During Modules 1–12 you always knew the week’s topic label before reading a problem—a luxury real interviews remove! Today trains cold pattern recognition: scan the statement for structural clues (sorted/monotonic -> binary search; contiguous subarray -> sliding window or prefix sum + hash; nested matching / nearest greater -> stack / monotonic stack; shortest unweighted path -> BFS; dynamic connectivity -> DSU; "minimize max" -> binary search on answer; overlapping optimal choices -> DP). Practice stating your candidate pattern AND ruling out one tempting wrong pattern before writing a line of code.',
          keyConcepts: [
            'Stop relying on chapter titles—always diagnose from input structure, goal wording, and n constraints',
            'List at least two candidate approaches, then compare time/space trade-offs aloud',
            'Rule out wrong shortcuts fast (e.g., negatives break sliding window; non-canonical coins break greedy)',
            'Aim to pick the correct algorithmic family within 90 seconds of reading a problem',
          ],
          examples: [
            {
              title: 'Quick Pattern-Selector Decision Map',
              body: 'A compact C++ comment-style mental table mapping problem triggers to templates.',
              language: 'cpp',
              code: `// Trigger -> Primary Template -> Trap to Watch
// 1. Subarray sum == K (with negatives) -> Prefix Sum + Hash Map -> Don't use sliding window!
// 2. Smallest feasible cap/speed/days    -> Binary Search on Answer -> Verify monotonicity!
// 3. Nearest greater/smaller element     -> Monotonic Stack         -> Store indices, not values!
// 4. Shortest path, unit weights         -> BFS                     -> Mark visited on enqueue!
// 5. Weighted shortest path, w >= 0      -> Dijkstra + min-heap     -> Skip stale d != dist[u]!
// 6. All combinations / subsets (n<=20)  -> Backtracking            -> Undo push/mark on return!
// 7. Count ways / min cost w/ reuse      -> Unbounded DP            -> Use INF = amount + 1!`,
              explanation:
                'Keeping this 7-line checklist sharp in active memory replaces blank-screen panic with methodical diagnosis.',
            },
          ],
          practiceTask:
            'Take 6 mixed Launchpad problems from earlier modules (shuffled order without looking at tags): spend 2 minutes per problem writing ONLY (1) chosen pattern, (2) why a tempting alternative fails, and (3) expected Big-O time/space.',
          commonMistakes: [
            'Jumping straight to typing before checking whether negative values or duplicates break your favorite template',
            'Over-engineering a complex DP when a 10-line greedy or two-pointer invariant works cleanly',
            'Skipping explicit time/space estimates before committing to an implementation',
          ],
          quickRevision: [
            'Which single clue immediately separates "sliding window" from "prefix sum + hash map" for subarray sum?',
            'What wording in a prompt strongly signals "binary search on the answer"?',
            'Why should you practice unlabeled mixed problems rather than repeating single-topic blocks forever?',
          ],
          completionTask:
            'Finish the 6-problem cold classification drill and verify your pattern choices against your Launchpad notes.',
          refLessonId: 'les-pl-framework',
          resources: [
            { type: 'lesson', label: '5-Step Live Coding Interview Framework', refId: 'les-pl-framework' },
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
          ],
        },
        {
          id: 'lp-s01-d86',
          orderIndex: 2,
          dayNumber: 86,
          title: 'Mixed Timed Set 1: Arrays, Windows & Binary Search',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Solve two linear/logarithmic core problems end-to-end inside a strict 45-minute window plus a 15-minute edge-case review.',
          explanation:
            'Speed without accuracy fails tests, while slow perfection runs out of clock. Structure a 45-minute coding block deliberately: spend 5 minutes clarifying constraints and edge cases, 5 minutes writing pseudocode/invariant, 25 minutes coding cleanly across both problems, and 10 minutes manually tracing tricky cases (empty, 1-element, all-negative, duplicates, overflow). Never submit the instant code compiles—simulate your own adversarial test suite first to build rock-solid self-verification habits.',
          keyConcepts: [
            'Time budget for 2 problems in 45 min: ~18 min Problem A, ~22 min Problem B, ~5 min buffer/trace',
            'Always test boundary cases: n = 0/1, all equal, strictly sorted, reverse sorted, extreme int bounds',
            'Write clean helper names so bugs jump off the screen during manual walkthroughs',
            'Log exact minutes spent reading, coding, and debugging to spot personal bottlenecks',
          ],
          examples: [
            {
              title: 'Adversarial Edge-Case Harness for Self-Testing',
              body: 'A quick inline assertion test template you can run in 30 seconds after any timed drill.',
              language: 'cpp',
              code: `#include <cassert>
#include <vector>
using namespace std;

// Example harness pattern after coding your solver:
void runSelfChecks(int (*maxSub)(const vector<int>&)) {
    assert(maxSub({-5}) == -5);              // single negative
    assert(maxSub({-8, -3, -10}) == -3);     // all negative
    assert(maxSub({1, 2, 3}) == 6);          // all positive
    assert(maxSub({0, 0, 0}) == 0);          // all zero
    assert(maxSub({-2, 1, -3, 4, -1, 2, 1}) == 6); // mixed peak
}`,
              explanation:
                'Designing five sharp assertions targeting single-element, all-negative, monotonic, duplicate, and mixed cases catches the vast majority of hidden grading failures.',
            },
          ],
          practiceTask:
            'Start a 45-minute timer and re-solve from blank files: (1) Search in a Rotated Sorted Array, (2) Longest Substring Without Repeating Characters, and (3) Pair Sum Indices (bonus if time remains). Spend the final 15 minutes reviewing any bugs.',
          commonMistakes: [
            'Skipping edge-case checks on rotated arrays of size 1 or 2 like {3, 1}',
            'Spending 35 minutes polishing the first problem and rushing the second without dry-running',
            'Peeking at old submissions the moment you hesitate instead of reasoning from invariants',
          ],
          quickRevision: [
            'List 5 standard boundary inputs to test on almost every array/string problem.',
            'What invariant distinguishes inclusive [lo, hi] from half-open [lo, hi) binary search?',
            'How did your actual time split compare to your planned 45-minute budget?',
          ],
          completionTask:
            'Complete Timed Set 1 under the clock, record your exact finish time and bugs caught, and log one speed improvement for Set 2.',
          resources: [
            { type: 'problem', label: 'Search in a Rotated Sorted Array', refId: 'search-rotated-array' },
            {
              type: 'problem',
              label: 'Longest Substring Without Repeating Characters',
              refId: 'longest-substring-unique-chars',
            },
            { type: 'problem', label: 'Pair Sum Indices', refId: 'pair-sum-indices' },
          ],
        },
        {
          id: 'lp-s01-d87',
          orderIndex: 3,
          dayNumber: 87,
          title: 'Mixed Timed Set 2: Structures, Trees, Graphs & DP',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Switch smoothly across linked pointers, tree BFS, graph flood fill, and bottom-up DP inside a single timed assessment block.',
          explanation:
            'Context-switching between completely different data structures mimics real online assessments better than single-topic drills. Moving from pointer manipulation (cycle detection) straight into BFS level snapshots, grid flood fill, and Coin Change DP tests whether your mental templates are truly internalized. Notice which structure caused the longest pause—usually null checks, direction arrays, or sentinel overflow—and add that exact item to your pre-flight debugging checklist.',
          keyConcepts: [
            'Pointer check: guard ptr != nullptr before every -> access and check slow/fast move order',
            'BFS check: snapshot queue size for level grouping; mark visited ON PUSH for graphs/grids',
            'DP check: write state definition comment first; pick overflow-safe INF = amount + 1',
            'Treat every missed test case as valuable signal about a specific gap to patch',
          ],
          examples: [
            {
              title: 'Pre-Submission 60-Second Bug Scan',
              body: 'Four fast checks that routinely rescue timed submissions right before hitting Submit.',
              language: 'cpp',
              code: `// 60-Second Pre-Submit Bug Audit:
// [1] Types: Could sums, products, or prefix totals overflow 32-bit int? -> long long
// [2] Bounds: Are 0-indexed / 1-indexed edges, empty inputs, and k == 0/n guarded?
// [3] Init: Are max trackers initialized to nums[0]/LLONG_MIN (not 0)? INF overflow-safe?
// [4] State: Did BFS mark visited at push? Did backtracking pop/unmark? Did DP loop right way?`,
              explanation:
                'Running this structured 4-point scan takes less than one minute and catches the highest-frequency careless mistakes across DSA rounds.',
            },
          ],
          practiceTask:
            'Set a 50-minute timer and solve from scratch: (1) Binary Tree Level Order Traversal, (2) Count Connected Land Regions, and (3) Minimum Coins for Target Sum. Spend 10 minutes completing the 4-point bug audit.',
          commonMistakes: [
            'Using INT_MAX in Coin Change DP and hitting signed overflow on + 1',
            'Forgetting to freeze q.size() inside level-order BFS when pushing children',
            'Not checking grid bounds before reading grid[nr][nc]',
          ],
          quickRevision: [
            'Which of the three problems took the most thinking time today, and why?',
            'Recite the 4 items of the 60-Second Pre-Submit Bug Audit from memory.',
            'What sentinel value protects Coin Change from overflow?',
          ],
          completionTask:
            'Complete Timed Set 2 and log the specific line you caught (or would have missed) during your 60-second audit.',
          resources: [
            { type: 'problem', label: 'Binary Tree Level Order Traversal', refId: 'binary-tree-level-order' },
            { type: 'problem', label: 'Count Connected Land Regions', refId: 'count-connected-regions' },
            { type: 'problem', label: 'Minimum Coins for Target Sum', refId: 'minimum-coins-for-sum' },
          ],
        },
        {
          id: 'lp-s01-d88',
          orderIndex: 4,
          dayNumber: 88,
          title: 'Mock Interview 1: Communication & Live Problem Solving',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective:
            'Simulate a full 45-minute technical interview out loud using the 5-step framework: clarify, plan brute force, optimize, code cleanly, and dry-run.',
          explanation:
            'Strong interviewers evaluate HOW you think and communicate, not just whether your final code passes silently. Practice narrating your trade-offs aloud (or writing them as if speaking to an interviewer): confirm input size, value range, duplicates, and return format on empty input; briefly describe the brute-force baseline and its complexity; explain the exact data structure or invariant that removes repeated work; write modular, readable C++ with meaningful variable names; and walk a small non-trivial test case line by line with real variable values.',
          keyConcepts: [
            'Ask 3 sharp clarifying questions before coding (bounds/types, duplicates/negatives, empty/tie-break)',
            'State brute force in 30 seconds before optimizing—it proves correctness grounding',
            'Speak while coding only to explain structure/invariants, pausing if deep logic requires focus',
            'Walk through your code using real variable values (not by reading syntax aloud verbatim)',
          ],
          examples: [
            {
              title: 'Concise Complexity & Dry-Run Narration Script',
              body: 'Model how to present Kth Largest Element cleanly inside a live interview.',
              language: 'cpp',
              code: `// Sample Interviewer Summary:
// "Brute force sorts the array in O(n log n) time. Since we only need the kth largest,
//  I can maintain a min-heap capped at size k. Every element enters once; whenever size
//  exceeds k I evict the smallest, so after one pass the heap top is the kth largest.
//  Time: O(n log k), Space: O(k). Edge cases: k == 1, k == n, duplicates like {5,5,4}.
//  Follow-up: if all data fits in RAM and k ~ n/2, randomized Quickselect averages O(n)."`,
              explanation:
                'This 5-sentence explanation hits brute force, optimization, invariant, complexity, edge cases, AND a proactive follow-up trade-off.',
            },
          ],
          practiceTask:
            'Run a 45-minute Mock Interview 1 (solo aloud or with a peer) covering: (1) Balanced Brackets Validator (warm-up) and (2) Kth Largest Element + Merge Overlapping Intervals. Score yourself 1–5 on clarity, edge cases, bug-free first draft, and complexity explanation.',
          commonMistakes: [
            'Coding in complete silence for 15 minutes so an interviewer cannot follow or gently redirect you',
            'Declaring "done!" before tracing even one sample input by hand',
            'Guessing an unverified Big-O complexity instead of counting loops, pushes/pops, and stack depth',
          ],
          quickRevision: [
            'Name 3 high-value clarifying questions to ask at the start of any coding interview.',
            'What is the difference between reading code aloud vs dry-running variable state aloud?',
            'Which communication score (1–5) was lowest in Mock 1?',
          ],
          completionTask:
            'Complete Mock Interview 1 and save a 6-line scorecard recording your scores and one specific communication habit to improve tomorrow.',
          refLessonId: 'les-pl-framework',
          resources: [
            { type: 'lesson', label: '5-Step Live Coding Interview Framework', refId: 'les-pl-framework' },
            { type: 'problem', label: 'Balanced Brackets Validator', refId: 'balanced-brackets-validator' },
            { type: 'problem', label: 'Kth Largest Element', refId: 'kth-largest-element' },
            { type: 'problem', label: 'Merge Overlapping Intervals', refId: 'merge-overlapping-intervals' },
          ],
        },
        {
          id: 'lp-s01-d89',
          orderIndex: 5,
          dayNumber: 89,
          title: 'Mock Interview 2: Debugging, Trade-Offs & Follow-Up Questions',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective:
            'Practice responding calmly to mid-interview constraint changes—such as tighter memory budgets, duplicate values, streaming inputs, or negative edges.',
          explanation:
            'After your first working solution, interviewers frequently twist a constraint to test real engineering depth: "What if the array won’t fit in memory?" "What if elements can be negative?" "What if duplicates are allowed?" "Can you do it in O(1) extra space?" Practicing those pivots ahead of time turns surprise follow-ups into predictable strengths. Today’s mock pairs optimization problems with explicit follow-up defenses so you articulate exact time/space trade-offs smoothly.',
          keyConcepts: [
            'Memory-constrained twist -> streaming min-heap, external sort, or O(1) space two-pointer/Floyd algorithm',
            'Negative-number twist -> replace sliding window with prefix sum + hash, or Dijkstra with Bellman-Ford',
            'Duplicate-value twist -> revisit strict weak ordering, rotated binary search fallback, or sibling skipping',
            'Scale twist (n = 10^7, 100 queries) -> amortize preprocessing via prefix sums, Trie, or DSU',
          ],
          examples: [
            {
              title: 'Follow-Up Pivot Matrix Across Classic Problems',
              body: 'Prepare crisp 1-sentence answers for common interviewer constraint shifts.',
              language: 'cpp',
              code: `// Original Problem              -> Twist Constraint                 -> Pivot Answer
// Pair Sum Indices (unsorted)   -> Already sorted, O(1) space?      -> Opposite-ends two pointers
// Detect Cycle in Linked List   -> Return exact cycle start node?   -> Reset pointer to head, walk 1x
// Generate Power Set (distinct) -> Input contains duplicates?       -> Sort + skip j > start dupes
// Maximum Non-Overlapping Mtgs  -> Need min rooms for ALL meetings? -> Sweep line (-1 before +1)
// Shortest Path (BFS)           -> Non-negative weighted edges?     -> Switch queue to min-heap Dijkstra`,
              explanation:
                'Every twist maps directly to a concrete pattern shift already built across Modules 1–12.',
            },
          ],
          practiceTask:
            'Run a 45-minute Mock Interview 2 solving: (1) Maximum Subarray Sum (follow-up: return indices + handle circular array idea), (2) Detect Cycle in Linked List (follow-up: return cycle start node), and (3) Implement Prefix Tree (Trie) (follow-up: memory optimization discussion).',
          commonMistakes: [
            'Panicking or scrapping a valid working solution prematurely when asked "Can we optimize space?"',
            'Hand-waving follow-ups with buzzwords instead of explaining concrete complexity changes',
            'Forgetting to pause and confirm whether the follow-up is coding or discussion-only',
          ],
          quickRevision: [
            'How does your answer pivot if Pair Sum input arrives sorted with O(1) extra space required?',
            'What happens to a circular Maximum Subarray Sum (hint: max(normalKadane, totalSum - minKadane))?',
            'What edge case breaks circular Kadane when EVERY element is negative?',
          ],
          completionTask:
            'Complete Mock Interview 2, write concise answers to all three follow-ups, and verify your circular-Kadane all-negative guard.',
          resources: [
            { type: 'problem', label: 'Maximum Subarray Sum', refId: 'maximum-subarray-sum' },
            { type: 'problem', label: 'Detect Cycle in Linked List', refId: 'linked-list-cycle-detection' },
            { type: 'problem', label: 'Implement Prefix Tree (Trie)', refId: 'implement-prefix-tree' },
          ],
        },
        {
          id: 'lp-s01-d90',
          orderIndex: 6,
          dayNumber: 90,
          title: 'Final Capstone Check, Mistake Log & Sustaining Mastery',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective:
            'Complete your final mixed mock capstone, audit your 90-day mistake log, and build a sustainable 30-minute maintenance routine.',
          explanation:
            'Finishing 90 days of structured practice is a massive milestone—yet retention comes from spaced repetition rather than cramming once and stopping. Today completes your final check across remaining core problems (power set, activity selection, single unique element) and audits your personal mistake log: every recurring bug (off-by-one, comparator polarity, overflow, missing base case) becomes a permanent item you scan before future assessments. Plan a lightweight ongoing rhythm of 3–4 mixed problems per week plus revisiting weak modules every fortnight to keep every pattern razor-sharp.',
          keyConcepts: [
            'Distill your 90-day notes into a 2-page personal Pattern & Pitfall Playbook',
            'Identify your top 3 weakest algorithmic families and schedule targeted weekly refreshers',
            'Maintain readiness with 3–4 timed mixed problems weekly rather than marathon cramming',
            'Track progress honestly: problem-solving skill grows through deliberate iteration, debugging, and reflection',
          ],
          examples: [
            {
              title: 'Sustainable Weekly DSA Maintenance Plan',
              body: 'A realistic post-90-day schedule that keeps fundamentals sharp alongside projects and interviews.',
              language: 'cpp',
              code: `// Post-90-Day Weekly Rhythm (~3 hours total/week):
// Mon (40m): 1 Graph or DP mixed problem (timed, no hints)
// Wed (40m): 1 Tree / Heap / Backtracking problem + write complexity proof
// Fri (40m): 1 Array / Window / Binary Search speed drill (aim < 20m w/ tests)
// Sun (60m): Review mistake log + re-solve 1 problem from 3 weeks ago from blank file`,
              explanation:
                'Short, consistent spaced-repetition touches preserve recall far better than letting weeks pass idle and re-studying from scratch.',
            },
          ],
          practiceTask:
            'Run a final 45-minute Capstone check solving: (1) Find Single Unique Element, (2) Generate Power Set, and (3) Maximum Non-Overlapping Meetings. Spend 15 minutes assembling your 2-page Pattern & Pitfall Playbook and checking off all 15 Launchpad DSA problems.',
          commonMistakes: [
            'Stopping practice completely right after Day 90 and losing hard-earned pattern recall over the next month',
            'Keeping messy scattered code snippets instead of a crisp 2-page pitfall checklist you will actually re-read',
            'Ignoring weak spots (often Graphs or DP) and only re-solving comfortable array problems',
          ],
          quickRevision: [
            'List your top 3 strongest patterns and top 2 areas needing extra spaced repetition.',
            'Verify all 15 core Launchpad DSA problems are marked solved independently.',
            'Which recurring bug appeared most often in your 90-day notes—and what exact guard prevents it?',
          ],
          completionTask:
            'Complete your final Capstone check, finish your 2-page Pattern & Pitfall Playbook, and lock in your weekly maintenance schedule. Congratulations on finishing DSA in 90 Days!',
          resources: [
            { type: 'problem', label: 'Find Single Unique Element', refId: 'find-single-unique-element' },
            { type: 'problem', label: 'Generate Power Set', refId: 'generate-power-set' },
            {
              type: 'problem',
              label: 'Maximum Non-Overlapping Meetings',
              refId: 'maximum-non-overlapping-meetings',
            },
            { type: 'sheet', label: 'Launchpad Core DSA Track', refId: 'sheet-launchpad-core' },
            { type: 'sheet', label: 'Launchpad Interview Essentials', refId: 'sheet-launchpad-interview' },
          ],
        },
      ],
    },
  ],
};
