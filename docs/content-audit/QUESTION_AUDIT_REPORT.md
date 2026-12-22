# Launchpad — Question Completeness, Grammar & Clarity Audit Report

**Audit Date:** 2026-12-22  
**Scope:** All `1,840` student-facing questions/exercises (`1,742` Aptitude, `67` Practice MCQs, `15` DSA Problems, `6` SQL Exercises, `6` Course Quizzes, `4` Placement Quizzes).  
**Screenshot Note:** No screenshot image file was attached to the prompt message; the three explicitly quoted Data Sufficiency examples (`Is a triangle is isosceles?`, `What is the area of a rectangle?`, `Is x divisible by 6?`) were located directly in Supabase (`apt-logical-intermediate-855`, `856`, `857`) and in the original source markdown (`data/educational-library/aptitude/logical-intermediate.md`).

---

## 1. Root Cause Discovery

Every systemic defect in the Aptitude Bank originated from **`scripts/phase2-normalize.mjs`** (original Phase 2 importer) combined with **quality issues inside the upstream AI-generated markdown source (`CSE-Aptitude-Test-Practice-Hub`)**:

1. **Single-line question parser bug:** `phase2-normalize.mjs` captured only the first line after `**Question**:`. All subsequent lines — `(1) ...` / `(2) ...` Data Sufficiency statements (`30` source questions) and `**Options**: A) ... B) ...` blocks (`50` source questions) — were silently pushed into `explanation` (`solution`).
2. **Dropped group context headers:** Every block above a question group (`**Table 1: ...**`, `**Table 2: ...**` + `**Table 3:**`, `**Bar Graph ...**`, `**Pie Chart ...**`, `**Line Graph ...**`, `**Caselet ...**`, `**Passage (Questions 51–55)**`, Cloze passages) was completely ignored. All **`299`** Data Interpretation questions and **`60`** Reading Comprehension / Cloze questions lacked the information needed to solve them.
3. **First-line-only deduplication:** Deduplicating on line 1 dropped **`10`** distinct Data Sufficiency items that shared identical generic questions (e.g. `"What is the value of x?"`) with different statements.
4. **Raw LaTeX delimiters:** **`252`** records contained raw `\( ... \)`, `\frac`, `\sqrt`, `\sqrt[3]`, `\times`, `\pm`, etc., rendered verbatim as text inside `<p>` tags.
5. **Multiline `**Answer**:` and `**Corrected**:` ignored:** Questions using `**Corrected**:` or multiline answers risked empty/incomplete answer extraction.
6. **Upstream source quality defects:** **`25`** records contained contradictory statements, negative/impossible work rates, missing required data, or explicit AI admissions (`"(adjust to YLLP)"`, `"66 not in sequence (possible typo)"`, `"Requires re-solving."`, `"Requires clarification."`).

---

## 2. Specific Quoted Examples Verified

| Record ID | Original DB Prompt | Defect Confirmed | Corrected Result |
| :--- | :--- | :--- | :--- |
| `apt-logical-intermediate-855` | `Is a triangle isosceles?` *(prompt cited `"Is a triangle is isosceles?"`)* | Statements `(1)` and `(2)` were trapped inside `explanation`; article phrasing awkward. | `Is the triangle isosceles?` + `(1) Two angles are equal.` + `(2) One side has length 5.` |
| `apt-logical-intermediate-856` | `What is the area of a rectangle?` | Statements `(1)` and `(2)` were trapped inside `explanation`. | `What is the area of the rectangle?` + `(1) Length = 6.` + `(2) Perimeter = 20.` (Verified: `2(6+W)=20 ⇒ W=4 ⇒ A=24`). |
| `apt-logical-intermediate-857` | `Is x divisible by 6?` | Statements `(1)` and `(2)` were trapped inside `explanation`; integer domain implicit. | `Is integer x divisible by 6?` + `(1) x is divisible by 2.` + `(2) x is divisible by 3.` (Verified: `gcd(2,3)=1 ⇒ lcm=6`). |

---

## 3. Defects Found by Category

| Defect Category | Count | Resolution |
| :--- | ---: | :--- |
| Data Sufficiency statements pushed into `explanation` | `20` (DB) / `30` (source) | Restored into `prompt`; rendered as separate `Statement 1` / `Statement 2` cards before reveal. |
| Critical Reasoning / Verbal MCQ options pushed into `explanation` | `50` (source) / `23` letter-only answers | Restored into `prompt`; rendered as 2-column option cards before reveal. |
| Data Interpretation tables/charts/caselets dropped | `299` DB records | Restored full Markdown tables/charts/caselets (incl. multi-table `Table 1 + Table 2` pairs) into `prompt`. |
| Reading Comprehension & Cloze passages dropped | `60` DB records | Restored full passages into `prompt`. |
| Raw LaTeX delimiters (`\(`, `\)`, `\frac`, `\sqrt`, `\sqrt[3]`, `\times`) | `252` DB records | Converted cleanly to readable Unicode math (`×`, `÷`, `±`, `√(...)`, `∛(...)`, `≤`, `≥`, `≠`). |
| Unsolvable / contradictory / AI-placeholder aptitude records | `25` DB records | Safely moved to `status = 'IN_REVIEW'` (zero deletions, zero fabrications). |
| Practice MCQ precision wording (`lpq-java-19`) | `1` | Tightened `"creating O(n) copies per append"` → `"copying up to O(n) characters per append"`. |
| Placement Quiz duplicate distractor (`quiz-os-1`) | `1` | Replaced `'FIFO'` (synonym of `'First-Come, First-Served'`) with `'Highest Response Ratio Next'`. |
| DSA Problem constraint/clarity (`lp-prob-subsets`, `lp-prob-activity-selection`) | `2` | Updated `lp-prob-subsets` constraint `0 <= nums.length <= 15` (matches hidden `n=0` test case) & clarified output format; clarified touching endpoints in `lp-prob-activity-selection`. |
| `Lesson` external links (`les-fr-java-assignments-*`) | `4` | Already `status = 'IN_REVIEW'` (not published to students); flagged `NEEDS_REVIEW`. |
| `SolutionEntry` metadata | `2,478` | `0` empty titles, `0` duplicates, `0` lang-count mismatches (`839` sit in broad `General DSA` topic bucket). |

---

## 4. Notable Additional Quality Observations (Non-Blocking)
- **Option-letter bias:** In `CSE-Aptitude-Test-Practice-Hub` Verbal Synonyms/Antonyms, **`B)`** is disproportionately the correct answer; in Launchpad's `67` original MCQs, `index 1` (`B`) is the key on `44/67` items. Documented as a future shuffling improvement (avoided modifying option order blindly to preserve historical `UserQuizAttempt` indexes).
- **DSA problem editorials:** All `15` `Problem` rows currently have `editorialMarkdown: null` in PostgreSQL (hints and complexity metadata are present).
