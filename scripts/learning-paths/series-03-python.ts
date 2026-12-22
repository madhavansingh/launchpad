import type { LearningPathSeed } from './types';

export const SERIES_03_PYTHON: LearningPathSeed = {
  id: 'path-python-45',
  slug: 'python-for-placements',
  seriesNumber: 3,
  title: 'Python for Placements',
  shortTitle: 'Python (45 Days)',
  category: 'Programming',
  badge: '45-Day Track',
  description:
    'A structured 45-day Python curriculum taking you from interpreter basics and core syntax through OOP, standard-library collections, recursion, file and exception handling, and placement-style algorithmic problem solving.',
  overview:
    'This track builds reliable Python fluency tailored for technical assessments and software engineering interviews. Rather than skimming syntax, every day teaches why Python behaves the way it does—object references, mutability, hashing, recursion frames, lazy iteration, and standard-library performance—so you avoid subtle runtime bugs and write clean, idiomatic code under time pressure. By Day 45 you will have built reusable OOP and data-structure components, practiced core interview patterns with Launchpad problems, and completed a timed readiness review.',
  durationDays: 45,
  estimatedHours: 40,
  level: 'Beginner to Intermediate',
  language: 'Python',
  isDayByDay: true,
  prerequisites: [
    'Basic comfort using a terminal or code editor to create and run files',
    'High-school algebra and logical reasoning (no prior Python experience required)',
    'Willingness to type, run, and debug every example instead of reading passively',
  ],
  learningObjectives: [
    'Write clean, PEP 8–friendly Python using variables, data types, control flow, and functions accurately',
    'Choose the right built-in container (list, tuple, dict, set, deque, heap) based on mutability and Big-O complexity',
    'Reason about Python object identity, shallow vs deep copies, LEGB scoping, closures, and recursion call stacks',
    'Handle files, structured JSON/CSV data, exceptions, and object-oriented designs with dataclasses and ABCs',
    'Solve classic array, string, stack, linked-list, tree, graph, interval, and DP interview problems idiomatically in Python',
  ],
  expectedOutcomes: [
    'A personal toolkit of tested Python templates for fast I/O, hashing, sliding window, BFS/DFS, heaps, and backtracking',
    'Sharper debugging instincts covering mutable defaults, off-by-one slices, recursion limits, and floating-point precision',
    'Confidence structuring timed coding-round solutions with explicit edge-case handling and complexity explanations',
  ],
  completionCriteria: [
    'Complete all 45 daily lessons and verify each day’s completion checkpoint locally',
    'Solve the linked Launchpad DSA practice problems in Python without copying reference solutions',
    'Finish the Day 45 timed readiness assessment and document every mistake in a short error log',
  ],
  targetRoles: [
    'Software Development Engineer (Entry / Intern)',
    'Python Backend Developer',
    'Data Analyst / Data Engineer Intern',
    'QA Automation & SDET Roles',
  ],
  targetGoals: [
    'Campus & off-campus coding rounds in Python',
    'Strong foundation before moving into DSA or AI/ML tracks',
    'Fluency in Python idioms, OOP, and standard-library modules',
  ],
  recommendedOrder: 3,
  featured: true,
  modules: [
    {
      id: 'mod-s03-01',
      orderIndex: 1,
      title: 'Setup & Syntax',
      dayRange: 'Days 1–2',
      summary:
        'Understand how CPython executes source files, configure a clean Python 3 environment, and master indentation-based syntax and fast standard I/O.',
      estimatedMinutes: 90,
      assessmentNote:
        'Run both scripts from the terminal and verify exact whitespace-trimmed stdout against sample inputs.',
      lessons: [
        {
          id: 'lp-s03-d01',
          orderIndex: 1,
          dayNumber: 1,
          title: 'Python Runtime, Interpreter Execution & First Script',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Explain how CPython compiles source code to bytecode before executing it on the Python Virtual Machine, and run scripts cleanly inside a virtual environment.',
          explanation:
            'Python is commonly called an interpreted language, yet CPython actually performs two steps: it compiles your `.py` source into platform-independent bytecode (`.pyc` files inside `__pycache__`), and then executes those bytecode instructions on the Python Virtual Machine (PVM). Understanding that flow explains why syntax errors appear before any line runs, whereas runtime exceptions such as `ZeroDivisionError` happen only when execution reaches the faulty instruction. Using `python3 -m venv` isolates project dependencies from the operating system interpreter so package upgrades never break older coursework. Finally, guarding entry-point logic inside `if __name__ == "__main__":` lets the same file act both as a runnable script and as a safely importable module during automated testing.',
          keyConcepts: [
            'Two-stage CPython pipeline: source → bytecode → PVM execution',
            'Syntax errors (compile stage) vs runtime exceptions (execution stage)',
            'Virtual environments via `python3 -m venv .venv` for clean dependency isolation',
            'Module entry guard `if __name__ == "__main__":` for testable scripts',
          ],
          examples: [
            {
              title: 'Inspecting compiled bytecode and using a module guard',
              body: 'A minimal script that reports runtime version details and demonstrates how `dis` reveals the instructions CPython generates.',
              code: `import dis
import sys


def greet(name: str) -> str:
    return f"Hello, {name}!"


if __name__ == "__main__":
    print(f"Python {sys.version_info.major}.{sys.version_info.minor}")
    print(greet("Launchpad"))
    dis.dis(greet)`,
              language: 'python',
              explanation:
                'When run directly, `__name__` equals `"__main__"`, so `greet` executes and `dis.dis` prints stack-machine instructions such as `LOAD_FAST` and `BUILD_STRING`. If another file imports `greet`, the guarded block stays silent.',
            },
          ],
          practiceTask:
            'Create a virtual environment, verify `python3 --version`, write `hello_runtime.py` with two pure helper functions and a `__main__` block, run it from the terminal, and inspect the bytecode of one helper using `dis.dis`.',
          commonMistakes: [
            'Running `python` instead of `python3` on systems where multiple versions exist, causing unexpected syntax errors.',
            'Putting top-level `input()` or `print()` calls outside `if __name__ == "__main__":`, which breaks imports in test harnesses.',
            'Installing packages globally without activating `.venv`, creating version conflicts across projects.',
          ],
          quickRevision: [
            'Why can a syntax error on line 20 prevent line 1 from printing?',
            'What value does `__name__` hold when a file is imported versus executed directly?',
            'Why does CPython store `.pyc` files inside `__pycache__`?',
          ],
          completionTask:
            'Successfully run `hello_runtime.py` inside an active virtual environment and confirm importing one of its functions from `python3 -c` produces no extra console output.',
          sandboxNote:
            'Use Python 3.10+ locally so modern type hints and structural pattern matching work consistently.',
          resources: [
            {
              type: 'lesson',
              label: 'Python Problem-Solving Idioms',
              refId: 'les-lang-python',
              note: 'Skim the runtime overview and bookmark this reference for later modules.',
            },
          ],
          refLessonId: 'les-lang-python',
        },
        {
          id: 'lp-s03-d02',
          orderIndex: 2,
          dayNumber: 2,
          title: 'Clean Syntax, Indentation, Comments & Standard I/O',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Format readable Python blocks with consistent 4-space indentation and handle multi-line competitive/placement standard input cleanly.',
          explanation:
            'Unlike brace-delimited languages such as C++ or Java, Python defines lexical blocks strictly through indentation after a trailing colon (`:`). Mixing tabs and spaces triggers `TabError`, so standardizing on four spaces per indent level is a non-negotiable habit. Online coding assessments often pass integers, space-separated lists, and trailing blank lines over standard input (`stdin`). While `input()` is friendly for small datasets, `sys.stdin.read().split()` or `sys.stdin.readline()` avoids per-line prompt overhead when reading tens of thousands of tokens. Pairing clean input parsing with `print(*items, sep=" ")` produces exact formatting without manual trailing-space bugs.',
          keyConcepts: [
            'Significant whitespace: 4 spaces per block, colons start suites',
            'PEP 8 naming conventions (`snake_case` functions/vars, `PascalCase` classes, `UPPER_SNAKE` constants)',
            'Token-based fast input parsing via `sys.stdin.read().split()`',
            'Output formatting with `sep`, `end`, and argument unpacking `print(*seq)`',
          ],
          examples: [
            {
              title: 'Fast multi-case input reader for coding rounds',
              body: 'Reading `n` followed by `n` integers safely even if numbers wrap across multiple lines.',
              code: `import sys


def parse_and_summarize(raw_text: str) -> str:
    tokens = raw_text.split()
    if not tokens:
        return "0 0"
    n = int(tokens[0])
    values = [int(x) for x in tokens[1 : 1 + n]]
    return f"{n} {sum(values)}"


if __name__ == "__main__":
    # Works for piped stdin: printf "4\\n10 20\\n30 40\\n" | python3 script.py
    data = sys.stdin.read()
    print(parse_and_summarize(data))`,
              language: 'python',
              explanation:
                '`raw_text.split()` handles spaces, tabs, and newlines uniformly, preventing crashes when test cases wrap a single array onto two lines.',
            },
          ],
          practiceTask:
            'Write a script that reads `T` test cases from stdin, where each case gives `name score1 score2 score3`, and prints each student’s name and average rounded to two decimals separated by ` | `.',
          commonMistakes: [
            'Calling `input().split(" ")` instead of `input().split()`, which creates empty string tokens when double spaces appear.',
            'Forgetting that `input()` always returns a `str`, causing `"10" + "20"` to concatenate as `"1020"`.',
            'Mixing tabs and spaces inside the same file after copying code from a rich-text editor.',
          ],
          quickRevision: [
            'What is the difference between `s.split()` and `s.split(" ")` on `"1  2\\n"`?',
            'How do `sep` and `end` change the output of `print(1, 2, 3)`?',
            'Which naming style does PEP 8 recommend for constants vs classes?',
          ],
          completionTask:
            'Pipe a multi-line sample input containing extra spaces and blank lines into your script and confirm clean output with zero `ValueError` exceptions.',
        },
      ],
    },
    {
      id: 'mod-s03-02',
      orderIndex: 2,
      title: 'Variables & Data Types',
      dayRange: 'Days 3–5',
      summary:
        'Build a precise mental model of Python names as references to typed heap objects, numeric precision rules, truthiness, and bit-level operations.',
      estimatedMinutes: 150,
      assessmentNote:
        'Explain every `is` vs `==` outcome and verify bitwise edge cases on zero and negative integers.',
      lessons: [
        {
          id: 'lp-s03-d03',
          orderIndex: 1,
          dayNumber: 3,
          title: 'Dynamic Typing, References, Mutability & Object Identity',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Distinguish variable names from objects, contrast mutable vs immutable types, and know when to use `==` versus `is`.',
          explanation:
            'In Python, variables are labels bound to objects on the heap rather than fixed-size memory boxes. Assigning `b = a` copies the reference, not the underlying data, so mutating a list through `b` immediately shows up through `a`. Immutable types (`int`, `float`, `str`, `tuple`, `frozenset`) never change in place; operations like `s += "x"` bind the label to a newly created object. Use `==` to compare values and reserve `is` strictly for identity checks—above all `x is None`. Relying on `is` for integers or strings fails unpredictably once CPython stops interning larger or runtime-constructed objects.',
          keyConcepts: [
            'Names point to typed objects; types live on objects, not on variable names',
            'Mutable (`list`, `dict`, `set`) vs immutable (`int`, `str`, `tuple`, `bool`, `bytes`)',
            'Aliasing occurs on assignment (`b = a`); verify shared identity with `id()`',
            'Value equality (`==`) vs object identity (`is`, recommended primarily for `None`)',
          ],
          examples: [
            {
              title: 'Demonstrating aliasing vs rebinding',
              body: 'Comparing how in-place list mutation differs from integer rebinding.',
              code: `nums_a = [1, 2, 3]
nums_b = nums_a        # alias: same list object
nums_b.append(4)
print("Shared list:", nums_a, nums_b, nums_a is nums_b)

count_a = 1000
count_b = count_a
count_b += 1           # rebinds count_b to a new int object
print("Rebound int:", count_a, count_b, count_a is count_b)

value = None
print("Is None:", value is None)`,
              language: 'python',
              explanation:
                '`nums_a` becomes `[1, 2, 3, 4]` because both labels reference one mutable list. `count_a` stays `1000` because `int` is immutable, so `+= 1` allocates a fresh integer and rebinds `count_b`.',
            },
          ],
          practiceTask:
            'Write a diagnostic script that tests `==`, `is`, and `id()` before and after modifying an `int`, a `str`, a `tuple`, a `list`, and a `dict`. Record one sentence explaining each change in `id()`.',
          commonMistakes: [
            'Assuming `b = a` clones a list, leading to silent mutation bugs across helper functions.',
            'Comparing strings or integers with `is` instead of `==` (small-int caching from -5 to 256 hides the bug until larger values appear).',
            'Using `if x == None:` instead of the idiomatic `if x is None:`.',
          ],
          quickRevision: [
            'Why does changing `b[0]` also change `a[0]` after `b = a` on a list?',
            'When is the `is` operator always appropriate in production Python?',
            'Does `s = s + "!"` mutate the existing string or bind a new one?',
          ],
          completionTask:
            'Run your mutability probe script and correctly predict all five `id()` comparisons before executing it.',
        },
        {
          id: 'lp-s03-d04',
          orderIndex: 2,
          dayNumber: 4,
          title: 'Numeric Types, Booleans, Truthiness & Type Conversion',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Use arbitrary-precision integers, safe integer division, IEEE-754 floats, and explicit conversions without falling for truthiness bugs.',
          explanation:
            'Python integers have arbitrary precision, meaning `10 ** 100` never overflows like a 32-bit or 64-bit integer in C++ or Java. Division comes in two distinct forms: `/` always returns a `float`, whereas `//` performs floor division (rounding toward −∞, not toward zero!). Remember that `bool` is a subclass of `int` (`True == 1`, `False == 0`), so `sum(x > 0 for x in nums)` neatly counts positive entries. Every Python value also carries a truth value: `0`, `0.0`, `""`, `[]`, `{}`, `set()`, and `None` are falsy, while non-empty containers are truthy. Checking `if value is not None:` prevents valid zeros from being discarded accidentally.',
          keyConcepts: [
            'Arbitrary-precision `int` vs IEEE-754 binary `float` (and `decimal.Decimal` for exact base-10)',
            'True division (`/`) vs floor division (`//`) and modulo sign rules on negatives',
            'Exact float comparison with `math.isclose(a, b, rel_tol=1e-9)`',
            'Truthiness rules: distinguishing `0` or `""` from `None` explicitly',
          ],
          examples: [
            {
              title: 'Safe division, float equality, and explicit None checks',
              body: 'Handling negative floor division, binary floating-point rounding, and `bool` arithmetic.',
              code: `import math

print("Floor vs trunc:", -7 // 2, int(-7 / 2))   # -4 vs -3
print("Binary float quirk:", 0.1 + 0.2 == 0.3)    # False
print("math.isclose:", math.isclose(0.1 + 0.2, 0.3))

readings = [0, 12, None, -3, 0, 8]
valid = [r for r in readings if r is not None]
positive_count = sum(r > 0 for r in valid)
print("Valid:", valid, "Positive count:", positive_count)`,
              language: 'python',
              explanation:
                'Filtering with `if r is not None` preserves `0` readings, unlike `if r` which would drop zeros. `math.isclose` tolerates the tiny rounding error of IEEE-754 binary floats.',
            },
          ],
          practiceTask:
            'Write a utility function `safe_ratio(numerator, denominator)` that returns a `float` ratio or `None` when the denominator is zero, plus a test driver verifying `0.1 + 0.2`, negative `//`, and parsing `"1,250.50"` into `Decimal`.',
          commonMistakes: [
            'Writing `if score:` when `score == 0` is a legitimate exam score that must be kept.',
            'Comparing computed floats directly with `==` instead of `math.isclose()`.',
            'Expecting `-7 // 2` to return `-3`; Python floors toward negative infinity and returns `-4`.',
          ],
          quickRevision: [
            'What does `-7 // 2` evaluate to in Python, and why?',
            'Why does `0.1 + 0.2 == 0.3` evaluate to `False`?',
            'Why should you avoid `int("3.14")` and what works instead?',
          ],
          completionTask:
            'Pass unit assertions covering zero denominators, negative floor division, `Decimal("0.1") + Decimal("0.2")`, and `bool` subclassing.',
        },
        {
          id: 'lp-s03-d05',
          orderIndex: 3,
          dayNumber: 5,
          title: 'Bitwise Operations & Precision Traps in Python',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective:
            'Apply `&`, `|`, `^`, `~`, `<<`, and `>>` idiomatically, accounting for Python’s infinite two’s-complement sign extension.',
          explanation:
            'Bitwise operators show up frequently in interview problems involving XOR cancellation, power-of-two checks, and bitmask subsets. A subtle Python detail is that integers have no fixed 32-bit width: `~x` always equals `-(x + 1)`, so flipping bits inside a fixed width requires applying an explicit mask such as `x ^ 0xFFFFFFFF`. Operator precedence is another classic pitfall: `==` binds tighter than `&`, so `n & 1 == 0` parses as `n & (1 == 0)` (`n & 0`) and always evaluates to falsy! Always wrap bitwise checks in parentheses: `(n & 1) == 0`. For power-of-two tests, `n > 0 and (n & (n - 1)) == 0` clears the lowest set bit in O(1) time.',
          keyConcepts: [
            'XOR self-cancellation (`a ^ a == 0`, `a ^ 0 == a`) for finding unique elements',
            'Lowest-set-bit trick: `n & (n - 1)` removes the rightmost 1-bit',
            'Precedence rule: wrap `(n & mask) == target` in parentheses',
            'Infinite sign bits: use `int.bit_count()` (Python 3.10+) and explicit masks for fixed-width flips',
          ],
          examples: [
            {
              title: 'Single unique element, power-of-two check, and bit count',
              body: 'Three standard bit-manipulation helpers using O(1) extra space.',
              code: `def single_unique(nums: list[int]) -> int:
    acc = 0
    for x in nums:
        acc ^= x
    return acc


def is_power_of_two(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0


def flip_32_bits(n: int) -> int:
    return n ^ 0xFFFFFFFF


print(single_unique([4, 1, 2, 1, 2]))          # 4
print(is_power_of_two(16), is_power_of_two(0)) # True False
print((29).bit_count(), bin(flip_32_bits(5)))`,
              language: 'python',
              explanation:
                'Every duplicate pair cancels under XOR because XOR is both associative and commutative, leaving only the single unpaired value in O(n) time and O(1) space.',
            },
          ],
          practiceTask:
            'Solve the linked Launchpad problem `find-single-unique-element` in Python, then write two helpers: `count_set_bits(n)` without `bin()` and `swap_without_temp(a, b)` (and note why tuple unpacking `a, b = b, a` is preferred in Python).',
          commonMistakes: [
            'Writing `if n & 1 == 0:` without parentheses, which Python evaluates as `n & False`.',
            'Forgetting `n > 0` in the power-of-two test, wrongly treating `0` as a power of two.',
            'Expecting `~5` to flip only 3 or 32 bits instead of producing `-6`.',
          ],
          quickRevision: [
            'What does `a ^ b ^ a` evaluate to for any integers `a` and `b`?',
            'Why does `(n & (n - 1)) == 0` fail for `n = 0` without `n > 0`?',
            'Why is parentheses grouping mandatory around `n & 1` in comparisons?',
          ],
          completionTask:
            'Complete `find-single-unique-element` in Python with O(n) time and O(1) extra space and verify edge cases including negative numbers.',
          resources: [
            {
              type: 'problem',
              label: 'Find Single Unique Element',
              refId: 'find-single-unique-element',
              note: 'Apply XOR cancellation in O(1) extra space.',
            },
            {
              type: 'lesson',
              label: 'Binary Cheatsheet for Coding Interviews',
              refId: 'guide-guide-binary-cheatsheet-for-coding-interviews',
              note: 'Keep standard bitmask identities handy.',
            },
          ],
          refLessonId: 'guide-guide-binary-cheatsheet-for-coding-interviews',
        },
      ],
    },
    {
      id: 'mod-s03-03',
      orderIndex: 3,
      title: 'Strings & Operators',
      dayRange: 'Days 6–8',
      summary:
        'Master short-circuit logic, chained comparisons, zero-copy string slicing, Unicode code points, and O(n) string assembly patterns.',
      estimatedMinutes: 155,
      assessmentNote:
        'Build a palindrome and anagram normalizer that avoids O(n²) string concatenation inside loops.',
      lessons: [
        {
          id: 'lp-s03-d06',
          orderIndex: 1,
          dayNumber: 6,
          title: 'Arithmetic, Comparison, Logical & Short-Circuit Operators',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Write expressive, bug-free boolean logic using chained comparisons, short-circuit evaluation, and the walrus operator where readable.',
          explanation:
            'Python’s `and` and `or` operators do not necessarily return `True` or `False`; they return the deciding operand itself and stop evaluating the right side as soon as the outcome is certain. That short-circuit behavior powers safe guards like `if i < len(arr) and arr[i] == target:`. Chained comparisons (`0 <= idx < len(arr)`) evaluate the middle expression only once and read like algebra. Meanwhile, operator precedence places `not` above `and` and `and` above `or`, so complex conditions benefit enormously from explicit parentheses. Avoid abusing `a or b` for defaults when `a` can legitimately be `0` or `""`.',
          keyConcepts: [
            'Short-circuit return semantics of `and` / `or` (returning operands, not just `bool`)',
            'Chained comparisons (`low <= x <= high`) evaluate `x` once',
            'Precedence ladder: arithmetic → comparisons → `not` → `and` → `or`',
            'Safe index guarding before dereferencing sequences',
          ],
          examples: [
            {
              title: 'Short-circuit guards and operand return values',
              body: 'Inspecting what `and`/`or` return and guarding division safely.',
              code: `def safe_index_equals(items: list[int], idx: int, target: int) -> bool:
    return 0 <= idx < len(items) and items[idx] == target


def choose_display_name(raw_name: str | None) -> str:
    cleaned = raw_name.strip() if raw_name is not None else ""
    return cleaned or "Guest"


print(safe_index_equals([3, 7, 9], 1, 7))   # True
print(safe_index_equals([3, 7, 9], 5, 7))   # False (no IndexError)
print(choose_display_name("   "))           # Guest
print(0 or 42, "hi" and "ok")               # 42 ok`,
              language: 'python',
              explanation:
                'When `idx` is `5`, `0 <= idx < len(items)` evaluates to `False`, so `items[idx]` is never touched and no `IndexError` occurs.',
            },
          ],
          practiceTask:
            'Write a helper `classify_triangle(a, b, c)` using chained comparisons and short-circuit validation that rejects non-positive sides or triangle-inequality violations before classifying equilateral, isosceles, or scalene.',
          commonMistakes: [
            'Writing `if x == 1 or 2:`, which always evaluates to truthy because `2` is non-zero.',
            'Using `limit = user_limit or 10` when `user_limit = 0` is meant to mean zero retries.',
            'Placing `arr[i] == target and i < len(arr)` in the wrong order, causing `IndexError`.',
          ],
          quickRevision: [
            'What does `"" or "fallback"` return, and what does `[] and "next"` return?',
            'Why is `if ch in ("a", "e"):` right while `if ch == "a" or "e":` is broken?',
            'In what order does Python evaluate `not`, `and`, and `or`?',
          ],
          completionTask:
            'Run unit tests on `classify_triangle` for invalid sides, degenerate sums (`1, 2, 3`), and all three valid triangle classes.',
        },
        {
          id: 'lp-s03-d07',
          orderIndex: 2,
          dayNumber: 7,
          title: 'String Indexing, Slicing, Immutability & Core Methods',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Slice strings effortlessly with positive/negative indices and steps, and apply built-in cleaning and search methods without mutating in place.',
          explanation:
            'Strings in Python are immutable Unicode sequences supporting O(1) indexing and expressive `s[start:stop:step]` slicing, where `start` is inclusive and `stop` is exclusive. Out-of-range slice bounds never raise `IndexError`—Python clamps them gracefully—whereas single-element indexing `s[len(s)]` fails immediately. Because strings cannot be modified in place, repeatedly doing `res += ch` inside a loop risks copying growing prefixes; collecting parts in a list and finishing with `"".join(parts)` guarantees linear O(n) assembly. Core methods like `.strip()`, `.lower()`, `.split()`, `.startswith()`, `.find()`, and `.replace()` cover the vast majority of interview text-normalization needs.',
          keyConcepts: [
            'Half-open slice convention `[start:stop:step]` and safe negative indexing',
            'Reversing with `s[::-1]` creates a new string in O(n) time and space',
            'O(n) string building with `list` + `"".join(parts)` instead of quadratic concatenation',
            'Predicate methods: `.isalnum()`, `.isalpha()`, `.isdigit()`, `.isspace()`',
          ],
          examples: [
            {
              title: 'Slicing mechanics and linear-time normalization',
              body: 'Normalizing mixed text and checking palindromes without quadratic loops.',
              code: `def normalize_alnum(text: str) -> str:
    chars = [ch.lower() for ch in text if ch.isalnum()]
    return "".join(chars)


def is_palindrome(text: str) -> bool:
    cleaned = normalize_alnum(text)
    return cleaned == cleaned[::-1]


sample = "A man, a plan, a canal: Panama!"
print("Slice [0:5]:", sample[0:5], "| Tail:", sample[-7:])
print("Normalized:", normalize_alnum(sample))
print("Palindrome:", is_palindrome(sample))`,
              language: 'python',
              explanation:
                'Filtering characters into `chars` and joining once runs in O(n) time and O(n) space, producing a clean lowercase alphanumeric string for reversal comparison.',
            },
          ],
          practiceTask:
            'Implement `reverse_words(sentence: str) -> str` that trims outer whitespace, collapses multiple internal spaces into single spaces, and reverses word order using `.split()` and `" ".join(...)` without regex.',
          commonMistakes: [
            'Attempting `s[0] = "A"`, forgetting Python strings are immutable (`TypeError`).',
            'Assuming `s.replace("a", "b")` updates `s` in place instead of returning a new string.',
            'Expecting `s.find("z")` to return `False`—it returns `-1`, which is truthy in Python!',
          ],
          quickRevision: [
            'Why is `if s.find("x"):` a subtle bug when `"x"` is at index 0 or absent?',
            'What does `"abcdef"[4:1:-1]` produce?',
            'Why is `"".join(parts)` preferred over repeated `+=` in loops?',
          ],
          completionTask:
            'Test `reverse_words` on empty strings, whitespace-only strings, single words, and strings with tabs/multiple spaces.',
          resources: [
            {
              type: 'lesson',
              label: 'String Cheatsheet for Coding Interviews',
              refId: 'guide-guide-string-cheatsheet-for-coding-interviews',
              note: 'Review common string patterns such as anagram checks and palindromes.',
            },
          ],
          refLessonId: 'guide-guide-string-cheatsheet-for-coding-interviews',
        },
        {
          id: 'lp-s03-d08',
          orderIndex: 3,
          dayNumber: 8,
          title: 'Formatting, Character Codes & String Manipulation Practice',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Format reports with f-strings, map ASCII letters with `ord()`/`chr()`, and implement classic string compression and frequency checks.',
          explanation:
            'Modern Python f-strings combine readability, speed, and rich format specifiers such as `:.2f` for fixed decimals, `:,` for thousands separators, and `>8` for right alignment. In coding interviews, `ord(ch) - ord("a")` converts lowercase ASCII letters `a..z` to array indices `0..25`, enabling fixed-size frequency tables in O(1) space. Remember that `.isdigit()` accepts Unicode superscripts like `"²"`, whereas `ch.isascii() and ch.isdigit()` restricts strictly to `0..9`. Practicing run-length encoding and Caesar-shift transformations cements index arithmetic and boundary wrapping using modulo 26.',
          keyConcepts: [
            'f-string formatting (`f"{val:,.2f}"`, alignment, debug form `f"{x=}"`)',
            'ASCII math with `ord()` / `chr()` and wrap-around modulo 26',
            'Fixed-length `26`-slot count arrays for lowercase English anagram checks',
            'Raw strings `r"\\n"` for literal backslashes and regex patterns',
          ],
          examples: [
            {
              title: 'Run-length encoding and Caesar shift with `ord`/`chr`',
              body: 'Two classic interview string drills built cleanly with O(n) joining.',
              code: `def run_length_encode(s: str) -> str:
    if not s:
        return ""
    out: list[str] = []
    count = 1
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            count += 1
        else:
            out.append(f"{s[i - 1]}{count}")
            count = 1
    out.append(f"{s[-1]}{count}")
    return "".join(out)


def caesar_shift(text: str, shift: int) -> str:
    result: list[str] = []
    for ch in text:
        if "a" <= ch <= "z":
            offset = (ord(ch) - ord("a") + shift) % 26
            result.append(chr(ord("a") + offset))
        elif "A" <= ch <= "Z":
            offset = (ord(ch) - ord("A") + shift) % 26
            result.append(chr(ord("A") + offset))
        else:
            result.append(ch)
    return "".join(result)


print(run_length_encode("aaabbcdddd"))  # a3b2c1d4
print(caesar_shift("Zebra-42!", 2))     # Bgdtc-42!`,
              language: 'python',
              explanation:
                'Notice the final `out.append` after the loop in `run_length_encode`; forgetting the last run is the most frequent off-by-one mistake on this problem.',
            },
          ],
          practiceTask:
            'Write `are_anagrams(a: str, b: str) -> bool` using a 26-element count array for ASCII letters (ignoring spaces and case), plus a run-length decoder that expands `"a3b12c1"` back to full text.',
          commonMistakes: [
            'Forgetting to flush the final character group after exiting a run-length encoding loop.',
            'Writing `shift % 26` incorrectly or overlooking uppercase vs lowercase ASCII offsets (`65` vs `97`).',
            'Using `str.isdigit()` on untrusted input expecting only ASCII digits `0–9`.',
          ],
          quickRevision: [
            'How do you map `"c"` to index `2` using `ord()`?',
            'What does `f"{x=}"` print when `x = 7`?',
            'Why does `run_length_encode` need one extra `append` after the `for` loop?',
          ],
          completionTask:
            'Verify your decoder handles multi-digit counts like `"a12b3"` and round-trips cleanly with `run_length_encode`.',
        },
      ],
    },
    {
      id: 'mod-s03-04',
      orderIndex: 4,
      title: 'Conditionals',
      dayRange: 'Days 9–10',
      summary:
        'Design shallow, readable branching logic using guard clauses, ordered `elif` ladders, ternary expressions, and structural `match`/`case`.',
      estimatedMinutes: 95,
      assessmentNote:
        'Refactor deeply nested `if` blocks into flat guard clauses with boundary test cases.',
      lessons: [
        {
          id: 'lp-s03-d09',
          orderIndex: 1,
          dayNumber: 9,
          title: 'Branching with `if`/`elif`/`else` & Guard Clauses',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Order mutually exclusive conditions accurately and flatten nested `if` statements using early-return guard clauses.',
          explanation:
            'An `if`/`elif`/`else` chain evaluates top to bottom and executes strictly the first branch whose condition is truthy, skipping all remaining tests. That order matters whenever conditions overlap: checking `n % 3 == 0` before `n % 15 == 0` swallows multiples of 15 in FizzBuzz. In production code and interviews, deeply nested `if` pyramids strain working memory and hide edge cases. Guard clauses invert those checks at the top of a function, returning or raising early for invalid or trivial inputs so the main business logic sits cleanly at indentation level one.',
          keyConcepts: [
            'Top-down short-circuiting of `if`/`elif`/`else` (most specific conditions first)',
            'Guard clauses reduce nesting and surface invalid inputs immediately',
            'Boundary precision: `<` vs `<=` on thresholds and intervals',
            'Independent `if` statements when multiple actions may fire together',
          ],
          examples: [
            {
              title: 'Flat guard clauses for tiered discount calculation',
              body: 'Handling invalid inputs early and ordering thresholds from highest to lowest.',
              code: `def compute_discount(amount: float, is_member: bool) -> float:
    if amount <= 0:
        raise ValueError("amount must be positive")
    if amount >= 5000:
        rate = 0.20
    elif amount >= 2000:
        rate = 0.12
    elif amount >= 1000:
        rate = 0.05
    else:
        rate = 0.0
    if is_member:
        rate += 0.05
    return round(amount * rate, 2)


print(compute_discount(2000, True))   # 340.0
print(compute_discount(500, False))   # 0.0`,
              language: 'python',
              explanation:
                'Testing `>= 5000` down to `>= 1000` guarantees each tier captures the right band, while the member bonus runs as an independent `if` so it stacks on top of the tier rate.',
            },
          ],
          practiceTask:
            'Write `is_leap_year(year: int) -> bool` and `tax_slab(income: float) -> float` using guard clauses and progressive slab brackets (verify continuity at every bracket edge).',
          commonMistakes: [
            'Using separate `if` statements instead of `elif` for mutually exclusive tiers, overwriting or double-counting results.',
            'Checking the broader condition (`>= 1000`) before the narrower one (`>= 5000`).',
            'Writing `if a and b:` without verifying boundary values like `year = 1900` vs `year = 2000`.',
          ],
          quickRevision: [
            'In FizzBuzz, why must `% 15 == 0` precede `% 3 == 0`?',
            'When should you write two `if` blocks instead of `if`/`elif`?',
            'How do guard clauses improve readability in a function with four preconditions?',
          ],
          completionTask:
            'Assert `is_leap_year` on `1900` (False), `2000` (True), `2024` (True), and `2025` (False), plus exact bracket edges of `tax_slab`.',
        },
        {
          id: 'lp-s03-d10',
          orderIndex: 2,
          dayNumber: 10,
          title: 'Ternary Expressions, Structural Matching & Input Validation',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective:
            'Choose appropriately between conditional expressions, dict dispatch tables, and Python 3.10+ `match`/`case` statements.',
          explanation:
            'Python’s conditional expression `a if cond else b` works cleanly for simple value selection, yet nesting multiple ternaries quickly harms clarity. When branching maps discrete keys to behaviors, a dictionary lookup or dispatch table replaces long `elif` chains with O(1) lookup. Python 3.10 introduced structural pattern matching (`match`/`case`), which shines when unpacking tuples, commands, or parsed AST-like structures rather than merely switching on integers. Always include a wildcard `case _:` branch to handle unexpected inputs loudly instead of failing silently.',
          keyConcepts: [
            'Inline conditional expression `x if condition else y` for single-decision assignments',
            'Structural pattern matching (`match`/`case`) with tuple unpacking and guards',
            'Dictionary dispatch for mapping command strings cleanly in O(1)',
            'Explicit fallback handling with `case _:` or `ValueError`',
          ],
          examples: [
            {
              title: 'Parsing CLI-style commands with `match`/`case`',
              body: 'Handling variable-length tokenized commands with structure and guards.',
              code: `def handle_command(raw: str) -> str:
    parts = raw.strip().split()
    match parts:
        case ["QUIT"]:
            return "Shutting down"
        case ["ADD", x, y]:
            return str(int(x) + int(y))
        case ["SCALE", x, factor] if int(factor) > 0:
            return str(int(x) * int(factor))
        case ["SCALE", _, _]:
            return "Error: factor must be positive"
        case _:
            return f"Unknown command: {raw}"


for cmd in ["ADD 3 4", "SCALE 5 -1", "QUIT", "PING"]:
    print(handle_command(cmd))`,
              language: 'python',
              explanation:
                'Each `case` matches both list shape and literal tag strings simultaneously, while the guard `if int(factor) > 0` separates valid scaling from invalid negative factors.',
            },
          ],
          practiceTask:
            'Build a mini expression evaluator supporting `PUSH n`, `POP`, `SWAP`, `ADD`, and `MUL` commands using `match`/`case` and a list stack, reporting helpful messages for empty-stack underflow or bad inputs.',
          commonMistakes: [
            'Nesting three ternary expressions on one line instead of writing readable `if`/`elif`/`else`.',
            'Using bare lowercase names in `match` expecting constant comparison—bare names capture values unless dotted (`Status.OK`).',
            'Omitting `case _:` and allowing unrecognized commands to return `None` silently.',
          ],
          quickRevision: [
            'How does `match`/`case` treat a bare identifier `x` vs `Color.RED`?',
            'When is a dictionary dispatch table better than an `if`/`elif` chain?',
            'Why should ternary expressions stay shallow?',
          ],
          completionTask:
            'Execute a 10-command script through your stack evaluator including an intentional underflow and invalid command, verifying clear outputs.',
        },
      ],
    },
    {
      id: 'mod-s03-05',
      orderIndex: 5,
      title: 'Loops',
      dayRange: 'Days 11–13',
      summary:
        'Write idiomatic `for` and `while` loops with `enumerate`/`zip`, reason about loop invariants, and analyze nested-loop time complexity.',
      estimatedMinutes: 155,
      assessmentNote:
        'Analyze exact Big-O growth for each nested loop you write instead of counting loop keywords blindly.',
      lessons: [
        {
          id: 'lp-s03-d11',
          orderIndex: 1,
          dayNumber: 11,
          title: '`for` Loops, `range()`, `enumerate()` & `zip()`',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Iterate directly over iterables, pair indices with `enumerate()`, walk parallel sequences with `zip()`, and avoid unnecessary index variables.',
          explanation:
            'Python’s `for` loop is a foreach loop driven by the iterator protocol rather than a manual C-style counter. Writing `for i in range(len(arr)):` only to index `arr[i]` adds noise and invites off-by-one bugs. Whenever you need both index and element, reach for `enumerate(arr, start=0)`; whenever two sequences march in lockstep, reach for `zip(a, b, strict=True)` (Python 3.10+) so mismatched lengths fail loudly instead of silently truncating. Remember also that `range(start, stop, step)` is lazy—it stores only three integers and takes O(1) memory regardless of how large `stop` is.',
          keyConcepts: [
            'Direct iteration vs `range(len(seq))` antipattern',
            '`enumerate(iterable, start=1)` for clean 0- or 1-based numbering',
            '`zip(a, b, strict=True)` to catch accidental length mismatches',
            'Lazy `range()` uses O(1) memory and supports negative steps (`range(n - 1, -1, -1)`)',
          ],
          examples: [
            {
              title: 'Comparing parallel arrays and reverse indexing cleanly',
              body: 'Computing weighted grades safely and scanning backward without off-by-one errors.',
              code: `scores = [82, 91, 76, 88]
weights = [0.2, 0.3, 0.2, 0.3]

weighted_total = 0.0
for idx, (score, weight) in enumerate(zip(scores, weights, strict=True), start=1):
    contribution = score * weight
    weighted_total += contribution
    print(f"Module {idx}: {score} * {weight} = {contribution:.1f}")

print(f"Final score: {weighted_total:.2f}")
print("Backward indices:", list(range(len(scores) - 1, -1, -1)))`,
              language: 'python',
              explanation:
                'Unpacking `(score, weight)` directly inside `for` keeps the loop body focused on arithmetic, and `strict=True` guards against missing weights.',
            },
          ],
          practiceTask:
            'Rewrite three C-style `range(len(...))` loops (finding max index, computing dot product, and checking if an array is non-decreasing) using `enumerate`, `zip`, and pairwise slicing or `itertools.pairwise`.',
          commonMistakes: [
            'Mutating a list (calling `.remove()` or `.pop()`) while iterating directly over it, skipping adjacent elements.',
            'Writing `range(len(arr), 0, -1)` instead of `range(len(arr) - 1, -1, -1)`, triggering `IndexError` and skipping index `0`.',
            'Using `zip()` without `strict=True` when unequal lengths indicate corrupt input.',
          ],
          quickRevision: [
            'What memory does `range(10_000_000)` consume?',
            'How do you iterate backward over valid indices of `arr` of length `n`?',
            'What does `zip(a, b)` do by default if `len(a) != len(b)`?',
          ],
          completionTask:
            'Verify all three rewritten loops on empty, single-element, and multi-element inputs without index errors.',
        },
        {
          id: 'lp-s03-d12',
          orderIndex: 2,
          dayNumber: 12,
          title: '`while` Loops, Loop Control (`break`/`continue`/`else`) & Termination',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Construct terminating `while` loops using explicit progress variants and use `break`, `continue`, and `for/while ... else` correctly.',
          explanation:
            'Reach for a `while` loop whenever the number of iterations depends on a changing condition rather than a known sequence—digit extraction, Euclidean GCD, binary search, or input retry loops. Every `while` loop needs a strict progress measure (such as `n //= 10` or `right - left` shrinking) so it is guaranteed to terminate. Python also supports an `else:` clause attached directly to `for` and `while` loops: it runs only if the loop finishes naturally without hitting `break`, making search-and-report logic wonderfully crisp without extra `found = False` flags.',
          keyConcepts: [
            'Progress variants guarantee `while` loop termination on every branch',
            '`continue` skips to the next iteration (make sure state still advances before `continue`!)',
            '`for/while ... else` fires strictly when no `break` executed',
            'Euclidean GCD and digit-reversal idioms using `divmod`',
          ],
          examples: [
            {
              title: 'Euclidean GCD and prime check with `for ... else`',
              body: 'Two classic loop patterns showcasing termination and Python’s `else` clause.',
              code: `def gcd(a: int, b: int) -> int:
    a, b = abs(a), abs(b)
    while b != 0:
        a, b = b, a % b
    return a


def is_prime(n: int) -> bool:
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            break
        d += 1
    else:
        return True
    return False


print("gcd(48, 18) =", gcd(48, 18))
print("Primes < 20:", [k for k in range(20) if is_prime(k)])`,
              language: 'python',
              explanation:
                'In `gcd`, `b` strictly decreases each step (`0 <= a % b < b`), guaranteeing termination in O(log min(a, b)). In `is_prime`, the `else:` runs only when no divisor broke the loop.',
            },
          ],
          practiceTask:
            'Implement `reverse_integer(n: int) -> int` using `while` + `divmod` (preserving sign) and `collatz_steps(n: int) -> int` returning the step count to reach 1, adding input validation for `n <= 0`.',
          commonMistakes: [
            'Forgetting to increment the counter before `continue` inside a `while` loop, producing an infinite loop.',
            'Thinking `for ... else:` runs when the loop body never ran or after `break`—it runs when `break` did NOT occur.',
            'Using float division `n /= 10` instead of integer floor division `n //= 10` for digit peeling.',
          ],
          quickRevision: [
            'When does the `else:` block attached to a `for` loop execute?',
            'Why does Euclidean GCD terminate for all non-negative integers?',
            'What happens if `d += 1` is skipped by a `continue` inside a `while` loop?',
          ],
          completionTask:
            'Verify `reverse_integer` on `1200` → `21`, `-405` → `-504`, and `0` → `0`, and check `collatz_steps(27) == 111`.',
        },
        {
          id: 'lp-s03-d13',
          orderIndex: 3,
          dayNumber: 13,
          title: 'Nested Loops, Pattern Generation & Iteration Complexity',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Master row/column coordinate math for nested loops and accurately derive O(n), O(n log n), and O(n²) runtimes from loop bounds.',
          explanation:
            'Nested loops appear everywhere from matrix traversal to printing diamond patterns and comparing pairs. Beginners often guess runtime simply by counting `for` keywords, yet a single `while i < n: i *= 2` is O(log n), a triangle loop `for j in range(i)` performs n(n−1)/2 = O(n²) steps, and a harmonic loop `for j in range(i, n, i)` sums to n·(1 + 1/2 + … + 1/n) = O(n log n). Learning to sum exact iteration counts—and recognizing when a single pass or hash set removes an inner loop—bridges beginner syntax straight into placement-grade algorithm optimization.',
          keyConcepts: [
            'Arithmetic series `1 + 2 + … + n = n(n+1)/2` yields O(n²) time',
            'Geometric halving/doubling loops run in O(log n) iterations',
            'Harmonic sieve-style nested loops sum to O(n log n)',
            'Matrix traversal order (row-major vs column-major) and coordinate offsets',
          ],
          examples: [
            {
              title: 'Sieve of Eratosthenes (harmonic O(n log log n)) & matrix transpose',
              body: 'Demonstrating smart inner-loop steps that beat naive O(n²) scanning.',
              code: `def primes_up_to(n: int) -> list[int]:
    if n < 2:
        return []
    is_p = [True] * (n + 1)
    is_p[0] = is_p[1] = False
    p = 2
    while p * p <= n:
        if is_p[p]:
            for multiple in range(p * p, n + 1, p):
                is_p[multiple] = False
        p += 1
    return [i for i, flag in enumerate(is_p) if flag]


def transpose(matrix: list[list[int]]) -> list[list[int]]:
    if not matrix:
        return []
    rows, cols = len(matrix), len(matrix[0])
    return [[matrix[r][c] for r in range(rows)] for c in range(cols)]


print(primes_up_to(30))
print(transpose([[1, 2, 3], [4, 5, 6]]))`,
              language: 'python',
              explanation:
                'Starting multiples at `p * p` avoids redundant marking of smaller factors, giving O(n log log n) time despite having nested loops.',
            },
          ],
          practiceTask:
            'Print a centered Pascal’s triangle of `n` rows using nested loops, then count exact inner iterations for (a) triangular pairs `(i < j)`, (b) halving loop, and (c) harmonic multiples loop for `n = 1000`.',
          commonMistakes: [
            'Assuming every double loop is automatically O(n²) without checking inner step size or bounds.',
            'Using `rows, cols = len(m), len(m[0])` without guarding empty matrices.',
            'Comparing duplicate pairs twice (`j` starting at `0` instead of `i + 1`).',
          ],
          quickRevision: [
            'What is the Big-O of `for i in range(n): for j in range(i + 1, n):`?',
            'Why does the Sieve start marking at `p * p` instead of `2 * p`?',
            'What is the runtime of a nested loop whose inner step multiplies by 2?',
          ],
          completionTask:
            'Record measured iteration counts for all three loops at `n = 1000` and compare them against the mathematical formulas.',
          resources: [
            {
              type: 'lesson',
              label: 'Time & Space Complexity Essentials',
              refId: 'les-dsa-bigo',
              note: 'Connect loop iteration counts to formal Big-O notation.',
            },
          ],
          refLessonId: 'les-dsa-bigo',
        },
      ],
    },
    {
      id: 'mod-s03-06',
      orderIndex: 6,
      title: 'Lists & Tuples',
      dayRange: 'Days 14–16',
      summary:
        'Understand dynamic array costs inside Python lists, shallow-copy traps on nested structures, immutable tuple unpacking, sorting keys, and two-pointer techniques.',
      estimatedMinutes: 165,
      assessmentNote:
        'Avoid `[[0]*cols]*rows` aliasing and verify O(n) prefix/two-pointer behavior on edge cases.',
      lessons: [
        {
          id: 'lp-s03-d14',
          orderIndex: 1,
          dayNumber: 14,
          title: 'Lists, Dynamic Array Internals, Mutating Methods & Shallow Copy',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Predict time complexities of common list operations and construct nested matrices safely without shared-row aliasing.',
          explanation:
            'A Python `list` is a dynamic array of object pointers, not a linked list. That gives O(1) random indexing and amortized O(1) `.append()` / `.pop()` at the tail, because CPython overallocates extra capacity as the array grows. Inserting or deleting at index `0` (`insert(0, x)`, `pop(0)`) shifts every subsequent pointer, costing O(n). One of the nastiest beginner bugs in Python is `grid = [[0] * 3] * 3`: it creates three references to the *same* inner list, so changing `grid[0][0]` mutates every row! Likewise, `list.copy()` and `arr[:]` perform shallow copies—nested lists remain shared unless you use `copy.deepcopy()`.',
          keyConcepts: [
            'Amortized O(1) `append`/`pop()` vs O(n) `insert(0, x)`/`pop(0)` shifts',
            'List multiplication trap `[[0] * cols] * rows` creates aliased rows',
            'Shallow copy (`arr[:]`, `.copy()`) vs `copy.deepcopy()` for nested lists',
            'In-place mutators (`sort`, `reverse`) return `None`, unlike `sorted`/`reversed`',
          ],
          examples: [
            {
              title: 'Safe matrix allocation vs aliased rows and shallow copying',
              body: 'Proving why comprehension construction avoids silent matrix corruption.',
              code: `import copy

bad_grid = [[0] * 3] * 3
bad_grid[0][1] = 9
print("Aliased:", bad_grid)  # all 3 rows changed!

good_grid = [[0] * 3 for _ in range(3)]
good_grid[0][1] = 9
print("Independent:", good_grid)

original = [[1, 2], [3, 4]]
shallow = original.copy()
deep = copy.deepcopy(original)
shallow[0].append(99)
print("Original after shallow edit:", original)
print("Deep untouched:", deep)`,
              language: 'python',
              explanation:
                'The comprehension evaluates `[0] * 3` freshly on every row iteration, giving three distinct inner lists. Mutating `shallow[0]` still mutates `original[0]` because only the outer pointer list was copied.',
            },
          ],
          practiceTask:
            'Benchmark `append` vs `insert(0, x)` on 40,000 integers using `time.perf_counter()`, and write `rotate_right(nums: list[int], k: int) -> None` in place using the three-reversal trick (O(n) time, O(1) space).',
          commonMistakes: [
            'Writing `arr = arr.sort()`, which replaces your list with `None`.',
            'Initializing a DP table with `[[0] * m] * n` instead of a list comprehension.',
            'Using `pop(0)` inside a loop over a large list expecting O(1) queue behavior.',
          ],
          quickRevision: [
            'What does `[3, 1, 2].sort()` return?',
            'Why is `[[0] * 3] * 3` dangerous while `[[0] * 3 for _ in range(3)]` is safe?',
            'When is a shallow copy insufficient?',
          ],
          completionTask:
            'Confirm your `rotate_right` handles `k > len(nums)`, `k == 0`, and empty lists, and record the timing gap between `append` and `insert(0, x)`.',
          resources: [
            {
              type: 'lesson',
              label: 'Array Cheatsheet for Coding Interviews',
              refId: 'guide-guide-array-cheatsheet-for-coding-interviews',
              note: 'Review core in-place array operations and complexity bounds.',
            },
          ],
          refLessonId: 'guide-guide-array-cheatsheet-for-coding-interviews',
        },
        {
          id: 'lp-s03-d15',
          orderIndex: 2,
          dayNumber: 15,
          title: 'Tuples, Packing/Unpacking, Namedtuples & Sorting Keys',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Use tuples for fixed heterogeneous records and multi-key sorting, leverage starred unpacking, and name fields clearly with `NamedTuple`.',
          explanation:
            'Tuples communicate intent: a fixed-length, immutable record (such as `(row, col)` or `(score, name)`), whereas lists represent homogeneous collections that grow or shrink. Because tuples containing only hashable elements are themselves hashable, they can serve directly as dictionary keys or set elements—lists cannot. Python compares tuples lexicographically element by element, making `( -score, name )` an effortless multi-key sort key for ranking descending by score and ascending alphabetically on ties. Python’s Timsort is *stable* (equal keys retain original order) and runs in O(n log n) worst-case, O(n) on already-sorted runs.',
          keyConcepts: [
            'Single-element tuple requires trailing comma: `(42,)`, not `(42)`',
            'Tuple unpacking and starred capture `first, *middle, last = seq`',
            'Hashable tuples as `dict` keys / `set` items (e.g., visited `(r, c)` coordinates)',
            'Stable Timsort with tuple `key=lambda ...` for deterministic multi-criteria sorting',
          ],
          examples: [
            {
              title: 'Multi-key stable ranking with `NamedTuple`',
              body: 'Sorting candidates by score descending, penalties ascending, then name ascending.',
              code: `from typing import NamedTuple


class Candidate(NamedTuple):
    name: str
    score: int
    penalties: int


candidates = [
    Candidate("Riya", 92, 2),
    Candidate("Kabir", 92, 1),
    Candidate("Ananya", 92, 1),
    Candidate("Dev", 85, 0),
]

ranked = sorted(candidates, key=lambda c: (-c.score, c.penalties, c.name))
for rank, c in enumerate(ranked, start=1):
    print(f"{rank}. {c.name} (score={c.score}, penalties={c.penalties})")

head, *mid, tail = ranked
print("Top:", head.name, "| Middle count:", len(mid), "| Last:", tail.name)`,
              language: 'python',
              explanation:
                'Negating `c.score` reverses only the numeric score while keeping `penalties` and `name` ascending—impossible with a single `reverse=True` flag unless keys match direction.',
            },
          ],
          practiceTask:
            'Sort a list of meeting tuples `(title, start_min, end_min, priority)` by end time ascending, breaking ties by higher priority first and title alphabetically; also verify `(5,)` vs `(5)` types.',
          commonMistakes: [
            'Forgetting the trailing comma in `(item,)`, creating a parenthesized value instead of a 1-tuple.',
            'Expecting `reverse=True` on a compound tuple key to keep secondary string keys ascending.',
            'Trying to put a `list` inside a `tuple` and then using that tuple as a `dict` key (`TypeError: unhashable type`).',
          ],
          quickRevision: [
            'What is `type(("hello"))` vs `type(("hello",))`?',
            'Why is Timsort stability useful when sorting by multiple fields in separate passes?',
            'Why can `(1, 2)` be a dict key while `(1, [2])` raises `TypeError`?',
          ],
          completionTask:
            'Verify your sorted meetings list matches hand-computed tie-break ordering and test putting `(row, col)` coordinates into a `set`.',
        },
        {
          id: 'lp-s03-d16',
          orderIndex: 3,
          dayNumber: 16,
          title: 'Two-Pointer & Prefix-Sum Patterns on Python Lists',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Replace O(n²) brute-force array scans with O(n) prefix sums, opposite-end two pointers, and Kadane’s maximum subarray algorithm.',
          explanation:
            'Most array questions in entry-level interviews fall into a few repeatable patterns. Prefix sums precompute cumulative totals so any range sum `nums[l..r]` answers in O(1) via `prefix[r + 1] - prefix[l]`. Opposite-end two pointers exploit sorted order to close in from both ends in O(n) time and O(1) extra space. Kadane’s algorithm maintains the invariant `best_ending_here = max(x, best_ending_here + x)` at each index, seamlessly handling all-negative arrays when initialized with `nums[0]` rather than `0`.',
          keyConcepts: [
            'Prefix sum array of length `n + 1` eliminates boundary `if l == 0:` branches',
            'Slow/fast pointer writes in place for deduplicating sorted arrays',
            'Opposite-end pointers (`left < right`) on sorted pairs or reversal checks',
            'Kadane’s invariant tracks best subarray ending at current index',
          ],
          examples: [
            {
              title: 'O(1) range sums and Kadane’s maximum subarray',
              body: 'Implementing both patterns cleanly with explicit negative-number safety.',
              code: `from itertools import accumulate


def range_sums(nums: list[int], queries: list[tuple[int, int]]) -> list[int]:
    prefix = [0, *accumulate(nums)]
    return [prefix[r + 1] - prefix[l] for l, r in queries]


def max_subarray_sum(nums: list[int]) -> int:
    if not nums:
        raise ValueError("nums must be non-empty")
    current = best = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best


print(range_sums([2, -1, 4, 3, -2], [(0, 2), (1, 4)]))  # [5, 4]
print(max_subarray_sum([-5, -2, -8, -1]))              # -1`,
              language: 'python',
              explanation:
                'Initializing `current = best = nums[0]` avoids wrongly returning `0` when every element in the array is negative.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `maximum-subarray-sum` in Python, and also write `remove_duplicates_sorted(nums: list[int]) -> int` returning the new unique prefix length in O(1) extra space.',
          commonMistakes: [
            'Initializing Kadane’s `best` to `0`, failing test cases where all array elements are negative.',
            'Using `prefix[r] - prefix[l - 1]` without padding a leading `0`, crashing when `l == 0`.',
            'Applying opposite-end two pointers on an unsorted array without sorting (and losing original indices).',
          ],
          quickRevision: [
            'How does padding `prefix` with a leading `0` simplify `sum(l..r)`?',
            'What invariant does Kadane’s `current` variable maintain?',
            'Why does slow/fast deduplication preserve O(1) extra space?',
          ],
          completionTask:
            'Pass `maximum-subarray-sum` in Python including all-negative and single-element arrays.',
          resources: [
            {
              type: 'problem',
              label: 'Maximum Subarray Sum',
              refId: 'maximum-subarray-sum',
              note: 'Apply Kadane’s invariant cleanly in O(n) time and O(1) space.',
            },
            {
              type: 'lesson',
              label: 'Two Pointers & Sliding Window',
              refId: 'les-dsa-window',
              note: 'Reinforce when two pointers safely discard candidates.',
            },
          ],
          refLessonId: 'les-dsa-window',
        },
      ],
    },
    {
      id: 'mod-s03-07',
      orderIndex: 7,
      title: 'Dictionaries & Sets',
      dayRange: 'Days 17–19',
      summary:
        'Leverage Python’s hash-table engine (`dict`, `set`, `frozenset`) and `collections` helpers to turn O(n²) lookups into clean O(n) passes.',
      estimatedMinutes: 165,
      assessmentNote:
        'Solve complement lookup and grouping drills with guaranteed average O(1) hashing.',
      lessons: [
        {
          id: 'lp-s03-d17',
          orderIndex: 1,
          dayNumber: 17,
          title: 'Hash Tables in Python: `dict` Operations & Amortized O(1) Lookup',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Explain hashability, insertion-order preservation (Python 3.7+), safe key lookup patterns, and average vs worst-case complexity of `dict`.',
          explanation:
            'Python dictionaries are open-addressing hash tables that preserve key insertion order as a guaranteed language feature since Python 3.7. Computing a key’s hash and probing slots yields average O(1) insertion, deletion, and membership tests (`key in d`). Only hashable objects—objects whose `__hash__` never changes during their lifetime—may act as keys; lists and dicts are excluded because mutating them would strand them in the wrong bucket. Prefer `.get(key, default)` for read-only fallbacks and `.items()` when iterating over both keys and values instead of doing redundant `d[k]` lookups inside the loop.',
          keyConcepts: [
            'Hashability contract: if `a == b`, then `hash(a) == hash(b)` (immutable keys)',
            'Insertion order preserved since Python 3.7; merge dicts with `d1 | d2` (3.9+)',
            'Safe reads with `d.get(k, default)` vs `d.setdefault(k, []).append(v)`',
            'Average O(1) lookup turns nested search loops into O(n) single passes',
          ],
          examples: [
            {
              title: 'Complement lookup and safe dictionary iteration',
              body: 'Finding two indices summing to a target in one O(n) pass.',
              code: `def pair_sum_indices(nums: list[int], target: int) -> tuple[int, int] | None:
    seen: dict[int, int] = {}
    for idx, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return (seen[complement], idx)
        seen[num] = idx
    return None


print(pair_sum_indices([2, 7, 11, 15], 9))   # (0, 1)
print(pair_sum_indices([3, 3], 6))           # (0, 1)

counts = {"apple": 3, "banana": 1}
merged = counts | {"banana": 4, "cherry": 2}
for fruit, qty in merged.items():
    print(f"{fruit}: {qty}")`,
              language: 'python',
              explanation:
                'Checking `complement in seen` *before* storing `seen[num] = idx` prevents an element from pairing with itself when `target == 2 * num`, while still handling duplicates like `[3, 3]`.',
            },
          ],
          practiceTask:
            'Build an inverted word index mapping each lowercase word to the sorted list of line numbers where it appears from a multi-line string, using `.get()` or `.setdefault()`.',
          commonMistakes: [
            'Checking `if value in d:` expecting it to search dictionary values; `in` always checks *keys*!',
            'Inserting `seen[num] = idx` before looking up `complement`, causing `[3, 2, 4]` with target `6` to falsely return `(0, 0)`.',
            'Adding or deleting keys while iterating directly over `d` (`RuntimeError: dictionary changed size during iteration`).',
          ],
          quickRevision: [
            'What does `x in my_dict` check: keys, values, or pairs?',
            'Why must dictionary keys remain hashable/immutable?',
            'Since which Python version is dict insertion order guaranteed?',
          ],
          completionTask:
            'Verify your inverted index ignores punctuation/case and avoids duplicate line numbers when a word repeats on the same line.',
          resources: [
            {
              type: 'lesson',
              label: 'Hash Table Cheatsheet for Coding Interviews',
              refId: 'guide-guide-hash-table-cheatsheet-for-coding-interviews',
              note: 'Reference key hash-map interview patterns.',
            },
            {
              type: 'lesson',
              label: 'Python Problem-Solving Idioms',
              refId: 'les-lang-python',
              note: 'Compare dictionary idioms with standard competitive snippets.',
            },
          ],
          refLessonId: 'guide-guide-hash-table-cheatsheet-for-coding-interviews',
        },
        {
          id: 'lp-s03-d18',
          orderIndex: 2,
          dayNumber: 18,
          title: 'Sets, Frozensets & Membership/Deduplication Algebra',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Use sets for O(1) membership checks, deduplication, and set algebra (`|`, `&`, `-`, `^`), and apply `frozenset` when a set itself must be a key.',
          explanation:
            'A `set` is essentially a hash table storing keys without associated values. Switching a lookup container from `list` to `set` converts `x in seen` from O(n) linear scan to average O(1)—often the difference between passing and timing out on large placement tests. Sets support crisp mathematical operators: union (`|`), intersection (`&`), difference (`-`), and symmetric difference (`^`). Note that `{}` creates an empty *dictionary*, never an empty set—always call `set()`. And when you need to track a set of sets (for example, unordered graph edges or visited states), `frozenset` provides an immutable, hashable counterpart.',
          keyConcepts: [
            'Empty set is `set()`, whereas `{}` creates an empty `dict`',
            'Set algebra: `|` union, `&` intersection, `-` difference, `^` symmetric difference',
            'Order-preserving deduplication via `list(dict.fromkeys(seq))`',
            '`frozenset` enables using unordered collections as `dict` keys or `set` members',
          ],
          examples: [
            {
              title: 'Longest consecutive sequence in O(n) using a set',
              body: 'Starting counts only at sequence heads avoids redundant quadratic traversal.',
              code: `def longest_consecutive(nums: list[int]) -> int:
    num_set = set(nums)
    best = 0
    for x in num_set:
        if (x - 1) not in num_set:  # x starts a new run
            cur = x
            while cur in num_set:
                cur += 1
            best = max(best, cur - x)
    return best


print(longest_consecutive([100, 4, 200, 1, 3, 2]))  # 4
print("Order-preserving dedupe:", list(dict.fromkeys([3, 1, 3, 2, 1])))`,
              language: 'python',
              explanation:
                'Because the inner `while` loop launches only when `(x - 1)` is missing, every element is visited at most twice overall—true O(n) time.',
            },
          ],
          practiceTask:
            'Compare runtime of checking 10,000 membership queries against a `list` vs a `set` of 20,000 integers, then write a helper that finds common skills across candidate sets using `&` and missing required skills using `-`.',
          commonMistakes: [
            'Initializing `seen = {}` and then calling `seen.add(x)` (`AttributeError`).',
            'Using `list(set(items))` when original element order must be preserved (sets are unordered!).',
            'Calling `.remove(x)` instead of `.discard(x)` when `x` may legitimately be absent.',
          ],
          quickRevision: [
            'How do `s.remove(x)` and `s.discard(x)` behave differently if `x` is absent?',
            'How do you deduplicate a list while keeping first-seen order?',
            'Why is `frozenset` needed to store edges inside another `set`?',
          ],
          completionTask:
            'Confirm your `list` vs `set` benchmark timing gap and pass tests on `longest_consecutive` with duplicates and empty input.',
        },
        {
          id: 'lp-s03-d19',
          orderIndex: 3,
          dayNumber: 19,
          title: '`collections` Powerhouse: `Counter`, `defaultdict` & `OrderedDict`',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Simplify grouping, frequency counting, and LRU-style reordering using standard-library `collections` types.',
          explanation:
            'Python’s `collections` module eliminates repetitive boilerplate during coding rounds. `Counter(iterable)` counts items in one C-accelerated pass, returns `0` for unseen keys, and exposes `.most_common(k)` plus multiset subtraction. `defaultdict(list)` automatically initializes missing keys to fresh lists—dramatically shortening adjacency-list and group-anagram code. Note one subtlety: merely *reading* `d[missing]` on a `defaultdict` inserts that key into the dict! Use `k in d` or `.get(k)` if you do not want side-effect insertions. Finally, `OrderedDict` still shines for LRU caches thanks to `.move_to_end(key)` and `.popitem(last=False)`.',
          keyConcepts: [
            '`Counter` supports `.most_common(k)`, arithmetic (`c1 - c2`), and zero default for missing keys',
            '`defaultdict(list)` / `defaultdict(int)` for clean grouping and graph adjacency lists',
            'Read trap: `dd[key]` inserts a default entry even during lookups',
            '`OrderedDict.move_to_end()` enables concise O(1) LRU cache implementations',
          ],
          examples: [
            {
              title: 'Grouping anagrams and building an LRU cache cleanly',
              body: 'Using `defaultdict(list)` and `OrderedDict` for two classic placement problems.',
              code: `from collections import Counter, OrderedDict, defaultdict


def group_anagrams(words: list[str]) -> list[list[str]]:
    groups: dict[tuple[int, ...], list[str]] = defaultdict(list)
    for w in words:
        counts = [0] * 26
        for ch in w.lower():
            if "a" <= ch <= "z":
                counts[ord(ch) - ord("a")] += 1
        groups[tuple(counts)].append(w)
    return list(groups.values())


class SimpleLRU:
    def __init__(self, capacity: int) -> None:
        self.capacity = capacity
        self.cache: OrderedDict[str, int] = OrderedDict()

    def get(self, key: str) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: str, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)


print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
print("Top 2 chars:", Counter("mississippi").most_common(2))`,
              language: 'python',
              explanation:
                'Using a 26-element count tuple as the dictionary key runs in O(L) per word instead of O(L log L) sorting. In `SimpleLRU`, `last=False` evicts the least recently used entry in O(1).',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `pair-sum-indices` in Python using a hash map, and implement `top_k_frequent(nums: list[int], k: int) -> list[int]` using `Counter` (then also write an O(n) bucket-sort version without `.most_common`).',
          commonMistakes: [
            'Checking `if dd[x] == 0:` on a `defaultdict(int)` and accidentally polluting `dd` with keys you never wanted.',
            'Passing `defaultdict(list())` instead of passing the callable `defaultdict(list)` (`TypeError`).',
            'Calling `popitem()` without `last=False` in an LRU cache, which evicts the *most* recently used key.',
          ],
          quickRevision: [
            'Why do we pass `list` (not `[]`) to `defaultdict`?',
            'What happens if you check `if dd["missing"]:` on a `defaultdict(list)`?',
            'How does `Counter("aab") - Counter("ab")` behave?',
          ],
          completionTask:
            'Solve `pair-sum-indices` and verify `SimpleLRU` evicts the exact least-recently-used key after a `get` refreshes an older item.',
          resources: [
            {
              type: 'problem',
              label: 'Pair Sum Indices',
              refId: 'pair-sum-indices',
              note: 'Apply O(n) single-pass hash map lookup.',
            },
            {
              type: 'lesson',
              label: 'Python Problem-Solving Idioms',
              refId: 'les-lang-python',
              note: 'Review `Counter` and `defaultdict` shortcuts.',
            },
          ],
          refLessonId: 'les-lang-python',
        },
      ],
    },
    {
      id: 'mod-s03-08',
      orderIndex: 8,
      title: 'Functions',
      dayRange: 'Days 20–22',
      summary:
        'Design clean, reusable functions while mastering parameter modes, LEGB scoping, the infamous mutable-default trap, closures, and decorators.',
      estimatedMinutes: 160,
      assessmentNote:
        'Demonstrate safe default arguments (`None` sentinel) and write a decorator that preserves metadata via `@functools.wraps`.',
      lessons: [
        {
          id: 'lp-s03-d20',
          orderIndex: 1,
          dayNumber: 20,
          title: 'Function Definitions, Parameters, `*args`/`**kwargs` & Return Values',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Define well-typed functions using positional, keyword, keyword-only (`*`), `*args`, and `**kwargs` parameters cleanly.',
          explanation:
            'Python functions return exactly one object; returning `a, b` actually packs a 2-tuple that callers unpack cleanly, and omitting `return` yields `None`. Flexible call signatures let you place required positional arguments first, optional defaults next, `*args` for variable positional inputs, keyword-only parameters after `*` (preventing cryptic boolean positional calls like `render(data, True, False)`), and `**kwargs` for pass-through options. Explicit type annotations do not enforce runtime checks by themselves, yet they dramatically improve readability and let static checkers catch bugs early.',
          keyConcepts: [
            'Parameter order: positional → defaults → `*args` → keyword-only → `**kwargs`',
            'Keyword-only parameters (after `*`) eliminate ambiguous boolean call sites',
            'Forwarding arguments cleanly with `*args` and `**kwargs` unpacking',
            'Functions without an explicit `return` implicitly return `None`',
          ],
          examples: [
            {
              title: 'Keyword-only flags and variadic argument forwarding',
              body: 'Creating a readable formatter API that avoids mystery positional booleans.',
              code: `def format_log(
    message: str,
    *tags: str,
    level: str = "INFO",
    uppercase: bool = False,
) -> str:
    prefix = f"[{level}]"
    tag_str = " ".join(f"#{t}" for t in tags)
    body = message.upper() if uppercase else message
    return f"{prefix} {body} {tag_str}".strip()


print(format_log("server started", "api", "v2"))
print(format_log("disk almost full", "ops", level="WARN", uppercase=True))`,
              language: 'python',
              explanation:
                'Because `level` and `uppercase` follow `*tags`, callers must name them explicitly, preventing accidental argument swapping.',
            },
          ],
          practiceTask:
            'Write `compute_stats(*values: float, ignore_negatives: bool = False) -> dict[str, float]` returning count, min, max, and mean (raising `ValueError` if no valid values remain).',
          commonMistakes: [
            'Placing a non-default parameter after a default parameter (`SyntaxError`).',
            'Forgetting to return the result in a recursive or helper function, leaving callers with `None`.',
            'Accepting raw `**kwargs` blindly when explicit named parameters make errors visible immediately.',
          ],
          quickRevision: [
            'What does a Python function return if execution falls off the end?',
            'How do you force a parameter like `reverse` to be keyword-only?',
            'Inside a function, what types are `args` and `kwargs`?',
          ],
          completionTask:
            'Verify `compute_stats` raises `ValueError` on empty input and all-negative input when `ignore_negatives=True`.',
        },
        {
          id: 'lp-s03-d21',
          orderIndex: 2,
          dayNumber: 21,
          title: 'Scope Rules (LEGB), Mutable Default Argument Trap & Pure Functions',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Trace variable resolution via LEGB, eliminate shared-state bugs caused by mutable default arguments, and prefer pure functions.',
          explanation:
            'Python resolves names in strict LEGB order: Local, Enclosing (nested functions), Global (module), and Built-in. Assigning anywhere inside a function marks that variable as local for the entire body, which triggers `UnboundLocalError` if you try to read a global with the same name before assigning it; use `nonlocal` for enclosing scope updates or—better—return new values instead of mutating shared state. Equally famous in Python interviews is the mutable default argument trap: default parameter expressions are evaluated *once* at `def` time, not on each call. Writing `def add_item(x, bucket=[]):` shares that exact same list across every call! Always default to `None` and allocate inside the function body.',
          keyConcepts: [
            'LEGB lookup order: Local → Enclosing → Global → Built-in',
            'Assignment marks a name local throughout the function (`UnboundLocalError`)',
            'Default values are evaluated once at function definition time (`bucket=None` pattern)',
            'Pure functions depend only on inputs and avoid hidden side effects',
          ],
          examples: [
            {
              title: 'Reproducing and fixing the mutable default argument bug',
              body: 'Side-by-side comparison proving why `None` sentinel initialization matters.',
              code: `def add_buggy(item: str, bucket: list[str] = []) -> list[str]:
    bucket.append(item)
    return bucket


def add_safe(item: str, bucket: list[str] | None = None) -> list[str]:
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket


print("Buggy:", add_buggy("a"), add_buggy("b"))   # ['a', 'b'] ['a', 'b']!
print("Safe:", add_safe("a"), add_safe("b"))      # ['a'] ['b']`,
              language: 'python',
              explanation:
                'Both calls to `add_buggy` mutate the exact same default list stored in `add_buggy.__defaults__`. `add_safe` creates a fresh list whenever the caller omits `bucket`.',
            },
          ],
          practiceTask:
            'Inspect `add_buggy.__defaults__` in Python, fix a snippet that raises `UnboundLocalError` inside a nested counter using `nonlocal`, and refactor a global-state accumulator into a pure function.',
          commonMistakes: [
            'Using `[]` or `{}` as default parameter values in helper functions or `__init__`.',
            'Shadowing built-in names like `list`, `sum`, `str`, or `id` with local variable names.',
            'Trying to rebind a global variable inside a function without realizing assignment makes it local.',
          ],
          quickRevision: [
            'When does Python evaluate default argument expressions?',
            'What do the four letters in LEGB stand for?',
            'Why does `x += 1` inside a function raise `UnboundLocalError` if `x` is only defined globally?',
          ],
          completionTask:
            'Confirm `add_safe` returns independent lists across repeated calls and explain `nonlocal` vs `global` in two sentences.',
        },
        {
          id: 'lp-s03-d22',
          orderIndex: 3,
          dayNumber: 22,
          title: 'First-Class Functions, Lambdas, Closures & Decorators',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Pass functions as arguments, avoid late-binding closure bugs in loops, and write reusable decorators with `@functools.wraps`.',
          explanation:
            'In Python, functions are first-class objects: you can store them in lists or dicts, pass them to `sorted`/`map`/`filter`, and return them from other functions. A closure captures variables from its enclosing scope by *reference*, not snapshot—so building lambdas inside a loop `[lambda: i for i in range(3)]` binds all three lambdas to the final value `2` unless you capture early (`lambda i=i: i`). Decorators build on closures to wrap cross-cutting behavior such as timing, logging, or retry logic around any function without modifying its body. Always apply `@functools.wraps(func)` inside the wrapper so `__name__`, docstrings, and signatures remain intact.',
          keyConcepts: [
            'First-class functions power callbacks, `sorted(key=...)`, and strategy dicts',
            'Late-binding closure trap in loops fixed via default parameter snapshot `i=i`',
            'Decorators transform `func` into `wrapper` cleanly via `@decorator` syntax',
            '`@functools.wraps(func)` preserves function metadata for debugging and introspection',
          ],
          examples: [
            {
              title: 'Timing decorator and late-binding closure fix',
              body: 'A practical benchmark decorator plus the classic loop-lambda interview question.',
              code: `import functools
import time
from collections.abc import Callable
from typing import ParamSpec, TypeVar

P = ParamSpec("P")
R = TypeVar("R")


def timed(func: Callable[P, R]) -> Callable[P, R]:
    @functools.wraps(func)
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed_ms = (time.perf_counter() - start) * 1000
        print(f"{func.__name__} took {elapsed_ms:.3f} ms")
        return result

    return wrapper


@timed
def sum_squares(n: int) -> int:
    return sum(i * i for i in range(n))


broken = [lambda: i for i in range(3)]
fixed = [lambda i=i: i for i in range(3)]
print("Broken:", [fn() for fn in broken])   # [2, 2, 2]
print("Fixed:", [fn() for fn in fixed])     # [0, 1, 2]
print("Sum:", sum_squares(10000))`,
              language: 'python',
              explanation:
                'Every function in `broken` reads the same loop variable `i`, which ends at `2`. In `fixed`, `i=i` evaluates at creation time, storing `0`, `1`, and `2` separately.',
            },
          ],
          practiceTask:
            'Write a parameterized decorator `@retry(max_attempts=3)` that retries a flaky callable on `RuntimeError` and re-raises the final error if all attempts fail; verify `decorated.__name__` is preserved.',
          commonMistakes: [
            'Forgetting `return result` inside the decorator wrapper, silently turning every return value into `None`.',
            'Omitting `@functools.wraps(func)`, causing all decorated functions to report `__name__ == "wrapper"`.',
            'Building closures inside a `for` loop without snapshotting the loop variable.',
          ],
          quickRevision: [
            'Why does `[lambda: i for i in range(3)]` produce `[2, 2, 2]`?',
            'What does `@functools.wraps(func)` copy onto `wrapper`?',
            'What are the three nested `def` layers needed for a decorator that accepts arguments like `@retry(3)`?',
          ],
          completionTask:
            'Test `@retry(max_attempts=3)` with a function that fails twice and succeeds on attempt three, and another that fails all three times.',
        },
      ],
    },
    {
      id: 'mod-s03-09',
      orderIndex: 9,
      title: 'Recursion',
      dayRange: 'Days 23–25',
      summary:
        'Trace call-stack frames rigorously, eliminate exponential recomputation with memoization, and master backtracking templates for subsets and permutations.',
      estimatedMinutes: 170,
      assessmentNote:
        'Draw the recursion tree and verify base cases plus pop/undo steps before running any backtracking solution.',
      lessons: [
        {
          id: 'lp-s03-d23',
          orderIndex: 1,
          dayNumber: 23,
          title: 'Recursion Fundamentals, Call Stack & Base-Case Design',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Design terminating recursive functions by separating base cases from strictly smaller subproblems, and trace stack depth precisely.',
          explanation:
            'Every recursive call pushes a new frame onto Python’s call stack holding its local variables and return address. Sound recursion rests on two pillars: a base case that returns directly without recursing, and a recursive step that moves strictly closer to that base case. If either pillar is flawed, Python raises `RecursionError` after roughly 1,000 frames (the default safety cap). Learning to visualize recursion trees—rather than tracing nested mental jumps blindly—lets you compute both time complexity (total nodes in the tree) and auxiliary space complexity (maximum depth of active frames on the stack).',
          keyConcepts: [
            'Base case stops growth; progress measure shrinks strictly toward it',
            'Call stack space equals maximum recursion depth `O(depth)`',
            'Pre-order work (before recursive call) vs post-order work (after returning)',
            'Fast exponentiation (`pow(a, b)`) reduces depth from O(b) to O(log b)',
          ],
          examples: [
            {
              title: 'Binary exponentiation in O(log n) recursive frames',
              body: 'Squaring half-powers cuts both runtime and stack depth logarithmically.',
              code: `def fast_power(base: float, exp: int) -> float:
    if exp < 0:
        return 1.0 / fast_power(base, -exp)
    if exp == 0:
        return 1.0
    half = fast_power(base, exp // 2)
    if exp % 2 == 0:
        return half * half
    return half * half * base


print(fast_power(2, 10))    # 1024.0
print(fast_power(2, -3))    # 0.125`,
              language: 'python',
              explanation:
                'Computing `half` once—rather than calling `fast_power(base, exp // 2) * fast_power(base, exp // 2)` twice—is what achieves O(log exp) instead of O(exp).',
            },
          ],
          practiceTask:
            'Implement recursive `sum_nested(obj)` (summing integers inside arbitrarily nested lists/tuples) and `is_palindrome_rec(s, left, right)` without slicing copies; trace frame count for depth 5.',
          commonMistakes: [
            'Forgetting `return` before a recursive call, so the caller receives `None`.',
            'Calling the same recursive subproblem twice (`half = f(n//2) * f(n//2)`), accidentally turning O(log n) into O(n).',
            'Slicing `s[1:-1]` at every recursive step, adding hidden O(n) copying per frame for O(n²) total time.',
          ],
          quickRevision: [
            'Why does passing indices `(left, right)` beat slicing `s[1:-1]` inside recursion?',
            'What determines the auxiliary space complexity of a recursive function?',
            'Why does `fast_power` store `half` in a local variable?',
          ],
          completionTask:
            'Verify `sum_nested([1, [2, (3, [4])], []]) == 10` and `fast_power(3, 5) == 243.0` with no redundant subcalls.',
          resources: [
            {
              type: 'lesson',
              label: 'Recursion Cheatsheet for Coding Interviews',
              refId: 'guide-guide-recursion-cheatsheet-for-coding-interviews',
              note: 'Study standard recursion tree templates and base-case checks.',
            },
          ],
          refLessonId: 'guide-guide-recursion-cheatsheet-for-coding-interviews',
        },
        {
          id: 'lp-s03-d24',
          orderIndex: 2,
          dayNumber: 24,
          title: 'Recursion Depth Limits, Memoization with `lru_cache` & Complexity',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Recognize overlapping subproblems, cache pure recursive calls with `functools.cache` / `lru_cache`, and convert deep recursion to iteration when needed.',
          explanation:
            'Naive Fibonacci `fib(n - 1) + fib(n - 2)` runs in O(2ⁿ) time because it recomputes identical subproblems millions of times. Memoization stores each state’s result once in a dictionary—reducing runtime to O(number of states × work per state). Python’s `@functools.cache` (unbounded) and `@functools.lru_cache(maxsize=...)` automate this for functions whose arguments are hashable. Note that Python does *not* optimize tail recursion, and raising `sys.setrecursionlimit` carelessly can crash the interpreter with a C stack overflow—for linear chains beyond ~1,000 steps (like linked lists or large grids), prefer an explicit stack or iterative loop.',
          keyConcepts: [
            'Overlapping subproblems turn exponential trees into polynomial DAGs via memoization',
            '`@functools.cache` requires all cached function arguments to be hashable',
            'Python lacks tail-call optimization (TCO); convert linear deep recursion to loops',
            'Time = unique states × transition cost; check stack depth before relying on recursion',
          ],
          examples: [
            {
              title: 'Climbing stairs: exponential vs memoized vs O(1)-space iterative',
              body: 'Comparing all three implementations on the exact same recurrence.',
              code: `from functools import cache


@cache
def climb_memo(n: int) -> int:
    if n <= 1:
        return 1
    return climb_memo(n - 1) + climb_memo(n - 2)


def climb_iter(n: int) -> int:
    prev, curr = 1, 1
    for _ in range(n - 1):
        prev, curr = curr, prev + curr
    return curr if n >= 0 else 0


print(climb_memo(35), climb_iter(35))
print("Cache info:", climb_memo.cache_info())`,
              language: 'python',
              explanation:
                '`climb_memo(35)` computes each state `0..35` exactly once (36 unique states), while `climb_iter` drops auxiliary space from O(n) down to O(1) with zero stack limit risk.',
            },
          ],
          practiceTask:
            'Write a memoized grid-path counter `unique_paths(rows, cols)` (moving only right or down) using `@cache`, inspect `cache_info()` hits vs misses, and rewrite it iteratively in O(cols) space.',
          commonMistakes: [
            'Applying `@cache` to a function that receives a `list` or `dict` (`TypeError: unhashable type`).',
            'Relying on `sys.setrecursionlimit(10**6)` instead of writing an iterative BFS/DFS or DP loop.',
            'Caching a function that reads mutable global state, returning stale answers after state changes.',
          ],
          quickRevision: [
            'Does CPython perform tail-call optimization?',
            'Why must arguments to `@cache` be hashable (e.g., tuples instead of lists)?',
            'How do you estimate runtime once a recursive function is memoized?',
          ],
          completionTask:
            'Verify `climb_iter(n) == climb_memo(n)` for `n = 0..40` and record hit/miss counts for `unique_paths(10, 10)`.',
          resources: [
            {
              type: 'lesson',
              label: 'Dynamic Programming: Memoization to Tabulation',
              refId: 'les-dsa-dp',
              note: 'Bridge memoized recursion directly to bottom-up DP tables.',
            },
          ],
          refLessonId: 'les-dsa-dp',
        },
        {
          id: 'lp-s03-d25',
          orderIndex: 3,
          dayNumber: 25,
          title: 'Backtracking Templates: Subsets & Choice Trees',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Implement choose–explore–unchoose backtracking cleanly while remembering to snapshot mutable path buffers (`path.copy()`).',
          explanation:
            'Backtracking systematically explores candidate decisions (include/exclude, pick next element, place a queen) and undoes each choice upon returning so one mutable `path` list can be reused across the entire search tree. A classic Python pitfall happens at the base case: writing `results.append(path)` stores references to the *same* mutable list, so once backtracking finishes popping everything, `results` becomes `[[], [], ...]`! Always append a snapshot `path.copy()` (or `path[:]`). Pruning invalid branches early—before recursing—dramatically cuts real runtime on combinatorial problems.',
          keyConcepts: [
            'Three-step template: choose (`append`) → explore (recurse) → unchoose (`pop`)',
            'Snapshot `results.append(path.copy())` at every valid solution node',
            'Passing `start` index prevents duplicate unordered combinations',
            'Pruning infeasible branches keeps search trees manageable',
          ],
          examples: [
            {
              title: 'Power set generation using choose–explore–unchoose',
              body: 'Generating all 2ⁿ subsets of distinct integers cleanly without aliasing bugs.',
              code: `def power_set(nums: list[int]) -> list[list[int]]:
    results: list[list[int]] = []
    path: list[int] = []

    def backtrack(idx: int) -> None:
        if idx == len(nums):
            results.append(path.copy())
            return
        # Exclude nums[idx]
        backtrack(idx + 1)
        # Include nums[idx]
        path.append(nums[idx])
        backtrack(idx + 1)
        path.pop()

    backtrack(0)
    return results


print(power_set([1, 2, 3]))`,
              language: 'python',
              explanation:
                'Every element creates two branches (exclude or include), yielding 2ⁿ leaf snapshots. `path.pop()` restores the buffer identically before returning to the parent frame.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `generate-power-set` in Python, then extend the template to `combination_sum(candidates, target)` with early pruning when `remaining < 0`.',
          commonMistakes: [
            'Writing `results.append(path)` instead of `results.append(path.copy())`, resulting in a list of empty lists.',
            'Forgetting `path.pop()` after the recursive call, leaking stale choices into sibling branches.',
            'Iterating `for i in range(len(nums))` instead of `range(start, len(nums))` when order does not matter, generating duplicate sets.',
          ],
          quickRevision: [
            'Why does `results.append(path)` produce empty lists at the end of backtracking?',
            'What is the time and output space complexity of generating all subsets of `n` elements?',
            'How does `start` differ between generating combinations vs permutations?',
          ],
          completionTask:
            'Pass `generate-power-set` including empty input `[ ]` → `[[]]` and verify output length equals `2 ** len(nums)`.',
          resources: [
            {
              type: 'problem',
              label: 'Generate Power Set',
              refId: 'generate-power-set',
              note: 'Implement include/exclude backtracking with safe snapshot copying.',
            },
          ],
        },
      ],
    },
    {
      id: 'mod-s03-10',
      orderIndex: 10,
      title: 'Comprehensions',
      dayRange: 'Days 26–27',
      summary:
        'Write concise, idiomatic list, dict, and set comprehensions alongside lazy generator expressions and `yield` pipelines that scale to huge inputs.',
      estimatedMinutes: 100,
      assessmentNote:
        'Keep comprehensions readable (at most two clauses) and prove constant memory for a generator pipeline.',
      lessons: [
        {
          id: 'lp-s03-d26',
          orderIndex: 1,
          dayNumber: 26,
          title: 'List, Set & Dict Comprehensions with Readability Rules',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Transform and filter sequences concisely with list, set, and dict comprehensions while knowing when a plain `for` loop reads better.',
          explanation:
            'Comprehensions let you express map-and-filter pipelines declaratively, and CPython compiles them tightly so they often beat manual `.append()` loops. Notice the syntax position of `if`: a trailing `if cond` *filters* items out (`[x for x in nums if x > 0]`), whereas a value-transform ternary sits *before* `for` (`["even" if x % 2 == 0 else "odd" for x in nums]`). Nested comprehensions follow the exact left-to-right order of nested `for` loops. Good Python judgment knows where to stop: once a comprehension needs three clauses or side effects like `print()`, switch back to a clean multi-line loop.',
          keyConcepts: [
            'Filter `if` goes at the end; ternary `a if cond else b` goes at the start',
            'Dict comprehension `{k: v for ...}` and set comprehension `{expr for ...}`',
            'Flattening nested lists reads outer-loop first, inner-loop second',
            'Avoid side-effect comprehensions (never replace simple loops that only `print` or mutate)',
          ],
          examples: [
            {
              title: 'List, dict, set, and flattening comprehensions in action',
              body: 'Side-by-side filtering, value remapping, dict inversion, and 2D flattening.',
              code: `raw_scores = {"riya": 88, "dev": 42, "kabir": 91, "ananya": 76}
passed = {name.title(): score for name, score in raw_scores.items() if score >= 50}
labels = ["pass" if s >= 50 else "fail" for s in raw_scores.values()]

matrix = [[1, 2], [3, 4, 5], [6]]
flat = [val for row in matrix for val in row]
unique_mod3 = {val % 3 for val in flat}

print("Passed:", passed)
print("Labels:", labels)
print("Flat:", flat, "Unique mod 3:", unique_mod3)`,
              language: 'python',
              explanation:
                'Notice how `[val for row in matrix for val in row]` reads cleanly left-to-right: first pick `row` from `matrix`, then pick `val` from `row`.',
            },
          ],
          practiceTask:
            'Rewrite three multi-line loops into comprehensions: (1) transpose a rectangular matrix, (2) build a lowercase word-length dict skipping words shorter than 3 chars, and (3) extract unique sorted file extensions from a list of filenames.',
          commonMistakes: [
            'Putting `if ... else ...` *after* `for`, which triggers `SyntaxError`.',
            'Reversing the nesting order when flattening a 2D list (`[val for val in row for row in matrix]` raises `NameError`).',
            'Using a list comprehension purely to call `.append()` on an external list, wasting a dummy list of `None`s.',
          ],
          quickRevision: [
            'Where does `if/else` sit in a comprehension vs a filtering `if`?',
            'In what order do multiple `for` clauses execute inside a list comprehension?',
            'When should you prefer a normal `for` loop over a comprehension?',
          ],
          completionTask:
            'Verify all three rewritten comprehensions pass assertions on empty and edge-case inputs.',
        },
        {
          id: 'lp-s03-d27',
          orderIndex: 2,
          dayNumber: 27,
          title: 'Generator Expressions, `yield` & Lazy Memory-Efficient Pipelines',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Stream arbitrarily large sequences in O(1) memory using generator expressions, `yield`, and `yield from` pipelines.',
          explanation:
            'A list comprehension builds every output item eagerly in RAM before returning, whereas swapping brackets `[...]` for parentheses `(...)` creates a lazy generator that produces one item at a time on demand via `next()`. Generator functions containing `yield` suspend their local frame between items and resume right after `yield`—ideal for streaming large log files, infinite sequences, or chaining transformations into `sum()`, `any()`, `all()`, and `max()`. Remember the one critical caveat: generators are single-pass iterators; once exhausted, looping over them a second time yields zero elements.',
          keyConcepts: [
            'Generator expression `(x * x for x in range(n))` uses O(1) memory',
            '`yield` suspends and resumes function state lazily across iterations',
            '`any()` / `all()` short-circuit immediately when paired with generator expressions',
            'Exhaustion trap: generators can be iterated only once unless recreated',
          ],
          examples: [
            {
              title: 'Chunked streaming pipeline and memory check',
              body: 'Batching and filtering records lazily without loading the entire dataset into a list.',
              code: `import sys
from collections.abc import Iterable, Iterator
from typing import TypeVar

T = TypeVar("T")


def batched(iterable: Iterable[T], size: int) -> Iterator[list[T]]:
    if size <= 0:
        raise ValueError("size must be positive")
    chunk: list[T] = []
    for item in iterable:
        chunk.append(item)
        if len(chunk) == size:
            yield chunk
            chunk = []
    if chunk:
        yield chunk


eager = [x * x for x in range(100_000)]
lazy = (x * x for x in range(100_000))
print("List bytes:", sys.getsizeof(eager), "| Gen bytes:", sys.getsizeof(lazy))
print("Batches:", list(batched(range(7), 3)))
print("Any multiple of 97?", any(x > 0 and x % 97 == 0 for x in range(1000)))`,
              language: 'python',
              explanation:
                'The list holds 100,000 object pointers in RAM, while the generator object occupies only ~200 bytes regardless of `range` size. Notice also `if chunk:` flushes the trailing partial batch.',
            },
          ],
          practiceTask:
            'Write a lazy Fibonacci generator `fib_gen()` and compose a pipeline with `itertools.islice` that sums the first 10 even Fibonacci numbers without materializing any full list.',
          commonMistakes: [
            'Iterating over a generator twice (e.g., calling `sum(gen)` and then `len(list(gen))`), getting `0` the second time.',
            'Expecting `gen[0]` or `len(gen)` to work on a generator (`TypeError`).',
            'Forgetting to yield the final incomplete batch after exiting a chunking loop.',
          ],
          quickRevision: [
            'Why does `sum(x * x for x in range(n))` consume dramatically less RAM than `sum([x * x for x in range(n)])`?',
            'What happens if you pass the same generator object into `max(g)` and then `min(g)`?',
            'Why does `any(...)` stop early when given a generator expression?',
          ],
          completionTask:
            'Verify your `fib_gen` pipeline yields exact answers and measure `sys.getsizeof` comparing eager vs lazy at `n = 200_000`.',
        },
      ],
    },
    {
      id: 'mod-s03-11',
      orderIndex: 11,
      title: 'File Handling',
      dayRange: 'Days 28–29',
      summary:
        'Work safely with `pathlib`, UTF-8 text streams, context managers (`with`), structured CSV/JSON files, and line-by-line large-file processing.',
      estimatedMinutes: 105,
      assessmentNote:
        'Write a streaming CSV/JSON analyzer that closes file handles deterministically even when malformed lines occur.',
      lessons: [
        {
          id: 'lp-s03-d28',
          orderIndex: 1,
          dayNumber: 28,
          title: 'Context Managers (`with`), Text/Binary Modes & Encodings',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Use `pathlib.Path` and `with open(..., encoding="utf-8")` to guarantee leak-free, cross-platform file I/O.',
          explanation:
            'Always open files inside a `with` context manager: Python guarantees `file.__exit__()` closes the OS file descriptor even if an exception aborts halfway through reading or writing. Specify `encoding="utf-8"` explicitly on text files because default encodings vary across Windows, macOS, and Linux, producing subtle Unicode failures. Prefer `pathlib.Path` over manual string concatenation (`dir + "/" + file`) so path joining, suffix swapping, and directory creation (`mkdir(parents=True, exist_ok=True)`) work identically everywhere. Remember that file mode `"w"` truncates existing contents immediately, whereas `"a"` appends and `"x"` safely refuses to overwrite an existing file.',
          keyConcepts: [
            'Context managers guarantee cleanup via `__enter__` / `__exit__` even on exceptions',
            'Explicit `encoding="utf-8"` prevents OS-dependent `UnicodeDecodeError`',
            '`pathlib.Path` (`/` operator, `.read_text()`, `.exists()`, `.parent`) over fragile string paths',
            'Line-by-line iteration (`for line in f:`) avoids loading multi-GB files with `.read()`',
          ],
          examples: [
            {
              title: 'Cross-platform `pathlib` write, read, and line streaming',
              body: 'Creating a parent directory safely and counting matching lines lazily.',
              code: `from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    log_path = Path(tmp) / "logs" / "app.txt"
    log_path.parent.mkdir(parents=True, exist_ok=True)

    lines = ["INFO started", "WARN slow query", "ERROR timeout", "INFO ok"]
    with log_path.open("w", encoding="utf-8") as handle:
        for entry in lines:
            handle.write(entry + "\\n")

    error_lines = 0
    with log_path.open("r", encoding="utf-8") as handle:
        for raw_line in handle:
            if raw_line.strip().startswith("ERROR"):
                error_lines += 1

    print(f"Found {error_lines} ERROR line(s) in {log_path.name}")`,
              language: 'python',
              explanation:
                'Iterating `for raw_line in handle:` streams one line at a time using constant memory, and `TemporaryDirectory` cleans up automatically when the `with` block exits.',
            },
          ],
          practiceTask:
            'Write a script using `pathlib.Path` that copies a UTF-8 text file while adding 1-based line numbers, trimming trailing whitespace, and skipping blank lines without reading the entire file into RAM.',
          commonMistakes: [
            'Calling `open()` without `with` and leaking open file handles when an exception interrupts execution.',
            'Omitting `encoding="utf-8"`, causing failures on accented names or symbols across operating systems.',
            'Opening an important file with mode `"w"` instead of `"a"` or `"x"`, silently erasing previous contents.',
          ],
          quickRevision: [
            'What advantage does `with open(...)` offer over manual `f.close()`?',
            'What is the difference between file modes `"w"`, `"a"`, and `"x"`?',
            'Why should `encoding="utf-8"` always be passed explicitly for text files?',
          ],
          completionTask:
            'Run your line-numbering utility on a sample file containing Unicode characters and blank lines, and verify exact output line count.',
        },
        {
          id: 'lp-s03-d29',
          orderIndex: 2,
          dayNumber: 29,
          title: 'Parsing CSV, JSON & Streaming Large Log Files Safely',
          lessonType: 'PRACTICE',
          estimatedMinutes: 55,
          objective:
            'Read and write structured CSV and JSON data reliably using Python’s standard `csv` and `json` modules instead of naive `.split(",")`.',
          explanation:
            'Splitting CSV rows with `line.split(",")` breaks immediately on quoted fields containing commas (such as `"Mumbai, IN"`). Python’s `csv.DictReader` handles quotes, escapes, and header mapping cleanly, while writing CSV files should pass `newline=""` to prevent blank extra lines on Windows. For JSON, `json.load`/`json.dump` stream directly between files and Python dicts/lists, and `json.dumps(..., indent=2, sort_keys=True)` produces deterministic readable output. Watch out for JSON type limits: sets and tuples do not round-trip natively (tuples become lists, and dict keys must be strings).',
          keyConcepts: [
            '`csv.DictReader` / `csv.DictWriter` with `newline=""` handles quoted commas safely',
            '`json.loads` / `json.dumps` (strings) vs `json.load` / `json.dump` (file objects)',
            'Safe streaming aggregation converts numeric strings explicitly (`float(row["amount"])`)',
            'Never use `eval()` or untrusted `pickle.load()` to parse external data',
          ],
          examples: [
            {
              title: 'Aggregating a CSV file with quoted commas into a JSON report',
              body: 'Reading rows lazily via `io.StringIO` / file handles and summarizing totals per category.',
              code: `import csv
import io
import json
from collections import defaultdict

sample_csv = """item,city,amount
Laptop,"Bengaluru, IN",65000
Mouse,"Pune, IN",1200
Keyboard,"Bengaluru, IN",3500
"""

totals: dict[str, int] = defaultdict(int)
reader = csv.DictReader(io.StringIO(sample_csv))
for row in reader:
    totals[row["city"]] += int(row["amount"])

report = json.dumps(dict(sorted(totals.items())), indent=2)
print(report)`,
              language: 'python',
              explanation:
                'Notice `"Bengaluru, IN"` contains an internal comma; `csv.DictReader` keeps it intact as one field whereas `.split(",")` would shift `amount` into the wrong column.',
            },
          ],
          practiceTask:
            'Write a script that generates a small CSV of student submissions (including a quoted comment with a comma), aggregates per-track averages with `csv.DictReader`, and writes a sorted JSON summary file.',
          commonMistakes: [
            'Parsing CSV rows with `.split(",")` and corrupting columns whenever values contain commas.',
            'Confusing `json.load` (file handle) with `json.loads` (string), triggering `TypeError`.',
            'Forgetting `newline=""` when opening files for `csv.writer` / `csv.DictWriter`.',
          ],
          quickRevision: [
            'When do you use `json.loads` vs `json.load`?',
            'Why does `line.split(",")` fail on real-world CSV data?',
            'Why is `pickle.load` unsafe for untrusted downloaded files?',
          ],
          completionTask:
            'Confirm your JSON report parses back cleanly with `json.loads` and matches hand-calculated averages including quoted commas.',
        },
      ],
    },
    {
      id: 'mod-s03-12',
      orderIndex: 12,
      title: 'Exception Handling',
      dayRange: 'Days 30–31',
      summary:
        'Catch specific exceptions cleanly, use `else`/`finally` properly, define informative custom exception classes, and read Python tracebacks bottom-up.',
      estimatedMinutes: 100,
      assessmentNote:
        'Verify zero bare `except:` clauses remain and test both success and failure cleanup paths.',
      lessons: [
        {
          id: 'lp-s03-d30',
          orderIndex: 1,
          dayNumber: 30,
          title: 'Exception Hierarchy, `try`/`except`/`else`/`finally` & Raising Errors',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Handle expected runtime failures narrowly using specific exception classes, `else` for success-only logic, and `finally` for guaranteed cleanup.',
          explanation:
            'Python organizes errors under `BaseException`, with `KeyboardInterrupt` and `SystemExit` sitting alongside—not inside—`Exception`. Catching a bare `except:` swallows Ctrl-C interrupts and masks typos like `NameError` or `AttributeError`. Instead, keep the `try:` block as small as possible around the single operation that can fail, catch only the specific exception type (e.g., `(ValueError, ZeroDivisionError)`), put code that should run only when *no* exception occurred in `else:`, and place guaranteed teardown in `finally:`. When re-raising inside a wrapper error, use `raise NewError("msg") from err` to preserve the original root-cause traceback.',
          keyConcepts: [
            'Inherit/catch from `Exception` subclasses, never bare `except:`',
            'Four-part control flow: `try` → `except` (on error) → `else` (no error) → `finally` (always)',
            'Smallest possible `try` scope prevents masking unrelated bugs',
            'Exception chaining with `raise CustomError(...) from original`',
          ],
          examples: [
            {
              title: 'Minimal `try` scope with `else`, `finally`, and clean chaining',
              body: 'Parsing an integer safely while distinguishing syntax bugs from bad user text.',
              code: `def parse_positive_int(raw: str) -> int:
    try:
        value = int(raw.strip())
    except ValueError as err:
        raise ValueError(f"Expected an integer, got {raw!r}") from err
    else:
        if value <= 0:
            raise ValueError(f"Expected a positive integer, got {value}")
        return value
    finally:
        # Teardown hooks (metrics, lock release) run whether returning or raising
        pass


for sample in ["42", " 0 ", "abc"]:
    try:
        print(sample, "->", parse_positive_int(sample))
    except ValueError as exc:
        print(sample, "error:", exc)`,
              language: 'python',
              explanation:
                'Keeping only `int(raw.strip())` inside `try` guarantees `ValueError` comes from parsing, while `else` validates domain positivity cleanly.',
            },
          ],
          practiceTask:
            'Refactor a function containing a broad `except Exception: return 0` into specific `KeyError`, `ValueError`, and `ZeroDivisionError` handlers with clear contextual error messages and a verified `finally` log.',
          commonMistakes: [
            'Writing bare `except: pass`, silently swallowing bugs and even `KeyboardInterrupt`.',
            'Wrapping 40 lines inside one giant `try:` block so a `TypeError` gets misreported as a missing file.',
            'Putting `return` inside `finally:`, which silently overrides and discards an active exception!',
          ],
          quickRevision: [
            'Why is bare `except:` dangerous compared to `except ValueError:`?',
            'When does the `else:` clause in a `try` statement execute?',
            'What happens if a `finally:` block executes a `return` while an exception is propagating?',
          ],
          completionTask:
            'Verify all three error types raise or report distinct messages without swallowing unexpected `TypeError` inputs.',
        },
        {
          id: 'lp-s03-d31',
          orderIndex: 2,
          dayNumber: 31,
          title: 'Custom Exceptions, Defensive Parsing & Debugging Tracebacks',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective:
            'Design domain-specific exception hierarchies and systematically diagnose nested Python tracebacks from the bottom line upward.',
          explanation:
            'Larger applications benefit from domain-specific exceptions (such as `ConfigError` or `InsufficientFundsError`) that inherit from `Exception` or a shared project base error. Callers can then catch the base error broadly at API boundaries or target a specific leaf failure when recovery differs. When reading a traceback, resist panic and read bottom-up: the final line names the exact exception type and message, the frame directly above identifies the failing line, and earlier frames trace *how* invalid state arrived there. Logging offending inputs alongside row indices speeds debugging dramatically.',
          keyConcepts: [
            'Domain exception hierarchy rooted at a base class (e.g., `class AppError(Exception): pass`)',
            'Attaching structured context fields (e.g., `line_no`, `field`) to custom exceptions',
            'Bottom-up traceback reading: exception → failing site → call chain',
            'EAFP ("easier to ask forgiveness than permission") vs LBYL ("look before you leap")',
          ],
          examples: [
            {
              title: 'Structured record parser with domain exception context',
              body: 'Collecting row-level failures cleanly instead of aborting blindly on the first bad row.',
              code: `class RecordParseError(Exception):
    def __init__(self, line_no: int, reason: str) -> None:
        super().__init__(f"Line {line_no}: {reason}")
        self.line_no = line_no
        self.reason = reason


def parse_row(line_no: int, line: str) -> tuple[str, int]:
    parts = [p.strip() for p in line.split(":")]
    if len(parts) != 2:
        raise RecordParseError(line_no, "expected 'name:score'")
    name, raw_score = parts
    try:
        score = int(raw_score)
    except ValueError as err:
        raise RecordParseError(line_no, f"invalid score {raw_score!r}") from err
    return name, score


rows = ["Riya:92", "bad_line", "Dev:ninety", "Kabir:85"]
valid: list[tuple[str, int]] = []
errors: list[str] = []
for idx, text in enumerate(rows, start=1):
    try:
        valid.append(parse_row(idx, text))
    except RecordParseError as exc:
        errors.append(str(exc))

print("Valid:", valid)
print("Errors:", errors)`,
              language: 'python',
              explanation:
                'Callers receive both structured `line_no` metadata and a readable message, allowing batch jobs to skip corrupt rows while reporting every bad line clearly.',
            },
          ],
          practiceTask:
            'Build a config validator with `ConfigError` base class and subclasses `MissingKeyError` and `InvalidRangeError`, validating a dict of server settings (`host`, `port` 1–65535, `workers` ≥ 1) and collecting all errors in one report.',
          commonMistakes: [
            'Raising raw generic `Exception("failed")` instead of descriptive built-in or custom subclasses.',
            'Calling `super().__init__` incorrectly or forgetting to pass the formatted message so `str(err)` prints blank.',
            'Only reading the top line of a traceback instead of starting at the bottom line.',
          ],
          quickRevision: [
            'Which line of a Python traceback tells you the exact exception class and message?',
            'Why define a shared base class like `ConfigError(Exception)` for related errors?',
            'Give one example where EAFP (`try`/`except`) is cleaner than LBYL (`if` checks).',
          ],
          completionTask:
            'Pass tests asserting exact subclass types (`MissingKeyError`, `InvalidRangeError`) and verify valid configs return clean typed output.',
        },
      ],
    },
    {
      id: 'mod-s03-13',
      orderIndex: 13,
      title: 'OOP in Python',
      dayRange: 'Days 32–35',
      summary:
        'Model clean Python classes using instance/class attributes, `@property`, dunder methods, `@dataclass`, inheritance & MRO, composition, duck typing, and ABCs.',
      estimatedMinutes: 225,
      assessmentNote:
        'Build a mini library/inventory domain model favoring composition over deep inheritance and implementing clean `__repr__` and validation.',
      lessons: [
        {
          id: 'lp-s03-d32',
          orderIndex: 1,
          dayNumber: 32,
          title: 'Classes, `__init__`, Instance vs Class Attributes & Methods',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Distinguish instance state (`self.x`), shared class attributes, `@classmethod` alternative constructors, and `@staticmethod` helpers.',
          explanation:
            'In Python OOP, `self` is simply the explicit first parameter referring to the newly constructed instance—no hidden pointer syntax. Class attributes live once on the class object and are shared across every instance, which makes them perfect for immutable constants (`MAX_RETRIES = 3`) yet dangerous for mutable defaults like `items = []` (mutating `self.items.append()` shares state across *all* instances!). Use `@classmethod` when a method needs the class `cls` itself—most famously for alternate constructors like `User.from_csv(...)`—and `@staticmethod` for pure helper functions grouped logically inside the class namespace.',
          keyConcepts: [
            'Instance attributes initialized inside `__init__` via `self.attr`',
            'Mutable class-attribute trap: never store shared `[]` or `{}` at class level',
            '`@classmethod` receives `cls` and supports subclass-safe factory constructors',
            '`@staticmethod` receives neither `self` nor `cls` (pure namespace helper)',
          ],
          examples: [
            {
              title: 'Safe instance state with `@classmethod` constructor',
              body: 'Parsing a bank account record without leaking mutable state across instances.',
              code: `class BankAccount:
    currency: str = "INR"  # immutable class attribute

    def __init__(self, owner: str, balance: float = 0.0) -> None:
        if balance < 0:
            raise ValueError("Initial balance cannot be negative")
        self.owner = owner
        self.balance = balance
        self.history: list[str] = []  # fresh list per instance

    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self.balance += amount
        self.history.append(f"+{amount:.2f}")

    @classmethod
    def from_record(cls, line: str) -> "BankAccount":
        owner, raw_bal = line.split(",")
        return cls(owner.strip(), float(raw_bal))


acct = BankAccount.from_record("Riya, 1500")
acct.deposit(250)
print(acct.owner, acct.balance, acct.currency, acct.history)`,
              language: 'python',
              explanation:
                'Returning `cls(...)` rather than hardcoding `BankAccount(...)` ensures any future subclass calling `from_record` returns an instance of that subclass.',
            },
          ],
          practiceTask:
            'Design a `StudentProfile` class with immutable constant `PASS_SCORE = 40`, per-instance `scores: list[int]`, `average()`, and `@classmethod from_dict(cls, payload)`. Verify two instances never share `scores`.',
          commonMistakes: [
            'Declaring `scores = []` directly inside the class body instead of `self.scores = []` inside `__init__`.',
            'Forgetting `self` in an instance method signature (`TypeError: takes 0 positional arguments but 1 was given`).',
            'Hardcoding the class name inside `@classmethod` instead of calling `cls(...)`.',
          ],
          quickRevision: [
            'Why is `items = []` dangerous at class scope?',
            'When should you choose `@classmethod` over `@staticmethod`?',
            'What happens internally when you call `acct.deposit(250)`?',
          ],
          completionTask:
            'Create two `StudentProfile` instances, append grades to one, and assert the other’s `scores` remains empty.',
          resources: [
            {
              type: 'lesson',
              label: 'The Four OOP Pillars & SOLID',
              refId: 'les-oop-solid',
              note: 'Map Python classes to encapsulation, abstraction, and SOLID design.',
            },
          ],
          refLessonId: 'les-oop-solid',
        },
        {
          id: 'lp-s03-d33',
          orderIndex: 2,
          dayNumber: 33,
          title: 'Encapsulation, `@property`, Dunder Methods & Dataclasses',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Expose validated attributes via `@property`, customize Python protocols via dunder methods, and eliminate boilerplate with `@dataclass`.',
          explanation:
            'Python favors clean attribute access over Java-style `getX()`/`setX()` boilerplate because `@property` lets you start with plain attributes and add validation later without breaking callers. Single leading underscore (`_balance`) signals internal/protected convention; double underscore (`__x`) triggers name mangling (`_Class__x`) primarily to avoid accidental subclass collisions, not true cryptographic privacy. Special dunder methods (`__repr__`, `__str__`, `__eq__`, `__lt__`, `__len__`) integrate your classes with Python’s built-ins. For data-carrying records, `@dataclass` generates `__init__`, `__repr__`, and `__eq__` automatically—remember `field(default_factory=list)` for mutable defaults!',
          keyConcepts: [
            '`@property` and `@attr.setter` guard invariants without changing call-site syntax',
            'Naming conventions: `_internal` (protected hint) vs `__mangled` (collision avoidance)',
            'Developer-facing `__repr__` vs user-facing `__str__`, plus `__eq__` / `__lt__`',
            '`@dataclass(frozen=True)` creates immutable hashable value objects cleanly',
          ],
          examples: [
            {
              title: 'Validated `@property` and immutable `@dataclass`',
              body: 'Preventing negative prices and safely initializing mutable dataclass lists.',
              code: `from dataclasses import dataclass, field


@dataclass(frozen=True, order=True)
class Point:
    x: float
    y: float


@dataclass
class Cart:
    owner: str
    items: list[str] = field(default_factory=list)
    _discount: float = 0.0

    @property
    def discount(self) -> float:
        return self._discount

    @discount.setter
    def discount(self, rate: float) -> None:
        if not (0.0 <= rate <= 0.5):
            raise ValueError("Discount must be between 0.0 and 0.5")
        self._discount = rate


p1, p2 = Point(1, 2), Point(3, 0)
print("Ordered:", p1 < p2, "| Hashable set len:", len({p1, p2, Point(1, 2)}))
cart = Cart("Dev")
cart.discount = 0.2
print(cart, "discount:", cart.discount)`,
              language: 'python',
              explanation:
                '`frozen=True` makes `Point` immutable and hashable, while `field(default_factory=list)` ensures every `Cart` gets its own `items` list.',
            },
          ],
          practiceTask:
            'Build a `Temperature` class storing Celsius with validated `@property` setter (rejecting values below `-273.15`), a read-only `fahrenheit` property, and clean `__repr__`, `__eq__`, and `__lt__`.',
          commonMistakes: [
            'Writing `items: list[str] = []` in a `@dataclass` (Python immediately raises `ValueError: mutable default`).',
            'Writing `self.discount = rate` inside the `discount` setter instead of `self._discount = rate`, causing infinite recursion.',
            'Believing `__private` makes an attribute inaccessible rather than simply name-mangled.',
          ],
          quickRevision: [
            'Why does `@dataclass` reject `items: list[str] = []`?',
            'What is the difference between `__repr__` and `__str__`?',
            'Why does `self.x = val` inside `@x.setter` cause `RecursionError`?',
          ],
          completionTask:
            'Assert `Temperature(-300)` raises `ValueError`, `Temperature(0).fahrenheit == 32.0`, and sorting a list of `Temperature` objects works.',
        },
        {
          id: 'lp-s03-d34',
          orderIndex: 3,
          dayNumber: 34,
          title: 'Inheritance, `super()`, Method Resolution Order (MRO) & Composition',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Use inheritance strictly for true "is-a" specialization, trace C3 linearization MRO in multiple inheritance, and prefer composition for "has-a" reuse.',
          explanation:
            'Inheritance allows a subclass to specialize behavior, and `super()` delegates cooperatively along the class’s Method Resolution Order (`cls.__mro__`), computed via C3 linearization. Even in diamond inheritance graphs, cooperative `super()` ensures the shared base class `__init__` runs exactly once rather than twice. Still, experienced engineers default to *composition* ("a Service *has a* Notifier") over deep inheritance chains ("a Manager *is an* Employee *is a* Person *is an* Entity"), because composition keeps modules decoupled and easy to swap during testing.',
          keyConcepts: [
            '`super()` follows `cls.__mro__`, not strictly the direct syntactic parent',
            'C3 linearization prevents duplicate base execution in diamond hierarchies',
            'Prefer composition ("has-a") over inheritance ("is-a") for flexible reuse',
            '`isinstance(obj, Base)` handles subclasses properly, unlike `type(obj) is Base`',
          ],
          examples: [
            {
              title: 'Cooperative `super()` diamond MRO and composition',
              body: 'Inspecting `mro()` and verifying each initializer runs exactly once.',
              code: `class Base:
    def __init__(self, **kwargs: object) -> None:
        print("Base.__init__")


class TimestampMixin(Base):
    def __init__(self, created_at: str, **kwargs: object) -> None:
        print("TimestampMixin.__init__")
        super().__init__(**kwargs)
        self.created_at = created_at


class TagMixin(Base):
    def __init__(self, tag: str, **kwargs: object) -> None:
        print("TagMixin.__init__")
        super().__init__(**kwargs)
        self.tag = tag


class Note(TimestampMixin, TagMixin):
    def __init__(self, text: str, created_at: str, tag: str) -> None:
        super().__init__(created_at=created_at, tag=tag)
        self.text = text


note = Note("Review MRO", "2026-01-10", "python")
print("MRO:", [cls.__name__ for cls in Note.__mro__])`,
              language: 'python',
              explanation:
                'Because both mixins invoke `super().__init__(**kwargs)`, `Note` runs `TimestampMixin → TagMixin → Base` once each with zero double initialization.',
            },
          ],
          practiceTask:
            'Design a notification system first using inheritance and then refactored to composition (injecting an `EmailSender` or `SmsSender` object into `AlertService`), and compare how easily you can test `AlertService` with a fake sender.',
          commonMistakes: [
            'Calling `Parent.__init__(self)` directly in multiple inheritance, causing the diamond base `__init__` to execute twice.',
            'Checking `type(x) == Base` instead of `isinstance(x, Base)`, breaking polymorphic subclasses.',
            'Using inheritance purely to reuse two utility methods from an unrelated class.',
          ],
          quickRevision: [
            'How can you inspect Python’s exact method lookup order for class `C`?',
            'Why does `super()` work better than `ParentClass.__init__(self)` in mixins?',
            'What rule of thumb distinguishes inheritance from composition?',
          ],
          completionTask:
            'Print `Note.__mro__` by hand first, verify it matches Python’s output, and write a unit test using a fake sender injected into `AlertService`.',
        },
        {
          id: 'lp-s03-d35',
          orderIndex: 4,
          dayNumber: 35,
          title: 'Polymorphism, Duck Typing, Abstract Base Classes & Mini Domain Model',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective:
            'Combine duck typing, `typing.Protocol`, and `abc.ABC` to build a clean, testable mini domain model.',
          explanation:
            'Python supports polymorphism without rigid hierarchies through duck typing ("if it implements `.send()`, it works"). When you want explicit interface contracts checked at instantiation time, inherit from `abc.ABC` and decorate required methods with `@abstractmethod` so incomplete subclasses fail immediately when created. Alternatively, `typing.Protocol` gives structural static typing without forcing classes to share a base class. Building a small end-to-end OOP design—like a campus library checkout system—pulls encapsulation, custom exceptions, composition, and polymorphism together into interview-ready architecture.',
          keyConcepts: [
            'Duck typing relies on shared method behavior instead of shared inheritance',
            '`abc.ABC` + `@abstractmethod` enforces required overrides at instantiation time',
            '`typing.Protocol` expresses structural interfaces for static type checkers',
            'Combining dataclasses, custom exceptions, and composition in clean OOD',
          ],
          examples: [
            {
              title: 'Abstract pricing strategy with polymorphic checkout',
              body: 'Enforcing a pricing contract across discount strategies via `ABC`.',
              code: `from abc import ABC, abstractmethod
from dataclasses import dataclass


class DiscountPolicy(ABC):
    @abstractmethod
    def apply(self, subtotal: float) -> float:
        ...


class NoDiscount(DiscountPolicy):
    def apply(self, subtotal: float) -> float:
        return subtotal


class PercentDiscount(DiscountPolicy):
    def __init__(self, percent: float) -> None:
        if not (0 <= percent <= 50):
            raise ValueError("percent must be between 0 and 50")
        self.percent = percent

    def apply(self, subtotal: float) -> float:
        return round(subtotal * (1 - self.percent / 100), 2)


@dataclass
class Checkout:
    policy: DiscountPolicy

    def total(self, items: list[float]) -> float:
        return self.policy.apply(sum(items))


print(Checkout(NoDiscount()).total([400, 600]))
print(Checkout(PercentDiscount(15)).total([400, 600]))`,
              language: 'python',
              explanation:
                'Attempting `DiscountPolicy()` or a subclass omitting `apply()` raises `TypeError` immediately, keeping pricing plugins safe while `Checkout` remains closed to modification.',
            },
          ],
          practiceTask:
            'Mini-project: build a Campus Library Manager using dataclasses (`Book`, `Member`), a custom `BookUnavailableError`, an ABC `FineStrategy`, and a `Library` service supporting `borrow`, `return_book`, and `overdue_report`.',
          commonMistakes: [
            'Adding `isinstance(policy, PercentDiscount)` branches inside `Checkout`, defeating polymorphism.',
            'Forgetting to inherit from `ABC`, which lets `@abstractmethod` silently fail to enforce overrides.',
            'Stuffing I/O (`input()` / `print()`) inside core domain methods instead of returning values.',
          ],
          quickRevision: [
            'What happens when you instantiate an `ABC` subclass that skipped an `@abstractmethod`?',
            'How does `typing.Protocol` differ from `abc.ABC`?',
            'Why should domain logic avoid `if isinstance(...)` chains?',
          ],
          completionTask:
            'Demo your Library Manager returning books late with two interchangeable `FineStrategy` classes and raising `BookUnavailableError` on double-borrow.',
          resources: [
            {
              type: 'lesson',
              label: 'Object-Oriented Programming Guide',
              refId: 'guide-guide-object-oriented-programming',
              note: 'Review common OOP interview discussion points.',
            },
          ],
          refLessonId: 'guide-guide-object-oriented-programming',
        },
      ],
    },
    {
      id: 'mod-s03-14',
      orderIndex: 14,
      title: 'Basic DSA in Python',
      dayRange: 'Days 36–39',
      summary:
        'Implement stacks, queues (`deque`), linked lists, min/max heaps (`heapq`), binary search (`bisect`), and BFS/DFS over trees and graphs using idiomatic Python.',
      estimatedMinutes: 240,
      assessmentNote:
        'Solve all four linked core DSA problems in Python using optimal standard-library containers.',
      lessons: [
        {
          id: 'lp-s03-d36',
          orderIndex: 1,
          dayNumber: 36,
          title: 'Stacks, Queues & `collections.deque` (Why `list.pop(0)` Hurts)',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Use `list` for O(1) stacks and `collections.deque` for O(1) FIFO queues and monotonic-queue algorithms.',
          explanation:
            'A Python `list` makes an ideal LIFO stack because `.append()` and `.pop()` both run in amortized O(1) at the right end. Using a `list` as a FIFO queue via `.pop(0)`, however, shifts every remaining item left—turning a linear BFS of `n` nodes into O(n²). Always use `collections.deque` for queues: it is implemented as a doubly-linked block list giving true O(1) `.append()`, `.appendleft()`, `.pop()`, and `.popleft()`. Matching nested delimiters with a stack is a textbook warm-up demonstrating strict LIFO invariants.',
          keyConcepts: [
            'Stack (`list`): O(1) `append` / `pop` / `stack[-1]` peek',
            'Queue (`deque`): O(1) `append` / `popleft` vs O(n) `list.pop(0)`',
            'Delimiter matching with closing→opening dict lookup',
            'Bounded history buffer via `deque(maxlen=k)`',
          ],
          examples: [
            {
              title: 'Balanced brackets validator with O(n) stack',
              body: 'Handling empty input, non-matching pairs, and trailing unmatched openers.',
              code: `def is_balanced(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack: list[str] = []
    for ch in s:
        if ch in pairs.values():
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack


for test in ["{[()]}", "([)]", "(((", ""]:
    print(f"{test!r:10} -> {is_balanced(test)}")`,
              language: 'python',
              explanation:
                'Every character is pushed and popped at most once, giving O(n) time and O(n) worst-case space. Checking `return not stack` catches unclosed opening brackets like `"((("`.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `balanced-brackets-validator` in Python, and implement a moving-average stream tracker over the last `k` integers using `collections.deque(maxlen=k)` in O(1) per update.',
          commonMistakes: [
            'Returning `True` at the end of `is_balanced` instead of `return not stack`, missing unclosed openers.',
            'Popping from an empty stack without guarding `if not stack:` (`IndexError`).',
            'Using `list.pop(0)` inside BFS loops instead of `deque.popleft()`.',
          ],
          quickRevision: [
            'Why is `deque.popleft()` O(1) while `list.pop(0)` is O(n)?',
            'What edge case does `return not stack` catch in bracket matching?',
            'What does `deque(maxlen=3)` automatically do when a 4th element is appended?',
          ],
          completionTask:
            'Pass `balanced-brackets-validator` and verify your moving-average tracker handles fewer than `k` samples accurately.',
          resources: [
            {
              type: 'problem',
              label: 'Balanced Brackets Validator',
              refId: 'balanced-brackets-validator',
              note: 'Apply a clean LIFO stack with a closing-to-opening map.',
            },
            {
              type: 'lesson',
              label: 'Stack Cheatsheet for Coding Interviews',
              refId: 'guide-guide-stack-cheatsheet-for-coding-interviews',
              note: 'Review monotonic stack variants next.',
            },
            {
              type: 'lesson',
              label: 'Queue Cheatsheet for Coding Interviews',
              refId: 'guide-guide-queue-cheatsheet-for-coding-interviews',
              note: 'Review `deque` sliding-window applications.',
            },
          ],
          refLessonId: 'guide-guide-stack-cheatsheet-for-coding-interviews',
        },
        {
          id: 'lp-s03-d37',
          orderIndex: 2,
          dayNumber: 37,
          title: 'Linked Lists & Two-Pointer Cycle Detection in Python',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Build minimal singly-linked list nodes cleanly, reverse lists iteratively with zero lost pointers, and detect cycles in O(1) space using Floyd’s algorithm.',
          explanation:
            'Although Python’s built-in `list` handles everyday indexing, technical interviews routinely model linked lists with a lightweight `Node(val, next=None)` class to test pointer hygiene. Using a sentinel `dummy = Node(0, head)` eliminates awkward special cases when inserting or deleting at the head. For cycle detection, storing visited nodes in a `set` takes O(n) space, whereas Floyd’s tortoise-and-hare pointers move `slow` by 1 step and `fast` by 2 steps—guaranteeing they collide inside any cycle in O(n) time and O(1) extra space.',
          keyConcepts: [
            'Sentinel `dummy` node removes head-replacement edge cases',
            'Iterative list reversal tracks `(prev, curr, nxt)` with zero lost links',
            'Floyd’s cycle detection: `slow` (+1) and `fast` (+2) meet iff a cycle exists',
            'Guard loop condition with `while fast is not None and fast.next is not None:`',
          ],
          examples: [
            {
              title: 'Linked list reversal and Floyd’s cycle detection',
              body: 'Two indispensable pointer routines written with strict `None` guards.',
              code: `from __future__ import annotations
from dataclasses import dataclass


@dataclass
class ListNode:
    val: int
    next: ListNode | None = None


def reverse_list(head: ListNode | None) -> ListNode | None:
    prev: ListNode | None = None
    curr = head
    while curr is not None:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev


def has_cycle(head: ListNode | None) -> bool:
    slow = fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next  # type: ignore[union-attr]
        fast = fast.next.next
        if slow is fast:
            return True
    return False


a, b, c = ListNode(1), ListNode(2), ListNode(3)
a.next, b.next, c.next = b, c, b  # cycle at node 2
print("Has cycle:", has_cycle(a))`,
              language: 'python',
              explanation:
                'Comparing `slow is fast` checks *node identity*, not `.val`—crucial because two distinct nodes can carry the same integer value without forming a cycle.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `linked-list-cycle-detection` in Python, and write `find_middle(head)` and `merge_two_sorted(l1, l2)` using a sentinel `dummy` node.',
          commonMistakes: [
            'Comparing `slow == fast` on dataclass nodes whose generated `__eq__` compares values recursively (causing `RecursionError` on cycles!).',
            'Writing `while fast.next:` without checking `fast is not None`, crashing on empty or even-length lists.',
            'Reassigning `curr.next = prev` before saving `nxt = curr.next`, losing the tail forever.',
          ],
          quickRevision: [
            'Why must cycle detection use `slow is fast` rather than `slow == fast` on dataclass nodes?',
            'Why does `fast` move by 2 instead of 1 in Floyd’s algorithm?',
            'How does a `dummy` node simplify merging two sorted linked lists?',
          ],
          completionTask:
            'Pass `linked-list-cycle-detection` in O(1) space and verify `reverse_list` on empty, 1-node, and 4-node lists.',
          resources: [
            {
              type: 'problem',
              label: 'Detect Cycle in Linked List',
              refId: 'linked-list-cycle-detection',
              note: 'Use Floyd’s tortoise-and-hare pointers with `is` identity comparison.',
            },
            {
              type: 'lesson',
              label: 'Linked List Cheatsheet for Coding Interviews',
              refId: 'guide-guide-linked-list-cheatsheet-for-coding-interviews',
              note: 'Keep dummy-node and fast/slow templates handy.',
            },
          ],
          refLessonId: 'guide-guide-linked-list-cheatsheet-for-coding-interviews',
        },
        {
          id: 'lp-s03-d38',
          orderIndex: 3,
          dayNumber: 38,
          title: 'Heaps with `heapq`, Custom Comparators & Binary Search (`bisect`)',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Maintain streaming top-k elements in O(n log k) using `heapq`, simulate max-heaps via negation, and perform binary search cleanly with `bisect` or custom bounds.',
          explanation:
            'Python’s `heapq` module turns an ordinary `list` into a binary *min-heap* in place: `heapq.heapify` runs in O(n), and `heappush`/`heappop` run in O(log n). To find the `k` largest elements in a stream, keep a *min-heap* of size `k`—the smallest of the top `k` sits at `heap[0]`, ready to be evicted whenever a bigger element arrives (O(n log k) time, O(k) space). For a max-heap, negate numeric keys (`-x`). Alongside heaps, `bisect_left`/`bisect_right` implement bug-free binary search on sorted lists, while writing binary search manually handles modified predicates like rotated sorted arrays.',
          keyConcepts: [
            '`heapq` is strictly a min-heap; keep a size-`k` min-heap for `k`-th largest queries',
            'Tie-break tuple `(priority, counter, item)` prevents comparing unorderable objects',
            '`bisect_left` (first index ≥ x) vs `bisect_right` (first index > x)',
            'Binary search on rotated arrays identifies which half is sorted at every step',
          ],
          examples: [
            {
              title: 'Streaming `k`-th largest and rotated-array binary search',
              body: 'Combining `heapq` top-k tracking with O(log n) modified binary search.',
              code: `import bisect
import heapq


def kth_largest(nums: list[int], k: int) -> int:
    min_heap: list[int] = []
    for x in nums:
        if len(min_heap) < k:
            heapq.heappush(min_heap, x)
        elif x > min_heap[0]:
            heapq.heapreplace(min_heap, x)
    return min_heap[0]


def search_rotated(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:  # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:  # right half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1


print("2nd largest:", kth_largest([3, 2, 1, 5, 6, 4], 2))
print("Rotated search:", search_rotated([4, 5, 6, 7, 0, 1, 2], 0))
print("bisect_left:", bisect.bisect_left([1, 2, 2, 4], 2))`,
              language: 'python',
              explanation:
                'Using `heapreplace` pops the old minimum and pushes `x` in one sift operation. In `search_rotated`, one of `[lo..mid]` or `[mid..hi]` is guaranteed sorted when elements are distinct.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `kth-largest-element` and `search-rotated-array` in Python; verify `k = 1`, `k = len(nums)`, and targets missing or at pivot boundaries.',
          commonMistakes: [
            'Sorting the entire array in O(n log n) when `k` is tiny and a size-`k` heap solves it in O(n log k).',
            'Pushing `(priority, obj)` tuples with tied priorities into `heapq`, raising `TypeError` when `obj` is not comparable.',
            'Using `<` instead of `<=` in `if nums[lo] <= nums[mid]:`, mishandling the 2-element subarray where `lo == mid`.',
          ],
          quickRevision: [
            'Why do we use a *min*-heap (not max-heap) of size `k` to track the `k`-th largest element?',
            'What is the time complexity of `heapq.heapify(arr)`?',
            'How do `bisect_left` and `bisect_right` differ when `x` already exists in the list?',
          ],
          completionTask:
            'Pass both `kth-largest-element` and `search-rotated-array` in Python and note their exact time/space bounds.',
          resources: [
            {
              type: 'problem',
              label: 'Kth Largest Element',
              refId: 'kth-largest-element',
              note: 'Solve using a size-k min-heap.',
            },
            {
              type: 'problem',
              label: 'Search in a Rotated Sorted Array',
              refId: 'search-rotated-array',
              note: 'Check which half is sorted on every iteration.',
            },
            {
              type: 'lesson',
              label: 'Heap (Data Structure)',
              refId: 'guide-algo-heap-data-structure',
              note: 'Review heap invariants and sift-up/sift-down costs.',
            },
          ],
          refLessonId: 'guide-algo-heap-data-structure',
        },
        {
          id: 'lp-s03-d39',
          orderIndex: 4,
          dayNumber: 39,
          title: 'Trees & Graphs with Adjacency Lists, BFS & DFS',
          lessonType: 'PRACTICE',
          estimatedMinutes: 65,
          objective:
            'Implement level-order BFS on binary trees and grid/graph connected-component traversal using `deque` and `visited` sets.',
          explanation:
            'Trees and graphs boil down to two traversal engines: BFS (queue-based, explores layer by layer, guarantees shortest unweighted path) and DFS (stack/recursion-based, explores deeply before backtracking). In binary tree level-order traversal, snapshotting `level_size = len(queue)` before the inner loop neatly separates each depth level into its own list. In graph or 2D grid problems, *mark a node visited at the moment you enqueue it*—not when you pop it—so the same neighbor is never pushed into the queue multiple times!',
          keyConcepts: [
            'Adjacency list via `defaultdict(list)` takes O(V + E) space',
            'Snapshot `len(queue)` per iteration to group BFS output by depth level',
            'Mark nodes `visited` on enqueue (not dequeue) to prevent duplicate work',
            'Grid 4-directional deltas: `((1, 0), (-1, 0), (0, 1), (0, -1))` with bounds checks',
          ],
          examples: [
            {
              title: 'Binary tree level-order BFS and iterative grid flood-fill',
              body: 'Avoiding recursion limits on large grids by using an explicit `deque`.',
              code: `from collections import deque
from dataclasses import dataclass


@dataclass
class TreeNode:
    val: int
    left: "TreeNode | None" = None
    right: "TreeNode | None" = None


def level_order(root: TreeNode | None) -> list[list[int]]:
    if root is None:
        return []
    out: list[list[int]] = []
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
        out.append(level)
    return out


def count_regions(grid: list[list[str]]) -> int:
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    seen: set[tuple[int, int]] = set()
    regions = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1" and (r, c) not in seen:
                regions += 1
                seen.add((r, c))
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1" and (nr, nc) not in seen:
                            seen.add((nr, nc))
                            q.append((nr, nc))
    return regions


root = TreeNode(3, TreeNode(9), TreeNode(20, TreeNode(15), TreeNode(7)))
print("Levels:", level_order(root))
print("Regions:", count_regions([["1", "1", "0"], ["1", "0", "0"], ["0", "0", "1"]]))`,
              language: 'python',
              explanation:
                'Iterative BFS inside `count_regions` never hits Python’s 1,000-frame recursion limit even on a 500×500 grid, and marking `seen.add((nr, nc))` upon enqueue keeps every cell processed once.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `binary-tree-level-order` and `count-connected-regions` in Python without mutating the input grid.',
          commonMistakes: [
            'Marking nodes visited after `popleft()` instead of before `append()`, causing exponential duplicate enqueues in dense grids.',
            'Using recursive DFS on large grids and hitting `RecursionError` near 1,000 cells.',
            'Forgetting empty-tree (`root is None`) or empty-grid checks before indexing `grid[0]`.',
          ],
          quickRevision: [
            'Why must `seen.add(neighbor)` happen when enqueuing rather than dequeuing in BFS?',
            'How does BFS separate nodes belonging to different depth levels?',
            'What is the time complexity of BFS over an adjacency list with V vertices and E edges?',
          ],
          completionTask:
            'Pass both `binary-tree-level-order` and `count-connected-regions` with clean O(V + E) / O(R × C) implementations.',
          resources: [
            {
              type: 'problem',
              label: 'Binary Tree Level Order Traversal',
              refId: 'binary-tree-level-order',
              note: 'Use `deque` and level-size snapshots.',
            },
            {
              type: 'problem',
              label: 'Count Connected Land Regions',
              refId: 'count-connected-regions',
              note: 'Run iterative BFS to avoid recursion-limit errors.',
            },
            {
              type: 'lesson',
              label: 'BFS vs DFS Traversal Patterns',
              refId: 'les-dsa-bfs-dfs',
              note: 'Compare shortest-path and cycle-detection traversal choices.',
            },
          ],
          refLessonId: 'les-dsa-bfs-dfs',
        },
      ],
    },
    {
      id: 'mod-s03-15',
      orderIndex: 15,
      title: 'Python Interview Problems',
      dayRange: 'Days 40–43',
      summary:
        'Apply sliding window, interval sorting, greedy scheduling, bottom-up dynamic programming, and structured live-coding communication on placement problems.',
      estimatedMinutes: 240,
      assessmentNote:
        'Narrate brute-force → bottleneck → optimal Python solution → edge cases → Big-O for every problem.',
      lessons: [
        {
          id: 'lp-s03-d40',
          orderIndex: 1,
          dayNumber: 40,
          title: 'Sliding Window & Hash-Map String Problems',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Maintain dynamic valid windows over strings and arrays in O(n) time using index maps without ever moving the left pointer backward.',
          explanation:
            'When a question asks for the longest or shortest contiguous subarray/substring satisfying a monotonic condition (like "no duplicate characters"), sliding window beats O(n²) enumeration by keeping `[left..right]` valid as `right` marches forward. Storing each character’s *most recent index* in `last_seen` lets `left` jump directly past a duplicate—with one critical safeguard: `if ch in last_seen and last_seen[ch] >= left:`. Without `>= left`, a stale occurrence sitting *before* the current window would pull `left` backward and re-introduce duplicates!',
          keyConcepts: [
            'Right pointer expands; left pointer shrinks or jumps strictly forward',
            '`last_seen[ch] >= left` guard prevents stale duplicates from pulling `left` backward',
            'Window length at step `right` is always `right - left + 1`',
            'Amortized O(n) time, O(min(n, alphabet)) extra space',
          ],
          examples: [
            {
              title: 'Longest substring without repeating characters',
              body: 'Jump-pointer sliding window handling `"abba"` accurately.',
              code: `def longest_unique_substring(s: str) -> int:
    last_seen: dict[str, int] = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best


for test in ["abcabcbb", "bbbbb", "abba", ""]:
    print(f"{test!r:10} -> {longest_unique_substring(test)}")`,
              language: 'python',
              explanation:
                'Trace `"abba"`: at index 2 (`"b"`), `left` jumps to `2`. At index 3 (`"a"`), `last_seen["a"]` is `0 < left (2)`, so the guard ignores it and yields length `2` (`"ba"`), not `3`.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `longest-substring-unique-chars` in Python, and write a trace table on `"abba"` and `"dvdf"` showing `left`, `right`, `last_seen`, and `best` at every step.',
          commonMistakes: [
            'Omitting `last_seen[ch] >= left`, failing the famous `"abba"` edge case.',
            'Writing `best = max(best, right - left)` (missing `+ 1`).',
            'Re-scanning the entire window substring with `ch in s[left:right]` (secretly O(n²)).',
          ],
          quickRevision: [
            'Why does `"abba"` break a jump-pointer sliding window that lacks `>= left`?',
            'What is the formula for the inclusive length of window `[left, right]`?',
            'When does sliding window fail (hint: negative numbers in target-sum subarrays)?',
          ],
          completionTask:
            'Pass `longest-substring-unique-chars` and confirm your hand trace on `"abba"` matches code output step by step.',
          resources: [
            {
              type: 'problem',
              label: 'Longest Substring Without Repeating Characters',
              refId: 'longest-substring-unique-chars',
              note: 'Verify the `>= left` guard explicitly on `"abba"`.',
            },
            {
              type: 'lesson',
              label: 'Two Pointers & Sliding Window',
              refId: 'les-dsa-window',
              note: 'Compare fixed-size vs variable-size windows.',
            },
          ],
          refLessonId: 'les-dsa-window',
        },
        {
          id: 'lp-s03-d41',
          orderIndex: 2,
          dayNumber: 41,
          title: 'Sorting Intervals & Greedy Meeting Scheduling',
          lessonType: 'PRACTICE',
          estimatedMinutes: 60,
          objective:
            'Choose the right sort key for interval problems: sort by *start* time to merge overlaps, and sort by *end* time to maximize non-overlapping meetings.',
          explanation:
            'Interval questions look similar on the surface yet demand different sort keys depending on the objective. To **merge** overlapping intervals, sort by `start` time so any interval overlapping the current merged range must appear immediately next (`start <= last_end`). To **schedule the maximum count** of non-overlapping meetings (activity selection), sorting by `start` or duration fails—you must sort by *end* time ascending, because finishing earliest always leaves the widest possible remaining timeline (an exchange-argument proof).',
          keyConcepts: [
            'Merge overlapping intervals: sort by `start`, extend `merged[-1][1] = max(...)`',
            'Maximum non-overlapping meetings: sort by `end` ascending (greedy choice)',
            'Clarify endpoint touching rules: does `[1, 2]` overlap `[2, 3]` (`<=` vs `<`)?',
            'Do not mutate input interval lists unexpectedly—copy `[start, end]` when building output',
          ],
          examples: [
            {
              title: 'Merge intervals vs max non-overlapping meetings',
              body: 'Contrasting both sort keys side by side.',
              code: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    if not intervals:
        return []
    ordered = sorted(intervals, key=lambda iv: iv[0])
    merged = [[ordered[0][0], ordered[0][1]]]
    for start, end in ordered[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged


def max_meetings(intervals: list[tuple[int, int]]) -> int:
    ordered = sorted(intervals, key=lambda iv: iv[1])
    count = 0
    last_end = float("-inf")
    for start, end in ordered:
        if start >= last_end:
            count += 1
            last_end = end
    return count


print(merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]]))
print(max_meetings([(1, 10), (2, 3), (4, 5), (6, 7)]))  # 3`,
              language: 'python',
              explanation:
                'On `[(1, 10), (2, 3), (4, 5), (6, 7)]`, sorting by `start` would pick `(1, 10)` and return `1`; sorting by `end` picks all three short meetings and returns `3`.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `merge-overlapping-intervals` and `maximum-non-overlapping-meetings` in Python, including nested intervals like `[1, 10]` containing `[2, 5]`.',
          commonMistakes: [
            'Writing `merged[-1][1] = end` instead of `max(merged[-1][1], end)`, shrinking `[1, 10]` when `[2, 5]` arrives.',
            'Sorting by start time or duration in activity selection instead of end time.',
            'Forgetting to check whether touching endpoints `[1, 2]` and `[2, 3]` count as overlapping.',
          ],
          quickRevision: [
            'Why must `merge_intervals` use `max(merged[-1][1], end)`?',
            'Give a 1-line counterexample proving why sorting by `start` fails for max meetings.',
            'What time complexity do both solutions share after sorting?',
          ],
          completionTask:
            'Pass both `merge-overlapping-intervals` and `maximum-non-overlapping-meetings`, verifying nested and empty inputs.',
          resources: [
            {
              type: 'problem',
              label: 'Merge Overlapping Intervals',
              refId: 'merge-overlapping-intervals',
              note: 'Sort by start time and update end with `max`.',
            },
            {
              type: 'problem',
              label: 'Maximum Non-Overlapping Meetings',
              refId: 'maximum-non-overlapping-meetings',
              note: 'Sort by end time ascending.',
            },
            {
              type: 'lesson',
              label: 'Interval Cheatsheet for Coding Interviews',
              refId: 'guide-guide-interval-cheatsheet-for-coding-interviews',
              note: 'Compare sweep-line vs sort-and-merge techniques.',
            },
          ],
          refLessonId: 'guide-guide-interval-cheatsheet-for-coding-interviews',
        },
        {
          id: 'lp-s03-d42',
          orderIndex: 3,
          dayNumber: 42,
          title: 'Dynamic Programming Basics: Memoized Coin Change & Kadane’s Algorithm',
          lessonType: 'PRACTICE',
          estimatedMinutes: 65,
          objective:
            'Recognize when greedy fails (e.g., coins `[1, 3, 4]` for sum `6`), formulate a DP state + recurrence, and implement clean bottom-up tabulation in Python.',
          explanation:
            'A greedy coin picker fails on coin set `[1, 3, 4]` for target `6`: it grabs `4 + 1 + 1` (3 coins) instead of the optimal `3 + 3` (2 coins). Whenever local choices interact globally across overlapping subproblems, define the DP state explicitly ("`dp[a]` = minimum coins to form amount `a`"), set base case `dp[0] = 0`, initialize unreachable entries to `amount + 1` (or `float("inf")`), and transition via `dp[a] = min(dp[a], 1 + dp[a - coin])`. Always check sentinel conversion at the end, returning `-1` if `dp[amount]` stayed unreachable.',
          keyConcepts: [
            'Counterexample thinking catches greedy traps (`[1, 3, 4]`, target `6`)',
            'Four-step DP recipe: state → base case → transition → final answer',
            'Sentinel `INF = amount + 1` avoids float-vs-int comparisons cleanly',
            'Unbounded 1D coin loop runs in O(amount × len(coins)) time and O(amount) space',
          ],
          examples: [
            {
              title: 'Bottom-up minimum coins DP with explicit unreachable handling',
              body: 'Computing exact minimum coin counts safely for impossible targets.',
              code: `def min_coins(coins: list[int], amount: int) -> int:
    if amount == 0:
        return 0
    sentinel = amount + 1
    dp = [sentinel] * (amount + 1)
    dp[0] = 0

    for a in range(1, amount + 1):
        for c in coins:
            if c <= a and dp[a - c] + 1 < dp[a]:
                dp[a] = dp[a - c] + 1

    return dp[amount] if dp[amount] <= amount else -1


print(min_coins([1, 3, 4], 6))   # 2 (3 + 3)
print(min_coins([2], 3))         # -1 (impossible)
print(min_coins([1, 2, 5], 0))   # 0`,
              language: 'python',
              explanation:
                'No valid combination using positive coins can require more than `amount` coins, so `amount + 1` acts as a clean integer infinity sentinel.',
            },
          ],
          practiceTask:
            'Solve Launchpad’s `minimum-coins-for-sum` in Python (try both `@cache` top-down and 1D bottom-up), and revisit `maximum-subarray-sum` framing Kadane’s algorithm explicitly as a space-optimized 1D DP recurrence.',
          commonMistakes: [
            'Trying a greedy largest-coin-first loop, which fails non-canonical coin systems like `[1, 3, 4]`.',
            'Returning `sentinel` instead of `-1` when an amount cannot be formed.',
            'Forgetting `amount == 0` base case or crashing when `coins` contains coins larger than `amount`.',
          ],
          quickRevision: [
            'Why does greedy fail on coins `[1, 3, 4]` with target `6`?',
            'Why is `amount + 1` a valid infinity sentinel for minimum coin count?',
            'How is Kadane’s algorithm a 1D DP recurrence?',
          ],
          completionTask:
            'Pass `minimum-coins-for-sum` and verify runtime difference on `amount = 500` with and without memoization.',
          resources: [
            {
              type: 'problem',
              label: 'Minimum Coins for Target Sum',
              refId: 'minimum-coins-for-sum',
              note: 'Implement bottom-up 1D DP and verify impossible targets return `-1`.',
            },
            {
              type: 'problem',
              label: 'Maximum Subarray Sum',
              refId: 'maximum-subarray-sum',
              note: 'Re-frame Kadane’s update as compressed DP state.',
            },
          ],
        },
        {
          id: 'lp-s03-d43',
          orderIndex: 4,
          dayNumber: 43,
          title: 'Python Coding-Round Speed, Edge Cases & Big-O Walkthrough',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Follow a repeatable 5-step interview execution loop, dry-run tricky edge cases before clicking run, and state tight Big-O bounds calmly.',
          explanation:
            'Strong Python fluency only pays off in interviews when paired with disciplined problem execution: (1) clarify constraints, duplicates, negatives, and empty inputs; (2) state a simple brute-force baseline and identify its bottleneck; (3) design the optimal data-structure/algorithm approach and confirm before typing; (4) write modular, readable Python with meaningful variable names; and (5) dry-run a normal case plus three edge cases (empty/1-element, all duplicates/negatives, maximum-boundary) line by line. Never say "this is O(n)" while hiding `x in a_list` or `s += ch` inside the loop—audit every Python built-in’s true cost!',
          keyConcepts: [
            '5-step execution: clarify → brute force → optimize → code cleanly → dry-run',
            'Hidden Python costs: `in` on `list`, `pop(0)`, slicing inside loops, `s += ch`',
            'Standard edge-case checklist: empty, size 1, duplicates, negatives, disconnected/cycles',
            'Time-space tradeoff articulation clearly in interviewer-friendly language',
          ],
          examples: [
            {
              title: 'Quick edge-case assertion harness before submitting',
              body: 'A lightweight test loop pattern you can type in 20 seconds locally.',
              code: `def has_nearby_duplicate(nums: list[int], k: int) -> bool:
    if k <= 0 or len(nums) < 2:
        return False
    window: set[int] = set()
    for i, x in enumerate(nums):
        if x in window:
            return True
        window.add(x)
        if len(window) > k:
            window.remove(nums[i - k])
    return False


cases = [
    ([], 3, False),
    ([1], 1, False),
    ([1, 2, 3, 1], 3, True),
    ([1, 2, 3, 1], 2, False),
    ([9, 9], 0, False),
]
for arr, k, expected in cases:
    actual = has_nearby_duplicate(arr, k)
    assert actual == expected, f"Failed {(arr, k)}: got {actual}, want {expected}"
print("All edge cases passed!")`,
              language: 'python',
              explanation:
                'Keeping a sliding `set` of at most `k` recent elements achieves O(n) time and O(min(n, k)) space—and the 5-line `cases` check catches `k == 0` immediately.',
            },
          ],
          practiceTask:
            'Pick two Launchpad interview problems you have not solved in 5 days, run a strict 25-minute mock for each using the 5-step checklist, and write a brief post-mortem noting which step consumed the most time.',
          commonMistakes: [
            'Jumping straight into coding before asking about negatives, duplicates, or input size `n`.',
            'Claiming O(n) time while calling `target in list_window` inside a loop.',
            'Debugging randomly by trial-and-error prints instead of tracing one small failing case on paper.',
          ],
          quickRevision: [
            'List the 5 steps of a structured live coding interview.',
            'Name three built-in Python expressions that hide O(n) work inside a loop.',
            'Which five edge cases should you test on almost every array problem?',
          ],
          completionTask:
            'Complete two 25-minute timed mocks with assertion harnesses and record honest Big-O analyses for both.',
          resources: [
            {
              type: 'lesson',
              label: '5-Step Live Coding Interview Framework',
              refId: 'les-pl-framework',
              note: 'Rehearse communication pacing for live coding rounds.',
            },
            {
              type: 'sheet',
              label: 'Launchpad Interview Essentials',
              refId: 'sheet-launchpad-interview',
              note: 'Select two problems for timed mock execution.',
            },
            {
              type: 'lesson',
              label: 'Python Problem-Solving Idioms',
              refId: 'les-lang-python',
              note: 'Audit standard-library helpers and hidden complexities.',
            },
          ],
          refLessonId: 'les-pl-framework',
        },
      ],
    },
    {
      id: 'mod-s03-16',
      orderIndex: 16,
      title: 'Revision & Assessment',
      dayRange: 'Days 44–45',
      summary:
        'Consolidate all Python traps, Big-O costs, and problem templates into a compact revision sheet, then test readiness under timed exam conditions.',
      estimatedMinutes: 135,
      assessmentNote:
        'Complete the timed readiness check honestly without notes, then build a targeted fix list from missed concepts.',
      lessons: [
        {
          id: 'lp-s03-d44',
          orderIndex: 1,
          dayNumber: 44,
          title: 'Comprehensive Python & Data-Structures Revision Blueprint',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective:
            'Synthesize all 15 previous modules into a single-page mental cheat sheet of Python semantics, gotchas, container complexities, and problem templates.',
          explanation:
            'Before attempting a timed assessment, active recall beats passive re-reading. Work through Python’s biggest interview gotchas from memory: mutability vs rebinding, `==` vs `is`, mutable default arguments, `[[0]*m]*n` row aliasing, shallow vs deep copy, `late-binding` loop closures, `list.pop(0)` vs `deque.popleft()`, `defaultdict` lookup insertion, `results.append(path.copy())`, `heapq` min-heap negation, and `last_seen[ch] >= left`. Alongside those traps, lock in the exact average Big-O complexity of every built-in container operation so choosing the right structure becomes automatic.',
          keyConcepts: [
            'Container complexity matrix: `list` vs `deque` vs `dict` vs `set` vs `heapq`',
            'Top 10 Python interview traps recalled from memory with 2-line repros',
            'Pattern-to-tool mapping: uniqueness → `set`, freq → `Counter`, FIFO → `deque`, top-k → `heapq`',
            'Active recall quiz against Launchpad’s Programming Fundamentals bank',
          ],
          examples: [
            {
              title: 'Executable Python gotchas self-check script',
              body: 'Predict each line’s output before running this 6-trap sanity test.',
              code: `# Predict all 6 outputs on paper BEFORE running!
print("1:", -7 // 2)
print("2:", (0 or 10), (10 and 0))
def f(x, acc=[]):
    acc.append(x)
    return list(acc)
print("3:", f(1), f(2))
grid = [[0] * 2] * 2
grid[0][0] = 5
print("4:", grid)
fns = [lambda i=i: i for i in range(3)]
print("5:", [fn() for fn in fns])
print("6:", "abba"[:3][::-1])`,
              language: 'python',
              explanation:
                'Scoring 6/6 with clear one-sentence justifications confirms your core Python execution model is genuinely solid rather than memorized syntax.',
            },
          ],
          practiceTask:
            'Write your own 1-page Python & DSA cheat sheet without peeking, complete 25 timed questions from Launchpad’s `Programming Fundamentals (1–20)` aptitude topic, and list the 3 weakest topics for quick re-drilling.',
          commonMistakes: [
            'Skimming old notes passively instead of writing predictions on paper and testing them.',
            'Spending revision time polishing familiar syntax while skipping recursion, OOP MRO, or sliding-window traps.',
            'Ignoring wrong MCQs instead of writing the root misconception down.',
          ],
          quickRevision: [
            'Which containers guarantee average O(1) membership checks (`x in c`)?',
            'What are the three most common Python bugs in recursive/backtracking code?',
            'When do you sort by start time vs end time in interval problems?',
          ],
          completionTask:
            'Score at least 80% on 25 `Programming Fundamentals (1–20)` questions and finish your 1-page active-recall cheat sheet.',
          resources: [
            {
              type: 'aptitude',
              label: 'Programming Fundamentals (1–20)',
              refId: 'Programming Fundamentals (1–20)',
              note: 'Run 25 mixed recall questions to expose remaining gaps.',
            },
            {
              type: 'sheet',
              label: 'Launchpad Core DSA Track',
              refId: 'sheet-launchpad-core',
              note: 'Audit which Python templates still feel slow.',
            },
          ],
        },
        {
          id: 'lp-s03-d45',
          orderIndex: 2,
          dayNumber: 45,
          title: 'Timed Python Placement Readiness Assessment & Error Review',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 75,
          objective:
            'Benchmark coding speed, accuracy, debugging calm, and Python code clarity across a closed-notes 75-minute mock round.',
          explanation:
            'Treat Day 45 like a real technical round: close reference tabs, start a 75-minute timer, and complete two coding problems plus one short OOP/debugging task. Grade yourself against five honest signals—not just passing sample outputs: (1) did you clarify constraints and test edge cases? (2) did you choose the optimal container and Big-O complexity? (3) did you avoid Python gotchas like mutability or stale sliding-window indices? (4) is your code cleanly structured with descriptive names and type hints? (5) can you explain every line verbally? Remember that readiness grows from reviewing mistakes systematically; no course can guarantee placement outcomes, yet honest feedback loops compound rapidly.',
          keyConcepts: [
            '75-minute closed-notes simulation: 1 Easy + 1 Medium + 1 OOP/parsing drill',
            'Rubric dimensions: correctness, edge cases, complexity, readability, explanation',
            'Structured error log: mistake → root cause → preventive rule',
            'Clear next step: move into deeper DSA or Series 04 (AI & ML Foundations)',
          ],
          examples: [
            {
              title: 'Post-assessment error-log template',
              body: 'A compact Python dataclass/script structure for scoring your own mock attempt.',
              code: `from dataclasses import dataclass


@dataclass
class RubricScore:
    correctness: int      # 0..3
    edge_cases: int       # 0..2
    complexity: int       # 0..2
    readability: int      # 0..2
    explanation: int      # 0..1

    @property
    def total(self) -> int:
        return (
            self.correctness
            + self.edge_cases
            + self.complexity
            + self.readability
            + self.explanation
        )


attempt = RubricScore(correctness=3, edge_cases=1, complexity=2, readability=2, explanation=1)
print(f"Score: {attempt.total}/10 -> Focus next on edge-case checklist.")`,
              language: 'python',
              explanation:
                'Scoring yourself across separate engineering axes exposes habits (like missing edge cases despite solid algorithms) that a simple pass/fail test hides.',
            },
          ],
          practiceTask:
            'Take a 75-minute timed check: (1) re-solve `pair-sum-indices` or `balanced-brackets-validator` cold in <15 min, (2) solve `longest-substring-unique-chars` or `merge-overlapping-intervals` in <30 min, and (3) write a CSV-to-JSON validator with custom exceptions in <25 min. Score each with the 10-point rubric and review errors for 15 minutes.',
          commonMistakes: [
            'Pausing the timer to look up basic `dict`/`deque`/`heapq` method names instead of logging what to memorize.',
            'Stopping after tests pass without recording a root-cause entry for any bug encountered.',
            'Jumping to hard problems while still losing points on basic edge cases and input validation.',
          ],
          quickRevision: [
            'Which single habit cost you the most minutes during the timed mock?',
            'Can you write `deque`, `Counter`, `defaultdict`, `heapq`, and `bisect_left` patterns from memory?',
            'Which Launchpad track comes next for your goal (Core DSA, SQL, or AI & ML)?',
          ],
          completionTask:
            'Record your Day 45 10-point rubric score and write three concrete action items to revisit during future weekly mocks.',
          resources: [
            {
              type: 'assessments',
              label: 'Launchpad Assessments Hub',
              note: 'Take a timed platform check to complement your coding drill.',
            },
            {
              type: 'lesson',
              label: '5-Step Live Coding Interview Framework',
              refId: 'les-pl-framework',
              note: 'Use the framework rubric when reviewing your mock run.',
            },
          ],
        },
      ],
    },
  ],
};

