# Launchpad — Educational Content Inventory

**Audit Date:** 2026-12-22  
**Authoritative Storage:** Supabase PostgreSQL (`prisma/schema.prisma`, `58` models) + code-authored modules (`server/sqlSandbox.ts`, `src/data/curriculumLibrary.ts`, `src/data/placementData.ts`)  
**Backup Saved Before Edits:** `data/backups/content-audit-backup-20261222.json` (`5,134 KB`, gitignored)  
**Machine-Readable Record Log:** `docs/content-audit/audit-records.csv` (`4,601` rows)

---

## 1. Student-Facing Question & Exercise Collections (`1,840` Records)

| Collection | Storage / Model | Total Discovered | Total Examined | Notes |
| :--- | :--- | ---: | ---: | :--- |
| **Aptitude Bank** | PostgreSQL `Question` (`APTITUDE_QA`, bank `qb-subj-aptitude`) | `1,742` | `1,742` | Sourced from 18 MIT markdown files (`CSE-Aptitude-Test-Practice-Hub`). `58` additional source items were historically skipped during initial import (mostly duplicate headers, incl. 10 DS items). |
| **Practice MCQs** | PostgreSQL `Question` (`MCQ`, 11 subject banks) + `268` `QuestionOption` | `67` | `67` | Original Launchpad MCQs mirrored in `data/normalized/launchpad-question-bank.json`. |
| **Complete DSA Problems** | PostgreSQL `Problem` + `16` `ProblemExample` + `45` `TestCase` | `15` | `15` | Coding statements, constraints, examples, public/hidden test cases. |
| **SQL Exercises** | Code (`server/sqlSandbox.ts`, `SQL_PROBLEMS`) | `6` | `6` | Executed live in isolated `sql.js` WebAssembly sandbox. |
| **Embedded Course Quizzes** | Code (`src/data/curriculumLibrary.ts`, `SUBJECT_LIBRARY`) | `6` | `6` | Module check-your-understanding MCQs (`mcq-dsa-1`, `mcq-dsa-2`, `mcq-cpp-1`, `mcq-dbms-1`, `mcq-cs-1`, `mcq-apt-1`). |
| **Placement Prep Quizzes** | Code (`src/data/placementData.ts`, `APTITUDE_QUIZ`) | `4` | `4` | Warm-up self-check MCQs (`quiz-os-1`, `quiz-apt-1`, `quiz-sql-1`, `quiz-lr-1`). |
| **CBT Assessments** | PostgreSQL `TestTemplate` / `TestQuestion` | `0` | `0` | Schema implemented; no persisted exams currently exist. |
| **Teacher Assignments** | PostgreSQL `Assignment` | `0` | `0` | Schema implemented; no persisted assignments currently exist. |
| **Question Subtotal** | | **`1,840`** | **`1,840`** | **`Total discovered = Total examined`** |

---

## 2. Reference Content Collections (`2,761` Records — Not Standalone Questions)

| Collection | Storage / Model | Total | Audited For |
| :--- | :--- | ---: | :--- |
| **Courses & Guides (`Lesson`)** | PostgreSQL `Lesson` (`12` subjects, `256` topics) | `283` | Length (`0` `< 80` chars), truncation (`0`), embedded questions (`1` text match, prose only), external URLs (`4` `IN_REVIEW` friend-imported Java READMEs). |
| **DSA Solution Library** | PostgreSQL `SolutionEntry` (`2,928` variants, `3,403` source rows) | `2,478` | Titles (`0` blank/short), topics (`0` missing; `839` in broad `General DSA` bucket), language count parity (`0` mismatches), permissions (`0` missing), duplicate titles (`0`). Reference code only — **not** complete problem statements. |
| **Reference Subtotal** | | **`2,761`** | |

**Grand Total Records Logged in `audit-records.csv`:** **`4,601`** (`1,840` questions/exercises + `2,761` reference records).

---

## 3. Historical Student Data Baseline (Protected — Never Mutated)

| Table | Pre-Repair Count |
| :--- | ---: |
| `UserQuizAttempt` | `3` |
| `Submission` | `0` |
| `TestAttempt` | `0` |
| `TestAnswer` | `0` |
| `TestResult` | `0` |

---

## 4. Note on Historically Skipped Aptitude Source Items (`58`)

The 18 original markdown files contain `1,800` numbered questions. During the original Phase 2 import (`scripts/phase2-normalize.mjs`), `58` were skipped because deduplication compared only the **first line** of each question (e.g. dropping `10` distinct Data Sufficiency items that shared headers like `"What is the value of y?"` or `"Is x positive?"` with different `(1)/(2)` statements, plus duplicate matrix/sequence prompts). No new IDs were fabricated in this audit pass; `scripts/phase2-normalize.mjs` has been repaired to deduplicate on the full prompt including context, statements, and options.
