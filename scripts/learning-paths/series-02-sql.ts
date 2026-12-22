import type { LearningPathSeed } from './types';

export const SERIES_02_SQL: LearningPathSeed = {
  id: 'path-sql-90',
  slug: 'sql-in-90-days',
  seriesNumber: 2,
  title: 'SQL in 90 Days',
  shortTitle: 'SQL 90',
  category: 'SQL & Databases',
  badge: 'Core placement track',
  description:
    'Go from relational tables and SELECT fundamentals to joins, correlated subqueries, CTEs, window functions, normalization, indexing, and timed SQL interview assessments over 90 structured daily lessons.',
  overview:
    'Databases power almost every backend, analytics pipeline, and placement assessment. This 90-day track teaches SQL as a set-based thinking discipline—starting with relational schemas and filtering, advancing through multi-table joins, three-valued NULL logic, aggregations, CTE pipelines, and analytical window functions, and concluding with schema normalization, B+ Tree indexing, query optimization, and mock SQL rounds. Launchpad’s browser SQL Sandbox runs read-only single-statement SELECT and WITH queries on SQLite (SQL.js WASM); every lesson that explores DDL, DML writes, transactions, or engine-specific features (PostgreSQL/MySQL) notes the exact boundary clearly.',
  durationDays: 90,
  estimatedHours: 75,
  level: 'Beginner to Advanced',
  language: 'SQL',
  isDayByDay: true,
  prerequisites: [
    'No prior SQL experience required—starts from tables, rows, columns, and keys',
    'Comfort thinking with spreadsheets, filtering rows, and grouping summary metrics',
    'Curiosity to test queries interactively in Launchpad’s read-only SQL Sandbox',
  ],
  learningObjectives: [
    'Write accurate, readable SQL queries using SELECT, WHERE, DISTINCT, ORDER BY, GROUP BY, HAVING, and CASE',
    'Reason cleanly about three-valued NULL logic, INNER/OUTER/SELF joins, fan-out duplicates, and correlated subqueries',
    'Structure complex analytics using multi-step CTEs and window functions (ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD)',
    'Apply normalization (1NF–BCNF), primary/foreign keys, B+ Tree indexes, and query-plan thinking to real schemas',
  ],
  expectedOutcomes: [
    'Solve all 16 Launchpad SQL Sandbox exercises independently with verified outputs',
    'Debug silent SQL mistakes such as NULL equality traps, join row explosion, and WHERE-vs-HAVING misuse',
    'Distinguish portable ANSI SQL from SQLite, PostgreSQL, and MySQL dialect differences',
    'Complete timed SQL interview assessments covering reporting queries, analytics, and database design',
  ],
  completionCriteria: [
    'Complete all 90 daily lessons and module checkpoints across Modules 1–13',
    'Earn ACCEPTED verdicts on all 16 linked Launchpad SQL Sandbox exercises',
    'Complete the 3 timed SQL mock assessments in Module 13 with written edge-case audits',
  ],
  targetRoles: [
    'Software Development Engineer (Backend / Full-Stack)',
    'Data Analyst / Business Intelligence Intern',
    'Data Engineer Trainee',
    'Campus Placement Technical Candidate',
  ],
  targetGoals: [
    'Master relational SQL from beginner queries through analytical window functions',
    'Build interview-ready DBMS schema design, normalization, and indexing fluency',
    'Avoid dialect traps across SQLite, PostgreSQL, and MySQL',
  ],
  recommendedOrder: 2,
  featured: true,
  modules: [
    {
      id: 'lp-s02-m01',
      orderIndex: 1,
      title: 'DB Fundamentals, Tables, Rows & Columns',
      dayRange: 'Days 1–7',
      summary:
        'Understand how relational databases organize data into typed tables connected by keys, distinguish SQL statement families (DDL, DML, DQL, DCL), read ER diagrams, and learn SQLite sandbox boundaries upfront.',
      estimatedMinutes: 350,
      assessmentNote:
        'Sketch a clean 3-table schema (students, courses, enrollments) with PK/FK keys, data types, and NOT NULL constraints, and accurately classify 8 sample statements as DDL, DML, DQL, or TCL.',
      lessons: [
        {
          id: 'lp-s02-d01',
          orderIndex: 1,
          dayNumber: 1,
          title: 'What a Relational Database Actually Is (RDBMS vs Spreadsheets)',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Explain why production systems use relational databases instead of flat files or spreadsheets, focusing on integrity, concurrency, and set-based querying.',
          explanation:
            'A spreadsheet blends presentation, formulas, and raw data inside one grid, making it easy to accidentally overwrite a cell or duplicate a student’s branch name inconsistently. A Relational Database Management System (RDBMS) splits data into separate structured tables linked by unique identifiers, enforces data-type and validity constraints automatically, supports thousands of concurrent readers and writers safely, and lets you ask declarative questions in SQL ("what rows do I want?") instead of writing manual loops ("how do I scan the file?").',
          keyConcepts: [
            'Declarative paradigm: SQL states WHAT result set you want; the query optimizer picks HOW to fetch it',
            'Tables store entities (students, offers); links prevent repeating mutable facts in dozens of rows',
            'Engine guarantees: schema constraints, crash durability, indexing, and concurrent transaction safety',
            'Core open-source & enterprise engines: SQLite (embedded), PostgreSQL, MySQL, SQL Server, Oracle',
          ],
          examples: [
            {
              title: 'Inspecting One Normalized Table vs Flat Duplication',
              body: 'A relational table keeps each row focused on one student record with consistent column definitions.',
              language: 'sql',
              code: `-- Concept query against Launchpad's read-only students table
SELECT id, name, branch, cgpa
FROM students
ORDER BY id ASC;`,
              explanation:
                'Every row represents exactly one student entity, and every column holds a single atomic attribute (id, name, branch, cgpa).',
            },
          ],
          practiceTask:
            'Open any spreadsheet-style table you have seen (e.g., club registrations with columns member_name, club_name, club_president_phone). List three concrete update bugs that happen when a club changes its president’s phone number.',
          commonMistakes: [
            'Thinking SQL is a procedural programming language like C++ where you manually loop row by row',
            'Storing multiple comma-separated values (like "CSE,AI") inside one cell instead of separate rows',
            'Confusing the database engine (PostgreSQL/SQLite) with the language (SQL) used to query it',
          ],
          quickRevision: [
            'What does it mean to say SQL is a declarative language?',
            'Name three problems spreadsheets hit when used by multiple concurrent users.',
            'How does SQLite differ in deployment role from PostgreSQL or MySQL?',
          ],
          completionTask:
            'Write down three spreadsheet anomalies (insert, update, delete) in your SQL notes to motivate relational tables.',
          sandboxNote:
            'Launchpad’s SQL Sandbox runs an isolated, read-only SQLite (SQL.js WASM) engine supporting single-statement SELECT and WITH queries only—perfect for practicing DQL safely in your browser.',
          refLessonId: 'csf-dbms-sql-vs-nosql',
          resources: [
            { type: 'lesson', label: 'SQL Vs NoSQL', refId: 'csf-dbms-sql-vs-nosql' },
          ],
        },
        {
          id: 'lp-s02-d02',
          orderIndex: 2,
          dayNumber: 2,
          title: 'Tables, Rows, Columns & Relational Terminology',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Map everyday terms (table, row, column) to formal relational terms (relation, tuple, attribute) and recognize unordered-set semantics.',
          explanation:
            'In relational theory, a table is called a relation, a row is a tuple, a column is an attribute, and the set of permitted values for a column is its domain. Crucially, rows in a relational table have NO guaranteed physical display order! Even if you inserted Asha first and Rohan second, a future query without ORDER BY may return Rohan before Asha after index scans, vacuuming, or parallel workers run. Always treat query outputs without ORDER BY as an unordered multiset of rows.',
          keyConcepts: [
            'Vocabulary map: table = relation, row = tuple, column = attribute, row count = cardinality, column count = degree',
            'A relational schema lists table name plus column names and domains: students(id, name, branch, cgpa)',
            'Rows have NO intrinsic order—never rely on insertion order without an explicit ORDER BY clause',
            'Column names should use consistent snake_case nouns (student_id, created_at) for readable queries',
          ],
          examples: [
            {
              title: 'Reading a Relational Schema Specification',
              body: 'Inspect the exact schema signature used across Launchpad SQL exercises.',
              language: 'sql',
              code: `-- Schema: students(id INT, name TEXT, branch TEXT, cgpa REAL)
--         offers(id INT, student_id INT, company TEXT, package_lpa REAL)

-- Safe habit: request deterministic ordering explicitly
SELECT id, name, branch
FROM students
ORDER BY id ASC;`,
              explanation:
                'Cardinality equals the number of rows returned; degree equals 3 columns (id, name, branch). Adding ORDER BY id ASC makes output deterministic across engines.',
            },
          ],
          practiceTask:
            'For the schema offers(id, student_id, company, package_lpa) with 6 rows, identify its degree, cardinality, domain of package_lpa, and write a SELECT that explicitly orders rows by id.',
          commonMistakes: [
            'Swapping degree (number of columns) and cardinality (number of rows) in DBMS quizzes',
            'Assuming SELECT * FROM students always returns rows in insertion order',
            'Choosing ambiguous column names like "value" or "data" instead of descriptive nouns like "package_lpa"',
          ],
          quickRevision: [
            'Define relation, tuple, attribute, degree, and cardinality in one sentence each.',
            'Why is row order NOT guaranteed without ORDER BY?',
            'What is the degree of students(id, name, branch, cgpa)?',
          ],
          completionTask:
            'Record the relational vocabulary translation table and verify degree vs cardinality on two sample schemas.',
          refLessonId: 'csf-dbms-basic-sql-queries',
          resources: [
            { type: 'lesson', label: 'Basic SQL Queries', refId: 'csf-dbms-basic-sql-queries' },
          ],
        },
        {
          id: 'lp-s02-d03',
          orderIndex: 3,
          dayNumber: 3,
          title: 'Data Types Across SQLite, PostgreSQL & MySQL',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Pick accurate column types for integers, exact decimals (money!), text, booleans, and timestamps while understanding SQLite type affinity.',
          explanation:
            'Choosing the right column type prevents silent precision loss and storage bloat. Never store currency or exact GPA/salary thresholds in approximate floating-point types (FLOAT/REAL) in production financial ledgers—use exact DECIMAL(10, 2) or NUMERIC(10, 2) in PostgreSQL/MySQL (or integer minor units like cents/paise). Dates belong in ISO-8601 format (YYYY-MM-DD) so alphabetical and chronological ordering match identically. Unlike strict engines (PostgreSQL/MySQL), SQLite uses dynamic type affinity—meaning column declarations guide storage rather than rejecting mismatched strings in untyped tables unless STRICT tables are enabled.',
          keyConcepts: [
            'Use INT/BIGINT for IDs and counts; DECIMAL/NUMERIC(p, s) for exact money; avoid FLOAT for currency',
            'Use ISO-8601 strings (YYYY-MM-DD HH:MM:SS) in SQLite or native DATE/TIMESTAMPTZ in PostgreSQL',
            'PostgreSQL has native BOOLEAN; MySQL maps BOOLEAN to TINYINT(1); SQLite stores 0 and 1 integers',
            'VARCHAR(n) bounds length in Postgres/MySQL; TEXT is idiomatic and fast in Postgres and SQLite',
          ],
          examples: [
            {
              title: 'DDL Column Type Blueprint (Reference Example)',
              body: 'Compare exact numeric, text, and date types in a standard placement schema.',
              language: 'sql',
              code: `-- Reference DDL (PostgreSQL / MySQL style; NOT runnable in read-only sandbox)
CREATE TABLE placement_offers (
    offer_id      INT PRIMARY KEY,
    student_id    INT NOT NULL,
    company_name  VARCHAR(120) NOT NULL,
    package_lpa   DECIMAL(6, 2) NOT NULL, -- Exact precision, avoids float rounding bugs
    is_accepted   BOOLEAN NOT NULL DEFAULT FALSE,
    offered_date  DATE NOT NULL           -- ISO-8601 YYYY-MM-DD
);`,
              explanation:
                'DECIMAL(6, 2) holds up to 9999.99 with zero binary floating-point drift (unlike REAL/FLOAT where 0.1 + 0.2 != 0.3 exactly).',
            },
          ],
          practiceTask:
            'Choose exact column types (for PostgreSQL AND SQLite equivalents) for an e-commerce orders table containing order_id, customer_email, total_amount_rupees, status, paid_flag, and created_at.',
          commonMistakes: [
            'Using FLOAT/DOUBLE for money or financial balances instead of DECIMAL/NUMERIC',
            'Storing dates as "DD/MM/YYYY" text strings, which breaks chronological sorting ("02/01/2026" sorts before "15/12/2025"!)',
            'Storing phone numbers or ZIP codes as INT, silently stripping leading zeros and overflowing 10-digit numbers',
          ],
          quickRevision: [
            'Why should phone numbers and postal codes be stored as TEXT/VARCHAR instead of INT?',
            'Why does YYYY-MM-DD sort identically as text and as a calendar date?',
            'How does SQLite handle BOOLEAN values compared to PostgreSQL?',
          ],
          completionTask:
            'Complete your 6-column PostgreSQL vs SQLite type mapping table for the orders table.',
          sandboxNote:
            'CREATE TABLE and other DDL write statements are blocked in Launchpad’s read-only SQL Sandbox. Study DDL syntax here and run it locally in SQLite/PostgreSQL if desired.',
        },
        {
          id: 'lp-s02-d04',
          orderIndex: 4,
          dayNumber: 4,
          title: 'Primary Keys, Foreign Keys & Constraints',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Enforce entity uniqueness and referential integrity declaratively using PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, and CHECK constraints.',
          explanation:
            'Application validation alone cannot protect a database from bugs, ad-hoc scripts, or concurrent inserts—constraints enforce invariants directly inside the engine. A PRIMARY KEY uniquely identifies every row (implicitly UNIQUE + NOT NULL). A FOREIGN KEY guarantees every child reference (like offers.student_id) points to a real parent row (students.id), preventing orphan records. UNIQUE blocks duplicate emails or roll numbers, NOT NULL prevents missing required fields, and CHECK validates domain ranges like cgpa BETWEEN 0.0 AND 10.0.',
          keyConcepts: [
            'PRIMARY KEY = UNIQUE + NOT NULL (one per table; may be single-column or composite)',
            'FOREIGN KEY enforces referential integrity so child rows cannot reference non-existent parent IDs',
            'ON DELETE CASCADE deletes children automatically; ON DELETE RESTRICT/NO ACTION blocks orphan creation',
            'SQLite note: foreign key enforcement is OFF by default per connection unless PRAGMA foreign_keys = ON',
          ],
          examples: [
            {
              title: 'Parent–Child Referential Integrity Definition',
              body: 'Prevent orphan offer rows and out-of-range CGPA values directly in the schema.',
              language: 'sql',
              code: `-- Reference DDL (PostgreSQL / MySQL / SQLite with foreign_keys = ON)
CREATE TABLE students (
    id      INT PRIMARY KEY,
    roll_no VARCHAR(20) NOT NULL UNIQUE,
    name    TEXT NOT NULL,
    cgpa    DECIMAL(4, 2) CHECK (cgpa >= 0.0 AND cgpa <= 10.0)
);

CREATE TABLE offers (
    id          INT PRIMARY KEY,
    student_id  INT NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
    company     TEXT NOT NULL,
    package_lpa DECIMAL(6, 2) CHECK (package_lpa > 0)
);`,
              explanation:
                'With ON DELETE RESTRICT, the database rejects deleting a student who still owns offer rows—forcing explicit cleanup instead of leaving silent dangling IDs.',
            },
          ],
          practiceTask:
            'Design a many-to-many enrollments(student_id, course_id, enrolled_on) table linking students and courses. Choose its composite PRIMARY KEY and list two invalid rows your constraints automatically block.',
          commonMistakes: [
            'Using mutable values like email or full name as a PRIMARY KEY instead of a stable surrogate ID',
            'Assuming SQLite enforces FOREIGN KEY constraints automatically without enabling PRAGMA foreign_keys = ON',
            'Applying ON DELETE CASCADE casually to financial/audit tables and accidentally wiping historical records',
          ],
          quickRevision: [
            'What two constraints are automatically bundled inside PRIMARY KEY?',
            'Compare ON DELETE CASCADE, ON DELETE SET NULL, and ON DELETE RESTRICT.',
            'What important quirk does SQLite have regarding FOREIGN KEY enforcement?',
          ],
          completionTask:
            'Write out the enrollments composite-key DDL and name the two illegal inserts it prevents.',
          sandboxNote:
            'DDL constraints and PRAGMA commands are intentionally disabled in Launchpad’s read-only SQL Sandbox (no schema modifications allowed).',
          refLessonId: 'csf-dbms-database-keys',
          resources: [
            { type: 'lesson', label: 'Database Keys', refId: 'csf-dbms-database-keys' },
          ],
        },
        {
          id: 'lp-s02-d05',
          orderIndex: 5,
          dayNumber: 5,
          title: 'SQL Sub-Languages: DDL, DML, DQL, DCL & TCL',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Classify every SQL keyword into its proper sub-language and remember safe DELETE/UPDATE habits.',
          explanation:
            'SQL commands group cleanly into five sub-languages frequently asked in campus and backend interviews. DDL (Data Definition Language: CREATE, ALTER, DROP, TRUNCATE) modifies schema structure and auto-commits in several engines like MySQL. DML (Data Manipulation Language: INSERT, UPDATE, DELETE) alters rows inside tables. DQL (Data Query Language: SELECT / WITH) reads data without mutating state. DCL (GRANT, REVOKE) controls permissions, and TCL (BEGIN, COMMIT, ROLLBACK, SAVEPOINT) groups changes into atomic transactions.',
          keyConcepts: [
            'DDL: CREATE, ALTER, DROP, TRUNCATE (structure/table resets)',
            'DML: INSERT, UPDATE, DELETE (row mutations—always double-check WHERE before running!)',
            'DQL: SELECT and WITH (read-only querying—the exact allowlist of Launchpad’s SQL Sandbox)',
            'DCL: GRANT, REVOKE | TCL: BEGIN, COMMIT, ROLLBACK, SAVEPOINT',
          ],
          examples: [
            {
              title: 'Safe UPDATE / DELETE Pattern Using a SELECT Preview',
              body: 'Always preview the exact affected rows with SELECT before executing any mutating DML.',
              language: 'sql',
              code: `-- Step 1 (DQL — safe in sandbox): inspect target rows first
SELECT id, name, branch, cgpa
FROM students
WHERE id = 4;

-- Step 2 (DML — reference only, blocked in read-only sandbox):
-- BEGIN;
-- UPDATE students SET cgpa = 8.1 WHERE id = 4;
-- COMMIT; -- or ROLLBACK if row count looks wrong!`,
              explanation:
                'Wrapping production DML in BEGIN ... COMMIT after verifying row count via SELECT prevents the catastrophic missing-WHERE UPDATE bug.',
            },
          ],
          practiceTask:
            'Classify these 10 statements into DDL, DML, DQL, DCL, or TCL: ALTER TABLE, SELECT, TRUNCATE, DELETE, GRANT, ROLLBACK, WITH ... SELECT, CREATE INDEX, INSERT, DROP TABLE. Explain the key difference between DELETE, TRUNCATE, and DROP.',
          commonMistakes: [
            'Running UPDATE or DELETE without a WHERE clause, modifying or wiping every row in the table',
            'Confusing TRUNCATE (DDL, wipes all rows fast, cannot take WHERE) with DELETE (DML, row-by-row with optional WHERE) and DROP (removes table schema itself)',
            'Assuming DDL statements roll back identically across all engines (MySQL auto-commits DDL; PostgreSQL supports transactional DDL)',
          ],
          quickRevision: [
            'Compare DELETE, TRUNCATE, and DROP across sub-language, WHERE support, and schema removal.',
            'Which single SQL sub-language is permitted inside Launchpad’s SQL Sandbox?',
            'What TCL command undoes uncommitted DML changes inside a transaction?',
          ],
          completionTask:
            'Verify all 10 statement classifications and record the DELETE vs TRUNCATE vs DROP comparison table.',
          sandboxNote:
            'Launchpad’s SQL Sandbox strictly permits single-statement DQL (`SELECT` / `WITH`). All DDL, DML (`INSERT`/`UPDATE`/`DELETE`), DCL, and TCL statements are blocked for safety.',
        },
        {
          id: 'lp-s02-d06',
          orderIndex: 6,
          dayNumber: 6,
          title: 'ER Diagrams & Mapping 1:1, 1:N, and M:N Relationships',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Translate real-world business rules from an ER diagram straight into properly placed foreign keys and junction tables.',
          explanation:
            'Before writing a single CREATE TABLE, sketch entities (nouns) and cardinalities (relationships): 1:1, 1:N, or M:N. The placement rule is completely mechanical: in a 1:N relationship (one Department has many Students), place the foreign key on the MANY side (students.department_id -> departments.id). In an M:N relationship (a Student enrolls in many Courses; a Course has many Students), neither table alone can hold multiple IDs cleanly—always introduce a junction/bridge table (enrollments) carrying two foreign keys pointing to both parents.',
          keyConcepts: [
            '1:N rule: put the foreign key on the "MANY" side table (never comma-separated IDs on the "ONE" side)',
            'M:N rule: create a junction table holding (parent_a_id, parent_b_id) plus relationship attributes (e.g., grade)',
            '1:1 rule: put FK + UNIQUE on the dependent side (e.g., user_profiles.user_id UNIQUE)',
            'Relationship attributes (like enrolled_at or salary_offered) live on the junction table or child row',
          ],
          examples: [
            {
              title: 'Querying an M:N Junction Pattern (Concept)',
              body: 'A junction table cleanly connects students and clubs with extra metadata like role.',
              language: 'sql',
              code: `-- Schema: students(id, name) | clubs(id, title)
--         memberships(student_id, club_id, role, joined_on)  -- M:N bridge
-- Reference DDL:
-- PRIMARY KEY (student_id, club_id) prevents joining the same club twice

-- Concept lookup of a junction row
SELECT s.name, o.company, o.package_lpa
FROM students s
INNER JOIN offers o ON s.id = o.student_id
ORDER BY s.name ASC;`,
              explanation:
                'Even offers behaves like a 1:N relationship from students (one student can receive multiple placement offers; each offer belongs to one student).',
            },
          ],
          practiceTask:
            'Sketch a 4-table ER diagram (text boxes and arrows) for a campus placement portal covering companies, job_drives, students, and applications (with status and applied_at). Label every 1:N and M:N edge and mark where each FK lives.',
          commonMistakes: [
            'Putting course_ids VARCHAR(200) inside students instead of creating an M:N junction table',
            'Placing the foreign key on the "ONE" side of a 1:N relationship, limiting it to a single child',
            'Omitting a composite UNIQUE/PRIMARY KEY on a junction table, allowing duplicate enrollments',
          ],
          quickRevision: [
            'In a 1:N relationship between departments and students, which table holds the foreign key?',
            'Why do M:N relationships always require an extra bridge/junction table?',
            'Where should an attribute like "enrollment_grade" live: students, courses, or enrollments?',
          ],
          completionTask:
            'Finish your 4-table campus placement ER sketch with PK, FK, and cardinality labels on every arrow.',
          refLessonId: 'csf-dbms-er-diagrams',
          resources: [
            { type: 'lesson', label: 'ER Diagrams', refId: 'csf-dbms-er-diagrams' },
          ],
        },
        {
          id: 'lp-s02-d07',
          orderIndex: 7,
          dayNumber: 7,
          title: 'Logical SQL Execution Order & Week 1 Review',
          lessonType: 'REVISION',
          estimatedMinutes: 50,
          objective:
            'Memorize the true logical execution pipeline of a SQL SELECT statement so future WHERE, GROUP BY, alias, and window bugs vanish immediately.',
          explanation:
            'Although you WRITE `SELECT` first and `FROM` second, the database logically evaluates clauses in a totally different order: (1) FROM & JOIN, (2) WHERE, (3) GROUP BY, (4) HAVING, (5) Window functions, (6) SELECT (aliases created here!), (7) DISTINCT, (8) ORDER BY, and (9) LIMIT / OFFSET. That single mental model explains almost every confusing SQL error: why you cannot reference a SELECT column alias inside WHERE (SELECT has not run yet!), why WHERE cannot filter aggregates (GROUP BY has not run yet!), and why ORDER BY CAN use aliases (SELECT already ran!).',
          keyConcepts: [
            'Logical order: FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT',
            'Written order puts SELECT at the top, causing beginners to assume aliases exist inside WHERE',
            'SQLite/MySQL sometimes tolerate aliases in GROUP BY/HAVING as non-standard extensions—PostgreSQL rejects them!',
            'Week 1 synthesis: relational model, unordered sets, data types, PK/FK constraints, DDL/DML/DQL, ER mapping, execution order',
          ],
          examples: [
            {
              title: 'Annotating Logical Evaluation Order on One Query',
              body: 'Read clauses in numbered order 1 -> 6 instead of top-to-bottom.',
              language: 'sql',
              code: `SELECT branch, COUNT(*) AS cnt      -- (4) project + create alias cnt
FROM students                       -- (1) load table
WHERE branch IS NOT NULL            -- (2) filter raw rows
GROUP BY branch                     -- (3) collapse into groups
ORDER BY cnt DESC, branch ASC       -- (5) sort (cnt alias is NOW in scope!)
LIMIT 3;                            -- (6) keep top 3 rows`,
              explanation:
                'Checking step numbers immediately confirms cnt is valid inside ORDER BY (step 5 > step 4), while referencing cnt inside WHERE (step 2 < step 4) fails on standard SQL engines.',
            },
          ],
          practiceTask:
            'Write the logical execution order (1–8) from memory without peeking, then predict which clause causes an error when writing `SELECT name, cgpa * 10 AS pct FROM students WHERE pct >= 85;`. Fix the query cleanly.',
          commonMistakes: [
            'Assuming SQL executes top-to-bottom starting with SELECT',
            'Relying on SQLite’s lenient alias handling in WHERE/HAVING and hitting syntax errors in PostgreSQL interviews',
            'Confusing LIMIT placement (always runs AFTER ORDER BY, never before)',
          ],
          quickRevision: [
            'Recite the logical SQL clause order from FROM through LIMIT.',
            'Why does WHERE fail to see a column alias defined in SELECT?',
            'Does LIMIT run before or after ORDER BY?',
          ],
          completionTask:
            'Write your Week 1 cheat sheet featuring the 8-step logical execution order and PK/FK rules.',
          sandboxNote:
            'Although SQLite occasionally permits non-standard alias tricks, stick to standard ANSI SQL scoping so your queries work identically on PostgreSQL, MySQL, and interviews.',
        },
      ],
    },
    {
      id: 'lp-s02-m02',
      orderIndex: 2,
      title: 'SELECT, WHERE, DISTINCT & ORDER BY',
      dayRange: 'Days 8–14',
      summary:
        'Start running live queries inside Launchpad’s SQL Sandbox! Master explicit column projection, WHERE filtering, DISTINCT deduplication, multi-column ORDER BY with tie-breakers, LIMIT/OFFSET pagination, and solve your first two sandbox exercises.',
      estimatedMinutes: 350,
      assessmentNote:
        'Earn ACCEPTED verdicts on Unique Active Branches (`sql-distinct-order`) and High-Performing Students (`sql-high-cgpa`) in Launchpad’s SQL Sandbox.',
      lessons: [
        {
          id: 'lp-s02-d08',
          orderIndex: 1,
          dayNumber: 8,
          title: 'SELECT Projection, Expressions & Avoiding SELECT *',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Project explicit columns and computed expressions while understanding why SELECT * hurts production performance and maintainability.',
          explanation:
            'SELECT controls the shape (columns) of your output table. While SELECT * is convenient for quick schema exploration (`LIMIT 10`), production queries should always name explicit columns: it cuts network payload size, protects callers when new columns are added later, and unlocks covering-index optimizations where the database never even reads the main table heap. You can also compute derived columns inline—such as `cgpa * 10 AS percentage` or concatenating names—right inside the projection list.',
          keyConcepts: [
            'Prefer explicit column lists over SELECT * in production code, views, and graded submissions',
            'Use computed expressions carefully—integer division (7 / 2 = 3 in SQLite/Postgres!) truncates without decimals',
            'Multiply by 1.0 or CAST(... AS REAL) when dividing integers that need fractional precision',
            'Use single quotes \'CSE\' for string literals; double quotes are for identifiers in ANSI SQL/PostgreSQL',
          ],
          examples: [
            {
              title: 'Explicit Projection & Computed Percentage Column',
              body: 'Project only needed columns plus an exact derived metric.',
              language: 'sql',
              code: `SELECT name,
       branch,
       cgpa,
       ROUND(cgpa * 9.5, 2) AS approx_pct
FROM students
ORDER BY name ASC;`,
              explanation:
                'Naming the four output columns makes the result contract self-documenting and matches automated grading column expectations.',
            },
          ],
          practiceTask:
            'In Launchpad’s SQL Sandbox, open High-Performing Students and practice selecting just `name` and `cgpa`, plus an expression column `ROUND(10.0 - cgpa, 2) AS gap_to_ten` before checking the final problem prompt.',
          commonMistakes: [
            'Using double quotes "CSE" for string values (works by accident in lenient SQLite/MySQL modes, fails in PostgreSQL!)',
            'Leaving SELECT * inside graded queries that expect exact column lists',
            'Integer division truncation: writing `score / 100` instead of `score * 1.0 / 100`',
          ],
          quickRevision: [
            'Give two reasons to prefer explicit column lists over SELECT *.',
            'What quotes delimit string literals in standard ANSI SQL?',
            'What does 5 / 2 evaluate to in SQLite and PostgreSQL?',
          ],
          completionTask:
            'Run your explicit projection + computed column query inside Launchpad’s SQL Sandbox and observe column order.',
          sandboxNote:
            'Supported fully in Launchpad’s SQL Sandbox (SQLite). Avoid double-quoted string literals so queries stay PostgreSQL-portable.',
        },
        {
          id: 'lp-s02-d09',
          orderIndex: 2,
          dayNumber: 9,
          title: 'Filtering Rows With WHERE & Comparison Operators',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Filter base rows accurately using =, <>, !=, <, <=, >, >= and understand exact string and floating-point comparisons.',
          explanation:
            'WHERE acts as a row-by-row gatekeeper right after FROM/JOIN: only rows where the predicate evaluates to TRUE advance downstream (rows evaluating to FALSE or UNKNOWN/NULL are silently dropped!). Standard SQL uses single `=` for equality (never `==`!), and `<>` or `!=` for inequality (`<>` is strictly ANSI standard). Pay sharp attention to boundary wording: "at least 8.5" means `>= 8.5`, while "strictly greater than 8.5" means `> 8.5`.',
          keyConcepts: [
            'Equality uses single `=` (not `==`); ANSI inequality is `<>` (`!=` also widely supported)',
            'WHERE drops BOTH FALSE and UNKNOWN (NULL) results—only TRUE rows survive',
            'String comparisons depend on collation: PostgreSQL/SQLite are case-sensitive by default; MySQL default often is not',
            'Always read boundary phrasing carefully: "at least" (>=), "at most" (<=), "exceeds" (>)',
          ],
          examples: [
            {
              title: 'Exact Boundary Filtering on Numeric & Text Columns',
              body: 'Keep only CSE students meeting a minimum CGPA threshold.',
              language: 'sql',
              code: `SELECT name, branch, cgpa
FROM students
WHERE branch = 'CSE'
  AND cgpa >= 8.5;`,
              explanation:
                'Both predicates must evaluate to TRUE for a row to pass. Rows with cgpa = 8.5 are included thanks to >=.',
            },
          ],
          practiceTask:
            'Write three WHERE clauses mentally (then test in sandbox) against students(id, name, branch, cgpa): (a) all non-IT students (`<>`), (b) students with cgpa strictly above 8.7, (c) students with cgpa at most 8.2.',
          commonMistakes: [
            'Writing `==` like C++/JavaScript instead of single `=` (syntax error in SQL)',
            'Using `>` when the prompt says "at least" (drops exact boundary rows like 8.5)',
            'Forgetting case sensitivity in SQLite/PostgreSQL (`branch = \'cse\'` returns zero rows when stored as `\'CSE\'`)',
          ],
          quickRevision: [
            'In SQL, which truth values pass a WHERE filter: TRUE, FALSE, or UNKNOWN?',
            'What is the ANSI-standard "not equal" operator?',
            'How does `branch = \'cse\'` behave in SQLite/PostgreSQL vs default MySQL collation?',
          ],
          completionTask:
            'Verify all three boundary filters in Launchpad’s SQL Sandbox and note the exact row counts.',
        },
        {
          id: 'lp-s02-d10',
          orderIndex: 3,
          dayNumber: 10,
          title: 'Combining Conditions: AND, OR & Parentheses Precedence',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Prevent silent logic bugs in compound WHERE clauses by always parenthesizing mixed AND/OR predicates.',
          explanation:
            'In SQL boolean logic, `AND` binds tighter than `OR`—exactly like multiplication binds tighter than addition! Writing `WHERE branch = \'CSE\' OR branch = \'ECE\' AND cgpa >= 8.5` does NOT fetch high-CGPA students from CSE or ECE; the database parses it as `branch = \'CSE\' OR (branch = \'ECE\' AND cgpa >= 8.5)`, accidentally letting EVERY low-CGPA CSE student slip through! Whenever a WHERE clause mixes AND and OR, wrap the OR group explicitly in parentheses to make intent unmistakable.',
          keyConcepts: [
            'Operator precedence: NOT > AND > OR (always use explicit parentheses when mixing AND with OR!)',
            'De Morgan’s Law: NOT (A OR B) equals (NOT A) AND (NOT B)',
            'Prefer `branch IN (\'CSE\', \'ECE\')` over chained `OR` equality checks for cleaner readability',
            'Short-circuit evaluation order is NOT guaranteed by SQL query optimizers',
          ],
          examples: [
            {
              title: 'Parenthesizing Mixed AND / OR Filters Safely',
              body: 'Prevent unintended precedence leaks when combining branch choices with a CGPA floor.',
              language: 'sql',
              code: `-- Correct: parenthesize the OR group (or even better, use IN)
SELECT name, branch, cgpa
FROM students
WHERE (branch = 'CSE' OR branch = 'ECE')
  AND cgpa >= 8.5
ORDER BY cgpa DESC;

-- Cleaner equivalent:
SELECT name, branch, cgpa
FROM students
WHERE branch IN ('CSE', 'ECE')
  AND cgpa >= 8.5
ORDER BY cgpa DESC;`,
              explanation:
                'Both queries evaluate the branch filter as one unit before requiring cgpa >= 8.5. Using IN makes future branch additions effortless.',
            },
          ],
          practiceTask:
            'Compare the output of `WHERE branch = \'CSE\' OR branch = \'ECE\' AND cgpa >= 8.5` against the parenthesized version on students(id,name,branch,cgpa) mentally—especially checking Kiran/Meera/Rohan—then test both in the sandbox.',
          commonMistakes: [
            'Omitting parentheses around OR conditions combined with AND',
            'Writing `WHERE cgpa >= 8.0 OR cgpa <= 9.0` (always TRUE!) when intending an interval (`AND`)',
            'Assuming `WHERE denom <> 0 AND num / denom > 1` always short-circuits (use CASE WHEN in production engines!)',
          ],
          quickRevision: [
            'Which operator binds tighter in SQL: AND or OR?',
            'Rewrite `NOT (branch = \'CSE\' OR branch = \'IT\')` using AND.',
            'Why is `WHERE branch IN (\'CSE\', \'ECE\')` less bug-prone than `OR`?',
          ],
          completionTask:
            'Run both unparenthesized and parenthesized queries in the sandbox and document the extra row(s) leaked without parentheses.',
        },
        {
          id: 'lp-s02-d11',
          orderIndex: 4,
          dayNumber: 11,
          title: 'Eliminating Duplicates With DISTINCT (Sandbox Practice)',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective:
            'Apply DISTINCT across single or multiple columns accurately and solve Launchpad’s Unique Active Branches exercise.',
          explanation:
            'SELECT returns a multiset (bag) of rows—duplicates are kept unless you ask to remove them. Adding `DISTINCT` right after `SELECT` deduplicates based on the ENTIRE projected row tuple (`SELECT DISTINCT a, b` deduplicates `(a, b)` pairs, NOT column `a` alone!). Remember also that DISTINCT treats all NULLs as equal to one another inside deduplication (emitting one NULL representative), and remember it carries a sort/hash cost—never slap DISTINCT on a broken JOIN just to hide duplicate fan-out bugs you did not diagnose!',
          keyConcepts: [
            'DISTINCT applies to the entire SELECT row tuple—there is no "per-single-column" syntax inside SELECT a, DISTINCT b',
            'DISTINCT considers two NULL values identical (collapses multiple NULLs into a single row)',
            'Runs AFTER SELECT (before ORDER BY), so ORDER BY columns must appear in SELECT when DISTINCT is used',
            'PostgreSQL offers `DISTINCT ON (col)` for "first row per group", though window functions (ROW_NUMBER) are portable',
          ],
          examples: [
            {
              title: 'Unique Sorted Branches Query',
              body: 'Remove duplicate branch labels and sort alphabetically.',
              language: 'sql',
              code: `SELECT DISTINCT branch
FROM students
ORDER BY branch ASC;`,
              explanation:
                'Even if CSE appears three times in students, DISTINCT emits CSE once before ORDER BY sorts alphabetically.',
            },
          ],
          practiceTask:
            'Solve Unique Active Branches (`sql-distinct-order`) in Launchpad’s SQL Sandbox. Then test what happens conceptually when projecting `SELECT DISTINCT branch, name FROM students` (returns every unique pair!).',
          commonMistakes: [
            'Writing `SELECT name, DISTINCT branch` (invalid SQL syntax—DISTINCT must immediately follow SELECT)',
            'Adding DISTINCT blindly to cover up a missing JOIN key condition instead of fixing the join',
            'Sorting by a non-selected column alongside DISTINCT (rejected by PostgreSQL/ANSI SQL)',
          ],
          quickRevision: [
            'Does `SELECT DISTINCT branch, cgpa` deduplicate by branch alone or by the (branch, cgpa) pair?',
            'How does DISTINCT treat multiple NULL rows?',
            'Why is slapping DISTINCT onto a slow buggy JOIN a dangerous habit?',
          ],
          completionTask:
            'Achieve ACCEPTED on Unique Active Branches (`sql-distinct-order`) in Launchpad’s SQL Sandbox.',
          sandboxNote:
            'Supported fully in Launchpad’s SQL Sandbox. Note that PostgreSQL’s `DISTINCT ON (...)` extension is NOT supported in SQLite—use `ROW_NUMBER()` instead for portability.',
          resources: [
            { type: 'sql', label: 'Unique Active Branches', refId: 'sql-distinct-order' },
          ],
        },
        {
          id: 'lp-s02-d12',
          orderIndex: 5,
          dayNumber: 12,
          title: 'Multi-Column ORDER BY & Deterministic Tie-Breaking',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective:
            'Sort result sets across multiple columns with independent ASC/DESC directions and understand NULL sort placement differences across engines.',
          explanation:
            'ORDER BY turns an unordered result set into a predictable sequence. Each column gets its own independent direction (`ASC` default, `DESC` descending)—writing `ORDER BY score DESC, name ASC` sorts highest scores first and breaks equal-score ties alphabetically A–Z! Watch out for engine differences on NULL placement: SQLite and MySQL treat NULLs as smallest (first in ASC, last in DESC), whereas PostgreSQL and Oracle treat NULLs as largest (last in ASC, first in DESC). Adding explicit `NULLS FIRST` or `NULLS LAST` (supported in modern SQLite 3.30+ and PostgreSQL, not classic MySQL) removes all ambiguity.',
          keyConcepts: [
            'Direction applies per column: `ORDER BY a, b DESC` means `a ASC, b DESC`—never both DESC!',
            'Always include a unique tie-breaker (like `id ASC`) when deterministic pagination matters',
            'NULL sorting differs across engines: SQLite/MySQL put NULL first on ASC; PostgreSQL puts NULL last on ASC',
            'Avoid positional `ORDER BY 2 DESC` in production queries—column names resist reordering bugs',
          ],
          examples: [
            {
              title: 'Multi-Key Sort With Explicit Tie-Breaker',
              body: 'Order branches alphabetically while ranking highest CGPA first inside each branch.',
              language: 'sql',
              code: `SELECT name, branch, cgpa
FROM students
ORDER BY branch ASC, cgpa DESC, id ASC;`,
              explanation:
                'Only rows sharing the exact same branch fall through to cgpa DESC, and only exact CGPA ties fall through to id ASC—guaranteeing repeatable ordering.',
            },
          ],
          practiceTask:
            'Run the query above inside High-Performing Students sandbox table, then flip directions (`branch DESC, cgpa ASC`) and check how Asha, Meera, and Dev swap places inside CSE.',
          commonMistakes: [
            'Writing `ORDER BY cgpa, name DESC` thinking both columns sort descending (cgpa actually stays ASC!)',
            'Using `ORDER BY` without a unique tie-breaker during paginated UI queries, causing rows to duplicate or disappear across pages',
            'Assuming NULL sorts identically in SQLite and PostgreSQL',
          ],
          quickRevision: [
            'In `ORDER BY a, b DESC`, what sort direction applies to column `a`?',
            'Where do NULL values sort by default under ASC in SQLite vs PostgreSQL?',
            'Why should you avoid `ORDER BY 1, 2` in maintainable SQL?',
          ],
          completionTask:
            'Verify multi-column sorting in the sandbox and record the NULL ordering difference between SQLite and PostgreSQL.',
          sandboxNote:
            'SQLite defaults to NULLS FIRST for ASC and NULLS LAST for DESC. PostgreSQL defaults to the opposite (NULLS LAST for ASC).',
        },
        {
          id: 'lp-s02-d13',
          orderIndex: 6,
          dayNumber: 13,
          title: 'High-Performing Students: Combining SELECT, WHERE & ORDER BY',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective:
            'Compose a complete single-table DQL query combining column projection, numeric filtering, and descending sorting cleanly.',
          explanation:
            'Today brings Days 8–12 together on a real graded problem. Read every requirement word-for-word as a checklist: exact projected column names and order (`name, cgpa`), exact filter predicate (`cgpa >= 8.5`), and exact sort directive (`ORDER BY cgpa DESC`). Notice that `branch` is used neither in the SELECT list nor the WHERE clause—keeping your output strictly aligned with the prompt ensures automated column checks and API consumers receive precisely the schema requested.',
          keyConcepts: [
            'Audit every prompt sentence for 4 clauses: FROM table, WHERE condition, SELECT columns/order, ORDER BY direction',
            'Column order matters when graders or client code inspect result tuples positionally',
            'Trailing semicolon terminates a single statement cleanly (multiple statements blocked in sandbox)',
            'Read-only mental check: always verify >= vs > on boundary sample rows (e.g., 8.5)',
          ],
          examples: [
            {
              title: 'Clean Single-Table Query Pattern (Example Threshold)',
              body: 'Filter by a branch/score threshold, project minimal columns, and sort deterministically.',
              language: 'sql',
              code: `SELECT name, cgpa
FROM students
WHERE cgpa >= 8.0
ORDER BY cgpa DESC, name ASC;`,
              explanation:
                'Here we project strictly name and cgpa—and test our tie-breaker instinct whenever two students could share the same CGPA.',
            },
          ],
          practiceTask:
            'Solve High-Performing Students (`sql-high-cgpa`) in Launchpad’s SQL Sandbox. First run `SELECT * FROM students` to inspect the 5 rows and manually predict which 3 rows pass `cgpa >= 8.5` before submitting.',
          commonMistakes: [
            'Including `id` or `branch` in SELECT when the prompt asks only for `name` and `cgpa`',
            'Sorting ASC (the default) when descending order is required',
            'Accidentally appending a second query separated by `;` in the sandbox',
          ],
          quickRevision: [
            'What 4 things should you double-check in every SQL prompt before clicking Submit?',
            'If you omit ASC/DESC in ORDER BY, which direction does SQL use?',
            'Why does adding a harmless tie-breaker sometimes differ from a grader if not needed? (Check prompt wording!)',
          ],
          completionTask:
            'Earn an ACCEPTED verdict on High-Performing Students (`sql-high-cgpa`) in Launchpad’s SQL Sandbox.',
          resources: [
            { type: 'sql', label: 'High-Performing Students', refId: 'sql-high-cgpa' },
          ],
        },
        {
          id: 'lp-s02-d14',
          orderIndex: 7,
          dayNumber: 14,
          title: 'LIMIT, OFFSET Pagination & Week 2 Review',
          lessonType: 'REVISION',
          estimatedMinutes: 50,
          objective:
            'Paginate sorted results safely with LIMIT/OFFSET, recognize deep-offset slowdowns, and consolidate Module 2.',
          explanation:
            'LIMIT caps how many rows return, and OFFSET skips leading rows for simple pagination (`LIMIT 10 OFFSET 20` shows page 3 of size 10). Always pair LIMIT/OFFSET with a deterministic `ORDER BY`—otherwise the database can return overlapping or missing rows across pages! At scale, huge offsets (`OFFSET 500000`) force the engine to scan and throw away half a million rows first; keyset/cursor pagination (`WHERE id > last_seen_id ORDER BY id LIMIT 10`) jumps straight to the next page via an index in milliseconds.',
          keyConcepts: [
            'ANSI/Postgres/SQLite syntax: `LIMIT n OFFSET m` (MySQL also allows shorthand `LIMIT m, n`—avoid!)',
            'Page k (1-indexed) with pageSize p -> `LIMIT p OFFSET (k - 1) * p`',
            'Always pair LIMIT/OFFSET with ORDER BY + unique tie-breaker',
            'SQL Server equivalent: `TOP n` or `OFFSET ... ROWS FETCH NEXT n ROWS ONLY`',
          ],
          examples: [
            {
              title: 'Top-2 & Keyset Pagination Preview',
              body: 'Fetch the 2nd highest student using LIMIT/OFFSET, then note the cursor alternative.',
              language: 'sql',
              code: `-- Simple offset pagination (page 2, 1 row per page -> 2nd highest CGPA)
SELECT name, cgpa
FROM students
ORDER BY cgpa DESC, id ASC
LIMIT 1 OFFSET 1;

-- Scalable keyset alternative for huge tables:
-- SELECT id, name, cgpa FROM students
-- WHERE (cgpa, id) < (9.4, 5)
-- ORDER BY cgpa DESC, id ASC LIMIT 10;`,
              explanation:
                'OFFSET 1 skips the top student (Dev, 9.4) and returns the next row (Asha, 9.1). On million-row feeds, keyset pagination avoids scanning discarded rows.',
            },
          ],
          practiceTask:
            'In Launchpad’s High-Performing Students sandbox, write a query returning ONLY the 2nd and 3rd highest-CGPA students using LIMIT and OFFSET. Then verify you can re-solve both Module 2 exercises cleanly.',
          commonMistakes: [
            'Using `LIMIT` with `OFFSET` without `ORDER BY`, returning arbitrary unstable slices',
            'Confusing MySQL shorthand `LIMIT offset, count` with standard `LIMIT count OFFSET offset` (reversed argument order!)',
            'Using `LIMIT 1 OFFSET 1` to find "2nd highest distinct score" when duplicates exist (use DENSE_RANK or DISTINCT first!)',
          ],
          quickRevision: [
            'What OFFSET formula computes page 4 (1-indexed) with 25 rows per page?',
            'Why does `LIMIT 1 OFFSET 1` fail to find the 2nd highest *distinct* salary when two people tie for 1st?',
            'Why is keyset pagination faster than deep OFFSET on large tables?',
          ],
          completionTask:
            'Verify the 2nd-and-3rd query in the sandbox and confirm both `sql-distinct-order` and `sql-high-cgpa` are ACCEPTED.',
          sandboxNote:
            'SQLite uses `LIMIT count OFFSET offset`. SQL Server uses `TOP` / `FETCH NEXT`, and MySQL’s reversed `LIMIT offset, count` shorthand is non-portable.',
        },
      ],
    },
    {
      id: 'lp-s02-m03',
      orderIndex: 3,
      title: 'Filtering, Operators, NULL & Aliases',
      dayRange: 'Days 15–21',
      summary: 'Master boolean precedence, BETWEEN/IN/LIKE, three-valued NULL logic, COALESCE, string/numeric functions, and aliases.',
      estimatedMinutes: 315,
      assessmentNote: 'Complete the NULL & COALESCE sandbox drill and write 5 bug-free compound WHERE filters.',
      lessons: [
        {
          id: 'lp-s02-d15', orderIndex: 1, dayNumber: 15,
          title: 'Boolean Precedence: AND, OR & NOT',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Control filter logic cleanly using parentheses so AND/OR precedence never returns unintended rows.',
          explanation: 'In SQL, **`AND` binds tighter than `OR`**, just like multiplication binds tighter than addition. Writing `WHERE branch = \'CSE\' OR branch = \'IT\' AND cgpa >= 8.5` parses as `branch = \'CSE\' OR (branch = \'IT\' AND cgpa >= 8.5)`—accidentally returning every CSE student regardless of CGPA! Always wrap mixed `OR` clauses in explicit parentheses so your filter intent is unmistakable to both the query planner and future readers.',
          keyConcepts: ['Precedence order: parentheses → `NOT` → `AND` → `OR`.', 'De Morgan’s laws: `NOT (A OR B)` equals `(NOT A) AND (NOT B)`.', 'Always parenthesize any `OR` combined with `AND`.', 'Test boundary rows deliberately after writing negated conditions.'],
          examples: [{ title: 'Fixing a Broken Campus Shortlist Filter', body: 'Return CSE or IT students with CGPA >= 8.5.', language: 'sql', code: `-- WRONG: returns ALL CSE students!
SELECT name, branch, cgpa FROM students
WHERE branch = 'CSE' OR branch = 'IT' AND cgpa >= 8.5;

-- RIGHT: explicit parentheses
SELECT name, branch, cgpa FROM students
WHERE (branch = 'CSE' OR branch = 'IT') AND cgpa >= 8.5;`, explanation: 'Parentheses force the OR group to evaluate before AND checks `cgpa >= 8.5`.' }],
          practiceTask: 'Test both queries mentally and in Launchpad’s High-Performing Students sandbox to observe the row-count difference.',
          commonMistakes: ['Omitting parentheses around `OR` conditions combined with `AND`.', 'Writing `NOT branch = \'CSE\' OR branch = \'IT\'` when intending `NOT (branch IN (\'CSE\',\'IT\'))`.'],
          quickRevision: ['Which operator evaluates first: `AND` or `OR`?', 'Rewrite `NOT (a = 1 AND b = 2)` using `OR`.'],
          completionTask: 'Save a corrected compound `WHERE` query returning only qualified CSE/ECE students.',
          sandboxNote: 'Fully supported in Launchpad’s SQL.js WASM sandbox.',
        },
        {
          id: 'lp-s02-d16', orderIndex: 2, dayNumber: 16,
          title: 'Range & Set Membership: BETWEEN, IN & NOT IN',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Write concise inclusive ranges and membership lists—and avoid the silent `NOT IN (..., NULL)` trap.',
          explanation: '`BETWEEN low AND high` is **inclusive on both endpoints** (`col >= low AND col <= high`). For timestamps with time-of-day components, prefer half-open intervals (`>= \'2026-01-01\' AND < \'2026-02-01\'`) so `23:59:59.500` rows are never dropped or double-counted. `IN (v1, v2, ...)` reads cleanly for discrete lists, but **`NOT IN` returns zero rows** if the list or subquery contains even a single `NULL` because `x <> NULL` evaluates to `UNKNOWN`!',
          keyConcepts: ['`BETWEEN a AND b` includes BOTH `a` and `b` (`a` must be `<= b`).', 'Half-open intervals (`>= start AND < next_start`) prevent timestamp boundary bugs.', '`x IN (1, 2, NULL)` can still match `1` or `2`.', '`x NOT IN (1, 2, NULL)` returns NO rows—use `NOT EXISTS` instead!'],
          examples: [{ title: 'Safe Membership Filtering', body: 'Filter CGPAs between 8.0 and 9.0 across target branches.', language: 'sql', code: `SELECT name, branch, cgpa
FROM students
WHERE cgpa BETWEEN 8.0 AND 9.0
  AND branch IN ('CSE', 'IT', 'ECE')
ORDER BY cgpa DESC;`, explanation: 'Inclusive `BETWEEN` keeps 8.0 and 9.0 rows cleanly while `IN` replaces chained OR checks.' }],
          practiceTask: 'Run a `WHERE branch IN (\'CSE\', \'IT\')` query in the sandbox, then explain why `WHERE 3 NOT IN (1, 2, NULL)` evaluates to UNKNOWN.',
          commonMistakes: ['Assuming `BETWEEN` excludes the upper endpoint.', 'Using `NOT IN (SELECT col ...)` on a nullable column.'],
          quickRevision: ['Does `WHERE x BETWEEN 10 AND 5` match rows between 5 and 10? (No! Low must come first.)', 'Why does `NOT IN` break silently when `NULL` enters a subquery?'],
          completionTask: 'Write one `BETWEEN` filter and one safe replacement note for nullable `NOT IN`.',
          sandboxNote: 'Fully supported in SQL.js WASM; prefer `NOT EXISTS` in production PostgreSQL/MySQL too.',
        },
        {
          id: 'lp-s02-d17', orderIndex: 3, dayNumber: 17,
          title: 'Pattern Matching With LIKE, Wildcards & Escaping',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Match prefixes, suffixes, and fixed-length substrings with `%`, `_`, and explicit escape clauses.',
          explanation: '`LIKE` uses two standard wildcards: `%` matches zero or more characters, while `_` matches **exactly one** character. Prefix searches (`\'A%\'`) can utilize a standard B-tree index, whereas leading-wildcard searches (`\'%sha\'` or `\'%dev%\'`) force full table scans on large databases. Remember case sensitivity varies by engine: SQLite `LIKE` is case-insensitive for ASCII letters, PostgreSQL `LIKE` is case-sensitive (use `ILIKE` in Postgres), and MySQL follows column collation.',
          keyConcepts: ['`%` = 0+ chars; `_` = strictly 1 char.', 'Escape literal `%` or `_` using `LIKE \'%10\\%%\' ESCAPE \'\\\'`.', 'Leading wildcards (`\'%abc\'`) defeat ordinary B-tree indexes.', 'Case sensitivity differs: SQLite ASCII-insensitive, Postgres `LIKE` sensitive (`ILIKE` insensitive).'],
          examples: [{ title: 'Finding Prefix & Exact-Length Names', body: 'Match students starting with A or having 3-letter names.', language: 'sql', code: `SELECT name, branch
FROM students
WHERE name LIKE 'A%'
   OR name LIKE '___';`, explanation: 'Three underscores match strictly 3-character names like `Dev` while `A%` catches `Asha`.' }],
          practiceTask: 'Query names ending with `a` and names containing `e` in the sandbox, noting how SQLite handles lowercase `a%`.',
          commonMistakes: ['Writing `LIKE \'%100%\'` to search for literal `100%` without escaping `%`.', 'Assuming `LIKE` case-sensitivity is identical between SQLite and PostgreSQL.'],
          quickRevision: ['What is the difference between `%` and `_`?', 'Why is `LIKE \'%abc%\'` slow on a 10-million-row table?'],
          completionTask: 'Write 3 `LIKE` queries (prefix, contains, exact length) and verify results.',
          sandboxNote: 'SQLite `LIKE` is ASCII case-insensitive. PostgreSQL uses `ILIKE` for case-insensitive matching.',
        },
        {
          id: 'lp-s02-d18', orderIndex: 4, dayNumber: 18,
          title: 'Three-Valued Logic & NULL Handling (IS NULL)',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Reason accurately with TRUE, FALSE, and UNKNOWN so missing values never disappear silently.',
          explanation: '`NULL` means **missing or unknown**, NOT zero, empty string, or false. Therefore comparing anything with `=` or `<>` against `NULL` yields **`UNKNOWN`**, which `WHERE` discards! Always test missingness with `IS NULL` or `IS NOT NULL`. Notice the classic trap: `WHERE phone <> \'999\'` also silently drops rows where `phone IS NULL` unless you explicitly write `OR phone IS NULL` (or `IS DISTINCT FROM` in PostgreSQL).',
          keyConcepts: ['`NULL = NULL` is `UNKNOWN`, NOT `TRUE`.', 'Truth tables: `TRUE AND UNKNOWN = UNKNOWN`, `FALSE AND UNKNOWN = FALSE`, `TRUE OR UNKNOWN = TRUE`.', 'Use `IS NULL` / `IS NOT NULL` in `WHERE`.', '`COUNT(*)` counts NULL rows; `COUNT(col)` ignores NULL values!'],
          examples: [{ title: 'Filtering Missing Phone Numbers', body: 'Locate contacts lacking a phone number properly.', language: 'sql', code: `-- WRONG: returns 0 rows always!
SELECT name FROM contacts WHERE phone = NULL;

-- RIGHT: explicit NULL predicate
SELECT name FROM contacts WHERE phone IS NULL;`, explanation: '`= NULL` yields UNKNOWN for every row, whereas `IS NULL` returns Rohan and Kiran.' }],
          practiceTask: 'Trace `UNKNOWN AND FALSE` vs `UNKNOWN OR TRUE`, then run `IS NULL` and `IS NOT NULL` on the `contacts` table.',
          commonMistakes: ['Writing `col = NULL` or `col != NULL`.', 'Forgetting `NULL` behaves differently from `\'NULL\'` (a 4-letter string!) or `0`.'],
          quickRevision: ['What does `SELECT NULL = NULL;` evaluate to?', 'How does `WHERE phone <> \'123\'` treat a NULL phone row?'],
          completionTask: 'Record the 3-valued truth table for AND/OR and verify `IS NULL` in the sandbox.',
          sandboxNote: 'SQLite uses `IS` / `IS NOT` for null-safe equality; PostgreSQL also provides `IS DISTINCT FROM`.',
        },
        {
          id: 'lp-s02-d19', orderIndex: 5, dayNumber: 19,
          title: 'COALESCE, NULLIF & Safe Arithmetic',
          lessonType: 'PRACTICE', estimatedMinutes: 45,
          objective: 'Replace missing values cleanly with `COALESCE` and guard divide-by-zero errors with `NULLIF`.',
          explanation: '`COALESCE(a, b, c)` returns the **first non-NULL expression** from left to right—making it portable across SQLite, PostgreSQL, MySQL, and SQL Server (unlike MySQL’s `IFNULL` or SQL Server’s `ISNULL`). Pair it with **`NULLIF(x, y)`** (returns `NULL` when `x = y`, otherwise `x`) to prevent division-by-zero crashes: `num / NULLIF(den, 0)` safely evaluates to `NULL` instead of aborting the query!',
          keyConcepts: ['`COALESCE` is ANSI-standard and accepts 2 or more arguments.', '`NULLIF(den, 0)` converts zero denominators into `NULL` safely.', 'Match argument types inside `COALESCE` (avoid mixing ints with text in strict Postgres).', 'Compute `COALESCE(bonus, 0)` before arithmetic because `50000 + NULL = NULL`.'],
          examples: [{ title: 'Null-Safe Contact Fallback', body: 'Replace missing phone numbers with readable text.', language: 'sql', code: `SELECT name, COALESCE(phone, 'Not Provided') AS contact
FROM contacts
ORDER BY id ASC;`, explanation: 'Rohan and Kiran display `Not Provided` while existing phone strings stay unchanged.' }],
          practiceTask: 'Solve the **Missing Phone Numbers Fallback** exercise (`sql-null-coalesce`) directly inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Using engine-specific `IFNULL`/`NVL` when ANSI `COALESCE` works everywhere.', 'Adding nullable columns (`salary + bonus`) without wrapping `bonus` in `COALESCE(bonus, 0)`.'],
          quickRevision: ['What does `COALESCE(NULL, NULL, \'ok\', \'later\')` return?', 'How does `NULLIF(total, 0)` prevent a division-by-zero error?'],
          completionTask: 'Get `ACCEPTED` on `sql-null-coalesce` in Launchpad’s SQL Sandbox.',
          sandboxNote: 'Runnable live in Launchpad’s SQL.js WASM sandbox.',
          resources: [{ type: 'sql', label: 'Missing Phone Numbers Fallback', refId: 'sql-null-coalesce' }],
        },
        {
          id: 'lp-s02-d20', orderIndex: 6, dayNumber: 20,
          title: 'Aliases, Calculated Columns & Logical Execution Order',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Understand why SELECT aliases fail inside WHERE and apply SQL’s true clause execution order.',
          explanation: 'SQL queries are *written* starting with `SELECT`, yet executed starting with **`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`**. Because `WHERE` runs **before** `SELECT` assigns aliases, referencing `AS bonus_total` inside `WHERE` raises an unknown-column error in PostgreSQL and standard SQL! Memorizing this exact 8-step order eliminates half of all SQL syntax and grouping bugs immediately.',
          keyConcepts: ['Logical order: `FROM/JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT`.', 'Column aliases defined in `SELECT` work in `ORDER BY`, NOT in `WHERE` (in strict SQL).', 'Quote multi-word aliases cleanly with double quotes or better yet use `snake_case`.', 'Table aliases (`s`, `o`) are mandatory for self-joins and keep multi-table queries crisp.'],
          examples: [{ title: 'Calculated Expressions & Alias Placement', body: 'Compute percentage score and sort by the alias.', language: 'sql', code: `SELECT name,
       cgpa,
       ROUND(cgpa * 10, 1) AS pct_equiv
FROM students
WHERE cgpa * 10 >= 85
ORDER BY pct_equiv DESC;`, explanation: '`WHERE` repeats the expression `cgpa * 10` (or wraps inside a CTE), while `ORDER BY` safely uses alias `pct_equiv`.' }],
          practiceTask: 'Write a query computing `cgpa * 9.5 AS approx_pct` and filtering rows above `80`, ensuring portability to PostgreSQL.',
          commonMistakes: ['Using a `SELECT` column alias directly inside `WHERE`.', 'Watch integer division (`5 / 2 = 2` in SQLite/Postgres!); cast `5.0 / 2` for decimals!'],
          quickRevision: ['Recite SQL’s logical execution order from `FROM` to `LIMIT`.', 'Why does `SELECT 5 / 2` return `2` in both SQLite and PostgreSQL?'],
          completionTask: 'Save your expression + alias query and explain integer division behavior.',
          sandboxNote: 'Note: SQLite sometimes permits SELECT aliases in WHERE leniently, whereas PostgreSQL rejects them strictly—always follow standard rules!',
        },
        {
          id: 'lp-s02-d21', orderIndex: 7, dayNumber: 21,
          title: 'Scalar String, Numeric & Date Functions + Module 3 Checkpoint',
          lessonType: 'ASSESSMENT', estimatedMinutes: 45,
          objective: 'Clean text and round numbers portably while knowing where date functions diverge across SQL engines.',
          explanation: 'Standard scalar functions like `UPPER`, `LOWER`, `TRIM`, `LENGTH`, `SUBSTR`/`SUBSTRING`, `ROUND`, and `ABS` handle everyday text cleanup and numeric formatting. **Date/time functions**, however, diverge significantly: SQLite uses `strftime(\'%Y-%m\', d)`, PostgreSQL uses `DATE_TRUNC(\'month\', d)` / `EXTRACT(YEAR FROM d)`, and MySQL uses `DATE_FORMAT`. In interviews, explicitly name the dialect when writing date math.',
          keyConcepts: ['Clean dirty inputs using `LOWER(TRIM(email))` before equality checks or deduplication.', 'Use `ROUND(val, 2)` for presentation, never before intermediate aggregations (avoid rounding drift!).', 'Keep date predicates sargable (`d >= \'2026-01-01\' AND d < \'2027-01-01\'` vs `YEAR(d) = 2026`).', 'Check whether `SUBSTR` indexing is 1-based (standard SQL starts at index 1!).'],
          examples: [{ title: 'Portable Text Normalization & Rounding', body: 'Normalize names and compute rounded metrics cleanly.', language: 'sql', code: `SELECT UPPER(TRIM(name)) AS clean_name,
       LENGTH(name) AS name_len,
       ROUND(cgpa * 1.0, 2) AS cgpa_2dp
FROM students
ORDER BY name_len DESC, clean_name ASC;`, explanation: 'Trimming whitespace before computing `LENGTH` or comparisons avoids subtle hidden-space mismatches.' }],
          practiceTask: 'Combine Module 3 skills: write one query using `WHERE` with parentheses, `IN`, `IS NOT NULL`, `COALESCE`, and `ROUND` — and re-verify `sql-null-coalesce`.',
          commonMistakes: ['Wrapping an indexed date column inside `YEAR(created_at) = 2026`, disabling index range scans.', 'Assuming `SUBSTR(s, 0, 3)` is 0-indexed like Python/JS (SQL starts at 1!).'],
          quickRevision: ['What index does SQL’s `SUBSTR` start at?', 'Why prefer date range bounds over `EXTRACT(YEAR FROM col) = 2026` in `WHERE`?'],
          completionTask: 'Complete your combined Module 3 review query and check off all Days 15–21.',
          sandboxNote: 'String/numeric functions run live in SQL.js WASM; Postgres `DATE_TRUNC` and `ILIKE` require PostgreSQL.',
        },
      ],
    },
    {
      id: 'lp-s02-m04',
      orderIndex: 4,
      title: 'Aggregate Functions & GROUP BY',
      dayRange: 'Days 22–28',
      summary: 'Summarize rows cleanly using COUNT, SUM, AVG, MIN, MAX, NULL behavior, conditional aggregates, and multi-column GROUP BY.',
      estimatedMinutes: 315,
      assessmentNote: 'Complete all grouping exercises and pass `sql-dept-counts` from memory.',
      lessons: [
        {
          id: 'lp-s02-d22', orderIndex: 1, dayNumber: 22,
          title: 'COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col)',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Count rows, non-null values, and unique entities accurately without off-by-NULL errors.',
          explanation: 'The three `COUNT` forms answer completely different questions! **`COUNT(*)`** counts *every row* in the group (including all-NULL rows). **`COUNT(col)`** counts only rows where `col IS NOT NULL`. **`COUNT(DISTINCT col)`** counts unique non-NULL values of `col`. Confusing these on nullable phone/offer/manager columns silently biases analytics reports and interview answers.',
          keyConcepts: ['`COUNT(*)` includes NULLs; `COUNT(col)` skips NULLs.', '`COUNT(DISTINCT col)` counts unique non-NULL values.', '`COUNT(1)` behaves identically to `COUNT(*)` in modern optimizers.', 'Zero-row empty table still returns `1` row with `COUNT(*) = 0` (when no `GROUP BY`).'],
          examples: [{ title: 'Comparing All Three COUNT Forms', body: 'Inspect `contacts` where 2 of 4 phones are NULL.', language: 'sql', code: `SELECT COUNT(*) AS total_rows,
       COUNT(phone) AS with_phone,
       COUNT(DISTINCT phone) AS unique_phones
FROM contacts;`, explanation: 'Returns `4, 2, 2`—immediately revealing half the cohort lacks a phone number.' }],
          practiceTask: 'Run all three `COUNT` forms on `contacts` and `students` in Launchpad’s SQL Sandbox.',
          commonMistakes: ['Writing `COUNT(phone)` when intending total student rows.', 'Expecting `COUNT(DISTINCT col)` to count `NULL` as one distinct bucket (it skips `NULL`).'],
          quickRevision: ['On `[1, NULL, 1, 2]`, what do `COUNT(*)`, `COUNT(x)`, and `COUNT(DISTINCT x)` return? (`4, 3, 2`.)', 'What does `COUNT(*)` return on an empty table without `GROUP BY`?'],
          completionTask: 'Verify `4, 2, 2` on `contacts` inside the SQL Sandbox.',
          sandboxNote: 'Runnable live in Launchpad’s SQL.js WASM sandbox.',
        },
        {
          id: 'lp-s02-d23', orderIndex: 2, dayNumber: 23,
          title: 'SUM, AVG, MIN & MAX With NULL Semantics',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Predict exactly how NULLs affect averages and sums across sparse numeric columns.',
          explanation: 'All standard numeric aggregates (`SUM`, `AVG`, `MIN`, `MAX`) **ignore `NULL` values**. That means **`AVG(bonus)` divides by the count of non-NULL rows**, NOT total rows—so `AVG([100, NULL])` equals **`100`**, whereas `AVG([100, 0])` equals **`50`**! If missing means zero financially, compute `AVG(COALESCE(bonus, 0))` explicitly. On empty inputs, `COUNT` returns `0` while `SUM/AVG/MIN/MAX` return `NULL`.',
          keyConcepts: ['`AVG(col)` ignores NULLs in BOTH numerator and denominator.', '`AVG(COALESCE(col, 0))` treats missing entries as zero.', '`SUM` of an empty set returns `NULL` (wrap with `COALESCE(SUM(x), 0)` when 0 is desired).', '`MIN`/`MAX` also work on strings (alphabetical) and ISO dates (earliest/latest).'],
          examples: [{ title: 'Summary Statistics Per Cohort', body: 'Compute min, max, rounded average, and sum cleanly.', language: 'sql', code: `SELECT COUNT(*) AS n,
       MIN(cgpa) AS min_cgpa,
       MAX(cgpa) AS max_cgpa,
       ROUND(AVG(cgpa), 2) AS avg_cgpa
FROM students;`, explanation: 'Single-pass aggregation computes all four summary statistics in one table scan.' }],
          practiceTask: 'Compute `AVG(score)` vs `AVG(COALESCE(score, 0))` on paper for `[80, NULL, 100]` and verify why managers care deeply about the difference.',
          commonMistakes: ['Assuming `AVG(col)` divides by `COUNT(*)` when NULLs are present.', 'Assuming `SUM(col)` returns `0` instead of `NULL` when zero rows match `WHERE`.'],
          quickRevision: ['What is `AVG` of `[10, NULL, 20]` vs `[10, 0, 20]`? (`15` vs `10`.)', 'How do you make `SUM(amount)` return `0` instead of `NULL` on no matches?'],
          completionTask: 'Run aggregate stats on `students` in the sandbox and verify exact numbers.',
          sandboxNote: 'Fully supported in SQL.js WASM.',
        },
        {
          id: 'lp-s02-d24', orderIndex: 3, dayNumber: 24,
          title: 'Single-Column GROUP BY Mental Model',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Collapse rows into distinct buckets and enforce the strict rule for non-aggregated SELECT columns.',
          explanation: '`GROUP BY branch` splits the post-`WHERE` table into one bucket per unique `branch` (grouping all `NULL`s together into one bucket!). Every expression in the `SELECT` list must either appear in `GROUP BY` **or** sit inside an aggregate function (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`). Selecting an ungrouped `name` alongside `GROUP BY branch` is illegal in standard SQL and PostgreSQL because there is no single unambiguous name per branch!',
          keyConcepts: ['Bucket rule: every non-aggregated `SELECT` column must be in `GROUP BY`.', '`NULL` values coalesce into their own single `GROUP BY` group.', '`WHERE` filters individual rows **before** groups are formed.', 'Mental picture: split into piles → summarize each pile into 1 output row.'],
          examples: [{ title: 'Branch Headcount & Average CGPA', body: 'Summarize students per branch.', language: 'sql', code: `SELECT branch,
       COUNT(*) AS student_count,
       ROUND(AVG(cgpa), 2) AS avg_cgpa
FROM students
WHERE cgpa >= 8.0
GROUP BY branch
ORDER BY student_count DESC, branch ASC;`, explanation: '`WHERE` excludes Kiran (7.9) before grouping, so IT disappears from the output completely.' }],
          practiceTask: 'Run the query above inside Launchpad’s `sql-high-cgpa` sandbox and compare output with vs without `WHERE cgpa >= 8.0`.',
          commonMistakes: ['Putting an ungrouped column like `name` in `SELECT` with `GROUP BY branch` (SQLite allows non-deterministic pick; Postgres errors!).', 'Putting `COUNT(*)` inside `WHERE` instead of `HAVING`.'],
          quickRevision: ['Why does PostgreSQL reject `SELECT branch, name, COUNT(*) FROM students GROUP BY branch;`?', 'What happens to two rows whose grouped column is `NULL`?'],
          completionTask: 'Run both filtered and unfiltered `GROUP BY branch` queries and compare counts.',
          sandboxNote: 'Warning: SQLite accepts bare ungrouped columns leniently and returns an arbitrary value; PostgreSQL strictly rejects them!',
        },
        {
          id: 'lp-s02-d25', orderIndex: 4, dayNumber: 25,
          title: 'Multi-Column GROUP BY & Composite Buckets',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Group cleanly across multiple dimensions (e.g., branch × tier) and check result-row grain.',
          explanation: 'Adding a second column to `GROUP BY a, b` creates one output row per distinct **`(a, b)` pair**—for example, counts per `(branch, company)` or `(year, month)`. Before writing any multi-column `GROUP BY`, explicitly state your desired **grain** ("one row per branch per status"). Checking the grain immediately catches unintended row explosions after joins.',
          keyConcepts: ['Composite key grouping creates one bucket per unique tuple `(col1, col2, ...)`.', 'Order of columns in `GROUP BY a, b` does not change output sets (only ordering if no `ORDER BY`).', 'Always write an explicit `ORDER BY`—never rely on hash/sort-aggregate side effects.', 'Check `SUM(group_counts) = total_input_rows` as a sanity invariant.'],
          examples: [{ title: 'Multi-Column Grouping With Calculated Bucket', body: 'Count students by branch and CGPA band.', language: 'sql', code: `SELECT branch,
       CASE WHEN cgpa >= 9.0 THEN '9+' ELSE '<9' END AS band,
       COUNT(*) AS cnt
FROM students
GROUP BY branch, CASE WHEN cgpa >= 9.0 THEN '9+' ELSE '<9' END
ORDER BY branch ASC, band DESC;`, explanation: 'Grouping by the exact expression guarantees every unique `(branch, band)` pair gets its own row.' }],
          practiceTask: 'Execute this query mentally on the 5 seeded `students` rows and verify the bucket counts sum to `5`.',
          commonMistakes: ['Listing only `branch` in `GROUP BY` while also projecting an unaggregated derived column.', 'Assuming `GROUP BY` automatically sorts results ascending across all engines.'],
          quickRevision: ['If `branch` has 3 values and `band` has 2 values, what is the maximum row count?', 'Does `GROUP BY` guarantee sorted output without `ORDER BY`?'],
          completionTask: 'Save a verified multi-column `GROUP BY` query checking total row-count invariant.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
        },
        {
          id: 'lp-s02-d26', orderIndex: 5, dayNumber: 26,
          title: 'Conditional Aggregation (COUNT/SUM With CASE)',
          lessonType: 'PRACTICE', estimatedMinutes: 50,
          objective: 'Pivot multiple metrics into a single table scan using `SUM(CASE WHEN ... THEN 1 ELSE 0 END)`.',
          explanation: 'Instead of running 3 separate queries or messy self-joins to count Easy, Medium, and Hard problems per student, compute all three side by side in **one single pass** using conditional aggregation! Wrap `CASE WHEN cond THEN 1 ELSE 0 END` inside `SUM(...)` (or `COUNT(CASE WHEN cond THEN 1 END)`—note omitting `ELSE 0` yields `NULL` which `COUNT` skips!). PostgreSQL also supports the elegant ANSI `FILTER (WHERE ...)` clause.',
          keyConcepts: ['`SUM(CASE WHEN cond THEN 1 ELSE 0 END)` returns `0` cleanly when no row matches.', '`COUNT(CASE WHEN cond THEN 1 END)` skips NULLs; never write `ELSE 0` inside `COUNT(...)`!', 'Collapses N scans into 1 efficient pivot query.', 'PostgreSQL shorthand: `COUNT(*) FILTER (WHERE cond)`.'],
          examples: [{ title: 'Single-Pass Readiness Pivot', body: 'Count high vs standard CGPA students per branch in one row per branch.', language: 'sql', code: `SELECT branch,
       COUNT(*) AS total,
       SUM(CASE WHEN cgpa >= 9.0 THEN 1 ELSE 0 END) AS elite_cnt,
       SUM(CASE WHEN cgpa <  9.0 THEN 1 ELSE 0 END) AS standard_cnt
FROM students
GROUP BY branch
ORDER BY total DESC, branch ASC;`, explanation: 'Every branch appears once with three aligned metrics summing cleanly (`elite + standard = total`).' }],
          practiceTask: 'Run this pivot query in the `sql-high-cgpa` sandbox and rewrite `elite_cnt` using `COUNT(CASE WHEN ... THEN 1 END)` to prove both match.',
          commonMistakes: ['Writing `COUNT(CASE WHEN cgpa >= 9 THEN 1 ELSE 0 END)` — counts BOTH 1s and 0s because `0` is NOT NULL!', 'Forgetting `ELSE 0` inside `SUM(CASE ...)`, returning `NULL` instead of `0` when a branch has zero matches.'],
          quickRevision: ['Why is `COUNT(CASE WHEN x THEN 1 ELSE 0 END)` a classic SQL bug?', 'What PostgreSQL syntax shortens conditional aggregation?'],
          completionTask: 'Save both `SUM(CASE...)` and `COUNT(CASE...)` versions yielding identical counts.',
          sandboxNote: 'Use `SUM/COUNT(CASE ...)` for full portability; `FILTER (WHERE ...)` works in Postgres & modern SQLite (3.30+).',
        },
        {
          id: 'lp-s02-d27', orderIndex: 6, dayNumber: 27,
          title: 'Distinct Aggregates & Duplicate Inflation Checks',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Spot accidental double-counting and compute distinct counts accurately per group.',
          explanation: 'As soon as tables join 1-to-many (a student with 3 offers), naive `COUNT(*)` counts *offers*, NOT *unique students*, and `SUM(student_fee)` triples fees! Train the reflex to compare **`COUNT(*)` vs `COUNT(DISTINCT primary_id)`** whenever debugging aggregates. Remember `GROUP BY` keys must uniquely match the entity whose values you sum.',
          keyConcepts: ['Use `COUNT(DISTINCT entity_id)` when rows represent events/offers rather than unique entities.', 'Watch `SUM(DISTINCT amount)`—dangerous if two real distinct orders share the same price!', 'Pre-aggregate many-side tables inside a CTE before joining to avoid fan-out multiplication.', 'Always check primary-key grain before trusting `SUM` or `AVG`.'],
          examples: [{ title: 'Counting Unique Branches Per Query', body: 'Measure distinct coverage alongside raw row counts.', language: 'sql', code: `SELECT COUNT(*) AS student_rows,
       COUNT(DISTINCT branch) AS unique_branches
FROM students;`, explanation: 'Separating row volume from entity cardinality stops misreporting immediately.' }],
          practiceTask: 'Explain why `SUM(DISTINCT package_lpa)` is almost always wrong when two students receive identical ₹12 LPA offers.',
          commonMistakes: ['Using `SUM(DISTINCT val)` to try to fix a bad join fan-out.', 'Reporting offer count when stakeholders asked for placed student count.'],
          quickRevision: ['When does `COUNT(*)` exceed `COUNT(DISTINCT student_id)`?', 'Why is `SUM(DISTINCT amount)` usually buggy on financial tables?'],
          completionTask: 'Document one join-fanout example and its pre-aggregation fix.',
          sandboxNote: 'Fully supported in SQL.js WASM.',
        },
        {
          id: 'lp-s02-d28', orderIndex: 7, dayNumber: 28,
          title: 'Aggregate Practice Checkpoint: GROUP BY Sprint',
          lessonType: 'ASSESSMENT', estimatedMinutes: 45,
          objective: 'Solve grouping drills cleanly under time pressure and verify grain + NULL handling.',
          explanation: 'Consolidate Days 22–27 before adding `HAVING` and `CASE` classification. Practice converting plain-English reporting requests ("How many students per branch?", "Which branch has the highest average?", "Break down counts into tiers") into exact single-pass `GROUP BY` queries with tie-breaking `ORDER BY` clauses.',
          keyConcepts: ['Check grain: 1 row per group.', 'Check NULL handling: `COUNT(*)` vs `COUNT(col)` and `AVG(COALESCE(...))`.', 'Check tie-breaking: always add a deterministic secondary sort key.', 'Check portability: every unaggregated `SELECT` column appears in `GROUP BY`.'],
          examples: [{ title: 'Canonical Reporting Pattern', body: 'Group, aggregate, and break ties deterministically.', language: 'sql', code: `SELECT branch, COUNT(*) AS cnt
FROM students
GROUP BY branch
ORDER BY cnt DESC, branch ASC;`, explanation: 'Deterministic secondary sort (`branch ASC`) keeps equal-count groups stable across every run.' }],
          practiceTask: 'Write 3 fresh aggregate queries across `students`, `scores`, and `offers` — verifying `sql-dept-counts` passes on your first try.',
          commonMistakes: ['Leaving out tie-breaking columns in `ORDER BY`.', 'Using `SELECT *` together with `GROUP BY`.'],
          quickRevision: ['Explain every single step when `WHERE`, `GROUP BY`, and `ORDER BY` appear together.', 'When do you need `COALESCE` inside `AVG`?'],
          completionTask: 'Pass `sql-dept-counts` in Launchpad’s SQL Sandbox and check off Module 4.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Departments With Multiple Students', refId: 'sql-dept-counts' }],
        },
      ],
    },
    {
      id: 'lp-s02-m05',
      orderIndex: 5,
      title: 'HAVING, Conditional Expressions & CASE',
      dayRange: 'Days 29–35',
      summary: 'Filter aggregated groups with HAVING, classify rows via searched/simple CASE, and build clean conditional reporting.',
      estimatedMinutes: 315,
      assessmentNote: 'Pass both `sql-dept-counts` and `sql-case-grade` cleanly inside Launchpad’s SQL Sandbox.',
      lessons: [
        {
          id: 'lp-s02-d29', orderIndex: 1, dayNumber: 29,
          title: 'WHERE vs HAVING: Filtering Rows vs Groups',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Place pre-group row filters in `WHERE` and post-group aggregate filters in `HAVING` for correctness and speed.',
          explanation: '`WHERE` removes individual rows **before** grouping happens; **`HAVING`** removes entire collapsed groups **after** `GROUP BY` and aggregates finish. Filtering non-aggregate predicates like `branch = \'CSE\'` inside `WHERE` is much faster because fewer rows enter the sort/hash grouper (and indexes can help!). Reserve `HAVING` strictly for conditions involving aggregates (`COUNT(*) >= 2`, `AVG(score) >= 80`).',
          keyConcepts: ['`WHERE` = row-level filter (runs before `GROUP BY`, cannot reference aggregates).', '`HAVING` = group-level filter (runs after `GROUP BY`, can reference aggregates).', 'Push non-aggregate conditions into `WHERE` for index usage and lower memory.', '`HAVING` without `GROUP BY` filters the single grand-total aggregate row.'],
          examples: [{ title: 'Combining WHERE & HAVING Together', body: 'Find branches with >= 2 high-scoring students.', language: 'sql', code: `SELECT branch, COUNT(*) AS cnt
FROM students
GROUP BY branch
HAVING COUNT(*) >= 2
ORDER BY cnt DESC, branch ASC;`, explanation: 'Only CSE (3) and ECE (2) survive `HAVING COUNT(*) >= 2`; IT (1) is dropped.' }],
          practiceTask: 'Solve `sql-dept-counts` in Launchpad’s SQL Sandbox, then modify the filter to require `COUNT(*) >= 3`.',
          commonMistakes: ['Putting `COUNT(*) >= 2` inside `WHERE` (syntax error!).', 'Moving `WHERE status = \'ACTIVE\'` unnecessarily into `HAVING`.'],
          quickRevision: ['Which clause runs first: `WHERE` or `HAVING`?', 'Why does pushing `branch <> \'ME\'` into `WHERE` beat putting it in `HAVING`?'],
          completionTask: 'Verify `sql-dept-counts` returns `ACCEPTED` in the SQL Sandbox.',
          sandboxNote: 'Fully supported in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Departments With Multiple Students', refId: 'sql-dept-counts' }],
        },
        {
          id: 'lp-s02-d30', orderIndex: 2, dayNumber: 30,
          title: 'Complex HAVING Predicates & Duplicate Detection',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Combine multiple aggregate conditions in `HAVING` to spot duplicate keys and outlier groups.',
          explanation: 'One of the most frequent real-world backend SQL queries is **finding duplicates**: `GROUP BY email HAVING COUNT(*) > 1`. You can combine multiple aggregate checks in `HAVING` (`HAVING COUNT(*) >= 2 AND MAX(cgpa) >= 9.0`) or even compare `COUNT(*) <> COUNT(DISTINCT id)` to uncover corrupted imports or accidental double inserts instantly.',
          keyConcepts: ['Duplicate-finder idiom: `SELECT key, COUNT(*) FROM t GROUP BY key HAVING COUNT(*) > 1`.', 'Combine multiple aggregate conditions using `AND` / `OR` inside `HAVING`.', 'Use `HAVING MIN(x) <> MAX(x)` to detect conflicting values inside the same entity key.', 'Standard SQL forbids SELECT aliases inside `HAVING`—repeat the aggregate expression.'],
          examples: [{ title: 'Finding Branches With Duplicates or Range Spread', body: 'Identify branches having >1 student and spread >= 0.4 CGPA.', language: 'sql', code: `SELECT branch, COUNT(*) AS cnt, MAX(cgpa) - MIN(cgpa) AS spread
FROM students
GROUP BY branch
HAVING COUNT(*) >= 2 AND (MAX(cgpa) - MIN(cgpa)) >= 0.4;`, explanation: 'Filters grouped cohorts on two aggregate metrics simultaneously.' }],
          practiceTask: 'Write a duplicate-detection query that would catch duplicate `email` rows in a `users` table.',
          commonMistakes: ['Writing `HAVING cnt >= 2` instead of `HAVING COUNT(*) >= 2` (fails in PostgreSQL!).', 'Forgetting `GROUP BY` columns when listing multiple duplicate-key columns.'],
          quickRevision: ['How do you find duplicate `(user_id, problem_id)` pairs in a submissions table?', 'Why repeat `COUNT(*)` in `HAVING` instead of using its SELECT alias?'],
          completionTask: 'Save your duplicate-detector template and multi-condition `HAVING` query.',
          sandboxNote: 'Portable across SQLite, PostgreSQL, and MySQL.',
        },
        {
          id: 'lp-s02-d31', orderIndex: 3, dayNumber: 31,
          title: 'Searched CASE Expressions & Short-Circuit Order',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Classify rows accurately with `CASE WHEN ... THEN ... ELSE ... END` relying on top-down short-circuit evaluation.',
          explanation: 'SQL’s `CASE` expression evaluates `WHEN` branches **strictly top-to-bottom** and stops at the **first TRUE branch**. That lets you write clean tiered ranges (`WHEN score >= 85` then `WHEN score >= 70`—no need to repeat `< 85`!). Always provide an explicit `ELSE` branch unless you deliberately want unmatched rows (including `NULL`s!) to return `NULL`. Remember: **a `NULL` condition fails `WHEN`**, falling straight through to `ELSE`.',
          keyConcepts: ['Top-down first-match evaluation: always put strictest/highest thresholds first.', 'Always check `NULL` behavior—add explicit `WHEN col IS NULL` before ranges if needed.', 'Omitted `ELSE` defaults implicitly to `NULL`.', '`CASE` is an expression usable in `SELECT`, `ORDER BY`, `GROUP BY`, and aggregates!'],
          examples: [{ title: 'Placement Readiness Classification', body: 'Map numeric mock scores into three tiers.', language: 'sql', code: `SELECT name,
       score,
       CASE
         WHEN score >= 85 THEN 'Ready'
         WHEN score >= 70 THEN 'Almost'
         ELSE 'Needs Practice'
       END AS tier
FROM mock_scores
ORDER BY score DESC, name ASC;`, explanation: 'A score of `92` hits branch 1 immediately and never evaluates `>= 70`.' }],
          practiceTask: 'Solve **Classify Placement Readiness Tiers** (`sql-case-grade`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Putting `WHEN score >= 70` BEFORE `WHEN score >= 85`, misclassifying 92 as `Almost`!', 'Forgetting `END` at the end of a `CASE` block.'],
          quickRevision: ['What happens if `score` is `NULL` in the `CASE` above?', 'Why must `>= 85` precede `>= 70`?'],
          completionTask: 'Get `ACCEPTED` on `sql-case-grade` in Launchpad’s SQL Sandbox.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Classify Placement Readiness Tiers', refId: 'sql-case-grade' }],
        },
        {
          id: 'lp-s02-d32', orderIndex: 4, dayNumber: 32,
          title: 'Simple CASE vs Searched CASE & Custom ORDER BY',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Use `CASE` inside `ORDER BY` for business-priority sorting (e.g., High → Medium → Low).',
          explanation: 'Alphabetical sorting puts `Easy`, `Hard`, `Medium` in the wrong logical order! Putting a `CASE` expression inside `ORDER BY` maps categories onto numeric sort keys (`Easy→1, Medium→2, Hard→3`) cleanly without adding junk helper columns to the output. Note also that **simple `CASE col WHEN v1`** cannot match `NULL` (because `col = NULL` is UNKNOWN); prefer **searched `CASE WHEN col IS NULL`** whenever NULLs are possible.',
          keyConcepts: ['Simple `CASE x WHEN \'a\' ...` checks equality only; cannot match `NULL`.', 'Searched `CASE WHEN ...` supports inequalities, `AND`/`OR`, and `IS NULL`.', 'Custom `ORDER BY CASE ... END` orders workflow statuses or priorities logically.', 'Always end with an `ELSE` catch-all so unexpected new enum values sort predictably at the end.'],
          examples: [{ title: 'Sorting Tiers Logically Instead of Alphabetically', body: 'Order `Ready` → `Almost` → `Needs Practice`.', language: 'sql', code: `SELECT name, score
FROM mock_scores
ORDER BY CASE
           WHEN score >= 85 THEN 1
           WHEN score >= 70 THEN 2
           ELSE 3
         END ASC,
         score DESC;`, explanation: 'Keeps the output columns clean while enforcing domain priority sorting.' }],
          practiceTask: 'Sort `students` so `CSE` rows appear first, `ECE` second, and all other branches last, breaking ties by `cgpa DESC`.',
          commonMistakes: ['Writing `CASE status WHEN NULL THEN ...` expecting it to match NULL rows.', 'Forgetting `ELSE 99` so unknown labels get `NULL` sort rank at the top in some engines!'],
          quickRevision: ['Why does `CASE x WHEN NULL` never match?', 'How do you sort `High / Medium / Low` in severity order without adding an output column?'],
          completionTask: 'Run your custom-priority `ORDER BY CASE` query in the sandbox.',
          sandboxNote: 'Fully supported in SQL.js WASM, PostgreSQL, MySQL, and SQL Server.',
        },
        {
          id: 'lp-s02-d33', orderIndex: 5, dayNumber: 33,
          title: 'Conditional Ratios & Rates Without Divide-by-Zero',
          lessonType: 'PRACTICE', estimatedMinutes: 45,
          objective: 'Compute percentage conversion rates cleanly using `100.0 * SUM(CASE...) / NULLIF(COUNT(*), 0)`.',
          explanation: 'A classic analytics interview prompt asks for "percentage of high performers per branch." Watch **three traps simultaneously**: (1) integer division truncating `1 / 3` to `0`, (2) zero denominator crashing the query, and (3) floating-point display clutter. Multiply numerator by **`100.0`** first, divide by **`NULLIF(COUNT(*), 0)`**, and wrap with **`ROUND(..., 2)`**!',
          keyConcepts: ['Force floating-point math via `100.0 * ...` BEFORE dividing.', 'Wrap denominators with `NULLIF(denom, 0)` to guard empty groups.', '`ROUND(expr, 2)` executes last for crisp reporting.', 'Double-check percentages stay bounded in `[0, 100]` when numerator is a subset of denominator.'],
          examples: [{ title: 'Safe Percentage of Top Scorers Per Branch', body: 'Avoid integer truncation and division by zero cleanly.', language: 'sql', code: `SELECT branch,
       ROUND(
         100.0 * SUM(CASE WHEN cgpa >= 9.0 THEN 1 ELSE 0 END) / NULLIF(COUNT(*), 0),
         2
       ) AS elite_pct
FROM students
GROUP BY branch
ORDER BY elite_pct DESC, branch ASC;`, explanation: 'CSE has 2 of 3 students >= 9.0 (`66.67%`), while ECE and IT show `0.0%` cleanly.' }],
          practiceTask: 'Run this rate query inside the `sql-high-cgpa` sandbox and verify removing `.0` turns `66.67` into `66` (or `0`) due to integer division!',
          commonMistakes: ['Writing `SUM(...) / COUNT(*) * 100`, where integer division zeroes out every ratio `< 1`!', 'Omitting `NULLIF(..., 0)` in filtered ratio expressions.'],
          quickRevision: ['Why does `1 / 3 * 100.0` evaluate to `0.0` in SQLite and PostgreSQL?', 'What does `NULLIF(0, 0)` return?'],
          completionTask: 'Save your safe conditional-rate formula and verify `66.67` in the sandbox.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
        },
        {
          id: 'lp-s02-d34', orderIndex: 6, dayNumber: 34,
          title: 'Bucketing Histograms & Grouping by CASE Expressions',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Build frequency histograms of numeric scores cleanly using CASE buckets.',
          explanation: 'Raw score lists hide distribution shape; bucketing scores into bands (`90–100`, `80–89`, `70–79`, `<70`) turns rows into an immediate placement-readiness histogram! Because standard SQL disallows grouping by a SELECT alias in strict dialects, either repeat the `CASE` expression in `GROUP BY` or—much cleaner—define the bucket once inside a derived table / CTE and group outside.',
          keyConcepts: ['Mutually exclusive, collectively exhaustive bands cover all values without gaps or overlaps.', 'Decide boundary inclusivity explicitly (`>= 80` vs `> 80`).', 'Include `ELSE \'Missing\'` if nullable numeric scores can appear.', 'Deriving bucket once in a CTE removes duplicated `CASE` text cleanly.'],
          examples: [{ title: 'Score Band Histogram', body: 'Count students across 3 readiness ranges.', language: 'sql', code: `SELECT CASE
         WHEN score >= 85 THEN '85–100'
         WHEN score >= 70 THEN '70–84'
         ELSE '0–69'
       END AS band,
       COUNT(*) AS students_in_band
FROM mock_scores
GROUP BY band
ORDER BY band DESC;`, explanation: 'Groups scores into three non-overlapping buckets covering the entire cohort.' }],
          practiceTask: 'Rewrite the histogram above so it is 100% PostgreSQL-strict without referencing SELECT alias `band` inside `GROUP BY`.',
          commonMistakes: ['Overlapping bands or leaving gaps like `>= 80` and `<= 79` with decimal scores (`79.5` falls into `ELSE`!).', 'Forgetting PostgreSQL forbids `GROUP BY band` alias references.'],
          quickRevision: ['Why use `>= 80` then `>= 70` instead of `BETWEEN 70 AND 79` for decimals?', 'What two ways make `GROUP BY <case>` cleanly readable in PostgreSQL?'],
          completionTask: 'Save your strict PostgreSQL-compatible histogram query.',
          sandboxNote: 'SQLite allows `GROUP BY band`, while PostgreSQL requires repeating the expression or wrapping in a subquery/CTE.',
        },
        {
          id: 'lp-s02-d35', orderIndex: 7, dayNumber: 35,
          title: 'Module 5 Assessment: Reporting With HAVING & CASE',
          lessonType: 'ASSESSMENT', estimatedMinutes: 45,
          objective: 'Consolidate Days 1–35 foundations before advancing to multi-table JOINs.',
          explanation: 'By Day 35, you control single-table SQL end to end: filtering with accurate boolean/NULL logic, aggregating cleanly, pivoting with conditional `SUM/COUNT(CASE...)`, bucketing histograms, and filtering groups with `HAVING`. Today’s checkpoint verifies speed and accuracy on both core sandbox assessments before Module 6 unlocks relational multi-table JOINs.',
          keyConcepts: ['Trace full logical flow: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT`.', 'Guard every ratio against integer division and zero denominators.', 'Write `CASE` thresholds strictly descending with explicit `ELSE`.', 'Re-check NULL behavior on every column.'],
          examples: [{ title: 'Complete Single-Table Audit Query', body: 'Spot readiness metrics per branch in one query.', language: 'sql', code: `SELECT branch,
       COUNT(*) AS total,
       ROUND(AVG(cgpa), 2) AS avg_cgpa,
       CASE WHEN AVG(cgpa) >= 8.5 THEN 'Strong' ELSE 'Developing' END AS status
FROM students
GROUP BY branch
HAVING COUNT(*) >= 1
ORDER BY avg_cgpa DESC, branch ASC;`, explanation: 'Notice `CASE` can even wrap an aggregate (`AVG(cgpa)`) inside `SELECT` after `GROUP BY` completes!' }],
          practiceTask: 'Re-solve `sql-high-cgpa`, `sql-distinct-order`, `sql-null-coalesce`, `sql-dept-counts`, and `sql-case-grade` back-to-back under 15 minutes without peeking at hints.',
          commonMistakes: ['Jumping to JOINs while still confusing `WHERE` vs `HAVING` or `COUNT(*)` vs `COUNT(col)`.', 'Dividing integers inside percentage metrics (`COUNT(x) / COUNT(*)`).'],
          quickRevision: ['Can a `CASE` expression inside `SELECT` reference `AVG(cgpa)` when `GROUP BY` is used?', 'What 3 safeguards belong in every percentage query?'],
          completionTask: 'Confirm all 5 Module 1–5 SQL Sandbox exercises show `ACCEPTED`!',
          sandboxNote: 'All 5 exercises run live in Launchpad’s isolated SQL.js WASM sandbox.',
          resources: [
            { type: 'sql', label: 'Classify Placement Readiness Tiers', refId: 'sql-case-grade' },
            { type: 'sql', label: 'Departments With Multiple Students', refId: 'sql-dept-counts' },
          ],
        },
      ],
    },
    {
      id: 'lp-s02-m06',
      orderIndex: 6,
      title: 'INNER, LEFT, RIGHT & FULL JOIN Concepts',
      dayRange: 'Days 36–42',
      summary: 'Combine normalized tables cleanly with INNER, LEFT, RIGHT, FULL, CROSS, and self-joins while preventing fan-out bugs.',
      estimatedMinutes: 315,
      assessmentNote: 'Pass `sql-join-placements`, `sql-left-join-unplaced`, `sql-self-join-mentor`, and `sql-multi-table-offers`.',
      lessons: [
        {
          id: 'lp-s02-d36', orderIndex: 1, dayNumber: 36,
          title: 'INNER JOIN & Explicit ON Conditions',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Connect related rows across tables using primary/foreign keys and explicit `INNER JOIN ... ON`.',
          explanation: 'Normalized databases split entities across separate tables (`students`, `offers`) to prevent duplicated student info. **`INNER JOIN`** matches each row in table A with every row in table B satisfying the `ON` condition, keeping **only matched pairs**. Always write explicit `INNER JOIN ... ON` instead of legacy comma joins (`FROM a, b WHERE ...`), because forgetting a `WHERE` link silently creates a catastrophic Cartesian product (`m × n` rows).',
          keyConcepts: ['`INNER JOIN` drops unmatched rows from both left and right tables.', 'Qualify shared column names with table aliases (`s.id`, `o.student_id`).', 'Check cardinality: 1:1, 1:N, or M:N predicts joined output row count.', 'Explicit `JOIN ... ON` separates link rules from `WHERE` filters clearly.'],
          examples: [{ title: 'Placed Students & Companies', body: 'Return only students who received offers.', language: 'sql', code: `SELECT s.name, o.company
FROM students s
INNER JOIN offers o ON s.id = o.student_id
ORDER BY s.name ASC;`, explanation: 'Rohan has no matching offer row, so INNER JOIN excludes Rohan and returns Asha and Meera.' }],
          practiceTask: 'Solve **Placed Students & Companies** (`sql-join-placements`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Omitting table alias prefix on ambiguous `id` column.', 'Using `NATURAL JOIN` (fragile if two unrelated tables later share a column like `updated_at`!).'],
          quickRevision: ['What happens to unmatched rows during an `INNER JOIN`?', 'Why avoid `NATURAL JOIN` in production schemas?'],
          completionTask: 'Get `ACCEPTED` on `sql-join-placements`.',
          sandboxNote: 'Fully supported in SQL.js WASM.',
          refLessonId: 'les-sql-joins',
          resources: [{ type: 'sql', label: 'Placed Students & Companies', refId: 'sql-join-placements' }],
        },
        {
          id: 'lp-s02-d37', orderIndex: 2, dayNumber: 37,
          title: 'LEFT JOIN & Anti-Join Pattern (Finding Missing Rows)',
          lessonType: 'PRACTICE', estimatedMinutes: 45,
          objective: 'Preserve every left-table row and identify unmatched records using `LEFT JOIN ... WHERE r.id IS NULL`.',
          explanation: '`LEFT OUTER JOIN` returns **every row from the left table**, attaching matched right-table columns when found and filling **`NULL`**s when no match exists. Filtering `WHERE o.id IS NULL` immediately afterward turns it into a crisp **anti-join**—answering "which students still have zero offers?" or "which users never logged in?".',
          keyConcepts: ['Preserve ALL left rows even when the right side has 0 matches.', 'Anti-join idiom: `LEFT JOIN right r ON ... WHERE r.primary_key IS NULL`.', 'Watch `ON` vs `WHERE` placement! Filtering a right-table column in `WHERE` kills NULL-padded rows.', 'Test `r.primary_key IS NULL`, NOT a nullable column on the right table!'],
          examples: [{ title: 'Students Without Offers (Anti-Join)', body: 'Find unplaced students accurately.', language: 'sql', code: `SELECT s.name
FROM students s
LEFT JOIN offers o ON s.id = o.student_id
WHERE o.id IS NULL
ORDER BY s.name ASC;`, explanation: 'Rohan and Kiran receive NULL-padded offer rows and survive `WHERE o.id IS NULL`.' }],
          practiceTask: 'Solve **Students Without Offers** (`sql-left-join-unplaced`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Filtering `WHERE o.company = \'Acme\'` after a `LEFT JOIN`, accidentally converting it back into an `INNER JOIN`!', 'Testing a nullable attribute column (`WHERE o.package_lpa IS NULL`) instead of the right-table primary key (`o.id IS NULL`).'],
          quickRevision: ['What is the difference between putting `o.company = \'Acme\'` in `ON` vs `WHERE` on a `LEFT JOIN`?', 'Which column should an anti-join test for `IS NULL`?'],
          completionTask: 'Get `ACCEPTED` on `sql-left-join-unplaced`.',
          sandboxNote: 'Fully supported in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Students Without Offers', refId: 'sql-left-join-unplaced' }],
        },
        {
          id: 'lp-s02-d38', orderIndex: 3, dayNumber: 38,
          title: 'RIGHT JOIN & FULL OUTER JOIN Concepts',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Understand right/full outer preservation semantics and emulate both cleanly in SQLite/MySQL.',
          explanation: '`RIGHT JOIN` is simply the mirror image of `LEFT JOIN` (preserving all right-table rows)—most engineers rewrite `A RIGHT JOIN B` as **`B LEFT JOIN A`** for consistent left-to-right readability! **`FULL OUTER JOIN`** keeps *all* rows from **both** tables, matching pairs where keys agree and padding `NULL` on whichever side lacked a match—ideal for reconciling two snapshots ("find added, removed, and changed rows").',
          keyConcepts: ['`A RIGHT JOIN B` is semantically identical to `B LEFT JOIN A`.', '`FULL OUTER JOIN` preserves unmatched rows on BOTH left and right sides.', 'Legacy SQLite (<3.39) & MySQL lack native `FULL OUTER JOIN`: emulate via `LEFT JOIN UNION ALL` + anti-join `RIGHT`/`LEFT`!', 'Reconciliation query: `WHERE a.id IS NULL OR b.id IS NULL` surfaces orphans on both sides.'],
          examples: [{ title: 'Portable FULL OUTER JOIN Emulation', body: 'Simulate FULL OUTER JOIN cleanly in any SQL dialect.', language: 'sql', code: `SELECT s.name, o.company
FROM students s LEFT JOIN offers o ON s.id = o.student_id
UNION ALL
SELECT s.name, o.company
FROM offers o LEFT JOIN students s ON s.id = o.student_id
WHERE s.id IS NULL;`, explanation: 'Branch 1 keeps all matched + left-only rows; Branch 2 adds strictly right-only orphan rows using `UNION ALL` (no duplicate drop!).' }],
          practiceTask: 'Trace the emulation above if offer #99 belongs to deleted `student_id = 999` and verify offer #99 appears exactly once.',
          commonMistakes: ['Using `UNION` instead of `UNION ALL` + `WHERE s.id IS NULL`, silently collapsing legitimate duplicate rows.', 'Forgetting `WHERE s.id IS NULL` on the second branch, duplicating every matched row twice!'],
          quickRevision: ['Why do most teams rewrite `RIGHT JOIN` as `LEFT JOIN`?', 'How do you emulate `FULL OUTER JOIN` in MySQL or older SQLite?'],
          completionTask: 'Document both native `FULL OUTER JOIN` and portable emulation syntax.',
          sandboxNote: 'Environment note: Native `RIGHT` / `FULL OUTER JOIN` was added in SQLite 3.39+; older SQL.js builds require the `LEFT JOIN` + `UNION ALL` emulation shown here. PostgreSQL supports all join types natively.',
        },
        {
          id: 'lp-s02-d39', orderIndex: 4, dayNumber: 39,
          title: 'ON Clause vs WHERE Clause Filter Placement',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Predict exact row-count changes when moving predicates between `ON` and `WHERE` on outer joins.',
          explanation: 'On an **`INNER JOIN`**, putting a predicate in `ON` or `WHERE` yields identical results. On a **`LEFT JOIN`**, they behave **completely differently**! Conditions inside `ON` restrict *which right-table rows match*, while STILL keeping every left-table row (with `NULL`s if unmatched). Conditions inside `WHERE` filter *the joined result afterward*, throwing away unmatched left-table rows whose right column is `NULL`!',
          keyConcepts: ['`INNER JOIN`: `ON` filter ≈ `WHERE` filter.', '`LEFT JOIN`: right-table filter in `ON` keeps unmatched left rows; in `WHERE` removes them!', '`LEFT JOIN` left-table filters belong in `WHERE`.', 'Classic interview trick: "Why did my `LEFT JOIN` return only 2 of 5 students?"'],
          examples: [{ title: 'Keeping All Students While Showing Only Acme Offers', body: 'Place `o.company = \'Acme\'` in `ON`, NOT `WHERE`.', language: 'sql', code: `SELECT s.name, o.company
FROM students s
LEFT JOIN offers o
  ON s.id = o.student_id AND o.company = 'Acme'
ORDER BY s.name ASC;`, explanation: 'Asha shows `Acme`, while Rohan and Meera still appear with `NULL` company!' }],
          practiceTask: 'Run this query inside `sql-join-placements` sandbox, then move `o.company = \'Acme\'` to `WHERE` and observe Meera & Rohan vanish.',
          commonMistakes: ['Putting right-table conditions like `AND o.year = 2026` in `WHERE` on a `LEFT JOIN`.', 'Putting left-table filters like `AND s.branch = \'CSE\'` in `ON` on a `LEFT JOIN` (still returns non-CSE rows with NULLs!).'],
          quickRevision: ['Compare row counts when a right-table filter sits in `ON` vs `WHERE` during a `LEFT JOIN`.', 'On which join type do `ON` and `WHERE` produce identical output?'],
          completionTask: 'Verify both queries in the sandbox and record the row-count difference.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
        },
        {
          id: 'lp-s02-d40', orderIndex: 5, dayNumber: 40,
          title: 'Self-Joins & Hierarchical Relationships',
          lessonType: 'PRACTICE', estimatedMinutes: 45,
          objective: 'Join a table to itself using distinct aliases to traverse manager/mentor trees and row pairs.',
          explanation: 'A **self-join** links rows inside the *same* table—for example, `employees` storing `manager_id` pointing to another employee’s `id`, or `members` storing `mentor_id`. Distinct table aliases (`s` for student/employee, `m` for mentor/manager) are **mandatory** so SQL treats the single table as two logical copies. Use `INNER JOIN` to exclude root leaders with `mentor_id IS NULL`, or `LEFT JOIN` to keep them too!',
          keyConcepts: ['Alias both copies unambiguously (`s` vs `m`, `e1` vs `e2`).', '`LEFT JOIN` preserves the CEO/root mentor whose foreign key is `NULL`.', 'Self-joins also compare consecutive or sibling pairs (`a.id < b.id` prevents symmetric duplicates `(A,B)` and `(B,A)`!).', 'Deep arbitrary-depth trees require **recursive CTEs** (Module 8).'],
          examples: [{ title: 'Student–Mentor Pairing', body: 'Return student and mentor names side by side.', language: 'sql', code: `SELECT s.name AS student_name, m.name AS mentor_name
FROM members s
INNER JOIN members m ON s.mentor_id = m.id
ORDER BY s.name ASC;`, explanation: 'Asha (`mentor_id = NULL`) has no mentor, so INNER JOIN returns Rohan→Asha, Meera→Asha, and Kiran→Rohan.' }],
          practiceTask: 'Solve **Student-Mentor Pairs (Self Join)** (`sql-self-join-mentor`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Swapping `s.id = m.mentor_id` instead of `s.mentor_id = m.id` (reverses mentor and mentee!).', 'Forgetting `a.id < b.id` when generating unique unordered pairs.'],
          quickRevision: ['How do you include root members who have NO mentor?', 'Why write `a.id < b.id` instead of `a.id <> b.id` when finding unique pairs?'],
          completionTask: 'Get `ACCEPTED` on `sql-self-join-mentor`.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Student-Mentor Pairs (Self Join)', refId: 'sql-self-join-mentor' }],
        },
        {
          id: 'lp-s02-d41', orderIndex: 6, dayNumber: 41,
          title: 'Multi-Table Joins & CROSS JOIN Awareness',
          lessonType: 'PRACTICE', estimatedMinutes: 50,
          objective: 'Chain 3+ tables cleanly with `GROUP BY` and recognize legitimate vs accidental Cartesian products.',
          explanation: 'Real placement schemas link `students → offers → companies → drives` in chains. Join each step cleanly using foreign keys, aggregate carefully at the intended grain, and verify cardinality before trusting totals. **`CROSS JOIN`** intentionally computes every `(A, B)` pair (e.g., generating a full calendar × student attendance matrix)—powerful when intentional, disastrous when caused by a missing `ON` condition!',
          keyConcepts: ['Chain joins step-by-step verifying row count after each join.', '1-to-many join before `SUM` duplicates parent rows (fan-out trap!).', '`CROSS JOIN` produces `|A| × |B|` rows—ideal for scaffolding dense grids.', 'Check `GROUP BY` grain matches the final output entity.'],
          examples: [{ title: 'Average Offer Package by Branch', body: 'Join students and offers then aggregate by branch.', language: 'sql', code: `SELECT s.branch,
       COUNT(*) AS offer_count,
       ROUND(AVG(o.package_lpa), 2) AS avg_package
FROM students s
INNER JOIN offers o ON s.id = o.student_id
GROUP BY s.branch
ORDER BY avg_package DESC, s.branch ASC;`, explanation: 'Joins student branch context onto each offer row before grouping offers by branch.' }],
          practiceTask: 'Solve **Average Offer Package By Branch** (`sql-multi-table-offers`) in Launchpad’s SQL Sandbox.',
          commonMistakes: ['Counting `students` rows directly after joining two 1-to-many child tables (multiplies counts `m × n`!).', 'Forgetting an `ON` condition between tables, accidentally creating a Cartesian product.'],
          quickRevision: ['How big is a `CROSS JOIN` between 50 students and 30 calendar days?', 'How do you spot an unintended fan-out join quickly?'],
          completionTask: 'Get `ACCEPTED` on `sql-multi-table-offers`.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Average Offer Package By Branch', refId: 'sql-multi-table-offers' }],
        },
        {
          id: 'lp-s02-d42', orderIndex: 7, dayNumber: 42,
          title: 'Module 6 Assessment: Join Mastery & Cardinality Check',
          lessonType: 'ASSESSMENT', estimatedMinutes: 45,
          objective: 'Solve all four join exercises without hints and diagnose join cardinality edge cases.',
          explanation: 'Mastering joins separates casual SQL readers from interview-ready engineers. Before advancing to subqueries, verify you can immediately pick the right join (`INNER`, `LEFT`, anti-join, `FULL`, self-join, `CROSS`), place predicates safely in `ON` vs `WHERE`, and predict exact output row counts when duplicates or `NULL` join keys appear.',
          keyConcepts: ['`NULL = NULL` does NOT match in `JOIN ... ON`!', 'Duplicate keys on both sides produce `k₁ × k₂` matched rows.', 'Anti-join with `LEFT JOIN ... WHERE r.pk IS NULL` finds missing links cleanly.', 'Always inspect join grain before summing financial or score columns.'],
          examples: [{ title: 'Join Key Duplicate Math Check', body: 'Predict output row count before executing.', language: 'text', code: `Table A key 'x': 2 rows
Table B key 'x': 3 rows
INNER JOIN on key -> 2 × 3 = 6 rows!
Table A key NULL (1 row) + Table B key NULL (1 row) -> 0 matched rows on A.k = B.k.`, explanation: 'Standard equality joins never pair `NULL` with `NULL`.' }],
          practiceTask: 'Re-verify `sql-join-placements`, `sql-left-join-unplaced`, `sql-self-join-mentor`, and `sql-multi-table-offers` cleanly.',
          commonMistakes: ['Assuming `NULL` foreign keys match `NULL` keys in another table during a join.', 'Assuming `INNER JOIN` preserves rows from the table listed first.'],
          quickRevision: ['If table A has 3 rows with key `1` and table B has 2 rows with key `1`, how many rows does `INNER JOIN` emit?', 'Do `NULL` keys match on `A.k = B.k`?'],
          completionTask: 'Confirm all 4 Module 6 SQL Sandbox exercises return `ACCEPTED`.',
          sandboxNote: 'All 4 exercises run live in Launchpad’s SQL.js WASM sandbox.',
          refLessonId: 'csf-dbms-sql-joins',
        },
      ],
    },
    {
      id: 'lp-s02-m07',
      orderIndex: 7,
      title: 'Subqueries & Correlated Subqueries',
      dayRange: 'Days 43–49',
      summary: 'Nest scalar, column, row, EXISTS/NOT EXISTS, and correlated subqueries cleanly and know when joins/CTEs run faster.',
      estimatedMinutes: 315,
      assessmentNote: 'Pass `sql-above-avg` and `sql-correlated-top-branch` cleanly in Launchpad’s SQL Sandbox.',
      lessons: [
        {
          id: 'lp-s02-d43', orderIndex: 1, dayNumber: 43,
          title: 'Scalar Subqueries in WHERE & SELECT',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Compare row values against single computed metrics using scalar subqueries safely.',
          explanation: 'A **scalar subquery** returns **at most 1 row and 1 column**—like `(SELECT AVG(score) FROM scores)`—letting you compare every individual row against a dynamic cohort aggregate inside `WHERE`. If a scalar subquery ever returns `>1` row, the database raises a runtime error; if it returns `0` rows, it evaluates to `NULL`.',
          keyConcepts: ['Scalar subquery shape: `<= 1 row × 1 column`.', 'Runs once independently when non-correlated.', 'Use `WHERE score > (SELECT AVG(score) FROM scores)` because aggregates cannot sit directly inside `WHERE`.', 'Returning 2+ rows throws a cardinality error at runtime.'],
          examples: [{ title: 'Above Average Scorers', body: 'Find students strictly exceeding cohort average.', language: 'sql', code: `SELECT name
FROM scores
WHERE score > (SELECT AVG(score) FROM scores)
ORDER BY score DESC;`, explanation: 'Inner query returns `75.0`; outer query keeps Asha (`90`) and Meera (`80`).' }],
          practiceTask: 'Solve **Above Average Scorers** (`sql-above-avg`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Writing `WHERE score > AVG(score)` directly (illegal SQL!).', 'Using `=` with a subquery that could return multiple tied maximums.'],
          quickRevision: ['What error occurs if a scalar subquery returns 2 rows?', 'What does a scalar subquery evaluate to if it returns 0 rows?'],
          completionTask: 'Get `ACCEPTED` on `sql-above-avg`.',
          sandboxNote: 'Fully supported in SQL.js WASM.',
          refLessonId: 'csf-dbms-subqueries',
          resources: [{ type: 'sql', label: 'Above Average Scorers', refId: 'sql-above-avg' }],
        },
        {
          id: 'lp-s02-d44', orderIndex: 2, dayNumber: 44,
          title: 'Multi-Row Subqueries: IN, ANY & ALL',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Filter against dynamic sets of rows safely and compare `IN`/`ANY`/`ALL` portability.',
          explanation: 'When a subquery returns 1 column and *multiple* rows, compare using set operators: `IN`, `EXISTS`, `ANY`/`SOME`, or `ALL`. `x > ALL (subquery)` means `x` exceeds **every** non-null value returned (equivalent to `> MAX` if non-empty!). `x > ANY (subquery)` means `x` exceeds **at least one** value (equivalent to `> MIN`). Note that SQLite omits `ANY`/`ALL`—always rewrite them cleanly using `MAX`/`MIN` or `EXISTS` for maximum portability!',
          keyConcepts: ['`IN (SELECT ...)` checks membership against a dynamic column list.', '`> ALL (...)` = strictly greater than every value; false if subquery contains `NULL`!', '`> ANY (...)` = strictly greater than at least one value.', 'SQLite lacks `ANY`/`ALL`—use `> (SELECT MAX(...))` / `EXISTS`.'],
          examples: [{ title: 'Portable Equivalent of > ALL', body: 'Beat every score in ECE portably across SQLite & Postgres.', language: 'sql', code: `-- Portable across ALL engines (including SQLite):
SELECT name, score
FROM scores
WHERE score > (SELECT MAX(score) FROM scores WHERE branch = 'ECE');`, explanation: 'Produces the same intent as `> ALL` when ECE is non-empty (guard `COALESCE` if empty!).' }],
          practiceTask: 'Contrast `x > ALL (SELECT y ...)` on an empty subquery (vacuously TRUE!) vs `x > (SELECT MAX(y) ...)` (UNKNOWN/filtered out).',
          commonMistakes: ['Forgetting `NOT IN` breaks completely whenever the subquery emits even one `NULL`.', 'Expecting SQLite to accept `> ANY (...)` or `> ALL (...)` syntax.'],
          quickRevision: ['What is the difference between `> ANY` and `> ALL`?', 'Why does SQLite prefer `MAX`/`MIN` or `EXISTS` instead of `ANY`/`ALL`?'],
          completionTask: 'Save portable rewrites for `ANY`, `ALL`, and nullable `NOT IN`.',
          sandboxNote: 'SQLite/SQL.js does NOT support `ANY`/`ALL` keywords; PostgreSQL/MySQL do.',
        },
        {
          id: 'lp-s02-d45', orderIndex: 3, dayNumber: 45,
          title: 'Correlated Subqueries: Row-by-Row Reference',
          lessonType: 'PRACTICE', estimatedMinutes: 50,
          objective: 'Write correlated subqueries referencing the outer table alias to compare each row against its own group.',
          explanation: 'Unlike an independent scalar subquery, a **correlated subquery** references an alias from the **outer query** (`WHERE s2.branch = s1.branch`). Conceptually it re-evaluates *for each outer row*—allowing you to find students scoring above **their own branch’s** average! On huge tables, optimizers often decorrelate these into hash joins, though window functions (`AVG(...) OVER (PARTITION BY branch)`) are frequently cleaner and guaranteed single-pass.',
          keyConcepts: ['Outer alias (`s1`) is visible inside the inner `WHERE` clause.', 'Conceptually executes once per outer candidate row (`O(N²)` naive if unindexed!).', 'Always index the correlation column (`branch`, `student_id`) on real production tables.', 'Window functions offer a clean single-pass alternative for group-comparison queries.'],
          examples: [{ title: 'Above Own Branch Average', body: 'Compare each student only to peers inside the same branch.', language: 'sql', code: `SELECT s1.branch, s1.name, s1.score
FROM scores s1
WHERE s1.score > (
  SELECT AVG(s2.score)
  FROM scores s2
  WHERE s2.branch = s1.branch
)
ORDER BY s1.branch ASC, s1.score DESC;`, explanation: 'CSE average is `80` (Asha `90` passes); ECE average is `75` (Rohan `84` passes).' }],
          practiceTask: 'Solve **Above Branch Average (Correlated Subquery)** (`sql-correlated-top-branch`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Writing `WHERE branch = branch` without distinct aliases `s1`/`s2` (always compares `s2.branch` to itself!).', 'Using an unindexed correlation column on huge tables without checking performance.'],
          quickRevision: ['What makes a subquery "correlated"?', 'How would you rewrite `sql-correlated-top-branch` using a window function later?'],
          completionTask: 'Get `ACCEPTED` on `sql-correlated-top-branch`.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Above Branch Average (Correlated Subquery)', refId: 'sql-correlated-top-branch' }],
        },
        {
          id: 'lp-s02-d46', orderIndex: 4, dayNumber: 46,
          title: 'EXISTS & NOT EXISTS (NULL-Safe Semi/Anti Joins)',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Use `EXISTS` / `NOT EXISTS` to check presence accurately without duplicates or `NULL` traps.',
          explanation: '`EXISTS (SELECT 1 FROM ... WHERE ...)` returns `TRUE` the moment the **first matching row** is found (**short-circuiting!**) and never duplicates outer rows—even when the inner table has 100 matches! Better yet, **`NOT EXISTS`** is **100% immune to the `NULL` trap** that silently empties `NOT IN` queries. That makes `EXISTS`/`NOT EXISTS` the gold standard for semi-joins and anti-joins in production SQL.',
          keyConcepts: ['`EXISTS` stops scanning as soon as 1 match appears (short-circuit).', '`SELECT 1` inside `EXISTS` signals intent—the projected expression is ignored.', '`NOT EXISTS` handles `NULL`s safely unlike `NOT IN`.', 'Never multiplies outer rows like an ungrouped `INNER JOIN` can.'],
          examples: [{ title: 'Finding Placed & Unplaced Students With EXISTS', body: 'Replace `IN` / `NOT IN` safely.', language: 'sql', code: `SELECT s.name
FROM students s
WHERE NOT EXISTS (
  SELECT 1 FROM offers o WHERE o.student_id = s.id
)
ORDER BY s.name ASC;`, explanation: 'Identical safe anti-join output to `LEFT JOIN ... WHERE o.id IS NULL`, immune to NULL bugs.' }],
          practiceTask: 'Rewrite `sql-left-join-unplaced` using `NOT EXISTS` inside the SQL Sandbox and verify identical output!',
          commonMistakes: ['Forgetting the correlation `WHERE o.student_id = s.id` inside `EXISTS` (returns ALL rows whenever `offers` is non-empty!).', 'Using `NOT IN` on a nullable column instead of `NOT EXISTS`.'],
          quickRevision: ['Give 2 reasons `NOT EXISTS` beats `NOT IN` in production SQL.', 'Does `SELECT 1` vs `SELECT *` inside `EXISTS` affect correctness?'],
          completionTask: 'Verify `NOT EXISTS` produces identical rows to `LEFT JOIN ... IS NULL` in the sandbox.',
          sandboxNote: 'Fully supported in SQL.js WASM, PostgreSQL, MySQL, and SQL Server.',
        },
        {
          id: 'lp-s02-d47', orderIndex: 5, dayNumber: 47,
          title: 'Subqueries in SELECT & Derived Tables in FROM',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Spot when correlated SELECT-list subqueries create N+1 query costs and flatten them cleanly with derived tables.',
          explanation: 'Placing a correlated scalar subquery inside `SELECT` (computing an offer count per row) is readable for tiny tables, yet dangerous on millions of rows if not decorrelated by the planner. **Derived tables** (subqueries inside `FROM (...) AS t`) act as inline temporary tables—solving multi-stage aggregations ("average of branch averages") cleanly before CTEs make them even easier to read.',
          keyConcepts: ['Derived tables inside `FROM (...) sub` MUST have an alias in PostgreSQL/MySQL.', 'Enables aggregate-of-an-aggregate (`AVG(branch_avg)`).', 'Prefer `LEFT JOIN` + pre-aggregated derived table over per-row correlated `SELECT` subqueries.', 'Module 8 replaces nested derived tables with readable top-down `WITH` CTEs.'],
          examples: [{ title: 'Average of Branch Averages (Derived Table)', body: 'SQL forbids `AVG(AVG(score))` directly—wrap inside FROM.', language: 'sql', code: `SELECT ROUND(AVG(t.branch_avg), 2) AS macro_avg
FROM (
  SELECT branch, AVG(score) AS branch_avg
  FROM scores
  GROUP BY branch
) AS t;`, explanation: 'Inner query emits 1 row per branch; outer query averages those branch averages cleanly.' }],
          practiceTask: 'Run this macro-average query on `scores` and compare against the overall student `AVG(score)`—explain why they differ when branch sizes are unequal!',
          commonMistakes: ['Omitting the alias `AS t` after `FROM (...)` (fails in PostgreSQL and MySQL).', 'Writing `AVG(AVG(x))` without a derived table or CTE.'],
          quickRevision: ['Why can macro average (mean of group means) differ from overall micro average?', 'Which engines require an alias on every `FROM (...)` derived table?'],
          completionTask: 'Save your macro vs micro average comparison.',
          sandboxNote: 'Fully supported in SQL.js WASM.',
        },
        {
          id: 'lp-s02-d48', orderIndex: 6, dayNumber: 48,
          title: 'Subquery vs JOIN vs EXISTS: Performance & Clarity Guide',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Select the clearest, safest construct among `JOIN`, `EXISTS`, `IN`, and correlated subqueries.',
          explanation: 'Three queries can return the exact same answer while differing wildly in readability, duplicate safety, and execution plan. Use **`JOIN`** when you need columns from *both* tables; **`EXISTS`/`NOT EXISTS`** when you only care *whether* a match exists (zero fan-out, NULL-safe!); **`IN`** for short literal lists or guaranteed non-null tiny sets; and **`CTE` / window functions** instead of deeply nested correlated subqueries.',
          keyConcepts: ['Need columns from table B? → `JOIN`.', 'Only checking existence/absence? → `EXISTS` / `NOT EXISTS`.', 'Filtering against a dynamic single value (`AVG`, `MAX`)? → scalar subquery or CTE.', 'Never use `DISTINCT` to paper over a duplicate-causing `INNER JOIN` when `EXISTS` solves it directly!'],
          examples: [{ title: 'Replacing JOIN + DISTINCT With EXISTS', body: 'Express intent directly without sorting duplicates.', language: 'sql', code: `-- Cleaner & avoids fan-out:
SELECT s.name
FROM students s
WHERE EXISTS (
  SELECT 1 FROM offers o WHERE o.student_id = s.id
);`, explanation: 'Even if Asha receives 5 offers, `EXISTS` returns Asha exactly once with zero `DISTINCT` sort.' }],
          practiceTask: 'Audit 2 prior queries you wrote and label whether `JOIN`, `EXISTS`, or scalar subquery communicates intent most cleanly.',
          commonMistakes: ['Reflexively reaching for `SELECT DISTINCT` whenever a join creates duplicates.', 'Using `EXISTS` when you actually need to display columns from the joined child table.'],
          quickRevision: ['When does `EXISTS` clearly beat `INNER JOIN ... DISTINCT`?', 'When is `JOIN` strictly necessary over `EXISTS`?'],
          completionTask: 'Write your 4-row decision rule mapping question type → preferred SQL idiom.',
          sandboxNote: 'Always validate execution plans with `EXPLAIN` (SQLite) or `EXPLAIN ANALYZE` (PostgreSQL) on real datasets.',
        },
        {
          id: 'lp-s02-d49', orderIndex: 7, dayNumber: 49,
          title: 'Module 7 Checkpoint: Subquery Drill',
          lessonType: 'ASSESSMENT', estimatedMinutes: 45,
          objective: 'Verify mastery of scalar, correlated, derived-table, and `NOT EXISTS` patterns.',
          explanation: 'Test both subquery exercises back to back without notes, plus one mental trace explaining why `NOT IN (1, NULL)` returns zero rows. Next up in Module 8: refactoring nested spaghetti subqueries into crisp, top-down **Common Table Expressions (CTEs)**!',
          keyConcepts: ['Scalar = max 1×1 output.', 'Correlated = references outer alias.', '`NOT EXISTS` = NULL-safe anti-join.', 'Derived table = inline `FROM` query with alias.'],
          examples: [{ title: 'Interview Check: Nth Highest Score via Correlated Subquery', body: 'Classic concept check (Module 9 replaces this with `DENSE_RANK`).', language: 'sql', code: `-- 2nd highest distinct score: count strictly higher distinct scores = 1
SELECT DISTINCT s1.score
FROM scores s1
WHERE (
  SELECT COUNT(DISTINCT s2.score)
  FROM scores s2
  WHERE s2.score > s1.score
) = 1;`, explanation: 'Only the 2nd highest score has strictly 1 distinct score higher than itself—generalizes to any `N` using `= N - 1`!' }],
          practiceTask: 'Pass `sql-above-avg` and `sql-correlated-top-branch` cleanly in under 10 minutes, and trace the Nth-highest query above for `N = 2`.',
          commonMistakes: ['Forgetting `DISTINCT` inside `COUNT(DISTINCT s2.score)` when top scores tie!', 'Returning `LIMIT 1 OFFSET 1` blindly on tied maximums.'],
          quickRevision: ['Why does the correlated Nth-highest query need `DISTINCT` in both inner and outer queries?', 'Which modern feature in Module 9 replaces it cleanly in O(n log n)?'],
          completionTask: 'Confirm both Module 7 sandbox exercises show `ACCEPTED`.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
        },
      ],
    },
    {
      id: 'lp-s02-m08',
      orderIndex: 8,
      title: 'CTEs & Derived Tables',
      dayRange: 'Days 50–56',
      summary: 'Refactor nested queries into modular `WITH` CTEs, chain multi-stage pipelines, and traverse hierarchies with `WITH RECURSIVE`.',
      estimatedMinutes: 315,
      assessmentNote: 'Pass `sql-cte-top-branch` and `sql-cte-chain` inside Launchpad’s SQL Sandbox.',
      lessons: [
        {
          id: 'lp-s02-d50', orderIndex: 1, dayNumber: 50,
          title: 'Introducing Common Table Expressions (WITH)',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Replace deeply nested subqueries with readable top-down `WITH cte AS (...)` steps.',
          explanation: 'A **CTE (Common Table Expression)** names a temporary query step valid strictly for the duration of the single SQL statement following it. Instead of reading inside-out through four nested parentheses, you read SQL like clean prose from top to bottom: step 1 aggregates branch scores, step 2 filters winning branches! Bonus: unlike a derived table, a single CTE can be referenced **multiple times** inside the main query without copy-pasting logic.',
          keyConcepts: ['Syntax: `WITH cte_name AS (SELECT ...) SELECT ... FROM cte_name;`', 'Scoped strictly to the single statement following `WITH`.', 'Improves readability, debugging, and reuse dramatically.', 'Cannot include trailing semicolons between CTEs—separate with commas!'],
          examples: [{ title: 'Branch Average With CTE', body: 'Return branches whose average score is at least 80.', language: 'sql', code: `WITH branch_avg AS (
  SELECT branch, AVG(score) AS avg_score
  FROM results
  GROUP BY branch
)
SELECT branch
FROM branch_avg
WHERE avg_score >= 80
ORDER BY branch ASC;`, explanation: 'Separating aggregation (`branch_avg`) from filtering (`>= 80`) reads cleanly and avoids repeating `AVG(score)`.' }],
          practiceTask: 'Solve **Branch Average With CTE** (`sql-cte-top-branch`) in Launchpad’s SQL Sandbox.',
          commonMistakes: ['Putting `WITH` inside another `WHERE` awkwardly when a top-level `WITH` works cleanly.', 'Adding a second `WITH` keyword before the second CTE instead of a comma `,`.'],
          quickRevision: ['How long does a CTE exist in memory/schema?', 'How do you define two CTEs inside the same query?'],
          completionTask: 'Get `ACCEPTED` on `sql-cte-top-branch`.',
          sandboxNote: 'Fully supported in SQL.js WASM, PostgreSQL, MySQL 8+, and SQL Server.',
          refLessonId: 'les-sql-window',
          resources: [{ type: 'sql', label: 'Branch Average With CTE', refId: 'sql-cte-top-branch' }],
        },
        {
          id: 'lp-s02-d51', orderIndex: 2, dayNumber: 51,
          title: 'Chaining Multiple CTEs Into Data Pipelines',
          lessonType: 'PRACTICE', estimatedMinutes: 45,
          objective: 'Compose 2–3 sequential CTEs where later stages reference earlier CTEs cleanly.',
          explanation: 'Complex analytics prompts ("find branches whose total offers beat the average offers per branch") decompose naturally into chained CTEs: `branch_counts` computes counts per branch, `avg_cnt` averages those counts, and the final `SELECT` compares `branch_counts` against `avg_cnt`! Always keep each CTE focused on **one clear grain** and name it descriptively (`active_students`, `offer_totals`, `ranked_cohorts`).',
          keyConcepts: ['Separate multiple CTEs with commas; write `WITH` exactly ONCE.', 'Each CTE may reference previously declared CTEs above it.', 'Name CTEs after the *grain* they represent (`branch_counts`, not `cte1`).', 'Test each CTE independently during debugging by swapping the final `SELECT * FROM step_k`.'],
          examples: [{ title: 'Above-Average Branch Offer Count', body: 'Chain two CTEs cleanly.', language: 'sql', code: `WITH branch_counts AS (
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
ORDER BY offers_cnt DESC, branch ASC;`, explanation: 'CSE has 3 offers, ECE 2, IT 1 → avg = 2.0 → only CSE (`3 > 2.0`) returns.' }],
          practiceTask: 'Solve **Top Branch Share Of Total Offers** (`sql-cte-chain`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Repeating the `WITH` keyword on the second CTE.', 'Name collisions with real tables (avoid naming a CTE `offers` if you query real table `offers`!).'],
          quickRevision: ['Can CTE #1 reference CTE #2 declared below it?', 'What naming convention makes multi-CTE queries easy to debug?'],
          completionTask: 'Get `ACCEPTED` on `sql-cte-chain`.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Top Branch Share Of Total Offers', refId: 'sql-cte-chain' }],
        },
        {
          id: 'lp-s02-d52', orderIndex: 3, dayNumber: 52,
          title: 'CTE Materialization, Inlining & Optimizer Myths',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Understand how PostgreSQL 12+ and SQLite optimize CTEs and avoid assuming CTEs always cache or always inline.',
          explanation: 'Developers often assume CTEs always create a fast temporary cached table—OR always vanish at zero cost. In **PostgreSQL 12+**, single-use non-recursive CTEs are **inlined** by default (so outer `WHERE` filters can push down and hit indexes!), whereas multi-reference CTEs are materialized once to avoid duplicate work. You can even control this explicitly in Postgres with `AS MATERIALIZED` / `AS NOT MATERIALIZED` when benchmarking with `EXPLAIN ANALYZE`.',
          keyConcepts: ['CTE = readability construct, NOT an automatic temp-table speedup.', 'Postgres 12+ inlines single-reference CTEs; older versions acted as optimization fences.', 'Always verify hot query plans using `EXPLAIN ANALYZE` rather than guessing.', 'Use CTEs to eliminate duplicated sub-aggregations cleanly.'],
          examples: [{ title: 'PostgreSQL Explicit Materialization Control', body: 'Dialect reference (do NOT run `EXPLAIN ANALYZE` in WASM sandbox).', language: 'sql', code: `-- PostgreSQL 12+ example:
WITH filtered AS NOT MATERIALIZED (
  SELECT id, branch, cgpa FROM students
)
SELECT * FROM filtered WHERE branch = 'CSE';`, explanation: 'Predicate `branch = \'CSE\'` pushes straight down to an index on `students(branch)`.' }],
          practiceTask: 'Contrast why pushing `WHERE branch = \'CSE\'` into CTE 1 matters more on 10M rows than filtering only in the final `SELECT`.',
          commonMistakes: ['Putting unfiltered `SELECT * FROM 50M_row_table` in CTE 1 hoping it stays fast.', 'Using `MATERIALIZED` keywords in SQL dialects that do not support them.'],
          quickRevision: ['What did PostgreSQL 12 change about CTE optimization?', 'When should you filter rows inside a CTE pipeline?'],
          completionTask: 'Save a 3-bullet note explaining inlining vs materialization.',
          sandboxNote: 'Note: `AS MATERIALIZED` / `EXPLAIN ANALYZE` are PostgreSQL-specific; SQL.js runs standard `WITH` syntax.',
        },
        {
          id: 'lp-s02-d53', orderIndex: 4, dayNumber: 53,
          title: 'CTEs vs Derived Tables vs Temp Tables vs Views',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Choose the right abstraction among CTEs, inline subqueries, views, and materialized/temp tables.',
          explanation: 'Four tools hold intermediate SQL results with very different lifetimes: **Derived tables** live inline inside one `FROM`; **CTEs** live for one statement cleanly; **Views** persist a reusable *query definition* (no stored rows, re-evaluated on read!); **Temp tables** store rows for one session (can even be indexed!); and **Materialized views** persist precomputed results physically until refreshed.',
          keyConcepts: ['CTE: single statement, zero persistence, readable multi-step flow.', 'View: saved query definition, always fresh, zero extra row storage.', 'Temp table: session-scoped materialized rows; supports explicit indexes for giant ETL steps.', 'Materialized view: cached disk snapshot (must be refreshed on schedule/events).'],
          examples: [{ title: 'Lifecycle Comparison Matrix', body: 'Pick the simplest tool that matches reuse scope.', language: 'text', code: `One-off small sub-step     -> Derived table or CTE
Multi-step readable query  -> Chained CTEs
Shared definition across apps -> VIEW
Slow reused heavy report   -> Materialized View (Postgres) / Summary Table`, explanation: 'Start with CTEs first; escalate to persisted views or summary tables only when reuse or latency demands it.' }],
          practiceTask: 'Classify 4 real app needs (dashboard total cached hourly, manager org query, shared active-students filter, 2-step ratio query) into the right tool.',
          commonMistakes: ['Assuming a regular SQL `VIEW` caches results automatically for faster queries.', 'Creating persistent temp tables for trivial one-step filters where a CTE is cleaner.'],
          quickRevision: ['Does a standard `CREATE VIEW` store rows on disk?', 'How does a Materialized View differ from a regular View?'],
          completionTask: 'Complete the 4-scenario abstraction mapping note.',
          sandboxNote: '`CREATE VIEW` / `TEMP TABLE` / `MATERIALIZED VIEW` are DDL features blocked in the read-only SQL Sandbox; run in PostgreSQL/SQLite locally to test.',
        },
        {
          id: 'lp-s02-d54', orderIndex: 5, dayNumber: 54,
          title: 'Recursive CTEs: Generating Series & Walking Trees',
          lessonType: 'LESSON', estimatedMinutes: 50,
          objective: 'Build `WITH RECURSIVE` queries with base anchor, `UNION ALL` recursive term, and safe termination guard.',
          explanation: 'Regular self-joins only walk fixed depth (`1` or `2` levels of managers). **`WITH RECURSIVE`** handles arbitrary depth—org charts, bill-of-materials, prerequisite graphs, and generating missing calendar dates! It requires two parts joined by `UNION ALL`: an **anchor member** (starting rows) and a **recursive member** referencing the CTE itself. Always enforce a termination condition (like `n < 10` or cycle-guard depth `< 20`) to prevent infinite loops!',
          keyConcepts: ['Structure: `anchor UNION ALL recursive_step WHERE stop_condition`.', 'Generates dense date spines (`1..30`) to fill zero-activity days in charts.', 'Walks parent-child hierarchies returning exact `depth` and `path`.', 'Add `depth < 50` (or `CYCLE` guard in Postgres 14+) to avoid infinite loops on cyclic data!'],
          examples: [{ title: 'Generating Numbers 1..5 via Recursive CTE', body: 'Run live inside ANY SQL.js sandbox tab!', language: 'sql', code: `WITH RECURSIVE nums(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM nums WHERE n < 5
)
SELECT n FROM nums;`, explanation: 'Anchor emits `1`; recursive step adds `1` until `WHERE n < 5` halts cleanly at `5`.' }],
          practiceTask: 'Run the `1..5` recursive CTE inside any Launchpad SQL Sandbox problem, then modify it to generate powers of 2 (`1, 2, 4, 8, 16, 32`).',
          commonMistakes: ['Writing `WHERE n <= 5` instead of `n < 5` (emits `6`!).', 'Forgetting a cycle guard on graph/mentor tables that might contain A→B→A loops!'],
          quickRevision: ['What are the two required halves of a `WITH RECURSIVE` CTE?', 'How do you guard against cycles in an org-chart table?'],
          completionTask: 'Run your recursive powers-of-2 query inside the sandbox and verify exact output.',
          sandboxNote: 'Fully runnable in Launchpad’s SQL.js WASM sandbox (must stay read-only `WITH RECURSIVE ... SELECT`).',
        },
        {
          id: 'lp-s02-d55', orderIndex: 6, dayNumber: 55,
          title: 'Refactoring Spaghetti Subqueries Into Clean CTEs',
          lessonType: 'PRACTICE', estimatedMinutes: 45,
          objective: 'Rewrite a deeply nested derived-table query into clean self-documenting CTE stages.',
          explanation: 'Interviewers care deeply about code hygiene as well as output correctness. Practice taking any 3-level nested query and splitting it into crisp named CTEs where every stage has a single responsibility, explicit column names (no `SELECT *`), aligned indentation, and clear alias conventions. Debugging becomes trivial because you can inspect any intermediate CTE with a 1-line `SELECT * FROM stage_name LIMIT 10`.',
          keyConcepts: ['One logical step per CTE.', 'Explicit column projection inside every stage.', 'Debug by terminating at CTE #1, then #2, then final output.', 'Document subtle assumptions (e.g., excluding NULLs or tying order) in a 1-line SQL comment.'],
          examples: [{ title: 'Self-Join + CTE Org Depth Preview', body: 'Find root mentors and total mentees cleanly.', language: 'sql', code: `WITH pairs AS (
  SELECT s.name AS student_name, m.name AS mentor_name
  FROM members s
  INNER JOIN members m ON s.mentor_id = m.id
)
SELECT mentor_name, COUNT(*) AS mentee_count
FROM pairs
GROUP BY mentor_name
ORDER BY mentee_count DESC, mentor_name ASC;`, explanation: 'Separating pairing from grouping makes intent clear in two seconds.' }],
          practiceTask: 'Run the query above in `sql-self-join-mentor` sandbox and verify Asha has `2` mentees and Rohan has `1`.',
          commonMistakes: ['Over-fragmenting a 3-line query into 5 unnecessary CTEs (keep balance!).', 'Leaving intermediate debug `SELECT *` columns leaking into final API payloads.'],
          quickRevision: ['How do you debug the middle stage of a 4-CTE query?', 'Why avoid `SELECT *` inside shared CTE stages?'],
          completionTask: 'Save one refactored CTE query replacing a nested subquery you wrote earlier.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
        },
        {
          id: 'lp-s02-d56', orderIndex: 7, dayNumber: 56,
          title: 'Module 8 Checkpoint: CTE Mastery & Readiness',
          lessonType: 'ASSESSMENT', estimatedMinutes: 45,
          objective: 'Verify both CTE sandbox exercises plus recursive series generation cleanly.',
          explanation: 'CTEs unlock every complex interview problem ahead—especially pairing cleanly with **Window Functions** in Module 9 (since SQL forbids filtering window functions directly inside `WHERE`!). Verify you can write chained CTEs and `WITH RECURSIVE` from scratch without notes.',
          keyConcepts: ['CTE + final filter solves top-N per group cleanly.', '`WITH RECURSIVE` solves series + arbitrary trees.', 'Comma separates multiple CTEs.', 'Explicit column names prevent broken downstream stages.'],
          examples: [{ title: 'CTE + Window Preview', body: 'Prepare for Module 9: rank inside CTE, filter outside.', language: 'sql', code: `WITH ranked AS (
  SELECT branch, name, score,
         DENSE_RANK() OVER (PARTITION BY branch ORDER BY score DESC) AS rnk
  FROM marks
)
SELECT branch, name, score FROM ranked WHERE rnk = 1;`, explanation: 'Because window functions run AFTER `WHERE`, wrapping them in a CTE lets you filter `WHERE rnk = 1` cleanly!' }],
          practiceTask: 'Re-verify `sql-cte-top-branch` and `sql-cte-chain` pass cleanly with zero hints.',
          commonMistakes: ['Trying to filter `WHERE DENSE_RANK() OVER (...) = 1` directly without a CTE/subquery.', 'Using `UNION` instead of `UNION ALL` inside `WITH RECURSIVE` unnecessarily.'],
          quickRevision: ['Why do CTEs pair so naturally with window functions?', 'How do you emulate `generate_series(1, 7)` in SQLite?'],
          completionTask: 'Confirm both Module 8 sandbox exercises show `ACCEPTED`.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
        },
      ],
    },
    {
      id: 'lp-s02-m09',
      orderIndex: 9,
      title: 'Window Functions & Ranking',
      dayRange: 'Days 57–63',
      summary: 'Master OVER, PARTITION BY, ORDER BY, ROW_NUMBER, RANK, DENSE_RANK, LAG/LEAD, running totals, and frame clauses.',
      estimatedMinutes: 330,
      assessmentNote: 'Pass `sql-window-rank`, `sql-window-lag-growth`, and `sql-window-row-number` cleanly.',
      lessons: [
        {
          id: 'lp-s02-d57', orderIndex: 1, dayNumber: 57,
          title: 'Window Function Mental Model: OVER() vs GROUP BY',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Understand how `OVER (...)` computes group-aware metrics while preserving every individual input row.',
          explanation: '`GROUP BY` **collapses** 10 rows into 2 summary rows, losing individual names and IDs. A **window function** (`func(...) OVER (PARTITION BY ... ORDER BY ...)`) keeps **all 10 rows intact** while attaching group averages, ranks, or previous-row values beside each row! Remember: window functions execute **after `WHERE`, `GROUP BY`, and `HAVING`**, right before `ORDER BY`—so you always wrap them in a CTE/subquery to filter on their output.',
          keyConcepts: ['`GROUP BY` shrinks rows; `OVER()` preserves every row.', '`PARTITION BY` splits rows into independent windows (like temporary groups).', '`ORDER BY` inside `OVER()` defines sequence inside each window (required for ranks, LAG/LEAD, running sums).', 'Filter window results in an outer query via CTE (`WHERE rnk = 1`).'],
          examples: [{ title: 'Row Score Alongside Branch Average (Single Pass!)', body: 'Attach branch average to every student without self-joins or subqueries.', language: 'sql', code: `SELECT branch, name, score,
       ROUND(AVG(score) OVER (PARTITION BY branch), 2) AS branch_avg
FROM scores
ORDER BY branch ASC, score DESC;`, explanation: 'Computes the same branch average as Module 7’s correlated subquery in one crisp pass!' }],
          practiceTask: 'Run this query inside `sql-correlated-top-branch` sandbox and compare output vs the correlated subquery.',
          commonMistakes: ['Putting a window function directly inside `WHERE` (forbidden in standard SQL!).', 'Assuming `ORDER BY` inside `OVER()` sorts the final query output (always add an outer `ORDER BY`!).'],
          quickRevision: ['What is the biggest difference between `GROUP BY` and `OVER (PARTITION BY ...)`?', 'Why do you need an outer `ORDER BY` even when `OVER()` already contains `ORDER BY`?'],
          completionTask: 'Save your single-pass window rewrite of `sql-correlated-top-branch`.',
          sandboxNote: 'Full SQLite window-function support (SQL.js WASM includes SQLite 3.40+ window engine!).',
          refLessonId: 'les-sql-window',
        },
        {
          id: 'lp-s02-d58', orderIndex: 2, dayNumber: 58,
          title: 'Ranking Functions: ROW_NUMBER, RANK & DENSE_RANK',
          lessonType: 'PRACTICE', estimatedMinutes: 50,
          objective: 'Choose accurately among `ROW_NUMBER`, `RANK`, and `DENSE_RANK` when ties occur.',
          explanation: 'The three ranking functions behave identically when values are unique—and diverge dramatically on **ties** `[95, 95, 90]`: **`ROW_NUMBER()`** emits strictly unique sequential integers (`1, 2, 3` — arbitrary tie break unless you add a unique tie-breaker!). **`RANK()`** shares tied rank and **skips gaps** (`1, 1, 3`). **`DENSE_RANK()`** shares tied rank with **no gaps** (`1, 1, 2`)—making `DENSE_RANK() = 2` the exact universal formula for "2nd highest distinct score"!',
          keyConcepts: ['Scores `[95, 95, 90]` → `ROW_NUMBER: 1,2,3` | `RANK: 1,1,3` | `DENSE_RANK: 1,1,2`.', 'Always add a deterministic tie-breaker (e.g., `id ASC`) when using `ROW_NUMBER()`.', 'Use `DENSE_RANK() = N` for "Nth highest distinct value" (safe with ties!).', 'Use `ROW_NUMBER() <= K` for strict "at most K latest rows per group".'],
          examples: [{ title: 'Top Scorer Per Branch (DENSE_RANK)', body: 'Keep all tied top scorers per branch.', language: 'sql', code: `WITH ranked AS (
  SELECT branch, name, score,
         DENSE_RANK() OVER (PARTITION BY branch ORDER BY score DESC) AS rnk
  FROM marks
)
SELECT branch, name, score
FROM ranked
WHERE rnk = 1
ORDER BY branch ASC;`, explanation: 'Returns Asha (`95`, CSE) and Rohan (`88`, ECE) cleanly—and preserves ties automatically if two students tie at 95!' }],
          practiceTask: 'Solve **Top Scorer Per Branch (Window Function)** (`sql-window-rank`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Using `ROW_NUMBER() = 1` when the prompt asks to include *all tied* top scorers.', 'Using `RANK() = 2` to find the 2nd highest salary when two people tie for #1 (returns zero rows!).'],
          quickRevision: ['On `[100, 100, 80, 70]`, write the outputs of `ROW_NUMBER`, `RANK`, and `DENSE_RANK`.', 'Which function reliably finds the 2nd highest *distinct* salary even with ties?'],
          completionTask: 'Get `ACCEPTED` on `sql-window-rank`.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Top Scorer Per Branch (Window Function)', refId: 'sql-window-rank' }],
        },
        {
          id: 'lp-s02-d59', orderIndex: 3, dayNumber: 59,
          title: 'Top-N Per Group & Deduplication With ROW_NUMBER()',
          lessonType: 'PRACTICE', estimatedMinutes: 45,
          objective: 'Fetch latest N events per user and deduplicate messy event logs deterministically.',
          explanation: 'The most asked production SQL query of all time is **"return the latest K rows per user/student"** (or keep only the single newest profile row per email!). Assign `ROW_NUMBER() OVER (PARTITION BY entity_id ORDER BY created_at DESC, id DESC) AS rn` inside a CTE, then filter `WHERE rn <= K`. Adding `, id DESC` guarantees stable results if two events share the exact same timestamp!',
          keyConcepts: ['Latest K per group = `PARTITION BY group_col ORDER BY ts DESC, id DESC` + `rn <= K`.', 'Deduplication = keep `rn = 1` (newest/preferred row per duplicate key).', 'Postgres shorthand: `SELECT DISTINCT ON (student_id) ... ORDER BY student_id, submitted_at DESC` (not portable).', 'Paired index `(student_id, submitted_at DESC)` makes top-N per group blazing fast!'],
          examples: [{ title: 'Top 2 Latest Submissions Per Student', body: 'Keep strictly 2 most recent submissions per student.', language: 'sql', code: `WITH ranked AS (
  SELECT student_id, problem_title, submitted_at,
         ROW_NUMBER() OVER (PARTITION BY student_id ORDER BY submitted_at DESC) AS rn
  FROM submissions
)
SELECT student_id, problem_title, submitted_at
FROM ranked
WHERE rn <= 2
ORDER BY student_id ASC, submitted_at DESC;`, explanation: 'Student 101 keeps Coin Change & Valid Parentheses (drops oldest Two Sum); student 102 keeps both!' }],
          practiceTask: 'Solve **Top 2 Latest Submissions Per Student** (`sql-window-row-number`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Filtering `WHERE rn <= 2` inside the same CTE where `rn` was computed.', 'Omitting a unique tie-breaker column (`id DESC`), making duplicate removal non-deterministic.'],
          quickRevision: ['How do you keep strictly the single latest login per `user_id`?', 'Why add `, id DESC` as a secondary sort inside `ROW_NUMBER()`?'],
          completionTask: 'Get `ACCEPTED` on `sql-window-row-number`.',
          sandboxNote: 'Runnable live in SQL.js WASM (`DISTINCT ON` is PostgreSQL-only).',
          resources: [{ type: 'sql', label: 'Top 2 Latest Submissions Per Student', refId: 'sql-window-row-number' }],
        },
        {
          id: 'lp-s02-d60', orderIndex: 4, dayNumber: 60,
          title: 'LAG & LEAD: Day-Over-Day Deltas & Streaks',
          lessonType: 'PRACTICE', estimatedMinutes: 50,
          objective: 'Compare consecutive rows cleanly without self-joins using `LAG(col, offset, default)` and `LEAD`.',
          explanation: '`LAG(col, 1, default)` peeks **backward** 1 row in the ordered window; **`LEAD(col, 1, default)`** peeks **forward** 1 row. That computes day-over-day growth, time gaps between logins, and session boundaries cleanly in one linear pass—replacing slow triangular self-joins! Always verify missing-day gaps in real time series (don’t assume the previous row is always *yesterday* if zero-event days are omitted).',
          keyConcepts: ['`LAG(col, 1, 0)` supplies fallback `0` for the very first row instead of `NULL`.', '`LEAD(ts)` computes duration until the next event.', 'Check calendar continuity: previous row may be 3 days ago if a day had zero rows!', 'Pair `PARTITION BY user_id ORDER BY event_date` so row comparisons never cross users!'],
          examples: [{ title: 'Day-Over-Day Solved Delta (LAG)', body: 'Default first day delta to 0 by passing `solved_count` as LAG fallback.', language: 'sql', code: `SELECT study_date,
       solved_count,
       solved_count - LAG(solved_count, 1, solved_count) OVER (ORDER BY study_date) AS delta
FROM daily_logs
ORDER BY study_date ASC;`, explanation: 'Passing `solved_count` as the 3rd arg makes Day 1 evaluate `2 − 2 = 0`, followed by `+3, −2, +4`!' }],
          practiceTask: 'Solve **Day-Over-Day Solved Delta (LAG)** (`sql-window-lag-growth`) inside Launchpad’s SQL Sandbox.',
          commonMistakes: ['Forgetting `PARTITION BY` on multi-user logs (bleeds User A’s last day into User B’s first day!).', 'Assuming `LAG` always returns *yesterday* when missing calendar dates exist.'],
          quickRevision: ['What do the 2nd and 3rd arguments of `LAG(val, 1, 0)` control?', 'When does `LEAD` beat `LAG`?'],
          completionTask: 'Get `ACCEPTED` on `sql-window-lag-growth`.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Day-Over-Day Solved Delta (LAG)', refId: 'sql-window-lag-growth' }],
        },
        {
          id: 'lp-s02-d61', orderIndex: 5, dayNumber: 61,
          title: 'Running Totals & Rolling Windows (ROWS vs RANGE)',
          lessonType: 'LESSON', estimatedMinutes: 50,
          objective: 'Control sliding frame boundaries precisely using `ROWS BETWEEN ...` vs default `RANGE`.',
          explanation: 'Adding `ORDER BY` to `SUM(x) OVER (ORDER BY dt)` turns a partition sum into a **running total**—AND triggers SQL’s sneaky default frame **`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`**, which **sums duplicate tied dates together!** Specify **`ROWS BETWEEN ...`** explicitly whenever you want strictly physical row counts (e.g., 7-row rolling average: `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`).',
          keyConcepts: ['Default frame with `ORDER BY`: `RANGE` (groups tied sort values together!).', 'Running sum per row strictly: `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`.', 'Rolling 3-row moving avg: `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`.', '`LAST_VALUE()` trap: always specify `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`!'],
          examples: [{ title: 'Cumulative Problems Solved & 2-Day Rolling Sum', body: 'Run inside `sql-window-lag-growth` sandbox.', language: 'sql', code: `SELECT study_date,
       solved_count,
       SUM(solved_count) OVER (ORDER BY study_date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       SUM(solved_count) OVER (ORDER BY study_date ROWS BETWEEN 1 PRECEDING AND CURRENT ROW) AS two_day_sum
FROM daily_logs
ORDER BY study_date ASC;`, explanation: 'Explicit `ROWS` frames behave predictably even if duplicate dates appear.' }],
          practiceTask: 'Execute the query above in `sql-window-lag-growth` sandbox and trace `running_total` = `2, 7, 10, 17`.',
          commonMistakes: ['Using `LAST_VALUE(x) OVER (ORDER BY dt)` without `UNBOUNDED FOLLOWING` (just returns `x` of the current row!).', 'Using default `RANGE` accidentally when tied dates exist and row-by-row running totals were intended.'],
          quickRevision: ['How do `ROWS` and `RANGE` differ when two rows share the exact same `ORDER BY` value?', 'Why does `LAST_VALUE` often surprise beginners?'],
          completionTask: 'Verify `2, 7, 10, 17` running total in the sandbox.',
          sandboxNote: 'Full `ROWS BETWEEN` frame support works live in SQL.js WASM.',
        },
        {
          id: 'lp-s02-d62', orderIndex: 6, dayNumber: 62,
          title: 'NTILE, PERCENT_RANK & Distribution Buckets',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Split ordered cohorts into quartiles/deciles and compute percentile ranks cleanly.',
          explanation: '`NTILE(4)` divides an ordered partition into 4 approximately equal buckets (quartiles `1..4`, e.g., top 25% vs bottom 25%)—ideal for placement bands and spend tiers. Keep in mind `NTILE` may split *identical tied scores* across neighboring buckets! When ties must stay together, compute percentile position with **`PERCENT_RANK()`** or **`CUME_DIST()`** instead.',
          keyConcepts: ['`NTILE(k)` splits `n` rows into `k` buckets differing in size by at most 1.', 'Ties can cross `NTILE` boundaries arbitrarily unless tie-breakers are chosen.', '`PERCENT_RANK()` = `(rank − 1) / (n − 1)` ranging `0.0 .. 1.0`.', '`CUME_DIST()` = fraction of rows `<=` current row (`>0 .. 1.0`).'],
          examples: [{ title: 'Splitting Daily Logs Into Top/Bottom Halves', body: 'Apply `NTILE(2)` and `CUME_DIST()`.', language: 'sql', code: `SELECT study_date, solved_count,
       NTILE(2) OVER (ORDER BY solved_count DESC) AS half_bucket,
       ROUND(CUME_DIST() OVER (ORDER BY solved_count ASC), 2) AS cume_dist
FROM daily_logs
ORDER BY solved_count DESC;`, explanation: 'Separates high-output days (`half_bucket = 1`) from lighter days cleanly.' }],
          practiceTask: 'Run this query inside `sql-window-lag-growth` sandbox and contrast `NTILE(2)` vs `PERCENT_RANK()` on ties.',
          commonMistakes: ['Assuming `NTILE(4)` guarantees tied scores land in the same quartile.', 'Forgetting `ORDER BY` inside `OVER()` when computing `NTILE` or `CUME_DIST`.'],
          quickRevision: ['What is the difference between `NTILE(4)` and `PERCENT_RANK()` when many rows tie?', 'If a partition has 1 row, what does `PERCENT_RANK()` return? (`0.0`.)'],
          completionTask: 'Save your `NTILE` vs `CUME_DIST` sandbox output.',
          sandboxNote: 'Fully supported in SQL.js WASM.',
        },
        {
          id: 'lp-s02-d63', orderIndex: 7, dayNumber: 63,
          title: 'Module 9 Assessment: Window Functions Mastery',
          lessonType: 'ASSESSMENT', estimatedMinutes: 50,
          objective: 'Solve all 3 window-function exercises cleanly and explain every ranking/frame choice.',
          explanation: 'Window functions are one of the highest-ROI SQL skills for data, backend, and full-stack interviews. Today’s checkpoint verifies speed across `DENSE_RANK`, `ROW_NUMBER`, `LAG`, and `ROWS BETWEEN` frames before moving into advanced analytical patterns and database internals.',
          keyConcepts: ['`DENSE_RANK` for Nth distinct top-N with ties.', '`ROW_NUMBER` for strict K latest/dedup.', '`LAG/LEAD` for gaps, deltas, and session transitions.', 'Explicit `ROWS BETWEEN` frames for running/rolling math.'],
          examples: [{ title: 'Combined Window Summary (Mental Trace)', body: 'Check percentage share of total inside a single query.', language: 'sql', code: `SELECT branch, name, score,
       ROUND(100.0 * score / SUM(score) OVER (PARTITION BY branch), 2) AS branch_share_pct
FROM marks
ORDER BY branch ASC, score DESC;`, explanation: 'Divides each row by its partition total without a single join or CTE!' }],
          practiceTask: 'Re-solve `sql-window-rank`, `sql-window-lag-growth`, and `sql-window-row-number` back-to-back in under 15 minutes.',
          commonMistakes: ['Mixing `RANK` vs `DENSE_RANK` or forgetting outer `WHERE` wrapping inside a CTE.', 'Forgetting `PARTITION BY`, accidentally computing global ranks across every branch combined.'],
          quickRevision: ['Solve aloud: "Find each branch’s percentage share of total offers using window functions."', 'Name the 4 essential window function groups.'],
          completionTask: 'Confirm all 3 Module 9 SQL Sandbox exercises show `ACCEPTED`!',
          sandboxNote: 'All 3 exercises run live in SQL.js WASM.',
        },
      ],
    },
    {
      id: 'lp-s02-m10',
      orderIndex: 10,
      title: 'Advanced Joins & Analytical Queries',
      dayRange: 'Days 64–70',
      summary: 'Solve gaps-and-islands, range/as-of joins, cohorts, funnels, pivoting, and set operations cleanly.',
      estimatedMinutes: 330,
      assessmentNote: 'Write and trace one gaps-and-islands streak query plus one funnel/cohort query.',
      lessons: [
        {
          id: 'lp-s02-d64', orderIndex: 1, dayNumber: 64,
          title: 'Set Operations: UNION, UNION ALL, INTERSECT & EXCEPT',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Combine vertical result sets safely while preserving column alignment and duplicate semantics.',
          explanation: 'Joins combine tables **horizontally**; set operations stack queries **vertically**. Every branch must expose the **same number of columns** with compatible types, and column headers come from the **first** query. Always prefer **`UNION ALL`** unless deduplication is truly required, because `UNION` triggers an expensive global sort/hash to strip duplicates! Use **`INTERSECT`** for common rows and **`EXCEPT`** (Oracle calls it `MINUS`) for rows in A absent from B.',
          keyConcepts: ['`UNION ALL` keeps all rows (fast!); `UNION` deduplicates (slower!).', 'Put a single `ORDER BY` at the very bottom (applies to the combined output).', '`EXCEPT` finds rows in query A missing from query B cleanly.', 'Column names always inherit from the FIRST `SELECT` block.'],
          examples: [{ title: 'Finding Branch Names Without High Performers', body: 'Apply `EXCEPT` cleanly inside SQL.js.', language: 'sql', code: `SELECT branch FROM students
EXCEPT
SELECT branch FROM students WHERE cgpa >= 9.0
ORDER BY branch ASC;`, explanation: 'Returns `ECE` and `IT`—cleanly isolating branches lacking any 9.0+ student.' }],
          practiceTask: 'Run this `EXCEPT` query in `sql-high-cgpa` sandbox and compare against `UNION` vs `UNION ALL` row counts.',
          commonMistakes: ['Using `UNION` blindly instead of `UNION ALL` on disjoint datasets (wasted sort cost!).', 'Mismatching column count or column order across branches.'],
          quickRevision: ['Why is `UNION ALL` faster than `UNION`?', 'What does Oracle call `EXCEPT`? (`MINUS`.)'],
          completionTask: 'Save verified outputs for `UNION ALL`, `INTERSECT`, and `EXCEPT`.',
          sandboxNote: 'SQLite/SQL.js and PostgreSQL support `UNION`, `UNION ALL`, `INTERSECT`, and `EXCEPT` natively.',
        },
        {
          id: 'lp-s02-d65', orderIndex: 2, dayNumber: 65,
          title: 'Range Joins & Overlapping Interval Detection',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Join non-equi time/score ranges cleanly and detect overlapping bookings using `a.start < b.end AND b.start < a.end`.',
          explanation: 'Not every join uses `=`. **Range joins** pair rows when a timestamp or score lies inside `[low, high]` (`ON s.score BETWEEN b.min_score AND b.max_score`), powering grade lookups and effective-dated pricing! Likewise, two half-open intervals `[start1, end1)` and `[start2, end2)` **overlap** if and only if **`a.start < b.end AND b.start < a.end`**—a crisp formula appearing constantly in calendar booking and interview SQL.',
          keyConcepts: ['Non-equi join: `JOIN bands b ON s.score >= b.lo AND s.score < b.hi`.', 'Overlap condition for half-open intervals: `a.start < b.end AND b.start < a.end`.', 'Add `a.id < b.id` on self-join interval checks so pairs appear once and never match themselves.', 'Check whether touching endpoints (`10:00` end, `10:00` start) count as overlap (`<` vs `<=`).'],
          examples: [{ title: 'Overlap Check Concept Query', body: 'Spot conflicting interview room bookings.', language: 'sql', code: `SELECT a.id AS booking_a, b.id AS booking_b
FROM bookings a
INNER JOIN bookings b
  ON a.room_id = b.room_id
 AND a.id < b.id
 AND a.start_time < b.end_time
 AND b.start_time < a.end_time;`, explanation: 'Using strict `<` allows back-to-back meetings (`09:00–10:00` and `10:00–11:00`) without false conflicts.' }],
          practiceTask: 'Verify the overlap formula against 3 pairs: nested, partial overlap, and touching back-to-back meetings.',
          commonMistakes: ['Writing verbose 4-case `OR` overlap logic that misses completely-contained intervals!', 'Forgetting `a.id < b.id` (reports every conflict twice plus self-matches!).'],
          quickRevision: ['Write the 2-inequality overlap formula for half-open intervals.', 'Why does `a.id < b.id` beat `a.id <> b.id`?'],
          completionTask: 'Save your 3-case overlap truth table and range-join example.',
          sandboxNote: 'Fully supported SQL pattern in SQL.js WASM, PostgreSQL, and MySQL.',
        },
        {
          id: 'lp-s02-d66', orderIndex: 3, dayNumber: 66,
          title: 'Gaps-and-Islands Pattern (Consecutive Streaks)',
          lessonType: 'LESSON', estimatedMinutes: 55,
          objective: 'Group consecutive dates or sequential IDs into islands to compute longest streaks accurately.',
          explanation: 'The famous **gaps-and-islands** pattern finds consecutive active streaks! Deduplicate distinct `(user_id, study_date)` first, assign `ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY study_date) AS rn`, and subtract `rn` days from `study_date`: **`grp = study_date − rn days`**. While dates advance by `+1` day, `rn` also advances by `+1`, so **`study_date − rn` stays CONSTANT** inside every unbroken streak! Then simply `GROUP BY user_id, grp`!',
          keyConcepts: ['Core trick: constant difference `date − ROW_NUMBER()` identifies every contiguous island.', 'Deduplicate same-day duplicate events FIRST (`SELECT DISTINCT user_id, study_date`).', 'Longest streak = `MAX(streak_len)` after grouping by island key.', 'Use `julianday(d) - rn` in SQLite; `d - rn::int` or `d - (rn * INTERVAL \'1 day\')` in PostgreSQL.'],
          examples: [{ title: 'Consecutive Study Streak Islands (SQLite / SQL.js)', body: 'Runs live on `daily_logs` inside `sql-window-lag-growth` sandbox!', language: 'sql', code: `WITH sequenced AS (
  SELECT study_date,
         ROW_NUMBER() OVER (ORDER BY study_date) AS rn
  FROM (SELECT DISTINCT study_date FROM daily_logs)
),
islands AS (
  SELECT study_date,
         CAST(julianday(study_date) - rn AS INT) AS grp
  FROM sequenced
)
SELECT MIN(study_date) AS streak_start,
       MAX(study_date) AS streak_end,
       COUNT(*) AS streak_days
FROM islands
GROUP BY grp
ORDER BY streak_start ASC;`, explanation: 'Days Dec 1–4 increment identically alongside `rn` 1–4, collapsing cleanly into one 4-day streak island!' }],
          practiceTask: 'Run this query inside `sql-window-lag-growth` sandbox and trace what happens if Dec 3 is missing (`2026-12-01, 02, 04`).',
          commonMistakes: ['Forgetting to deduplicate multiple logs on the same date before assigning `ROW_NUMBER()`.', 'Forgetting `PARTITION BY user_id`, mixing streaks across different students!'],
          quickRevision: ['Why does `study_date − ROW_NUMBER()` stay constant during consecutive days?', 'What breaks if a user logs 2 events on the same day without `DISTINCT`?'],
          completionTask: 'Verify the streak output in the sandbox and trace a gap scenario by hand.',
          sandboxNote: 'SQLite uses `julianday()`; PostgreSQL uses `date - CAST(rn AS INT)` (direct integer day subtraction).',
        },
        {
          id: 'lp-s02-d67', orderIndex: 4, dayNumber: 67,
          title: 'Funnel Conversion & Step-by-Step Retention Queries',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Measure stage-to-stage drop-off accurately without inflating counts from repeat events.',
          explanation: 'Product and campus placement funnels track how many *distinct* students move `registered → attempted → submitted → offered`. Build one CTE computing per-user stage flags (`MAX(CASE WHEN event = \'offered\' THEN 1 ELSE 0 END)`), then aggregate flags at the funnel level so repeat retries never push conversion above `100%`! Guard every conversion ratio with `100.0 * num / NULLIF(den, 0)`.',
          keyConcepts: ['Aggregate per-user stage flags FIRST (`MAX(CASE...)`) to count unique users cleanly.', 'Check monotonicity: strictly ordered funnels enforce stage timestamps (`t1 <= t2 <= t3`).', 'Always report BOTH overall conversion (`step_k / step_1`) and step conversion (`step_k / step_{k-1}`).', 'Use `NULLIF(..., 0)` so zero-traffic segments return `NULL` safely instead of errors.'],
          examples: [{ title: 'Cohort Funnel SQL Blueprint', body: 'Prevent duplicate event retries from breaking conversion percentages.', language: 'sql', code: `WITH user_flags AS (
  SELECT user_id,
         MAX(CASE WHEN stage = 'signup' THEN 1 ELSE 0 END) AS s1,
         MAX(CASE WHEN stage = 'solved' THEN 1 ELSE 0 END) AS s2,
         MAX(CASE WHEN stage = 'offered' THEN 1 ELSE 0 END) AS s3
  FROM funnel_events
  GROUP BY user_id
)
SELECT SUM(s1) AS signed_up,
       SUM(s2) AS solved,
       ROUND(100.0 * SUM(s2) / NULLIF(SUM(s1), 0), 2) AS signup_to_solve_pct
FROM user_flags;`, explanation: 'Collapsing to 1 row per `user_id` guarantees conversion stays faithfully bounded in `0–100%`.' }],
          practiceTask: 'Extend the blueprint above to also compute `solve_to_offer_pct` and overall `signup_to_offer_pct`.',
          commonMistakes: ['Dividing raw `COUNT(*)` of stage events instead of distinct users reaching each stage.', 'Ignoring timestamp order so users completing step 3 before step 2 inflate funnel counts.'],
          quickRevision: ['How can naive funnel SQL accidentally output `135%` conversion?', 'What extra check enforces that stage 2 happened *after* stage 1?'],
          completionTask: 'Save your extended 3-stage funnel query with timestamp ordering notes.',
          sandboxNote: 'Portable ANSI SQL across SQLite, PostgreSQL, and MySQL.',
        },
        {
          id: 'lp-s02-d68', orderIndex: 5, dayNumber: 68,
          title: 'Pivoting & Unpivoting Data Portably',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Rotate rows to columns with conditional aggregation and unpivot wide columns back using `UNION ALL`.',
          explanation: 'While SQL Server/Oracle offer vendor `PIVOT`/`UNPIVOT` keywords, portable SQL handles both shapes effortlessly. **Pivot** (rows → columns) uses `GROUP BY` + `SUM/MAX(CASE WHEN col = \'X\' THEN val ELSE 0 END)`. **Unpivot** (columns → rows) stacks explicit branches with `UNION ALL`—turning `q1, q2, q3` columns into tidy `(entity, quarter, score)` rows ready for BI charts or window functions!',
          keyConcepts: ['Row→Column pivot = `GROUP BY` + conditional `SUM`/`MAX(CASE ...)`.', 'Column→Row unpivot = `UNION ALL` per column.', 'Avoid `PIVOT` vendor lock-in when standard `CASE` handles known categories cleanly.', 'Dynamic unknown column counts belong in the app/BI layer, not hardcoded SQL strings!'],
          examples: [{ title: 'Unpivoting Branch Scores via UNION ALL', body: 'Convert wide columns into normalized analytical rows.', language: 'sql', code: `SELECT name, 'mid' AS exam, mid_score AS score FROM term_marks
UNION ALL
SELECT name, 'final' AS exam, final_score AS score FROM term_marks;`, explanation: 'Tidy long-format rows immediately unlock `AVG`, `RANK`, and `LAG` across exams.' }],
          practiceTask: 'Sketch both pivot (long → wide) and unpivot (wide → long) queries for Easy/Medium/Hard solved counts per student.',
          commonMistakes: ['Trying to generate dynamic SQL pivot columns purely inside one static SELECT statement.', 'Using `UNION` instead of `UNION ALL` while unpivoting (drops genuine tied numeric values!).'],
          quickRevision: ['Which idiom pivots rows into columns portably across every major SQL engine?', 'Which idiom unpivots columns back into rows portably?'],
          completionTask: 'Save your Easy/Medium/Hard pivot and unpivot pair.',
          sandboxNote: 'Portable across SQLite, PostgreSQL, MySQL, and SQL Server.',
        },
        {
          id: 'lp-s02-d69', orderIndex: 6, dayNumber: 69,
          title: 'Median, Mode & Analytical Edge Cases',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Compute exact median and mode portably in SQL without engine-specific stats functions.',
          explanation: 'SQL includes `AVG`, yet lacks a universal `MEDIAN()` aggregate across all engines (PostgreSQL uses `PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY x)`). Portably, sort rows with `ROW_NUMBER()`, capture `COUNT(*) AS n`, and average the middle row(s) where **`rn IN ((n + 1)/2, (n + 2)/2)`**! Check it: for `n = 5`, both give `3`; for `n = 4`, they give `2` and `3`! **Mode** is simply `GROUP BY x ORDER BY COUNT(*) DESC LIMIT 1`.',
          keyConcepts: ['Exact median trick: `rn IN ((n+1)/2, (n+2)/2)` (using integer division!) handles BOTH odd and even `n`!', 'PostgreSQL native median: `PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY col)`.', 'Mode: `GROUP BY col ORDER BY COUNT(*) DESC` (use `DENSE_RANK` if preserving tied modes!).', 'Filter `WHERE col IS NOT NULL` first so NULLs do not distort `n`.'],
          examples: [{ title: 'Portable Exact Median Query (SQL.js Ready!)', body: 'Works on odd and even row counts alike.', language: 'sql', code: `WITH ranked AS (
  SELECT cgpa,
         ROW_NUMBER() OVER (ORDER BY cgpa) AS rn,
         COUNT(*) OVER () AS n
  FROM students
  WHERE cgpa IS NOT NULL
)
SELECT ROUND(AVG(cgpa), 2) AS median_cgpa
FROM ranked
WHERE rn IN ((n + 1) / 2, (n + 2) / 2);`, explanation: 'For 5 students `[7.9, 8.2, 8.7, 9.1, 9.4]`, `(5+1)/2 = 3` and `(5+2)/2 = 3` → exact median `8.7`!' }],
          practiceTask: 'Run this exact median query inside `sql-high-cgpa` sandbox and verify `8.7`, then trace `n = 4` (`[60, 70, 80, 90]`) → `75.0`.',
          commonMistakes: ['Forgetting integer division vs floating-point division in `(n+1)/2` across different engines.', 'Leaving NULLs in `COUNT(*) OVER ()`!'],
          quickRevision: ['Check `(n+1)/2` and `(n+2)/2` using integer division for `n=4` and `n=5`.', 'What PostgreSQL function computes percentiles natively?'],
          completionTask: 'Verify `8.7` median in `sql-high-cgpa` sandbox.',
          sandboxNote: 'Runnable live in SQL.js WASM (`PERCENTILE_CONT` is PostgreSQL/SQL Server specific).',
        },
        {
          id: 'lp-s02-d70', orderIndex: 7, dayNumber: 70,
          title: 'Module 10 Checkpoint: Analytical Query Synthesis',
          lessonType: 'ASSESSMENT', estimatedMinutes: 50,
          objective: 'Combine CTEs, window functions, anti-joins, and safe math in one multi-metric analytical report.',
          explanation: 'Real take-home SQL challenges rarely test one isolated keyword—they combine **multi-table joins + CTEs + window functions + conditional ratios** in a single cohesive answer. Today verify you can write clean analytical queries from plain English, state edge cases (`ties`, `NULLs`, `0-denominator`, `empty sets`), and explain dialect differences explicitly.',
          keyConcepts: ['Clarify grain, ties, NULLs, and date boundaries before typing `SELECT`.', 'Test edge cases: 0 matches, 1 row, tied maximums, duplicate timestamps.', 'Document dialect assumptions (`SQLite` vs `PostgreSQL`).', 'Verify multi-stage outputs step by step via CTEs.'],
          examples: [{ title: 'End-to-End Branch Offer Readiness Report', body: 'Join students + offers, aggregate, rank, and compute share safely.', language: 'sql', code: `WITH branch_stats AS (
  SELECT s.branch,
         COUNT(DISTINCT s.id) AS total_students,
         COUNT(DISTINCT o.student_id) AS placed_students
  FROM students s
  LEFT JOIN offers o ON s.id = o.student_id
  GROUP BY s.branch
)
SELECT branch, total_students, placed_students,
       ROUND(100.0 * placed_students / NULLIF(total_students, 0), 2) AS placement_rate_pct
FROM branch_stats
ORDER BY placement_rate_pct DESC, branch ASC;`, explanation: 'Uses `LEFT JOIN` to keep unplaced branches, `COUNT(DISTINCT)` to avoid offer fan-out, and `NULLIF` + `100.0` for safe rates!' }],
          practiceTask: 'Run this exact query inside `sql-join-placements` sandbox (add `branch`? Test on `sql-multi-table-offers` schema!) and verify every branch appears once.',
          commonMistakes: ['Dropping 0%-placement branches by accidentally writing `INNER JOIN` instead of `LEFT JOIN`.', 'Omitting `DISTINCT` inside `COUNT(DISTINCT s.id)` when students can receive multiple offers.'],
          quickRevision: ['List 4 edge cases to check before submitting any analytical SQL interview solution.', 'Why did `branch_stats` need `LEFT JOIN` plus `COUNT(DISTINCT s.id)`?'],
          completionTask: 'Run and verify your `branch_stats` report in `sql-multi-table-offers` sandbox.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
        },
      ],
    },
    {
      id: 'lp-s02-m11',
      orderIndex: 11,
      title: 'Database Design, Normalization & Keys',
      dayRange: 'Days 71–77',
      summary: 'Design clean relational schemas using keys, ER modeling, 1NF/2NF/3NF/BCNF, constraints, and safe denormalization.',
      estimatedMinutes: 315,
      assessmentNote: 'Design a normalized 4-table campus placement schema with PK/FK/UNIQUE/CHECK constraints and 3NF proof.',
      lessons: [
        {
          id: 'lp-s02-d71', orderIndex: 1, dayNumber: 71,
          title: 'Primary, Candidate, Composite & Surrogate Keys',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Choose durable primary and unique keys that protect entity identity cleanly across schema evolution.',
          explanation: 'A **superkey** uniquely identifies a row; a **candidate key** is a *minimal* superkey (no redundant columns); the **primary key (PK)** is the chosen candidate key (always `NOT NULL`, `UNIQUE`, immutable). A **natural key** (`email`, `isbn`) carries domain meaning, while a **surrogate key** (`id` integer/UUID) is meaningless and never changes if a student updates their email—making surrogate PKs + `UNIQUE` constraints on natural keys the modern default!',
          keyConcepts: ['Superkey ⊇ Candidate Key ⊇ Primary Key.', 'Keep PKs immutable and compact; add `UNIQUE` on natural identifiers like `email`.', 'Composite PKs shine on junction tables (`PRIMARY KEY (student_id, batch_id)`).', 'Foreign keys enforce referential integrity across tables.'],
          examples: [{ title: 'Campus Enrollment Schema With Constraints', body: 'DDL reference (conceptual—DDL is blocked in read-only sandbox).', language: 'sql', code: `CREATE TABLE students (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL
);

CREATE TABLE enrollments (
  student_id TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id  TEXT NOT NULL,
  PRIMARY KEY (student_id, course_id)
);`, explanation: 'Composite PK `(student_id, course_id)` prevents duplicate enrollments atomically at the database layer!' }],
          practiceTask: 'List candidate keys, chosen PK, and UNIQUE constraints for a `submissions` table.',
          commonMistakes: ['Using mutable fields like `full_name` or `phone` as a primary key referenced by 10 child tables.', 'Allowing duplicate natural keys like `email` by forgetting a `UNIQUE` constraint.'],
          quickRevision: ['Distinguish superkey, candidate key, primary key, and alternate key.', 'When is a composite PK ideal?'],
          completionTask: 'Save your constraint design note for `students`, `courses`, and `enrollments`.',
          sandboxNote: 'Note: `CREATE TABLE` DDL is intentionally blocked inside Launchpad’s read-only SQL.js Sandbox; design conceptually or test in local SQLite/PostgreSQL.',
          refLessonId: 'csf-dbms-database-keys',
        },
        {
          id: 'lp-s02-d72', orderIndex: 2, dayNumber: 72,
          title: 'ER Modeling: 1:1, 1:N & M:N Relationships',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Translate business entities and cardinalities cleanly into normalized relational tables.',
          explanation: 'Good schema design begins on paper with **entities** (nouns), **attributes**, and **relationships** (cardinality). **1:1** links optional/isolated extensions (`user` ↔ `profile`); **1:N** places the foreign key on the **"many" side** (`offers.student_id → students.id`); and **M:N** (`students` ↔ `batches`, `problems` ↔ `tags`) **always requires a junction/bridge table** carrying both FKs plus any relationship attributes (`joined_at`, `marks`).',
          keyConcepts: ['1:N rule: foreign key lives on the **many** side.', 'M:N rule: create a dedicated junction table holding `(fk_a, fk_b)`.', 'Model temporal facts explicitly (`enrolled_at`, `completed_at`).', 'Avoid comma-separated lists like `batch_ids = "1,4,7"` inside one column!'],
          examples: [{ title: 'Junction Table Replacing Comma-Separated Lists', body: 'Query efficiently and preserve FK integrity.', language: 'sql', code: `-- BAD: students.enrolled_paths = 'dsa,sql,aiml'
-- GOOD: path_enrollments(user_id FK, path_id FK, status, enrolled_at)
-- Unlocks indexed lookups, uniqueness, and per-enrollment status!`, explanation: 'Junction tables let every enrollment track its own timestamp, status, and foreign-key safety.' }],
          practiceTask: 'Draw an ASCII ER diagram linking `Student`, `Batch`, `Assignment`, and `Submission` with cardinalities marked.',
          commonMistakes: ['Putting the foreign key on the "one" side of a 1:N relationship.', 'Storing multiple foreign IDs inside a single CSV text column.'],
          quickRevision: ['Where does the foreign key go in a 1:N relationship?', 'How do you represent an M:N relationship in PostgreSQL?'],
          completionTask: 'Save your 4-entity ER diagram marking 1:N and M:N links clearly.',
          sandboxNote: 'Design exercise (conceptual; test DDL in local PostgreSQL/SQLite).',
          refLessonId: 'csf-dbms-er-diagrams',
        },
        {
          id: 'lp-s02-d73', orderIndex: 3, dayNumber: 73,
          title: 'First & Second Normal Forms (1NF & 2NF)',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Eliminate repeating groups and partial key dependencies to prevent update anomalies.',
          explanation: 'Normalization removes redundant data so **insert, update, and delete anomalies** cannot corrupt truth. **1NF** requires **atomic single values per cell** and no repeating column groups (`phone1, phone2, phone3`). **2NF** (requires 1NF first) eliminates **partial dependencies**: in a table with a *composite* PK `(student_id, course_id)`, every non-key attribute must depend on the **whole** PK—NOT just `student_id` alone (e.g., `student_email` belongs in `students`, not `enrollments`!).',
          keyConcepts: ['1NF: atomic values, no repeating groups/arrays of entities.', '2NF: 1NF + zero partial dependencies on part of a composite PK.', 'Single-column PK tables already in 1NF automatically satisfy 2NF!', 'Goal: store every fact in exactly ONE canonical place.'],
          examples: [{ title: 'Fixing a 2NF Violation in Enrollments', body: 'Move `student_name` out of the junction table.', language: 'text', code: `BAD:  enrollments(student_id, course_id, student_name, enrolled_at)
      PK = (student_id, course_id), but student_name depends ONLY on student_id!
GOOD: students(student_id, student_name)
      enrollments(student_id, course_id, enrolled_at)`, explanation: 'Now renaming a student updates strictly 1 row instead of 10 enrollment rows!' }],
          practiceTask: 'Identify whether `order_items(order_id, product_id, qty, product_title)` violates 1NF or 2NF and split it cleanly.',
          commonMistakes: ['Saying 2NF prohibits duplicate values across rows (it forbids partial dependency on a composite key!).', 'Leaving repeating columns like `phone1, phone2, phone3` in a table and claiming it satisfies 1NF.'],
          quickRevision: ['Why is every 1NF table with a single-column PK automatically in 2NF?', 'What anomaly occurs when `product_title` repeats inside `order_items`?'],
          completionTask: 'Document your 2NF fix for `order_items` with resulting PK/FKs.',
          sandboxNote: 'Conceptual schema design lesson (applies universally to relational engines).',
          refLessonId: 'csf-dbms-normalization',
        },
        {
          id: 'lp-s02-d74', orderIndex: 4, dayNumber: 74,
          title: 'Third Normal Form (3NF) & Boyce-Codd Normal Form (BCNF)',
          lessonType: 'LESSON', estimatedMinutes: 50,
          objective: 'Spot transitive dependencies (`A → B → C`) and distinguish 3NF vs stricter BCNF.',
          explanation: '**3NF** requires 2NF plus **zero transitive dependencies**: no non-key column may depend on another non-key column (`student_id → dept_id → dept_name`). Moving `dept_name` into a `departments` table eliminates update anomalies cleanly! **BCNF** tightens the rule slightly: for *every* non-trivial functional dependency `X → Y`, `X` must be a **superkey**—catching edge cases where overlapping candidate keys hide dependencies.',
          keyConcepts: ['Classic rhyme: every non-key attribute depends on **the key, the whole key, and nothing but the key**.', '1NF = atomic; 2NF = no partial dep; 3NF = no transitive dep.', 'BCNF: left-hand side of every non-trivial FD `X → Y` must be a superkey.', 'Most OLTP production databases target **3NF/BCNF** by default.'],
          examples: [{ title: 'Eliminating a 3NF Transitive Dependency', body: 'Extract `departments` cleanly.', language: 'text', code: `BAD:  students(student_id PK, name, dept_id, dept_head)
      FD: student_id -> dept_id -> dept_head (transitive!)
GOOD: departments(dept_id PK, dept_head)
      students(student_id PK, name, dept_id FK)`, explanation: 'Changing a department head now touches 1 row in `departments`, even if 0 students are currently enrolled!' }],
          practiceTask: 'Find the transitive dependency in `employees(emp_id, name, zip_code, city, state)` and normalize it into 3NF.',
          commonMistakes: ['Confusing 2NF partial dependency (subset of composite PK) with 3NF transitive dependency (non-key → non-key).', 'Over-splitting immutable snapshot facts like `unit_price_at_purchase`.'],
          quickRevision: ['Quote the 3NF mnemonic phrase.', 'How is BCNF stricter than 3NF?'],
          completionTask: 'Save your 3NF decomposition of `employees` plus one BCNF explanation sentence.',
          sandboxNote: 'Conceptual normalization lesson.',
        },
        {
          id: 'lp-s02-d75', orderIndex: 5, dayNumber: 75,
          title: 'Constraints, Referential Integrity & Cascading Rules',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Enforce invariants directly in Postgres using `NOT NULL`, `UNIQUE`, `CHECK`, and explicit `ON DELETE` actions.',
          explanation: 'Application validation catches polite typos; **database constraints** protect data forever across every script, worker, and microservice! Combine `NOT NULL`, `UNIQUE`, `CHECK (marks >= 0 AND marks <= 100)`, and deliberate FK `ON DELETE` behavior: `CASCADE` for strictly owned child rows (like session tokens), **`RESTRICT` / `NO ACTION`** for historical audit/financial records that must never silently vanish, and `SET NULL` for optional references (like a deleted author or department).',
          keyConcepts: ['`CHECK` enforces domain invariants directly inside the DB engine.', '`ON DELETE CASCADE`: deletes owned child rows automatically (use carefully!).', '`ON DELETE RESTRICT`: blocks parent deletion while history exists.', '`ON DELETE SET NULL`: preserves child record with cleared optional link.'],
          examples: [{ title: 'Choosing Safe FK Actions', body: 'Contrast owned sessions vs financial orders.', language: 'sql', code: `-- Safe CASCADE (ephemeral user session):
--   user_id TEXT REFERENCES users(id) ON DELETE CASCADE
-- Safe RESTRICT (protect invoices from accidental wipe!):
--   user_id TEXT REFERENCES users(id) ON DELETE RESTRICT`, explanation: 'Blindly putting `ON DELETE CASCADE` on invoices could erase years of accounting history from one deleted account!' }],
          practiceTask: 'Pick appropriate `ON DELETE` rules for: `session→user`, `order→user`, `batch→department`, and `lesson_progress→lesson`.',
          commonMistakes: ['Defaulting every single foreign key to `ON DELETE CASCADE` without thinking about audit history.', 'Assuming `CHECK (cgpa >= 0)` rejects `NULL` values automatically.'],
          quickRevision: ['When is `ON DELETE RESTRICT` safer than `ON DELETE CASCADE`?', 'What happens to `CHECK (cgpa >= 0)` if `cgpa` is `NULL`? (Passes unless `NOT NULL` is also set!)'],
          completionTask: 'Save your 4-relation `ON DELETE` justification list.',
          sandboxNote: 'SQLite requires `PRAGMA foreign_keys = ON;` per connection to enforce FKs; PostgreSQL enforces them always.',
        },
        {
          id: 'lp-s02-d76', orderIndex: 6, dayNumber: 76,
          title: 'Intentional Denormalization & OLTP vs OLAP Modeling',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Understand when controlled redundancy beats pure 3NF for analytics/read speed—and the sync cost it introduces.',
          explanation: 'Operational (**OLTP**) databases normalize to **3NF** so inserts/updates stay fast and anomaly-free. Analytical (**OLAP**) warehouses intentionally denormalize into **star schemas** (`fact_orders` surrounded by `dim_date`, `dim_user`, `dim_product`) or cache read-heavy counters (`courses.lesson_count`) to slash expensive joins. Always normalize **first**, measure a real bottleneck, and only then denormalize with a clear single-source-of-truth refresh strategy!',
          keyConcepts: ['OLTP = many small concurrent reads/writes (3NF).', 'OLAP = massive read-heavy aggregations (star/snowflake schemas).', 'Denormalized snapshots (like `order_items.unit_price_at_purchase`) are CORRECT history, not bad normalization!', 'Cached counters require transactional updates or scheduled reconciliation.'],
          examples: [{ title: 'Historical Snapshot vs Bad Duplication', body: 'Why `order_items` stores `unit_price` separately from `products.price`.', language: 'text', code: `products.price = current catalog price (changes tomorrow)
order_items.unit_price_at_purchase = immutable historical fact (MUST NOT change!)`, explanation: 'Copying price at checkout preserves historical accuracy—one of the best design habits in real SQL schemas.' }],
          practiceTask: 'Contrast 2 examples where denormalization is good (historical price snapshot, hourly summary table) vs bad (repeating student address in every attendance row).',
          commonMistakes: ['Denormalizing prematurely before verifying any query is actually slow.', 'Storing cached `total_price` without a transaction/reconciliation mechanism so counts drift!'],
          quickRevision: ['Why does `order_items` copy `unit_price` from `products`?', 'Compare OLTP vs OLAP schema priorities.'],
          completionTask: 'Save your OLTP vs OLAP + snapshot comparison note.',
          sandboxNote: 'Architectural design lesson (applies to PostgreSQL, MySQL, BigQuery, etc.).',
          refLessonId: 'csf-dbms-sql-vs-nosql',
        },
        {
          id: 'lp-s02-d77', orderIndex: 7, dayNumber: 77,
          title: 'Module 11 Checkpoint: Schema Design & Normalization Review',
          lessonType: 'ASSESSMENT', estimatedMinutes: 45,
          objective: 'Deliver a complete 4-table normalized schema with constraints, keys, and 3NF justification.',
          explanation: 'Strong backend and data interviews often pivot straight from writing a query to designing the tables behind it. Verify your schema handles 1:N and M:N links cleanly, prevents duplicate rows via `UNIQUE`/composite PKs, documents `ON DELETE` rules deliberately, and satisfies 3NF with zero anomalies.',
          keyConcepts: ['PKs, FKs, UNIQUE, CHECK, NOT NULL.', '1NF → 2NF → 3NF proof steps.', 'Star schema awareness for analytics.', 'Safe migration habits (additive, forward-only!).'],
          examples: [{ title: '4-Table Placement Drive Schema Sketch', body: 'Check every invariant.', language: 'text', code: `companies(id PK, name UNIQUE)
students(id PK, email UNIQUE, branch, cgpa CHECK 0..10)
drives(id PK, company_id FK RESTRICT, role_title, drive_date)
applications(student_id FK, drive_id FK, status, applied_at, PK(student_id, drive_id))`, explanation: 'Prevents duplicate applications, tracks immutable company names, and supports fast offer/status analytics.' }],
          practiceTask: 'Extend this schema with an `offers` table allowing at most 1 active offer per `(student_id, drive_id)` and list the exact indexes you would add next (Module 12!).',
          commonMistakes: ['Putting `company_name` directly inside `applications` instead of referencing `companies(id)`.', 'Forgetting a composite PK/UNIQUE on `(student_id, drive_id)`.'],
          quickRevision: ['What prevents a student from applying twice to the same drive?', 'Why use `RESTRICT` on `drives.company_id`?'],
          completionTask: 'Save your final 5-table schema sketch with constraints and candidate indexes.',
          sandboxNote: 'Design checkpoint — ready for Indexing & Optimization in Module 12.',
        },
      ],
    },
    {
      id: 'lp-s02-m12',
      orderIndex: 12,
      title: 'Indexes, Performance & Query Optimization',
      dayRange: 'Days 78–84',
      summary: 'Understand B+ trees, clustered vs secondary indexes, composite leftmost-prefix rules, covering indexes, sargability, and EXPLAIN.',
      estimatedMinutes: 325,
      assessmentNote: 'Design composite indexes for 3 real queries and explain one `EXPLAIN ANALYZE` plan change.',
      lessons: [
        {
          id: 'lp-s02-d78', orderIndex: 1, dayNumber: 78,
          title: 'How B+ Tree Indexes Accelerate Reads (and Slow Writes)',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Explain B+ tree O(log n) lookup intuition, leaf-node range links, and the read-vs-write index trade-off.',
          explanation: 'Without an index, `WHERE email = \'asha@uni.edu\'` performs a **sequential full table scan** (`O(N)` disk pages). A **B+ tree index** sorts keys into a shallow balanced tree (typically 3–4 levels even for 100 million rows!) whose leaf nodes link sequentially—turning point lookups into `O(log N)` AND range queries (`BETWEEN`, `>=`, `ORDER BY`) into crisp sequential leaf walks. The trade-off: **every index consumes disk/RAM and adds write overhead** on `INSERT`, `UPDATE`, and `DELETE`!',
          keyConcepts: ['B+ tree stores keys in internal nodes and row pointers (plus sibling links!) in leaves.', 'Supports `=`, `<`, `<=`, `>`, `>=`, `BETWEEN`, `ORDER BY`, and prefix `LIKE \'A%\'`.', 'Write tax: every extra index must be maintained on every `INSERT/UPDATE/DELETE`.', 'Never blindly index every single column!'],
          examples: [{ title: 'Index Creation Cost Check (PostgreSQL Syntax)', body: 'DDL reference — do not run inside read-only SQL sandbox.', language: 'sql', code: `-- Speeds up WHERE branch = 'CSE' and ORDER BY branch:
CREATE INDEX idx_students_branch ON students (branch);
-- Note: on tiny 50-row tables, planners rightly prefer sequential scan anyway!`, explanation: 'Sequential scans can beat random index jumps on very small tables or queries returning >20–30% of rows.' }],
          practiceTask: 'Explain in 3 lines why a B+ tree handles `cgpa >= 8.5` fast whereas a hash index handles only exact `=` lookups.',
          commonMistakes: ['Indexing low-selectivity boolean columns (`is_active` 50/50 split) where Postgres ignores the index for seq scans.', 'Adding redundant overlapping single-column indexes that slow down writes.'],
          quickRevision: ['Why do B+ tree leaf nodes link horizontally to their neighbors?', 'Name the two costs of adding an extra index.'],
          completionTask: 'Save your B+ tree vs hash index comparison note.',
          sandboxNote: 'Note: `CREATE INDEX` and `EXPLAIN ANALYZE` are engine/DDL operations tested in local PostgreSQL/SQLite, not in the read-only WASM sandbox.',
          refLessonId: 'csf-dbms-types-of-indexes',
        },
        {
          id: 'lp-s02-d79', orderIndex: 2, dayNumber: 79,
          title: 'Clustered vs Non-Clustered Indexes & Heap Tables',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Contrast InnoDB/SQL Server clustered storage against PostgreSQL heap tables and lookup costs.',
          explanation: 'A **clustered index** physically sorts the table’s actual data rows in index order (so a table has **at most ONE clustered index**—MySQL InnoDB uses the Primary Key!). A **non-clustered (secondary) index** stores a sorted copy of the key pointing back to the physical row location (`TID` in PostgreSQL heap tables, or the PK in InnoDB!). That explains why huge random UUID PKs fragment InnoDB inserts and why covering indexes avoid extra table lookups.',
          keyConcepts: ['Clustered index = table rows live sorted at leaf level (max 1 per table).', 'Non-clustered index = separate lookup tree pointing to row/PK.', 'PostgreSQL stores tables as unordered heap files (all indexes are secondary; `CLUSTER` is one-off).', 'Bookmark/heap lookup penalty motivates covering indexes (`INCLUDE`).'],
          examples: [{ title: 'PostgreSQL Covering Index Preview', body: 'Satisfy query strictly from index pages (Index-Only Scan!).', language: 'sql', code: `-- PostgreSQL example:
CREATE INDEX idx_offers_student_inc
  ON offers (student_id) INCLUDE (company, package_lpa);`, explanation: 'Attaching non-key columns in `INCLUDE` enables reading `company` and `package_lpa` directly without visiting heap pages!' }],
          practiceTask: 'Contrast PostgreSQL vs MySQL InnoDB primary-key physical storage in 4 crisp bullets.',
          commonMistakes: ['Claiming a table can have multiple clustered indexes.', 'Using huge random strings as InnoDB clustered PKs causing constant page splits.'],
          quickRevision: ['How many clustered indexes can a single table have, and why?', 'What is an Index-Only (covering) scan?'],
          completionTask: 'Save your clustered vs non-clustered comparison note.',
          sandboxNote: 'Engine internals lesson (`INCLUDE` covering syntax applies to PostgreSQL 11+ & SQL Server).',
          refLessonId: 'csf-dbms-clustered-vs-nonclustered',
        },
        {
          id: 'lp-s02-d80', orderIndex: 3, dayNumber: 80,
          title: 'Composite Indexes & the Leftmost-Prefix Rule',
          lessonType: 'LESSON', estimatedMinutes: 50,
          objective: 'Order columns in multi-column indexes deliberately using Equality → Sort → Range (ESR).',
          explanation: 'An index on **`(branch, cgpa)`** sorts primarily by `branch`, and *within the same branch* by `cgpa`. It therefore accelerates `WHERE branch = \'CSE\'`, AND `WHERE branch = \'CSE\' AND cgpa >= 8.5`—yet **cannot** efficiently satisfy `WHERE cgpa >= 8.5` alone because `cgpa` is not sorted globally! Follow the **ESR rule**: place **Equality (`=`) columns first**, **Sort (`ORDER BY`) columns next** (when compatible), and **Range (`>`, `<`, `BETWEEN`) columns last**!',
          keyConcepts: ['Index `(a, b, c)` accelerates `(a)`, `(a, b)`, and `(a, b, c)` prefixes.', 'ESR guideline: **E**quality → **S**ort → **R**ange.', 'High-selectivity equality filters prune huge slices immediately.', 'Don’t duplicate `(a)` separately if `(a, b)` already exists and covers prefix lookups!'],
          examples: [{ title: 'Designing One Index for a Hot Dashboard Query', body: 'Apply the ESR rule directly.', language: 'sql', code: `-- Query:
-- SELECT id, title FROM path_lessons
-- WHERE path_id = $1 AND status = 'PUBLISHED'
-- ORDER BY day_number ASC;
-- Best composite index (Equality first, Sort next):
CREATE INDEX idx_lessons_path_status_day
  ON path_lessons (path_id, status, day_number);`, explanation: 'Both equality filters jump straight to one narrow contiguous slice already sorted by `day_number`!' }],
          practiceTask: 'Pick the optimal composite index order for: `WHERE user_id = ? AND created_at >= ? ORDER BY created_at DESC`.',
          commonMistakes: ['Putting the range column (`created_at`) *before* the equality column (`user_id`), forcing scanning across all users!', 'Creating duplicate index `(a)` alongside existing `(a, b)`.'],
          quickRevision: ['What does the ESR composite index rule stand for?', 'Can index `(a, b)` serve `WHERE b = 10` efficiently?'],
          completionTask: 'Save optimal composite indexes for 3 realistic Launchpad queries.',
          sandboxNote: 'Universal B-tree principle across SQLite, PostgreSQL, MySQL, and SQL Server.',
        },
        {
          id: 'lp-s02-d81', orderIndex: 4, dayNumber: 81,
          title: 'Sargable Queries & Common Index Killers',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Rewrite non-sargable predicates (`LOWER(email)`, `YEAR(dt)`, arithmetic on columns) so indexes stay usable.',
          explanation: 'A predicate is **sargable** (*Search ARGument ABLE*) if the database can jump directly to matching keys in a B+ tree. Wrapping an indexed column inside a function (`WHERE LOWER(email) = \'a@b.com\'`, `WHERE cgpa + 1 > 9.5`, `WHERE DATE(ts) = \'2026-12-01\'`) **hides the raw column** and disables the normal index! Rewrite math onto the constant side (`cgpa > 8.5`), replace `DATE(ts)` with half-open timestamp bounds, or create an explicit expression index in PostgreSQL.',
          keyConcepts: ['Keep indexed columns **naked** on the left side of comparisons.', 'Rewrite `col + 1 > 9.5` → `col > 8.5`.', 'Rewrite `YEAR(ts) = 2026` → `ts >= \'2026-01-01\' AND ts < \'2027-01-01\'`.', 'Watch implicit type casts (`WHERE string_code = 1234` forces casting every row!).'],
          examples: [{ title: 'Turning Non-Sargable Filters Sargable', body: 'Spot and fix 3 classic slow `WHERE` clauses.', language: 'sql', code: `-- SLOW:   WHERE YEAR(created_at) = 2026
-- FAST:   WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'

-- SLOW:   WHERE cgpa * 10 >= 85
-- FAST:   WHERE cgpa >= 8.5`, explanation: 'Unwrapping the column restores direct O(log N) B+ tree range seeks immediately.' }],
          practiceTask: 'Rewrite `WHERE SUBSTR(phone, 1, 3) = \'987\'` and `WHERE LOWER(email) = ?` into sargable forms (or Postgres functional index).',
          commonMistakes: ['Putting `LIKE \'%term%\'` on a plain B+ tree expecting sub-millisecond full-text search (use Postgres `GIN` / trigram / FTS!).', 'Comparing an indexed `TEXT` code column to an unquoted integer literal (implicit cast kills index!).'],
          quickRevision: ['What does "sargable" mean?', 'Give 2 rewrites that rescue a disabled B+ tree index.'],
          completionTask: 'Save your 4-row non-sargable → sargable rewrite sheet.',
          sandboxNote: 'Functional/expression indexes and `pg_trgm` GIN indexes are PostgreSQL features beyond SQL.js.',
        },
        {
          id: 'lp-s02-d82', orderIndex: 5, dayNumber: 82,
          title: 'Reading EXPLAIN & EXPLAIN ANALYZE Plans',
          lessonType: 'LESSON', estimatedMinutes: 50,
          objective: 'Read query-plan operators (`Seq Scan`, `Index Scan`, `Nested Loop`, `Hash Join`, `Sort`) and row-estimate skew.',
          explanation: 'Never optimize blind! **`EXPLAIN`** shows the planner’s *estimated* execution tree; PostgreSQL’s **`EXPLAIN (ANALYZE, BUFFERS)`** actually runs the query (careful with writes!) and prints *real* elapsed milliseconds, actual row counts, and buffer hits. Read bottom-up / innermost-out: hunt for huge **estimated vs actual row mismatches** (stale stats → run `ANALYZE`!), unexpected `Seq Scan`s on huge tables, or `Sort Method: external merge Disk` spilling RAM!',
          keyConcepts: ['`Seq Scan` (full table), `Index Scan` (tree + heap fetch), `Index Only Scan` (covering!).', 'Join algorithms: `Nested Loop` (tiny outer + indexed inner), `Hash Join` (large unsorted equi-joins), `Merge Join` (pre-sorted!).', 'Compare `est rows` vs `actual rows` — 100× skew signals stale statistics!', 'Check `Buffers: shared hit` (RAM) vs `read` (disk).'],
          examples: [{ title: 'SQLite Plan Check vs PostgreSQL Plan Check', body: 'Compare inspection commands across engines.', language: 'sql', code: `-- SQLite (safe local query):
EXPLAIN QUERY PLAN SELECT name FROM students WHERE cgpa >= 8.5;

-- PostgreSQL (runs query! wrap mutations in ROLLBACK if testing):
EXPLAIN (ANALYZE, BUFFERS)
SELECT name FROM students WHERE cgpa >= 8.5;`, explanation: 'Inspecting real plans catches full scans and N+1 loops objectively instead of guessing.' }],
          practiceTask: 'List when the optimizer legitimately chooses `Nested Loop` vs `Hash Join` vs `Merge Join`.',
          commonMistakes: ['Assuming `Seq Scan` is ALWAYS bad (on small tables or 50%-match queries, `Seq Scan` beats random index I/O!).', 'Running `EXPLAIN ANALYZE DELETE ...` without `BEGIN ... ROLLBACK;`!'],
          quickRevision: ['What is the difference between `EXPLAIN` and `EXPLAIN ANALYZE` in PostgreSQL?', 'What causes a `Sort` node to spill to disk?'],
          completionTask: 'Save your 3-join-algorithm cheat sheet and plan-reading checklist.',
          sandboxNote: '`EXPLAIN` and `ANALYZE` are blocked inside Launchpad’s read-only SQL.js Sandbox; test on local PostgreSQL/SQLite.',
          refLessonId: 'csf-dbms-query-optimization',
        },
        {
          id: 'lp-s02-d83', orderIndex: 6, dayNumber: 83,
          title: 'Pagination Scaling, N+1 Queries & Partial Indexes',
          lessonType: 'LESSON', estimatedMinutes: 45,
          objective: 'Replace deep `OFFSET` scans with keyset pagination and shrink index size using partial indexes.',
          explanation: 'Three production patterns dramatically reduce cloud Postgres CPU: (1) **Keyset (cursor) pagination** (`WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 20`) runs in constant time even at page 5,000, unlike `OFFSET 100000`; (2) **Eliminating N+1 queries** via `JOIN` / `IN (...)` batching; and (3) **Partial indexes** (`CREATE INDEX ... ON questions (topic) WHERE status = \'PUBLISHED\'`) keeping hot indexes tiny and RAM-resident!',
          keyConcepts: ['Deep `OFFSET` discards `N` rows on every request (`O(N)` wasted work).', 'Keyset cursor requires deterministic unique tie-breaker `(sort_col, id)`.', 'Partial index indexes ONLY the active subset queried (`WHERE status = \'PUBLISHED\'`).', 'Select explicit columns—skip fetching 100 KB markdown blobs on listing endpoints!'],
          examples: [{ title: 'Partial Index for Published-Only Catalogs', body: 'PostgreSQL / SQLite 3.8+ syntax.', language: 'sql', code: `CREATE INDEX idx_q_published_topic
  ON questions (topic)
  WHERE status = 'PUBLISHED';`, explanation: 'Draft/archived/in-review rows occupy zero bytes inside this index!' }],
          practiceTask: 'Rewrite `SELECT * FROM logs ORDER BY ts DESC LIMIT 20 OFFSET 2000` into keyset pagination given last seen `(ts = \'2026-12-01T10:00:00Z\', id = 842)`.',
          commonMistakes: ['Paginating by non-unique `created_at` alone (drops tied rows silently at page boundaries!).', 'Using `SELECT *` on list endpoints that only render titles and IDs.'],
          quickRevision: ['Why does `OFFSET 50000` slow down even when `LIMIT 20` is tiny?', 'What makes a partial index smaller and faster to update?'],
          completionTask: 'Save your tuple-comparison keyset pagination query.',
          sandboxNote: 'Partial indexes are supported in PostgreSQL and modern SQLite; MySQL uses full/generated-column alternatives.',
        },
        {
          id: 'lp-s02-d84', orderIndex: 7, dayNumber: 84,
          title: 'Transactions, ACID, Locks & Isolation Levels (Preview)',
          lessonType: 'ASSESSMENT', estimatedMinutes: 50,
          objective: 'Connect SQL queries cleanly to ACID transactions, lost updates, deadlocks, and PostgreSQL isolation levels.',
          explanation: 'Production SQL runs concurrently! Wrap multi-step money/seat updates inside `BEGIN ... COMMIT` transactions (**ACID**: Atomicity, Consistency, Isolation, Durability). Understand the three classic concurrency anomalies—**dirty read**, **non-repeatable read**, and **phantom read**—and remember PostgreSQL’s default **`READ COMMITTED`** uses **MVCC** so readers never block writers! For atomic balance/inventory decrements, use guarded updates (`UPDATE seats SET left = left - 1 WHERE id = $1 AND left > 0`) rather than racy read-then-write!',
          keyConcepts: ['ACID: Atomicity (all-or-nothing), Consistency, Isolation, Durability.', 'MVCC lets concurrent readers see consistent snapshots without blocking writers.', 'Prevent race conditions via atomic conditional `UPDATE` or `SELECT ... FOR UPDATE`.', 'Prevent deadlocks by acquiring row locks in a consistent sorted ID order across transactions!'],
          examples: [{ title: 'Race-Free Atomic Seat Reservation', body: 'PostgreSQL / SQLite pattern — no lost update!', language: 'sql', code: `-- Safe even under 500 concurrent requests:
UPDATE batches
SET remaining_seats = remaining_seats - 1
WHERE id = 'batch-1' AND remaining_seats > 0;
-- Check affected rows == 1 before confirming enrollment!`, explanation: 'Engine row locking serializes the check+decrement atomically so seats can never go negative.' }],
          practiceTask: 'List which anomalies (`dirty`, `non-repeatable`, `phantom`) each ANSI level (`READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`) prevents.',
          commonMistakes: ['Reading `balance` in Node.js, subtracting in JS, then blindly running `UPDATE balance = newVal` (classic lost-update race!).', 'Acquiring row locks in inconsistent ID orders across workers (triggers deadlocks!).'],
          quickRevision: ['What is PostgreSQL’s default isolation level? (`READ COMMITTED`.)', 'How does consistent lock ordering prevent deadlocks?'],
          completionTask: 'Save your 4×3 isolation-anomaly matrix and check off Module 12.',
          sandboxNote: 'Transactions and `FOR UPDATE` locks require a live transactional DB (blocked in read-only WASM sandbox).',
          refLessonId: 'csf-dbms-acid-properties',
        },
      ],
    },
    {
      id: 'lp-s02-m13',
      orderIndex: 13,
      title: 'Interview Questions, Practice & Mock Assessments',
      dayRange: 'Days 85–90',
      summary: 'Master top SQL interview patterns, debug tricky queries, optimize slow statements, and complete a full timed mock.',
      estimatedMinutes: 300,
      assessmentNote: 'Final 90-day SQL mock: pass all 16 SQL Sandbox exercises and answer 10 conceptual SQL/DBMS questions.',
      lessons: [
        {
          id: 'lp-s02-d85', orderIndex: 1, dayNumber: 85,
          title: 'Top Interview Pattern 1: Nth Highest, Ties & Top-K Per Group',
          lessonType: 'PRACTICE', estimatedMinutes: 50,
          objective: 'Deliver clean, tie-aware answers for Nth-highest and department top-K questions in under 5 minutes.',
          explanation: 'Campus and product-company interviews ask variants of "2nd highest salary" and "top 3 earners per department" constantly. Lead by clarifying **three questions** first: (1) Should ties share rank (`DENSE_RANK` vs `ROW_NUMBER`)? (2) What should return if no 2nd distinct value exists (`NULL` vs empty)? (3) Can salaries be `NULL`? Clarifying requirements before writing `WITH ranked AS (...)` immediately signals senior engineering judgment.',
          keyConcepts: ['Clarify ties, NULLs, and empty-set behavior aloud first.', '2nd highest distinct → `DENSE_RANK() ... WHERE rnk = 2` (or `DISTINCT ... LIMIT 1 OFFSET 1`).', 'Top-K per group keeping ties → `DENSE_RANK() <= K`; strictly K rows → `ROW_NUMBER() <= K`.', 'Remember `MAX(salary) WHERE salary < (SELECT MAX(salary))` only solves `N = 2` cleanly!'],
          examples: [{ title: '2nd Highest Distinct Score (Tie-Safe, NULL-When-Missing)', body: 'Returns `NULL` cleanly if only 1 distinct score exists.', language: 'sql', code: `SELECT MAX(score) AS second_highest
FROM (
  SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS rnk
  FROM marks
) ranked
WHERE rnk = 2;`, explanation: 'Wrapping in `MAX(score)` guarantees a single `NULL` row instead of an empty set when no 2nd rank exists—check which contract the interviewer wants!' }],
          practiceTask: 'Run this pattern against `marks` inside `sql-window-rank` sandbox and also solve `sql-window-rank` & `sql-window-row-number` without hints.',
          commonMistakes: ['Returning `LIMIT 1 OFFSET 1` without `DISTINCT` when top two scores tie.', 'Using `RANK() = 2` instead of `DENSE_RANK() = 2` when ties occur for rank 1.'],
          quickRevision: ['When does `MAX(x) WHERE rnk = 2` return `NULL`?', 'How do you choose between `RANK`, `DENSE_RANK`, and `ROW_NUMBER` in 10 seconds?'],
          completionTask: 'Pass `sql-window-rank` and `sql-window-row-number` cleanly back-to-back.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Top Scorer Per Branch (Window)', refId: 'sql-window-rank' }],
        },
        {
          id: 'lp-s02-d86', orderIndex: 2, dayNumber: 86,
          title: 'Top Interview Pattern 2: Missing Records, Duplicates & Cleanup',
          lessonType: 'PRACTICE', estimatedMinutes: 50,
          objective: 'Spot missing links, report duplicate keys, and keep the newest row cleanly during deduplication.',
          explanation: 'Data quality rounds test three bread-and-butter patterns: (1) **Find unplaced/missing rows** (`NOT EXISTS` or `LEFT JOIN ... WHERE r.pk IS NULL`); (2) **Find duplicates** (`GROUP BY email HAVING COUNT(*) > 1`); and (3) **Deduplicate keeping newest** (`ROW_NUMBER() OVER (PARTITION BY email ORDER BY updated_at DESC, id DESC) = 1`). Be prepared to explain how you would *preview* affected rows with `SELECT` inside a transaction before ever running a `DELETE`!',
          keyConcepts: ['Missing records: `NOT EXISTS` beats `NOT IN` (NULL-safe!).', 'Duplicate detection: `GROUP BY natural_key HAVING COUNT(*) > 1`.', 'Keep-newest dedup: `ROW_NUMBER() ... = 1` + deterministic tie-breaker `id DESC`.', 'Always dry-run destructive cleanup with `SELECT COUNT(*)` inside a transaction first.'],
          examples: [{ title: 'Previewing Rows to Keep vs Remove (Read-Only Safe!)', body: 'Audit duplicate `name`/`branch` keys before any production cleanup.', language: 'sql', code: `WITH ranked AS (
  SELECT id, name, branch,
         ROW_NUMBER() OVER (PARTITION BY branch ORDER BY cgpa DESC, id ASC) AS rn
  FROM students
)
SELECT id, name, branch, CASE WHEN rn = 1 THEN 'KEEP' ELSE 'ARCHIVE' END AS action
FROM ranked
ORDER BY branch ASC, rn ASC;`, explanation: 'Dry-run labeling lets you verify exact affected rows before ever touching data.' }],
          practiceTask: 'Run `sql-left-join-unplaced` and rewrite it with `NOT EXISTS`, verifying identical rows.',
          commonMistakes: ['Writing a `DELETE` without verifying duplicate tie-breaking rules first.', 'Using `NOT IN (SELECT ...)` when the subquery column can be `NULL`.'],
          quickRevision: ['Why prefer `NOT EXISTS` over `NOT IN` in anti-join interviews?', 'What makes deduplication deterministic?'],
          completionTask: 'Complete both anti-join versions and save your duplicate-cleanup checklist.',
          sandboxNote: 'Read-only preview runs live in SQL.js WASM; never run deletes blindly in production!',
          resources: [{ type: 'sql', label: 'Students Without Offers (LEFT JOIN)', refId: 'sql-left-join-unplaced' }],
        },
        {
          id: 'lp-s02-d87', orderIndex: 3, dayNumber: 87,
          title: 'Top Interview Pattern 3: Time Series, Streaks & Cohort Metrics',
          lessonType: 'PRACTICE', estimatedMinutes: 50,
          objective: 'Deliver rolling averages, WoW/DoD deltas, and gaps-and-islands streaks cleanly under interview timing.',
          explanation: 'Analytics interviews love time-ordered logs: "compute 7-day rolling active users," "find day-over-day growth," and "find each student’s longest consecutive study streak." Always check **missing calendar dates** (fill gaps with a recursive date spine if rolling 7 calendar days instead of 7 logged rows!), guard division by zero with `NULLIF`, and specify explicit `ROWS BETWEEN` frames.',
          keyConcepts: ['DoD/WoW delta: `val - LAG(val, 1, val) OVER (...)`.', 'DoD % growth: `100.0 * (val - prev) / NULLIF(prev, 0)`.', 'Longest streak: gaps-and-islands (`date − ROW_NUMBER()`).', 'Distinguish "last 7 *rows*" (`ROWS`) vs "last 7 *calendar days*" (date spine or Postgres `RANGE INTERVAL`).'],
          examples: [{ title: 'Day-Over-Day Growth % (Safe Math)', body: 'Runs live inside `sql-window-lag-growth` sandbox!', language: 'sql', code: `WITH lagged AS (
  SELECT study_date, solved_count,
         LAG(solved_count) OVER (ORDER BY study_date) AS prev_cnt
  FROM daily_logs
)
SELECT study_date, solved_count,
       ROUND(100.0 * (solved_count - prev_cnt) / NULLIF(prev_cnt, 0), 2) AS pct_change
FROM lagged
ORDER BY study_date ASC;`, explanation: 'Day 1 emits `NULL` cleanly (no previous day); subsequent days compute exact floating-point percentage shifts.' }],
          practiceTask: 'Run this `% change` query inside `sql-window-lag-growth` and verify `150.0, -40.0, 133.33`!',
          commonMistakes: ['Reporting `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` as "7 calendar days" when weekend rows are missing!', 'Forgetting `NULLIF(prev_cnt, 0)` in percentage growth formulas.'],
          quickRevision: ['How do you compute a true 7-calendar-day average when some days have zero logged events?', 'Verify `(5 − 2) / 2 × 100`.'],
          completionTask: 'Verify `150.0, -40.0, 133.33` inside `sql-window-lag-growth` sandbox.',
          sandboxNote: 'Runnable live in SQL.js WASM.',
          resources: [{ type: 'sql', label: 'Day-Over-Day Solved Delta (LAG)', refId: 'sql-window-lag-growth' }],
        },
        {
          id: 'lp-s02-d88', orderIndex: 4, dayNumber: 88,
          title: 'Debugging Broken SQL Queries Rapidly',
          lessonType: 'REVISION', estimatedMinutes: 45,
          objective: 'Diagnose the 7 most common silent SQL bugs (missing output rows, inflated sums, NULL drops, wrong grain).',
          explanation: 'Silent SQL bugs are far scarier than syntax errors because the database happily returns HTTP 200 with the **wrong number**! Walk this 7-point debug checklist on every surprising result: (1) right-table filter in `WHERE` killing a `LEFT JOIN`, (2) `NOT IN` returning empty due to `NULL`, (3) integer division truncating percentages to `0`, (4) 1:N join inflating `SUM`/`COUNT`, (5) `COUNT(col)` skipping `NULL`s, (6) `RANK` vs `DENSE_RANK` gaps on ties, (7) missing `ORDER BY` tie-breaker or `GROUP BY` grain mismatch.',
          keyConcepts: ['Check row count immediately before AND after every `JOIN`.', 'Test mental edge cases: `NULL`, ties, zero denominator, 0 matches.', 'Debug CTEs one stage at a time from top to bottom.', 'Always ask: "What is 1 row supposed to represent?" (grain check).'],
          examples: [{ title: 'Spot the 3 Silent Bugs in One Query', body: 'Inspect this broken placement-rate query carefully.', language: 'sql', code: `-- BUGGY:
SELECT s.branch,
       COUNT(o.id) / COUNT(s.id) * 100 AS rate
FROM students s
LEFT JOIN offers o ON s.id = o.student_id
WHERE o.package_lpa >= 10
GROUP BY s.branch;
-- Bugs: (1) WHERE kills unplaced LEFT JOIN rows; (2) integer division = 0; (3) multi-offer fan-out inflates COUNT(s.id)!`, explanation: 'Spotting all three bugs in 15 seconds proves true SQL fluency!' }],
          practiceTask: 'Write the fully corrected version of that placement-rate query (using `ON`, `100.0`, `NULLIF`, and `COUNT(DISTINCT s.id)`).',
          commonMistakes: ['Adding `DISTINCT` blindly to mask broken grain instead of tracing which join multiplied rows.', 'Changing two clauses at once instead of checking row count after each step.'],
          quickRevision: ['Recite all 7 silent SQL bugs from memory without peeking.', 'Why is `WHERE o.package_lpa >= 10` wrong on that `LEFT JOIN`?'],
          completionTask: 'Save your corrected placement-rate query plus personal 7-point bug checklist.',
          sandboxNote: 'Universal debugging discipline for every SQL dialect.',
        },
        {
          id: 'lp-s02-d89', orderIndex: 5, dayNumber: 89,
          title: 'DBMS + SQL Concept Rapid-Fire Revision',
          lessonType: 'REVISION', estimatedMinutes: 50,
          objective: 'Consolidate concise, accurate verbal explanations for top SQL & DBMS interview questions.',
          explanation: 'Technical interviews pair live queries with fast conceptual follow-ups. Rehearse crisp 30-second explanations covering: `DELETE` vs `TRUNCATE` vs `DROP`, `WHERE` vs `HAVING`, `UNION` vs `UNION ALL`, `INNER` vs `LEFT` vs `FULL`, `RANK` vs `DENSE_RANK` vs `ROW_NUMBER`, `1NF/2NF/3NF/BCNF`, clustered vs non-clustered index, B+ tree vs hash index, ACID & MVCC, and SQL injection prevention via parameterized queries!',
          keyConcepts: ['`DELETE` (DML, row-by-row, `WHERE`, logged) vs `TRUNCATE` (DDL, fast reset, no `WHERE`) vs `DROP` (removes table + schema!).', 'SQL injection: NEVER concatenate user input into SQL strings—always bind parameters!', 'Leftmost-prefix & ESR composite indexing rule.', 'OLTP (3NF normalized) vs OLAP (star schema denormalized).'],
          examples: [{ title: '10-Question Verbal Check', body: 'Answer aloud before checking notes.', language: 'text', code: `1. Logical execution order FROM -> LIMIT?
2. Why does NOT IN (1, NULL) return 0 rows?
3. DELETE vs TRUNCATE vs DROP?
4. When does a CTE beat a subquery?
5. Difference between WHERE and HAVING?
6. RANK vs DENSE_RANK vs ROW_NUMBER on [10,10,8]?
7. Explain 3NF in one sentence.
8. Why can adding an index slow down INSERTs?
9. What is a covering index?
10. How do parameterized queries stop SQL injection?`, explanation: 'Explaining all 10 crisply covers ~85% of entry-level DBMS + SQL screening questions.' }],
          practiceTask: 'Drill the `Database Basics (61–70)` topic in Launchpad’s Aptitude Bank (30 verified MCQs) and write out answers for any question you hesitated on.',
          commonMistakes: ['Saying `TRUNCATE` fires row-level `DELETE` triggers or supports a `WHERE` clause (it does not in standard SQL).', 'Building SQL queries by interpolating user strings instead of parameterizing values.'],
          quickRevision: ['Contrast `DELETE`, `TRUNCATE`, and `DROP` on rollback, `WHERE`, and schema retention.', 'Recite SQL’s logical execution order from `FROM` to `LIMIT`.'],
          completionTask: 'Complete 20+ items in `Database Basics (61–70)` and score your 10-question verbal check.',
          sandboxNote: 'Conceptual & MCQ review — zero database mutations required.',
          resources: [{ type: 'aptitude', label: 'Database Basics (61–70)', refId: 'Database Basics (61–70)' }],
        },
        {
          id: 'lp-s02-d90', orderIndex: 6, dayNumber: 90,
          title: 'Final 90-Day SQL Mock Assessment (All 16 Exercises)',
          lessonType: 'ASSESSMENT', estimatedMinutes: 60,
          objective: 'Complete a timed end-to-end practical SQL check spanning Easy, Medium, and Hard sandbox exercises.',
          explanation: 'Day 90 tests real fluency without notes or hints! Complete one representative sprint covering **filtering & NULLs** (`sql-null-coalesce`, `sql-case-grade`), **joins & grouping** (`sql-left-join-unplaced`, `sql-self-join-mentor`, `sql-multi-table-offers`), **subqueries & CTEs** (`sql-correlated-top-branch`, `sql-cte-chain`), and **window functions** (`sql-window-rank`, `sql-window-lag-growth`, `sql-window-row-number`). Finish by confirming which dialects/features (`CREATE INDEX`, `EXPLAIN ANALYZE`, transactions, stored procedures) you should practice next in a local PostgreSQL instance!',
          keyConcepts: ['State assumptions clearly (ties, NULLs, dialect) before coding.', 'Verify all 16 Launchpad SQL Sandbox exercises are `ACCEPTED`.', 'Know the sandbox boundary cleanly: read-only SQL.js WASM (`SELECT`/`WITH`) vs local PostgreSQL DDL/DML/tuning.', 'Pair SQL mastery with Series 05 (Core CS) or Series 04 (AI/ML) next!'],
          examples: [{ title: '60-Minute Mock Sprint Order', body: 'Simulate a real timed technical assessment.', language: 'text', code: `00–12 min: sql-distinct-order, sql-null-coalesce, sql-case-grade (Easy warm-up)
12–30 min: sql-left-join-unplaced, sql-self-join-mentor, sql-multi-table-offers (Joins)
30–45 min: sql-correlated-top-branch, sql-cte-chain (Subquery + CTE)
45–60 min: sql-window-rank, sql-window-lag-growth, sql-window-row-number (Windows)`, explanation: 'Clearing Easy→Hard cleanly within 60 minutes demonstrates genuine interview readiness across every SQL tier.' }],
          practiceTask: 'Execute the 60-minute mock sprint inside Launchpad’s isolated SQL Sandbox and review any exercise taking >8 minutes.',
          commonMistakes: ['Memorizing queries instead of reasoning from grain, filter order, and edge cases.', 'Attempting DDL or write queries directly inside the read-only WASM sandbox.'],
          quickRevision: ['Which 2 SQL patterns felt fastest today?', 'Which 1 topic warrants a quick refresher before your next technical round?'],
          completionTask: 'Log your 60-minute mock score across all 16 verified exercises. Series 02 — SQL in 90 Days complete!',
          sandboxNote: 'All 16 practical exercises run completely isolated inside Launchpad’s SQL.js WASM sandbox — zero queries touch production PostgreSQL.',
          resources: [
            { type: 'sql', label: 'Open SQL Sandbox (16 Exercises)', refId: 'sql-window-rank' },
            { type: 'sql', label: 'Practice Window Functions (LAG)', refId: 'sql-window-lag-growth' },
            { type: 'sql', label: 'Practice Top-N Per Group', refId: 'sql-window-row-number' },
          ],
        },
      ],
    },
  ],
};
