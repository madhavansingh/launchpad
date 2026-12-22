import initSqlJs, { type SqlJsStatic } from 'sql.js';

let sqlEnginePromise: Promise<SqlJsStatic> | null = null;
function getSqlEngine(): Promise<SqlJsStatic> {
  if (!sqlEnginePromise) {
    sqlEnginePromise = initSqlJs();
  }
  return sqlEnginePromise;
}

export interface SqlSampleTable {
  name: string;
  columns: string[];
  rows: Array<Array<string | number | null>>;
}

export interface SqlProblem {
  id: string;
  title: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  prompt: string;
  schemaSql: string;
  seedSql: string;
  sampleSchemaText: string;
  starterQuery: string;
  hint: string;
  referenceQuery: string; // Kept strictly server-side!
}

export const SQL_PROBLEMS: SqlProblem[] = [
  {
    id: 'sql-high-cgpa',
    title: 'High-Performing Students',
    topic: 'SELECT & WHERE',
    difficulty: 'Easy',
    prompt: 'Return name and cgpa of all students with cgpa >= 8.5, ordered by cgpa descending.',
    schemaSql: 'CREATE TABLE students (id INT PRIMARY KEY, name TEXT, branch TEXT, cgpa REAL);',
    seedSql:
      "INSERT INTO students VALUES (1,'Asha','CSE',9.1),(2,'Rohan','ECE',8.2),(3,'Meera','CSE',8.7),(4,'Kiran','IT',7.9),(5,'Dev','CSE',9.4);",
    sampleSchemaText: 'students(id INT, name TEXT, branch TEXT, cgpa REAL)',
    starterQuery: 'SELECT * FROM students LIMIT 10;',
    hint: 'Filter rows with WHERE cgpa >= 8.5, project only name and cgpa, then sort using ORDER BY cgpa DESC.',
    referenceQuery: 'SELECT name, cgpa FROM students WHERE cgpa >= 8.5 ORDER BY cgpa DESC;',
  },
  {
    id: 'sql-dept-counts',
    title: 'Departments With Multiple Students',
    topic: 'GROUP BY & HAVING',
    difficulty: 'Easy',
    prompt: 'List each branch and its student count for branches having at least 2 students, ordered by count descending then branch ascending.',
    schemaSql: 'CREATE TABLE students (id INT PRIMARY KEY, name TEXT, branch TEXT);',
    seedSql:
      "INSERT INTO students VALUES (1,'Asha','CSE'),(2,'Rohan','ECE'),(3,'Meera','CSE'),(4,'Kiran','IT'),(5,'Dev','CSE'),(6,'Neha','ECE');",
    sampleSchemaText: 'students(id INT, name TEXT, branch TEXT)',
    starterQuery: 'SELECT * FROM students LIMIT 10;',
    hint: 'Use GROUP BY branch with COUNT(*) AS cnt, filter aggregated groups using HAVING COUNT(*) >= 2, and sort by cnt DESC, branch ASC.',
    referenceQuery: 'SELECT branch, COUNT(*) AS cnt FROM students GROUP BY branch HAVING COUNT(*) >= 2 ORDER BY cnt DESC, branch ASC;',
  },
  {
    id: 'sql-join-placements',
    title: 'Placed Students & Companies',
    topic: 'JOINS',
    difficulty: 'Easy',
    prompt: 'Return student name and company name for all students who received a placement offer, ordered by student name.',
    schemaSql:
      'CREATE TABLE students (id INT PRIMARY KEY, name TEXT); CREATE TABLE offers (id INT PRIMARY KEY, student_id INT, company TEXT, package_lpa REAL);',
    seedSql:
      "INSERT INTO students VALUES (1,'Asha'),(2,'Rohan'),(3,'Meera'); INSERT INTO offers VALUES (10,1,'Acme Corp',14.5),(11,3,'Nova Tech',18.0);",
    sampleSchemaText: 'students(id INT, name TEXT) | offers(id INT, student_id INT, company TEXT, package_lpa REAL)',
    starterQuery: 'SELECT * FROM students LIMIT 10;',
    hint: 'Join students and offers on students.id = offers.student_id using INNER JOIN so only students with offers appear.',
    referenceQuery:
      'SELECT s.name, o.company FROM students s INNER JOIN offers o ON s.id = o.student_id ORDER BY s.name ASC;',
  },
  {
    id: 'sql-above-avg',
    title: 'Above Average Scorers',
    topic: 'Subqueries',
    difficulty: 'Medium',
    prompt: 'Find names of students whose score is strictly greater than the average score across all students, ordered by score descending.',
    schemaSql: 'CREATE TABLE scores (id INT PRIMARY KEY, name TEXT, score INT);',
    seedSql: "INSERT INTO scores VALUES (1,'Asha',90),(2,'Rohan',60),(3,'Meera',80),(4,'Kiran',70);",
    sampleSchemaText: 'scores(id INT, name TEXT, score INT)',
    starterQuery: 'SELECT * FROM scores LIMIT 10;',
    hint: 'Compare score against a scalar subquery: WHERE score > (SELECT AVG(score) FROM scores).',
    referenceQuery: 'SELECT name FROM scores WHERE score > (SELECT AVG(score) FROM scores) ORDER BY score DESC;',
  },
  {
    id: 'sql-cte-top-branch',
    title: 'Branch Average With CTE',
    topic: 'CTEs',
    difficulty: 'Medium',
    prompt: 'Using a CTE, return branch names whose average score is at least 80, ordered alphabetically.',
    schemaSql: 'CREATE TABLE results (id INT PRIMARY KEY, branch TEXT, score INT);',
    seedSql: "INSERT INTO results VALUES (1,'CSE',88),(2,'CSE',82),(3,'ECE',70),(4,'ECE',74),(5,'IT',80),(6,'IT',84);",
    sampleSchemaText: 'results(id INT, branch TEXT, score INT)',
    starterQuery: 'SELECT * FROM results LIMIT 10;',
    hint: 'Define WITH branch_avg AS (SELECT branch, AVG(score) AS avg_score FROM results GROUP BY branch), then select branches where avg_score >= 80.',
    referenceQuery:
      'WITH branch_avg AS (SELECT branch, AVG(score) AS avg_score FROM results GROUP BY branch) SELECT branch FROM branch_avg WHERE avg_score >= 80 ORDER BY branch ASC;',
  },
  {
    id: 'sql-window-rank',
    title: 'Top Scorer Per Branch (Window Function)',
    topic: 'Window Functions',
    difficulty: 'Hard',
    prompt: 'Return branch, name, and score for the highest scorer in each branch using DENSE_RANK(). Order by branch ascending.',
    schemaSql: 'CREATE TABLE marks (id INT PRIMARY KEY, branch TEXT, name TEXT, score INT);',
    seedSql:
      "INSERT INTO marks VALUES (1,'CSE','Asha',95),(2,'CSE','Dev',91),(3,'ECE','Rohan',88),(4,'ECE','Neha',84);",
    sampleSchemaText: 'marks(id INT, branch TEXT, name TEXT, score INT)',
    starterQuery: 'SELECT * FROM marks LIMIT 10;',
    hint: 'Rank each branch partition by score DESC with DENSE_RANK() inside a CTE, then filter WHERE rnk = 1.',
    referenceQuery:
      'WITH ranked AS (SELECT branch, name, score, DENSE_RANK() OVER (PARTITION BY branch ORDER BY score DESC) AS rnk FROM marks) SELECT branch, name, score FROM ranked WHERE rnk = 1 ORDER BY branch ASC;',
  },
  {
    id: 'sql-distinct-order',
    title: 'Unique Active Branches',
    topic: 'DISTINCT & ORDER BY',
    difficulty: 'Easy',
    prompt: 'Return every distinct branch name present in students, sorted alphabetically.',
    schemaSql: 'CREATE TABLE students (id INT PRIMARY KEY, name TEXT, branch TEXT);',
    seedSql:
      "INSERT INTO students VALUES (1,'Asha','CSE'),(2,'Rohan','ECE'),(3,'Meera','CSE'),(4,'Kiran','IT'),(5,'Dev','ECE'),(6,'Neha','ME');",
    sampleSchemaText: 'students(id INT, name TEXT, branch TEXT)',
    starterQuery: 'SELECT branch FROM students;',
    hint: 'Use SELECT DISTINCT branch and sort ascending with ORDER BY branch ASC.',
    referenceQuery: 'SELECT DISTINCT branch FROM students ORDER BY branch ASC;',
  },
  {
    id: 'sql-null-coalesce',
    title: 'Missing Phone Numbers Fallback',
    topic: 'NULL Handling',
    difficulty: 'Easy',
    prompt: 'Return name and contact (use COALESCE to show \'Not Provided\' when phone is NULL) for every student, ordered by id ascending.',
    schemaSql: 'CREATE TABLE contacts (id INT PRIMARY KEY, name TEXT, phone TEXT);',
    seedSql:
      "INSERT INTO contacts VALUES (1,'Asha','9876543210'),(2,'Rohan',NULL),(3,'Meera','9123456780'),(4,'Kiran',NULL);",
    sampleSchemaText: 'contacts(id INT, name TEXT, phone TEXT)',
    starterQuery: 'SELECT id, name, phone FROM contacts;',
    hint: 'Project name and COALESCE(phone, \'Not Provided\') AS contact, ordered by id ASC.',
    referenceQuery: "SELECT name, COALESCE(phone, 'Not Provided') AS contact FROM contacts ORDER BY id ASC;",
  },
  {
    id: 'sql-case-grade',
    title: 'Classify Placement Readiness Tiers',
    topic: 'CASE Expressions',
    difficulty: 'Easy',
    prompt: 'Return name, score, and tier where score >= 85 is \'Ready\', score >= 70 is \'Almost\', and below 70 is \'Needs Practice\'. Order by score descending then name ascending.',
    schemaSql: 'CREATE TABLE mock_scores (id INT PRIMARY KEY, name TEXT, score INT);',
    seedSql:
      "INSERT INTO mock_scores VALUES (1,'Asha',92),(2,'Rohan',74),(3,'Meera',65),(4,'Kiran',85),(5,'Dev',70);",
    sampleSchemaText: 'mock_scores(id INT, name TEXT, score INT)',
    starterQuery: 'SELECT name, score FROM mock_scores;',
    hint: 'Use a CASE WHEN score >= 85 THEN \'Ready\' WHEN score >= 70 THEN \'Almost\' ELSE \'Needs Practice\' END AS tier expression.',
    referenceQuery:
      "SELECT name, score, CASE WHEN score >= 85 THEN 'Ready' WHEN score >= 70 THEN 'Almost' ELSE 'Needs Practice' END AS tier FROM mock_scores ORDER BY score DESC, name ASC;",
  },
  {
    id: 'sql-left-join-unplaced',
    title: 'Students Without Offers (LEFT JOIN)',
    topic: 'JOINS',
    difficulty: 'Easy',
    prompt: 'Return the names of students who do NOT have any offer in offers, ordered alphabetically.',
    schemaSql:
      'CREATE TABLE students (id INT PRIMARY KEY, name TEXT); CREATE TABLE offers (id INT PRIMARY KEY, student_id INT, company TEXT);',
    seedSql:
      "INSERT INTO students VALUES (1,'Asha'),(2,'Rohan'),(3,'Meera'),(4,'Kiran'); INSERT INTO offers VALUES (10,1,'Acme'),(11,3,'Nova');",
    sampleSchemaText: 'students(id INT, name TEXT) | offers(id INT, student_id INT, company TEXT)',
    starterQuery: 'SELECT s.name FROM students s LEFT JOIN offers o ON s.id = o.student_id;',
    hint: 'Perform a LEFT JOIN from students to offers and keep rows WHERE o.id IS NULL.',
    referenceQuery:
      'SELECT s.name FROM students s LEFT JOIN offers o ON s.id = o.student_id WHERE o.id IS NULL ORDER BY s.name ASC;',
  },
  {
    id: 'sql-self-join-mentor',
    title: 'Student-Mentor Pairs (Self Join)',
    topic: 'JOINS',
    difficulty: 'Medium',
    prompt: 'Return student_name and mentor_name for every student who has a mentor assigned, ordered by student_name ascending.',
    schemaSql: 'CREATE TABLE members (id INT PRIMARY KEY, name TEXT, mentor_id INT);',
    seedSql:
      "INSERT INTO members VALUES (1,'Asha',NULL),(2,'Rohan',1),(3,'Meera',1),(4,'Kiran',2);",
    sampleSchemaText: 'members(id INT, name TEXT, mentor_id INT)',
    starterQuery: 'SELECT * FROM members;',
    hint: 'Self-join members s with members m ON s.mentor_id = m.id using INNER JOIN.',
    referenceQuery:
      'SELECT s.name AS student_name, m.name AS mentor_name FROM members s INNER JOIN members m ON s.mentor_id = m.id ORDER BY s.name ASC;',
  },
  {
    id: 'sql-multi-table-offers',
    title: 'Average Offer Package By Branch',
    topic: 'GROUP BY & JOINS',
    difficulty: 'Medium',
    prompt: 'Return branch, offer_count, and avg_package rounded to 2 decimal places for each branch with at least 1 offer, ordered by avg_package descending then branch ascending.',
    schemaSql:
      'CREATE TABLE students (id INT PRIMARY KEY, name TEXT, branch TEXT); CREATE TABLE offers (id INT PRIMARY KEY, student_id INT, package_lpa REAL);',
    seedSql:
      "INSERT INTO students VALUES (1,'Asha','CSE'),(2,'Rohan','ECE'),(3,'Meera','CSE'),(4,'Kiran','IT'); INSERT INTO offers VALUES (1,1,16.0),(2,3,12.0),(3,2,9.5);",
    sampleSchemaText: 'students(id INT, name TEXT, branch TEXT) | offers(id INT, student_id INT, package_lpa REAL)',
    starterQuery: 'SELECT * FROM offers LIMIT 10;',
    hint: 'INNER JOIN students and offers, GROUP BY s.branch, and compute COUNT(*) AS offer_count and ROUND(AVG(o.package_lpa), 2) AS avg_package.',
    referenceQuery:
      'SELECT s.branch, COUNT(*) AS offer_count, ROUND(AVG(o.package_lpa), 2) AS avg_package FROM students s INNER JOIN offers o ON s.id = o.student_id GROUP BY s.branch ORDER BY avg_package DESC, s.branch ASC;',
  },
  {
    id: 'sql-correlated-top-branch',
    title: 'Above Branch Average (Correlated Subquery)',
    topic: 'Subqueries',
    difficulty: 'Medium',
    prompt: 'Return branch, name, and score for students whose score is strictly higher than the average score of their own branch. Order by branch ascending, score descending.',
    schemaSql: 'CREATE TABLE scores (id INT PRIMARY KEY, branch TEXT, name TEXT, score INT);',
    seedSql:
      "INSERT INTO scores VALUES (1,'CSE','Asha',90),(2,'CSE','Dev',70),(3,'CSE','Meera',80),(4,'ECE','Rohan',84),(5,'ECE','Neha',66);",
    sampleSchemaText: 'scores(id INT, branch TEXT, name TEXT, score INT)',
    starterQuery: 'SELECT branch, name, score FROM scores;',
    hint: 'Use a correlated subquery in WHERE: s1.score > (SELECT AVG(s2.score) FROM scores s2 WHERE s2.branch = s1.branch).',
    referenceQuery:
      'SELECT s1.branch, s1.name, s1.score FROM scores s1 WHERE s1.score > (SELECT AVG(s2.score) FROM scores s2 WHERE s2.branch = s1.branch) ORDER BY s1.branch ASC, s1.score DESC;',
  },
  {
    id: 'sql-cte-chain',
    title: 'Top Branch Share Of Total Offers',
    topic: 'CTEs',
    difficulty: 'Medium',
    prompt: 'Using CTEs, return branch and offers_cnt for all branches whose total offers exceed the average offers per branch. Order by offers_cnt descending, branch ascending.',
    schemaSql: 'CREATE TABLE offers (id INT PRIMARY KEY, branch TEXT, company TEXT);',
    seedSql:
      "INSERT INTO offers VALUES (1,'CSE','A'),(2,'CSE','B'),(3,'CSE','C'),(4,'ECE','A'),(5,'ECE','B'),(6,'IT','C');",
    sampleSchemaText: 'offers(id INT, branch TEXT, company TEXT)',
    starterQuery: 'SELECT branch, COUNT(*) AS offers_cnt FROM offers GROUP BY branch;',
    hint: 'First CTE aggregates branch_counts, second CTE computes AVG(offers_cnt), then filter branch_counts above that average.',
    referenceQuery:
      'WITH branch_counts AS (SELECT branch, COUNT(*) AS offers_cnt FROM offers GROUP BY branch), avg_cnt AS (SELECT AVG(offers_cnt) AS avg_offers FROM branch_counts) SELECT branch, offers_cnt FROM branch_counts WHERE offers_cnt > (SELECT avg_offers FROM avg_cnt) ORDER BY offers_cnt DESC, branch ASC;',
  },
  {
    id: 'sql-window-lag-growth',
    title: 'Day-Over-Day Solved Delta (LAG)',
    topic: 'Window Functions',
    difficulty: 'Hard',
    prompt: 'Return study_date, solved_count, and delta (difference from the previous day using LAG, defaulting to 0 on the first day). Order by study_date ascending.',
    schemaSql: 'CREATE TABLE daily_logs (study_date TEXT PRIMARY KEY, solved_count INT);',
    seedSql:
      "INSERT INTO daily_logs VALUES ('2026-12-01',2),('2026-12-02',5),('2026-12-03',3),('2026-12-04',7);",
    sampleSchemaText: 'daily_logs(study_date TEXT, solved_count INT)',
    starterQuery: 'SELECT study_date, solved_count FROM daily_logs ORDER BY study_date ASC;',
    hint: 'Use solved_count - LAG(solved_count, 1, solved_count) OVER (ORDER BY study_date) AS delta.',
    referenceQuery:
      'SELECT study_date, solved_count, solved_count - LAG(solved_count, 1, solved_count) OVER (ORDER BY study_date) AS delta FROM daily_logs ORDER BY study_date ASC;',
  },
  {
    id: 'sql-window-row-number',
    title: 'Top 2 Latest Submissions Per Student',
    topic: 'Window Functions',
    difficulty: 'Hard',
    prompt: 'Return student_id, problem_title, and submitted_at for the 2 most recent submissions per student using ROW_NUMBER(). Order by student_id ascending, submitted_at descending.',
    schemaSql: 'CREATE TABLE submissions (id INT PRIMARY KEY, student_id INT, problem_title TEXT, submitted_at TEXT);',
    seedSql:
      "INSERT INTO submissions VALUES (1,101,'Two Sum','2026-12-01'),(2,101,'Valid Parentheses','2026-12-03'),(3,101,'Coin Change','2026-12-05'),(4,102,'Merge Intervals','2026-12-02'),(5,102,'LIS','2026-12-04');",
    sampleSchemaText: 'submissions(id INT, student_id INT, problem_title TEXT, submitted_at TEXT)',
    starterQuery: 'SELECT * FROM submissions;',
    hint: 'Assign ROW_NUMBER() OVER (PARTITION BY student_id ORDER BY submitted_at DESC) AS rn in a CTE and filter WHERE rn <= 2.',
    referenceQuery:
      'WITH ranked AS (SELECT student_id, problem_title, submitted_at, ROW_NUMBER() OVER (PARTITION BY student_id ORDER BY submitted_at DESC) AS rn FROM submissions) SELECT student_id, problem_title, submitted_at FROM ranked WHERE rn <= 2 ORDER BY student_id ASC, submitted_at DESC;',
  },
];

let previewCache: Map<string, SqlSampleTable[]> | null = null;

export async function getSqlProblemSampleTables(problem: SqlProblem): Promise<SqlSampleTable[]> {
  if (!previewCache) {
    previewCache = new Map();
  }
  const hit = previewCache.get(problem.id);
  if (hit) return hit;

  const SQL = await getSqlEngine();
  const db = new SQL.Database();
  try {
    db.run(problem.schemaSql);
    db.run(problem.seedSql);
    const tblRes = db.exec(
      "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY rowid ASC;"
    );
    const tableNames = (tblRes[0]?.values || []).map((r) => String(r[0]));
    const previews: SqlSampleTable[] = [];
    for (const name of tableNames) {
      if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name)) continue;
      const rowsRes = db.exec(`SELECT * FROM "${name}" LIMIT 10;`);
      if (rowsRes[0]) {
        previews.push({
          name,
          columns: rowsRes[0].columns,
          rows: rowsRes[0].values as Array<Array<string | number | null>>,
        });
      }
    }
    previewCache.set(problem.id, previews);
    return previews;
  } finally {
    db.close();
  }
}

const FORBIDDEN_SQL = /\b(ATTACH|DETACH|PRAGMA|VACUUM|LOAD_EXTENSION|CREATE|DROP|ALTER|INSERT|UPDATE|DELETE|REPLACE|TRUNCATE|REINDEX|ANALYZE)\b/i;
const MAX_OUTPUT_ROWS = 100;
const MAX_OUTPUT_BYTES = 64 * 1024;
const MAX_QUERY_LEN = 4000;

function stripSqlCommentsAndStrings(sql: string): string {
  // Remove /* ... */ block comments, -- line comments, and single-quoted string literals for safe statement/keyword inspection
  return sql
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/--[^\n]*/g, ' ')
    .replace(/'(?:''|[^'])*'/g, "''")
    .trim();
}

export function validateReadOnlySql(query: string): { ok: true; cleaned: string } | { ok: false; error: string } {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length > MAX_QUERY_LEN) {
    return { ok: false, error: `Query must be between 1 and ${MAX_QUERY_LEN} characters.` };
  }

  const withoutTrailingSemi = trimmed.replace(/;\s*$/, '');
  const stripped = stripSqlCommentsAndStrings(withoutTrailingSemi);
  if (!stripped) {
    return { ok: false, error: 'Query cannot be empty.' };
  }

  // Enforce strictly single statement (no internal semicolons outside string literals/comments)
  if (stripped.includes(';')) {
    return { ok: false, error: 'Multiple SQL statements are not permitted in the sandbox.' };
  }

  // Explicit read-only allowlist: must begin with SELECT or WITH
  if (!/^(SELECT|WITH)\b/i.test(stripped)) {
    return { ok: false, error: 'Only read-only SELECT or WITH queries are permitted in the SQL sandbox.' };
  }

  // Defense-in-depth directive check
  if (FORBIDDEN_SQL.test(stripped)) {
    return { ok: false, error: 'Forbidden SQL directive detected in sandbox.' };
  }

  return { ok: true, cleaned: withoutTrailingSemi };
}

export interface SqlExecutionOutput {
  ok: boolean;
  columns: string[];
  rows: Array<Array<string | number | null>>;
  error?: string;
  truncated?: boolean;
}

export async function runInEphemeralSqlSandbox(
  problem: SqlProblem,
  query: string
): Promise<SqlExecutionOutput> {
  const validation = validateReadOnlySql(query);
  if (!validation.ok) {
    return { ok: false, columns: [], rows: [], error: validation.error };
  }

  const SQL = await getSqlEngine();
  // Completely isolated in-memory WASM database — zero connection to production Supabase!
  const db = new SQL.Database();
  try {
    db.run(problem.schemaSql);
    db.run(problem.seedSql);
    const resultSets = db.exec(validation.cleaned);
    if (resultSets.length === 0) {
      return { ok: true, columns: [], rows: [] };
    }
    const last = resultSets[resultSets.length - 1];
    let rows = last.values.slice(0, MAX_OUTPUT_ROWS) as Array<Array<string | number | null>>;
    let truncated = last.values.length > MAX_OUTPUT_ROWS;

    // Enforce serialized output byte cap
    while (rows.length > 0 && Buffer.byteLength(JSON.stringify(rows), 'utf8') > MAX_OUTPUT_BYTES) {
      rows = rows.slice(0, Math.max(1, Math.floor(rows.length / 2)));
      truncated = true;
    }

    return {
      ok: true,
      columns: last.columns,
      rows,
      truncated,
    };
  } catch (err) {
    return {
      ok: false,
      columns: [],
      rows: [],
      error: err instanceof Error ? err.message : 'SQL syntax/execution error.',
    };
  } finally {
    db.close();
  }
}

export async function gradeSqlSubmission(problem: SqlProblem, query: string) {
  const [actual, expected] = await Promise.all([
    runInEphemeralSqlSandbox(problem, query),
    runInEphemeralSqlSandbox(problem, problem.referenceQuery),
  ]);
  if (!actual.ok) {
    return { verdict: 'RUNTIME_ERROR' as const, actual, passed: false };
  }
  const sameCols = actual.columns.length === expected.columns.length;
  const sameRows = sameCols && JSON.stringify(actual.rows) === JSON.stringify(expected.rows);
  return {
    verdict: sameRows ? ('ACCEPTED' as const) : ('WRONG_ANSWER' as const),
    actual,
    passed: sameRows,
  };
}
