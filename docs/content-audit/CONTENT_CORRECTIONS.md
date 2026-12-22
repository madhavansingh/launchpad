# Launchpad — Content Corrections Log

**Backup Before Repairs:** `data/backups/content-audit-backup-20261222.json` (`5,134 KB`, gitignored)  
**Machine-Readable Full Diff Plan:** `data/backups/aptitude-repairs-plan.json` (gitignored)  
**CSV Record Audit Log:** `docs/content-audit/audit-records.csv` (`4,601` records)

---

## 1. Summary of Applied Corrections

| Target | Collection / File | Count | Nature of Change |
| :--- | :--- | ---: | :--- |
| **Aptitude source parser fix** | `scripts/phase2-normalize.mjs` | `1` script | Preserves group context (`Table`, `Bar Graph`, `Pie Chart`, `Line Graph`, `Caselet`, `Passage`, `Cloze`), consecutive multi-tables, continuation lines (`(1)/(2)`, `**Options**:`), `**Corrected**:`, multiline `**Answer**:`, Unicode math conversion, and full-prompt deduplication. |
| **Aptitude DB structural + math repairs** | Supabase `Question` (`APTITUDE_QA`, `PUBLISHED`) | `672` | Restored missing DI tables/charts/caselets (`299`), RC/Cloze passages (`60`), DS statements (`20`), MCQ options (`52` leaked), cleaned LaTeX (`252`), and applied `11` manual verified overrides (incl. `7` answer-key/proof fixes & grammar polish). |
| **Aptitude DB quarantines (safe `IN_REVIEW`)** | Supabase `Question` (`APTITUDE_QA`, `IN_REVIEW`) | `25` | Unsolvable, contradictory, or AI-gibberish records hidden from students without deleting records or fabricating answers. |
| **Practice MCQ clarity fix** | Supabase `Question` + `QuestionOption` (`lpq-java-19`) & `data/normalized/launchpad-question-bank.json` | `1` | `"creating O(n) copies per append"` → `"copying up to O(n) characters per append"`. |
| **DSA Problem constraint/clarity fixes** | Supabase `Problem` (`lp-prob-subsets`, `lp-prob-activity-selection`) | `2` | Updated `lp-prob-subsets` constraint `0 <= nums.length <= 15` and clarified subset-count output; clarified touching endpoints in `lp-prob-activity-selection`. |
| **Placement Quiz distractor fix** | `src/data/placementData.ts` (`quiz-os-1`) | `1` | Replaced duplicate distractor `'FIFO'` with `'Highest Response Ratio Next'`. |
| **Frontend rendering & token fix** | `src/components/learn/AptitudeLibrary.tsx` | `1` file | Added structured pure-JSX Data Sufficiency, Context/Table/Passage, and Option-grid rendering; fixed `--lp-accent-tint` → `--lp-accent-subtle`. |

---

## 2. Explicit Manual Override Record IDs (`11`)

- `apt-logical-basic-759` — Answer fixed: `Not sufficient` → `Each statement alone is sufficient`.
- `apt-logical-advance-659` — Answer fixed: `Not sufficient` → `Both statements together are sufficient`.
- `apt-logical-advance-661` — Answer fixed: `Both together are sufficient` → `Statement 1 alone is sufficient`.
- `apt-logical-advance-667` — Answer fixed: `Both together are sufficient` → `Not sufficient`.
- `apt-logical-intermediate-855` — Restored `(1)/(2)` statements + grammar polish (`Is the triangle isosceles?`).
- `apt-logical-intermediate-856` — Restored `(1)/(2)` statements (`What is the area of the rectangle?`).
- `apt-logical-intermediate-857` — Restored `(1)/(2)` statements (`Is integer x divisible by 6?`).
- `apt-logical-intermediate-858` — Restored `(1)/(2)` statements (`Is the integer even?`).
- `apt-verbal-advance-1511` — Answer fixed: `lain → laid` → `No error`.
- `apt-quant-advance-919` — Answer fixed: `Requires re-solving.` → `35 : 64`.
- `apt-quant-advance-967` — Proof completed & cleaned: `1560` (full inclusion-exclusion derivation).

## 3. Quarantined Record IDs (`25`, `status = 'IN_REVIEW'`)

`apt-logical-advance-590`, `apt-logical-advance-597`, `apt-logical-advance-610`, `apt-logical-advance-611`, `apt-logical-advance-612`, `apt-logical-advance-613`, `apt-logical-advance-615`, `apt-logical-advance-616`, `apt-logical-advance-617`, `apt-logical-advance-618`, `apt-logical-advance-660`, `apt-logical-advance-668`, `apt-logical-intermediate-807`, `apt-logical-intermediate-808`, `apt-logical-intermediate-809`, `apt-logical-intermediate-810`, `apt-logical-intermediate-811`, `apt-logical-intermediate-813`, `apt-logical-intermediate-814`, `apt-logical-intermediate-876`, `apt-quant-advance-896`, `apt-quant-advance-901`, `apt-quant-advance-905`, `apt-quant-advance-918`, `apt-quant-advance-928`.
