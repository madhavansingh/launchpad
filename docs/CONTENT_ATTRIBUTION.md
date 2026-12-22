# Launchpad — Licensing & Content Attribution

This document tracks provenance and licensing boundaries for code and educational content referenced by Launchpad.

---

## 1. Repository License Status

- **Current status:** **No `LICENSE` file is present in this repository.**
- Until the repository owner selects and commits an explicit open-source or proprietary license, all rights to original Launchpad source code and original platform content remain reserved.

---

## 2. Original Launchpad Content

Original Launchpad curriculum entries, UI components, design tokens, backend services, SQL sandbox exercises (`server/sqlSandbox.ts`), database schemas, and documentation are authored specifically for Launchpad.

---

## 3. Open-Licensed Educational Datasets (MIT)

The following public repositories were inspected and imported only where their MIT license permits reuse and modification (see `scripts/phase2-download.mjs` and `scripts/phase2c-download-cs.mjs`):

| Repository | License | Attribution | Notes |
| :--- | :--- | :--- | :--- |
| [rohanmistry231/CSE-Aptitude-Test-Practice-Hub](https://github.com/rohanmistry231/CSE-Aptitude-Test-Practice-Hub) | MIT | Copyright (c) 2025 `rohanmistry231` | Source for structured aptitude practice questions. |
| [yangshun/tech-interview-handbook](https://github.com/yangshun/tech-interview-handbook) | MIT | Copyright (c) 2017–Present Yangshun Tay | External redirects stripped during normalization. |
| [trekhleb/javascript-algorithms](https://github.com/trekhleb/javascript-algorithms) | MIT | Copyright (c) 2018 Oleksii Trekhleb | Reference algorithm & data-structure notes. |
| [JayrajSinh16/CS-Fundamentals-Interview](https://github.com/JayrajSinh16/CS-Fundamentals-Interview) | MIT | `JayrajSinh16` (MIT License) | Core CS fundamentals study guides. |

**Held back or rejected repositories:**
- `jwasham/coding-interview-university` (`CC-BY-SA-4.0`) — held back pending ShareAlike legal review.
- Unlicensed repositories without a `LICENSE` file or verifiable owner permission were excluded from automated open-source import.

---

## 4. Direct-Permission Maintainer Contributions (Solution Library)

The project owner reported receiving direct permission from the maintainers of the following six repositories to use **their original contributions** inside Launchpad (with attribution preserved in `ContentSource` metadata; see `scripts/friends-normalize-and-import.ts`):

| Repository | Recorded Basis | Scope Note |
| :--- | :--- | :--- |
| [shubhanshurav/Interview-Preparation-Notes](https://github.com/shubhanshurav/Interview-Preparation-Notes) | Direct owner permission | Original contributions only; **third-party PDFs/books flagged and excluded from open redistribution**. |
| [kishanrajput23/Java-DSA-Bootcamp](https://github.com/kishanrajput23/Java-DSA-Bootcamp) | Repo license + direct owner permission | Original contributions attributed in `ContentSource`. |
| [SakshamAgrwl/GFG-DSA-Problem-Solutions](https://github.com/SakshamAgrwl/GFG-DSA-Problem-Solutions) | Direct owner permission | Original solution code authored by maintainer. |
| [Arora-Sir/TUFHub](https://github.com/Arora-Sir/TUFHub) | Repo license + direct owner permission | Extension source code excluded from educational catalog. |
| [naidu199/DSA](https://github.com/naidu199/DSA) | Direct owner permission | Original DSA & SQL solutions attributed in `ContentSource`. |
| [abhiXsliet/Solved-DSA-Problems](https://github.com/abhiXsliet/Solved-DSA-Problems) | Repo license + direct owner permission | Original solutions attributed in `ContentSource`. |

> **Important boundary:** Direct permission from a repository maintainer applies strictly to that maintainer's original contributions. It does **not** grant permission to redistribute embedded third-party textbooks, PDFs, copyrighted problem statements, or commercial editorial explanations.

---

## 5. External Compiler Handoff

Problem Studio links out manually to [Programiz](https://www.programiz.com/) online compilers for C++, Java, Python, and JavaScript. Launchpad is not affiliated with Programiz and does not embed or scrape its compiler service.
