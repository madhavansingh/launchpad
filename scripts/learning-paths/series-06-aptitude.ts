import type { LearningPathSeed } from './types';

export const SERIES_06_APTITUDE: LearningPathSeed = {
  id: 'path-aptitude-45',
  slug: 'aptitude-logical-reasoning',
  seriesNumber: 6,
  title: 'Aptitude & Logical Reasoning',
  shortTitle: 'Aptitude',
  category: 'Aptitude',
  badge: '45-Day Placement Prep',
  description:
    'A complete 45-day quantitative aptitude, data interpretation, logical reasoning, and verbal ability curriculum featuring verified worked problems and direct Launchpad practice bank links.',
  overview:
    'Campus placements and technical screening assessments test accuracy under time pressure just as much as coding. Across 45 focused days and 13 structured modules, this series replaces fragile rote memorization with fast, repeatable reasoning frameworks—fraction-to-percent anchors, LCM work efficiency, alligation balance diagrams, relative-speed frames, modular unit digits, counting invariants, visual chart approximation, Venn syllogisms, and active reading comprehension. Every single day contains a clear conceptual explanation, a step-by-step mathematically verified worked example, a focused timed drill, common exam traps, and direct links to the exact matching Launchpad Aptitude Bank topic.',
  durationDays: 45,
  estimatedHours: 36,
  level: 'Beginner to Intermediate',
  language: 'Quantitative & Verbal',
  isDayByDay: true,
  prerequisites: [
    'Basic school arithmetic (fractions, decimals, linear equations, exponents)',
    'Willingness to solve worked problems on scratch paper before reading the final answer',
    'Consistent 45–60 minute daily practice window with a stopwatch',
  ],
  learningObjectives: [
    'Solve Number Systems, Percentages, Ratios, Averages, Profit & Loss, and SI/CI problems rapidly using mental-math shortcuts.',
    'Model Time & Work, Pipes & Cisterns, and Time–Speed–Distance scenarios cleanly using LCM rates and relative speed.',
    'Distinguish permutations from combinations accurately and apply addition, multiplication, and conditional probability rules.',
    'Extract exact insights and safe approximations from tables, bar/stacked-bar charts, pie charts, line graphs, combination charts, and caselets.',
    'Crack coding-decoding, blood relations, directions, syllogisms, analytical puzzles, and non-verbal reasoning patterns systematically.',
    'Strengthen placement verbal ability across vocabulary analogies, error spotting, idioms, cloze passages, para-jumbles, and reading comprehension.',
  ],
  expectedOutcomes: [
    'Clear timed online aptitude screening rounds with consistent >80% accuracy under 60–90 seconds per question.',
    'Spot classic exam traps—base-shift percentage errors, naive average-speed bugs, duplicate counting, and hasty syllogism conclusions.',
    'Build fluency across all 45 days tied directly to verified Launchpad Aptitude Bank practice sets.',
  ],
  completionCriteria: [
    'Complete all 45 daily lessons and timed checkpoint drills across all 13 modules.',
    'Verify all worked calculations on paper without calculators and maintain a personal error log.',
    'Attempt at least 10–15 practice questions in each linked Launchpad Aptitude Bank topic.',
  ],
  targetRoles: [
    'Software Development Engineer (SDE)',
    'Graduate Engineer Trainee',
    'Data & Business Analyst',
    'Product & Consulting Analyst',
  ],
  targetGoals: [
    'Campus placement online assessments',
    'Quantitative & reasoning speed mastery',
    'Data interpretation fluency',
    'Verbal ability accuracy',
  ],
  recommendedOrder: 6,
  featured: false,
  modules: [
    {
      id: 'mod-s06-numbers',
      orderIndex: 0,
      title: 'Number Systems',
      dayRange: 'Days 1–4',
      summary:
        'Divisibility rules, prime factorization, factor counting, HCF/LCM, remainder properties, unit digits, and trailing zeros.',
      estimatedMinutes: 195,
      assessmentNote:
        'Complete Day 4 Number Systems Speed Drill inside Launchpad’s Number Systems practice bank.',
      lessons: [
        {
          id: 'lp-s06-d01',
          orderIndex: 0,
          dayNumber: 1,
          title: 'Divisibility Rules, Factors & Prime Factorization',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Apply fast divisibility tests (2–11), decompose integers into prime factors, and compute exact total factor counts without listing.',
          explanation:
            'Prime factorization is the DNA of every integer: by the Fundamental Theorem of Arithmetic, every integer `N > 1` breaks uniquely into prime powers `p1^a × p2^b × p3^c`. Once written that way, counting all positive divisors takes two seconds: each prime exponent `a` offers `(a + 1)` choices (from `0` up to `a`), so the total number of factors is `(a + 1)(b + 1)(c + 1)`. For divisibility screening, check `2/4/8` via the last `1/2/3` digits, `3/9` via digit sum, `5/10` via last digit, `6` via both `2` and `3`, and `11` via the alternating difference of odd-position and even-position digit sums being `0` or a multiple of `11`. Composite divisors like `12` or `72` split cleanly into coprime pairs (`3 × 4` or `8 × 9`).',
          keyConcepts: [
            'Total positive factors of `N = p1^a · p2^b · ...` equals `(a + 1)(b + 1)...`.',
            'Even factors: keep at least one factor of `2` (use `a` instead of `a + 1`). Odd factors: drop the power of `2` completely.',
            'Coprime splitting rule: `N` divisible by `72` iff divisible by BOTH `8` and `9` (`gcd(8, 9) = 1`).',
            'Divisibility by `11`: `(sum of odd-place digits) − (sum of even-place digits)` is a multiple of `11`.',
          ],
          examples: [
            {
              title: 'Counting total, odd, and even factors of 360',
              body: 'Factor `360` into primes and count total, odd, and even positive divisors in seconds.',
              code: `360 = 36 * 10 = (2^2 * 3^2) * (2 * 5) = 2^3 * 3^2 * 5^1

Total factors = (3 + 1)(2 + 1)(1 + 1) = 4 * 3 * 2 = 24
Odd factors   = (2 + 1)(1 + 1)        = 3 * 2     = 6   (ignore 2^3)
Even factors  = 24 - 6 (or 3*3*2)     = 18

Check: 72 divisibility test on 5,328 -> last 3 digits 328/8 = 41 (OK), sum 5+3+2+8 = 18/9 = 2 (OK) -> divisible!`,
              language: 'text',
              explanation:
                'Notice odd + even factors (`6 + 18 = 24`) always equals total factors, giving an instant sanity check.',
            },
          ],
          practiceTask:
            'Factor `540` and `720` into primes to find their total, odd, and even factor counts; then find the missing digit `x` so `4x728` is divisible by `9` and `11`.',
          commonMistakes: [
            'Splitting a divisor into non-coprime factors (checking `4` and `6` for divisibility by `24` fails on `12`!). Always split into coprime factors like `3` and `8`.',
            'Forgetting to add `1` to each exponent when multiplying `(a + 1)(b + 1)...`.',
          ],
          quickRevision: [
            'How do you test divisibility by `36` using two smaller rules?',
            'Formula for odd factors vs total factors of `2^a · 3^b · 5^c`.',
            'Which numbers have an *odd* total number of positive factors? (Perfect squares!)',
          ],
          completionTask:
            'Solve 8 questions in Launchpad’s Number Systems bank verifying factor-count checks without listing divisors.',
          resources: [
            { type: 'aptitude', label: 'Practice Number Systems', refId: 'Number Systems' },
          ],
        },
        {
          id: 'lp-s06-d02',
          orderIndex: 1,
          dayNumber: 2,
          title: 'HCF, LCM & Remainder Properties',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Compute HCF and LCM for integers and fractions, apply the product identity, and solve word problems with common or fixed remainders.',
          explanation:
            'The **Highest Common Factor (HCF / GCD)** takes the *lowest* exponent of every shared prime, capturing the largest tile size that divides two rooms evenly or the largest group size leaving equal shares. The **Least Common Multiple (LCM)** takes the *highest* exponent across all primes present, capturing when periodic alarms, traffic lights, or runners synchronize again. For any two positive integers `a` and `b`, the golden identity **`HCF(a, b) × LCM(a, b) = a × b`** holds (careful: it does *not* generalize directly to three numbers!). Word problems translate cleanly: the smallest number leaving the same remainder `r` when divided by `x, y, z` is `LCM(x, y, z) + r`, while the greatest number dividing `a, b, c` leaving the same unknown remainder is `HCF(|a−b|, |b−c|, |c−a|)`.',
          keyConcepts: [
            'Two-number identity: `a × b = HCF(a, b) × LCM(a, b)`. Represent numbers as `H·x` and `H·y` with `gcd(x, y) = 1`.',
            'Fractions: `HCF = HCF(numerators) / LCM(denominators)`; `LCM = LCM(numerators) / HCF(denominators)`.',
            'Least `N` divisible by `x, y, z` leaving remainder `r` → `k · LCM(x, y, z) + r`.',
            'Greatest `d` dividing `a, b, c` leaving remainders `r1, r2, r3` → `HCF(a − r1, b − r2, c − r3)`.',
          ],
          examples: [
            {
              title: 'Synchronizing bells & fraction LCM',
              body: 'Three bells ring every `12`, `18`, and `24` seconds. If they ring together at 9:00:00 AM, when do they next ring together—and how many times in 12 minutes?',
              code: `12 = 2^2 * 3,  18 = 2 * 3^2,  24 = 2^3 * 3
LCM(12, 18, 24) = 2^3 * 3^2 = 8 * 9 = 72 seconds (1 min 12 sec)

Next ring together: 9:01:12 AM
In 12 minutes = 720 seconds: 720 / 72 = 10 intervals
Counting t = 0 initial ring: 10 + 1 = 11 times together!`,
              language: 'text',
              explanation:
                'Always check the question wording carefully for whether the initial `t = 0` simultaneous ring is counted (`+1`).',
            },
          ],
          practiceTask:
            'Find the least positive integer which when divided by `12, 15, 20` leaves remainder `5`, and compute the HCF of `2/3`, `4/9`, and `8/15`.',
          commonMistakes: [
            'Applying `HCF × LCM = a × b × c` to three numbers; `HCF(4,6,8)=2, LCM=24`, product=`48`, whereas `4×6×8=192`.',
            'Forgetting the initial `t = 0` coincidence in bell/runner frequency questions when asked "including the start."',
          ],
          quickRevision: [
            'How do you compute the LCM of three fractions?',
            'If `HCF = 12` and `LCM = 180` and one number is `36`, find the other (`12 × 180 / 36 = 60`).',
            'State the formula for the greatest divisor giving the same unknown remainder on `a, b, c`.',
          ],
          completionTask:
            'Verify your answers (`60 + 5 = 65` and `HCF = 2/45`) and practice 8 HCF/LCM items in Number Systems.',
          resources: [
            { type: 'aptitude', label: 'Practice Number Systems', refId: 'Number Systems' },
          ],
        },
        {
          id: 'lp-s06-d03',
          orderIndex: 2,
          dayNumber: 3,
          title: 'Unit Digits, Trailing Zeros & Modular Arithmetic',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Determine the last digit of huge powers using cyclicity patterns and count exact trailing zeros in factorials using Legendre’s formula.',
          explanation:
            'Exam setters love expressions like `7^2025` or `125!` to catch students who try brute-force multiplication. Unit digits obey short cycles of length at most **4**: digits `{0, 1, 5, 6}` never change (cycle 1); `{4, 9}` alternate (cycle 2: `4, 6` and `9, 1`); and `{2, 3, 7, 8}` repeat every 4 powers! Simply divide the exponent by `4` and take the remainder `r` (replacing `r = 0` with `4` so `2^4 = 16 → 6`, never `2^0 = 1`). For trailing zeros in `n!`, every zero comes from a `2 × 5` pair; since `2`s are plentiful, count total powers of `5` with **Legendre’s formula**: `floor(n/5) + floor(n/25) + floor(n/125) + ...` until the quotient hits `0`.',
          keyConcepts: [
            'Unit-digit cycles: `{0,1,5,6}` → 1; `{4,9}` → 2; `{2,3,7,8}` → 4.',
            'Zero-remainder trap: when `exp mod 4 == 0`, evaluate `base^4`, NOT `base^0`!',
            'Trailing zeros in `n!` = `sum floor(n / 5^k)` for `k >= 1`.',
            'Modular arithmetic shortcut: `(a + b) mod m` and `(a × b) mod m` let you reduce intermediate values immediately.',
          ],
          examples: [
            {
              title: 'Unit digit of `7^2025` and trailing zeros in `125!`',
              body: 'Solve both classic aptitude shortcuts in under 20 seconds combined.',
              code: `1) Unit digit of 7^2025:
   7^1 = 7, 7^2 = 49 (9), 7^3 = ...3, 7^4 = ...1  (cycle = 4)
   2025 mod 4 = 1  ->  unit digit = 7^1 = 7!

2) Trailing zeros in 125!:
   floor(125 / 5)   = 25
   floor(125 / 25)  = 5
   floor(125 / 125) = 1
   Total trailing zeros = 25 + 5 + 1 = 31 zeros!`,
              language: 'text',
              explanation:
                'Watch `floor(125 / 25) = 5` and `floor(125 / 125) = 1`: numbers like `25` and `125` contribute *extra* factors of `5` beyond the first!',
            },
          ],
          practiceTask:
            'Find the unit digit of `3^44 × 8^27` and the exact count of trailing zeros in `100!` and `200!`.',
          commonMistakes: [
            'Evaluating `3^44` as `3^0 = 1` instead of `3^4 = 81 → 1` (lucky for `3`, fatal for `2^44`, where `2^4 = 16 → 6`, NOT `1`!).',
            'Stopping Legendre’s formula at `floor(n / 5)` and forgetting multiples of `25`, `125`, and `625`.',
          ],
          quickRevision: [
            'What is the unit digit of `2^40`? (`40 mod 4 = 0 → 2^4 = 16 → 6`.)',
            'Why do we count factors of `5` instead of `2` for trailing zeros in `n!`?',
            'Compute `100!` trailing zeros rapidly (`20 + 4 = 24`).',
          ],
          completionTask:
            'Verify `3^44 × 8^27` ends in `1 × 2 = 2` (`27 mod 4 = 3 → 8^3 = 512 → 2`), `100!` = `24` zeros, `200!` = `49` zeros.',
          resources: [
            { type: 'aptitude', label: 'Practice Number Systems', refId: 'Number Systems' },
          ],
        },
        {
          id: 'lp-s06-d04',
          orderIndex: 3,
          dayNumber: 4,
          title: 'Number Systems Speed Drill & Assessment',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 50,
          objective:
            'Consolidate divisibility, factor counting, HCF/LCM, unit digits, and trailing zeros under strict 60–90 second placement timing.',
          explanation:
            'Mastering Number Systems formulas in isolation is only half the battle; real screening rounds mix remainder puzzles, divisibility digits, and LCM clocks together under a ticking clock. Before starting your timed block, scan every prompt to identify its *structural pattern* in 5 seconds: "divisible by 88" signals coprime split `(8, 11)`; "largest tile/box" signals HCF; "next simultaneous event" signals LCM; "last digit of giant exponent" signals mod-4 cyclicity. Remember that negative remainders speed up modular questions dramatically: since `17 ≡ -1 (mod 18)`, finding `17^99 mod 18` takes 2 seconds (`(-1)^99 = -1 ≡ 17`) instead of painful long multiplication.',
          keyConcepts: [
            '5-second pattern matcher: coprime split, prime powers, HCF vs LCM, cycle length, negative remainders.',
            'Negative remainder trick: `a^n mod (a+1)` equals `1` if `n` even, `a` if `n` odd.',
            'Time budget: target <= 75 seconds per question, skipping any stuck puzzle after 90 seconds.',
            'Error taxonomy: separate formula gaps from silly arithmetic or misread wording.',
          ],
          examples: [
            {
              title: 'Negative remainder shortcut for `17^99 mod 18` and `2^33 mod 9`',
              body: 'Express the base right next to a multiple of the divisor to collapse high exponents immediately.',
              code: `1) 17^99 mod 18:
   17 = 18 - 1 -> (-1)^99 mod 18 = -1 mod 18 = 17!

2) 2^33 mod 9:
   2^3 = 8 = 9 - 1
   2^33 = (2^3)^11 = (-1)^11 mod 9 = -1 mod 9 = 8!`,
              language: 'text',
              explanation:
                'Always convert a final negative remainder back to `[0, m − 1]` by adding the modulus `m`.',
            },
          ],
          practiceTask:
            'Set a 20-minute timer and solve the remaining questions in Launchpad’s Number Systems bank (target: 14+ questions, >=80% accuracy).',
          commonMistakes: [
            'Reporting `-1` as a final remainder instead of adding the modulus (`m − 1`).',
            'Spending 4 minutes grinding one tricky remainder question while easy percentage questions go unanswered.',
          ],
          quickRevision: [
            'Verify `19^50 mod 18` (`1^50 = 1`) and `17^50 mod 18` (`(-1)^50 = 1`).',
            'Review your Day 1–3 missed questions and write the exact shortcut beside each.',
            'State the coprime split for checking divisibility by `45`, `72`, and `88`.',
          ],
          completionTask:
            'Complete your timed Number Systems drill and record accuracy + average seconds per problem.',
          resources: [
            { type: 'aptitude', label: 'Practice Number Systems', refId: 'Number Systems' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-pct',
      orderIndex: 1,
      title: 'Percentages',
      dayRange: 'Days 5–7',
      summary:
        'Fraction-to-percentage anchors, asymmetric base-shift reversals, successive percentage changes, and election/consumption word problems.',
      estimatedMinutes: 140,
      assessmentNote:
        'Complete Day 7 Percentages practice block inside Launchpad’s Percentages bank (20+ items).',
      lessons: [
        {
          id: 'lp-s06-d05',
          orderIndex: 0,
          dayNumber: 5,
          title: 'Fraction-to-Percentage Conversions & Base Shifts',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Convert common fractions `1/2..1/12` to percentages instantaneously and solve asymmetric increase/decrease base-shift problems without equations.',
          explanation:
            'Converting `37.5%` into `3/8` or `16.67%` into `1/6` cuts calculation time by 70% on every Quant and DI section. Anchor your brain to the reciprocal ladder (`1/2=50%`, `1/3=33.33%`, `1/4=25%`, `1/5=20%`, `1/6=16.67%`, `1/7=14.28%`, `1/8=12.5%`, `1/9=11.11%`, `1/10=10%`, `1/11=9.09%`, `1/12=8.33%`). Equally critical is the **base-shift rule**: "+25%" does *not* cancel "−25%" because percentages always act on the *current* denominator! If `A` is `x/y` MORE than `B` (e.g., `+1/4 = +25%`), then `B` is `x / (x + y)` LESS than `A` (`−1/5 = −20%`). Use the exact reverse for decreases: `−x/y` reverses to `+x / (y − x)`.',
          keyConcepts: [
            'Core multipliers: `+20% = × 6/5`, `−20% = × 4/5`, `+12.5% = × 9/8`, `−16.67% = × 5/6`.',
            'Base-shift formula: `% less = [r / (100 + r)] × 100%`; `% more = [r / (100 − r)] × 100%`.',
            'Constant expenditure (`Price × Qty = Constant`): if price rises `+25%` (`+1/4`), cut quantity by `−20%` (`−1/5`).',
            'Symmetric trick: `x% of y` always equals `y% of x` (e.g., `16% of 25 = 25% of 16 = 4`!).',
          ],
          examples: [
            {
              title: 'Instant mental tricks: reciprocity and price-hike offset',
              body: 'Solve two classic placement questions with zero pen work.',
              code: `1) What is 48% of 25?
   Swap: 25% of 48 = 48 / 4 = 12!

2) Sugar price rises by 25%. By what % must consumption fall to keep spending unchanged?
   Rise = +25% = +1/4  ->  Fall = 1 / (4 + 1) = 1/5 = 20%
   Check: Old = 100 * 100 = 10,000 | New = 125 * 80 = 10,000 (exact!)`,
              language: 'text',
              explanation:
                'Checking with `100 × 100` verifies the constant expenditure rule instantly.',
            },
          ],
          practiceTask:
            'Compute mentally using swaps and fractions: `36% of 50`, `37.5% of 640`, `66.67% of 210`, and the required consumption cut when fuel price jumps `20%`.',
          commonMistakes: [
            'Answering "decrease by 25%" to offset a "25% increase"—the true offset is `20%`.',
            'Putting the *new* value instead of the *original base* in the denominator of `% change = (New − Old) / Old × 100`.',
          ],
          quickRevision: [
            'Convert `3/8`, `5/6`, `2/7`, and `3/11` to percentages from memory.',
            'If `A` is `20%` less than `B`, by what `%` is `B` more than `A`? (`1/4 = 25%`.)',
            'State the quick swap trick for `18% of 50`.',
          ],
          completionTask:
            'Solve 10 questions in Launchpad’s Percentages bank converting every percent to a clean fraction first.',
          resources: [
            { type: 'aptitude', label: 'Practice Percentages', refId: 'Percentages' },
          ],
        },
        {
          id: 'lp-s06-d06',
          orderIndex: 1,
          dayNumber: 6,
          title: 'Successive Percentage Change & Population Models',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Combine two or more sequential percentage changes using the net formula and fraction multipliers across population, depreciation, and pricing problems.',
          explanation:
            'Whenever a value changes by `a%` and then by `b%` sequentially, the combined net percentage change is **`a + b + (a·b) / 100`**, where decreases carry a negative sign. Notice the order does not matter (`1.2 × 0.8 = 0.8 × 1.2 = 0.96`). For three or more sequential steps—or messy fractional rates like `+12.5%` followed by `−20%`—chaining **fraction multipliers** beats plugging decimals into the quadratic formula every time! Equal opposite changes (`+x%` then `−x%`) ALWAYS produce a net loss of **`−(x^2 / 100)%`** (never zero!). Compound growth and machine depreciation follow the exact same exponential multiplier: `Final = Initial × (1 ± r/100)^t`.',
          keyConcepts: [
            'Two-step net change: `a + b + ab/100` (keep signs negative for drops).',
            'Equal `+x%` and `−x%` always yields `−x^2 / 100 %` net decrease.',
            'Multiplier chain for 3+ steps: `New = Old × (1 + r1)(1 + r2)(1 + r3)`.',
            'Back-calculation (reverse percentage): to undo `+20%`, divide by `1.2` (multiply by `5/6`), do NOT subtract `20%`!',
          ],
          examples: [
            {
              title: 'Three-step successive change & depreciation check',
              body: 'A town’s population of `50,000` grows `10%` in Year 1, grows `20%` in Year 2, and shrinks `10%` in Year 3. Find the final population.',
              code: `Multiplier = 1.10 * 1.20 * 0.90 = 1.188  (net +18.8%)
Step check:
  Year 1: 50,000 * 1.10 = 55,000
  Year 2: 55,000 * 1.20 = 66,000
  Year 3: 66,000 * 0.90 = 59,400  (+9,400 / 50,000 = +18.8% exact!)`,
              language: 'text',
              explanation:
                'Chaining `1.10 × 0.90 = 0.99`, then `0.99 × 1.20 = 1.188` gives the final answer in 5 seconds flat.',
            },
          ],
          practiceTask:
            'A server’s value drops `20%` per year from `₹1,00,000`. Find its value after 3 years, and compute the net change of `+30%` followed by `−30%`.',
          commonMistakes: [
            'Adding successive percentages directly (`+20%` then `+20%` is `+44%`, NOT `+40%`).',
            'Multiplying by `0.8` to undo a `20%` increase instead of dividing by `1.2`.',
          ],
          quickRevision: [
            'What is the net effect of `+10%` followed by `−10%`? (`−1%`.)',
            'Net effect of `+25%` then `+20%`? (`25 + 20 + 5 = +50%`, check `1.25 × 1.2 = 1.50`.)',
            'After a `25%` drop, a price is `₹600`. Find the original price (`600 / 0.75 = ₹800`).',
          ],
          completionTask:
            'Verify server value = `100000 × 0.8^3 = ₹51,200` and `+30% / −30%` = `−9%` net.',
          resources: [
            { type: 'aptitude', label: 'Practice Percentages', refId: 'Percentages' },
          ],
        },
        {
          id: 'lp-s06-d07',
          orderIndex: 2,
          dayNumber: 7,
          title: 'Percentage Word Problems & Timed Practice',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective:
            'Model exam-score thresholds, election vote margins, and Venn-diagram overlap percentages cleanly under placement timing.',
          explanation:
            'High-scoring percentage word problems fall into three repeatable templates. In **exam pass/fail** questions, anchor to `Total Marks = M`: two candidates scoring `a%` (failing by `x`) and `b%` (beating pass mark by `y`) satisfy **`(b − a)% of M = x + y`**. In **election** questions, always separate *total voter list*, *votes cast*, *valid votes*, and *winning margin* (`Winner − Loser`) before multiplying percentages. In **two-set overlap** questions (students passing Math, English, or both), apply Inclusion–Exclusion: `n(A ∪ B) = n(A) + n(B) − n(A ∩ B)`, and remember `None = 100% − n(A ∪ B)`. Keeping `100` as your clean starting assumption turns wordy paragraphs into 3-line arithmetic.',
          keyConcepts: [
            'Pass-mark difference template: `|(b − a)%| × M = deficit + surplus`.',
            'Election funnel: Total list → Votes cast → Valid votes → Winner% − Loser% = Margin.',
            'Venn overlap: `Failed_both = 100% − (Passed_A + Passed_B − Passed_both)`.',
            'Income–Expense–Savings: assume `Income = 100`, track absolute rupee changes before computing new `%`.',
          ],
          examples: [
            {
              title: 'Exam passing threshold + Venn pass percentage',
              body: 'A student scores `32%` and fails by `24` marks; another scores `48%` and gets `40` marks above passing. Find maximum marks `M` and the passing percentage.',
              code: `Difference in %     = 48% - 32% = 16%
Difference in marks = 24 + 40   = 64 marks

16% of M = 64  =>  1% of M = 4  =>  M = 400 maximum marks!
Pass marks = 32% of 400 + 24 = 128 + 24 = 152
Check from 48%: 48% of 400 - 40 = 192 - 40 = 152 (exact match!)
Pass % = 152 / 400 = 38%`,
              language: 'text',
              explanation:
                'Cross-checking `Pass marks` from both students immediately eliminates sign slips.',
            },
          ],
          practiceTask:
            'Complete a 15-minute timed sprint of 12 remaining items in Launchpad’s Percentages bank (cover at least one election, income-savings, and exam-pass question).',
          commonMistakes: [
            'Applying the loser’s `%` to *total votes* when the question says "of *valid* votes."',
            'Subtracting `deficit` and `surplus` instead of adding them (`−24` to `+40` spans `64` marks!).',
          ],
          quickRevision: [
            'Why do deficit `24` and surplus `40` add to `64` on a number line?',
            'In a class where `70%` pass Java, `60%` pass SQL, and `10%` fail both, what `%` pass both? (`70 + 60 − 90 = 40%`.)',
            'How do you compute `%` change in savings cleanly when income rises `20%` and expense rises `10%`?',
          ],
          completionTask:
            'Record your Percentages timed score and flag any denominator-base error in your mistake log.',
          resources: [
            { type: 'aptitude', label: 'Practice Percentages', refId: 'Percentages' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-ratios',
      orderIndex: 2,
      title: 'Ratios & Proportions',
      dayRange: 'Days 8–10',
      summary:
        'Combining multiple ratios, proportions, direct/inverse variation, partnership profit splits, mixtures, and the alligation balance rule.',
      estimatedMinutes: 145,
      assessmentNote:
        'Complete Day 10 Ratios & Mixtures drill inside Launchpad’s Ratios and Proportions bank.',
      lessons: [
        {
          id: 'lp-s06-d08',
          orderIndex: 0,
          dayNumber: 8,
          title: 'Ratios, Scaling & Combining Multiple Ratios',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Merge linked ratios (`A:B`, `B:C`, `C:D`) rapidly via LCM bridging and distribute totals accurately using ratio parts.',
          explanation:
            'A ratio compares *relative* magnitudes of identical units (`2:3` means `2k` and `3k`, never `2` and `3` directly!). To combine `A:B = 2:3` and `B:C = 4:5`, align the shared bridge variable `B` to `LCM(3, 4) = 12` by scaling the first pair by `4` (`8:12`) and the second pair by `3` (`12:15`), giving **`A:B:C = 8:12:15`**. Always double-check that the final ratio is reduced to lowest terms (`gcd = 1`). Note that you can multiply or divide both sides of a ratio by a positive constant without changing it, yet *adding* the same number to both sides changes the ratio unless it started at `1:1`—which is why "after adding `x` to each" problems introduce `k`!',
          keyConcepts: [
            'Bridge rule: align the common variable to its LCM before concatenating `A:B:C`.',
            'Unit-value method: `1 part = Total / sum(ratio terms)`.',
            'Duplicate ratio `a^2:b^2`, sub-duplicate `√a:√b`, inverse ratio `1/a : 1/b`.',
            'Convert fractional ratios like `1/2 : 1/3 : 1/4` to integers by multiplying by `LCM(2,3,4) = 12` → `6:4:3`.',
          ],
          examples: [
            {
              title: 'Combining `A:B`, `B:C`, and splitting a pool proportionally',
              body: 'Given `A:B = 2:3`, `B:C = 4:5`, and `A + B + C = ₹700`, find each share.',
              code: `Bridge B: LCM(3, 4) = 12
  A:B = (2*4):(3*4) = 8:12
  B:C = (4*3):(5*3) = 12:15
  => A:B:C = 8:12:15

Sum of parts = 8 + 12 + 15 = 35 parts
1 part = 700 / 35 = ₹20
Shares: A = 8*20 = ₹160,  B = 12*20 = ₹240,  C = 15*20 = ₹300
Check: 160 + 240 + 300 = ₹700!`,
              language: 'text',
              explanation:
                'Always sum the rupee outputs against the original total as a 2-second arithmetic guard.',
            },
          ],
          practiceTask:
            'Combine `P:Q = 3:5`, `Q:R = 2:3`, `R:S = 6:7` into `P:Q:R:S`, and convert `1/3 : 1/4 : 1/6` into simplest integer ratio.',
          commonMistakes: [
            'Treating `A:B = 2:3` as literal numbers `2` and `3` when adding an absolute amount like `+10` to both sides.',
            'Comparing quantities in mismatched units (e.g., `50 cm : 2 m` is `1:4`, not `25:1`).',
          ],
          quickRevision: [
            'How do you reduce `1/2 : 1/5 : 1/10` to integers? (`5:2:1`.)',
            'If `A:B = 3:4` and `A + 12 : B = 5:4`, find `A` and `B` (`2` parts = `12` → `1` part = `6` → `18, 24`).',
            'Verify your answer for `P:Q:R:S` (`12:20:30:35`).',
          ],
          completionTask:
            'Solve 8 ratio-splitting questions in Launchpad’s Ratios and Proportions bank.',
          resources: [
            { type: 'aptitude', label: 'Practice Ratios and Proportions', refId: 'Ratios and Proportions' },
          ],
        },
        {
          id: 'lp-s06-d09',
          orderIndex: 1,
          dayNumber: 9,
          title: 'Proportions, Direct/Inverse Variation & Partnership',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Solve mean/third/fourth proportion questions, handle direct vs inverse variation, and compute time-weighted partnership profit shares.',
          explanation:
            'A **proportion** states equality of two ratios: `a:b :: c:d`, which always satisfies `Product of extremes = Product of means` (**`a·d = b·c`**). Special terms appear frequently: the **fourth proportional** solves `a/b = c/x`, the **third proportional** to `(a, b)` solves `a/b = b/x` (`x = b^2 / a`), and the **mean proportional** between `(a, b)` is `√(a·b)`. In **direct variation**, `y/x = constant`; in **inverse variation**, `x·y = constant`. **Business partnerships** are simply compound direct variation: each partner’s share of profit is strictly proportional to **`(Capital Invested × Time Duration)`**—sum all monthly capital-months if someone adds or withdraws money mid-year!',
          keyConcepts: [
            'Proportion law: `a/b = c/d ⇔ ad = bc`; Mean proportional = `√(ab)`; Third proportional = `b^2 / a`.',
            'Direct (`x ∝ y → x1/y1 = x2/y2`) vs Inverse (`x ∝ 1/y → x1·y1 = x2·y2`).',
            'Partnership rule: `Profit_i ∝ Capital_i × Time_i` (handle mid-year investments piecewise!).',
            'Componendo–Dividendo: if `a/b = c/d`, then `(a+b)/(a−b) = (c+d)/(c−d)`.',
          ],
          examples: [
            {
              title: 'Time-weighted partnership profit share',
              body: 'A invests `₹40,000` for 12 months. B joins after 4 months with `₹60,000` (so 8 months invested). Year-end profit is `₹32,000`. Split it accurately.',
              code: `Capital * Time (in thousands * months):
  A = 40 * 12 = 480
  B = 60 * 8  = 480
Ratio A:B = 480:480 = 1:1 (Equal!)

Profit split: A = ₹16,000,  B = ₹16,000`,
              language: 'text',
              explanation:
                'Watch the wording: "joins *after* 4 months" in a 12-month year means B’s money stays invested for `12 − 4 = 8` months, NOT `4` months!',
            },
          ],
          practiceTask:
            'Find the mean proportional between `16` and `36`, the third proportional to `9` and `15`, and split `₹27,000` when X puts `₹20k` for 12 mo and Y puts `₹30k` for 6 mo (adding `₹10k` more for the last 3 mo? Keep piecewise!).',
          commonMistakes: [
            'Using "4 months" instead of "`12 − 4 = 8` months" when a partner joins *after* 4 months.',
            'Mixing up third proportional (`b^2/a`) with fourth proportional (`bc/a`).',
          ],
          quickRevision: [
            'Mean proportional of `4` and `25`? (`10`.) Third proportional of `4` and `12`? (`36`.)',
            'If `y` varies inversely with `x`, and `x = 6` gives `y = 10`, find `y` when `x = 15` (`60 / 15 = 4`).',
            'How do you handle a partner who invests `₹10k` for 6 months and then withdraws `₹4k`? (`10×6 + 6×6 = 96`.)',
          ],
          completionTask:
            'Verify mean prop = `24`, third prop = `25`, and piecewise X:Y (`240 : (180 + 30) = 240:210 = 8:7` → `₹14,400 : ₹12,600`? Note: if Y added `10k` for the last 3 of the 6 mo, `30*3 + 40*3 = 210`!).',
          resources: [
            { type: 'aptitude', label: 'Practice Ratios and Proportions', refId: 'Ratios and Proportions' },
          ],
        },
        {
          id: 'lp-s06-d10',
          orderIndex: 2,
          dayNumber: 10,
          title: 'Mixtures, Alligation Rule & Timed Practice',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective:
            'Apply the cross-difference Alligation rule to blend two concentrations or prices and solve repeated milk–water replacement problems.',
          explanation:
            'The **Rule of Alligation** is a visual balance shortcut for weighted averages: whenever you mix a cheaper ingredient `C` and a dearer ingredient `D` to reach a target mean `M`, the ratio of their quantities is simply **`(D − M) : (M − C)`**. Why? Because the pull above the mean must cancel the pull below it—just like balancing two weights on a seesaw! Keep all three values `C`, `D`, and `M` in the **exact same unit** (all cost price per kg, OR all milk fraction—never mix selling price with cost price!). For **repeated replacement** problems (drawing `x` liters from a `V`-liter vessel of pure milk and refilling with water `n` times), the milk left equals **`V × (1 − x/V)^n`**, a huge time-saver on placement exams.',
          keyConcepts: [
            'Alligation ratio: `Qty_Cheaper / Qty_Dearer = (Dearer − Mean) / (Mean − Cheaper)`.',
            'Mandatory unit rule: `C`, `D`, `M` must ALL be cost prices (or ALL `%` alcohol / milk). Convert SP to CP first!',
            'Repeated replacement (remove `x`, replace with water, `n` times): `Pure_left = V × (1 − x/V)^n`.',
            'Alligation works anywhere weighted averages appear: speeds, interest rates, class averages, profit %.',
          ],
          examples: [
            {
              title: 'Alligation blend + 2-step milk–water replacement',
              body: '(1) Mix rice at `₹40/kg` and `₹65/kg` to get a blend worth `₹50/kg`. (2) From `50 L` pure milk, remove `5 L` and replace with water twice; find remaining milk.',
              code: `1) Alligation:
     Cheaper = 40          Dearer = 65
              \\            /
                 Mean = 50
              /            \\
     65 - 50 = 15   :   50 - 40 = 10   =>   Ratio = 15:10 = 3:2
   Check: (3*40 + 2*65) / 5 = (120 + 130) / 5 = 250 / 5 = ₹50/kg!

2) Repeated replacement:
   Milk left = 50 * (1 - 5/50)^2 = 50 * (9/10)^2 = 50 * 81/100 = 40.5 L!`,
              language: 'text',
              explanation:
                'Every single replacement multiplies remaining milk concentration by the constant retention factor `(1 − x/V)`.',
            },
          ],
          practiceTask:
            'Complete the remaining questions in Launchpad’s Ratios and Proportions bank with a 15-minute stopwatch.',
          commonMistakes: [
            'Swapping the left/right order at the bottom of the Alligation X—always double-check that the mean leans closer to whichever ingredient has the *larger* quantity!',
            'Plugging selling price `SP` directly into Alligation alongside cost prices `CP`—divide `SP` by `(1 + profit%)` first.',
          ],
          quickRevision: [
            'If `C = 20%`, `D = 50%`, `M = 40%`, which quantity is larger and in what ratio? (`1:2`, twice as much `50%`!)',
            'State the formula for remaining liquid after `n` equal draw-and-replace cycles.',
            'What must you do before putting "sells mixture at ₹60 at 20% profit" into Alligation? (Convert to CP = `₹50`.)',
          ],
          completionTask:
            'Finish your Ratios and Proportions bank drill and double-check every Alligation result by weighted-mean sanity check.',
          resources: [
            { type: 'aptitude', label: 'Practice Ratios and Proportions', refId: 'Ratios and Proportions' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-averages',
      orderIndex: 3,
      title: 'Averages',
      dayRange: 'Days 11–12',
      summary:
        'Deviation method for large numbers, weighted averages, member replacements, group joins/leaves, and age-based shifts.',
      estimatedMinutes: 95,
      assessmentNote:
        'Complete Day 12 Averages drill inside Launchpad’s Averages practice bank.',
      lessons: [
        {
          id: 'lp-s06-d11',
          orderIndex: 0,
          dayNumber: 11,
          title: 'Deviation Method & Weighted Averages',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Compute averages of large clustered numbers in seconds using assumed-mean deviations and combine unequal groups accurately via weighted averages.',
          explanation:
            'Adding five 3-digit numbers like `742 + 738 + 745 + 739 + 751` invites sloppy arithmetic. Instead, pick a clean **assumed mean** `A` near the center (say `740`) and sum only the tiny signed **deviations**: `(+2 − 2 + 5 − 1 + 11) = +15`, divide by `5` (`+3`), and add back to `740` → **`743`**! For evenly spaced arithmetic progressions (consecutive integers, multiples of `6`, etc.), the average is simply **`(First + Last) / 2`**. When merging groups of *different sizes* `n1, n2`, never average the averages blindly—compute the **weighted average**: `(n1·A1 + n2·A2) / (n1 + n2)`.',
          keyConcepts: [
            'Assumed-mean deviation formula: `Avg = A + [sum(x_i − A)] / n`.',
            'AP shortcut: average of any arithmetic sequence = `(first + last) / 2` = median.',
            'Weighted average: `(n1·A1 + n2·A2 + ...) / (n1 + n2 + ...)`.',
            'Linear scaling rule: adding `c` to every item adds `c` to the average; multiplying every item by `k` multiplies the average by `k`.',
          ],
          examples: [
            {
              title: 'Deviation method + weighted class average',
              body: '(1) Find average of `[742, 738, 745, 739, 751]`. (2) Section A (`30` students, avg `72`) merges with Section B (`20` students, avg `82`).',
              code: `1) Pick A = 740:
   Deviations: +2, -2, +5, -1, +11  -> sum = +15
   Average = 740 + (15 / 5) = 740 + 3 = 743!
   Check sum: 742+738+745+739+751 = 3,715; 3,715 / 5 = 743!

2) Weighted average (ratio of sizes 30:20 = 3:2):
   Avg = (3*72 + 2*82) / (3 + 2) = (216 + 164) / 5 = 380 / 5 = 76!`,
              language: 'text',
              explanation:
                'Notice reducing group counts `30:20 → 3:2` keeps the exact weighted average while slashing multiplication size!',
            },
          ],
          practiceTask:
            'Find the average of the first 25 odd numbers, average `[198, 203, 195, 206, 208]` via assumed mean `200`, and merge 40 students (avg 60) with 60 students (avg 70).',
          commonMistakes: [
            'Taking the simple mean `(72 + 82)/2 = 77` when groups have unequal sizes (`30` vs `20`).',
            'Dividing the sum of deviations by `n − 1` instead of `n`.',
          ],
          quickRevision: [
            'What is the average of all multiples of `5` from `10` to `100`? (`(10+100)/2 = 55`.)',
            'If every score in a class is multiplied by `1.1` and increased by `5`, what happens to the old average `60`? (`71`.)',
            'Verify your practice answers (`25`, `202`, `66`).',
          ],
          completionTask:
            'Solve 10 questions in Launchpad’s Averages bank using assumed-mean deviations wherever numbers exceed 50.',
          resources: [
            { type: 'aptitude', label: 'Practice Averages', refId: 'Averages' },
          ],
        },
        {
          id: 'lp-s06-d12',
          orderIndex: 1,
          dayNumber: 12,
          title: 'Replacement, Group Joins & Age Averages',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective:
            'Solve replacement, newcomer/departure, batsman-inning, and time-shifted family age problems instantly using net change totals.',
          explanation:
            'Every join/leave/replacement average problem obeys one ultra-clean mental rule: **think in total surplus/deficit, not big sums**! When one person inside a group of `N` is **replaced** and the average rises by `d`, the newcomer simply brought **`Old_Member_Value + N × d`**—because they had to pay back the old person’s value *plus* contribute `+d` to every single one of the `N` seats! When a newcomer **joins** a group of `N` (now `N + 1` members) and raises the average from `A` to `A + d`, the newcomer brought **`New_Avg + N × d`** (equivalently `Old_Avg + (N + 1) × d`). For family ages, advancing everyone by `t` years adds `+t` to the average (only if no new baby is born or member leaves!).',
          keyConcepts: [
            'Replacement (`N` unchanged): `New = Replaced + N × (ΔAvg)`.',
            'Addition (`N → N+1`): `Newcomer = Old_Avg + (N + 1) × (ΔAvg)`.',
            'Departure (`N → N−1`): `Leaver = Old_Avg − (N − 1) × (ΔAvg)`.',
            'Misread-entry correction: `Correct_Avg = Old_Avg + (Correct − Wrong) / N`.',
          ],
          examples: [
            {
              title: 'Instant surplus method for replacement, joining & cricket innings',
              body: '(1) Average weight of 8 men rises by `2.5 kg` when a `65 kg` man is replaced. (2) A batsman scores `87` in his 17th inning, raising his average by `3`.',
              code: `1) Replacement (N = 8 stays constant):
   New weight = 65 + (8 * 2.5) = 65 + 20 = 85 kg!

2) 17th inning raises average by +3:
   Extra runs given to the prior 16 innings = 16 * 3 = 48
   So New Average (after 17th) = 87 - 48 = 39!
   Check: Old Avg = 36 (16 * 36 = 576). 576 + 87 = 663. 663 / 17 = 39 (exact!)`,
              language: 'text',
              explanation:
                'Cross-checking `16 × 36 + 87 = 663 = 17 × 39` takes 4 seconds and guarantees zero off-by-one slips.',
            },
          ],
          practiceTask:
            'Complete a 15-minute timed drill on the remaining questions in Launchpad’s Averages bank (include at least one family-age + baby problem and one misread-value correction).',
          commonMistakes: [
            'Multiplying `ΔAvg` by `17` instead of `16` when finding the *new* average (use `N_old` for New Avg, `N_new` for Old Avg!).',
            'Assuming a family’s average age rises by `5` after 5 years when a newborn baby joined 2 years ago.',
          ],
          quickRevision: [
            'If replacing a `40 kg` box among `10` boxes drops the average by `1.5 kg`, what is the new box’s weight? (`25 kg`.)',
            'If `54` was misread as `34` across `20` students, what is the correction to the average? (`+1.0`.)',
            'Why does `Leaver = Old_Avg − (N − 1) × ΔAvg` carry a minus sign when the average *rises* after they leave?',
          ],
          completionTask:
            'Finish the Averages bank practice set and log your accuracy and fastest trick.',
          resources: [
            { type: 'aptitude', label: 'Practice Averages', refId: 'Averages' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-pnl',
      orderIndex: 4,
      title: 'Profit & Loss',
      dayRange: 'Days 13–15',
      summary:
        'CP/SP profit-loss multipliers, marked price & successive discounts, markup–discount relation, and dishonest dealer/false-weight tricks.',
      estimatedMinutes: 145,
      assessmentNote:
        'Complete Day 15 Profit & Loss assessment inside Launchpad’s Profit and Loss bank.',
      lessons: [
        {
          id: 'lp-s06-d13',
          orderIndex: 0,
          dayNumber: 13,
          title: 'Cost Price, Selling Price, Profit % & Loss %',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Calculate CP, SP, profit %, and loss % fluently using multipliers and avoid the classic equal-SP profit/loss trap.',
          explanation:
            'Profit and loss percentages are ALWAYS computed on **Cost Price (CP)** unless the prompt explicitly states "on selling price": `Profit% = (SP − CP) / CP × 100`. Thinking in multipliers simplifies every reverse problem: selling at `+20%` profit means `SP = 1.2 · CP`; selling at `−15%` loss means `SP = 0.85 · CP`. Two placement favorites deserve instant recognition: first, when the **cost of `x` articles equals the selling price of `y` articles**, `SP / CP = x / y`, so `Profit% = (x − y) / y × 100`. Second, when two items are **sold at the SAME selling price**, one at `+x%` profit and the other at `−x%` loss, the dealer ALWAYS suffers a net **loss of `(x^2 / 100)%`** (because the losing item had a higher CP!).',
          keyConcepts: [
            'Base rule: Profit% and Loss% always divide by `CP`, never `SP` (unless explicitly stated).',
            'CP of `x` = SP of `y` ⇒ `Gain/Loss % = (x − y) / y × 100`.',
            'Same **CP**, `+x%` and `−x%` ⇒ No profit, no loss (0%). Same **SP**, `+x%` and `−x%` ⇒ Net loss `x^2 / 100 %`!',
            'Break-even jump: shifting from `−10%` loss to `+15%` profit adds `25%` of `CP`.',
          ],
          examples: [
            {
              title: 'Same SP trap verified in rupees',
              body: 'Two watches are each sold for `₹1,200`. One earns `20%` profit; the other incurs `20%` loss. Find overall profit or loss in `%` and `₹`.',
              code: `Watch 1 CP = 1200 / 1.20 = ₹1,000  (profit +₹200)
Watch 2 CP = 1200 / 0.80 = ₹1,500  (loss   -₹300)

Total CP = ₹2,500 | Total SP = ₹2,400
Net Loss = ₹100  ->  100 / 2500 = 4% loss!
Shortcut check: -(20^2 / 100)% = -4% loss (exact match!)`,
              language: 'text',
              explanation:
                'Always verify rupee loss carefully if the question asks for `₹` instead of `%`: here `₹100` loss is `4%` of `₹2,500`, NOT `4%` of `₹2,400`.',
            },
          ],
          practiceTask:
            'Solve: (1) CP of 20 pens equals SP of 16 pens—find profit %; (2) An article sold at `₹450` gives `10%` loss—at what price should it sell for `20%` gain?',
          commonMistakes: [
            'Dividing profit by Selling Price (`₹200 / ₹1,200`) instead of Cost Price (`₹200 / ₹1,000`).',
            'Saying "+20% and −20% on equal SP breaks even"—only equal *CP* breaks even!',
          ],
          quickRevision: [
            'If CP of 25 items = SP of 20 items, what is the profit `%`? (`(25−20)/20 = 25%`.)',
            'Convert "20% profit on SP" into profit `%` on CP (`SP=5, P=1, CP=4 → 25%`!).',
            'Verify practice (2): `450 / 0.90 × 1.20 = 500 × 1.20 = ₹600`.',
          ],
          completionTask:
            'Solve 10 items in Launchpad’s Profit and Loss bank without writing long algebraic fractions.',
          resources: [
            { type: 'aptitude', label: 'Practice Profit and Loss', refId: 'Profit and Loss' },
          ],
        },
        {
          id: 'lp-s06-d14',
          orderIndex: 1,
          dayNumber: 14,
          title: 'Marked Price, Successive Discounts & Markup Relation',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Link CP, Marked Price (MP), and SP effortlessly via the markup–discount identity and collapse successive discounts cleanly.',
          explanation:
            'Retail pricing flows in a 3-node chain: **CP** → *(markup `m%`)* → **MP** (tag/list price) → *(discount `d%`)* → **SP**. Always remember: markup applies on **CP**, whereas discount ALWAYS applies on **MP**! Setting both expressions for SP equal yields one of placement prep’s single most powerful ratios: **`MP / CP = (100 + Profit%) / (100 − Discount%)`**. Meanwhile, successive discounts `d1%` and `d2%` NEVER add directly—their single equivalent discount is **`d1 + d2 − (d1·d2)/100`** (for instance, `20%` off followed by `10%` off equals `28%`, not `30%`). For "Buy `x`, Get `y` Free" offers, compute free items over *total items taken home*: `Discount% = y / (x + y) × 100`.',
          keyConcepts: [
            'Pricing chain: `CP × (1 + m) = MP`; `MP × (1 − d) = SP`; `Net Profit% = m − d − m·d`.',
            'Golden shortcut ratio: `MP / CP = (100 + P%) / (100 − D%)`.',
            'Equivalent single discount of `d1, d2`: `d1 + d2 − (d1·d2) / 100`.',
            '"Buy 3, Get 2 Free" gives `2 / (3 + 2) = 40%` discount (NOT `2/3`!).',
          ],
          examples: [
            {
              title: 'Golden MP/CP ratio + successive discounts',
              body: 'A shopkeeper allows a `20%` discount on MP and still earns `20%` profit. If `CP = ₹400`, find `MP`—and compare a `30% + 10%` successive discount against a flat `40%`.',
              code: `1) MP / CP = (100 + 20) / (100 - 20) = 120 / 80 = 3 / 2
   MP = 400 * (3/2) = ₹600!
   Check: 20% off ₹600 = ₹480 SP. Profit = (480 - 400) / 400 = +20% (exact!)

2) Successive 30% then 10% off:
   Eq. discount = 30 + 10 - (30*10)/100 = 40 - 3 = 37% (< 40% flat!)`,
              language: 'text',
              explanation:
                'Checking `MP = 600 → SP = 480 → Profit = 80/400 = 20%` confirms the ratio in 3 seconds.',
            },
          ],
          practiceTask:
            'Find the single discount equivalent to `20%`, `25%`, and `10%` successively, plus the discount `%` of "Buy 5, Get 1 Free" and "Buy 4, Get 2 Free."',
          commonMistakes: [
            'Adding `20% + 25% = 45%` successive discounts directly instead of chaining `0.8 × 0.75 = 0.60 → 40%` off.',
            'Computing "Buy 3, Get 1 Free" as `1/3 = 33.3%` instead of `1/4 = 25%` off.',
          ],
          quickRevision: [
            'On which price is discount always calculated?',
            'State the `MP / CP` formula linking profit `%` and discount `%`.',
            'Verify `20%, 25%, 10%` successive off (`1 − 0.8×0.75×0.9 = 1 − 0.54 = 46%`).',
          ],
          completionTask:
            'Solve 10 MP/discount problems in Launchpad’s Profit and Loss bank.',
          resources: [
            { type: 'aptitude', label: 'Practice Profit and Loss', refId: 'Profit and Loss' },
          ],
        },
        {
          id: 'lp-s06-d15',
          orderIndex: 2,
          dayNumber: 15,
          title: 'False Weights, Dishonest Dealers & Assessment',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 50,
          objective:
            'Solve dishonest-dealer false-weight problems using exact money-out vs money-in ratios and complete the Profit & Loss assessment.',
          explanation:
            'Dishonest-dealer questions look tricky until you track only two numbers: **actual goods/money given out (`CP_eff`)** vs **goods/money billed (`SP_eff`)**. If a grocer claims to sell at cost price yet uses an `800 g` weight instead of `1,000 g`, they paid for `800` units and got paid for `1,000` units—so `Profit% = (1000 − 800) / 800 × 100 = 25%` (NOT `20%`!). When a dealer *stacks* cheating—say marking up `+20%` AND cheating `20%` on weight—simply multiply the two profit factors: `(120 / 100) × (1000 / 800) = 1.2 × 1.25 = 1.50` → **`+50%` net profit**! Use the exact same multiplier trick when a dealer cheats *both* while buying (`1200 g` taken for price of `1000 g`) and selling (`800 g` given for price of `1000 g`).',
          keyConcepts: [
            'False-weight gain: `(True_Weight − False_Weight) / False_Weight × 100`.',
            'Compound cheating multiplier: `SP/CP = (price_factor) × (buy_weight_factor) × (sell_weight_factor)`.',
            'Never add `%` cheatings linearly—multiply ratios!',
            'Module 5 review: CP/SP base, equal SP trap, MP/CP ratio, successive discounts, false weights.',
          ],
          examples: [
            {
              title: 'Compound dishonest-dealer check (markup + false weight)',
              body: 'A merchant marks goods `+20%` above CP, gives a `10%` discount, and secretly uses a `900 g` weight per kg. Find exact net profit `%`.',
              code: `Price factor  = 1.20 (markup) * 0.90 (discount) = 1.08
Weight factor = 1000 / 900                      = 10 / 9

Net SP / CP = 1.08 * (10 / 9) = 10.8 / 9 = 1.20
=> Exact Net Profit = +20%!`,
              language: 'text',
              explanation:
                'Notice how cleanly `1.08` divides by `9` (`0.12 × 10 = 1.20`) when you multiply ratios instead of summing percentages.',
            },
          ],
          practiceTask:
            'Solve the remaining questions in Launchpad’s Profit and Loss bank under a 15-minute stopwatch (target >=80% accuracy).',
          commonMistakes: [
            'Dividing a `200 g` short weight by `1,000 g` (`20%`) instead of the actual goods delivered `800 g` (`25%`).',
            'Adding `+10%` buying cheat and `+10%` selling cheat to get `20%` instead of `1100/900 − 1 = 22.22%`!',
          ],
          quickRevision: [
            'A dealer claims to sell at CP using `750 g` per kg. Profit `%`? (`250/750 = 33.33%`.)',
            'Double-cheat: takes `1,100 g` per kg buying, gives `900 g` per kg selling. Profit `%`? (`200/900 = 22.22%`.)',
            'Recall the `MP/CP` ratio formula one more time before starting your timer.',
          ],
          completionTask:
            'Complete the Profit and Loss bank drill and log any missed base-shift or false-weight problem.',
          resources: [
            { type: 'aptitude', label: 'Practice Profit and Loss', refId: 'Profit and Loss' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-interest',
      orderIndex: 5,
      title: 'Simple & Compound Interest',
      dayRange: 'Days 16–18',
      summary:
        'Simple interest growth, compound interest with half-yearly/quarterly compounding, effective annual rates, and CI–SI difference shortcuts.',
      estimatedMinutes: 145,
      assessmentNote:
        'Complete Day 18 mixed drill across Simple Interest and Simple and Compound Interest practice banks.',
      lessons: [
        {
          id: 'lp-s06-d16',
          orderIndex: 0,
          dayNumber: 16,
          title: 'Simple Interest Formulas & Installment Intuition',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Solve Simple Interest principal, rate, time, and doubling problems quickly using percentage equivalence (`R × T %`).',
          explanation:
            'Under **Simple Interest (SI)**, interest accrues strictly on the *original principal* `P` every single period—never on prior interest. Think of total interest simply as **`(R × T)% of P`**, which immediately turns `Amount = P × [1 + (R·T)/100]`. For "a sum doubles / triples" questions, if money becomes `k` times itself, the *interest earned* is `(k − 1)` times `P`, so **`R × T = 100 × (k − 1)`**! Notice the linearity trap: doubling takes `100/R` years, while tripling takes `200/R` years (NOT `1.5×`!). For two snapshots (`A1` at `T1`, `A2` at `T2`), subtract directly to isolate exact yearly interest: `SI_per_year = (A2 − A1) / (T2 − T1)`.',
          keyConcepts: [
            'Core identity: `SI = (P · R · T) / 100`, `A = P + SI`.',
            'Multiple-time shortcut: money becomes `k×` itself ⇒ `R · T = 100(k − 1)`.',
            'Annual rate from two amounts: `SI_1yr = (A2 − A1) / (T2 − T1)`, then `P = A1 − SI_1yr · T1`.',
            'Equal annual installments under SI: total paid + earned interest on earlier installments equals final debt.',
          ],
          examples: [
            {
              title: 'Two-snapshot SI extraction + doubling-to-tripling trap',
              body: '(1) A sum under SI amounts to `₹920` in `2` years and `₹1,100` in `5` years. Find `P` and `R`. (2) Money doubles in `8` years under SI; when does it quadruple?',
              code: `1) 3 years of SI = 1100 - 920 = ₹180
   1 year of SI  = 180 / 3 = ₹60
   Principal P   = 920 - 2(60) = 920 - 120 = ₹800
   Rate R        = (60 / 800) * 100 = 7.5% per annum!
   Check 5 yrs: 800 + 5*60 = ₹1,100 (exact!)

2) Double (k=2) -> +1P takes 8 yrs.
   Quadruple (k=4) -> +3P takes 3 * 8 = 24 years!`,
              language: 'text',
              explanation:
                'Always track *interest earned* (`k − 1`), never total multiple `k`, in SI scaling questions.',
            },
          ],
          practiceTask:
            'Solve all 10 questions inside Launchpad’s dedicated Simple Interest practice bank using mental `R × T %` arithmetic.',
          commonMistakes: [
            'Saying money that doubles in 8 years under SI quadruples in 16 years (16 years only gives `3×` principal; `4×` needs `3 × 8 = 24` years!).',
            'Mixing months with annual rate `R%` without dividing months by `12` (or days by `365`).',
          ],
          quickRevision: [
            'What annual SI rate triples a sum in `25` years? (`200 / 25 = 8%`.)',
            'Convert `9` months into years inside `SI = PRT/100` (`3/4` yr).',
            'Why is SI growth linear while CI growth is exponential?',
          ],
          completionTask:
            'Finish the 10-question Simple Interest bank and verify 9+/10 accuracy.',
          resources: [
            { type: 'aptitude', label: 'Practice Simple Interest', refId: 'Simple Interest' },
          ],
        },
        {
          id: 'lp-s06-d17',
          orderIndex: 1,
          dayNumber: 17,
          title: 'Compound Interest, Half-Yearly/Quarterly Compounding & Effective Rate',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Compute CI using ratio trees and fraction multipliers, adjust rate/time for semi-annual or quarterly compounding, and compute effective annual rates.',
          explanation:
            'Under **Compound Interest (CI)**, each period’s interest earns interest next period: `A = P × (1 + r/100)^n`. Whenever `r` is a nice fraction (like `10% = 1/10`, `20% = 1/5`, `12.5% = 1/8`), the **ratio method** beats decimal exponentiation every time—e.g., at `10%` for 3 years, `P : A = 10^3 : 11^3 = 1000 : 1331`, making `CI = 331` parts immediately! For **half-yearly** compounding, halve the rate and double periods (`R/2`, `2T`); for **quarterly**, divide rate by `4` and multiply periods by `4` (`R/4`, `4T`). Unlike SI, CI multiplies evenly: if money **doubles in `T` years**, it becomes `4×` in `2T`, `8×` in `3T`, and `2^m ×` in `mT` years! The effective annual rate for two half-yearly periods at `r%` each is simply `2r + r^2/100`.',
          keyConcepts: [
            'CI formula: `A = P(1 + R/(100k))^(kT)` where `k = 1` (annual), `2` (half-yearly), `4` (quarterly).',
            'Effective rate for 2 periods at `r%`: `r + r + r^2/100` (e.g., `10%` half-yearly = `5%` × 2 = `10.25%` eff.).',
            'Geometric doubling rule: if CI turns `P → 2P` in `T` yrs, then `P → 2^m · P` takes `m · T` yrs.',
            'Memorize cubes up to 12 (`11^3 = 1331`, `12^3 = 1728`, `21^2 = 441`).',
          ],
          examples: [
            {
              title: 'Ratio method + half-yearly effective rate',
              body: '(1) Find CI on `₹8,000` at `10%` p.a. compounded annually for `3` years. (2) Compare `10%` annual vs `10%` compounded half-yearly for 1 year on `₹10,000`.',
              code: `1) Ratio P : A = 10^3 : 11^3 = 1000 : 1331
   1000 parts = ₹8,000 -> 1 part = ₹8
   CI = 331 * 8 = ₹2,648!  (A = ₹10,648)

2) Half-yearly at 10% p.a. -> r = 5% for 2 periods:
   Effective rate = 5 + 5 + (5*5)/100 = 10.25%
   CI on ₹10,000 = ₹1,025 (vs ₹1,000 annual -> extra ₹25!)`,
              language: 'text',
              explanation:
                'Notice `₹25` is literally `5%` interest earned on the first half-year’s `₹500` interest!',
            },
          ],
          practiceTask:
            'Find CI on `₹16,000` at `12.5%` (`1/8`) for `2` years, and determine how many years money needs to become `27×` if it triples in `4` years under CI.',
          commonMistakes: [
            'Doubling `T` without halving `R` when compounding half-yearly.',
            'Using SI’s linear rule (`27 = 1 + 26`) on CI; under CI, `27 = 3^3` takes `3 × 4 = 12` years!',
          ],
          quickRevision: [
            'Give the ratio `P:A` for `10%` over 2 years (`100:121`) and 3 years (`1000:1331`).',
            'Effective annual rate of `8%` compounded half-yearly (`4 + 4 + 0.16 = 8.16%`).',
            'Verify practice: `16000 × (9/8)^2 = 16000 × 81/64 = 250 × 81 = ₹20,250 → CI = ₹4,250`.',
          ],
          completionTask:
            'Solve 10 questions inside Launchpad’s Simple and Compound Interest bank using fraction ratios.',
          resources: [
            { type: 'aptitude', label: 'Practice Simple and Compound Interest', refId: 'Simple and Compound Interest' },
          ],
        },
        {
          id: 'lp-s06-d18',
          orderIndex: 2,
          dayNumber: 18,
          title: 'CI–SI Difference Shortcuts & Mixed Practice',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective:
            'Apply exact 2-year and 3-year `CI − SI` formulas and Pascal-tree decomposition to solve difference and installment problems in seconds.',
          explanation:
            'For 1 year (annual compounding), `CI` and `SI` are identical. The gap opens in Year 2 strictly because Year 1’s interest (`PR/100`) earns interest at `R%`, yielding the universal **2-year difference formula**: **`CI − SI = P × (R / 100)^2`**. For **3 years**, extend one layer deeper with the `3–3–1` Pascal interest tree: **`CI − SI = P × (R / 100)^2 × (3 + R / 100)`**. Notice how `2-year CI − SI` also gives `R%` directly when you know `SI` for 2 years: `R = [2 × (CI − SI) / SI_2yr] × 100`, because `CI − SI` is simply interest for 1 year on `SI_1yr`!',
          keyConcepts: [
            '2-year gap: `CI − SI = P × (r)^2`, where `r = R / 100`.',
            '3-year gap: `CI − SI = P × r^2 × (3 + r)`.',
            'Shortcut rate from 2-yr SI and CI: `R = [(CI − SI) / (SI / 2)] × 100`.',
            'Pascal CI tree: 2 yrs = `2a + b`; 3 yrs = `3a + 3b + c` (`a = P·r`, `b = a·r`, `c = b·r`).',
          ],
          examples: [
            {
              title: 'Finding principal from 2-year & 3-year CI–SI difference',
              body: 'The difference between CI and SI at `10%` p.a. is `₹124` over `3` years. Find the principal `P`.',
              code: `r = 10 / 100 = 0.1
CI - SI (3 yrs) = P * r^2 * (3 + r)
124 = P * (0.01) * (3.1) = P * 0.031
P = 124 / 0.031 = ₹4,000!

Cross-check via 3-3-1 tree on P = 4,000 at 10%:
  a = 400, b = 40, c = 4
  SI = 3*400 = 1,200 | CI = 1,200 + 3(40) + 4 = 1,324
  Gap = 1,324 - 1,200 = ₹124 (exact!)`,
              language: 'text',
              explanation:
                'The `3–3–1` tree (`a=400, b=40, c=4`) visually proves why `CI − SI = 3b + c`!',
            },
          ],
          practiceTask:
            'Complete the remaining 10 questions in Launchpad’s Simple and Compound Interest bank under a 14-minute timer.',
          commonMistakes: [
            'Forgetting the extra `+ r` term in the 3-year formula (`3·P·r^2` misses the `P·r^3` interest-on-interest-on-interest!).',
            'Applying the 2-year formula to half-yearly compounding over 2 years (which is actually *4* periods!).',
          ],
          quickRevision: [
            'Find `P` if 2-year `CI − SI` at `5%` is `₹25` (`25 / 0.0025 = ₹10,000`).',
            'If 2-year `SI = ₹400` and `CI = ₹420`, find `R%` (`20 / 200 = 10%`).',
            'Write the Pascal weights for 2-year and 3-year CI trees (`2-1` and `3-3-1`).',
          ],
          completionTask:
            'Finish the Simple and Compound Interest bank drill and review every missed problem with the `3–3–1` tree.',
          resources: [
            { type: 'aptitude', label: 'Practice Simple and Compound Interest', refId: 'Simple and Compound Interest' },
            { type: 'aptitude', label: 'Review Simple Interest', refId: 'Simple Interest' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-work',
      orderIndex: 6,
      title: 'Time & Work',
      dayRange: 'Days 19–21',
      summary:
        'LCM efficiency method, combined rates, alternating-day schedules, wage distribution, and pipes & cisterns with negative leak rates.',
      estimatedMinutes: 145,
      assessmentNote:
        'Complete Day 21 Time & Work and Pipes & Cisterns drill inside Launchpad’s Time and Work bank.',
      lessons: [
        {
          id: 'lp-s06-d19',
          orderIndex: 0,
          dayNumber: 19,
          title: 'LCM Efficiency Method & Combined Work Rates',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Replace slow `1/A + 1/B` fractions with integer LCM total-work units and solve man–days–hours scaling problems (`MDH / W`).',
          explanation:
            'Writing `1/12 + 1/15` forces needless fraction common-denominator juggling on every line. The **LCM Efficiency Method** eliminates fractions completely: pretend Total Work equals **`LCM(all individual days)`** units! Divide Total Work by each person’s day count to get crisp integer **efficiencies (units/day)**. When people work together, simply *add* their efficiencies. For workforce scaling questions ("12 workers build 3 walls in 8 days working 6 hours/day"), apply the universal Chain Rule invariant: **`(M1 × D1 × H1) / W1 = (M2 × D2 × H2) / W2`**, remembering efficiency multiplies `M` whenever one worker is twice as fast as another.',
          keyConcepts: [
            'LCM trick: `Total_Work = LCM(days)`; `Efficiency = Total_Work / days`; `Combined_Time = Total_Work / sum(eff)`.',
            'Pair-sum trick: if `A+B`, `B+C`, `C+A` rates are summed, divide by `2` to get `A+B+C` efficiency!',
            'Chain Rule invariant: `(M1 · D1 · H1 · E1) / W1 = (M2 · D2 · H2 · E2) / W2`.',
            'Efficiency is inversely proportional to time taken (`Time_A : Time_B = Eff_B : Eff_A`).',
          ],
          examples: [
            {
              title: 'Combined work via LCM units (zero fractions!)',
              body: 'A finishes a job in `12` days and B in `15` days. How long do they take working together?',
              code: `Total Work = LCM(12, 15) = 60 units
  Eff(A) = 60 / 12 = 5 units/day
  Eff(B) = 60 / 15 = 4 units/day

Combined rate = 5 + 4 = 9 units/day
Time together = 60 / 9 = 20/3 = 6 2/3 days (6 days 16 hours)!`,
              language: 'text',
              explanation:
                'Cross-check sanity: combined time (`6.67` days) must always be strictly less than half the slower worker (`7.5`) and above half the faster worker (`6.0`).',
            },
          ],
          practiceTask:
            'Solve using LCM units: (1) A+B finish in 10 days, B+C in 12 days, C+A in 15 days—find A+B+C and A alone; (2) If 15 workers take 12 days at 8 h/day, how many days do 18 workers need at 10 h/day?',
          commonMistakes: [
            'Averaging `12` and `15` days (`13.5`) or forgetting to divide `(A+B)+(B+C)+(C+A)` by `2`.',
            'Putting `Work` in the *numerator* beside `M × D × H` instead of the *denominator*.',
          ],
          quickRevision: [
            'If A is twice as efficient as B and together they finish in `12` days, how long does A take alone? (`36 / 2 = 18` days.)',
            'Verify practice (1): LCM=60 → rates `6, 5, 4` → `2(A+B+C)=15 → A+B+C=7.5 → 8 days`; A = `7.5 − 5 = 2.5 → 24 days`.',
            'Verify practice (2): `(15×12×8) / (18×10) = 1440 / 180 = 8` days.',
          ],
          completionTask:
            'Solve 10 questions inside Launchpad’s Time and Work bank using LCM units exclusively.',
          resources: [
            { type: 'aptitude', label: 'Practice Time and Work', refId: 'Time and Work' },
          ],
        },
        {
          id: 'lp-s06-d20',
          orderIndex: 1,
          dayNumber: 20,
          title: 'Alternating Days, Leaving Mid-Way & Wages Distribution',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Track alternating-day work cycles without overshoot, handle "leaves `k` days before completion," and split wages strictly by actual work done.',
          explanation:
            'Two wording twists dominate placement Time & Work sets. First, in **alternating days**, group one full rotation (say Day 1 = A, Day 2 = B) into a single **cycle**, multiply up to the *largest whole number of cycles that does not exceed Total Work*, and simulate the final partial cycle one worker-day at a time (never divide Total Work blindly by average cycle rate!). Second, when a worker **leaves `k` days *before* completion**, do *not* subtract days backwards—pretend they stayed and **add `k × their_efficiency` onto Total Work**, then divide by everyone’s combined rate! For **wages**, pay is strictly proportional to *actual work units completed*—which equals efficiency ratio only when all workers work the exact same number of days.',
          keyConcepts: [
            'Alternating cycle rule: `full_cycles = floor(Total / Cycle_Work)`; trace leftover units day by day!',
            '"Leaves `k` days before end" trick: `New_Total = Total + k · Eff_leaver`, divide by combined efficiency.',
            '"Leaves after `k` days": subtract `k · Eff_combined`, divide remainder by remaining workers.',
            'Wage rule: split total money in proportion to `units_contributed_i = days_i × eff_i`.',
          ],
          examples: [
            {
              title: 'Alternating days without overshoot error',
              body: 'A (`12` days) and B (`15` days) work on alternate days starting with A on Day 1. Find exact total days.',
              code: `Total = LCM(12, 15) = 60 units | A = 5 u/d, B = 4 u/d
1 cycle (2 days: A then B) = 5 + 4 = 9 units

6 full cycles = 12 days -> 6 * 9 = 54 units done!
Remaining work = 60 - 54 = 6 units
  Day 13 (A's turn): A does 5 units -> 1 unit left!
  Day 14 (B's turn): B needs 1 / 4 = 0.25 day

Total time = 13 1/4 days (13.25 days)!`,
              language: 'text',
              explanation:
                'Notice dividing `60 / 9 = 6.67` cycles (`13.33` days) would have been WRONG because A works faster on Day 13 than B on Day 14!',
            },
          ],
          practiceTask:
            'A (`10` days), B (`12` days), C (`15` days) start together; A leaves `2` days after start and B leaves `3` days *before* completion. Find total days (hint: use `LCM = 60`).',
          commonMistakes: [
            'Multiplying fractional cycle counts by `2` days on alternating work questions.',
            'Splitting wages by `days_worked` ratio instead of `total_units_contributed` ratio when efficiencies differ.',
          ],
          quickRevision: [
            'If A takes `20` days and B takes `30` days and they share `₹500` after finishing together, how much does A get? (`3:2 → ₹300`.)',
            'Explain why "leaves `k` days before finish" adds `k × Eff` onto Total Work.',
            'Verify practice: LCM=60 (`A=6,B=5,C=4`); after 2 days (`2×15=30` done, `30` left); add B’s phantom 3 days (`3×5=15`) → `45 / (5+4) = 5` days → total `2 + 5 = 7` days!',
          ],
          completionTask:
            'Check the 7-day solution (`A:2×6=12, B:4×5=20, C:7×4=28 → 12+20+28=60` exact!) and solve 8 more items in Time and Work.',
          resources: [
            { type: 'aptitude', label: 'Practice Time and Work', refId: 'Time and Work' },
          ],
        },
        {
          id: 'lp-s06-d21',
          orderIndex: 2,
          dayNumber: 21,
          title: 'Pipes, Cisterns & Negative Work Rates',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 50,
          objective:
            'Model filling inlets as positive rates and draining leaks as negative rates, including the critical "last fill before empty" trap on alternating pipes.',
          explanation:
            'Pipes and Cisterns is simply Time & Work wearing plumbing clothes: let Tank Capacity = `LCM(all pipe times)`, assign **inlet pipes positive (`+`) efficiency** and **outlet/leak pipes negative (`−`) efficiency**, and sum! Watch out for one notorious exam trap in **alternating inlet–outlet** problems (like the monkey climbing a slippery pole!): once the inlet fills the tank to the brim on its turn, the task finishes immediately—it does **not** drain back afterward! Therefore always reserve **`Tank_Capacity − Inlet_Rate`** as your cycle ceiling first, run complete `+inlet/−outlet` cycles up to that threshold, and add the final `+1` inlet turn.',
          keyConcepts: [
            'Sign convention: filling pipe `+u/hr`, draining pipe/leak `−u/hr`.',
            'Leak-finding shortcut: if tank fills in `T1` normally and `T2` with a leak, leak drains full tank in `(T1 · T2) / (T2 − T1)`.',
            'Alternating fill–empty trap: reserve the last positive inlet stroke (`C − In`) before counting full cycles!',
            'Check net sign: if `sum(eff) <= 0` starting empty, the tank never fills.',
          ],
          examples: [
            {
              title: 'Two inlets + one outlet, and the alternating-turn trap',
              body: '(1) Pipes A (`12 h`) and B (`15 h`) fill a tank; outlet C empties it in `20 h`. All open together—when does it fill? (2) Suppose A fills `+5 u/h` and C drains `-3 u/h` on alternate hours into a `20 u` tank.',
              code: `1) Capacity = LCM(12, 15, 20) = 60 units
   Rates: A = +5, B = +4, C = -3  ->  Net = 5 + 4 - 3 = +6 u/h
   Time to fill = 60 / 6 = 10 hours!

2) Alternating A(+5) and C(-3) into 20-unit tank (starts empty):
   Target before last fill = 20 - 5 = 15 units
   1 cycle (2 h) = +5 - 3 = +2 u
   8 cycles (16 h) = +16 u (>= 15 u!)
   Hour 17 (A's turn): fills remaining 4 u in 4/5 h = 48 min -> 16 hr 48 min!`,
              language: 'text',
              explanation:
                'Checking `16 hr → 16 units` then Hour 17 (`+5` reaches `20` at `48` min) prevents the classic wrong answer `20 / 2 × 2 = 20 hr`!',
            },
          ],
          practiceTask:
            'Complete the remaining timed drill inside Launchpad’s Time and Work bank (target >=80% accuracy).',
          commonMistakes: [
            'Dividing full capacity by net cycle gain in alternating fill–empty or monkey-climbing problems instead of subtracting the final upward jump first.',
            'Forgetting to convert minutes and hours consistently (`4/5 hr = 48 min`, NOT `80 min`!).',
          ],
          quickRevision: [
            'A pipe fills a tank in `8 h`, and with a leak in `10 h`. How fast does the leak empty a full tank? (`8×10 / (10−8) = 40 h`.)',
            'When do you subtract the final inlet turn before dividing by cycle rate?',
            'Verify why `4/5 hr = 48 min` (multiply fraction by `60`).',
          ],
          completionTask:
            'Finish the Time and Work bank drill and log your accuracy on leak and alternate-hour problems.',
          resources: [
            { type: 'aptitude', label: 'Practice Time and Work', refId: 'Time and Work' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-tsd',
      orderIndex: 7,
      title: 'Time, Speed & Distance',
      dayRange: 'Days 22–25',
      summary:
        'Unit conversions, harmonic average speed, relative speed, trains/platforms, boats & streams, circular tracks, and race head starts.',
      estimatedMinutes: 195,
      assessmentNote:
        'Complete Day 25 TSD Timed Assessment inside Launchpad’s Time and Distance bank.',
      lessons: [
        {
          id: 'lp-s06-d22',
          orderIndex: 0,
          dayNumber: 22,
          title: 'Core Formula, Unit Conversion & Average Speed Traps',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Convert `km/h ↔ m/s` effortlessly, apply inverse speed–time proportionality, and avoid the arithmetic-mean average-speed trap.',
          explanation:
            'Everything in TSD flows from `Distance = Speed × Time` and one indispensable unit switch: multiply `km/h` by **`5/18`** to get `m/s`, and multiply `m/s` by **`18/5`** to get `km/h` (`54 km/h = 15 m/s`, `72 km/h = 20 m/s`, `90 km/h = 25 m/s`). Remember **average speed is ALWAYS `Total Distance / Total Time`**, *never* `(v1 + v2) / 2` unless the traveler spends equal *time* at both speeds! When **two equal distances** are covered at `v1` and `v2`, average speed simplifies to the **harmonic mean**: **`2·v1·v2 / (v1 + v2)`**—which is always strictly less than the arithmetic mean. When distance is fixed, speed and time are inversely proportional (`v1:v2 = t2:t1`), crushing "late by 10 min / early by 5 min" problems instantly.',
          keyConcepts: [
            'Unit conversion: `km/h × 5/18 = m/s`; `m/s × 18/5 = km/h`.',
            'Average speed = `Total_Distance / Total_Time`. Equal distances ⇒ `2xy / (x + y)` (harmonic mean).',
            'Fixed distance ⇒ `S1 : S2 = T2 : T1` (e.g., walking at `3/4` normal speed takes `4/3` normal time → `+1/3` extra delay!).',
            'Stoppage formula: `Stop_time_per_hour = (S_without_stops − S_with_stops) / S_without_stops × 60 min`.',
          ],
          examples: [
            {
              title: 'Harmonic average speed + late/early ratio shortcut',
              body: '(1) Drive out at `60 km/h` and return along the same road at `40 km/h`. Find average speed. (2) Walking at `3/4` of usual speed makes a student `15` min late; find usual time.',
              code: `1) Equal distance -> harmonic mean:
   Avg = 2 * 60 * 40 / (60 + 40) = 4,800 / 100 = 48 km/h!  (NOT 50!)
   Check with D = 120 km each way: T = 2 + 3 = 5 h -> 240 / 5 = 48 km/h!

2) Speed = 3/4 normal  =>  Time = 4/3 normal
   Extra time = 4/3 - 1 = 1/3 of usual time = 15 min
   => Usual time = 15 * 3 = 45 minutes!`,
              language: 'text',
              explanation:
                'Notice the slow return leg takes *longer* (`3 h` vs `2 h`), pulling the true average down below `50 km/h`.',
            },
          ],
          practiceTask:
            'Convert `36, 45, 72, 108 km/h` to `m/s` mentally; then compute usual travel time if increasing speed from `40` to `50 km/h` saves `12` minutes.',
          commonMistakes: [
            'Averaging `60` and `40` to get `50 km/h` on round-trip distance problems.',
            'Multiplying `km/h` by `18/5` instead of `5/18` (`m/s` is always the *smaller* number!).',
          ],
          quickRevision: [
            'Quick check: is `72 km/h` equal to `20 m/s` or `259.2 m/s`? (`20 m/s`—`m/s` is smaller!)',
            'A bus averages `60 km/h` excluding stops and `45 km/h` including stops. Stop min/hr? (`15/60 × 60 = 15 min/hr`.)',
            'Verify practice: `S = 4:5 → T = 5:4`, diff `1` part = `12 min` → at `40 km/h` takes `60 min` (`40 km` distance).',
          ],
          completionTask:
            'Solve 8 items in Launchpad’s Time and Distance bank using `5/18` and ratio inversions.',
          resources: [
            { type: 'aptitude', label: 'Practice Time and Distance', refId: 'Time and Distance' },
          ],
        },
        {
          id: 'lp-s06-d23',
          orderIndex: 1,
          dayNumber: 23,
          title: 'Relative Speed, Trains & Platform/Bridge Crossing',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Apply opposite vs same-direction relative speeds and compute exact total crossing distances for trains passing poles, platforms, and moving trains.',
          explanation:
            'When two objects move simultaneously, freeze one in your mind by switching to **relative speed**: objects moving in **opposite directions** (approaching head-on) close distance at **`v1 + v2`**, whereas objects moving in the **same direction** (chasing) close gap at **`|v1 − v2|`**. For **train problems**, track the *front bumper to back bumper* distance: crossing a point object (pole, standing person) covers **`L_train`**, crossing a stationary bridge/platform/tunnel covers **`L_train + L_platform`**, and two trains crossing each other completely cover **`L1 + L2`** regardless of direction! Always watch the sneaky exception: *"how long does a *passenger seated inside Train B* observe Train A pass?"*—then Train B’s length is ignored and distance is just `L_A`!',
          keyConcepts: [
            'Relative speed: Opposite direction → `v1 + v2`; Same direction → `|v1 − v2|`.',
            'Crossing distance: pole/person = `L_train`; bridge/platform = `L_train + L_plat`; two trains = `L1 + L2`.',
            'Seated passenger watching opposite train = `L_other / (v1 + v2)` (ignore observer’s train length!).',
            'Meeting-after-crossing theorem: if two trains take `t1, t2` to reach destinations *after* meeting, `v1 / v2 = √(t2 / t1)`.',
          ],
          examples: [
            {
              title: 'Platform crossing & opposite-direction two-train crossing',
              body: '(1) A `150 m` train at `72 km/h` crosses a `250 m` platform. (2) Train A (`120 m`, `54 km/h`) and Train B (`180 m`, `36 km/h`) run in opposite directions.',
              code: `1) v = 72 * (5/18) = 20 m/s
   D = 150 + 250 = 400 m  ->  Time = 400 / 20 = 20 seconds!

2) vA = 54 * (5/18) = 15 m/s,  vB = 36 * (5/18) = 10 m/s
   Relative speed (opposite) = 15 + 10 = 25 m/s
   Total length = 120 + 180 = 300 m
   Time to cross = 300 / 25 = 12 seconds!`,
              language: 'text',
              explanation:
                'Converting `km/h → m/s` first ensures meters and seconds match cleanly before dividing.',
            },
          ],
          practiceTask:
            'Two trains start simultaneously from cities `300 km` apart toward each other at `40` and `60 km/h`. Find when they meet—and how far from the first city.',
          commonMistakes: [
            'Forgetting to add the train’s own length when crossing a tunnel or platform.',
            'Subtracting train lengths (`L1 − L2`) for same-direction overtaking; lengths *always* add (`L1 + L2`)!',
          ],
          quickRevision: [
            'Do two trains overtaking in the same direction cover `L1 + L2` or `|L1 − L2|`?',
            'If a police car starts 1 hour after a thief leaving at `60 km/h` and chases at `80 km/h`, when does it catch up? (`60 / 20 = 3 hrs` after police leave.)',
            'Verify practice: meet in `300 / 100 = 3 h`, `120 km` from first city.',
          ],
          completionTask:
            'Solve 8 train & relative-speed items in Launchpad’s Time and Distance bank.',
          resources: [
            { type: 'aptitude', label: 'Practice Time and Distance', refId: 'Time and Distance' },
          ],
        },
        {
          id: 'lp-s06-d24',
          orderIndex: 2,
          dayNumber: 24,
          title: 'Boats, Streams & Circular Track Meetings',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Recover still-water boat speed and current speed instantly from upstream/downstream rates and solve circular-track first and starting-point meetings.',
          explanation:
            'Rivers act like moving airport walkways: let `b` = boat speed in still water and `s` = stream speed (`b > s`). Moving **downstream** (with current) yields `D = b + s`; moving **upstream** (against current) yields `U = b − s`. Adding and subtracting gives two effortless inverse formulas: **`b = (D + U) / 2`** and **`s = (D − U) / 2`**! Remember round-trip average speed in a river is *NOT* `b`—since `D = b+s` and `U = b−s` over equal distance, it equals `(b^2 − s^2) / b`, which is strictly *slower* than still water! On **circular tracks** of circumference `L`, two runners first meet *anywhere* in `L / (v1 ± v2)`, and first meet *back at the starting point* at **`LCM(L/v1, L/v2)`**.',
          keyConcepts: [
            'Boat & Stream inverses: `D = b + s`, `U = b − s` ⇒ `b = (D + U)/2`, `s = (D − U)/2`.',
            'Round-trip river time over distance `d`: `d/(b+s) + d/(b−s) = 2bd / (b^2 − s^2)`.',
            'Circular track (first meet anywhere): `L / (v1 + v2)` opposite; `L / |v1 − v2|` same direction.',
            'Circular track (first meet at start): `LCM(T1, T2, ...)` where `T_i = L / v_i`.',
          ],
          examples: [
            {
              title: 'River speed recovery + circular track meeting times',
              body: '(1) A boat rows `36 km` downstream in `2 h` and `20 km` upstream in `2 h`. Find `b` and `s`. (2) On a `1,200 m` circular track, A runs `6 m/s` and B runs `4 m/s`.',
              code: `1) D = 36/2 = 18 km/h | U = 20/2 = 10 km/h
   Still water b = (18 + 10) / 2 = 14 km/h
   Stream speed s = (18 - 10) / 2 = 4 km/h

2) Circular track (1,200 m):
   First meet (same dir):     1200 / (6 - 4) = 1200 / 2  = 600 s (10 min)
   First meet (opposite dir): 1200 / (6 + 4) = 1200 / 10 = 120 s (2 min)
   First meet at START point: LCM(1200/6, 1200/4) = LCM(200, 300) = 600 s`,
              language: 'text',
              explanation:
                'Distinct meeting points on a track equal `|a − b|` (same dir) or `a + b` (opposite dir) after reducing `v1:v2 = a:b` to lowest terms!',
            },
          ],
          practiceTask:
            'A man rows `12 km/h` in still water; the river flows at `3 km/h`. If a round trip takes `4 hours`, find the one-way distance `d`.',
          commonMistakes: [
            'Claiming round-trip river time cancels out the current (`D` and `U` balance to `b`); the upstream leg lasts much longer, so current always slows round trips!',
            'Confusing "first meet anywhere on track" with "first meet at the starting line."',
          ],
          quickRevision: [
            'Given `D = 22` and `U = 14`, find `b` (`18`) and `s` (`4`).',
            'On a circular track, A and B run opposite at ratio `3:2`. At how many distinct points do they meet? (`3 + 2 = 5`.)',
            'Verify practice: `d/15 + d/9 = 4 → (3d + 5d)/45 = 4 → 8d = 180 → d = 22.5 km`.',
          ],
          completionTask:
            'Solve 6 boat/stream and circular-track items in Launchpad’s Time and Distance bank.',
          resources: [
            { type: 'aptitude', label: 'Practice Time and Distance', refId: 'Time and Distance' },
          ],
        },
        {
          id: 'lp-s06-d25',
          orderIndex: 3,
          dayNumber: 25,
          title: 'Races, Head Starts & TSD Timed Assessment',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 50,
          objective:
            'Translate "beats by `x` meters or `t` seconds" race statements into speed ratios and pass the TSD timed assessment.',
          explanation:
            'Linear race phrasing sounds confusing until you turn every sentence into a snapshot when the winner crosses the finish line `L`: **"`A` beats `B` by `x` meters"** means in the same time `A` covers `L`, `B` covers **`L − x`**—so **`vA : vB = L : (L − x)`**! **"`A` beats `B` by `t` seconds"** means `B` takes `t` extra seconds to cover those remaining `x` meters (if combined with meters, `B`’s speed is immediately **`x / t`**, a classic placement shortcut!). **"`A` gives `B` a head start of `h` meters"** places `B` at `h` at `t = 0`, so `B` only runs `L − h`. Chaining three runners (`A:B` and `B:C`) uses our Day 8 ratio bridge to compute `"A beats C by..."` in seconds.',
          keyConcepts: [
            '"A beats B by `x` m in `L`-m race" ⇒ `vA / vB = L / (L − x)`.',
            '"A beats B by `x` m or `t` sec" ⇒ `vB = x / t` immediately; `T_B = L / vB`; `T_A = T_B − t`.',
            'Dead heat = both cross finish line simultaneously (`T_A = T_B`).',
            'Module 8 review: `5/18`, harmonic mean, relative speed, trains, boats, circular LCM, races.',
          ],
          examples: [
            {
              title: 'Chaining three runners in a 1,000 m race',
              body: 'In a `1,000 m` race, A beats B by `100 m`, and B beats C by `100 m`. By how many meters does A beat C in a `1,000 m` race?',
              code: `A : B = 1000 : 900 = 10 : 9
B : C = 1000 : 900 = 10 : 9

Bridge B (LCM = 90):
  A : B : C = 100 : 90 : 81

Scale A to 1,000 m (multiply by 10):
  A = 1,000 m,  B = 900 m,  C = 810 m
=> A beats C by 1000 - 810 = 190 meters!  (NOT 200 m!)`,
              language: 'text',
              explanation:
                'When B finishes the remaining `100 m`, C only covers `90 m`, so A beats C by `190 m`—identical to successive `-10%, -10%`!',
            },
          ],
          practiceTask:
            'Run a 15-minute timed assessment on the remaining questions in Launchpad’s Time and Distance bank (target >=80% accuracy).',
          commonMistakes: [
            'Adding `100 m + 100 m = 200 m` in chained race comparisons instead of multiplying ratios (`0.9 × 0.9 = 0.81 → 190 m`).',
            'Dividing `x` by `t` to get the *winner’s* speed `vA` instead of the *loser’s* speed `vB`!',
          ],
          quickRevision: [
            'In a `500 m` race, A beats B by `50 m` or `10 s`. Find B’s speed (`5 m/s`) and A’s finish time (`90 s`).',
            'Recall: when A gives B a `20 m` head start in `100 m` and ends in a dead heat, `vA:vB = 100:80 = 5:4`.',
            'Check your Day 22–25 stopwatch pace and log weak TSD sub-types.',
          ],
          completionTask:
            'Complete the Time and Distance bank drill and record accuracy + average time per question.',
          resources: [
            { type: 'aptitude', label: 'Practice Time and Distance', refId: 'Time and Distance' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-prob',
      orderIndex: 8,
      title: 'Probability',
      dayRange: 'Days 26–28',
      summary:
        'Sample spaces, complement rule, independent & mutually exclusive events, conditional probability, Bayes intuition, and dice/card drills.',
      estimatedMinutes: 145,
      assessmentNote:
        'Complete Day 28 Probability assessment inside Launchpad’s Probability bank (20 items).',
      lessons: [
        {
          id: 'lp-s06-d26',
          orderIndex: 0,
          dayNumber: 26,
          title: 'Sample Spaces, Complement Rule & Basic Events',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Enumerate equally likely sample spaces cleanly across coins, dice, and 52-card decks, and exploit `P(at least one) = 1 − P(none)`.',
          explanation:
            'Probability measures certainty on `[0, 1]`: for equally likely outcomes, `P(E) = favorable / total`. Fluency with three standard sample spaces saves precious exam seconds: `n` coin flips yield **`2^n`** outcomes; `2` dice yield **`36`** outcomes (where sum frequencies form a neat symmetric triangle peaking at sum `7` with `6` ways!); and a standard deck holds **`52` cards** (`4` suits of `13`: Hearts/Diamonds red, Spades/Clubs black; `12` face cards = J/Q/K × 4; `4` Aces). Whenever a prompt says **"at least one"**, flip immediately to the **complement rule**: **`P(at least one) = 1 − P(none)`**—turning 7 messy cases into 1 tiny fraction!',
          keyConcepts: [
            'Bounds: `0 <= P(E) <= 1`, `P(E) + P(E\') = 1`.',
            'Two-dice sum triangle: `2→1, 3→2, 4→3, 5→4, 6→5, 7→6, 8→5, 9→4, 10→3, 11→2, 12→1` (total = `36`).',
            '52-card anatomy: 26 Red / 26 Black; 13 per suit; 4 Aces; 12 Face cards (4 J, 4 Q, 4 K).',
            'Complement trigger phrase: "at least one" ⇒ compute `1 − P(zero)`.',
          ],
          examples: [
            {
              title: 'Two-dice sum triangle + 3-coin complement check',
              body: '(1) Probability of rolling sum `7` or `11` on two fair dice. (2) Probability of at least one Head in `3` fair coin tosses.',
              code: `1) Sum = 7: {(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)} -> 6 ways
   Sum = 11: {(5,6),(6,5)}                          -> 2 ways
   Disjoint -> P(7 or 11) = (6 + 2) / 36 = 8/36 = 2/9!

2) At least one Head in 3 tosses:
   P(no Heads = TTT) = (1/2)^3 = 1/8
   P(at least one H) = 1 - 1/8 = 7/8!`,
              language: 'text',
              explanation:
                'Count `(2,5)` and `(5,2)` as *distinct* ordered outcomes on two dice—one die is first, the other second.',
            },
          ],
          practiceTask:
            'Compute: (a) probability of drawing a red face card from a 52-card deck, (b) probability of rolling a sum >= `10` on two dice, (c) probability of at least one `6` in `2` dice rolls.',
          commonMistakes: [
            'Counting Aces as face cards (only Jack, Queen, and King—`12` cards total—are face cards!).',
            'Treating dice pairs `(3, 5)` and `(5, 3)` as the same single outcome when dividing by `36`.',
          ],
          quickRevision: [
            'How many cards in a deck are "black Kings"? (`2` → `1/26`.)',
            'Verify practice: red face cards = `6/52 = 3/26`; sum >= 10 = `(3+2+1)/36 = 6/36 = 1/6`; at least one `6` = `1 − 25/36 = 11/36`.',
            'What sum has the highest probability on two fair dice?',
          ],
          completionTask:
            'Solve 7 basic probability questions inside Launchpad’s Probability bank.',
          resources: [
            { type: 'aptitude', label: 'Practice Probability', refId: 'Probability' },
          ],
        },
        {
          id: 'lp-s06-d27',
          orderIndex: 1,
          dayNumber: 27,
          title: 'Independent, Mutually Exclusive & Addition/Multiplication Rules',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Distinguish mutually exclusive from independent events and apply `OR` (addition) and `AND` (multiplication) probability rules accurately.',
          explanation:
            'Two words govern every compound event: **"OR"** signals addition (`P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`), and **"AND"** signals multiplication (`P(A ∩ B) = P(A) × P(B | A)`). Never confuse **mutually exclusive** (disjoint: `A` and `B` cannot happen together, so `P(A ∩ B) = 0`) with **independent** (knowing `A` happened leaves `P(B)` unchanged, so `P(A ∩ B) = P(A)·P(B)`). In fact, for two events with positive probabilities, they **cannot** be both! Classic problem-solving questions ("A, B, C independently try a puzzle with probabilities `1/2, 1/3, 1/4`") almost always mean: *what is the probability the problem gets solved?*—apply complement **`1 − P(none solve)`**!',
          keyConcepts: [
            'Addition (OR): `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)` (subtract overlap unless mutually exclusive!).',
            'Independent (AND): `P(A ∩ B) = P(A) × P(B)`.',
            'Mutually exclusive vs Independent: disjoint events with `P > 0` are strongly *dependent* (one rules out the other!).',
            '"Solved by at least one" = `1 − (1 − p1)(1 − p2)(1 − p3)`.',
          ],
          examples: [
            {
              title: 'OR overlap rule + independent problem-solving trio',
              body: '(1) Draw 1 card: probability it is a **Spade OR a King**. (2) A, B, C solve a bug with probs `1/2, 1/3, 1/4`; find probability the bug gets solved.',
              code: `1) P(Spade) = 13/52,  P(King) = 4/52,  P(King of Spades) = 1/52
   P(Spade OR King) = 13/52 + 4/52 - 1/52 = 16/52 = 4/13!

2) Independent failures:
   P(none solve) = (1 - 1/2) * (1 - 1/3) * (1 - 1/4)
                 = (1/2) * (2/3) * (3/4) = 1/4
   P(solved)     = 1 - 1/4 = 3/4 (75%)!`,
              language: 'text',
              explanation:
                'Watch the telescoping cancellation `(1/2)(2/3)(3/4) = 1/4`—never add `1/2 + 1/3 + 1/4 = 13/12 > 1`!',
            },
          ],
          practiceTask:
            'From the same trio (`1/2, 1/3, 1/4`), compute the probability that *exactly one* of them solves the problem.',
          commonMistakes: [
            'Adding probabilities for independent "at least one" events (`1/2 + 1/3 + 1/4 > 1`, impossible!).',
            'Forgetting to subtract `P(King of Spades)` when computing `P(Spade OR King)`.',
          ],
          quickRevision: [
            'Can two events with `P(A)=0.4, P(B)=0.5` be both mutually exclusive and independent? (No: `0 != 0.2`.)',
            'What keyword signals `P(A) + P(B) − P(A ∩ B)` vs `P(A) × P(B)`?',
            'Verify practice (`exactly 1`): `(1/2)(2/3)(3/4) + (1/2)(1/3)(3/4) + (1/2)(2/3)(1/4) = 6/24 + 3/24 + 2/24 = 11/24`.',
          ],
          completionTask:
            'Solve 7 more questions inside Launchpad’s Probability bank covering OR-overlap and independent trials.',
          resources: [
            { type: 'aptitude', label: 'Practice Probability', refId: 'Probability' },
          ],
        },
        {
          id: 'lp-s06-d28',
          orderIndex: 2,
          dayNumber: 28,
          title: 'Conditional Probability, Bayes Intuition & Dice/Card Drills',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 50,
          objective:
            'Track without-replacement shrinking denominators, apply conditional probability `P(A | B)`, and solve two-bag Bayes questions using tree ratios.',
          explanation:
            'Once information arrives—*"given the drawn card is red..."* or *"drawing **without replacement**"*—the sample space shrinks! **Conditional probability** quantifies this update: `P(A | B) = P(A ∩ B) / P(B)`. For **Bayes’ Theorem** in aptitude tests (e.g., picking one of two bags at random and drawing a red ball; what is the chance it came from Bag 2?), skip memorizing frightening symbol walls and draw a **2-branch probability tree**: compute the weighted probability of Red along *each* branch, and divide **`Bag-2-Red branch / Sum of all Red branches`**. That tree turns every Bayes problem into simple 3rd-grade fractions!',
          keyConcepts: [
            'Without replacement shrinks both numerator and denominator on the 2nd draw (`(4/10) × (3/9)`).',
            'Conditional rule: `P(A | B) = P(A ∩ B) / P(B)` (shrink universe to `B`!).',
            'Tree Bayes rule: `P(Cause_i | Evidence) = Branch_i / sum(all Branches matching Evidence)`.',
            'Module 9 check: sample space, complement, `OR` overlap, independence, conditional, Bayes tree.',
          ],
          examples: [
            {
              title: 'Without-replacement draw + 2-bag Bayes probability tree',
              body: '(1) Draw 2 balls without replacement from `4` Red, `6` Blue: `P(both Red)`. (2) Bag 1 has `2R, 3B`; Bag 2 has `4R, 1B`. Pick a bag fairly (`1/2` each) and draw a Red ball. Find `P(Bag 2 | Red)`.',
              code: `1) P(both Red) = (4/10) * (3/9) = 12/90 = 2/15!
   (Check via combinations: C(4,2) / C(10,2) = 6 / 45 = 2/15!)

2) Tree branches ending in Red:
   Bag 1 -> Red: (1/2) * (2/5) = 2/10
   Bag 2 -> Red: (1/2) * (4/5) = 4/10
   Total P(Red) = 6/10
   P(Bag 2 | Red) = (4/10) / (6/10) = 4/6 = 2/3!`,
              language: 'text',
              explanation:
                'Notice drawing a Red ball shifts belief from `1/2` (50%) up to `2/3` (66.7%) toward Bag 2 because Bag 2 holds twice as many Red balls!',
            },
          ],
          practiceTask:
            'Complete the remaining timed questions in Launchpad’s Probability bank (target >=80% accuracy).',
          commonMistakes: [
            'Keeping the denominator at `10` on the second draw when sampling *without* replacement.',
            'Computing `P(Red | Bag 2)` (`4/5`) when the question actually asks the reverse: `P(Bag 2 | Red)` (`2/3`).',
          ],
          quickRevision: [
            'Why do `(4/10) × (3/9)` and `C(4,2) / C(10,2)` give identical results?',
            'If a card is known to be a *face card*, what is `P(Queen | face card)`? (`4/12 = 1/3`.)',
            'Review which probability branch goes in the numerator vs denominator of Bayes.',
          ],
          completionTask:
            'Finish the 20-question Probability bank and cross-check every without-replacement answer using `nCr`.',
          resources: [
            { type: 'aptitude', label: 'Practice Probability', refId: 'Probability' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-pnc',
      orderIndex: 9,
      title: 'Permutations & Combinations',
      dayRange: 'Days 29–31',
      summary:
        'Fundamental counting principle, factorials & nPr arrangements, nCr selections with restrictions, circular tables, identical objects, and stars & bars.',
      estimatedMinutes: 145,
      assessmentNote:
        'Complete Day 31 P&C drill inside Launchpad’s Permutations and Combinations bank (20 items).',
      lessons: [
        {
          id: 'lp-s06-d29',
          orderIndex: 0,
          dayNumber: 29,
          title: 'Fundamental Counting Principle, nPr & Factorial Shortcuts',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective:
            'Decide multiply (AND) vs add (OR), evaluate `nPr` arrangements, and apply the tie-together block method and gap method for adjacency constraints.',
          explanation:
            'Counting begins with two instincts: independent sequential choices **multiply** (AND: `3` shirts × `4` pants = `12` outfits), while mutually exclusive cases **add** (OR). **Permutations (`nPr = n! / (n − r)!`)** count *ordered* arrangements where `"AB"` and `"BA"` are *distinct* (passwords, podium ranks, word anagrams). Two classic constraint tricks unlock 80% of arrangement problems: **"MUST stay together"** → tie the group into `1` super-block, arrange all blocks, then multiply by internal permutations of the block! **"NEVER adjacent"** → place the unrestricted items first, then slot the restricted items into the `(m + 1)` gaps between and around them!',
          keyConcepts: [
            'Memorize factorials: `0! = 1`, `4! = 24`, `5! = 120`, `6! = 720`, `7! = 5,040`, `8! = 40,320`.',
            '`nPr = n! / (n − r)!` = multiplying `r` descending factors starting at `n`.',
            'Together rule (tie as 1 unit): `(blocks)! × (inside_block)!`.',
            'Never-together rule (gap method): place `m` others first (`m!`), pick `k` of `(m + 1)` gaps (`P(m+1, k)`).',
          ],
          examples: [
            {
              title: 'Arranging "LAUNCH" with vowels together vs separated',
              body: '`"LAUNCH"` has `6` distinct letters: `4` consonants `{L, N, C, H}` and `2` vowels `{A, U}`.',
              code: `Total unrestricted arrangements = 6! = 720

Vowels TOGETHER: treat (AU) as 1 super-block + 4 consonants = 5 items
  Arrange 5 items: 5! = 120
  Internal order of (A, U): 2! = 2
  Total = 120 * 2 = 240 ways!

Vowels NEVER together:
  Total - Together = 720 - 240 = 480 ways!
  (Gap check: place 4 consonants = 4! = 24; pick 2 of 5 gaps = 5*4 = 20 -> 24*20 = 480!)`,
              language: 'text',
              explanation:
                'Cross-checking `Total − Together` against the Gap Method works for 2 items; for 3+ restricted items saying "no two adjacent," ONLY the Gap Method works!',
            },
          ],
          practiceTask:
            'How many 4-digit numbers (no repetition) can be formed from digits `{0, 1, 2, 3, 4, 5}`? How many are *even*?',
          commonMistakes: [
            'Placing `0` in the thousands digit of a 4-digit number (leading `0` collapses it into a 3-digit number!).',
            'Forgetting to multiply by the internal permutations (`2!` or `3!`) of the tied super-block.',
          ],
          quickRevision: [
            'For 3 vowels "no two adjacent," why does `Total − All_3_Together` give the WRONG answer?',
            'Evaluate `0!` and `P(7, 2)` (`7 × 6 = 42`).',
            'Verify practice: total 4-digit = `5 × 5 × 4 × 3 = 300`; even = end in `0` (`5×4×3 = 60`) + end in `2/4` (`2×4×4×3 = 96`) = `156`!',
          ],
          completionTask:
            'Solve 7 arrangement questions inside Launchpad’s Permutations and Combinations bank.',
          resources: [
            { type: 'aptitude', label: 'Practice Permutations and Combinations', refId: 'Permutations and Combinations' },
          ],
        },
        {
          id: 'lp-s06-d30',
          orderIndex: 1,
          dayNumber: 30,
          title: 'Combinations (nCr), Committee Selections & Restrictions',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Select unordered subsets with `nCr`, exploit symmetry (`nCr = nC(n−r)`), and solve "at least / at most" committee questions cleanly.',
          explanation:
            '**Combinations (`nCr = n! / [r!(n − r)!]`)** count *unordered* selections (committees, teams, handshakes, diagonals) where `{Alice, Bob}` equals `{Bob, Alice}`—we simply divide `nPr` by the `r!` internal orders! Symmetry saves huge time: **`C(10, 8) = C(10, 2) = 45`**. Two geometry formulas appear constantly: `n` points (no 3 collinear) form **`C(n, 2)`** lines/handshakes and **`C(n, 3)`** triangles, while an `n`-sided polygon has **`C(n, 2) − n = n(n − 3)/2`** diagonals. For "at least 1" committees, always test whether `Total − Forbidden` is shorter than summing 4 separate cases!',
          keyConcepts: [
            'Order matters (`nPr`: arrange, rank, password) vs Order ignored (`nCr`: pick, select, team, handshake).',
            'Symmetry shortcut: `C(n, r) = C(n, n − r)`; sum row: `sum C(n, r) = 2^n`.',
            'Geometry: handshakes / lines = `n(n − 1)/2`; polygon diagonals = `n(n − 3)/2`.',
            '"At least 1 woman" = `Total − (all men)` (instant 1-step complement!).',
          ],
          examples: [
            {
              title: 'Committee selection: complement vs case-by-case check',
              body: 'Choose a committee of `4` from `6` Men and `4` Women with **at least 1 woman**.',
              code: `Fast Complement Method:
  Total ways (any 4 of 10): C(10, 4) = (10*9*8*7) / (4*3*2*1) = 210
  Forbidden (all 4 men):    C(6, 4)  = C(6, 2) = 15
  Valid committees = 210 - 15 = 195!

Case-by-case cross-check:
  1W 3M: C(4,1)*C(6,3) = 4*20 = 80
  2W 2M: C(4,2)*C(6,2) = 6*15 = 90
  3W 1M: C(4,3)*C(6,1) = 4*6  = 24
  4W 0M: C(4,4)        = 1
  Sum = 80 + 90 + 24 + 1 = 195 (exact match!)`,
              language: 'text',
              explanation:
                'Complement slashes four combinations down to two—saving ~40 seconds and eliminating arithmetic slips.',
            },
          ],
          practiceTask:
            'Find (a) total handshakes among `12` engineers, (b) diagonals in an octagon (`n = 8`), and (c) number of ways to pick `5` cards containing exactly `2` Aces from a 52-card deck.',
          commonMistakes: [
            'Double-counting by writing `C(4, 1) × C(9, 3)` for "at least 1 woman"—that counts committee `{W1, W2, M1, M2}` TWICE (once picking `W1` first, once `W2` first)!',
            'Using `nPr` for committee selections or handshakes.',
          ],
          quickRevision: [
            'Why does `C(4, 1) × C(9, 3)` dramatically overcount "at least 1 woman"?',
            'Compute `C(15, 13)` mentally (`15 × 14 / 2 = 105`).',
            'Verify practice: handshakes = `66`; octagon diagonals = `20`; 2 Aces + 3 non-Aces = `C(4,2) × C(48,3) = 6 × 17,296 = 103,776`.',
          ],
          completionTask:
            'Solve 7 combination questions inside Launchpad’s Permutations and Combinations bank.',
          resources: [
            { type: 'aptitude', label: 'Practice Permutations and Combinations', refId: 'Permutations and Combinations' },
          ],
        },
        {
          id: 'lp-s06-d31',
          orderIndex: 2,
          dayNumber: 31,
          title: 'Circular Arrangements, Identical Objects & Distribution Basics',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 50,
          objective:
            'Handle repeated-letter anagrams, round-table vs necklace circular arrangements, and Stars-and-Bars identical distribution problems.',
          explanation:
            'Three finishing tools round out P&C completely. First, **repeated objects**: arranging `n` letters with repeats `p!, q!, ...` divides out indistinguishable swaps → **`n! / (p!·q!...)`** (e.g., `"APPLE"` = `5!/2! = 60`). Second, **circular permutations**: around a round table, rotating everyone keeps relative neighbors identical, fixing 1 seat as anchor → **`(n − 1)!`**; on a **necklace or garland** that can also be flipped upside down, clockwise equals anticlockwise → **`(n − 1)! / 2`**! Third, **Stars and Bars** distributes `n` *identical* candies among `k` *distinct* kids: **`C(n + k − 1, k − 1)`** if kids may get `0`, or **`C(n − 1, k − 1)`** if every kid must get at least `1` (give each kid 1 first!).',
          keyConcepts: [
            'Multiset permutations: `n! / (p! · q! · ...)`.',
            'Circular table (distinct people): `(n − 1)!`. Flippable necklace/garland (`n >= 3`): `(n − 1)! / 2`.',
            'Stars & Bars (`n` identical → `k` distinct, >= 0 each): `C(n + k − 1, k − 1)`.',
            'Positive Stars & Bars (>= 1 each): `C(n − 1, k − 1)`.',
          ],
          examples: [
            {
              title: 'Repeated letters, round table/necklace & Stars-and-Bars',
              body: 'Check all three canonical formulas side-by-side.',
              code: `1) Anagrams of "APPLE" (two P's):
   5! / 2! = 120 / 2 = 60 distinct words

2) 6 people around a round table:  (6 - 1)! = 5! = 120
   6 distinct beads on a necklace: (6 - 1)! / 2 = 60

3) 10 identical candies to 3 kids:
   - Each gets >= 0: C(10 + 3 - 1, 3 - 1) = C(12, 2) = 66 ways
   - Each gets >= 1: C(10 - 1, 3 - 1)     = C(9, 2)  = 36 ways`,
              language: 'text',
              explanation:
                'Always check *identical vs distinct* on both items AND recipients before picking a formula!',
            },
          ],
          practiceTask:
            'Complete the remaining timed drill in Launchpad’s Permutations and Combinations bank (20 items total) and compute distinct anagrams of `"MISSISSIPPI"`.',
          commonMistakes: [
            'Dividing a round table of *people* by `2`; flipping a dining table upside down is NOT allowed—only necklaces/garlands divide by `2`!',
            'Using `k^n` (distinct toys to distinct kids) when the problem specifies *identical* candies.',
          ],
          quickRevision: [
            'Contrast `C(n−1, k−1)` vs `C(n+k−1, k−1)` for Stars and Bars.',
            'How many distinct arrangements of `"STATISTICS"`? (`10! / (3!·3!·2!) = 50,400`.)',
            'How many distinct arrangements of `"MISSISSIPPI"`? (`11! / (4!·4!·2!) = 34,650`.)',
          ],
          completionTask:
            'Finish the Permutations and Combinations bank drill and log your score + any formula confusion.',
          resources: [
            { type: 'aptitude', label: 'Practice Permutations and Combinations', refId: 'Permutations and Combinations' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-di',
      orderIndex: 10,
      title: 'Data Interpretation',
      dayRange: 'Days 32–35',
      summary: 'Read tables, bar graphs, pie charts, line graphs, and caselets rapidly with disciplined estimation.',
      estimatedMinutes: 180,
      assessmentNote: 'Complete one timed set each from Tables, Bar Graphs, Pie Charts, and Line/Caselet sets.',
      lessons: [
        {
          id: 'lp-s06-d32',
          orderIndex: 0,
          dayNumber: 32,
          title: 'Tables & Multi-Table Extraction Under Time Pressure',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Extract row/column totals, percentages, and cross-table ratios accurately without misreading units or headers.',
          explanation:
            'Table-based Data Interpretation accounts for the highest share of calculation errors not because the math is hard, but because candidates grab the wrong row, ignore units like `(in ₹ lakhs)` or `(in thousands)`, or divide by the wrong denominator. Before solving Question 1, spend 20 seconds scanning the title, column units, row totals, and footnote notes. Use benchmark estimation (10%, 5%, 1%) to eliminate distant MCQ choices quickly before executing exact arithmetic only when two choices lie within 2% of each other.',
          keyConcepts: [
            'Unit scan first: title, footnote, absolute values vs percentages.',
            'Percentage change = `(New − Old) / Old × 100`, always anchored on the earlier/base year.',
            'Ratio comparison via cross-multiplication (`a/b > c/d ⇔ ad > bc`).',
            'Benchmark splitting: break `17.5%` into `10% + 5% + 2.5%` mentally.',
          ],
          examples: [
            {
              title: 'Cross-table placement conversion rate',
              body: 'Students appearing (Table 1): CSE = 120, ECE = 80. Offers received (Table 2): CSE = 96, ECE = 60. Which branch had the higher conversion rate?',
              code: `CSE: 96 / 120 = 4 / 5 = 80%
ECE: 60 / 80  = 3 / 4 = 75%
Difference = 80% − 75% = 5 percentage points (NOT 5% relative!).
Relative improvement of CSE over ECE = (80 − 75) / 75 = 6.67%.`,
              language: 'text',
              explanation:
                'Notice the crucial distinction between percentage-point difference (`5 pp`) and relative percentage difference (`6.67%`).',
            },
          ],
          practiceTask:
            'Solve 10 questions across Launchpad’s Table-Based Questions and Multiple Table-Based Questions banks while annotating units on scratch paper first.',
          commonMistakes: [
            'Confusing percentage points with relative percentage change.',
            'Ignoring footnote units (millions vs thousands) when combining two tables.',
          ],
          quickRevision: [
            'How do you compare `43/78` and `51/95` without long division?',
            'What 20-second scan should precede every DI table set?',
          ],
          completionTask:
            'Complete 10 table DI problems with at least 8/10 accuracy and note any unit misread.',
          resources: [
            { type: 'aptitude', label: 'Table-Based Questions (1–20)', refId: 'Table-Based Questions (1–20)' },
            { type: 'aptitude', label: 'Multiple Table-Based Questions (1–20)', refId: 'Multiple Table-Based Questions (1–20)' },
          ],
        },
        {
          id: 'lp-s06-d33',
          orderIndex: 1,
          dayNumber: 33,
          title: 'Bar Graphs & Stacked Bar Comparisons',
          lessonType: 'PRACTICE',
          estimatedMinutes: 45,
          objective: 'Read grouped and stacked bar heights reliably and compute segment shares and cumulative growth.',
          explanation:
            'In grouped bar graphs, compare visually equivalent series across years rather than calculating every bar value. In **stacked bar graphs**, the height of an upper segment is the *difference* between its top edge and bottom edge (`top − bottom`), NOT its raw top y-coordinate! Always verify the y-axis grid step (e.g., 0, 20, 40 vs 0, 25, 50) and check whether bars represent raw counts or 100%-normalized shares.',
          keyConcepts: [
            'Stacked segment value = `upper boundary − lower boundary`.',
            '100% stacked bars compare composition, NOT absolute totals—never assume a wider share means more units unless totals match.',
            'Fast visual trend check: slope of consecutive bar tops reveals peak YoY growth.',
            'Average bar height = sum of values / number of bars (or assumed-mean shortcut).',
          ],
          examples: [
            {
              title: 'Reading a stacked revenue bar',
              body: 'A company’s 2025 stacked bar shows Domestic: `0 → 140`, Export: `140 → 230`, Services: `230 → 300` (₹ crore). Find Export’s percentage share.',
              code: `Export = 230 − 140 = ₹90 crore
Total  = 300 crore
Share  = (90 / 300) × 100 = 30%`,
              language: 'text',
              explanation:
                'Reading `230` instead of `230 − 140 = 90` is the single most common stacked-bar trap in campus tests.',
            },
          ],
          practiceTask:
            'Solve 10 questions from Launchpad’s Bar Graph and Stacked Bar Graph banks under a 12-minute timer.',
          commonMistakes: [
            'Reading the top y-coordinate of a middle segment as its standalone magnitude.',
            'Assuming a constant percentage share implies constant raw units when the bar total changes.',
          ],
          quickRevision: [
            'What must you subtract when reading an upper slice of a stacked bar?',
            'When can a category have a smaller % share yet a larger absolute value?',
          ],
          completionTask:
            'Finish 10 bar/stacked-bar questions and review every arithmetic shortcut you missed.',
          resources: [
            { type: 'aptitude', label: 'Bar Graph-Based Questions (21–40)', refId: 'Bar Graph-Based Questions (21–40)' },
            { type: 'aptitude', label: 'Stacked Bar Graph-Based Questions (21–40)', refId: 'Stacked Bar Graph-Based Questions (21–40)' },
          ],
        },
        {
          id: 'lp-s06-d34',
          orderIndex: 2,
          dayNumber: 34,
          title: 'Pie Charts & Secondary Ratio Splits',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Convert freely between degrees (360°), percentages (100%), and nested ratio splits in pie-chart sets.',
          explanation:
            'Every pie chart maps one whole (`100%`) to a full circle (`360°`), giving the indispensable conversion `1% = 3.6°` and `10% = 36°`. Many placement exams pair a pie chart with a secondary table or ratio (for instance, total students per department in the pie, male:female ratio in the table). Whenever two questions ask for ratios between slices of the *same* pie, cancel the total completely and compute the ratio of percentages or degrees directly!',
          keyConcepts: [
            'Circle conversion: `1% = 3.6°`, `5% = 18°`, `12.5% = 45°`, `25% = 90°`.',
            'Within-pie ratio: `Value(A) / Value(B) = %A / %B = °A / °B` (skip multiplying by total!).',
            'Central angle difference = `(|%A − %B|) × 3.6°`.',
            'Combined pie + table: multiply total × slice% × `(ratio part / sum of ratio parts)`.',
          ],
          examples: [
            {
              title: 'Pie chart + ratio table',
              body: 'Total budget = ₹2,000 crore. R&D slice = `18%`. Inside R&D, Hardware : Software = `2 : 7`. Find Software spend and R&D’s central angle.',
              code: `R&D central angle = 18 × 3.6° = 64.8°
R&D total spend   = 18% of 2000 = ₹360 crore
Software spend    = (7 / (2 + 7)) × 360 = (7 / 9) × 360 = ₹280 crore`,
              language: 'text',
              explanation:
                'Notice `360 / 9 = 40` simplifies cleanly before multiplying by `7`, keeping mental math fast and exact.',
            },
          ],
          practiceTask:
            'Attempt 10 questions across Pie Chart-Based Questions and Combination Chart-Based Questions.',
          commonMistakes: [
            'Converting percentages to raw currency before taking a ratio of two slices in the same pie.',
            'Using `3.14` or `180°` instead of `360°` when finding a sector’s central angle.',
          ],
          quickRevision: [
            'Convert `22.5%` to degrees and `108°` to percent (`81°`, `30%`).',
            'When can you ignore the pie’s total value completely?',
          ],
          completionTask:
            'Complete 10 pie/combo chart problems and record your conversion table in your notes.',
          resources: [
            { type: 'aptitude', label: 'Pie Chart-Based Questions (41–60)', refId: 'Pie Chart-Based Questions (41–60)' },
            { type: 'aptitude', label: 'Combination Chart-Based Questions (41–60)', refId: 'Combination Chart-Based Questions (41–60)' },
          ],
        },
        {
          id: 'lp-s06-d35',
          orderIndex: 3,
          dayNumber: 35,
          title: 'Line Graphs, Caselets & DI Mini-Test',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 50,
          objective: 'Translate prose caselets into clean mini-tables and interpret growth trends on line graphs accurately.',
          explanation:
            'Line graphs emphasize rates of change: the steepest upward segment represents the largest *absolute* jump, though not necessarily the largest *percentage* jump (a move from `10 → 20` is `+100%`, beating `100 → 150` at `+50%`!). **Caselets** hide table data inside paragraphs. Your first step is always drawing a compact row-by-column grid with totals and dashes before answering any question, preventing repeated re-reading of long prose.',
          keyConcepts: [
            'Steepest line slope = largest absolute change, NOT automatically largest % growth.',
            'Compound growth approximation: use exact `(New / Old)^(1/n) − 1` or test options.',
            'Caselet workflow: entities as rows, attributes as columns, verify row/column sum invariants.',
            'Skip-and-return pacing: never spend >90 seconds grinding a single DI calculation.',
          ],
          examples: [
            {
              title: 'Turning a caselet sentence into a grid',
              body: 'Out of 400 graduates, 60% are CSE, rest ECE. 75% of CSE and 50% of ECE received offers. How many total students remain unplaced?',
              code: `CSE total = 240 -> Placed = 180 -> Unplaced = 60
ECE total = 160 -> Placed =  80 -> Unplaced = 80
Total unplaced = 60 + 80 = 140 students (35% of 400).`,
              language: 'text',
              explanation:
                'Building the 2×2 grid once answers any follow-up ratio, difference, or percentage question in seconds.',
            },
          ],
          practiceTask:
            'Complete a 15-question timed DI checkpoint mixing Line Graphs (8) and Caselets (7) in 20 minutes.',
          commonMistakes: [
            'Answering caselet questions directly from prose without drawing a grid.',
            'Confusing steepest visual jump on a line chart with maximum percentage increase.',
          ],
          quickRevision: [
            'Can a jump of `+10` beat a jump of `+50` in percentage growth? Give an example.',
            'What invariant validates your caselet grid before solving questions?',
          ],
          completionTask:
            'Score and log your 15-question DI mini-test and flag your slowest chart type for revision.',
          resources: [
            { type: 'aptitude', label: 'Line Graph-Based Questions (61–80)', refId: 'Line Graph-Based Questions (61–80)' },
            { type: 'aptitude', label: 'Caselet-Based Questions (81–100)', refId: 'Caselet-Based Questions (81–100)' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-lr',
      orderIndex: 11,
      title: 'Logical Reasoning',
      dayRange: 'Days 36–40',
      summary: 'Master series, coding-decoding, blood relations, directions, syllogisms, data sufficiency, and puzzles.',
      estimatedMinutes: 225,
      assessmentNote: 'Complete a 15-question mixed logical reasoning drill verifying every Data Sufficiency trap.',
      lessons: [
        {
          id: 'lp-s06-d36',
          orderIndex: 0,
          dayNumber: 36,
          title: 'Number Series & Coding-Decoding Patterns',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Identify arithmetic, difference-of-differences, alternating, and letter-shift patterns rapidly.',
          explanation:
            'Number series questions reward systematic checking instead of random guessing. Compute first differences (`aᵢ₊₁ − aᵢ`) immediately; if irregular, take second differences. Check for alternating interleaved sequences whenever terms bounce up and down, and test `×k ± c` or `n² ± k` / `n³ ± k` when values grow quickly. For **coding-decoding**, memorize the `A=1 .. Z=26` anchor points (`E=5, J=10, O=15, T=20, Y=25` — EJOTY) and opposite pairs summing to `27` (A↔Z, B↔Y, M↔N).',
          keyConcepts: [
            'Difference pyramid: first diffs reveal linear/quadratic steps cleanly.',
            'Growth-rate clue: slow growth → `+ / −`, rapid growth → `× / squares / cubes`.',
            'EJOTY alphabet indices (`5, 10, 15, 20, 25`) and reverse pairs (`pos + opp = 27`).',
            'Common-word elimination for sentence/symbol substitution codes.',
          ],
          examples: [
            {
              title: 'Second-difference series',
              body: 'Find the next term in `2, 5, 11, 20, 32, ?`.',
              code: `Terms:        2   5   11   20   32   ?
1st diffs:      +3  +6   +9  +12  +15
2nd diffs:        +3  +3   +3   +3
Next term = 32 + 15 = 47.`,
              language: 'text',
              explanation:
                'Taking two quick rows of differences spots arithmetic progression in the gaps in under 10 seconds.',
            },
          ],
          practiceTask:
            'Solve 12 questions split between Series and Coding-Decoding in Launchpad’s Aptitude Bank.',
          commonMistakes: [
            'Missing interleaved odd-index and even-index sub-series when terms rise and fall.',
            'Off-by-one alphabet shifts (`A=0` vs `A=1`) during timed tests.',
          ],
          quickRevision: [
            'What is the opposite letter of `G` (position 7)? (`27 − 7 = 20 → T`.)',
            'What clue tells you to check `×k ± c` instead of simple addition?',
          ],
          completionTask:
            'Write out the EJOTY + opposite-pairs sheet from memory and finish 12 drills.',
          resources: [
            { type: 'aptitude', label: 'Practice Series', refId: 'Series' },
            { type: 'aptitude', label: 'Practice Coding-Decoding', refId: 'Coding-Decoding' },
          ],
        },
        {
          id: 'lp-s06-d37',
          orderIndex: 1,
          dayNumber: 37,
          title: 'Blood Relations & Direction Sense Diagrams',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Draw unambiguous family trees and `(x, y)` direction tracks to avoid perspective and gender traps.',
          explanation:
            'Never solve blood-relation or direction questions purely in your head—a 5-second diagram prevents 90% of careless reversals. For **blood relations**, draw generation levels vertically (grandparents → parents → self → children), use `+`/`−` (or `M`/`F`) for gender, `=` for marriage, and `—` for siblings. Never assume a name’s gender unless stated! For **direction sense**, track net East-West (`dx`) and North-South (`dy`) displacement separately, then apply Pythagoras `√(dx² + dy²)` for shortest distance.',
          keyConcepts: [
            'Family tree: vertical = generations, `=` = couple, `—` = siblings; leave unknown gender blank.',
            'Pointing questions: decode from the end ("my father’s only son") backward to the speaker.',
            'Direction turns: keep a compass cross (N/E/S/W) and accumulate net `dx`, `dy`.',
            'Shortest distance = Euclidean `√(dx² + dy²)`; watch common triples `(3,4,5)`, `(5,12,13)`.',
          ],
          examples: [
            {
              title: 'Net displacement & shortest distance',
              body: 'A student walks 6 m North, turns right to walk 8 m East, then turns right again to walk 12 m South. Find the shortest distance and direction from the starting point.',
              code: `Start = (0, 0)
+6 N -> (0, +6)
+8 E -> (+8, +6)
+12 S -> (+8, −6)
Shortest distance = √(8² + (−6)²) = √(64 + 36) = √100 = 10 m (South-East).`,
              language: 'text',
              explanation:
                'Summing orthogonal components directly skips confusing rotational mental maps.',
            },
          ],
          practiceTask:
            'Complete 10 questions across Blood Relations and Directions, diagramming every single question.',
          commonMistakes: [
            'Assuming gender from a person’s name or assuming "only child" excludes siblings of opposite gender ("only son" still allows daughters!).',
            'Summing total path length instead of shortest straight-line distance.',
          ],
          quickRevision: [
            'Does "only son of my father" guarantee I have no sister?',
            'If net displacement is `(−5, +12)`, what is the shortest distance and compass quadrant?',
          ],
          completionTask:
            'Complete 5 Blood Relations + 5 Directions questions with neat diagrams.',
          resources: [
            { type: 'aptitude', label: 'Practice Blood Relations', refId: 'Blood Relations' },
            { type: 'aptitude', label: 'Practice Directions', refId: 'Directions' },
          ],
        },
        {
          id: 'lp-s06-d38',
          orderIndex: 2,
          dayNumber: 38,
          title: 'Syllogisms & Venn Diagram Logic',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Test definite vs possible conclusions rigorously using minimal-overlap Venn diagrams.',
          explanation:
            'In syllogisms, statements are assumed 100% true even if absurd in real life ("All dogs are cars"). A **definite** conclusion must hold across *every* valid Venn diagram matching the premises—if you can draw even ONE legal counterexample diagram where the conclusion fails, that conclusion is FALSE. Master the four standard statements (`All A are B`, `Some A are B`, `No A is B`, `Some A are not B`) and the complementary **Either-Or** pair condition.',
          keyConcepts: [
            'Basic diagram shows minimum overlap; alternate diagrams try to disprove candidate conclusions.',
            '`All A are B` ⇒ `Some A are B` and `Some B are A`, NOT `All B are A`.',
            'Either-Or rule: both individually false, same subject/predicate, one positive + one negative (e.g. `Some` + `No`).',
            'Treat statements as strict formal rules—ignore outside real-world facts.',
          ],
          examples: [
            {
              title: 'Disproving an invalid converse',
              body: 'Premises: (1) All coders are readers. (2) Some readers are singers. Conclusions: I. Some coders are singers. II. Some readers are coders.',
              code: `Conclusion I: FALSE — singers circle can touch readers completely outside coders.
Conclusion II: TRUE — since all coders lie inside readers (assuming non-empty set), some readers are coders.`,
              language: 'text',
              explanation:
                'Only Conclusion II follows unconditionally across every legal diagram.',
            },
          ],
          practiceTask:
            'Solve 12 Syllogisms questions from Launchpad’s Aptitude Bank by drawing both the basic and counterexample Venn diagrams.',
          commonMistakes: [
            'Accepting a "possible" overlap as a "definitely follows" conclusion.',
            'Assuming `All A are B` automatically implies `All B are A`.',
          ],
          quickRevision: [
            'When does an `Either I or II` answer apply in syllogisms?',
            'Can `Some A are not B` follow from `Some A are B` alone? Why not?',
          ],
          completionTask:
            'Finish 12 syllogisms drills with written counterexample sketches for every rejected conclusion.',
          resources: [
            { type: 'aptitude', label: 'Practice Syllogisms', refId: 'Syllogisms' },
          ],
        },
        {
          id: 'lp-s06-d39',
          orderIndex: 3,
          dayNumber: 39,
          title: 'Data Sufficiency Mastery',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Evaluate statement sufficiency independently and avoid assuming a negative answer means insufficient.',
          explanation:
            'Data Sufficiency asks whether the given statements provide **enough information to answer the question uniquely**—you do NOT always need the final numeric value! Crucially, for Yes/No questions, a **definite "NO"** is just as sufficient as a **definite "YES."** Always evaluate Statement (1) completely alone first, then forget Statement (1) entirely and evaluate Statement (2) alone. Only combine (1) + (2) when neither statement alone suffices.',
          keyConcepts: [
            'Yes/No rule: definite YES = sufficient; definite NO = sufficient; both YES and NO possible = insufficient.',
            'Quarantine rule: never carry info from Statement 1 when testing Statement 2 alone.',
            'Unique-value rule: `x² = 16` gives `x ∈ {+4, −4}` (two answers → insufficient unless domain says `x > 0`!).',
            'Use the standard 5-way DS ladder: 1 only → 2 only → Both together → Each alone → Neither.',
          ],
          examples: [
            {
              title: 'Definite NO & Quadratic sign trap',
              body: 'Question: Is `x > 5`? (1) `x < 3`. (2) `x < 0`.',
              code: `Test (1) alone: x < 3 => x is DEFINITELY NOT > 5 -> Definite "NO" -> SUFFICIENT!
Test (2) alone: x < 0 => x is DEFINITELY NOT > 5 -> Definite "NO" -> SUFFICIENT!
Answer: Each statement alone is sufficient.`,
              language: 'text',
              explanation:
                'Both statements answer the Yes/No question unambiguously with "NO"—a classic trap caught in our own Launchpad content audit!',
            },
          ],
          practiceTask:
            'Solve ALL 18 verified Data Sufficiency questions in Launchpad’s Aptitude Bank and justify each choice without skipping the quarantine step.',
          commonMistakes: [
            'Marking a definite "NO" answer as "Not sufficient."',
            'Leaking Statement 1’s condition while testing Statement 2 alone.',
          ],
          quickRevision: [
            'If Statement (1) gives `x = 3 or −3`, is `(1)` sufficient to answer "Is `x > 0`?"',
            'If Statement (1) gives `x = 3 or −3`, is `(1)` sufficient to answer "What is `|x|`?"',
          ],
          completionTask:
            'Complete all 18 verified Data Sufficiency items and verify every explanation.',
          resources: [
            { type: 'aptitude', label: 'Practice Data Sufficiency', refId: 'Data Sufficiency' },
          ],
        },
        {
          id: 'lp-s06-d40',
          orderIndex: 4,
          dayNumber: 40,
          title: 'Seating Puzzles, Critical Reasoning & LR Assessment',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 50,
          objective: 'Structure seating/order constraints systematically and identify hidden assumptions in critical reasoning.',
          explanation:
            'Puzzles collapse cleanly once you separate **fixed anchors** (e.g., "`A` sits at the left end") from **relative links** (`B` sits two places right of `C`) and **negative rules** (`D` is not beside `E`). Place anchors first, draw at most two parallel cases when forced, and discard any case violating a rule. In **critical reasoning**, separate Premise (given fact) from Conclusion (claim), then locate the unstated **assumption** bridging the gap.',
          keyConcepts: [
            'Anchor-first rule: place absolute positions before relative blocks.',
            'Circular facing-inward: right = anti-clockwise, left = clockwise (facing center).',
            'Critical reasoning: Assumption must be true for conclusion to hold; Strengthen adds support, Weaken breaks the hidden link.',
            'Watch extreme words (`always`, `never`, `only`, `all`) in inference answers.',
          ],
          examples: [
            {
              title: 'Hidden assumption check',
              body: 'Argument: "Our campus app tripled downloads after adding dark mode, so dark mode caused the growth." What assumption is required?',
              code: 'Unstated assumption: No other major factor (e.g., placement-season launch, mandatory onboarding, marketing push) caused the download spike during the same period.',
              language: 'text',
              explanation:
                'Correlation (`after adding`) does not prove causation without ruling out confounding events.',
            },
          ],
          practiceTask:
            'Complete 10 Puzzles and 10 Critical Reasoning questions in a timed 25-minute block.',
          commonMistakes: [
            'Confusing clockwise/anti-clockwise directions for people facing inward vs outward.',
            'Picking a critical-reasoning option that merely repeats a premise instead of addressing the gap.',
          ],
          quickRevision: [
            'For someone facing the center of a circle, which direction is to their immediate right?',
            'How do you test whether a statement is truly a necessary assumption (negation test)?',
          ],
          completionTask:
            'Log your 20-question LR drill score and note your weakest puzzle type.',
          resources: [
            { type: 'aptitude', label: 'Practice Puzzles', refId: 'Puzzles' },
            { type: 'aptitude', label: 'Practice Critical Reasoning', refId: 'Critical Reasoning' },
          ],
        },
      ],
    },
    {
      id: 'mod-s06-verbal',
      orderIndex: 12,
      title: 'Verbal Ability & Final Mock',
      dayRange: 'Days 41–45',
      summary: 'Sharpen grammar spotting, vocabulary, para-jumbles, cloze tests, reading comprehension, and take a final mock.',
      estimatedMinutes: 225,
      assessmentNote: 'Complete the 45-day mixed Quantitative + DI + LR + Verbal mock test (30 questions, 35 minutes).',
      lessons: [
        {
          id: 'lp-s06-d41',
          orderIndex: 0,
          dayNumber: 41,
          title: 'Spotting Errors & Subject-Verb Agreement Rules',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Spot high-frequency grammar errors involving agreement, modifiers, parallelism, and tense consistency.',
          explanation:
            'Campus verbal sections test a predictable core of about 10 grammar rules repeatedly. Strip prepositional phrases ("The quality *of the apples* **is** good") to match the true subject with its verb. Memorize `Neither A nor B` / `Either A or B` (verb agrees with **nearest** subject `B`), collective/distributive traps (`Each of the students **has**`), and transitive vs intransitive verb pairs (`lie/lay/lain` vs `lay/laid/laid`).',
          keyConcepts: [
            'Strip intervening phrases: "One of the players **is** injured."',
            '`Neither/Nor` and `Either/Or` agree with the **closer** subject; `along with / as well as` agree with the **first** subject.',
            'Parallelism: items in lists/comparisons must share grammatical form (`reading, coding, and debugging`).',
            'Irregular verbs: `lie` (rest: lie/lay/lain) vs `lay` (place something: lay/laid/laid).',
          ],
          examples: [
            {
              title: 'Checking `lain` vs `laid` (No Error trap)',
              body: 'Sentence: "The project archive has **lain** untouched on the server for two years."',
              code: `Test object: Is anything being placed? NO ("untouched" describes the archive resting).
Intransitive verb = lie -> past tense: lay -> past participle: lain.
Verdict: "has lain" is GRAMMATICALLY CORRECT (No error!).`,
              language: 'text',
              explanation:
                'Always test whether a direct object exists before reflexively "correcting" `lain` to `laid`.',
            },
          ],
          practiceTask:
            'Solve 15 questions across Spotting Errors and Sentence Completion in Launchpad’s Aptitude Bank.',
          commonMistakes: [
            'Matching the verb to a plural noun inside an `of ...` phrase instead of the singular head noun.',
            'Changing a valid `No error` sentence because a rare correct form sounds unfamiliar.',
          ],
          quickRevision: [
            'Choose is/are: "Neither the coach nor the players ___ ready." ("are")',
            'Choose has/have: "Each of the modules ___ been tested." ("has")',
          ],
          completionTask:
            'Complete 15 grammar drills and list every rule that tripped you up.',
          resources: [
            { type: 'aptitude', label: 'Practice Spotting Errors', refId: 'Spotting Errors' },
            { type: 'aptitude', label: 'Practice Sentence Completion', refId: 'Sentence Completion' },
          ],
        },
        {
          id: 'lp-s06-d42',
          orderIndex: 1,
          dayNumber: 42,
          title: 'Vocabulary Strategy: Synonyms, Antonyms & Idioms',
          lessonType: 'PRACTICE',
          estimatedMinutes: 45,
          objective: 'Use word roots, prefixes, polarity cues, and context tone to solve vocabulary questions accurately.',
          explanation:
            'Rote-memorizing 5,000 isolated words rarely pays off quickly. Instead, build leverage via **roots and prefixes** (`bene-` good, `mal-` bad, `chron-` time, `voc-` voice, `spec-` look) and **connotation polarity** (`+ / − / neutral`). When asked for an antonym, first verify whether the question says *opposite* (many lost marks come from picking a synonym under pressure!). For idioms, recall the literal visual metaphor behind the phrase rather than guessing word-by-word.',
          keyConcepts: [
            'Polarity filter: eliminate choices with the wrong emotional charge (`+` vs `−`) first.',
            'Root decoding: e.g., `benevolent`, `malicious`, `chronological`, `circumspect`.',
            'Always circle **Synonym** vs **Antonym** in the prompt header before scanning options.',
            'Analogy bridge: write a precise 1-sentence relationship ("A is a tool used to B").',
          ],
          examples: [
            {
              title: 'Root + polarity elimination',
              body: 'Find an antonym for `ameliorate`. Options: improve, exacerbate, clarify, observe.',
              code: `Root hint: melior = better ("ameliorate" = make better, + polarity).
Need antonym (- polarity): "exacerbate" (make worse).`,
              language: 'text',
              explanation:
                'Even if you half-remember a word, matching part of speech + root polarity narrows options dramatically.',
            },
          ],
          practiceTask:
            'Attempt 5 Synonyms, 5 Antonyms, 5 Idioms/Phrases, and 5 Verbal Analogies in Launchpad’s Aptitude Bank.',
          commonMistakes: [
            'Picking a synonym when the prompt asks for an antonym.',
            'Ignoring part-of-speech matching between prompt and answer.',
          ],
          quickRevision: [
            'Name the meanings of prefixes `bene-`, `mal-`, `omni-`, and `anti-`.',
            'What bridge sentence defines `Scalpel : Surgeon :: Hammer : Carpenter`?',
          ],
          completionTask:
            'Log 10 new words/idioms with your own context sentence (never bare dictionary synonyms).',
          resources: [
            { type: 'aptitude', label: 'Practice Synonyms', refId: 'Synonyms' },
            { type: 'aptitude', label: 'Practice Antonyms', refId: 'Antonyms' },
            { type: 'aptitude', label: 'Practice Idioms/Phrases', refId: 'Idioms/Phrases' },
            { type: 'aptitude', label: 'Practice Verbal Analogies', refId: 'Verbal Analogies' },
          ],
        },
        {
          id: 'lp-s06-d43',
          orderIndex: 2,
          dayNumber: 43,
          title: 'Para-Jumbles & Cloze Test Cohesion',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Reconstruct coherent paragraphs via pronoun antecedents, transition words, and mandatory pairs.',
          explanation:
            'Para-jumbles are logic puzzles disguised as English. Find the **opening sentence** first (independent topic introduction, no dangling pronouns like *they/it/this* or transitions like *however/therefore*). Next, lock **mandatory pairs** using noun→pronoun chains (`"Dr. Rao built X" → "She later tested it"`), chronological markers (`first → then → finally`), or acronym expansion (`"Natural Language Processing (NLP)" → "NLP"`). In **cloze tests**, read the ENTIRE passage once before filling blank 1 so you capture tone and contrast cues.',
          keyConcepts: [
            'Opening rule: full noun/concept introduced before pronouns or abbreviations.',
            'Mandatory pairs: cause→effect, question→answer, general→example, full name→acronym.',
            'Contrast pivots (`but`, `however`, `yet`, `despite`) flip clause polarity cleanly.',
            'Cloze rule: check grammar collocation (preposition after blank) AND meaning.',
          ],
          examples: [
            {
              title: 'Locking a mandatory pair',
              body: 'A) This latency spike frustrated users. B) The team deployed unindexed queries. C) Adding a B-tree index cut response time by 80%.',
              code: `Correct order: B -> A -> C
Why: "This latency spike" (A) must follow the cause (B), and the fix (C) resolves (A).`,
              language: 'text',
              explanation:
                'Demonstrative pronouns (`this/these/such`) act as glue pointing straight to the immediately preceding sentence.',
            },
          ],
          practiceTask:
            'Solve 8 Jumbled Sentences and 10 Cloze Test items in Launchpad’s Aptitude Bank.',
          commonMistakes: [
            'Choosing a sentence starting with "However" or "Therefore" as the opening sentence.',
            'Filling cloze blanks one word at a time without reading the following clause for prepositions or contrast.',
          ],
          quickRevision: [
            'What three clues identify a mandatory sentence pair?',
            'Why should you read the entire cloze passage before answering Blank 1?',
          ],
          completionTask:
            'Complete 18 cohesion items and annotate the pronoun/transition glue on any error.',
          resources: [
            { type: 'aptitude', label: 'Practice Jumbled Sentences', refId: 'Jumbled Sentences' },
            { type: 'aptitude', label: 'Practice Cloze Test', refId: 'Cloze Test' },
          ],
        },
        {
          id: 'lp-s06-d44',
          orderIndex: 3,
          dayNumber: 44,
          title: 'Reading Comprehension Strategy & Inference Traps',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Identify main idea, author tone, and evidence-backed inferences efficiently without re-reading blindly.',
          explanation:
            'Read RC passages for **structure**, not memorization: note the main point of each paragraph in 4–5 words and circle pivot words (`however`, `yet`, `importantly`) where the author shifts stance. Answer **detail** questions by scanning back to the exact paragraph sentence, **main-idea** questions by checking coverage across *all* paragraphs (rejecting narrow details), and **tone** questions by eliminating extreme adjectives (`outraged`, `euphoric`) unless strongly supported.',
          keyConcepts: [
            'Map paragraph roles: intro/claim → supporting evidence → counterargument → conclusion.',
            'Goldilocks main idea: neither too narrow (one example) nor too broad (beyond the passage).',
            'Extreme-language trap: options with `always/never/solely/proves` usually fail inference checks.',
            'Answer strictly from passage text—never inject outside domain knowledge.',
          ],
          examples: [
            {
              title: 'Eliminating narrow vs extreme choices',
              body: 'Passage argues solar microgrids cut rural outages, though battery recycling still poses challenges. Which best states the main idea?',
              code: `- Too narrow: "Battery recycling uses heavy metals."
- Extreme/unsupported: "Solar microgrids eliminate all power costs forever."
- Balanced & accurate: "Solar microgrids improve rural reliability while facing manageable end-of-life battery hurdles."`,
              language: 'text',
              explanation:
                'Strong RC main-idea answers mirror both the author’s core claim and any qualifying nuance.',
            },
          ],
          practiceTask:
            'Complete two full Reading Comprehension passages (10 questions total) from Launchpad’s Aptitude Bank, mapping each paragraph’s 5-word gist first.',
          commonMistakes: [
            'Spending 6 minutes memorizing numbers instead of mapping where info lives.',
            'Picking a true real-world statement that the passage never actually states or implies.',
          ],
          quickRevision: [
            'What distinguishes a "too narrow" option from the main idea?',
            'Why do extreme qualifiers (`always`, `completely`) signal likely wrong RC options?',
          ],
          completionTask:
            'Complete 10 RC questions and quote the exact passage line justifying every wrong answer you review.',
          resources: [
            { type: 'aptitude', label: 'Practice Reading Comprehension', refId: 'Reading Comprehension' },
          ],
        },
        {
          id: 'lp-s06-d45',
          orderIndex: 4,
          dayNumber: 45,
          title: 'Full Aptitude Mock Test & Error-Log Review',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Simulate campus placement online-test pacing across Quant, DI, LR, and Verbal, then diagnose weak topics.',
          explanation:
            'Knowledge without timed execution still loses marks in screening tests. Today’s capstone simulates a real 30-question, 35-minute aptitude section: **10 Quant** (Percentages, Ratios, PnL, Time/Work, TSD, Probability/P&C), **8 DI** (Tables + Charts), **6 LR** (Syllogisms, DS, Series/Puzzles), and **6 Verbal** (Spotting Errors, RC, Para-jumbles). Apply the **two-pass rule**: sweep easy confident wins in pass 1 (20 min), then invest pass 2 (15 min) in high-probability medium items while flagging pure time-sinks.',
          keyConcepts: [
            'Two-pass pacing: protect accuracy on easy questions first before grinding hard DI.',
            'Error taxonomy: classify every miss as **Concept**, **Formula**, **Misread**, or **Time Pressure**.',
            'Watch negative marking rules before guessing in real employer tests.',
            'Targeted follow-up: spend next week drilling only your bottom 2 categories.',
          ],
          examples: [
            {
              title: 'Two-pass time budget (35 minutes, 30 questions)',
              body: 'Allocate minutes deliberately rather than panicking at minute 30.',
              code: `Pass 1 (0–20 min): Attempt all 1-step Quant, Verbal, Series, Syllogisms (~18–20 Qs).
Pass 2 (20–32 min): Solve remaining DI sets and 2-step Quant/DS (~8–10 Qs).
Review (32–35 min): Sanity-check units, positive/negative signs, and Synonym vs Antonym.`,
              language: 'text',
              explanation:
                'Two-pass pacing eliminates the disaster of leaving 5 easy verbal questions untouched at the end of a test.',
            },
          ],
          practiceTask:
            'Execute the 30-question, 35-minute mixed mock directly inside Launchpad’s verified Aptitude Bank (1,717 published items) and classify every incorrect answer.',
          commonMistakes: [
            'Spending 5 minutes refusing to abandon a stubborn puzzle early in the test.',
            'Finishing a mock without recording *why* missed items went wrong.',
          ],
          quickRevision: [
            'List your top 3 personal error patterns from the 45-day series.',
            'Which two topics should you refresh 48 hours before your next campus drive?',
          ],
          completionTask:
            'Record your final mock score, timing breakdown, and top 2 follow-up revision topics. Series 06 complete!',
          resources: [
            { type: 'aptitude', label: 'Open Full Verified Aptitude Bank', refId: 'Percentages' },
            { type: 'placement', label: 'Continue to Placement Prep Hub' },
          ],
        },
      ],
    },
  ],
};

