# Launchpad — Independent Answer & Explanation Verification Report

**Audit Date:** 2026-12-22  
**Principle:** Stored answer keys were **never** trusted as proof of correctness. Data Sufficiency, flagged Quantitative, Grammar/Spotting Errors, all `67` Practice MCQs, all `15` DSA Problems, all `6` SQL Exercises, all `6` Course Quizzes, and all `4` Placement Quizzes were independently evaluated.

---

## 1. Confirmed Incorrect Answer Keys & Proofs Corrected (`7` Major Errors)

| Record ID | Topic | Stored Wrong Answer / Proof | Independent Verification | Corrected Answer |
| :--- | :--- | :--- | :--- | :--- |
| **`apt-logical-basic-759`** | Data Sufficiency (`Is x > 5?`) | `Not sufficient` | `(1) x + 2 = 7 ⇒ x = 5`. Is `5 > 5`? Definite **NO**. `(2) x - 3 = 2 ⇒ x = 5`. Definite **NO**. In DS, a definitive NO is sufficient. | **`Each statement alone is sufficient`** |
| **`apt-logical-advance-659`** | Data Sufficiency (`Is x > y?`) | `Not sufficient` | `(1) x² > y²` alone fails (`x=-3, y=2`). `(2) x+y > 0` alone fails (`x=1, y=3`). Combined: `x² - y² = (x-y)(x+y) > 0`; dividing by positive `(x+y)` forces **`x - y > 0 ⇒ x > y`**. | **`Both statements together are sufficient`** |
| **`apt-logical-advance-661`** | Data Sufficiency (`Is the triangle equilateral?`) | `Both together are sufficient` (*"Could be isosceles or equilateral"*) | `(1)` Two equal sides + **any** 60° angle: if vertex is 60°, base angles are `(180-60)/2 = 60°`; if base is 60°, third angle is `180-120 = 60°`. ALWAYS equilateral! | **`Statement 1 alone is sufficient`** |
| **`apt-logical-advance-667`** | Data Sufficiency (`Is the integer n prime?`) | `Both together are sufficient` (*"Odd primes: 11, 13, 17, 19"*) | Odd integers strictly between `10` and `20` are `{11, 13, 15, 17, 19}`. **`15 = 3 × 5` is composite!** Cannot determine yes/no. | **`Not sufficient`** |
| **`apt-verbal-advance-1511`** | Spotting Errors (`The company has lain dormant for years.`) | `lain → laid` | Intransitive **lie** (rest/remain) has parts *lie / lay / lain*. `"has lain dormant"` is standard correct English; `"has laid dormant"` is incorrect. | **`No error`** |
| **`apt-quant-advance-919`** | Ratios (`a:b=3:4, b:c=5:6, c:d=7:8`) | `Requires re-solving.` | `(a/b)(b/c)(c/d) = (3×5×7)/(4×6×8) = 105/192 = 35/64` (dividing by `gcd=3`). | **`35 : 64`** |
| **`apt-quant-advance-967`** | P&C (`6` distinct gifts to `4` children, ≥1 each) | `Requires detailed calculation; assume 1560 after checking.` | Inclusion-Exclusion: `4⁶ - C(4,1)·3⁶ + C(4,2)·2⁶ - C(4,3)·1⁶ = 4096 - 2916 + 384 - 4 = 1560` (`4!·S(6,4) = 24×65 = 1560`). | **`1560`** *(with complete proof)* |

---

## 2. Independently Proven Impossible / Unsolvable Records Quarantined (`25`)

Moved safely to `status = 'IN_REVIEW'` (never deleted, never fabricated):
- **Impossible / contradictory math:**
  - `apt-quant-advance-901`: `6m + 8w = 1/10`, `4m + 6w = 1/12` ⇒ `2m = 9/30 - 10/30 = -1/30` (negative work rate!).
  - `apt-quant-advance-905`: `1/a + 1/b = 1/6`, `1 - 2/a = 3/6 = 1/2 ⇒ a = 4` ⇒ `1/b = 1/6 - 1/4 = -1/12` (impossible!).
  - `apt-quant-advance-896`: Homogeneous profit equations with no dollar anchor (`22.5% ≠ 20%`).
  - `apt-quant-advance-918`: Missing train schedule / waiting-time definition.
  - `apt-quant-advance-928`: Missing expenditure ratio (cannot recover income from savings alone).
  - `apt-logical-advance-660`: Contradictory roots (`z ∈ {-1, -2}` vs `{1, 3}`).
  - `apt-logical-advance-668`: Contradictory roots (`x ∈ {-4, 2}` vs `{4, -2}`).
- **Broken AI-generated sequences / ciphers / matrices (`18`):**
  - `apt-logical-advance-590`, `597` (Series)
  - `apt-logical-advance-610`, `611`, `612`, `613`, `615`, `616`, `617`, `618` (Coding-Decoding admitting `(adjust)`)
  - `apt-logical-intermediate-807`, `808`, `809`, `810`, `811`, `813`, `814` (Coding-Decoding admitting `(adjust)`)
  - `apt-logical-intermediate-876` (Matrix admitting `Assume typo` and contradictory diagonal sum)

---

## 3. Verified Non-Aptitude Collections

- **Practice MCQs (`67/67`):** Every question, all 4 options, `correctIndex`, `answer`, and `explanation` inspected individually (`66` verified, `1` wording refined: `lpq-java-19`). All key math verified (e.g., `/26` subnet = `2^6 - 2 = 62`, `DENSE_RANK([100,100,90]) = 1,1,2`, `4` Coffman conditions, `401` vs `403` vs `429`).
- **DSA Problems (`15/15`):** All statements, constraints, examples, and `45` test cases logic-checked (`2` clarified: `lp-prob-subsets`, `lp-prob-activity-selection`). Note: C++/Java/Python code was **not** executed against Judge0 (not provisioned on ₹0 budget).
- **SQL Exercises (`6/6`):** Executed live inside `sql.js` WebAssembly; all `6` reference queries returned exact expected result sets (`sql-high-cgpa`, `sql-dept-counts`, `sql-join-placements`, `sql-above-avg`, `sql-cte-top-branch`, `sql-window-rank`).
- **Course Quizzes (`6/6`):** All verified accurate (`1.25 × 0.80 = 1.00`, `O(1)` prefix sum, BFS unweighted shortest path, `std::unique_ptr`, `3NF`, `TLB`).
- **Placement Quizzes (`4/4`):** `quiz-apt-1` (`300/5 = 60 km/h`), `quiz-sql-1` (`HAVING`), `quiz-lr-1` (`27+11 = 38`), `quiz-os-1` (`SJF`; duplicate distractor `FIFO` replaced with `Highest Response Ratio Next`).

---

## 4. Honest Coverage Limit Note
Among the remaining `1,045` Aptitude records marked `VERIFIED` and `672` marked `CORRECTED`, **structural integrity, source alignment, LaTeX cleanup, and anomaly scanning** were executed across `100%` (`1,742/1,742`) of records, and **every single Data Sufficiency item, placeholder/typo admission, flagged quant/verbal anomaly, and quoted example** was mathematically solved step by step. Full human line-by-line proofreading of every benign basic arithmetic/vocabulary item (e.g., `"Big" antonym "Small"`) remains an ongoing editorial practice rather than pretending an automated pass replaces a subject-matter committee.
