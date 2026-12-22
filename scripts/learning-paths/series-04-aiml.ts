import type { LearningPathSeed } from './types';

export const SERIES_04_AIML: LearningPathSeed = {
  id: 'path-aiml-90',
  slug: 'ai-ml-foundations-to-projects',
  seriesNumber: 4,
  title: 'AI & Machine Learning Foundations to Projects',
  shortTitle: 'AI & ML (90 Days)',
  category: 'AI & ML',
  badge: '90-Day Track',
  description:
    'A disciplined 90-day journey from AI/ML/DL fundamentals, NumPy, Pandas, EDA, and core math/statistics through classical machine learning, leak-free evaluation, neural-network foundations, and an end-to-end applied ML project.',
  overview:
    'Machine learning feels overwhelming when learners jump straight into deep-learning frameworks without mastering data hygiene, linear algebra, probability, and evaluation discipline. This 90-day curriculum sequences every prerequisite honestly: you first build numerical and tabular fluency in NumPy and Pandas, develop visual EDA and statistical intuition, derive and implement classical models (linear and logistic regression, trees, ensembles, KNN, SVM, Naive Bayes, clustering, PCA), lock down cross-validation and leakage-free pipelines, and only then step into neural networks, backpropagation, and intro deep learning (Days 78–84). The final six days walk you through a reproducible end-to-end mini-project complete with error analysis, documentation, and a model card.',
  durationDays: 90,
  estimatedHours: 95,
  level: 'Beginner to Intermediate',
  language: 'Python',
  isDayByDay: true,
  prerequisites: [
    'Comfort with basic Python syntax, functions, lists, dictionaries, and loops (Series 03 recommended)',
    'High-school algebra, basic functions/graphs, and familiarity with mean/median/percentages',
    'Local Python 3.10+ environment with numpy, pandas, matplotlib, and scikit-learn (plus PyTorch optional for Week 12)',
  ],
  learningObjectives: [
    'Differentiate AI, ML, and deep learning paradigms and frame messy business goals as concrete supervised or unsupervised tasks',
    'Manipulate, clean, and visualize tabular datasets confidently using vectorized NumPy, Pandas, and Matplotlib',
    'Apply core math for ML—vectors, dot products, matrix shapes, gradients, Bayes’ theorem, distributions, and bias–variance tradeoff',
    'Train, regularize, tune, and compare linear/logistic regression, decision trees, random forests, boosting, KNN, SVM, Naive Bayes, K-Means, DBSCAN, and PCA',
    'Build strictly leak-free scikit-learn pipelines using stratified/time-aware CV, proper metrics (precision/recall, F1, ROC-AUC, PR-AUC), and honest train/validation/test splits',
    'Explain forward propagation, activations, chain-rule backpropagation, SGD/Adam, dropout, and early stopping in neural networks',
  ],
  expectedOutcomes: [
    'Working Python implementations from scratch for core concepts (distance matrices, gradient descent, Gini/entropy, sigmoid loss, single neuron forward/backward pass)',
    'A clean, reproducible end-to-end tabular ML project with EDA, baseline comparison, CV tuning, error analysis, and a written model card',
    'Solid interview readiness across classical ML theory, probability, evaluation traps, and practical debugging of underfitting/overfitting',
  ],
  completionCriteria: [
    'Complete all 90 daily lessons and run every local Python lab or checkpoint script',
    'Complete Launchpad’s `AI/ML Foundations (91–100)` and `Probability` aptitude drills during revision checkpoints',
    'Deliver a documented Day 85–88 mini-project featuring a leak-free pipeline, baseline vs tuned metrics, error analysis, and model card',
  ],
  targetRoles: [
    'Machine Learning Engineer (Entry / Intern)',
    'Data Scientist (Junior / Associate)',
    'Data Analyst Transitioning to Applied ML',
    'Software Engineer Building ML-Powered Features',
  ],
  targetGoals: [
    'Build rock-solid classical ML & math foundations before advanced deep learning or LLMs',
    'Develop interview-ready intuition for metrics, data leakage, and algorithm tradeoffs',
    'Ship one disciplined, reproducible end-to-end ML portfolio project',
  ],
  recommendedOrder: 4,
  featured: true,
  modules: [
    {
      id: 'mod-s04-01',
      orderIndex: 1,
      title: 'AI/ML/DL Overview & Python Foundations',
      dayRange: 'Days 1–7',
      summary:
        'Map the AI/ML/DL landscape, frame problems with the right paradigm and metric, configure reproducible Python environments, and write modular data helpers.',
      estimatedMinutes: 420,
      assessmentNote:
        'Complete the Day 7 problem-framing memo separating data source, target, split strategy, and evaluation metric.',
      lessons: [
        {
          id: 'lp-s04-d01',
          orderIndex: 1,
          dayNumber: 1,
          title: 'AI vs Machine Learning vs Deep Learning Map',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Clearly distinguish rule-based AI, classical machine learning, and deep learning, and know when simpler rules beat learned models.',
          explanation:
            'Artificial Intelligence (AI) is the broad goal of building systems that perform tasks requiring human-like reasoning, ranging from hand-written chess rules to search algorithms. Machine Learning (ML) is the subset of AI that discovers patterns directly from labeled or unlabeled data instead of hard-coding every `if` rule. Deep Learning (DL) is a specialized subset of ML that stacks multi-layer neural networks to learn hierarchical representations automatically—excelling on images, audio, and raw text when large datasets and GPU compute exist. On clean tabular business tables with a few thousand rows, classical ML models such as regularized regression or tree ensembles often outperform deep networks while training faster and remaining easier to audit.',
          keyConcepts: [
            'Nested hierarchy: AI ⊃ Machine Learning ⊃ Deep Learning',
            'Rule-based expert systems vs data-driven parameter learning',
            'Feature engineering (classical ML) vs automatic representation learning (DL)',
            'Decision rule: use deterministic code first when exact logic already exists',
          ],
          examples: [
            {
              title: 'Contrasting deterministic rules with a learned linear threshold',
              body: 'A tiny Python comparison showing explicit tax rules vs fitting a boundary from examples.',
              code: `def rule_based_flag(amount: float, country: str) -> bool:
    return amount > 10000 and country != "IN"


def learned_threshold_score(amount: float, prior_flags: int, w1: float = 0.0001, w2: float = 0.8, bias: float = -1.2) -> float:
    return w1 * amount + w2 * prior_flags + bias


print("Rule flag:", rule_based_flag(12000, "US"))
print("Learned risk score:", round(learned_threshold_score(12000, 1), 3))`,
              language: 'python',
              explanation:
                'Rules encode exact known policies cleanly; ML estimates weights `(w1, w2, bias)` from historical labeled outcomes when interactions are noisy or too subtle for manual `if` ladders.',
            },
          ],
          practiceTask:
            'Classify six real scenarios (regex email validation, spam filtering, invoice tax calculation, customer churn prediction, tumor MRI segmentation, shortest-path routing) as Rules, Classical ML, or Deep Learning, with a 1-sentence justification each.',
          commonMistakes: [
            'Using deep learning on small clean tables where logistic regression or random forests are faster and more reliable.',
            'Treating "AI" as synonymous with neural networks while overlooking search, heuristics, and optimization.',
            'Deploying ML when a deterministic policy formula already guarantees 100% accuracy.',
          ],
          quickRevision: [
            'How do rules-based systems, classical ML, and deep learning differ in how features and logic are created?',
            'Why are tree ensembles frequently preferred over neural networks on small tabular datasets?',
            'When should you deliberately *not* use machine learning?',
          ],
          completionTask:
            'Write and review your 6-scenario classification table, then answer 5 warm-up MCQs from Launchpad’s `AI/ML Foundations (91–100)` topic.',
          resources: [
            {
              type: 'aptitude',
              label: 'AI/ML Foundations (91–100)',
              refId: 'AI/ML Foundations (91–100)',
              note: 'Complete 5 foundational overview questions.',
            },
          ],
        },
        {
          id: 'lp-s04-d02',
          orderIndex: 2,
          dayNumber: 2,
          title: 'Supervised, Unsupervised & Reinforcement Learning Paradigms',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Identify whether a task belongs to supervised regression/classification, unsupervised clustering/dimensionality reduction, or reinforcement learning.',
          explanation:
            'Every ML algorithm falls primarily into one of three feedback styles. **Supervised learning** trains on `(input x, target y)` pairs—predicting a continuous number is *regression* (house price), while predicting a discrete label is *classification* (spam vs ham). **Unsupervised learning** receives only inputs `x` with no labels, uncovering structure via clustering (grouping similar users), density/anomaly detection, or dimensionality reduction (PCA). **Reinforcement learning (RL)** places an agent in an environment where actions earn delayed scalar rewards, optimizing a long-term policy via trial and error.',
          keyConcepts: [
            'Supervised regression (continuous `y`) vs classification (categorical `y`)',
            'Unsupervised learning discovers clusters, anomalies, or compact embeddings without labels',
            'Reinforcement learning optimizes cumulative reward from delayed feedback',
            'Semi-supervised and self-supervised learning bridge scarce labels with large raw corpora',
          ],
          examples: [
            {
              title: 'Inspecting target types in Python to confirm task paradigm',
              body: 'A quick programmatic check separating regression, binary/multiclass classification, and unlabeled data.',
              code: `def detect_paradigm(y: list[object] | None) -> str:
    if y is None:
        return "Unsupervised (no target labels)"
    unique = set(y)
    if all(isinstance(v, str) for v in unique) or len(unique) <= 2:
        return f"Supervised Classification ({len(unique)} classes)"
    if all(isinstance(v, (int, float)) for v in unique):
        return "Supervised Regression (continuous target)"
    return "Inspect target schema manually"


print(detect_paradigm([250000.0, 310500.0, 199000.0, 420000.0]))
print(detect_paradigm(["spam", "ham", "spam"]))
print(detect_paradigm(None))`,
              language: 'python',
              explanation:
                'Always inspect the target dtype and cardinality before picking a loss function; numeric ZIP codes (`560001`) are *categories*, never continuous regression targets!',
            },
          ],
          practiceTask:
            'List two real-world problem statements for each paradigm (regression, binary classification, multiclass classification, clustering, anomaly detection, reinforcement learning) and identify the exact unit of observation ("one row = ?").',
          commonMistakes: [
            'Treating numeric IDs or postal codes as continuous regression outputs or numeric features.',
            'Calling a labeled anomaly detection dataset "unsupervised" when ground-truth fraud labels actually exist.',
            'Ignoring delayed rewards and forcing sequential control problems into static supervised regression.',
          ],
          quickRevision: [
            'What separates regression from classification in supervised learning?',
            'What single input element is absent in unsupervised learning?',
            'Why is predicting customer ZIP code *not* a regression problem?',
          ],
          completionTask:
            'Document the 12 problem-statement examples along with target type and exact row granularity.',
        },
        {
          id: 'lp-s04-d03',
          orderIndex: 3,
          dayNumber: 3,
          title: 'The End-to-End ML Lifecycle & Problem Framing',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Trace the iterative ML lifecycle from objective definition and baseline modeling to offline evaluation, deployment, and monitoring.',
          explanation:
            'Model fitting is rarely more than 10–15% of real ML engineering. A reliable lifecycle flows iteratively: (1) define the concrete decision and measurable success metric; (2) collect and audit raw data for bias, missingness, and leakage; (3) split cleanly into train, validation, and untouched test sets; (4) build the simplest end-to-end **baseline** immediately (mean predictor, majority class, or linear model); (5) iterate on features and model families using validation scores and error analysis; (6) verify once on the holdout test set; and (7) deploy with logging, drift monitoring, and rollback paths.',
          keyConcepts: [
            'Always ship a trivial baseline first to anchor what "good" actually means',
            'Business metric (cost of false negatives) vs offline proxy metric (F1, RMSE)',
            'Iterative loop: error analysis drives data/feature fixes faster than random model swapping',
            'Silent failures after launch require monitoring data drift and prediction distributions',
          ],
          examples: [
            {
              title: 'Computing a trivial baseline before training any ML model',
              body: 'A majority-class / mean-value benchmark establishes the minimum bar every real model must beat.',
              code: `def mean_baseline_mae(y_train: list[float], y_val: list[float]) -> float:
    train_mean = sum(y_train) / len(y_train)
    errors = [abs(actual - train_mean) for actual in y_val]
    return sum(errors) / len(errors)


def majority_baseline_acc(y_train: list[int], y_val: list[int]) -> float:
    maj = 1 if sum(y_train) >= len(y_train) / 2 else 0
    return sum(pred == maj for pred in y_val) / len(y_val)


print("Mean MAE:", round(mean_baseline_mae([100, 120, 140], [110, 150]), 2))
print("Majority Acc:", round(majority_baseline_acc([0, 0, 0, 1], [0, 0, 1]), 3))`,
              language: 'python',
              explanation:
                'Notice the baseline statistic (`train_mean` or majority class) is computed strictly from `y_train`, never `y_val`, honoring the zero-leakage habit from Day 3 onward.',
            },
          ],
          practiceTask:
            'Write a 1-page lifecycle blueprint for predicting student assignment-submission delays, specifying: data snapshot cutoff time, exact target definition, dummy baseline, offline metric, and one potential post-launch drift signal.',
          commonMistakes: [
            'Spending weeks tuning complex models before verifying a simple end-to-end pipeline beats a dummy baseline.',
            'Using future information unavailable at prediction time (e.g., refund status when predicting checkout fraud).',
            'Treating ML as a one-shot training run instead of monitoring changing real-world distributions.',
          ],
          quickRevision: [
            'Why must a baseline model be computed using *only* training labels?',
            'What is the difference between a business KPI and an offline ML metric?',
            'What happens to a model if user behavior shifts after deployment?',
          ],
          completionTask:
            'Finish your lifecycle blueprint with an explicit prediction-timestamp diagram showing which features exist *before* prediction.',
        },
        {
          id: 'lp-s04-d04',
          orderIndex: 4,
          dayNumber: 4,
          title: 'Python Environments, Reproducibility & Random Seeds',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Set up an isolated ML virtual environment with pinned packages and seed random number generators cleanly for reproducible experiments.',
          explanation:
            'ML experiments become untrustworthy when running the same script twice yields mysteriously different numbers or crashes on a teammate’s machine. Start every project inside a fresh virtual environment (`python3 -m venv .venv`), pin exact dependency versions in `requirements.txt`, and organize raw data, notebooks, and reusable `src/` scripts cleanly. Whenever shuffling rows, splitting datasets, or initializing model weights, pass an explicit seed via modern local generators (`random.Random(42)` or `np.random.default_rng(42)`) rather than mutating global random state haphazardly.',
          keyConcepts: [
            'Isolated `.venv` + pinned `requirements.txt` prevents silent library drift',
            'Local seeded generators (`random.Random(42)`) keep runs repeatable and isolated',
            'Separate raw immutable data (`data/raw/`) from generated artifacts (`outputs/`)',
            'Log experiment config (seed, split version, metrics) alongside every saved run',
          ],
          examples: [
            {
              title: 'Reproducible shuffling and lightweight experiment logging',
              body: 'Using an isolated `random.Random` instance and saving run metadata as deterministic JSON.',
              code: `import json
import random
from pathlib import Path


def make_reproducible_split(items: list[str], seed: int = 42, val_ratio: float = 0.2) -> tuple[list[str], list[str]]:
    rng = random.Random(seed)
    shuffled = items.copy()
    rng.shuffle(shuffled)
    cut = int(len(shuffled) * (1 - val_ratio))
    return shuffled[:cut], shuffled[cut:]


records = [f"row_{i}" for i in range(10)]
tr1, va1 = make_reproducible_split(records, seed=42)
tr2, va2 = make_reproducible_split(records, seed=42)
assert tr1 == tr2 and va1 == va2

config_log = json.dumps({"seed": 42, "n_train": len(tr1), "n_val": len(va1)}, sort_keys=True)
print("Logged config:", config_log)`,
              language: 'python',
              explanation:
                'Copying `items` avoids mutating caller input in place, and using a local `random.Random(seed)` guarantees repeatability without interfering with other modules.',
            },
          ],
          practiceTask:
            'Create an `ml-lab` folder with `.venv`, install `numpy`, `pandas`, `matplotlib`, and `scikit-learn`, capture `pip freeze > requirements.txt`, and write a smoke-test script printing all four library versions and testing repeatable splits.',
          commonMistakes: [
            'Overwriting raw CSV files during cleaning instead of keeping `data/raw/` read-only.',
            'Comparing two models trained on different unseeded random splits and crediting the wrong hyperparameter.',
            'Running notebooks out of cell order, producing hidden state that breaks on "Restart & Run All".',
          ],
          quickRevision: [
            'Why should `data/raw/` never be overwritten by cleaning scripts?',
            'Why is `random.Random(42)` cleaner than calling `random.seed(42)` globally inside libraries?',
            'What must always succeed before trusting a notebook’s final metrics?',
          ],
          completionTask:
            'Run your version smoke-test script inside `.venv` and verify `make_reproducible_split` yields identical outputs across two separate terminal runs.',
        },
        {
          id: 'lp-s04-d05',
          orderIndex: 5,
          dayNumber: 5,
          title: 'Data Structures & Functional Helpers for ML Scripts',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Apply Python comprehensions, `dict`/`Counter`, `zip`, `enumerate`, and dataclasses to build clean, readable ML preprocessing utilities.',
          explanation:
            'Before reaching for heavy frameworks, clean Python scripts glue together configs, feature lists, label encodings, and metric summaries. `dict` mappings encode categorical labels deterministically; `Counter` checks class imbalance instantly; `zip(y_true, y_pred, strict=True)` catches length mismatches during scoring; and `@dataclass` bundles hyperparameters cleanly instead of passing 12 positional arguments. Practicing these idioms on raw Python data structures makes transitioning to NumPy and Pandas intuitive because you already understand the underlying operations.',
          keyConcepts: [
            'Class-balance checks using `collections.Counter` before choosing accuracy',
            'Deterministic vocabulary/label mapping via sorted unique keys',
            'Safe metric comparison using `zip(y_true, y_pred, strict=True)`',
            'Grouping hyperparameters cleanly inside a `@dataclass` config',
          ],
          examples: [
            {
              title: 'Label encoder and class-distribution summary in pure Python',
              body: 'Fitting a vocabulary mapping strictly on training labels and handling unknown values safely.',
              code: `from collections import Counter
from dataclasses import dataclass


@dataclass(frozen=True)
class TrainConfig:
    seed: int = 42
    learning_rate: float = 0.01
    epochs: int = 100


def fit_label_map(train_labels: list[str]) -> dict[str, int]:
    return {label: idx for idx, label in enumerate(sorted(set(train_labels)))}


def class_percentages(labels: list[str]) -> dict[str, float]:
    counts = Counter(labels)
    total = len(labels)
    return {k: round(100.0 * v / total, 1) for k, v in counts.items()}


y_train = ["low", "high", "low", "med", "low"]
print("Config:", TrainConfig())
print("Label map:", fit_label_map(y_train))
print("Distribution %:", class_percentages(y_train))`,
              language: 'python',
              explanation:
                'Sorting `set(train_labels)` guarantees `"high" -> 0, "low" -> 1, "med" -> 2` consistently across runs, whereas iterating an unsorted set changes order across Python processes due to hash randomization.',
            },
          ],
          practiceTask:
            'Write pure-Python helpers to compute (1) confusion counts `(TP, FP, TN, FN)` with `zip(..., strict=True)`, (2) min-max scaling storing `min`/`max` from train only, and (3) transforming a validation list with unseen labels mapped to `-1`.',
          commonMistakes: [
            'Assigning integer IDs by iterating an unsorted `set`, yielding different label encodings on every run.',
            'Using `zip(y_true, y_pred)` without `strict=True`, silently dropping trailing predictions if arrays differ in length.',
            'Fitting label encoders or min/max bounds on the combined train+test list.',
          ],
          quickRevision: [
            'Why must `sorted(set(labels))` be used when building deterministic label maps?',
            'What bug does `strict=True` catch when evaluating predictions?',
            'Why should `fit_min_max` store train bounds separately from `transform`?',
          ],
          completionTask:
            'Verify your `fit_transform` / `transform` helpers raise no errors when validation contains an unseen category or value outside the training range.',
          resources: [
            {
              type: 'lesson',
              label: 'Python Problem-Solving Idioms',
              refId: 'les-lang-python',
              note: 'Refresh `Counter`, comprehensions, and sorting idioms used in ML glue code.',
            },
          ],
          refLessonId: 'les-lang-python',
        },
        {
          id: 'lp-s04-d06',
          orderIndex: 6,
          dayNumber: 6,
          title: 'Writing Clean Data Loaders, CSV/JSON Handling & Modular Functions',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Structure reusable Python data-loading functions that validate schema, parse types safely, and isolate I/O from modeling math.',
          explanation:
            'Messy single-file scripts mix file reading, missing-value hacks, training loops, and plotting inside 400 lines—making bugs almost impossible to isolate. Good ML code separates concerns: a loader reads CSV/JSON with `encoding="utf-8"` and validates required columns immediately; a transformer turns validated records into typed numeric arrays; and an evaluator scores predictions independently. Raising descriptive `ValueError` exceptions when expected columns are missing or numeric cells contain `"N/A"` saves hours of silent `NaN` chasing downstream.',
          keyConcepts: [
            'Separation of concerns: I/O loading → validation → transformation → modeling → evaluation',
            'Fail-fast schema checks for required columns and non-empty inputs',
            'Explicit handling of missing tokens (`""`, `"NA"`, `"null"`) during parsing',
            'Pure math functions are easy to unit test with tiny synthetic arrays',
          ],
          examples: [
            {
              title: 'Schema-validated CSV loader returning clean numeric rows',
              body: 'Handling missing numeric strings cleanly without silently crashing or coercing corrupt rows to zero.',
              code: `import csv
import io

MISSING_TOKENS = {"", "na", "n/a", "null", "none"}


def parse_optional_float(raw: str) -> float | None:
    cleaned = raw.strip()
    if cleaned.lower() in MISSING_TOKENS:
        return None
    return float(cleaned)


def load_tabular_rows(stream: io.StringIO, required_cols: set[str]) -> list[dict[str, float | None]]:
    reader = csv.DictReader(stream)
    if reader.fieldnames is None or not required_cols.issubset(reader.fieldnames):
        raise ValueError(f"Missing required columns: {required_cols - set(reader.fieldnames or [])}")
    rows: list[dict[str, float | None]] = []
    for row in reader:
        rows.append({col: parse_optional_float(row[col]) for col in sorted(required_cols)})
    return rows


csv_text = "area,rooms,price\\n1200,3,65\\n,2,42\\n1800,NA,98\\n"
print(load_tabular_rows(io.StringIO(csv_text), {"area", "rooms", "price"}))`,
              language: 'python',
              explanation:
                'Missing cells return `None` rather than `0.0`—crucial because replacing a missing house area with zero drastically corrupts means, medians, and regression slopes!',
            },
          ],
          practiceTask:
            'Extend `load_tabular_rows` to log the exact missing percentage per column, accept a `target_col`, and drop or quarantine rows where the target itself is missing.',
          commonMistakes: [
            'Coercing missing numeric strings (`""` or `"N/A"`) directly to `0.0`, injecting fake extreme values.',
            'Using `assert` for production data checks instead of raising `ValueError` (assertions vanish under `python -O`).',
            'Hardcoding absolute laptop paths like `/Users/alice/Downloads/data.csv` inside scripts.',
          ],
          quickRevision: [
            'Why is turning missing `"N/A"` values into `0` usually harmful?',
            'What should happen to rows where the *target* label `y` is missing during supervised training?',
            'Why separate data loading from model evaluation logic?',
          ],
          completionTask:
            'Test your loader against a CSV missing one required column (confirming `ValueError`) and a CSV with blank target rows.',
        },
        {
          id: 'lp-s04-d07',
          orderIndex: 7,
          dayNumber: 7,
          title: 'Week 1 Checkpoint: Framing a Tabular Prediction Problem',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 70,
          objective:
            'Verify mastery of ML paradigms, lifecycle discipline, reproducibility, and pure-Python data loading before entering NumPy.',
          explanation:
            'Before accelerating with vectorized numerical arrays in Week 2, pause to confirm every foundational instinct is sharp. A strong ML practitioner can look at an unfamiliar business problem and instantly name: (a) whether it is supervised regression, classification, or unsupervised; (b) what one row represents; (c) what target `y` is predicted and when it becomes observable; (d) which naive baseline anchors performance; (e) why a raw feature might leak future information; and (f) how to split and seed reproducibly. Work through today’s synthesis exercise without notes.',
          keyConcepts: [
            'End-to-end framing checklist: unit of observation, target, cutoff time, baseline, metric',
            'Distinguishing data leakage from legitimate historical aggregations',
            'Reproducible environment check (`numpy`, `pandas`, `matplotlib`, `scikit-learn`)',
            'Self-quiz covering AI/ML/DL terminology and supervised vs unsupervised tasks',
          ],
          examples: [
            {
              title: 'Quick diagnostic check script for Week 1 readiness',
              body: 'Verifying installed core libraries and confirming a clean reproducible seed.',
              code: `import random

for pkg in ("numpy", "pandas", "matplotlib", "sklearn"):
    try:
        mod = __import__(pkg)
        print(f"{pkg:12}: {getattr(mod, '__version__', 'installed')}")
    except ImportError:
        print(f"{pkg:12}: NOT INSTALLED (pip install {pkg})")

rng = random.Random(2026)
print("Sample repeatable draw:", [rng.randint(1, 100) for _ in range(5)])`,
              language: 'python',
              explanation:
                'Running this diagnostic before Week 2 ensures zero environment surprises when NumPy and Pandas exercises begin.',
            },
          ],
          practiceTask:
            'Write a structured 1-page problem-framing memo for predicting monthly student course completion (target, cutoff date, 5 candidate features, 1 leakage feature to reject, baseline, split plan, and metric), plus complete 10 questions from Launchpad’s `AI/ML Foundations (91–100)`.',
          commonMistakes: [
            'Choosing "accuracy" automatically without asking whether classes are imbalanced (e.g., 95% complete vs 5% drop).',
            'Including a feature recorded *after* the outcome (like "certificate issued date").',
            'Skipping environment setup until mid-week when code labs stall.',
          ],
          quickRevision: [
            'Name one example of future-target leakage in student-dropout prediction.',
            'Why must every supervised project define a trivial baseline?',
            'Confirm the nesting: which is broadest—AI, ML, or DL?',
          ],
          completionTask:
            'Confirm all four ML libraries import cleanly and score at least 8/10 on the 10-question `AI/ML Foundations (91–100)` checkpoint.',
          resources: [
            {
              type: 'aptitude',
              label: 'AI/ML Foundations (91–100)',
              refId: 'AI/ML Foundations (91–100)',
              note: 'Score a 10-question Week 1 check.',
            },
          ],
        },
      ],
    },
    {
      id: 'mod-s04-02',
      orderIndex: 2,
      title: 'NumPy & Numerical Computing',
      dayRange: 'Days 8–14',
      summary:
        'Master contiguous `ndarray` memory, slicing views vs copies, vectorization, broadcasting, axis aggregations, linear algebra ops, and pairwise distance math.',
      estimatedMinutes: 440,
      assessmentNote:
        'Complete the Day 14 NumPy mini-lab with zero explicit Python `for` loops inside hot distance calculations.',
      lessons: [
        {
          id: 'lp-s04-d08',
          orderIndex: 1,
          dayNumber: 8,
          title: '`ndarray` Anatomy, Shapes, `dtype` & Contiguous Memory',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Create and inspect NumPy arrays accurately, understanding `shape`, `ndim`, `dtype`, `size`, and why homogeneous contiguous buffers beat Python lists.',
          explanation:
            'A Python `list` of 1,000,000 floats stores 1,000,000 separate heap pointers to boxed `PyFloatObject` structs, scattering data across RAM and paying dynamic type-check overhead per operation. A NumPy `ndarray` stores raw homogeneous C-typed values (`float64`, `float32`, `int64`) tightly packed in one contiguous memory buffer—dramatically improving CPU cache locality and memory footprint. Inspecting `a.shape` early catches 90% of ML shape mismatches, especially the classic difference between a 1D vector `(n,)` and a 2D column matrix `(n, 1)` or row matrix `(1, n)`.',
          keyConcepts: [
            'Homogeneous contiguous buffers (`dtype`, `itemsize`, `nbytes`) vs pointer lists',
            'Shape hygiene: 1D `(n,)` vs 2D column `(n, 1)` vs 2D row `(1, n)`',
            'Creation helpers: `np.zeros`, `np.ones`, `np.arange`, `np.linspace`, `np.eye`',
            'Reshaping with `reshape(-1, 1)` lets NumPy infer one dimension safely',
          ],
          examples: [
            {
              title: 'Inspecting array metadata and distinguishing 1D vs 2D shapes',
              body: 'Verifying memory size and converting a 1D feature vector into an `(n, 1)` column matrix.',
              code: `import numpy as np

v = np.linspace(0.0, 1.0, 5, dtype=np.float64)
col = v.reshape(-1, 1)
grid = np.zeros((3, 4), dtype=np.float32)

print("1D:", v.shape, v.ndim, v.dtype, v.nbytes, "bytes")
print("Column:", col.shape, col.ndim)
print("Grid:", grid.shape, grid.dtype, grid.nbytes, "bytes")
print("Memory float64 vs float32:", np.zeros(1000, dtype=np.float64).nbytes, "vs", np.zeros(1000, dtype=np.float32).nbytes)`,
              language: 'python',
              explanation:
                'Scikit-learn expects feature matrices `X` to be 2D `(n_samples, n_features)`, so converting a single-feature vector `(n,)` with `.reshape(-1, 1)` is a daily habit.',
            },
          ],
          practiceTask:
            'Create arrays using `arange`, `linspace`, `eye`, and `full`; compare RAM footprint of 100,000 numbers as a Python `list` vs `float64` ndarray vs `float32` ndarray.',
          commonMistakes: [
            'Mixing strings and numbers inside `np.array([1, 2, "3"])`, silently coercing the entire array to Unicode strings.',
            'Confusing `np.linspace(0, 1, 5)` (includes endpoint `1.0`, count=5) with `np.arange(0, 1, 0.2)` (excludes stop, floating step).',
            'Passing a 1D array `(n,)` where an estimator requires 2D `(n, 1)`.',
          ],
          quickRevision: [
            'What is the shape difference between `(5,)` and `(5, 1)`?',
            'Why does a `float32` array use half the memory of `float64`?',
            'When should you prefer `np.linspace` over `np.arange` for floats?',
          ],
          completionTask:
            'Run your memory comparison script and verify `col.shape == (5, 1)` and `v.shape == (5,)`.',
        },
        {
          id: 'lp-s04-d09',
          orderIndex: 2,
          dayNumber: 9,
          title: 'Indexing, Slicing, Views vs Copies & Boolean Masking',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Slice multi-dimensional arrays confidently, predict when NumPy returns a *view* vs a *copy*, and filter rows using boolean masks and fancy indexing.',
          explanation:
            'Unlike Python lists where `b = a[:]` always copies the outer list, basic NumPy slicing (`a[1:4]`, `matrix[:, 0]`) returns a **view** sharing the exact same underlying bytes—fast and zero-copy, yet mutating the slice silently mutates the original array! Conversely, boolean masking (`a[a > 0]`) and fancy integer indexing (`a[[0, 2, 4]]`) return independent **copies**. Use `.copy()` explicitly whenever you intend to edit a slice independently, and verify with `np.shares_memory(a, b)` when unsure.',
          keyConcepts: [
            'Basic slicing returns a zero-copy view (mutations propagate back to parent!)',
            'Boolean masking & fancy indexing always return independent copies',
            'Combining masks requires bitwise `&`, `|`, `~` with parentheses (never `and`/`or`!)',
            '`np.where(cond, x, y)` performs vectorized elementwise if-else selection',
          ],
          examples: [
            {
              title: 'View mutation vs copy safety and compound boolean filtering',
              body: 'Demonstrating `np.shares_memory` and safe vectorized clamping via `np.where`.',
              code: `import numpy as np

arr = np.array([10, 20, 30, 40, 50])
view = arr[1:4]
view[0] = 999
print("Original mutated via view:", arr, "| shares?", np.shares_memory(arr, view))

safe = arr[1:4].copy()
safe[0] = -5
print("Original untouched after copy:", arr, "| shares?", np.shares_memory(arr, safe))

mask = (arr >= 30) & (arr < 500)
print("Filtered copy:", arr[mask])
print("Clamped [0..40]:", np.where(arr > 40, 40, arr))`,
              language: 'python',
              explanation:
                'Parentheses around `(arr >= 30)` and `(arr < 500)` are mandatory because `&` binds tighter than `>=` and `<`.',
            },
          ],
          practiceTask:
            'Given a `(6, 4)` matrix of synthetic student scores, extract the middle 4×2 block as an independent copy, mask out scores `< 40` using `np.where`, and select rows whose first column exceeds 70.',
          commonMistakes: [
            'Mutating a sliced validation view without `.copy()`, corrupting the parent dataset silently.',
            'Writing `arr[arr > 10 and arr < 20]` instead of `arr[(arr > 10) & (arr < 20)]` (`ValueError: truth value is ambiguous`).',
            'Using `arr[mask] = arr[mask] * 2` mistakenly thinking `masked = arr[mask]; masked *= 2` updates `arr`.',
          ],
          quickRevision: [
            'Does basic slicing `a[:, 1:3]` return a view or a copy?',
            'Why do compound NumPy boolean masks require `&`/`|` and parentheses instead of `and`/`or`?',
            'How can you verify whether two ndarrays share underlying memory?',
          ],
          completionTask:
            'Check `np.shares_memory` on both your view and boolean-mask selections and confirm expected `True`/`False` values.',
        },
        {
          id: 'lp-s04-d10',
          orderIndex: 3,
          dayNumber: 10,
          title: 'Vectorization, Universal Functions & Avoiding Slow Python Loops',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Replace slow Python `for` loops over numerical data with vectorized NumPy universal functions (`ufuncs`) and benchmark the speedup.',
          explanation:
            'Vectorization pushes elementwise arithmetic out of Python’s interpreted bytecode loop directly into compiled C/SIMD instructions inside NumPy. Universal functions (`np.exp`, `np.log`, `np.sqrt`, `np.maximum`, `np.clip`, `np.abs`) operate over whole arrays at once, cutting both code verbosity and runtime by 10×–100×. Watch numerical safety when chaining ufuncs—for example, `np.log(0)` yields `-inf`, and `np.exp(1000)` overflows to `inf`—so ML code frequently pairs `np.clip(x, 1e-12, 1.0)` with logarithms or uses stable formulas.',
          keyConcepts: [
            'Elementwise `ufuncs` execute loops in compiled C rather than Python bytecode',
            '`np.clip(x, lo, hi)` prevents `log(0)` or exploding exponents in ML losses',
            '`np.isnan` / `np.isfinite` catch silent `nan`/`inf` propagation early',
            'Always benchmark realistic sizes (`n ≥ 100,000`) with `time.perf_counter()`',
          ],
          examples: [
            {
              title: 'Benchmarking Python loop vs vectorized sigmoid',
              body: 'Computing σ(z) = 1 / (1 + e⁻ᶻ) safely across 200,000 values.',
              code: `import math
import time
import numpy as np

rng = np.random.default_rng(42)
z = rng.normal(0, 3, size=200_000)

t0 = time.perf_counter()
py_out = [1.0 / (1.0 + math.exp(-val)) for val in z.tolist()]
t_py = (time.perf_counter() - t0) * 1000

t1 = time.perf_counter()
np_out = 1.0 / (1.0 + np.exp(-np.clip(z, -500.0, 500.0)))
t_np = (time.perf_counter() - t1) * 1000

print(f"Python loop: {t_py:.2f} ms | NumPy ufunc: {t_np:.2f} ms | Max diff: {np.max(np.abs(np.array(py_out) - np_out)):.2e}")`,
              language: 'python',
              explanation:
                'Clipping `z` to `[-500, 500]` prevents `OverflowError`/`inf` warning in `np.exp(-z)` while keeping outputs identical to float64 precision.',
            },
          ],
          practiceTask:
            'Vectorize (1) ReLU `max(0, x)`, (2) binary cross-entropy loss with `np.clip`, and (3) z-score normalization `(x - mean) / std`, verifying max absolute error `< 1e-12` against a reference loop.',
          commonMistakes: [
            'Calling `math.exp(arr)` on a NumPy array instead of `np.exp(arr)` (`TypeError`).',
            'Computing `np.log(p)` without clipping `p` away from `0`, spreading `NaN` across an entire loss computation.',
            'Comparing floating-point vectors with `np.array_equal` instead of `np.allclose`.',
          ],
          quickRevision: [
            'Why is vectorized `np.exp(z)` dramatically faster than `[math.exp(v) for v in z]`?',
            'Why does `np.clip(p, 1e-12, 1 - 1e-12)` matter before `np.log(p)`?',
            'Which NumPy helper checks approximate floating-point array equality?',
          ],
          completionTask:
            'Log your measured speedup factor for sigmoid and confirm `np.allclose` passes on all three vectorized formulas.',
        },
        {
          id: 'lp-s04-d11',
          orderIndex: 4,
          dayNumber: 11,
          title: 'Broadcasting Rules & Multi-Dimensional Alignment',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Predict broadcast output shapes using NumPy’s right-to-left dimension alignment rule and catch accidental `(n, n)` outer-broadcast memory blowups.',
          explanation:
            'Broadcasting lets NumPy combine arrays of different shapes without copying data. Align both shapes from the **rightmost** dimension leftward; two dimensions are compatible if they are equal or if one of them is `1` (missing leading dimensions are treated as `1`). Thus `(100, 5) - (5,)` subtracts feature means from every row cleanly, while `(100, 1) + (1, 100)` expands into a `(100, 100)` matrix. That power cuts both ways: accidentally subtracting a 1D label array `(1000,)` from a `(1000, 1)` prediction silently creates a `(1000, 1000)` matrix of 1,000,000 residuals—destroying both correctness and RAM!',
          keyConcepts: [
            'Right-to-left rule: dimensions match if equal or either equals `1`',
            'Centering columns: `(n, d) - (d,)` works; centering rows requires `keepdims=True` (`(n, 1)`)',
            'Accidental outer-broadcast trap: `(n, 1) - (n,)` yields `(n, n)` silently!',
            'Explicit `np.newaxis` / `None` makes intentional expansion crystal clear',
          ],
          examples: [
            {
              title: 'Safe column/row centering vs the `(n, 1) - (n,)` outer-broadcast bug',
              body: 'Inspecting output shapes immediately catches unintended expansions.',
              code: `import numpy as np

X = np.array([[1.0, 10.0], [2.0, 20.0], [3.0, 30.0]])
col_centered = X - X.mean(axis=0)                     # (3, 2) - (2,) -> (3, 2)
row_centered = X - X.mean(axis=1, keepdims=True)      # (3, 2) - (3, 1) -> (3, 2)

y_true = np.array([1.0, 2.0, 3.0])                    # (3,)
y_pred_col = np.array([[1.1], [1.9], [3.2]])          # (3, 1)
print("Bad outer diff shape:", (y_pred_col - y_true).shape)         # (3, 3) BUG!
print("Good aligned diff shape:", (y_pred_col.ravel() - y_true).shape)  # (3,)
print("Col centered:\\n", col_centered)
print("Row centered:\\n", row_centered)`,
              language: 'python',
              explanation:
                'Always check `.shape` after subtracting predictions from targets—flattening `(n, 1)` with `.ravel()` or reshaping both to `(n,)` prevents silent `(n, n)` broadcasting.',
            },
          ],
          practiceTask:
            'Predict by hand (then verify in Python) the resulting shapes of 6 pairs: `(4, 3) + (3,)`, `(4, 3) + (4,)`, `(4, 3) + (4, 1)`, `(2, 1, 5) + (3, 1)`, `(100, 1) - (100,)`, and `(5, 1) * (1, 4)`.',
          commonMistakes: [
            'Subtracting `X.mean(axis=1)` without `keepdims=True`, causing either a `ValueError` or silent column broadcasting on square matrices!',
            'Mixing `(n, 1)` model output with `(n,)` target vector when computing MSE.',
            'Expecting shapes `(4, 3)` and `(4,)` to align on the left instead of the right.',
          ],
          quickRevision: [
            'From which end (left or right) does NumPy align dimensions for broadcasting?',
            'What shape results from `(10, 1) - (10,)`?',
            'Why is `keepdims=True` essential when subtracting row means from a square `(n, n)` matrix?',
          ],
          completionTask:
            'Correctly predict all 6 shape pairs before running Python, and write one sentence explaining why `(3, 3) - (3,)` can hide a row-mean bug.',
        },
        {
          id: 'lp-s04-d12',
          orderIndex: 5,
          dayNumber: 12,
          title: 'Aggregations, Axes (`axis=0` vs `axis=1`) & Numerical Stability',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Aggregate matrices cleanly across the right axis, handle `NaN` values explicitly, and implement numerically stable `logsumexp` / `softmax`.',
          explanation:
            'Thinking of `axis=k` as "collapse dimension `k`" eliminates axis confusion forever. On a table shaped `(n_samples, n_features)`, `axis=0` collapses *rows* downward to produce one statistic per *feature* `(n_features,)`, whereas `axis=1` collapses *columns* rightward to produce one statistic per *sample* `(n_samples,)`. Note also that any `NaN` poisons `np.mean()` unless you intentionally use `np.nanmean()`. Finally, shifting logits by subtracting `np.max(z, axis=-1, keepdims=True)` before `np.exp()` keeps softmax exact mathematically (since e^(zᵢ−c) / Σe^(zⱼ−c) cancels e⁻ᶜ) while preventing float64 overflow!',
          keyConcepts: [
            'Rule: `axis=k` collapses axis `k` (so `shape[k]` disappears unless `keepdims=True`)',
            '`ddof=0` (population std, NumPy default) vs `ddof=1` (sample std, Pandas default)',
            '`np.nanmean` / `np.nansum` explicitly handle missing `NaN` entries',
            'Shift-invariant stable softmax subtracts `max(z)` before exponentiating',
          ],
          examples: [
            {
              title: 'Per-feature stats and numerically stable row-wise softmax',
              body: 'Preventing overflow on large logits `[1000, 1001, 999]` using max subtraction.',
              code: `import numpy as np


def stable_softmax(logits: np.ndarray) -> np.ndarray:
    shifted = logits - np.max(logits, axis=-1, keepdims=True)
    exps = np.exp(shifted)
    return exps / np.sum(exps, axis=-1, keepdims=True)


logits = np.array([[1000.0, 1001.0, 999.0], [0.0, 0.0, 0.0]])
probs = stable_softmax(logits)
print("Stable softmax:\\n", np.round(probs, 4))
print("Row sums:", probs.sum(axis=1))

data = np.array([[1.0, np.nan], [3.0, 5.0]])
print("mean vs nanmean:", np.mean(data, axis=0), "|", np.nanmean(data, axis=0))`,
              language: 'python',
              explanation:
                'Without subtracting `1001.0`, `np.exp(1000.0)` overflows to `inf` and `inf / inf` collapses into `NaN`. With the shift, the largest exponent is always `exp(0) = 1.0`.',
            },
          ],
          practiceTask:
            'Compute feature means, sample vs population std (`ddof=1` vs `ddof=0`), min/max, and `argmax` class predictions on a `(5, 4)` matrix containing two `np.nan` entries, verifying every output shape.',
          commonMistakes: [
            'Swapping `axis=0` and `axis=1`, standardizing each *row* instead of each *feature column*.',
            'Forgetting `ddof=1` when comparing NumPy `std` output against Pandas `Series.std()`.',
            'Writing naive `np.exp(logits) / np.exp(logits).sum()` without subtracting the row max first.',
          ],
          quickRevision: [
            'On a `(100, 5)` feature matrix, what shape does `X.mean(axis=0)` return?',
            'Why do NumPy and Pandas give slightly different default `.std()` values?',
            'Why does subtracting `max(z)` leave softmax probabilities mathematically unchanged?',
          ],
          completionTask:
            'Confirm `stable_softmax` returns valid probabilities summing to `1.0` even for logits `[5000, 5001, 4999]`.',
        },
        {
          id: 'lp-s04-d13',
          orderIndex: 6,
          dayNumber: 13,
          title: 'Matrix Multiplication, Linear Algebra Helpers & `np.random.default_rng`',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Use `@` for matrix multiplication (never confusing it with `*`), solve linear systems with `np.linalg.solve`, and sample reproducibly with `default_rng`.',
          explanation:
            'In NumPy, `*` performs *elementwise* Hadamard multiplication, whereas `@` (or `np.matmul`) performs true linear-algebraic matrix multiplication where `(m, k) @ (k, n) → (m, n)`. Linear regression predictions `X @ w + b` and neural layer transforms rely on `@` everywhere. When solving linear systems `A x = b`, always call `np.linalg.solve(A, b)` rather than inverting explicitly via `np.linalg.inv(A) @ b`—direct solving is both faster and significantly more numerically accurate. For all modern random sampling, prefer `rng = np.random.default_rng(seed)`.',
          keyConcepts: [
            'Elementwise `*` vs matrix multiplication `@` (`(m, k) @ (k, n) → (m, n)`)',
            'Transpose `.T` flips axes `(m, n) → (n, m)` cleanly (no-op on 1D `(n,)`!)',
            'Use `np.linalg.solve(A, b)` instead of explicit `inv(A) @ b`',
            '`rng = np.random.default_rng(42)` for reproducible modern sampling',
          ],
          examples: [
            {
              title: 'Linear prediction `X @ w + b`, norms, and `linalg.solve`',
              body: 'Solving a small linear system and checking residual accuracy.',
              code: `import numpy as np

rng = np.random.default_rng(42)
X = rng.normal(size=(4, 3))
w = np.array([2.0, -1.0, 0.5])
b = 3.0
preds = X @ w + b
print("Predictions shape:", preds.shape, "values:", np.round(preds, 3))

A = np.array([[3.0, 1.0], [1.0, 2.0]])
rhs = np.array([9.0, 8.0])
sol = np.linalg.solve(A, rhs)
print("Solution:", sol, "| Residual norm:", np.linalg.norm(A @ sol - rhs))`,
              language: 'python',
              explanation:
                '`X @ w` multiplies `(4, 3)` by `(3,)` producing `(4,)`, then broadcasts scalar bias `b` across all four samples cleanly.',
            },
          ],
          practiceTask:
            'Generate a random `(5, 3)` matrix `A`, verify `A.T @ A` is symmetric, compare `np.linalg.solve` vs `inv @ b` residual norm on a 10×10 random well-conditioned system, and test `v.T.shape` on a 1D vector.',
          commonMistakes: [
            'Using `X * w` instead of `X @ w`, which broadcasts elementwise instead of computing dot products.',
            'Writing `v.T` on a 1D array `(n,)` expecting a column matrix `(n, 1)`—1D transpose is a no-op!',
            'Computing `np.linalg.inv(A) @ b` on ill-conditioned matrices instead of `solve` or `lstsq`.',
          ],
          quickRevision: [
            'What shape does `(6, 4) @ (4, 2)` produce?',
            'Why does `np.array([1, 2, 3]).T` still have shape `(3,)`?',
            'Why is `np.linalg.solve(A, b)` preferred over `np.linalg.inv(A) @ b`?',
          ],
          completionTask:
            'Verify your `A.T @ A` symmetry check with `np.allclose(G, G.T)` and confirm residual norm `< 1e-12`.',
        },
        {
          id: 'lp-s04-d14',
          orderIndex: 7,
          dayNumber: 14,
          title: 'NumPy Mini-Lab: Vectorized Normalization & Distance Matrix',
          lessonType: 'PRACTICE',
          estimatedMinutes: 70,
          objective:
            'Combine broadcasting, norms, and matrix algebra to compute a pairwise Euclidean distance matrix and cosine similarity matrix with zero Python loops.',
          explanation:
            'Pairwise distances lie at the heart of KNN, K-Means, clustering, and vector search. Given matrices `A` `(m, d)` and `B` `(n, d)`, expanding `||a - b||² = ||a||² + ||b||² - 2 a·b` computes all `m × n` squared distances in one BLAS-accelerated matrix multiplication! Because floating-point rounding can turn `0.0` into `-1e-15`, always wrap the result with `np.maximum(sq_dist, 0.0)` before taking `np.sqrt()`. Watch out for large magnitudes where subtraction cancellation occurs—for small sets, checking against direct `(A[:, None, :] - B[None, :, :])` catches precision issues immediately.',
          keyConcepts: [
            'Squared distance identity: `||a - b||² = ||a||² + ||b||² - 2 a·b`',
            'Clamp tiny negative rounding artifacts with `np.maximum(..., 0.0)` before `sqrt`',
            'Cosine similarity: normalize rows by L2 norm (with `eps` guard against zero vectors)',
            'Cross-check fast vectorized math against a naive loop on small test inputs',
          ],
          examples: [
            {
              title: 'Loop-free pairwise Euclidean distance and cosine similarity',
              body: 'Computing exact distance and similarity matrices in five lines of NumPy.',
              code: `import numpy as np


def pairwise_euclidean(A: np.ndarray, B: np.ndarray) -> np.ndarray:
    a_sq = np.sum(A * A, axis=1, keepdims=True)   # (m, 1)
    b_sq = np.sum(B * B, axis=1, keepdims=True).T # (1, n)
    sq_dist = a_sq + b_sq - 2.0 * (A @ B.T)
    return np.sqrt(np.maximum(sq_dist, 0.0))


def pairwise_cosine(A: np.ndarray, B: np.ndarray, eps: float = 1e-12) -> np.ndarray:
    a_norm = np.maximum(np.linalg.norm(A, axis=1, keepdims=True), eps)
    b_norm = np.maximum(np.linalg.norm(B, axis=1, keepdims=True), eps)
    return (A / a_norm) @ (B / b_norm).T


pts = np.array([[0.0, 0.0], [3.0, 4.0], [1.0, 0.0]])
print("Distances:\\n", np.round(pairwise_euclidean(pts, pts), 3))
print("Cosine:\\n", np.round(pairwise_cosine(pts, pts), 3))`,
              language: 'python',
              explanation:
                'On a zero vector `[0, 0]`, `eps` prevents division by zero (`0 / 0 = NaN`). Notice the Euclidean distance from `(0, 0)` to `(3, 4)` matches `5.0` exactly.',
            },
          ],
          practiceTask:
            'Build a NumPy mini-lab that (1) standardizes features column-wise using train mean/std only, (2) computes pairwise Euclidean distances and returns each query’s 3 nearest neighbor indices via `np.argsort`, and (3) verifies accuracy against a naive double-loop reference.',
          commonMistakes: [
            'Calling `np.sqrt(sq_dist)` without clamping negative rounding noise like `-2.2e-16`, yielding `NaN` on identical points.',
            'Forgetting zero-vector protection in cosine similarity.',
            'Standardizing using `std == 0` on a constant feature column without guarding division by zero.',
          ],
          quickRevision: [
            'Why can `||a||² + ||a||² - 2 a·a` evaluate to `-1e-15` in IEEE-754 floating point?',
            'What shape does `pairwise_euclidean(A, B)` return for `A` `(50, 8)` and `B` `(12, 8)`?',
            'How do you protect z-score normalization if a feature column is constant?',
          ],
          completionTask:
            'Assert `np.allclose` between your vectorized distance matrix and the naive reference loop across 200 random points including duplicate and zero rows.',
        },
      ],
    },
    {
      id: 'mod-s04-03',
      orderIndex: 3,
      title: 'Pandas & Data Manipulation',
      dayRange: 'Days 15–21',
      summary:
        'Work fluidly with `Series` and `DataFrame` tables using `.loc`/`.iloc`, vectorized column ops, `groupby`, safe merges, pivoting, datetimes, and feature summaries.',
      estimatedMinutes: 435,
      assessmentNote:
        'Produce the Day 21 customer/order feature summary table while verifying row counts before and after every merge.',
      lessons: [
        {
          id: 'lp-s04-d15',
          orderIndex: 1,
          dayNumber: 15,
          title: '`Series` and `DataFrame` Essentials, Indexes & Inspection',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective:
            'Inspect an unfamiliar dataset systematically using `.shape`, `.info()`, `.describe()`, `.isna().sum()`, and understand Pandas index alignment.',
          explanation:
            'Pandas adds labeled row indices and named heterogeneous columns on top of NumPy arrays. A `Series` is a labeled 1D column; a `DataFrame` is a table of aligned `Series` sharing one row index. The first 60 seconds with any new CSV should always run the inspection ritual: `.shape`, `.head()`, `.dtypes` / `.info()`, `.isna().sum()`, and `.describe(include="all")`—spotting numeric columns secretly parsed as `object` strings or surprise missing values before writing modeling code.',
          keyConcepts: [
            '`Series` (1D labeled) vs `DataFrame` (2D heterogeneous table)',
            'Index-based arithmetic alignment (mismatched indices introduce `NaN`!)',
            'Mandatory inspection: `shape`, `info()`, `isna().sum()`, `nunique()`, `describe()`',
            'Single brackets `df["col"]` (`Series`) vs double `df[["col"]]` (`DataFrame`)',
          ],
          examples: [
            {
              title: 'First-pass dataset audit snippet',
              body: 'A reusable 6-line summary revealing types, nulls, and unique cardinalities.',
              code: `import pandas as pd

df = pd.DataFrame({
    "city": ["Pune", "Delhi", "Pune", None],
    "age": [22, 27, 25, 31],
    "salary": ["55000", "82000", "64000", "90000"],
})

summary = pd.DataFrame({
    "dtype": df.dtypes,
    "missing": df.isna().sum(),
    "nunique": df.nunique(dropna=True),
})
print("Shape:", df.shape)
print(summary)`,
              language: 'python',
              explanation:
                'Look at `salary`: its dtype shows `object` (string) rather than `int64`/`float64`, catching a classic ingestion issue immediately before computing means.',
            },
          ],
          practiceTask:
            'Load a small CSV (or create a 20-row dataset with mixed dtypes, missing values, and a numeric-as-string column) and write `audit_dataframe(df)` returning a clean summary table of dtype, null count, null %, and nunique.',
          commonMistakes: [
            'Ignoring `object` dtype on columns that appear numeric (caused by hidden commas, `"₹"`, or `"N/A"`).',
            'Adding two Series with different row indices and overlooking unexpected `NaN` misalignment.',
            'Calling `df.describe()` without checking categorical columns via `include="object"` or `value_counts()`.',
          ],
          quickRevision: [
            'What type does `df["age"]` return vs `df[["age"]]`?',
            'Why does Pandas align arithmetic by index label rather than raw row position?',
            'Which five methods should you run immediately on any new DataFrame?',
          ],
          completionTask:
            'Run `audit_dataframe(df)` and flag every column with missing values or suspicious `object` dtype.',
        },
        {
          id: 'lp-s04-d16',
          orderIndex: 2,
          dayNumber: 16,
          title: 'Selecting Data with `.loc`, `.iloc` & Conditional Filters',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Select rows and columns unambiguously using `.loc` (label-based, inclusive end) and `.iloc` (position-based, exclusive end) without `SettingWithCopyWarning`.',
          explanation:
            'Ambiguous bracket chaining like `df[df["a"] > 0]["b"] = 1` creates subtle bugs because Pandas may mutate a temporary copy rather than `df` (triggering `SettingWithCopyWarning` or Copy-on-Write errors). Use `.loc[row_selector, col_selector]` for **labels** (note: label slices like `.loc[0:2]` *include* label `2`!) and `.iloc[row_pos, col_pos]` for **integer positions** (standard Python exclusive stop `.iloc[0:2]` returns positions `0` and `1`). Filter cleanly using `.isin()`, `.between()`, and compound masks wrapped in parentheses.',
          keyConcepts: [
            '`.loc` = labels (inclusive stop); `.iloc` = integer positions (exclusive stop)',
            'Single-step writes via `df.loc[mask, "col"] = val` avoid chained-assignment bugs',
            'Readable filters with `.isin([...])`, `.between(lo, hi)`, and `.query()`',
            'Use `.copy()` explicitly when creating a standalone filtered sub-DataFrame',
          ],
          examples: [
            {
              title: 'Safe single-step filtering and assignment with `.loc` and `.iloc`',
              body: 'Contrasting label-inclusive `.loc` vs position-exclusive `.iloc` and avoiding chained assignment.',
              code: `import pandas as pd

df = pd.DataFrame(
    {"city": ["Pune", "Delhi", "Pune", "Goa"], "score": [72, 88, 91, 65]},
    index=[10, 20, 30, 40],
)

print(".loc inclusive [10:30]:", len(df.loc[10:30]))   # 3 rows (10, 20, 30)
print(".iloc exclusive [0:2]:", len(df.iloc[0:2]))    # 2 rows (pos 0, 1)

mask = df["city"].isin(["Pune", "Delhi"]) & df["score"].between(75, 100)
df.loc[mask, "tier"] = "top"
df.loc[~mask, "tier"] = "standard"
print(df)`,
              language: 'python',
              explanation:
                'Writing directly through `df.loc[mask, "tier"] = ...` updates `df` unambiguously in one call without creating intermediate copies.',
            },
          ],
          practiceTask:
            'Filter a 15-row order table using `.loc` with compound conditions, `.isin()`, and `.notna()`, create a safe independent subset via `.copy()`, and fix a broken chained-assignment snippet.',
          commonMistakes: [
            'Using chained `df[df["score"] > 80]["tier"] = "top"` instead of single-step `.loc[...]`.',
            'Expecting `df.loc[0:2]` to return 2 rows instead of 3 when the index holds integers `0, 1, 2, 3`.',
            'Passing `and`/`or` instead of `&`/`|` with parentheses in Pandas filter masks.',
          ],
          quickRevision: [
            'How does slice stop behavior differ between `.loc[0:2]` and `.iloc[0:2]`?',
            'Why is `df[mask]["col"] = val` broken?',
            'When should you call `.copy()` after filtering a DataFrame?',
          ],
          completionTask:
            'Verify zero warnings appear when executing all updates via `.loc` and confirm the original table is unchanged when editing the `.copy()` subset.',
        },
        {
          id: 'lp-s04-d17',
          orderIndex: 3,
          dayNumber: 17,
          title: 'Transforming Columns, `apply` vs Vectorized Ops & Dtype Casting',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Clean and derive columns with vectorized `.str`, `.assign()`, `np.where`, and safe numeric parsing (`pd.to_numeric(..., errors="coerce")`) while reserving `apply` as a last resort.',
          explanation:
            'Row-wise `df.apply(fn, axis=1)` secretly runs a slow Python loop under the hood—often 20×–100× slower than vectorized column arithmetic, `.str` methods, `.map()`, or `np.select`. For messy real-world strings like `"₹1,250"`, chain `.str.replace` and `pd.to_numeric(..., errors="coerce")` so unparseable entries turn cleanly into `NaN` rather than crashing mid-job. Using `astype("category")` on low-cardinality strings shrinks memory dramatically and clarifies semantic intent.',
          keyConcepts: [
            'Vectorized column ops, `.str`, `.map()`, `np.where`, and `np.select` beat `apply(axis=1)`',
            'Safe parsing with `pd.to_numeric(s, errors="coerce")` surfaces bad rows as `NaN`',
            'Non-mutating method chaining with `.assign(...)` improves pipeline readability',
            'Convert repeated strings to `category` dtype to reduce RAM usage',
          ],
          examples: [
            {
              title: 'Vectorized currency cleaning and multi-branch bucketing',
              body: 'Replacing `apply(axis=1)` with `np.select` and safe numeric coercion.',
              code: `import numpy as np
import pandas as pd

raw = pd.DataFrame({
    "item": [" A ", "b", "C", "d"],
    "price_raw": ["1,200", "450", "N/A", "2,800"],
})

cleaned = raw.assign(
    item=lambda d: d["item"].str.strip().str.upper(),
    price=lambda d: pd.to_numeric(d["price_raw"].str.replace(",", "", regex=False), errors="coerce"),
)
cleaned["segment"] = np.select(
    [cleaned["price"].isna(), cleaned["price"] >= 1000],
    ["unknown", "high"],
    default="standard",
)
print(cleaned)`,
              language: 'python',
              explanation:
                'Every step runs vectorized across the column, preserving `"N/A"` explicitly as `NaN` and categorizing it as `"unknown"` without a single Python row loop.',
            },
          ],
          practiceTask:
            'Benchmark `np.where` vs `df.apply(axis=1)` on a 100,000-row DataFrame computing a discount tier, and write a clean currency/percent string parser using `errors="coerce"`.',
          commonMistakes: [
            'Reaching instinctively for `df.apply(..., axis=1)` for simple arithmetic or threshold rules.',
            'Calling `.astype(float)` directly on messy text columns without checking coerced `NaN` counts first.',
            'Ignoring the `regex=False` flag in `.str.replace(".")`, accidentally matching *every* character as a regex dot!',
          ],
          quickRevision: [
            'Why is `df.apply(fn, axis=1)` usually slow on large tables?',
            'What does `errors="coerce"` do inside `pd.to_numeric`?',
            'Why pass `regex=False` when replacing literal `.` or `$` characters?',
          ],
          completionTask:
            'Record the measured speedup of `np.where` over `apply(axis=1)` and verify `"N/A"` parses to `NaN` instead of raising.',
        },
        {
          id: 'lp-s04-d18',
          orderIndex: 4,
          dayNumber: 18,
          title: '`groupby`, Split-Apply-Combine & Multi-Metric Aggregations',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Compute clean grouped summaries with named aggregations (`.agg(name=(col, fn))`), preserve row counts with `.transform()`, and handle `NaN` groups intentionally.',
          explanation:
            'Pandas `groupby` follows the split–apply–combine pattern: split rows by key(s), aggregate or transform each group independently, and combine results cleanly. Using named aggregations (`.agg(total_sales=("amount", "sum"), avg_order=("amount", "mean"))`) avoids clunky multi-level column tuples. When you want to attach a group statistic *back onto every original row*—for instance, each order’s deviation from its customer’s average—use `.transform("mean")` instead of aggregating and merging manually. Remember also: `groupby` drops `NaN` keys by default unless you pass `dropna=False`!',
          keyConcepts: [
            'Named aggregations produce flat, SQL-like column names immediately',
            '`.agg()` collapses groups (1 row/group); `.transform()` preserves original row count',
            '`dropna=False` keeps missing group keys visible during audits',
            '`.size()` counts all rows including `NaN`; `.count()` counts non-null values only',
          ],
          examples: [
            {
              title: 'Named aggregations and group-relative features with `.transform()`',
              body: 'Building customer totals and per-order deviation features in one concise pipeline.',
              code: `import pandas as pd

orders = pd.DataFrame({
    "customer": ["A", "A", "B", "B", None],
    "amount": [100.0, 200.0, 50.0, 150.0, 80.0],
})

summary = (
    orders.groupby("customer", dropna=False, as_index=False)
    .agg(order_count=("amount", "size"), total_spend=("amount", "sum"), avg_spend=("amount", "mean"))
)
orders["cust_avg"] = orders.groupby("customer", dropna=False)["amount"].transform("mean")
orders["diff_from_avg"] = orders["amount"] - orders["cust_avg"]

print("Summary:\\n", summary)
print("With transform:\\n", orders)`,
              language: 'python',
              explanation:
                'Passing `dropna=False` keeps the `None` customer visible instead of silently losing `$80` from revenue totals.',
            },
          ],
          practiceTask:
            'Given a synthetic sales table `(region, category, revenue, units)`, compute regional revenue share per row via `.transform("sum")` and a named summary table showing order count, total revenue, median revenue, and non-null unit count.',
          commonMistakes: [
            'Forgetting `dropna=False` during data audits, silently hiding revenue from null keys.',
            'Confusing `.count()` (skips `NaN`) with `.size()` (counts every row in the group).',
            'Leaving `groupby` keys inside the DataFrame index unintentionally instead of using `as_index=False` or `.reset_index()`.',
          ],
          quickRevision: [
            'When should you choose `.transform()` instead of `.agg()`?',
            'How do `.size()` and `.count()` differ on a column containing `NaN`?',
            'What does `groupby` do with `NaN` keys by default?',
          ],
          completionTask:
            'Verify the sum of `region_share` within each region equals `1.0` and zero rows disappear when `dropna=False`.',
        },
        {
          id: 'lp-s04-d19',
          orderIndex: 5,
          dayNumber: 19,
          title: 'Merging, Joining & Concatenating Tabular Datasets',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Combine normalized tables safely using `pd.merge` with `validate=` cardinality checks and `indicator=True`, avoiding silent many-to-many row explosions.',
          explanation:
            'The deadliest silent bug in Pandas workflows is an unvalidated `pd.merge` where duplicate join keys turn 10,000 orders into 14,000 rows—inflating revenue sums and leaking duplicate records across train/test splits! Always pass `validate="many_to_one"` (or `"one_to_one"`) so Pandas throws immediately if the lookup table has unexpected duplicate keys. Use `indicator=True` during debugging to inspect `_merge` counts (`both`, `left_only`, `right_only`). Reserve `pd.concat` strictly for stacking tables with matching columns (`axis=0`) or identically indexed columns (`axis=1`).',
          keyConcepts: [
            'Join types: `inner`, `left`, `right`, `outer` (default `left` preserves primary observations)',
            '`validate="many_to_one"` / `"one_to_one"` prevents silent duplicate-key explosions',
            '`indicator=True` reveals unmatched keys immediately (`left_only`, `right_only`)',
            '`pd.concat(..., ignore_index=True)` stacks vertically without duplicate indices',
          ],
          examples: [
            {
              title: 'Validated left merge with unmatched-key diagnostics',
              body: 'Enriching orders with customer tier safely and asserting exact row-count preservation.',
              code: `import pandas as pd

orders = pd.DataFrame({"order_id": [1, 2, 3], "cust_id": [10, 20, 99], "amount": [50, 75, 40]})
customers = pd.DataFrame({"cust_id": [10, 20], "tier": ["gold", "silver"]})

enriched = orders.merge(
    customers,
    on="cust_id",
    how="left",
    validate="many_to_one",
    indicator=True,
)
assert len(enriched) == len(orders), "Unexpected row explosion!"
print(enriched)
print("Merge audit:\\n", enriched["_merge"].value_counts())`,
              language: 'python',
              explanation:
                'Customer `99` shows up transparently as `left_only` with `tier = NaN`, and `validate="many_to_one"` guarantees `customers` cannot accidentally contain duplicate `cust_id`s.',
            },
          ],
          practiceTask:
            'Create three tables (`users`, `orders`, `returns`), intentionally introduce one duplicate key in `users` to watch `validate="one_to_one"` catch it, fix the duplicate, and perform a clean validated left-join pipeline.',
          commonMistakes: [
            'Merging without checking `len(after) == len(before)` or setting `validate=`, silently duplicating rows.',
            'Using `how="inner"` blindly and dropping real customers/orders missing from a secondary lookup table.',
            'Calling `pd.concat([a, b], axis=1)` after filtering `a` without resetting indices, misaligning rows.',
          ],
          quickRevision: [
            'What safeguard does `validate="many_to_one"` enforce in `pd.merge`?',
            'Why should `how="left"` usually be preferred over `how="inner"` when enriching transactions?',
            'What values appear in the `_merge` column when `indicator=True`?',
          ],
          completionTask:
            'Confirm your script catches the injected duplicate key with `MergeError` and prints accurate `_merge` counts after deduplication.',
        },
        {
          id: 'lp-s04-d20',
          orderIndex: 6,
          dayNumber: 20,
          title: 'Reshaping with `pivot_table`, `melt` & Datetime Parsing',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Switch between wide and tidy long layouts using `pivot_table` and `melt`, parse timestamps cleanly, and compute time-based lag/rolling features without future leakage.',
          explanation:
            'Visualization and time-series tools expect **tidy long** tables (one variable per column, one observation per row), while human reports prefer **wide** matrices built with `pivot_table`. `pd.melt` reverses pivoting cleanly. For dates, always parse explicitly with `pd.to_datetime(..., errors="coerce")`, extract calendar signals via `.dt` (`.dt.dayofweek`, `.dt.month`, `.dt.hour`), and sort chronologically before calling `.shift()` or `.rolling()`. Note a critical ML leakage rule: compute rolling averages *after* `.shift(1)` so a row’s rolling window includes only strictly *past* observations, never today’s target!',
          keyConcepts: [
            '`pivot_table` (long → wide with aggregation) vs `melt` (wide → tidy long)',
            'Explicit `pd.to_datetime` + `.dt` accessors for calendar feature extraction',
            'Sort by timestamp before `.shift(1)` / `.rolling()` operations',
            'Leakage guard: `.shift(1).rolling(w).mean()` excludes the current target value',
          ],
          examples: [
            {
              title: 'Tidy reshaping and leak-free past-only rolling features',
              body: 'Parsing timestamps, pivoting by month, and lagging before rolling mean.',
              code: `import pandas as pd

ts = pd.DataFrame({
    "date": ["2026-01-03", "2026-01-01", "2026-01-02", "2026-01-04"],
    "sales": [30, 10, 20, 40],
})
ts["date"] = pd.to_datetime(ts["date"])
ts = ts.sort_values("date").reset_index(drop=True)
ts["dow"] = ts["date"].dt.dayofweek
ts["prev_sales"] = ts["sales"].shift(1)
ts["rolling_2d_past"] = ts["sales"].shift(1).rolling(2, min_periods=1).mean()
print(ts)

wide = pd.DataFrame({"city": ["Pune", "Delhi"], "jan": [10, 20], "feb": [15, 25]})
long_df = wide.melt(id_vars="city", var_name="month", value_name="revenue")
print("Melted:\\n", long_df)`,
              language: 'python',
              explanation:
                'On `2026-01-03` (`sales=30`), `rolling_2d_past` averages `[10, 20] = 15.0`—strictly prior days—so today’s sales never leak into today’s feature.',
            },
          ],
          practiceTask:
            'Take a messy wide monthly-sales table, `melt` it into tidy format, parse dates, build a leak-free `prev_month` lag and 3-month past rolling average per store, and pivot back to a summary table.',
          commonMistakes: [
            'Computing `.rolling(7).mean()` on unsorted dates or without `.shift(1)`, leaking the target row into its own feature.',
            'Calling `.pivot()` instead of `.pivot_table()` when duplicate `(index, column)` pairs exist (`ValueError`).',
            'Leaving dates as raw strings (`"2026-1-9"` sorts *after* `"2026-10-1"` lexicographically!).',
          ],
          quickRevision: [
            'Why must `.shift(1)` precede `.rolling(w).mean()` when building historical target features?',
            'When do you use `pivot_table` vs `melt`?',
            'What goes wrong if you sort date strings like `"2026-1-9"` vs `"2026-10-1"` without `pd.to_datetime`?',
          ],
          completionTask:
            'Verify by hand that the first chronological row of every store has `NaN` for `rolling_3m_past` and zero future rows enter any window.',
        },
        {
          id: 'lp-s04-d21',
          orderIndex: 7,
          dayNumber: 21,
          title: 'Pandas Mini-Lab: Building a Feature Summary Table',
          lessonType: 'PRACTICE',
          estimatedMinutes: 65,
          objective:
            'Assemble a reproducible Pandas feature-engineering script joining raw orders, customers, and timestamps strictly relative to a snapshot cutoff date.',
          explanation:
            'Today ties all of Week 3 together in the exact pattern used in real analytics and ML roles: building a **point-in-time feature table** (one row per customer as of a fixed cutoff date). Using only transactions strictly *before* the cutoff timestamp, you validate merges, clean text/currencies, aggregate recency/frequency/monetary (RFM) stats, add missing-data flags, and export a clean numeric table ready for EDA and modeling.',
          keyConcepts: [
            'Snapshot cutoff timestamp enforces strict past-only feature windows',
            'RFM features: Recency (days since last order), Frequency (count), Monetary (sum/mean)',
            'Row-count and uniqueness assertions (`assert out["cust_id"].is_unique`)',
            'Deterministic sorting and schema checks before saving processed output',
          ],
          examples: [
            {
              title: 'Point-in-time RFM customer feature builder',
              body: 'Generating leak-free customer features relative to a strict observation cutoff.',
              code: `import pandas as pd


def build_rfm(orders: pd.DataFrame, cutoff: str) -> pd.DataFrame:
    cut_dt = pd.Timestamp(cutoff)
    hist = orders.loc[pd.to_datetime(orders["order_date"]) < cut_dt].copy()
    hist["order_date"] = pd.to_datetime(hist["order_date"])
    rfm = hist.groupby("cust_id", as_index=False).agg(
        last_order=("order_date", "max"),
        frequency=("order_id", "nunique"),
        monetary=("amount", "sum"),
        avg_order=("amount", "mean"),
    )
    rfm["recency_days"] = (cut_dt - rfm["last_order"]).dt.days
    assert rfm["cust_id"].is_unique
    return rfm.drop(columns=["last_order"]).sort_values("cust_id").reset_index(drop=True)


sample_orders = pd.DataFrame({
    "order_id": [1, 2, 3, 4],
    "cust_id": [101, 101, 102, 101],
    "order_date": ["2026-01-05", "2026-01-20", "2026-01-12", "2026-02-05"],
    "amount": [200.0, 350.0, 120.0, 999.0],
})
print(build_rfm(sample_orders, cutoff="2026-02-01"))`,
              language: 'python',
              explanation:
                'Notice order `4` on `2026-02-05` (`999.0`) is strictly excluded by `< cut_dt`, keeping the customer’s feature snapshot honest as of February 1.',
            },
          ],
          practiceTask:
            'Extend `build_rfm` to merge customer signup dates (`validate="one_to_one"`), add `tenure_days` and `orders_per_30d`, assert zero negative recency/tenure values, and inspect the resulting `.describe()` table.',
          commonMistakes: [
            'Filtering orders with `<=` on labels recorded after prediction time instead of strict `< cutoff`.',
            'Dividing `frequency / tenure_days` when a brand-new user has `tenure_days == 0` (yielding `inf`).',
            'Skipping `assert rfm["cust_id"].is_unique` after merging auxiliary lookup tables.',
          ],
          quickRevision: [
            'What do Recency, Frequency, and Monetary measure?',
            'Why filter transactions strictly before `cutoff` when constructing historical features?',
            'Which single assertion protects against duplicate customer rows after merges?',
          ],
          completionTask:
            'Verify order `4` is excluded, `tenure_days == 0` avoids `inf`, and every assertion passes cleanly.',
        },
      ],
    },
    {
      id: 'mod-s04-04',
      orderIndex: 4,
      title: 'Data Cleaning & Exploratory Data Analysis',
      dayRange: 'Days 22–28',
      summary:
        'Audit missingness mechanisms, eliminate duplicates and bad labels, diagnose outliers sensibly, analyze distributions and correlations, and visualize clearly.',
      estimatedMinutes: 440,
      assessmentNote:
        'Submit the Day 28 EDA audit report documenting every cleaning choice and justification before touching any model.',
      lessons: [
        {
          id: 'lp-s04-d22',
          orderIndex: 1,
          dayNumber: 22,
          title: 'Auditing Missing Data: MCAR, MAR, MNAR & Imputation Choices',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Diagnose why data is missing before imputing, add missingness indicator flags when informative, and fit imputers strictly on training rows.',
          explanation:
            'Blindly filling every missing cell with column means destroys nuance. Statisticians distinguish three missingness mechanisms: **MCAR** (Missing Completely At Random—pure sensor hiccup), **MAR** (Missing At Random—depends on *observed* columns, e.g., younger users skipping income), and **MNAR** (Missing Not At Random—depends on the missing value itself, e.g., very high earners hiding salary). Median imputation resists skew better than mean; mode or `"Missing"` works for categories; and adding a binary `col_was_missing` indicator preserves signal whenever missingness itself carries predictive value. Crucially, compute imputation values strictly from the training fold!',
          keyConcepts: [
            'MCAR vs MAR vs MNAR determines whether simple imputation biases estimates',
            'Median beats mean for skewed numerics; `"Missing"` category beats mode when gaps are informative',
            'Binary `is_missing` indicator flags preserve predictive missingness signals',
            'Always fit imputers on train only—never compute medians over train+test',
          ],
          examples: [
            {
              title: 'Leak-free median imputation with missingness indicator',
              body: 'Fitting column medians on `train` and applying those exact medians to `val`.',
              code: `import pandas as pd

train = pd.DataFrame({"income": [40.0, 55.0, None, 60.0, 450.0]})
val = pd.DataFrame({"income": [50.0, None]})

med = train["income"].median()  # 57.5, robust to 450.0 outlier
for split in (train, val):
    split["income_missing"] = split["income"].isna().astype(int)
    split["income"] = split["income"].fillna(med)

print("Train median used:", med)
print("Val after transform:\\n", val)`,
              language: 'python',
              explanation:
                'Mean of `[40, 55, 60, 450]` is `151.25` (pulled heavily by one high earner), whereas median `57.5` represents the typical record cleanly and keeps `income_missing = 1` intact.',
            },
          ],
          practiceTask:
            'Write a missingness report showing count, percentage, and correlation between `col.isna()` and the target `y` on a synthetic dataset with both skewed numerics and categorical columns, then apply leak-free imputation with indicator flags.',
          commonMistakes: [
            'Filling `NaN` with `0` for quantities like age, blood pressure, or house area.',
            'Calling `df["col"].fillna(df["col"].median())` *before* splitting into train and test sets.',
            'Dropping rows with missing values blindly when missingness exceeds 20% and correlates strongly with `y`.',
          ],
          quickRevision: [
            'When does median imputation beat mean imputation?',
            'Give one real-world example of MNAR missingness.',
            'Why add an `income_missing` binary flag before imputing?',
          ],
          completionTask:
            'Verify your missingness script flags skewed columns and computes imputation values solely from the training split.',
        },
        {
          id: 'lp-s04-d23',
          orderIndex: 2,
          dayNumber: 23,
          title: 'Duplicates, Inconsistent Labels & Schema Validation',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Detect exact and near-duplicate records, canonicalize inconsistent categorical strings, and enforce domain bounds before modeling.',
          explanation:
            'Duplicate records quietly inflate validation scores whenever one copy lands in train and the other copy lands in test—giving you illusory memorization disguised as generalization! Check both full-row duplicates (`df.duplicated()`) and business-key duplicates (`subset=["user_id", "order_date"]`). Equally common are inconsistent category spellings (`"Bengaluru"`, `"bengaluru "`, `"BLR"`) and impossible domain values (age `−5` or discount `150%`). Fixing casing, whitespace, synonyms, and range checks systematically ensures downstream encoders do not split one real category into four sparse columns.',
          keyConcepts: [
            'Exact duplicates vs business-key duplicates (subset checks)',
            'Duplicate train/test overlap creates fake high CV accuracy',
            'Canonicalize strings: strip whitespace, normalize case, map verified synonyms',
            'Enforce hard domain assertions (probabilities in `[0, 1]`, durations `>= 0`)',
          ],
          examples: [
            {
              title: 'Canonicalizing messy categories and auditing key duplicates',
              body: 'Normalizing city names and verifying domain invariants in one cleaning helper.',
              code: `import pandas as pd

df = pd.DataFrame({
    "order_id": [1, 2, 2, 3],
    "city": ["  bengaluru ", "BLR", "BLR", "Pune"],
    "discount_pct": [10, 20, 20, 140],
})

city_map = {"bengaluru": "Bengaluru", "blr": "Bengaluru", "pune": "Pune"}
df["city_clean"] = df["city"].str.strip().str.lower().map(city_map).fillna("Other")

dupes = df.duplicated(subset=["order_id"], keep="first")
invalid_discount = ~df["discount_pct"].between(0, 100)
print("Duplicate rows:", int(dupes.sum()))
print("Invalid discounts:\\n", df.loc[invalid_discount, ["order_id", "discount_pct"]])
print(df.loc[~dupes, ["order_id", "city_clean"]])`,
              language: 'python',
              explanation:
                'Canonicalizing `"  bengaluru "` and `"BLR"` into `"Bengaluru"` merges redundant categories before one-hot encoding and catches duplicate `order_id == 2`.',
            },
          ],
          practiceTask:
            'Build a cleaning checklist function `validate_schema(df)` that checks duplicate primary keys, whitespace/case variants across all object columns, unexpected category values, and numeric min/max domain rules.',
          commonMistakes: [
            'Running `df.drop_duplicates()` *after* `train_test_split`, allowing identical rows to span train and test.',
            'Mapping synonyms without checking what values fell into `NaN` from typos.',
            'Silently clipping impossible values like `age = -12` to `0` instead of investigating the upstream bug.',
          ],
          quickRevision: [
            'How do duplicate rows distort a random train/test split?',
            'Why inspect `col.value_counts(dropna=False)` after `.str.strip().str.lower()`?',
            'Give two examples of domain constraints that `dtype` checks alone miss.',
          ],
          completionTask:
            'Verify `validate_schema(df)` flags injected casing variants, duplicate IDs, and out-of-range discounts cleanly.',
        },
        {
          id: 'lp-s04-d24',
          orderIndex: 3,
          dayNumber: 24,
          title: 'Outlier Detection: IQR, Z-Score & Domain Judgment',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Flag potential outliers using Tukey’s IQR fences and z-scores/MAD, and decide thoughtfully whether to keep, cap (winsorize), log-transform, or remove each point.',
          explanation:
            'Not every outlier is an error—a `$50,000` transaction might be a corrupt typo in one system or genuine enterprise revenue (or fraud!) in another. Tukey’s IQR rule flags values outside `[Q1 − 1.5·IQR, Q3 + 1.5·IQR]`, staying robust even on heavily skewed data. By contrast, classical z-score `|(x − μ)/σ| > 3` relies on mean and standard deviation, which are themselves distorted by extreme outliers (masking effect); robust modified z-score using median and MAD fixes that. Remember: never delete valid extreme values from the **test** set just to make error metrics look prettier!',
          keyConcepts: [
            'Tukey IQR rule: `[Q1 − 1.5·IQR, Q3 + 1.5·IQR]` where `IQR = Q3 − Q1`',
            'Classical z-score vs robust median/MAD z-score (avoids masking by extremes)',
            'Four valid actions: keep (real signal), transform (`log1p`), cap on train bounds, or remove verified errors',
            'Linear/KNN/K-Means models are sensitive to outliers; tree splits are largely invariant',
          ],
          examples: [
            {
              title: 'Comparing IQR fences vs classical z-score on skewed data',
              body: 'Proving why one massive spike masks itself under mean/std z-score detection.',
              code: `import numpy as np

values = np.array([10, 12, 11, 13, 12, 14, 11, 12, 13, 500], dtype=float)
q1, q3 = np.percentile(values, [25, 75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
iqr_flags = (values < low) | (values > high)

z_scores = np.abs((values - values.mean()) / values.std())
print("IQR bounds:", (low, high), "| Flagged:", values[iqr_flags])
print("Max z-score (masked!):", round(float(z_scores.max()), 2))  # ~2.85 < 3.0!`,
              language: 'python',
              explanation:
                'The extreme value `500` inflates both `mean` and `std` so dramatically that its own z-score (`~2.85`) falls *under* the classic threshold of `3`, whereas IQR catches `500` effortlessly.',
            },
          ],
          practiceTask:
            'Implement both `iqr_outlier_bounds(s)` and `winsorize_with_train_bounds(train_s, val_s)`, plus test how `np.log1p` compresses heavy right-skewed income values before checking outlier flags again.',
          commonMistakes: [
            'Deleting outliers automatically across the entire dataset (especially from `y_test`) without understanding if they represent real rare events.',
            'Using `|z| > 3` on a small skewed sample where one huge outlier masks itself.',
            'Applying `np.log(x)` instead of `np.log1p(x)` when legitimate zeros exist.',
          ],
          quickRevision: [
            'Write Tukey’s upper and lower IQR fence formulas.',
            'Why can `|z| > 3` miss a massive outlier in a small sample?',
            'Which model families are hurt most by extreme numeric outliers?',
          ],
          completionTask:
            'Verify `log1p` reduces extreme right skewness and confirm winsorization uses strictly training quantiles.',
        },
        {
          id: 'lp-s04-d25',
          orderIndex: 4,
          dayNumber: 25,
          title: 'Univariate Analysis: Summary Statistics, Skewness & Distributions',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Summarize single numeric and categorical features honestly using location, spread, quantiles, skewness, and cardinality checks.',
          explanation:
            'Two datasets can share the exact same mean and standard deviation yet look completely different (think bimodal exam grades vs a bell curve). Univariate EDA inspects every feature one at a time before testing relationships: for numerics, pair mean with median (a large gap signals skew), inspect IQR and min/max quantiles, and note zero-inflation or spikes indicating placeholder sentinel codes like `999` or `-1`. For categoricals, inspect `.value_counts(normalize=True)` to spot dominant classes, long rare tails that overfit one-hot encoding, and potential target imbalance.',
          keyConcepts: [
            'Mean vs median divergence diagnoses right skew (`mean > median`) or left skew',
            'Spikes at round sentinel values (`-1`, `999`, `0`) often signal hidden missing codes',
            'Cardinality audit: unique counts catch ID columns vs usable low-cardinality categories',
            'Class-balance inspection on `y` guides splitting and metric selection',
          ],
          examples: [
            {
              title: 'Univariate numeric & skewness profiler',
              body: 'Computing robust quantiles, IQR, skewness, and zero/sentinel percentages.',
              code: `import numpy as np
import pandas as pd

rng = np.random.default_rng(7)
s = pd.Series(np.concatenate([rng.exponential(scale=50, size=200), [0, 0, 999]]))

profile = {
    "mean": round(float(s.mean()), 2),
    "median": round(float(s.median()), 2),
    "iqr": round(float(s.quantile(0.75) - s.quantile(0.25)), 2),
    "p95": round(float(s.quantile(0.95)), 2),
    "skew": round(float(s.skew()), 2),
    "zero_pct": round(100.0 * float((s == 0).mean()), 1),
}
print(profile)`,
              language: 'python',
              explanation:
                'Seeing `mean > median` together with positive `skew` immediately flags a heavy right tail where median/IQR describe the center better than mean/std.',
            },
          ],
          practiceTask:
            'Profile all columns of a mixed tabular dataset (both numeric and categorical), flagging any numeric column with `|skew| > 1`, `zero_pct > 20%`, or constant variance (`nunique <= 1`).',
          commonMistakes: [
            'Summarizing skewed salaries or latency strictly with mean and standard deviation.',
            'Overlooking constant or near-constant columns that carry zero predictive signal.',
            'Missing sentinel placeholders like `99999` disguised as valid integers.',
          ],
          quickRevision: [
            'When `mean` is much larger than `median`, which way is the distribution skewed?',
            'Why should you drop or flag zero-variance columns before modeling?',
            'What might an unexplained spike at `-1` or `999` represent?',
          ],
          completionTask:
            'Generate a compact profile dict highlighting skewness, zero share, and top-category dominance across at least 6 columns.',
        },
        {
          id: 'lp-s04-d26',
          orderIndex: 5,
          dayNumber: 26,
          title: 'Bivariate & Multivariate Analysis: Correlation vs Causation',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Compare Pearson vs Spearman correlation, group-by target rates for categoricals, and remember why correlation neither captures nonlinear links nor proves causation.',
          explanation:
            'Bivariate EDA asks which features actually move with the target—and which features duplicate each other. **Pearson correlation** (`r ∈ [−1, 1]`) measures *linear* association only: a perfect parabola `y = x²` centered at zero yields `r ≈ 0`! **Spearman rank correlation** measures *monotonic* association and handles skew or outliers far better. For categorical features, compare conditional target means (`df.groupby("plan")["churned"].mean()`), watching sample counts (`size`) so a tiny group of 3 rows never tricks you. And always guard against confounding: ice-cream sales correlate with drownings because *temperature* drives both, not causation.',
          keyConcepts: [
            'Pearson measures linear relationships; Spearman measures monotonic rank relationships',
            '`r ≈ 0` does NOT mean independence (nonlinear U-shapes yield near-zero Pearson `r`)',
            'High feature–feature collinearity complicates interpreting linear regression weights',
            'Spurious correlation from confounders and Simpson’s paradox',
          ],
          examples: [
            {
              title: 'Pearson missing a perfect nonlinear relationship vs Spearman on monotone curve',
              body: 'Testing `y = x²` and `y = exp(x)` numerically with Pandas `.corr()`.',
              code: `import numpy as np
import pandas as pd

x = np.linspace(-3, 3, 200)
df_u = pd.DataFrame({"x": x, "y_quad": x ** 2})
print("Quadratic Pearson r:", round(float(df_u["x"].corr(df_u["y_quad"], method="pearson")), 4))

xp = np.linspace(0, 5, 200)
df_m = pd.DataFrame({"x": xp, "y_exp": np.exp(xp)})
print("Exp Pearson:", round(float(df_m["x"].corr(df_m["y_exp"], method="pearson")), 4))
print("Exp Spearman:", round(float(df_m["x"].corr(df_m["y_exp"], method="spearman")), 4))`,
              language: 'python',
              explanation:
                'Quadratic `y = x²` gives Pearson `r ≈ 0.0` despite exact deterministic dependence, while Spearman captures the monotone exponential curve perfectly (`1.0`).',
            },
          ],
          practiceTask:
            'Compute both Pearson and Spearman correlation matrices on a multi-feature dataset, inspect grouped target rates with group counts (`size`), and identify one pair of redundant features (`|r| > 0.85`).',
          commonMistakes: [
            'Dropping a feature purely because its Pearson correlation with `y` is near `0`, missing strong nonlinear or interaction effects.',
            'Interpreting a conditional target rate from a 4-row category without reporting sample count.',
            'Claiming causation ("raising feature X will cause Y") from observational correlation alone.',
          ],
          quickRevision: [
            'What kind of relationship does Pearson miss that a scatter plot reveals immediately?',
            'How does Spearman correlation handle outliers compared to Pearson?',
            'What is Simpson’s paradox in grouped tabular analysis?',
          ],
          completionTask:
            'Document one nonlinear example where Pearson misleads and list conditional target rates *with counts* for two categorical columns.',
        },
        {
          id: 'lp-s04-d27',
          orderIndex: 6,
          dayNumber: 27,
          title: 'Plotting with Matplotlib: Choosing Clear Visuals & Avoiding Misleading Scales',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Select the right plot for each data question and build labeled, readable Matplotlib figures without truncated axes or overplotting.',
          explanation:
            'Plots exist to answer concrete questions faster than tables: histograms/box plots for single numeric distributions, bar charts for category counts or rates (always starting the bar y-axis at **0** so lengths stay honest!), scatter plots with transparency (`alpha`) for numeric–numeric relationships, and line charts strictly for ordered axes such as time or training epochs. Label every axis with units, add informative takeaway titles, prefer colorblind-safe palettes, and save high-DPI PNGs cleanly via `fig.tight_layout()` and `fig.savefig(...)`.',
          keyConcepts: [
            'Chart selection: histogram (distribution), bar (category), scatter (pair), line (ordered trend)',
            'Integrity rule: bar charts start y-axis at 0; inspect axes before drawing conclusions',
            'Use `alpha` and small marker sizes to expose dense overlapping scatter clusters',
            'Object-oriented API (`fig, ax = plt.subplots()`) beats global `plt.*` state',
          ],
          examples: [
            {
              title: 'Multi-panel EDA figure using Matplotlib’s OO API',
              body: 'Saving a crisp histogram + scatter pair cleanly with labels and layout hygiene.',
              code: `import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(42)
area = rng.normal(1500, 350, size=300)
price = 0.05 * area + rng.normal(0, 10, size=300)

fig, axes = plt.subplots(1, 2, figsize=(10, 4))
axes[0].hist(area, bins=24, edgecolor="white")
axes[0].set(title="Distribution of Area", xlabel="Area (sq ft)", ylabel="Count")

axes[1].scatter(area, price, alpha=0.5, s=20)
axes[1].set(title="Price Scales Linearly with Area", xlabel="Area (sq ft)", ylabel="Price (Lakhs)")

fig.tight_layout()
fig.savefig("eda_overview.png", dpi=150)
plt.close(fig)
print("Saved eda_overview.png")`,
              language: 'python',
              explanation:
                'Using `fig, axes = plt.subplots(...)` and `plt.close(fig)` keeps memory bounded in loops and makes every subplot independently configurable.',
            },
          ],
          practiceTask:
            'Create a 2×2 EDA dashboard PNG covering: (1) target histogram or class-balance bar chart (zero-based!), (2) boxplot comparing target across top categories, (3) scatter plot with `alpha=0.4`, and (4) annotated correlation heatmap using `imshow`.',
          commonMistakes: [
            'Truncating a bar chart’s y-axis (e.g., 92% to 96%) and exaggerating tiny differences visually.',
            'Using line plots across unordered categories like cities, implying fake continuity.',
            'Omitting axis units, titles, or `plt.close(fig)` inside scripts that generate many plots.',
          ],
          quickRevision: [
            'Why must bar charts start their value axis at zero?',
            'Which Matplotlib API (`fig, ax = plt.subplots()` vs `plt.plot`) scales better for multi-panel dashboards?',
            'When should you avoid using a line chart?',
          ],
          completionTask:
            'Inspect your saved 2×2 PNG visually to confirm zero overlapping labels, clear units, and readable contrast.',
        },
        {
          id: 'lp-s04-d28',
          orderIndex: 7,
          dayNumber: 28,
          title: 'EDA Mini-Project: Structured Dataset Audit Report',
          lessonType: 'PROJECT',
          estimatedMinutes: 75,
          objective:
            'Synthesize Week 4 skills into a reproducible EDA audit script and concise written memo recommending exact cleaning, feature, and split steps.',
          explanation:
            'Strong data scientists hand teammates more than charts—they deliver a structured **audit report**: dataset shape and target definition; missingness table and suspected mechanism; duplicates, invalid values, and outlier findings; top bivariate signals and collinearity risks; and a prioritized list of 3–5 concrete modeling hypotheses. Importantly, perform detailed bivariate/target EDA on the **training split** (after splitting off your final untouched test set!) so test insights never steer feature selection.',
          keyConcepts: [
            'Split *before* target-informed EDA so test distributions stay untouched',
            'Reproducible Python script generating summary tables + saved figures',
            'Translate every chart into an actionable modeling hypothesis',
            'Explicit "risks & data-quality caveats" section builds stakeholder trust',
          ],
          examples: [
            {
              title: 'Reproducible EDA findings summary builder',
              body: 'Generating a clean Markdown-ready audit summary straight from a training DataFrame.',
              code: `import pandas as pd


def eda_summary_lines(df: pd.DataFrame, target: str) -> list[str]:
    lines = [
        f"Rows: {len(df)}, Columns: {df.shape[1]}",
        f"Duplicate rows: {int(df.duplicated().sum())}",
        f"Target '{target}' missing: {int(df[target].isna().sum())}",
    ]
    miss = df.isna().mean().sort_values(ascending=False)
    top_miss = miss[miss > 0].head(3)
    for col, rate in top_miss.items():
        lines.append(f"Missing feature '{col}': {rate * 100:.1f}%")
    return lines


sample = pd.DataFrame({"age": [22, None, 29, 22], "city": ["A", "B", "A", "A"], "y": [0, 1, 0, 0]})
print("\\n".join(eda_summary_lines(sample, "y")))`,
              language: 'python',
              explanation:
                'Automating basic counts guarantees your written report always matches the exact dataset snapshot currently on disk.',
            },
          ],
          practiceTask:
            'Run a full EDA mini-project on a synthetic or local CSV (1,000+ rows): split out a holdout test set first, run schema/null/duplicate/outlier/univariate/bivariate checks on train only, save 2–3 plots, and write a 1-page `eda_report.md` with 3 feature ideas.',
          commonMistakes: [
            'Creating 20 decorative charts with zero written interpretation or next steps.',
            'Using full-dataset distributions including the holdout test set to decide feature drops.',
            'Jumping straight to fitting models without checking target missingness or duplicate rows.',
          ],
          quickRevision: [
            'Why should target-guided EDA run on the *training* split rather than train+test?',
            'What 5 sections belong in a concise dataset audit report?',
            'How do you translate a skewed distribution plot into a modeling action?',
          ],
          completionTask:
            'Deliver `eda_report.md` referencing your saved plot PNGs, duplicate check, missingness table, and 3 prioritized modeling hypotheses.',
        },
      ],
    },
    {
      id: 'mod-s04-05',
      orderIndex: 5,
      title: 'Math & Statistics for Machine Learning',
      dayRange: 'Days 29–35',
      summary:
        'Build crisp intuition for the exact linear algebra, calculus, probability, distributions, and bias–variance math powering every ML algorithm ahead.',
      estimatedMinutes: 460,
      assessmentNote:
        'Derive every gradient and Bayes update by hand once, then verify numerically with finite differences or simulation.',
      lessons: [
        {
          id: 'lp-s04-d29',
          orderIndex: 1,
          dayNumber: 29,
          title: 'Vectors, Norms (L1, L2), Dot Products & Cosine Similarity',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Interpret ML observations and weights geometrically as vectors, compute L1/L2 norms and dot products, and choose Euclidean vs cosine similarity properly.',
          explanation:
            'Every row of a feature table is a vector `x ∈ ℝᵈ` pointing somewhere in feature space, and a linear model’s weights `w ∈ ℝᵈ` define a direction. The **dot product** `w·x = Σ wᵢxᵢ = ||w||₂ ||x||₂ cos(θ)` measures alignment: positive when vectors point similarly, zero when orthogonal, negative when opposite. The **L1 norm** `||w||₁ = Σ |wᵢ|` sums absolute lengths (diamond-shaped contour, favors sparsity), while the **L2 norm** `||w||₂ = √(Σ wᵢ²)` measures straight-line length (spherical contour, shrinks weights smoothly). Cosine similarity `cos(θ) = (a·b)/(||a||₂ ||b||₂)` ignores magnitude—ideal for text/embedding length normalization!',
          keyConcepts: [
            'Dot product `a·b = ||a||₂ ||b||₂ cos(θ)` encodes both projection and alignment',
            'L1 norm (`Σ|wᵢ|`) vs L2 norm (`√Σwᵢ²`) — preview of Lasso vs Ridge regularization',
            'Euclidean distance reflects magnitude + angle; cosine similarity reflects angle only',
            'Orthogonal vectors satisfy `a·b = 0`',
          ],
          examples: [
            {
              title: 'Norms, dot products, and Euclidean vs cosine comparison',
              body: 'Showing why scaled document vectors have cosine similarity `1.0` despite large Euclidean distance.',
              code: `import numpy as np

doc_short = np.array([2.0, 1.0, 0.0])
doc_long = np.array([20.0, 10.0, 0.0])  # same word proportions, 10x length

l1 = np.linalg.norm(doc_short, ord=1)
l2 = np.linalg.norm(doc_short, ord=2)
euclid = np.linalg.norm(doc_long - doc_short)
cosine = float((doc_short @ doc_long) / (np.linalg.norm(doc_short) * np.linalg.norm(doc_long)))

print(f"L1={l1:.2f}, L2={l2:.2f}, Euclid={euclid:.2f}, Cosine={cosine:.4f}")`,
              language: 'python',
              explanation:
                'Both documents share identical word proportions so `cosine = 1.0`, whereas Euclidean distance jumps to `20.12` purely due to document length.',
            },
          ],
          practiceTask:
            'Compute by hand (then verify in NumPy) the L1 norm, L2 norm, dot product, angle in degrees, and cosine similarity between `a = [3, 4]` and `b = [-4, 3]`, and test two positively scaled vectors.',
          commonMistakes: [
            'Using Euclidean distance on raw unnormalized bag-of-words counts where document length dominates similarity.',
            'Confusing squared L2 norm `Σwᵢ²` with L2 norm `√(Σwᵢ²)` in formulas.',
            'Forgetting zero-norm division guard when calculating cosine similarity.',
          ],
          quickRevision: [
            'When does the dot product of two non-zero vectors equal `0`?',
            'Write the exact L1 and L2 norm formulas for vector `w`.',
            'Why does cosine similarity ignore vector magnitude?',
          ],
          completionTask:
            'Verify orthogonality of `[3, 4]` and `[-4, 3]` (`dot == 0`, `90°`) and explain one ML setting favoring cosine over Euclidean.',
        },
        {
          id: 'lp-s04-d30',
          orderIndex: 2,
          dayNumber: 30,
          title: 'Matrices, Linear Transformations, Rank & Eigenvector Intuition',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Understand matrices as linear transformations of space, diagnose rank deficiency (redundant columns), and grasp eigenvectors/eigenvalues geometrically for PCA.',
          explanation:
            'A matrix `A ∈ ℝᵐˣⁿ` acts as a function rotating, stretching, or projecting `n`-dimensional vectors into `m`-dimensional space. Its **rank** counts linearly independent columns: if column 3 equals `col1 + col2`, rank drops below `n`, making `AᵀA` singular (non-invertible) during regression! An **eigenvector** `v` of a square matrix `Σ` is a special non-zero direction that only scales—never rotates—under `Σ`: `Σv = λv`, where eigenvalue `λ` measures the stretch factor. For a data covariance matrix, eigenvectors point along principal axes of spread and eigenvalues quantify the variance along each axis.',
          keyConcepts: [
            'Matrix multiplication composes linear transformations (`(m, k) @ (k, n) → (m, n)`)',
            'Rank deficiency means redundant/collinear features → singular `XᵀX`',
            'Eigenequation: `Σv = λv` (direction `v` preserved, scaled by `λ`)',
            'Symmetric covariance matrices yield orthogonal eigenvectors with non-negative `λ ≥ 0`',
          ],
          examples: [
            {
              title: 'Detecting collinearity via rank and verifying `Σv = λv`',
              body: 'Computing exact matrix rank and eigendecomposition on a 2D covariance matrix.',
              code: `import numpy as np

X_redundant = np.array([[1.0, 2.0, 3.0], [2.0, 1.0, 3.0], [4.0, 5.0, 9.0]])
print("Columns:", X_redundant.shape[1], "| Rank:", np.linalg.matrix_rank(X_redundant))

cov = np.array([[4.0, 2.0], [2.0, 3.0]])
eigvals, eigvecs = np.linalg.eigh(cov)  # symmetric specialized solver
for i in range(len(eigvals)):
    v = eigvecs[:, i]
    lam = eigvals[i]
    print(f"lam={lam:.3f}, max |Cv - lam*v| = {np.max(np.abs(cov @ v - lam * v)):.2e}")`,
              language: 'python',
              explanation:
                'Using `np.linalg.eigh` (not `eig`) exploits covariance symmetry to guarantee real eigenvalues and strictly orthonormal eigenvectors.',
            },
          ],
          practiceTask:
            'Generate 500 correlated 2D Gaussian points, compute their covariance matrix `X_c.T @ X_c / (n - 1)`, find its eigenvalues/vectors with `eigh`, and verify the sum of eigenvalues equals total variance (`np.trace(cov)`).',
          commonMistakes: [
            'Reading *rows* of `eigvecs` instead of *columns* (`eigvecs[:, i]` is the `i`-th eigenvector in NumPy!).',
            'Using `np.linalg.inv(X.T @ X)` without checking if redundant columns make the matrix singular.',
            'Calling `np.linalg.eig` on symmetric matrices and getting tiny imaginary `0j` artifacts.',
          ],
          quickRevision: [
            'In NumPy’s `eigvals, eigvecs = np.linalg.eigh(cov)`, is the `i`-th eigenvector a row or a column?',
            'What does `rank(X) < n_features` tell you about the columns of `X`?',
            'Write the defining eigenvalue equation and explain `v` and `λ` geometrically.',
          ],
          completionTask:
            'Confirm `np.isclose(eigvals.sum(), np.trace(cov))` and `eigvecs[:, 0] @ eigvecs[:, 1] ≈ 0` on your simulated data.',
        },
        {
          id: 'lp-s04-d31',
          orderIndex: 3,
          dayNumber: 31,
          title: 'Derivatives, Partial Derivatives, Gradients & the Chain Rule',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Interpret gradients as the direction of steepest ascent, apply the chain rule to composite losses, and verify analytical gradients numerically.',
          explanation:
            'Training nearly every parametric ML model—from linear regression to deep neural networks—boils down to minimizing a smooth loss `L(w)`. The **partial derivative** `∂L/∂wⱼ` measures how fast the loss changes when nudging weight `wⱼ` slightly while holding all other weights fixed. Stacking all partials forms the **gradient vector** `∇L(w)`, pointing uphill (steepest ascent), so taking a small step in `−∇L(w)` decreases loss locally! When functions compose (`loss(activation(linear(x)))`), the **chain rule** multiplies local derivatives outward-to-inward (`dy/dx = (dy/du)·(du/dx)`), forming the backbone of backpropagation.',
          keyConcepts: [
            'Derivative = instantaneous slope; partial derivative nudges one parameter at a time',
            'Gradient `∇L` points uphill → gradient descent steps along `−η ∇L`',
            'Chain rule multiplies local sensitivities across composed transformations',
            'Central finite-difference check: `[f(x+h) − f(x−h)] / (2h)` validates analytic gradients',
          ],
          examples: [
            {
              title: 'Analytical vs numerical gradient check on composite squared loss',
              body: 'Verifying `d/dw (a·w + b − y)² = 2·(a·w + b − y)·a` via central differences.',
              code: `def loss(w: float, x: float = 3.0, b: float = 1.0, y: float = 10.0) -> float:
    return (w * x + b - y) ** 2


def analytic_grad(w: float, x: float = 3.0, b: float = 1.0, y: float = 10.0) -> float:
    # Chain rule: dL/du * du/dw = 2*(u - y) * x
    return 2.0 * (w * x + b - y) * x


def numeric_grad(w: float, h: float = 1e-6) -> float:
    return (loss(w + h) - loss(w - h)) / (2.0 * h)


w0 = 1.5
g_ana, g_num = analytic_grad(w0), numeric_grad(w0)
print(f"Analytic: {g_ana:.8f} | Numeric: {g_num:.8f} | Diff: {abs(g_ana - g_num):.2e}")`,
              language: 'python',
              explanation:
                'Central difference cancels the first-order truncation error, matching the analytical chain-rule derivative to roughly `1e-10`.',
            },
          ],
          practiceTask:
            'Derive by hand and numerically verify the gradients of (1) `f(w) = (w² + 3)³` and (2) the sigmoid function `σ′(z) = σ(z)·(1 − σ(z))` at `z = -2, 0, 2`.',
          commonMistakes: [
            'Stepping in the direction of `+∇L` instead of `−∇L`, maximizing loss instead of minimizing it.',
            'Dropping inner derivative factors (`× x` or `× 2w`) when applying the chain rule.',
            'Using one-sided difference `(f(x+h)−f(x))/h` with too-large `h`, causing inaccurate gradient checks.',
          ],
          quickRevision: [
            'Which direction does `∇L(w)` point, and why do we subtract it during training?',
            'What is the derivative of sigmoid `σ(z)` expressed in terms of `σ(z)`?',
            'How does central finite differencing verify a hand-derived gradient?',
          ],
          completionTask:
            'Confirm relative error `< 1e-8` between analytical and numeric derivatives for both practice functions.',
        },
        {
          id: 'lp-s04-d32',
          orderIndex: 4,
          dayNumber: 32,
          title: 'Probability Basics, Conditional Probability & Bayes’ Theorem',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Compute conditional probabilities and apply Bayes’ theorem accurately, avoiding the classic base-rate fallacy in rare-event detection.',
          explanation:
            'ML predictions live in probability space because real-world data is noisy and incomplete. Conditional probability `P(A | B) = P(A ∩ B) / P(B)` narrows the universe strictly to events where `B` occurred. **Bayes’ theorem** flips conditioning direction: `P(A | B) = [P(B | A) · P(A)] / P(B)`. This powers both Naive Bayes classifiers and medical/fraud reasoning: even a 99%-sensitive, 99%-specific test produces mostly *false positives* when the disease affects only 0.1% of the population (the base-rate fallacy), because the huge healthy population overwhelms rare true cases!',
          keyConcepts: [
            'Conditional probability `P(A|B) = P(A∩B)/P(B)` (watch `P(A|B) ≠ P(B|A)`!)',
            'Bayes’ rule: posterior ∝ likelihood × prior, normalized by evidence `P(B)`',
            'Law of total probability: `P(B) = P(B|A)P(A) + P(B|¬A)P(¬A)`',
            'Base-rate fallacy explains low precision on rare fraud/disease classes',
          ],
          examples: [
            {
              title: 'Exact Bayes calculation for a rare-disease diagnostic test',
              body: 'Proving why a 99%-accurate test still yields only ~9% posterior probability at 0.1% prevalence.',
              code: `def bayes_posterior(prior: float, sensitivity: float, false_positive_rate: float) -> float:
    evidence = sensitivity * prior + false_positive_rate * (1.0 - prior)
    return (sensitivity * prior) / evidence


p_disease_given_pos = bayes_posterior(prior=0.001, sensitivity=0.99, false_positive_rate=0.01)
print(f"P(disease | positive test) = {p_disease_given_pos * 100:.2f}%")`,
              language: 'python',
              explanation:
                'Out of 10,000 people: ~10 truly have the disease (all 10 test positive), while ~99 healthy people falsely trigger positive (`1% × 9,990`), so only `10 / 109 ≈ 9%` are truly sick!',
            },
          ],
          practiceTask:
            'Recompute the posterior above for priors `0.001`, `0.01`, `0.10`, and `0.50`, verify numerically via a 100,000-trial NumPy simulation, and solve 10 questions from Launchpad’s `Probability` aptitude topic.',
          commonMistakes: [
            'Confusing `P(positive | disease)` (recall/sensitivity) with `P(disease | positive)` (precision/posterior).',
            'Ignoring the prior base rate `P(A)` when interpreting rare fraud or medical alerts.',
            'Forgetting to add the false-positive term `P(B|¬A)P(¬A)` in the denominator.',
          ],
          quickRevision: [
            'Write Bayes’ theorem and name each of its four terms (posterior, likelihood, prior, evidence).',
            'Why does a 99%-specific test still generate many false positives on a 0.1% rare class?',
            'What condition defines two statistically independent events `A` and `B`?',
          ],
          completionTask:
            'Verify your simulation matches analytical Bayes within 0.5% and complete 10 `Probability` practice questions.',
          resources: [
            {
              type: 'aptitude',
              label: 'Probability',
              refId: 'Probability',
              note: 'Drill 10 conditional probability and Bayes word problems.',
            },
          ],
        },
        {
          id: 'lp-s04-d33',
          orderIndex: 5,
          dayNumber: 33,
          title: 'Random Variables, Expectation, Variance & Covariance Matrices',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Compute expectation, variance, standard deviation, covariance, and correlation matrices accurately, and recognize how scaling affects variance.',
          explanation:
            'Expectation `E[X]` represents the probability-weighted long-run center of a random variable, while variance `Var(X) = E[(X − μ)²]` measures expected squared spread around that center. Linearity of expectation holds universally (`E[aX + bY] = aE[X] + bE[Y]`), even when `X` and `Y` are dependent! Variance scales quadratically (`Var(aX + b) = a² Var(X)`), and for correlated sums, `Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y)`. Packing pairwise covariances into a symmetric matrix `Σ` summarizes spread and linear co-movement across all features at once—the exact input to PCA and multivariate Gaussians.',
          keyConcepts: [
            'Linearity: `E[aX + bY] = aE[X] + bE[Y]` (always holds, dependent or not)',
            'Variance scaling: `Var(aX + b) = a² Var(X)` (shifts `b` change mean, not spread)',
            'Covariance `Cov(X, Y) = E[(X−μₓ)(Y−μᵧ)]` depends on units; correlation normalizes it to `[−1, 1]`',
            'Sample covariance divides by `n − 1` (Bessel’s correction) for unbiased variance estimation',
          ],
          examples: [
            {
              title: 'Expectation, variance identities, and `np.cov`',
              body: 'Verifying `Var(2X + 5) = 4·Var(X)` and building a sample covariance matrix.',
              code: `import numpy as np

rng = np.random.default_rng(1)
x = rng.normal(10, 3, size=5000)
y = 2.0 * x + rng.normal(0, 1, size=5000)
scaled = 2.0 * x + 5.0

print("Var(X):", round(float(np.var(x, ddof=1)), 2), "| Var(2X+5):", round(float(np.var(scaled, ddof=1)), 2))
cov_mat = np.cov(np.vstack([x, y]))  # default rowvar=True, ddof=1
corr_mat = np.corrcoef(x, y)
print("Cov matrix:\\n", np.round(cov_mat, 2))
print("Corr(X, Y):", round(float(corr_mat[0, 1]), 4))`,
              language: 'python',
              explanation:
                'Notice `np.cov` defaults to `rowvar=True` (each *row* is a variable) — if you pass an ML table shaped `(n_samples, n_features)`, pass `rowvar=False`!',
            },
          ],
          practiceTask:
            'Simulate two correlated coin/normal variables, verify `Var(X + Y) ≈ Var(X) + Var(Y) + 2Cov(X, Y)` numerically, and complete 10 mixed questions from Launchpad’s `Probability` topic.',
          commonMistakes: [
            'Calling `np.cov(X)` on an `(n_samples, n_features)` table without `rowvar=False`, creating a huge `(n_samples, n_samples)` matrix!',
            'Assuming `Var(aX) = a·Var(X)` instead of `a²·Var(X)`.',
            'Assuming zero covariance implies statistical independence (only true for jointly Gaussian variables).',
          ],
          quickRevision: [
            'Why does `Var(3X + 10)` equal `9·Var(X)` rather than `3·Var(X) + 10`?',
            'What flag must you pass to `np.cov(X)` when `X` has shape `(n_samples, n_features)`?',
            'How does correlation differ from covariance regarding units?',
          ],
          completionTask:
            'Confirm your `Var(X + Y)` simulation matches the formula to within sampling noise and finish the `Probability` drill.',
          resources: [
            {
              type: 'aptitude',
              label: 'Probability',
              refId: 'Probability',
              note: 'Complete 10 expected-value and combinatorics questions.',
            },
          ],
        },
        {
          id: 'lp-s04-d34',
          orderIndex: 6,
          dayNumber: 34,
          title: 'Core Distributions: Bernoulli, Binomial, Gaussian & Central Limit Theorem',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Match ML targets and assumptions to Bernoulli, Binomial, and Gaussian distributions, and observe the Central Limit Theorem (CLT) empirically.',
          explanation:
            'Understanding three distributions covers a huge fraction of classical ML. **Bernoulli(`p`)** models a single binary trial (`0`/`1`, click or churn)—binary classification targets and logistic regression! **Binomial(`n, p`)** counts successes across `n` independent Bernoulli trials. **Gaussian / Normal(`μ, σ²`)** gives the familiar bell curve used in linear regression noise assumptions, z-scores, and Gaussian Naive Bayes. The **Central Limit Theorem (CLT)** explains why Gaussians appear everywhere: averages of `n` independent, identically distributed samples approach a Normal curve centered at `μ` with standard error `σ / √n`, even when the underlying data is strongly skewed!',
          keyConcepts: [
            'Bernoulli(`p`): mean `p`, variance `p(1−p)` (single binary outcome)',
            'Binomial(`n, p`): mean `np`, variance `np(1−p)` (`n` independent coin flips)',
            'Gaussian(`μ, σ²`): 68–95–99.7% rule within ±1, ±2, ±3 standard deviations',
            'CLT: sample mean std shrinks like `σ / √n` (4× more data halves standard error!)',
          ],
          examples: [
            {
              title: 'Empirically demonstrating the Central Limit Theorem on skewed data',
              body: 'Watching exponential sample means tighten into a bell curve as `n` grows.',
              code: `import numpy as np

rng = np.random.default_rng(42)
pop_scale = 10.0  # Exponential(mean=10, std=10)
for n in (1, 10, 40, 160):
    sample_means = rng.exponential(scale=pop_scale, size=(5000, n)).mean(axis=1)
    theory_se = pop_scale / np.sqrt(n)
    print(f"n={n:3d} | emp_mean={sample_means.mean():.2f} | emp_SE={sample_means.std():.2f} | theory_SE={theory_se:.2f}")`,
              language: 'python',
              explanation:
                'Quadrupling sample size from `n=10` to `n=40` cuts the standard error of the mean right in half (`3.16 → 1.58`), demonstrating `1 / √n` convergence empirically.',
            },
          ],
          practiceTask:
            'Plot histograms of sample means for `n = 1, 5, 30` drawn from a skewed exponential distribution, plus verify empirical Bernoulli variance equals `p(1 − p)` for `p = 0.2, 0.5, 0.8`.',
          commonMistakes: [
            'Assuming every raw feature in a real dataset must be Gaussian before using trees or logistic regression.',
            'Thinking doubling dataset size halves standard error (it actually requires **4×** the sample size).',
            'Confusing standard deviation `σ` (spread of individual points) with standard error `σ/√n` (spread of the sample mean).',
          ],
          quickRevision: [
            'What are the mean and variance of a Bernoulli(`p`) variable?',
            'By what factor must you increase `n` to cut the standard error of a mean in half?',
            'How does the CLT explain Gaussian behavior in averaged metrics?',
          ],
          completionTask:
            'Verify your simulation table shows `emp_SE ≈ σ/√n` across all four sample sizes and inspect the saved CLT histogram.',
        },
        {
          id: 'lp-s04-d35',
          orderIndex: 7,
          dayNumber: 35,
          title: 'Generalization, Bias–Variance Tradeoff & Underfitting vs Overfitting',
          lessonType: 'LESSON',
          estimatedMinutes: 70,
          objective:
            'Decompose expected prediction error into Bias², Variance, and irreducible noise, and diagnose underfitting vs overfitting directly from train/validation curves.',
          explanation:
            'The ultimate goal of ML is **generalization**—performing reliably on unseen data, not memorizing the training set. For squared error, expected test error decomposes cleanly as `E[(y − f̂(x))²] = Bias² + Variance + σ²`. **High bias (underfitting)** happens when a model is too rigid (e.g., fitting a straight line to a sharp curve), yielding *both* poor train error and poor validation error. **High variance (overfitting)** happens when a model memorizes training noise (e.g., a degree-15 polynomial on 20 points), yielding tiny train error but terrible validation error! **Irreducible noise `σ²`** caps the best error achievable by any model.',
          keyConcepts: [
            'Bias–variance decomposition: `Expected Error = Bias² + Variance + Irreducible Noise (σ²)`',
            'Underfitting (high bias): high train error AND high val error → add capacity/features',
            'Overfitting (high variance): low train error, high val error gap → more data, regularization, simpler model',
            'Learning curves and validation complexity curves diagnose which fix works',
          ],
          examples: [
            {
              title: 'Polynomial regression bias–variance experiment in NumPy/scikit-learn',
              body: 'Observing train MSE drop toward 0 while validation MSE explodes past degree 4.',
              code: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
from sklearn.preprocessing import PolynomialFeatures
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(42)
X = rng.uniform(-3, 3, size=(60, 1))
y = np.sin(X[:, 0]) + rng.normal(0, 0.25, size=60)
X_tr, y_tr = X[:30], y[:30]
X_va, y_va = X[30:], y[30:]

for deg in (1, 3, 5, 12):
    model = make_pipeline(PolynomialFeatures(deg), LinearRegression())
    model.fit(X_tr, y_tr)
    tr_mse = mean_squared_error(y_tr, model.predict(X_tr))
    va_mse = mean_squared_error(y_va, model.predict(X_va))
    print(f"deg={deg:2d} | train_mse={tr_mse:.4f} | val_mse={va_mse:.4f}")`,
              language: 'python',
              explanation:
                'Degree 1 underfits (both MSEs high), degree 3–5 matches the smooth sine curve well, and degree 12 overfits wildly (tiny train MSE, huge validation MSE).',
            },
          ],
          practiceTask:
            'Extend the snippet above to average train/val MSE over 20 random seeds, plot complexity vs error, and answer 10 questions from Launchpad’s `AI/ML Foundations (91–100)` topic.',
          commonMistakes: [
            'Adding more training rows to fix *high bias* (underfitting) — more data helps variance, not an overly rigid hypothesis class.',
            'Picking the degree or hyperparameter with the lowest *training* MSE instead of validation MSE.',
            'Forgetting irreducible noise `σ²` exists and chasing 0.000 error on noisy real-world data.',
          ],
          quickRevision: [
            'What pattern in `(train_error, val_error)` diagnoses high bias vs high variance?',
            'List two remedies for overfitting (high variance) and two for underfitting (high bias).',
            'Why does adding data rarely rescue an underfitting model?',
          ],
          completionTask:
            'Confirm your plotted U-shaped validation curve clearly separates underfitting, sweet spot, and overfitting zones.',
          resources: [
            {
              type: 'aptitude',
              label: 'AI/ML Foundations (91–100)',
              refId: 'AI/ML Foundations (91–100)',
              note: 'Complete 10 questions reviewing generalization and bias–variance.',
            },
          ],
        },
      ],
    },
    {
      id: 'mod-s04-06',
      orderIndex: 6,
      title: 'Linear Regression',
      dayRange: 'Days 36–42',
      summary:
        'Derive and implement linear regression from scratch via both Normal Equation and gradient descent, evaluate with MSE/RMSE/MAE/R², handle multicollinearity, and regularize with L1/L2.',
      estimatedMinutes: 455,
      assessmentNote:
        'Verify your from-scratch gradient descent matches scikit-learn’s `LinearRegression` coefficients within `1e-3`.',
      lessons: [
        {
          id: 'lp-s04-d36',
          orderIndex: 1,
          dayNumber: 36,
          title: 'Simple Linear Regression: Hypothesis, Residuals & Geometric Meaning',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Interpret slope `w`, intercept `b`, and residuals `rᵢ = yᵢ − ŷᵢ` geometrically, and check key linear-regression assumptions.',
          explanation:
            'Simple linear regression fits the straight line `ŷ = w·x + b` minimizing squared vertical distances between observed points `yᵢ` and predicted points `ŷᵢ`. Each difference `rᵢ = yᵢ − ŷᵢ` is called a **residual**; plotting residuals against predicted values (`ŷ`) is your best diagnostic! A healthy linear fit scatters residuals symmetrically like shapeless random noise centered around zero. Curved U-shapes warn of nonlinearity, while funnel shapes (widening spread) warn of heteroscedasticity—non-constant error variance.',
          keyConcepts: [
            'Hypothesis `ŷ = w·x + b`; slope `w` = expected change in `y` per +1 unit of `x`',
            'Residual `rᵢ = yᵢ − ŷᵢ` measures vertical error (not perpendicular distance)',
            'Residual plot diagnostics catch nonlinearity and heteroscedasticity immediately',
            'Core assumptions for valid inference: linearity, independent errors, constant variance',
          ],
          examples: [
            {
              title: 'Exact 1D least-squares slope, intercept, and residuals',
              body: 'Computing `w = Cov(x, y) / Var(x)` and `b = ȳ − w·x̄` directly in NumPy.',
              code: `import numpy as np

x = np.array([1.0, 2.0, 3.0, 4.0, 5.0])
y = np.array([2.8, 5.1, 6.9, 9.2, 11.0])

x_mean, y_mean = x.mean(), y.mean()
w = np.sum((x - x_mean) * (y - y_mean)) / np.sum((x - x_mean) ** 2)
b = y_mean - w * x_mean
residuals = y - (w * x + b)

print(f"w={w:.4f}, b={b:.4f}, sum(residuals)={residuals.sum():.2e}")`,
              language: 'python',
              explanation:
                'With an intercept term included, the least-squares residuals always sum exactly to zero (up to float rounding) and the fitted line passes through `(x̄, ȳ)`.',
            },
          ],
          practiceTask:
            'Fit the closed-form 1D formula on synthetic linear data plus a second curved quadratic dataset (`y = x²`), and compare residual sums and residual patterns.',
          commonMistakes: [
            'Interpreting regression slope `w` casually as causal effect without controlling confounders.',
            'Extrapolating linear predictions far outside the observed training range of `x`.',
            'Omitting the intercept term `b` blindly, forcing the line through `(0, 0)`.',
          ],
          quickRevision: [
            'What does a U-shaped residual plot tell you about a linear fit?',
            'What exact point `(x, y)` does every OLS line with an intercept pass through?',
            'Why is vertical residual error used instead of horizontal error in standard regression?',
          ],
          completionTask:
            'Verify `sum(residuals) ≈ 0` on the linear dataset and write one sentence diagnosing the quadratic residual plot.',
        },
        {
          id: 'lp-s04-d37',
          orderIndex: 2,
          dayNumber: 37,
          title: 'Loss Functions: MSE, RMSE, MAE & R² Explained',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Choose between MSE, RMSE, MAE, and R² based on outlier sensitivity, unit interpretability, and baseline comparison—and know why R² can be negative!',
          explanation:
            'Different regression metrics penalize errors differently. **MAE** = `(1/n) Σ |yᵢ − ŷᵢ|` treats every error linearly in target units and resists outliers. **MSE** = `(1/n) Σ (yᵢ − ŷᵢ)²` squares errors, penalizing large misses heavily (and staying smooth/differentiable everywhere); **RMSE** = `√MSE` brings units back to the original target scale. **R²** = `1 − (SS_res / SS_tot)` measures how much variance your model beats a constant mean baseline (`SS_tot = Σ(yᵢ − ȳ)²`). On *test* data, a terrible model can perform worse than predicting the mean, producing a **negative R²**!',
          keyConcepts: [
            'MAE (robust, linear penalty) vs MSE/RMSE (outlier-sensitive, smooth gradient)',
            'RMSE shares original target units (`₹`, minutes, degrees)',
            'R² = `1 − SS_res / SS_tot`: `1.0` perfect, `0.0` matches mean, `< 0` worse than mean!',
            'Adjusted R² penalizes adding useless predictors that always nudge raw R² up on train',
          ],
          examples: [
            {
              title: 'Computing MAE, MSE, RMSE, and R² from scratch',
              body: 'Showing how one big outlier widens the gap between RMSE and MAE.',
              code: `import numpy as np


def regression_metrics(y_true: np.ndarray, y_pred: np.ndarray) -> dict[str, float]:
    err = y_true - y_pred
    mae = float(np.mean(np.abs(err)))
    mse = float(np.mean(err ** 2))
    rmse = float(np.sqrt(mse))
    ss_res = float(np.sum(err ** 2))
    ss_tot = float(np.sum((y_true - np.mean(y_true)) ** 2))
    r2 = 1.0 - (ss_res / ss_tot)
    return {"MAE": round(mae, 3), "MSE": round(mse, 3), "RMSE": round(rmse, 3), "R2": round(r2, 4)}


y_t = np.array([10.0, 12.0, 14.0, 16.0, 18.0])
y_p_outlier = np.array([10.2, 11.8, 14.1, 15.9, 28.0])
y_p_terrible = np.array([30.0, 30.0, 30.0, 30.0, 30.0])
print("With 1 big miss:", regression_metrics(y_t, y_p_outlier))
print("Terrible (neg R2):", regression_metrics(y_t, y_p_terrible))`,
              language: 'python',
              explanation:
                'One error of `10` lifts MAE to `2.12`, yet lifts RMSE all the way to `4.48` because squaring magnifies big misses disproportionately.',
            },
          ],
          practiceTask:
            'Compare `regression_metrics` against `sklearn.metrics` functions on three prediction arrays: near-perfect, single-outlier, and worse-than-mean (confirming negative R²).',
          commonMistakes: [
            'Thinking R² is always bounded between `0` and `1` (it can go arbitrarily negative on held-out test sets!).',
            'Assuming R² alone proves a good model—adding pure random noise columns always weakly raises *training* R².',
            'Comparing RMSE values across datasets whose targets have totally different scales or units.',
          ],
          quickRevision: [
            'When is MAE preferred over RMSE as a business evaluation metric?',
            'When does R² become negative?',
            'Why does `RMSE >= MAE` always hold mathematically?',
          ],
          completionTask:
            'Verify exact numerical agreement with `mean_absolute_error`, `root_mean_squared_error`, and `r2_score` in scikit-learn.',
        },
        {
          id: 'lp-s04-d38',
          orderIndex: 3,
          dayNumber: 38,
          title: 'Ordinary Least Squares (Closed-Form Normal Equation) & Limits',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Derive the matrix Normal Equation `(XᵀX)w = Xᵀy`, add the intercept column cleanly, and recognize its `O(d³)` and singularity limits.',
          explanation:
            'For linear regression with `n` samples and `d` features (prepend a column of `1`s to absorb bias `b`), minimizing `||Xw − y||₂²` sets the gradient `2Xᵀ(Xw − y) = 0`, producing the Normal Equation `XᵀX w = Xᵀy`—solved directly without tuning a learning rate! However, inverting `XᵀX` takes roughly `O(d³)` time (painful once `d > 10,000`) and fails if features are perfectly collinear (singular `XᵀX`). In practice, libraries use QR/SVD via `np.linalg.lstsq`, which stays accurate even for rank-deficient matrices, or switch to iterative gradient descent for massive `d`.',
          keyConcepts: [
            'Design matrix `X_b = [1, X]` absorbs intercept `b` as weight `w₀`',
            'Normal Equation: `(XᵀX) w = Xᵀy` (solve with `lstsq` or `solve`, avoid raw `inv`)',
            'No learning rate or iteration count needed, yet `O(d³)` runtime in feature count `d`',
            'Collinearity makes `XᵀX` non-invertible (solved gracefully by SVD/ridge)',
          ],
          examples: [
            {
              title: 'Closed-form OLS using `np.linalg.lstsq` vs `solve`',
              body: 'Recovering true weights cleanly with an explicit column of ones.',
              code: `import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(size=(200, 3))
true_w = np.array([4.0, -2.5, 1.2])
true_b = 7.0
y = X @ true_w + true_b + rng.normal(0, 0.3, size=200)

X_b = np.column_stack([np.ones(len(X)), X])
theta_solve = np.linalg.solve(X_b.T @ X_b, X_b.T @ y)
theta_lstsq, *_ = np.linalg.lstsq(X_b, y, rcond=None)

print("True [b, w]:", [true_b, *true_w])
print("OLS solve  :", np.round(theta_solve, 3))
print("OLS lstsq  :", np.round(theta_lstsq, 3))`,
              language: 'python',
              explanation:
                'Both agree closely with `[7.0, 4.0, -2.5, 1.2]`, and `lstsq` handles collinear features gracefully via SVD where `solve` raises `LinAlgError`.',
            },
          ],
          practiceTask:
            'Add a redundant column `col4 = col1 + col2` to `X`, observe `np.linalg.inv` fail or blow up, and confirm `np.linalg.lstsq` still produces stable low-residual predictions.',
          commonMistakes: [
            'Forgetting to prepend the column of `1`s, silently forcing intercept `b = 0`.',
            'Calling `np.linalg.inv(X.T @ X) @ X.T @ y` directly on collinear or unscaled data.',
            'Expecting closed-form Normal Equation to scale smoothly to 500,000 text TF-IDF features.',
          ],
          quickRevision: [
            'Why do we append a column of `1`s to the feature matrix `X`?',
            'What computational bottleneck limits the Normal Equation when `d` is huge?',
            'Why is `np.linalg.lstsq` safer than `np.linalg.inv(X.T @ X)`?',
          ],
          completionTask:
            'Record the error triggered by duplicating/summing a column in `solve`, and verify `lstsq` predictions match `LinearRegression`.',
        },
        {
          id: 'lp-s04-d39',
          orderIndex: 4,
          dayNumber: 39,
          title: 'Gradient Descent from Scratch: Learning Rate & Convergence',
          lessonType: 'LESSON',
          estimatedMinutes: 70,
          objective:
            'Implement batch gradient descent for linear regression in vectorized NumPy and diagnose too-small vs too-large learning rates from loss curves.',
          explanation:
            'For MSE loss `L(w, b) = (1/n) Σ (ŷᵢ − yᵢ)²` with `ŷ = Xw + b`, the gradients are wonderfully crisp: `∂L/∂w = (2/n) Xᵀ(ŷ − y)` and `∂L/∂b = (2/n) Σ (ŷ − y)`. Each iteration updates `w ← w − η·∂L/∂w` and `b ← b − η·∂L/∂b`. The learning rate `η` controls step size: too tiny crawls slowly across thousands of steps; too large overshoots the valley and *diverges* toward `inf`/`NaN`! Standardizing features first transforms elongated elliptical loss bowls into nearly circular contours, letting gradient descent converge orders of magnitude faster.',
          keyConcepts: [
            'MSE gradients: `dw = (2/n) Xᵀ(Xw + b − y)`, `db = (2/n) sum(Xw + b − y)`',
            'Update rule: `w ← w − η·dw`, `b ← b − η·db` simultaneously',
            'Feature scaling accelerates convergence drastically on unequal-unit features',
            'Check monotonic loss decrease to catch exploding `η` immediately',
          ],
          examples: [
            {
              title: 'Vectorized batch gradient descent from scratch',
              body: 'Converging smoothly on scaled synthetic data and verifying against closed-form OLS.',
              code: `import numpy as np


def fit_gd(X: np.ndarray, y: np.ndarray, lr: float = 0.05, epochs: int = 400) -> tuple[np.ndarray, float, list[float]]:
    n, d = X.shape
    w = np.zeros(d)
    b = 0.0
    losses: list[float] = []
    for _ in range(epochs):
        err = (X @ w + b) - y
        losses.append(float(np.mean(err ** 2)))
        dw = (2.0 / n) * (X.T @ err)
        db = (2.0 / n) * float(np.sum(err))
        w -= lr * dw
        b -= lr * db
    return w, b, losses


rng = np.random.default_rng(7)
X = rng.normal(size=(300, 2))
y = X @ np.array([3.5, -1.8]) + 4.2 + rng.normal(0, 0.2, size=300)
w, b, hist = fit_gd(X, y)
print(f"w={np.round(w, 3)}, b={b:.3f}, loss: {hist[0]:.2f} -> {hist[-1]:.4f}")`,
              language: 'python',
              explanation:
                'Both `dw` and `db` are computed from the same `err` snapshot before updating `w` and `b`, honoring simultaneous parameter updates.',
            },
          ],
          practiceTask:
            'Run `fit_gd` with `lr = 0.001`, `0.05`, and `1.5` (and also on an unscaled copy where column 1 is multiplied by `1000`), plotting or tabulating loss trajectories to see slow crawl, smooth convergence, and divergence.',
          commonMistakes: [
            'Omitting the `1/n` factor in gradients, causing learning rates to blow up when dataset size `n` changes.',
            'Running gradient descent on raw unscaled columns (e.g., age `20–60` vs salary `30,000–200,000`).',
            'Updating `w` and recomputing `err` before updating `b` in the same step.',
          ],
          quickRevision: [
            'What happens to the MSE curve if learning rate `η` is way too large?',
            'Why does standardizing features speed up gradient descent?',
            'Write the vectorized formulas for `∂MSE/∂w` and `∂MSE/∂b`.',
          ],
          completionTask:
            'Verify your converged `fit_gd` weights match `np.linalg.lstsq` within `1e-3` on scaled features.',
        },
        {
          id: 'lp-s04-d40',
          orderIndex: 5,
          dayNumber: 40,
          title: 'Multiple Linear Regression, Feature Scaling & Multicollinearity (VIF)',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Interpret partial regression weights in multi-feature models and detect unstable correlated predictors via Variance Inflation Factor (VIF).',
          explanation:
            'In multiple linear regression `ŷ = w₁x₁ + … + wᵈxᵈ + b`, each weight `wⱼ` describes the expected change in `y` for a +1 unit change in `xⱼ` **holding all other features constant**. Raw coefficients cannot rank feature importance directly unless features share the same scale (standardizing lets `|wⱼ|` compare 1-std effects). When two features move nearly identically (say `height_cm` and `height_inches`), **multicollinearity** explodes coefficient variance: signs can even flip wildly across small data samples! Measuring `VIFⱼ = 1 / (1 − Rⱼ²)` (regressing feature `j` on the other features) exposes redundant predictors (`VIF > 5–10`).',
          keyConcepts: [
            'Ceteris paribus interpretation: "holding other features constant"',
            'Standardizing features makes coefficient magnitudes comparable',
            'Multicollinearity hurts coefficient *stability & interpretability*, not always test predictions',
            'VIF formula: `VIFⱼ = 1 / (1 − Rⱼ²)` detects redundant collinear predictors',
          ],
          examples: [
            {
              title: 'Computing Variance Inflation Factor (VIF) in 8 lines of scikit-learn',
              body: 'Watching `VIF` skyrocket when a noisy duplicate feature is added.',
              code: `import numpy as np
from sklearn.linear_model import LinearRegression

rng = np.random.default_rng(42)
x1 = rng.normal(size=300)
x2 = rng.normal(size=300)
x3 = x1 * 0.99 + rng.normal(0, 0.05, size=300)  # nearly identical to x1!
X = np.column_stack([x1, x2, x3])

for j in range(X.shape[1]):
    others = np.delete(X, j, axis=1)
    r2_j = LinearRegression().fit(others, X[:, j]).score(others, X[:, j])
    vif = np.inf if r2_j >= 1.0 else 1.0 / (1.0 - r2_j)
    print(f"Feature x{j + 1}: R2_j={r2_j:.4f} | VIF={vif:.1f}")`,
              language: 'python',
              explanation:
                '`x2` is independent (`VIF ≈ 1.0`), while `x1` and `x3` explode above `VIF > 100` because either predicts the other almost perfectly.',
            },
          ],
          practiceTask:
            'Include all `k` one-hot columns *with* an intercept (the dummy-variable trap), observe extreme collinearity, then fix it with `drop="first"` (for unregularized OLS) or L2 regularization.',
          commonMistakes: [
            'Reading raw unscaled weights as importance scores (e.g., concluding `bedrooms` matters 1000× more than `sq_ft`).',
            'Using `OneHotEncoder()` with all categories + unregularized OLS intercept without noting perfect collinearity.',
            'Dropping collinear features blindly without checking whether Ridge regression preserves predictive power better.',
          ],
          quickRevision: [
            'What does `VIF = 10` imply about `Rⱼ²`?',
            'Why does multicollinearity cause regression weights to flip signs between bootstrap samples?',
            'Why must you standardize features before comparing linear weights?',
          ],
          completionTask:
            'Confirm your VIF script reports `~1.0` for independent noise features and `> 50` for the near-duplicate pair.',
        },
        {
          id: 'lp-s04-d41',
          orderIndex: 6,
          dayNumber: 41,
          title: 'Regularization: Ridge (L2), Lasso (L1) & Elastic Net Intuition',
          lessonType: 'LESSON',
          estimatedMinutes: 70,
          objective:
            'Explain how adding L2 (`α Σwⱼ²`), L1 (`α Σ|wⱼ|`), or combined Elastic Net penalties reduces overfitting and shrinks weights differently.',
          explanation:
            'When features are numerous or collinear, ordinary least squares chases noise by assigning huge canceling weights. **Regularization** adds a penalty term proportional to `α` (often written `λ` in textbooks): **Ridge (L2)** minimizes `MSE + α Σwⱼ²`, shrinking weights smoothly toward zero (never exactly zero) and stabilizing collinear groups. **Lasso (L1)** minimizes `MSE + α Σ|wⱼ|`; its diamond-shaped constraint corners intersect error contours right on coordinate axes, driving irrelevant weights to **exact zero** (built-in feature selection!). **Elastic Net** mixes both (`L1 + L2`). Crucially: *never penalize the intercept `b`*, and *always standardize features first* so penalties treat every unit fairly!',
          keyConcepts: [
            'Ridge (L2): smooth shrinkage, ideal for correlated dense features',
            'Lasso (L1): sparse exact-zero weights, performs embedded feature selection',
            'Elastic Net blends L1 + L2 when many features are both sparse and correlated',
            'Always standardize features inside a `Pipeline` before Ridge/Lasso; never penalize intercept `b`',
          ],
          examples: [
            {
              title: 'Comparing OLS, Ridge, and Lasso on sparse + noisy features',
              body: 'Watching Lasso zero out pure-noise columns while Ridge shrinks them smoothly.',
              code: `import numpy as np
from sklearn.linear_model import Lasso, LinearRegression, Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(42)
X = rng.normal(size=(120, 8))
true_w = np.array([5.0, -3.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0])
y = X @ true_w + rng.normal(0, 1.0, size=120)

for name, est in [
    ("OLS", LinearRegression()),
    ("Ridge(10)", Ridge(alpha=10.0)),
    ("Lasso(0.3)", Lasso(alpha=0.3)),
]:
    pipe = make_pipeline(StandardScaler(), est).fit(X, y)
    coefs = pipe[-1].coef_
    zeros = int(np.sum(np.isclose(coefs, 0.0)))
    print(f"{name:11} | zeros={zeros} | coefs={np.round(coefs, 2)}")`,
              language: 'python',
              explanation:
                'Only Lasso zeroes out the six irrelevant noise features cleanly, whereas Ridge shrinks all eight weights smoothly without dropping any.',
            },
          ],
          practiceTask:
            'Sweep `alpha` across `np.logspace(-3, 3, 25)` for both Ridge and Lasso using 5-fold CV, recording the number of zero coefficients in Lasso and the best validation RMSE for each model.',
          commonMistakes: [
            'Running Ridge or Lasso on raw unscaled features (a feature measured in millimeters gets crushed differently from kilometers!).',
            'Selecting `alpha` by checking training error instead of cross-validation (which always picks `alpha = 0`!).',
            'Regularizing the intercept `b` toward zero when targets average `500,000`.',
          ],
          quickRevision: [
            'Why does Lasso produce exact-zero weights while Ridge shrinks weights smoothly?',
            'Why is feature scaling mandatory before Ridge, Lasso, or Elastic Net?',
            'What happens to a regularized model as `α → ∞`?',
          ],
          completionTask:
            'Log your `alpha` sweep showing best CV RMSE and verify how many true noise features Lasso zeroes out.',
        },
        {
          id: 'lp-s04-d42',
          orderIndex: 7,
          dayNumber: 42,
          title: 'Linear Regression Practice: End-to-End Housing Price Baseline',
          lessonType: 'PRACTICE',
          estimatedMinutes: 70,
          objective:
            'Combine splitting, `StandardScaler` inside a `Pipeline`, target log-transform comparison, OLS/Ridge/Lasso CV, and residual inspection in one clean baseline.',
          explanation:
            'Today consolidates Weeks 1–6 into a disciplined regression benchmark. You will split data *first*, keep a `DummyRegressor(strategy="mean")` baseline, fit `StandardScaler → Ridge/Lasso` strictly inside `Pipeline` objects, test whether predicting `log1p(price)` stabilizes right-skewed residuals (converting predictions back with `expm1` before scoring RMSE in real currency units!), and inspect your largest five absolute errors to discover what missing signal caused them.',
          keyConcepts: [
            'Always benchmark against `DummyRegressor` first',
            'Wrap preprocessing + estimator in `sklearn.pipeline.Pipeline`',
            '`TransformedTargetRegressor` or `log1p`/`expm1` evaluated back in original units',
            'Error analysis: inspect top-5 largest residuals to hypothesize new features',
          ],
          examples: [
            {
              title: 'Leak-free regression comparison harness with synthetic housing data',
              body: 'Comparing Dummy, OLS, and RidgeCV inside clean pipelines.',
              code: `import numpy as np
from sklearn.dummy import DummyRegressor
from sklearn.linear_model import LinearRegression, RidgeCV
from sklearn.metrics import root_mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(42)
n = 400
area = rng.normal(1400, 350, size=n)
rooms = rng.integers(1, 5, size=n)
noise_col = rng.normal(size=n)
X = np.column_stack([area, rooms, area * 0.99 + rng.normal(0, 20, size=n), noise_col])
y = 0.04 * area + 8.0 * rooms + rng.normal(0, 5.0, size=n)

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
models = {
    "DummyMean": DummyRegressor(strategy="mean"),
    "OLS": make_pipeline(StandardScaler(), LinearRegression()),
    "RidgeCV": make_pipeline(StandardScaler(), RidgeCV(alphas=np.logspace(-2, 3, 20))),
}
for name, pipe in models.items():
    pipe.fit(X_tr, y_tr)
    rmse = root_mean_squared_error(y_te, pipe.predict(X_te))
    print(f"{name:10} | Test RMSE: {rmse:.3f}")`,
              language: 'python',
              explanation:
                'Every scaler fits solely on `X_tr` inside `.fit()`, and `RidgeCV` selects its penalty via internal cross-validation without ever touching `X_te`.',
            },
          ],
          practiceTask:
            'Extend this harness with `LassoCV`, an optional `log1p`/`expm1` target wrapper (scoring in original target units!), and print the top-5 worst validation residuals alongside their input features.',
          commonMistakes: [
            'Reporting RMSE of `log1p(y)` predictions directly against raw `y` metrics without applying `expm1`.',
            'Calling `StandardScaler().fit_transform(X)` before `train_test_split`.',
            'Skipping the `DummyRegressor` baseline, leaving no proof the model adds value.',
          ],
          quickRevision: [
            'Why must `expm1` be applied before computing business RMSE on a `log1p`-trained model?',
            'What advantage does `RidgeCV` inside a `Pipeline` offer over manual loops?',
            'What can inspecting the 5 largest residuals reveal?',
          ],
          completionTask:
            'Record test RMSE and R² for Dummy, OLS, RidgeCV, and LassoCV plus 2 feature hypotheses drawn from your worst 5 residuals.',
        },
      ],
    },
    {
      id: 'mod-s04-07',
      orderIndex: 7,
      title: 'Logistic Regression & Classification',
      dayRange: 'Days 43–49',
      summary:
        'Transition from regression to probabilistic classification: sigmoid, log loss, decision thresholds, softmax, confusion matrix, Precision/Recall/F1, and ROC vs PR curves.',
      estimatedMinutes: 460,
      assessmentNote:
        'Justify your chosen classification threshold using business FP/FN costs instead of defaulting blindly to `0.5`.',
      lessons: [
        {
          id: 'lp-s04-d43',
          orderIndex: 1,
          dayNumber: 43,
          title: 'Why Linear Regression Fails for Classification & the Sigmoid Function',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Explain why unbounded linear regression breaks for binary `0/1` targets and map linear logits `z = w·x + b` into valid probabilities `(0, 1)` via sigmoid.',
          explanation:
            'Fitting a straight line to `0/1` labels produces nonsense probabilities below `0` or above `1`, and a single far-away confident example tilts the slope dramatically—shifting the decision boundary even for points nowhere near the edge! **Logistic regression** keeps the linear score (logit) `z = w·x + b` and squashes it smoothly through the **sigmoid** function `σ(z) = 1 / (1 + e⁻ᶻ)`. At `z = 0`, `σ(0) = 0.5`; as `z → +∞`, `σ(z) → 1`; as `z → −∞`, `σ(z) → 0`. Notice the derivative identity `σ′(z) = σ(z)(1 − σ(z))`—which cancels cleanly when paired with log loss!',
          keyConcepts: [
            'Linear regression outputs unbounded scores and gets pulled heavily by far-away outliers',
            'Sigmoid `σ(z) = 1 / (1 + e⁻ᶻ)` maps `(−∞, +∞)` strictly onto `(0, 1)`',
            'Key values: `σ(0) = 0.5`, `σ(−z) = 1 − σ(z)`, max slope `0.25` at `z = 0`',
            'Logistic regression is a *classification* model despite its name',
          ],
          examples: [
            {
              title: 'Stable sigmoid function and derivative verification',
              body: 'Computing `σ(z)` and `σ′(z) = σ(z)(1 − σ(z))` without overflow on extreme logits.',
              code: `import numpy as np


def sigmoid(z: np.ndarray) -> np.ndarray:
    z_clip = np.clip(z, -500.0, 500.0)
    return 1.0 / (1.0 + np.exp(-z_clip))


logits = np.array([-10.0, -2.0, 0.0, 2.0, 10.0])
probs = sigmoid(logits)
deriv = probs * (1.0 - probs)
print("z     :", logits)
print("sig(z):", np.round(probs, 4))
print("sig'(z):", np.round(deriv, 4))`,
              language: 'python',
              explanation:
                'Observe how `σ′(z)` shrinks toward `0` at `z = ±10` (saturation), foreshadowing vanishing gradients inside deep sigmoid networks later in Week 12!',
            },
          ],
          practiceTask:
            'Plot `σ(z)` and `σ′(z)` over `[-8, 8]`, and fit a 1D `LinearRegression` vs `LogisticRegression` on binary labels with one extreme positive outlier at `x = 50` to compare both `p = 0.5` cutoff points.',
          commonMistakes: [
            'Assuming logistic regression outputs continuous targets rather than binary class probabilities.',
            'Computing `1 / (1 + np.exp(-z))` without clipping/splitting negative `z`, causing overflow warnings on large negative logits.',
            'Forgetting that `σ(z)` saturates near `0` and `1`, flattening gradients dramatically.',
          ],
          quickRevision: [
            'Give two reasons linear regression fails on binary classification tasks.',
            'What are `σ(0)` and the maximum value of `σ′(z)`?',
            'What happens to `σ(z)` as `z → −∞` and `z → +∞`?',
          ],
          completionTask:
            'Save your comparison plot proving the outlier at `x = 50` drags the linear threshold sharply while leaving logistic regression steady.',
        },
        {
          id: 'lp-s04-d44',
          orderIndex: 2,
          dayNumber: 44,
          title: 'Binary Cross-Entropy (Log Loss) & Odds / Log-Odds Intuition',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Derive why MSE is non-convex with sigmoid, compute Binary Cross-Entropy (Log Loss) accurately, and interpret logistic weights via odds ratios.',
          explanation:
            'Pairing sigmoid with squared error produces a bumpy non-convex surface riddled with flat plateaus where gradients stall. Instead, maximizing Bernoulli log-likelihood yields **Binary Cross-Entropy (Log Loss)**: `L = −(1/n) Σ [yᵢ log(pᵢ) + (1 − yᵢ) log(1 − pᵢ)]` — which IS convex for logistic regression! When the true label is `1` and the model confidently predicts `p = 0.01`, `−log(0.01) ≈ 4.6` punishes the confident wrong call steeply! Algebraically, `log(p / (1 − p)) = w·x + b`, meaning every +1 unit in `xⱼ` adds `wⱼ` to the **log-odds** (multiplying the **odds** by `e^(wⱼ)`).',
          keyConcepts: [
            'Log loss: `−[y·log(p) + (1−y)·log(1−p)]` is strictly convex with linear-in-error gradient',
            'Clean gradient: `∂L/∂w = (1/n) Xᵀ(p − y)` — identical form to linear regression!',
            'Log-odds (logit): `ln(p / (1 − p)) = w·x + b` → odds ratio per +1 unit of `xⱼ` is `exp(wⱼ)`',
            'Confident wrong predictions suffer massive logarithmic penalties',
          ],
          examples: [
            {
              title: 'Log loss computation and logistic gradient descent from scratch',
              body: 'Fitting binary logistic weights directly with vectorized NumPy.',
              code: `import numpy as np


def log_loss(y: np.ndarray, p: np.ndarray, eps: float = 1e-12) -> float:
    p_c = np.clip(p, eps, 1.0 - eps)
    return float(-np.mean(y * np.log(p_c) + (1.0 - y) * np.log(1.0 - p_c)))


def fit_logistic_gd(X: np.ndarray, y: np.ndarray, lr: float = 0.2, steps: int = 400) -> tuple[np.ndarray, float]:
    n, d = X.shape
    w, b = np.zeros(d), 0.0
    for _ in range(steps):
        z = np.clip(X @ w + b, -500.0, 500.0)
        p = 1.0 / (1.0 + np.exp(-z))
        err = p - y
        w -= lr * ((X.T @ err) / n)
        b -= lr * float(np.mean(err))
    return w, b


rng = np.random.default_rng(42)
X = rng.normal(size=(300, 2))
y = (X[:, 0] * 1.5 - X[:, 1] * 0.8 + rng.normal(0, 0.4, size=300) > 0).astype(float)
w, b = fit_logistic_gd(X, y)
probs = 1.0 / (1.0 + np.exp(-(X @ w + b)))
print("Weights:", np.round(w, 2), "bias:", round(b, 2), "log_loss:", round(log_loss(y, probs), 4))`,
              language: 'python',
              explanation:
                'Notice the ratio `w[0] / w[1] ≈ -1.87` mirrors the true generating hyperplane `1.5 / -0.8 = -1.875`, and `log_loss` shrinks smoothly every epoch.',
            },
          ],
          practiceTask:
            'Compare `log_loss([1], [0.9])`, `log_loss([1], [0.5])`, `log_loss([1], [0.01])`, and verify your `fit_logistic_gd` matches `LogisticRegression(penalty=None)` (or very large `C`) within small tolerance.',
          commonMistakes: [
            'Using MSE loss with sigmoid outputs, introducing flat saturation regions that slow convergence.',
            'Interpreting `wⱼ` directly as a constant jump in probability instead of a change in *log-odds*.',
            'Forgetting to clip `p` inside `log(p)` and getting `nan`/`inf` when `p` saturates to `0.0` or `1.0`.',
          ],
          quickRevision: [
            'Write the binary cross-entropy loss formula for a single sample `(y, p)`.',
            'What does a coefficient `wⱼ = +0.693` mean for the odds of class 1 (`exp(0.693) ≈ 2`)?',
            'Why is logistic regression’s loss `−[y log p + (1−y) log(1−p)]` convex?',
          ],
          completionTask:
            'Verify your from-scratch weights align in direction with scikit-learn’s `LogisticRegression` on the same standardized split.',
        },
        {
          id: 'lp-s04-d45',
          orderIndex: 3,
          dayNumber: 45,
          title: 'Decision Boundaries, Threshold Tuning & Probability Calibration',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Separate probability estimation from decision thresholding, tune thresholds on validation data using asymmetric error costs, and inspect calibration curves.',
          explanation:
            'Logistic regression produces a **linear decision boundary** `w·x + b = log(t / (1 − t))`, which only equals `0` at threshold `t = 0.5`. Yet `0.5` is merely a default—rarely optimal when false negatives cost 10× more than false positives (e.g., missing cancer or serious fraud)! Always separate two distinct steps: (1) train a well-calibrated probability model (evaluated with log loss or Brier score), and (2) choose the operating threshold `t` on **validation** predictions to minimize expected business cost! A model is **well-calibrated** if among all rows scored `0.70`, roughly `70%` are truly positive.',
          keyConcepts: [
            'Linear boundary `w·x + b = ln(t/(1−t))` shifts parallel as threshold `t` moves',
            'Decouple scoring (`predict_proba`) from business decision threshold `t`',
            'Asymmetric cost rule: lower `t` when False Negatives are costlier than False Positives',
            'Calibration check: reliability diagram & Brier score `(1/n) Σ (pᵢ − yᵢ)²`',
          ],
          examples: [
            {
              title: 'Cost-optimal threshold selection on validation probabilities',
              body: 'Sweeping thresholds when a missed positive costs `10` and a false alarm costs `1`.',
              code: `import numpy as np


def best_cost_threshold(y_val: np.ndarray, probs: np.ndarray, fn_cost: float = 10.0, fp_cost: float = 1.0) -> tuple[float, float]:
    best_t, best_cost = 0.5, float("inf")
    for t in np.linspace(0.05, 0.95, 91):
        preds = (probs >= t).astype(int)
        fp = int(np.sum((preds == 1) & (y_val == 0)))
        fn = int(np.sum((preds == 0) & (y_val == 1)))
        cost = fp * fp_cost + fn * fn_cost
        if cost < best_cost:
            best_t, best_cost = float(t), float(cost)
    return best_t, best_cost


y_v = np.array([0, 0, 0, 0, 0, 1, 1, 1])
p_v = np.array([0.05, 0.12, 0.25, 0.40, 0.65, 0.18, 0.55, 0.85])
print("Best (threshold, cost):", best_cost_threshold(y_v, p_v, fn_cost=10, fp_cost=1))`,
              language: 'python',
              explanation:
                'With `FN` costing `10×` more than `FP`, the optimal Bayes threshold drops near `1 / (1 + 10) ≈ 0.09–0.18` rather than staying at `0.50`.',
            },
          ],
          practiceTask:
            'Compute `brier_score_loss` and sweep thresholds `0.05..0.95` on a validation split comparing `t = 0.5` vs the cost-optimal threshold, then confirm on the untouched test set.',
          commonMistakes: [
            'Leaving threshold at `0.5` on imbalanced or asymmetric-cost problems.',
            'Tuning the threshold directly on the *test* set instead of the validation set (optimistic bias!).',
            'Treating raw tree/SVM scores as calibrated probabilities without checking a reliability curve.',
          ],
          quickRevision: [
            'If `FP` costs `$1` and `FN` costs `$9`, approximately what probability threshold breaks even (`p = FP/(FP+FN)`)?',
            'What does it mean for a classifier to be well-calibrated?',
            'Why should threshold tuning happen on validation data rather than test data?',
          ],
          completionTask:
            'Verify your cost-optimal threshold lowers validation cost compared to `t = 0.5` and report Brier score cleanly.',
        },
        {
          id: 'lp-s04-d46',
          orderIndex: 4,
          dayNumber: 46,
          title: 'Multiclass Classification: Softmax & One-vs-Rest',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Extend binary logistic regression to `K > 2` mutually exclusive classes using Softmax (multinomial cross-entropy) and compare against One-vs-Rest (OvR).',
          explanation:
            'When labels span `K` mutually exclusive classes (e.g., `low`, `medium`, `high`), **One-vs-Rest (OvR)** fits `K` separate binary classifiers (`class k` vs `all others`) and picks the highest score—simple, yet probabilities need ad-hoc normalization. **Multinomial (Softmax) Logistic Regression** trains one joint weight matrix `W` `(d, K)` so class probabilities sum identically to `1.0` via `softmax(z)ₖ = e^(zₖ) / Σⱼ e^(zⱼ)`. Multiclass cross-entropy then minimizes `−(1/n) Σ log(pᵢ,yᵢ)`—simply the negative log of the probability assigned to the true class!',
          keyConcepts: [
            'One-vs-Rest trains `K` independent binary classifiers; Softmax trains jointly',
            'Softmax converts logits `z ∈ ℝᴷ` into a valid categorical distribution summing to `1`',
            'Categorical cross-entropy equals `−log(p_true_class)` averaged over samples',
            'Label encoding (`0..K−1`) works cleanly; never treat class IDs as ordinal quantities',
          ],
          examples: [
            {
              title: 'Stable multiclass softmax and cross-entropy loss',
              body: 'Computing row-wise probabilities and mean negative log-likelihood cleanly.',
              code: `import numpy as np


def softmax(logits: np.ndarray) -> np.ndarray:
    shifted = logits - np.max(logits, axis=1, keepdims=True)
    exps = np.exp(shifted)
    return exps / np.sum(exps, axis=1, keepdims=True)


def multiclass_ce(y_indices: np.ndarray, probs: np.ndarray, eps: float = 1e-12) -> float:
    n = len(y_indices)
    p_true = np.clip(probs[np.arange(n), y_indices], eps, 1.0)
    return float(-np.mean(np.log(p_true)))


logits = np.array([[2.0, 0.5, -1.0], [0.1, 2.5, 0.3], [-0.5, 0.2, 3.0]])
y_true = np.array([0, 1, 2])
probs = softmax(logits)
print("Probs:\\n", np.round(probs, 3))
print("Cross-entropy:", round(multiclass_ce(y_true, probs), 4))`,
              language: 'python',
              explanation:
                'Fancy indexing `probs[np.arange(n), y_indices]` grabs each row’s predicted probability for its exact ground-truth class in one vectorized step.',
            },
          ],
          practiceTask:
            'Fit scikit-learn’s `LogisticRegression` on the built-in 3-class `load_iris` dataset (inside a `StandardScaler` pipeline), verify `predict_proba` rows sum to `1.0`, and check macro vs weighted F1.',
          commonMistakes: [
            'Applying softmax to *multi-label* tasks (where one image can be both "cat" AND "outdoor" — use independent sigmoids instead!).',
            'Computing `np.exp(logits)` without subtracting the row max first.',
            'Comparing multiclass class IDs (`0 < 1 < 2`) numerically as if class `2` were "twice class 1".',
          ],
          quickRevision: [
            'When should you use independent sigmoids instead of softmax on `K` outputs?',
            'What does categorical cross-entropy simplify to when `y` is a single true class index?',
            'How does Softmax differ conceptually from One-vs-Rest?',
          ],
          completionTask:
            'Verify your Iris pipeline’s `log_loss` matches `multiclass_ce(y_test, pipe.predict_proba(X_test))` to `1e-6`.',
        },
        {
          id: 'lp-s04-d47',
          orderIndex: 5,
          dayNumber: 47,
          title: 'Confusion Matrix, Accuracy Paradox, Precision, Recall & F1-Score',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Compute TP, FP, TN, FN, Precision, Recall, Specificity, and F1 from scratch and expose why raw accuracy misleads on imbalanced datasets.',
          explanation:
            'On a 99%-negative fraud dataset, a clueless model that always predicts `0` scores **99% accuracy** while catching **zero fraud**—the *accuracy paradox*! A **confusion matrix** separates exact errors: **Precision** `= TP / (TP + FP)` asks "when we raise an alarm, how often is it real?" (crucial when false alarms annoy users or waste expensive investigations). **Recall (Sensitivity)** `= TP / (TP + FN)` asks "of all real positives, how many did we catch?" (crucial for cancer screening or fraud). **F1-score** `= 2·P·R / (P + R)` is their harmonic mean—staying low if *either* Precision or Recall collapses!',
          keyConcepts: [
            'Accuracy paradox: 99% majority class renders raw accuracy meaningless',
            'Precision `= TP / (TP + FP)` controls false alarms; Recall `= TP / (TP + FN)` controls misses',
            'F1 `= 2·Precision·Recall / (Precision + Recall)` (harmonic mean penalizes imbalance!)',
            'Macro F1 weights every class equally; weighted F1 weights by class support',
          ],
          examples: [
            {
              title: 'Confusion counts and Precision / Recall / F1 from scratch',
              body: 'Verifying why harmonic mean exposes a `0.0` recall model that scores `95%` accuracy.',
              code: `import numpy as np


def binary_report(y_true: np.ndarray, y_pred: np.ndarray) -> dict[str, float]:
    tp = int(np.sum((y_true == 1) & (y_pred == 1)))
    fp = int(np.sum((y_true == 0) & (y_pred == 1)))
    fn = int(np.sum((y_true == 1) & (y_pred == 0)))
    tn = int(np.sum((y_true == 0) & (y_pred == 0)))
    acc = (tp + tn) / len(y_true)
    prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
    rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
    f1 = 2 * prec * rec / (prec + rec) if (prec + rec) > 0 else 0.0
    return {"TP": tp, "FP": fp, "FN": fn, "TN": tn, "acc": round(acc, 3), "prec": round(prec, 3), "rec": round(rec, 3), "f1": round(f1, 3)}


y_true = np.array([0] * 95 + [1] * 5)
y_dumb = np.zeros_like(y_true)
print("Always-zero baseline:", binary_report(y_true, y_dumb))`,
              language: 'python',
              explanation:
                'Raw accuracy looks impressive at `0.95`, yet `rec = 0.0` and `f1 = 0.0` expose immediately that the dummy model detects nothing.',
            },
          ],
          practiceTask:
            'Design two realistic examples—one demanding high Precision (spam filter blocking real emails) and one demanding high Recall (sepsis screening)—compute metrics across three thresholds, and explain why F1 uses the harmonic mean instead of the arithmetic average.',
          commonMistakes: [
            'Mixing up Precision denominator (`TP + FP`, predicted positives) with Recall denominator (`TP + FN`, actual positives).',
            'Using arithmetic mean `(P + R)/2` instead of harmonic mean (an always-positive dummy gets `R=1.0, P=0.02 → avg=0.51` vs `F1=0.039`!).',
            'Reporting `accuracy` alone on an imbalanced classification problem.',
          ],
          quickRevision: [
            'State the exact formulas for Precision, Recall, and F1.',
            'Why does the harmonic mean beat the arithmetic mean in F1?',
            'If a spam filter wrongly deletes important boss emails, which metric must rise: Precision or Recall?',
          ],
          completionTask:
            'Cross-check `binary_report` against `sklearn.metrics.classification_report` on an imbalanced prediction array.',
        },
        {
          id: 'lp-s04-d48',
          orderIndex: 6,
          dayNumber: 48,
          title: 'ROC Curves, ROC-AUC vs Precision–Recall Curves on Imbalanced Data',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Evaluate ranking quality across *all* thresholds using ROC-AUC and PR-AUC (Average Precision), and choose PR curves whenever positives are rare.',
          explanation:
            'Metrics like F1 evaluate a single threshold, whereas **ROC curves** plot True Positive Rate (`TPR = Recall`) against False Positive Rate (`FPR = FP / (FP + TN)`) across every threshold simultaneously. **ROC-AUC** equals the probability that a randomly drawn positive receives a higher score than a randomly drawn negative (`0.5` = random guessing, `1.0` = perfect ranking). However, on severe imbalance (say `99:1`), huge `TN` keeps `FPR` tiny even when hundreds of false positives flood the team—making ROC-AUC look rosy! **Precision–Recall (PR) curves** ignore `TN` completely and immediately expose precision collapse on rare classes.',
          keyConcepts: [
            'ROC plots TPR vs FPR across all thresholds; AUC = pairwise ranking probability',
            'Random baseline: ROC-AUC = `0.5`, PR-AUC ≈ positive prevalence rate (e.g., `0.02`)',
            'Huge `TN` counts flatter ROC-AUC on rare events → inspect PR-AUC (`average_precision_score`)!',
            'ROC-AUC measures *ranking*, not probability calibration (scaling all probs by 0.1 leaves AUC unchanged!)',
          ],
          examples: [
            {
              title: 'Demonstrating ROC-AUC optimism vs PR-AUC honesty on 2% positives',
              body: 'Evaluating a noisy model with `roc_auc_score` vs `average_precision_score`.',
              code: `import numpy as np
from sklearn.metrics import average_precision_score, roc_auc_score

rng = np.random.default_rng(42)
n_neg, n_pos = 9800, 200
y_true = np.array([0] * n_neg + [1] * n_pos)
scores = np.concatenate([rng.normal(0.0, 1.0, size=n_neg), rng.normal(1.2, 1.0, size=n_pos)])

print("Positive rate:", y_true.mean())
print("ROC-AUC      :", round(float(roc_auc_score(y_true, scores)), 3))
print("PR-AUC (AP)  :", round(float(average_precision_score(y_true, scores)), 3))`,
              language: 'python',
              explanation:
                'Although ROC-AUC appears solid (~0.80), PR-AUC reveals that keeping high precision among the top-ranked alerts is far harder because 9,800 negatives compete with 200 positives.',
            },
          ],
          practiceTask:
            'Plot both ROC and Precision–Recall curves side by side for the imbalanced dataset above (adding dashed random-baseline lines at `y = x` for ROC and `y = prevalence` for PR), and confirm multiplying all scores by `0.01` leaves ROC-AUC unchanged.',
          commonMistakes: [
            'Passing hard binary `model.predict(X)` (`0/1`) instead of continuous `model.predict_proba(X)[:, 1]` into `roc_auc_score`!',
            'Comparing a model’s PR-AUC against `0.5` instead of the dataset’s positive base rate.',
            'Trusting ROC-AUC alone on 0.5%-fraud datasets without inspecting Precision@K or PR-AUC.',
          ],
          quickRevision: [
            'What input must you pass to `roc_auc_score`: hard predictions or continuous probabilities/scores?',
            'What is the random-classifier baseline value for ROC-AUC vs PR-AUC?',
            'Why does multiplying all predicted probabilities by `0.2` leave ROC-AUC identical?',
          ],
          completionTask:
            'Save the side-by-side ROC & PR PNG and record both AUC numbers alongside base prevalence.',
        },
        {
          id: 'lp-s04-d49',
          orderIndex: 7,
          dayNumber: 49,
          title: 'Logistic Regression Practice: Churn Classification & Threshold Analysis',
          lessonType: 'PRACTICE',
          estimatedMinutes: 75,
          objective:
            'Build a complete leak-free binary classification pipeline with class weighting, CV tuning of `C`, ROC/PR evaluation, and business threshold selection.',
          explanation:
            'Today brings together all of Week 7. Notice scikit-learn’s regularization parameter `C` is the **inverse** of penalty strength (`C = 1/α`): *smaller* `C` means *stronger* L2 shrinkage, whereas huge `C` approaches unregularized MLE. Also test `class_weight="balanced"` (upweighting the minority class inversely by frequency) and examine how it boosts Recall while altering probability calibration—so always inspect Precision, Recall, F1, ROC-AUC, and PR-AUC together!',
          keyConcepts: [
            'In scikit-learn `LogisticRegression`, `C = 1 / λ` (smaller `C` = stronger regularization)',
            '`class_weight="balanced"` trades precision/calibration for higher minority recall',
            'Use `StratifiedKFold` to preserve rare-class ratios inside every fold',
            'Inspect top positive/negative odds ratios `exp(coef)` for domain sanity checks',
          ],
          examples: [
            {
              title: 'Leak-free churn classifier pipeline with `class_weight` comparison',
              body: 'Comparing default vs balanced logistic regression on imbalanced synthetic churn data.',
              code: `from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score, f1_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(
    n_samples=1500, n_features=10, n_informative=5, weights=[0.90, 0.10], random_state=42
)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)

for cw in (None, "balanced"):
    pipe = make_pipeline(StandardScaler(), LogisticRegression(C=1.0, class_weight=cw, max_iter=1000))
    pipe.fit(X_tr, y_tr)
    p = pipe.predict_proba(X_te)[:, 1]
    preds = pipe.predict(X_te)
    print(f"weight={str(cw):8} | F1={f1_score(y_te, preds):.3f} | ROC={roc_auc_score(y_te, p):.3f} | PR={average_precision_score(y_te, p):.3f}")`,
              language: 'python',
              explanation:
                '`class_weight="balanced"` often improves F1 at the default `0.5` cutoff dramatically, though ranking metrics (`ROC`, `PR`) stay similar—reminding you why threshold tuning is often cleaner than distorting calibration.',
            },
          ],
          practiceTask:
            'Extend this script to tune `C` across `[0.01, 0.1, 1, 10]` via `StratifiedKFold(5)` optimizing `average_precision`, pick a cost-optimal threshold on out-of-fold validation probs, and print the final test confusion matrix.',
          commonMistakes: [
            'Confusing `C` in `LogisticRegression` with `alpha` in `Ridge` (they move in opposite directions!).',
            'Splitting imbalanced targets without `stratify=y`.',
            'Forgetting `max_iter` warnings when unscaled features prevent `lbfgs` convergence.',
          ],
          quickRevision: [
            'Does increasing `C` in `LogisticRegression` strengthen or weaken regularization?',
            'Why use `stratify=y` during `train_test_split` on a 10%-positive dataset?',
            'How does `class_weight="balanced"` affect predicted probability calibration?',
          ],
          completionTask:
            'Report CV PR-AUC for each `C` value and verify your final test confusion matrix matches chosen FP/FN priorities.',
        },
      ],
    },
    {
      id: 'mod-s04-08',
      orderIndex: 8,
      title: 'Decision Trees & Random Forests',
      dayRange: 'Days 50–56',
      summary:
        'Understand axis-aligned recursive partitioning, entropy/Gini impurity, pruning, variance reduction in regression trees, bagging/OOB, random forests, and boosting intuition.',
      estimatedMinutes: 455,
      assessmentNote:
        'Verify from-scratch Gini/entropy split scoring matches `DecisionTreeClassifier` root splits and avoid MDI importance traps.',
      lessons: [
        {
          id: 'lp-s04-d50',
          orderIndex: 1,
          dayNumber: 50,
          title: 'Decision Tree Intuition, Recursive Partitioning & Axis-Aligned Splits',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Explain how decision trees greedily partition feature space into axis-aligned rectangles and why monotonic feature scaling does not affect tree splits.',
          explanation:
            'A decision tree learns a nested flowchart of binary questions like `income <= 55000?` that split feature space into axis-aligned rectangular regions, predicting the majority class (or mean target) inside each leaf. Because every split depends purely on the *ordering* of values in one feature at a time, trees are naturally invariant to monotonic feature scaling (no `StandardScaler` required!) and effortlessly capture nonlinear interactions. Their downside? Greedy single splits are high-variance—tiny perturbations in training rows can rearrange the entire tree—and diagonal boundaries like `x₁ + x₂ > 0` require jagged staircase approximations.',
          keyConcepts: [
            'Greedy top-down recursive splitting creates axis-aligned rectangular regions',
            'Scale invariance: monotonic transforms (scaling, `log1p`) leave splits unchanged',
            'Diagonal boundaries require awkward multi-step staircases in single trees',
            'High interpretability at shallow depth; high variance when grown deep',
          ],
          examples: [
            {
              title: 'Inspecting learned tree rules and scale invariance',
              body: 'Confirming `DecisionTreeClassifier` outputs identical accuracy before and after scaling `X`.',
              code: `import numpy as np
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, export_text

X, y = load_iris(return_X_y=True)
X_scaled = X * np.array([1000.0, 0.01, 50.0, 100.0])

t1 = DecisionTreeClassifier(max_depth=2, random_state=42).fit(X, y)
t2 = DecisionTreeClassifier(max_depth=2, random_state=42).fit(X_scaled, y)
print("Raw score:", round(t1.score(X, y), 4), "| Scaled score:", round(t2.score(X_scaled, y), 4))
print(export_text(t1, feature_names=["sepal_l", "sepal_w", "petal_l", "petal_w"]))`,
              language: 'python',
              explanation:
                'Multiplying columns by wildly different powers of ten produces the exact same accuracy and tree structure because threshold order never changed.',
            },
          ],
          practiceTask:
            'Fit a `DecisionTreeClassifier` on a 2D diagonal synthetic dataset (`x₁ + x₂ > 0`) at depths `1, 3, 6`, inspect how many splits it needs, and compare against a single linear logistic boundary.',
          commonMistakes: [
            'Wasting time tuning `StandardScaler` solely for tree models (though keeping scaling harmlessly for uniform pipelines is fine).',
            'Assuming a shallow tree can extrapolate linearly beyond the training target range (trees output flat leaf constants!).',
            'Trusting a depth-20 tree with 1,000 leaves to remain "interpretable".',
          ],
          quickRevision: [
            'Why do decision trees not require feature scaling?',
            'Can a regression tree predict a house price higher than the largest price in the training set?',
            'What geometric shape do decision-tree splits carve in feature space?',
          ],
          completionTask:
            'Document the depth-1/3/6 comparison on the diagonal boundary and explain why trees cannot extrapolate upward trends.',
        },
        {
          id: 'lp-s04-d51',
          orderIndex: 2,
          dayNumber: 51,
          title: 'Impurity Measures: Entropy, Information Gain & Gini Impurity',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Compute Gini impurity, Shannon entropy, and weighted information gain by hand and in Python to evaluate candidate splits accurately.',
          explanation:
            'At every node, a classification tree scores candidate `(feature, threshold)` splits by how sharply they reduce child **impurity**. **Gini impurity** `G = 1 − Σ pₖ²` measures the probability of misclassifying a randomly chosen point if labeled randomly by the node’s class distribution (`0` = pure node, `0.5` = 50/50 binary split). **Entropy** `H = −Σ pₖ log₂(pₖ)` measures uncertainty in bits (`0` = pure, `1.0` = 50/50 binary split). **Information Gain** equals `parent_impurity − weighted_avg(left_impurity, right_impurity)`. In practice Gini and entropy choose nearly identical splits; Gini is scikit-learn’s default because it skips logarithms.',
          keyConcepts: [
            'Gini impurity: `1 − Σ pₖ²` (`0` pure, `0.5` max for binary)',
            'Entropy: `−Σ pₖ log₂ pₖ` (`0` pure, `1.0` max for binary; define `0 log 0 = 0`)',
            'Split gain = `Impurity(parent) − (n_L/n)·Impurity(L) − (n_R/n)·Impurity(R)`',
            'Pure split chooses feature/threshold maximizing impurity reduction greedily',
          ],
          examples: [
            {
              title: 'Gini impurity, entropy, and split gain from scratch',
              body: 'Evaluating a candidate binary split numerically with exact class proportions.',
              code: `import numpy as np


def gini(y: np.ndarray) -> float:
    if len(y) == 0:
        return 0.0
    _, counts = np.unique(y, return_counts=True)
    probs = counts / len(y)
    return float(1.0 - np.sum(probs ** 2))


def entropy(y: np.ndarray) -> float:
    if len(y) == 0:
        return 0.0
    _, counts = np.unique(y, return_counts=True)
    probs = counts / len(y)
    return float(-np.sum(probs * np.log2(probs)))


def split_gain(parent: np.ndarray, left: np.ndarray, right: np.ndarray, metric=gini) -> float:
    n = len(parent)
    weighted = (len(left) / n) * metric(left) + (len(right) / n) * metric(right)
    return metric(parent) - weighted


parent = np.array([0, 0, 0, 1, 1, 1])
left_good, right_good = np.array([0, 0, 0]), np.array([1, 1, 1])
left_meh, right_meh = np.array([0, 0, 1]), np.array([0, 1, 1])
print("Pure split Gini gain:", round(split_gain(parent, left_good, right_good, gini), 3))
print("Weak split Gini gain:", round(split_gain(parent, left_meh, right_meh, gini), 3))
print("Parent Entropy:", round(entropy(parent), 3))`,
              language: 'python',
              explanation:
                'A perfectly separating split drops Gini from `0.500` to `0.000` (gain = `0.500`), whereas the weak split reduces impurity by only `0.056`.',
            },
          ],
          practiceTask:
            'Hand-calculate Gini and Entropy for class splits `[10, 0]`, `[5, 5]`, and `[8, 2]`, verify in Python, and write a tiny 1-level decision stump finder searching all thresholds on one numeric feature.',
          commonMistakes: [
            'Comparing *unweighted* average of child impurities instead of weighting by `n_L / n` and `n_R / n`.',
            'Evaluating `np.log2(0)` without filtering non-zero class counts (`unique` handles this automatically).',
            'Expecting Gini vs entropy choice alone to rescue an overfitting tree.',
          ],
          quickRevision: [
            'What are the minimum and maximum Gini values for binary classification?',
            'Why must child impurities be weighted by fraction of samples in each child?',
            'Why does scikit-learn default to Gini over entropy?',
          ],
          completionTask:
            'Verify your decision stump selects the exact same split threshold as `DecisionTreeClassifier(max_depth=1)` on a 1D dataset.',
        },
        {
          id: 'lp-s04-d52',
          orderIndex: 3,
          dayNumber: 52,
          title: 'Controlling Tree Overfitting: Depth, Leaf Size & Cost-Complexity Pruning',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Prevent decision trees from memorizing training noise using pre-pruning constraints (`max_depth`, `min_samples_leaf`) and post-pruning (`ccp_alpha`).',
          explanation:
            'An unconstrained decision tree splits until every leaf is pure—often achieving **100% training accuracy** by isolating single noisy outliers! **Pre-pruning** stops growth early with `max_depth`, `min_samples_split`, `min_samples_leaf`, or `min_impurity_decrease`. **Post-pruning (Minimal Cost-Complexity Pruning)** grows a full tree first and then collapses weakest subtrees minimizing `Total_Impurity + α · |leaves|`. Scikit-learn exposes the exact path of candidate alphas via `cost_complexity_pruning_path(X_tr, y_tr)` so you can pick the simplest tree with best validation score.',
          keyConcepts: [
            'Unpruned trees memorize every outlier (high variance, 100% train accuracy)',
            'Pre-pruning levers: `max_depth`, `min_samples_leaf`, `min_impurity_decrease`',
            'Cost-complexity post-pruning penalizes leaf count: `R(T) + ccp_alpha · |T|`',
            'Always prune via validation/CV, never by minimizing training error',
          ],
          examples: [
            {
              title: 'Tuning `ccp_alpha` along the cost-complexity pruning path',
              body: 'Watching validation accuracy peak before heavy pruning collapses the tree to a stump.',
              code: `from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = make_moons(n_samples=600, noise=0.30, random_state=42)
X_tr, X_va, y_tr, y_va = train_test_split(X, y, test_size=0.3, random_state=42)

full = DecisionTreeClassifier(random_state=42).fit(X_tr, y_tr)
path = full.cost_complexity_pruning_path(X_tr, y_tr)
for alpha in path.ccp_alphas[:: max(1, len(path.ccp_alphas) // 6)]:
    clf = DecisionTreeClassifier(ccp_alpha=float(alpha), random_state=42).fit(X_tr, y_tr)
    print(f"alpha={alpha:.4f} | leaves={clf.get_n_leaves():2d} | tr={clf.score(X_tr, y_tr):.3f} | va={clf.score(X_va, y_va):.3f}")`,
              language: 'python',
              explanation:
                'At `alpha=0.0`, the full tree hits near-1.0 on train with dozens of noisy leaves; moderate `ccp_alpha` sheds useless leaves and improves validation accuracy.',
            },
          ],
          practiceTask:
            'Run a `StratifiedKFold(5)` grid comparing `max_depth` (`2..15`) and `min_samples_leaf` (`1, 3, 5, 10, 20`) on `make_moons(noise=0.35)` and compare against the best `ccp_alpha` tree.',
          commonMistakes: [
            'Leaving `max_depth=None` and `min_samples_leaf=1` as defaults, then wondering why test accuracy lags training by 20%.',
            'Setting `ccp_alpha` using test-set accuracy instead of CV on train.',
            'Ignoring `min_samples_leaf` on noisy datasets where tiny 1-sample leaves dominate errors.',
          ],
          quickRevision: [
            'Contrast pre-pruning with post-pruning in decision trees.',
            'What happens to the number of leaves as `ccp_alpha` increases?',
            'Why does an unpruned tree almost always reach ~100% training accuracy on distinct continuous features?',
          ],
          completionTask:
            'Record leaf count, train accuracy, and CV accuracy for unpruned vs best pre-pruned vs best `ccp_alpha` tree.',
        },
        {
          id: 'lp-s04-d53',
          orderIndex: 4,
          dayNumber: 53,
          title: 'Regression Trees & Variance Reduction Splitting',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Understand how regression trees replace Gini/entropy with MSE/variance reduction and recognize their piecewise-constant step predictions.',
          explanation:
            'Decision trees adapt seamlessly to continuous targets: each leaf predicts the **mean** `ȳ` of training points inside it (for squared error loss), and each split picks the feature/threshold minimizing weighted child **MSE / variance**! Visualized in 1D, a regression tree forms a staircase of flat horizontal steps—meaning it captures arbitrary nonlinear jumps smoothly inside the training domain yet outputs a completely flat constant beyond the minimum or maximum observed `x` (zero extrapolation on growing time trends!).',
          keyConcepts: [
            'Leaf prediction: mean `ȳ` minimizes squared error (median minimizes MAE)',
            'Split criterion: weighted variance / MSE reduction (`squared_error` default)',
            'Outputs piecewise-constant step functions (cannot extrapolate linear trends!)',
            'Combining shallow linear baselines with tree residuals helps trending data',
          ],
          examples: [
            {
              title: 'Demonstrating zero extrapolation on a regression tree',
              body: 'Predicting `y = 2x` outside the training interval `[0, 10]` vs `LinearRegression`.',
              code: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor

X_tr = np.linspace(0, 10, 50).reshape(-1, 1)
y_tr = 2.0 * X_tr[:, 0]

X_future = np.array([[15.0], [25.0]])
tree = DecisionTreeRegressor(max_depth=4, random_state=42).fit(X_tr, y_tr)
lin = LinearRegression().fit(X_tr, y_tr)

print("True y at x=15, 25:", [30.0, 50.0])
print("Tree predictions  :", np.round(tree.predict(X_future), 2))   # flat ~19.8!
print("Linear predictions:", np.round(lin.predict(X_future), 2))    # exact 30, 50`,
              language: 'python',
              explanation:
                'Every test point beyond `x = 10` falls into the rightmost leaf and receives the training max-leaf average (~19.8), proving trees never extrapolate rising trends!',
            },
          ],
          practiceTask:
            'Fit `DecisionTreeRegressor` on noisy sine data with `max_depth = 2, 5, None` and write a 5-line check computing weighted child MSE reduction for a manual split threshold.',
          commonMistakes: [
            'Deploying a tree regressor to forecast steadily growing revenue or inflation without differencing or detrending.',
            'Expecting smooth interpolation between sparse training points.',
            'Ignoring `min_samples_leaf`, allowing 1-point leaves to memorize noise spikes.',
          ],
          quickRevision: [
            'What summary statistic does a regression tree leaf predict under MSE vs MAE loss?',
            'Why does `DecisionTreeRegressor` predict flat values outside the training range?',
            'What impurity criterion replaces Gini/entropy in regression trees?',
          ],
          completionTask:
            'Verify your manual MSE-reduction formula agrees with `DecisionTreeRegressor(max_depth=1)` split choice.',
        },
        {
          id: 'lp-s04-d54',
          orderIndex: 5,
          dayNumber: 54,
          title: 'Bagging, Bootstrap Sampling & Out-of-Bag (OOB) Estimation',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Explain how bootstrap sampling reduces estimator variance via averaging and why ~36.8% (`1/e`) of rows stay Out-of-Bag per tree.',
          explanation:
            'If one deep tree suffers high variance, averaging `B` diverse deep trees cuts variance sharply while keeping bias low! **Bagging (Bootstrap Aggregating)** creates `B` datasets of size `n` by sampling **with replacement** from the training set. For large `n`, the probability a specific row is never picked in one bootstrap draw equals `(1 − 1/n)ⁿ → e⁻¹ ≈ 36.8%`! Those untouched rows are **Out-of-Bag (OOB)** for that tree, letting you compute a built-in free validation estimate (`oob_score=True`) across all trees without holding back a separate validation fold (though still verify on a clean outer test set!).',
          keyConcepts: [
            'Bootstrap sample draws `n` rows *with replacement* (duplicates appear)',
            '`(1 − 1/n)ⁿ → 1/e ≈ 36.8%` rows remain untouched (Out-of-Bag) per tree',
            'Averaging `B` uncorrelated trees reduces variance by factor `1/B` (or floor `ρσ²` when correlated)',
            'Bagging targets **variance**, NOT high bias (don’t bag stumps expecting magic!)',
          ],
          examples: [
            {
              title: 'Simulating the `36.8%` Out-of-Bag fraction empirically',
              body: 'Verifying `(1 − 1/n)ⁿ → 1/e` across 500 bootstrap draws.',
              code: `import numpy as np

rng = np.random.default_rng(42)
n = 1000
oob_rates = []
for _ in range(500):
    drawn = rng.integers(0, n, size=n)
    oob_rates.append(1.0 - len(np.unique(drawn)) / n)

print(f"Empirical OOB fraction: {np.mean(oob_rates):.4f} | Theory 1/e: {np.exp(-1):.4f}")`,
              language: 'python',
              explanation:
                'Roughly `36.8%` of unique training rows never enter a given tree, forming a built-in out-of-sample evaluation pool for that tree.',
            },
          ],
          practiceTask:
            'Compare a single unpruned `DecisionTreeClassifier` vs a `BaggingClassifier(n_estimators=100, oob_score=True)` over 10 seeds on `make_moons(noise=0.35)`, comparing test accuracy variance and OOB vs test accuracy.',
          commonMistakes: [
            'Assuming bagging fixes underfitting/high bias (it primarily lowers variance!).',
            'Trusting OOB score when duplicate/grouped/time-series rows exist (bootstrap leaks future/group siblings!).',
            'Sampling *without* replacement of size `n` (which just shuffles the exact same dataset every time!).',
          ],
          quickRevision: [
            'Approximately what percentage of rows are Out-of-Bag in a bootstrap sample of size `n`?',
            'Why does averaging `B` high-variance trees improve generalization?',
            'When does OOB scoring fail due to leakage?',
          ],
          completionTask:
            'Verify OOB accuracy lands close to test accuracy and confirm bagging cuts accuracy std across the 10 seeds.',
        },
        {
          id: 'lp-s04-d55',
          orderIndex: 6,
          dayNumber: 55,
          title: 'Random Forests: Feature Subsampling, Variance Reduction & Importances',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Explain how Random Forests decorrelate bagged trees via `max_features` subsampling and avoid the MDI importance bias trap using permutation importance.',
          explanation:
            'If one super-strong predictor dominates every bootstrap sample, plain bagged trees all pick that exact same root split—leaving trees heavily correlated (`ρ` close to 1), so variance stops shrinking (`Var = ρσ² + (1−ρ)σ²/B`)! **Random Forest** breaks that correlation by randomly selecting a small subset of features (`max_features="sqrt"` for classification, `≈ d/3` for regression) at *every split*. When inspecting feature importances, beware default impurity-based **MDI** (`feature_importances_`): it systematically inflates high-cardinality continuous/ID columns even if pure random noise! Always cross-check with **permutation importance** on a held-out validation set.',
          keyConcepts: [
            'Random feature subset (`max_features`) decorrelates trees, slashing `ρσ²`',
            'More trees (`n_estimators`) stabilizes variance and rarely overfits—just costs compute',
            'MDI (`feature_importances_`) biases toward high-cardinality numeric/noise features',
            'Permutation importance measures actual validation score drop when shuffling one feature',
          ],
          examples: [
            {
              title: 'Catching the MDI random-noise trap using permutation importance',
              body: 'Adding a pure-random continuous feature and comparing MDI vs validation permutation importance.',
              code: `import numpy as np
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.inspection import permutation_importance
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(42)
X_sig, y = make_classification(n_samples=600, n_features=3, n_informative=3, n_redundant=0, random_state=42)
noise_high_card = rng.normal(size=(600, 1))
X = np.hstack([X_sig, noise_high_card])

X_tr, X_va, y_tr, y_va = train_test_split(X, y, test_size=0.3, random_state=42)
rf = RandomForestClassifier(n_estimators=200, random_state=42).fit(X_tr, y_tr)
perm = permutation_importance(rf, X_va, y_va, n_repeats=10, random_state=42)

print("MDI importances (last is noise!):", np.round(rf.feature_importances_, 3))
print("Perm importances (val)          :", np.round(perm.importances_mean, 3))`,
              language: 'python',
              explanation:
                'MDI gives the pure-noise continuous column substantial weight purely because it offers 420 split cutpoints on train, whereas validation permutation importance exposes its true value near `0.00`!',
            },
          ],
          practiceTask:
            'Sweep `n_estimators` (`10, 50, 150, 300`) and `max_features` (`"sqrt"`, `0.8`, `1.0`) on a noisy tabular dataset and plot validation log loss alongside permutation importances.',
          commonMistakes: [
            'Trusting `rf.feature_importances_` (MDI) blindly to select features or present business insights.',
            'Running permutation importance on the *training* set instead of the validation set.',
            'Assuming doubling `n_estimators` from 300 to 3,000 causes Random Forest overfitting (it mostly plateaus with diminishing returns).',
          ],
          quickRevision: [
            'What exact problem does `max_features` solve beyond plain bagging?',
            'Why does MDI (`feature_importances_`) favor high-cardinality or continuous noise columns?',
            'How does permutation importance evaluate a feature’s contribution?',
          ],
          completionTask:
            'Confirm permutation importance scores your injected noise feature near `0` on validation data.',
        },
        {
          id: 'lp-s04-d56',
          orderIndex: 7,
          dayNumber: 56,
          title: 'Boosting Intuition: AdaBoost & Gradient Boosting vs Random Forest',
          lessonType: 'PRACTICE',
          estimatedMinutes: 70,
          objective:
            'Contrast parallel variance-reducing bagging (Random Forest) with sequential bias-reducing boosting (AdaBoost, Gradient Boosting / `HistGradientBoosting`).',
          explanation:
            'While Random Forests grow deep independent trees in **parallel** to average down *variance*, **Boosting** builds shallow weak learners (often depth 1–6) **sequentially** so each new tree focuses specifically on correcting the ensemble’s remaining mistakes—driving down *bias*! **AdaBoost** reweights misclassified training points upward each round. **Gradient Boosting** fits each new tree directly to the **negative gradient of the loss** (for MSE regression, literally the residual `y − ŷ`!), scaled down by a shrinkage **learning rate** (`η`, e.g., `0.05`). Because boosting chases residuals relentlessly, it *can* overfit if `n_estimators` or depth is too high—pair small `learning_rate` with validation early stopping.',
          keyConcepts: [
            'Bagging/RF: parallel, deep trees, reduces **variance**',
            'Boosting: sequential, shallow trees, reduces **bias** (can overfit noisy targets!)',
            'Gradient Boosting fits each new tree to the negative gradient (residuals for MSE)',
            'Shrinkage trade-off: smaller `learning_rate` + more estimators + early stopping',
          ],
          examples: [
            {
              title: 'Side-by-side comparison: Decision Tree vs Random Forest vs HistGradientBoosting',
              body: 'Evaluating ROC-AUC and log loss on the same 5-fold stratified benchmark.',
              code: `from sklearn.datasets import make_classification
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.tree import DecisionTreeClassifier

X, y = make_classification(
    n_samples=1200, n_features=16, n_informative=8, n_redundant=4, random_state=42
)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
models = {
    "SingleTree": DecisionTreeClassifier(max_depth=6, random_state=42),
    "RandomForest": RandomForestClassifier(n_estimators=200, random_state=42),
    "HistGBT": HistGradientBoostingClassifier(max_depth=4, learning_rate=0.05, max_iter=200, random_state=42),
}
for name, est in models.items():
    scores = cross_val_score(est, X, y, cv=cv, scoring="roc_auc")
    print(f"{name:14} | CV ROC-AUC: {scores.mean():.4f} ± {scores.std():.4f}")`,
              language: 'python',
              explanation:
                'Both ensembles outperform the single tree consistently, and `HistGradientBoostingClassifier` bins continuous features into histograms for fast modern training with native `NaN` handling.',
            },
          ],
          practiceTask:
            'Add strong label noise (flip 20% of `y_train`) and compare how `RandomForest` vs unregularized `GradientBoostingClassifier(max_depth=5, learning_rate=0.3)` behave on validation log loss across increasing iterations.',
          commonMistakes: [
            'Confusing bagging (parallel, variance reduction) with boosting (sequential, bias reduction) in interviews.',
            'Using huge `learning_rate=1.0` with deep trees in Gradient Boosting, overfitting noisy outliers immediately.',
            'Skipping early stopping when increasing boosting iterations past validation plateau.',
          ],
          quickRevision: [
            'Summarize three differences between Random Forest and Gradient Boosting.',
            'In MSE Gradient Boosting, what exact target does tree `t + 1` fit?',
            'Why does boosting react more sensitively to label noise than Random Forest?',
          ],
          completionTask:
            'Report CV ROC-AUC on both clean and 20%-label-noise datasets comparing all three tree models.',
        },
      ],
    },
    {
      id: 'mod-s04-09',
      orderIndex: 9,
      title: 'KNN, SVM & Naive Bayes',
      dayRange: 'Days 57–63',
      summary:
        'Master three distinct classical model families: distance-based KNN, margin-maximizing kernel SVMs, and probabilistic Naive Bayes—plus exact scaling/dimensionality rules.',
      estimatedMinutes: 455,
      assessmentNote:
        'Never run KNN or RBF-SVM unscaled—demonstrate the exact accuracy jump from adding `StandardScaler` inside a `Pipeline`.',
      lessons: [
        {
          id: 'lp-s04-d57',
          orderIndex: 1,
          dayNumber: 57,
          title: 'K-Nearest Neighbors: Distance Metrics, Choosing `k` & Why Scaling Is Mandatory',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Implement KNN predictions with Euclidean/Manhattan distance, tune odd `k` for bias–variance balance, and prove why feature scaling is non-negotiable.',
          explanation:
            'KNN is a **lazy, non-parametric** learner: training simply stores the dataset (O(1) fit!), while prediction searches the `k` closest stored points and takes a majority vote (or distance-weighted average). Small `k` (like `k = 1`) yields jagged overfitting boundaries sensitive to every noisy label (low bias, high variance); large `k` smooths boundaries heavily (higher bias, lower variance). Because Euclidean distance `√Σ(xᵢ − zᵢ)²` squares raw unit differences, an unscaled feature like `salary (20,000–200,000)` completely drowns out `age (20–60)`—rendering `age` virtually invisible unless you apply `StandardScaler` inside a `Pipeline`!',
          keyConcepts: [
            'Lazy learner: fast `fit()`, slow `O(n·d)` brute-force `predict()` latency',
            'Small `k` = overfitting / high variance; large `k` = underfitting / high bias',
            'Distance metrics: Euclidean (L2), Manhattan (L1), Minkowski (`p`), cosine',
            'Feature scaling inside `Pipeline` is **mandatory** for distance-based KNN',
          ],
          examples: [
            {
              title: 'Proving why unscaled KNN fails catastrophically',
              body: 'Same data, same `k=5`, comparing unscaled vs `StandardScaler` pipeline.',
              code: `import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(n_samples=600, n_features=4, n_informative=4, n_redundant=0, random_state=42)
X_unscaled = X * np.array([1.0, 1.0, 1.0, 10000.0])  # inflate 1 column like salary in rupees

X_tr, X_te, y_tr, y_te = train_test_split(X_unscaled, y, test_size=0.3, stratify=y, random_state=42)
raw_acc = KNeighborsClassifier(n_neighbors=5).fit(X_tr, y_tr).score(X_te, y_te)
scaled_acc = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5)).fit(X_tr, y_tr).score(X_te, y_te)
print(f"Unscaled KNN acc: {raw_acc:.3f} | Scaled KNN acc: {scaled_acc:.3f}")`,
              language: 'python',
              explanation:
                'Multiplying one column by `10,000` forces KNN to ignore the other three informative signals completely; `StandardScaler` restores equal variance across all four coordinates instantly.',
            },
          ],
          practiceTask:
            'Sweep odd `k` in `[1, 3, 5, 9, 15, 25, 45]` with `weights="uniform"` vs `"distance"` inside a `StandardScaler` pipeline using 5-fold CV, and plot train vs CV accuracy curves.',
          commonMistakes: [
            'Running KNN on raw unscaled columns with mixed units (meters vs kilometers, age vs income).',
            'Using `k = 1` and mistaking 100% training accuracy for great generalization.',
            'Deploying brute-force KNN on 1,000,000 rows without measuring inference latency.',
          ],
          quickRevision: [
            'How does `k` control the bias–variance tradeoff in KNN?',
            'Why must every distance-based model (KNN, K-Means, RBF-SVM) be scaled?',
            'Why is training fast (`O(1)`) while prediction is slow in exact KNN?',
          ],
          completionTask:
            'Record the exact unscaled vs scaled accuracy gap and note which `k` maximizes 5-fold CV accuracy.',
        },
        {
          id: 'lp-s04-d58',
          orderIndex: 2,
          dayNumber: 58,
          title: 'Curse of Dimensionality & KD-Tree/Ball-Tree Lookup Limits',
          lessonType: 'LESSON',
          estimatedMinutes: 60,
          objective:
            'Quantify how distances concentrate in high dimensions and understand why KD-trees degrade toward brute-force scans once `d > ~20`.',
          explanation:
            'As feature dimensionality `d` climbs into the tens or hundreds, space expands exponentially: training data becomes extraordinarily sparse, points drift near the outer shell of hypercubes, and the ratio `(dist_max − dist_min) / dist_min` shrinks toward `0`—meaning your "nearest neighbor" is scarcely closer than your *farthest* neighbor! Irrelevant noisy features therefore wreck KNN quickly. Spatial index trees like KD-trees speed up exact neighbor lookups dramatically in low dimensions (`d ≤ 15–20`), yet in high dimensions they must backtrack across nearly every branch, degrading to linear brute force.',
          keyConcepts: [
            'Volume grows exponentially with dimension `d` → sparse neighborhood coverage',
            'Distance concentration makes nearest and farthest points nearly equidistant',
            'Noisy irrelevant features dilute meaningful distance signals in KNN',
            'KD-tree / Ball-tree accelerate low-`d` queries; high-`d` shifts to feature selection, PCA, or approximate NN',
          ],
          examples: [
            {
              title: 'Measuring distance concentration from `d = 2` to `d = 500`',
              body: 'Computing `(max_dist − min_dist) / min_dist` from random query points in unit hypercubes.',
              code: `import numpy as np

rng = np.random.default_rng(42)
for d in (2, 10, 50, 200, 500):
    pts = rng.uniform(0.0, 1.0, size=(300, d))
    q = rng.uniform(0.0, 1.0, size=(1, d))
    dists = np.linalg.norm(pts - q, axis=1)
    ratio = (dists.max() - dists.min()) / dists.min()
    print(f"d={d:3d} | min={dists.min():.3f} | max={dists.max():.3f} | (max-min)/min={ratio:.3f}")`,
              language: 'python',
              explanation:
                'At `d = 2`, the farthest point is ~10–20× farther than the nearest; by `d = 500`, the relative spread collapses below `0.25`, eroding neighborhood contrast.',
            },
          ],
          practiceTask:
            'Add `0, 5, 20, 60` pure-noise columns to a 4-feature classification problem and measure how `KNN(k=5)` CV accuracy decays compared to `RandomForestClassifier` and L1-regularized `LogisticRegression`.',
          commonMistakes: [
            'Blindly feeding 200 noisy one-hot columns into Euclidean KNN without feature selection or dimensionality reduction.',
            'Assuming KD-trees stay `O(log n)` regardless of feature count `d`.',
            'Confusing high dimensionality with having many *rows* (`n` helps; irrelevant `d` hurts!).',
          ],
          quickRevision: [
            'What happens to `(dist_max − dist_min) / dist_min` as dimension `d` grows?',
            'Why do irrelevant noise columns hurt KNN more than Lasso or trees?',
            'Roughly above what dimensionality do exact KD-trees lose their speed advantage?',
          ],
          completionTask:
            'Tabulate CV accuracy decay across `0, 5, 20, 60` noise columns for KNN, Random Forest, and Lasso logistic regression.',
        },
        {
          id: 'lp-s04-d59',
          orderIndex: 3,
          dayNumber: 59,
          title: 'Support Vector Machines: Maximum Margin Hyperplanes & Support Vectors',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Explain why SVMs maximize the geometric margin `2 / ||w||₂` and why only the boundary-hugging support vectors determine the learned hyperplane.',
          explanation:
            'Many lines can separate two linearly separable clusters, yet a line hugging one cluster leaves dangerously little room for unseen test noise. A **hard-margin Support Vector Machine (SVM)** picks the unique hyperplane `w·x + b = 0` that **maximizes the margin** (distance to the closest points of either class). Setting the canonical margin boundaries at `w·x + b = ±1`, total width equals `2 / ||w||₂`—so maximizing margin means minimizing `½ ||w||₂²` subject to `yᵢ(w·xᵢ + b) ≥ 1` (`yᵢ ∈ {−1, +1}`). Deleting points far behind the margin leaves the hyperplane *identical*; only the **support vectors** sitting on or inside the margin govern the solution!',
          keyConcepts: [
            'Geometric margin width between `w·x + b = +1` and `−1` equals `2 / ||w||₂`',
            'Support vectors are the sole critical points determining the decision boundary',
            'Far-away correctly classified points have zero influence on the SVM boundary',
            'Scale invariance fails: always standardize features before fitting SVM',
          ],
          examples: [
            {
              title: 'Inspecting support vectors and margin stability in linear SVM',
              body: 'Fitting `SVC(kernel="linear")` and verifying non-support points carry zero dual weight.',
              code: `import numpy as np
from sklearn.datasets import make_blobs
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = make_blobs(n_samples=80, centers=2, cluster_std=1.1, random_state=42)
pipe = make_pipeline(StandardScaler(), SVC(kernel="linear", C=100.0))
pipe.fit(X, y)
svm = pipe[-1]

w_norm = float(np.linalg.norm(svm.coef_[0]))
margin_width = 2.0 / w_norm
print("Total samples:", len(X), "| Support vectors:", svm.n_support_.sum())
print(f"||w||={w_norm:.3f} | Geometric margin width={margin_width:.3f}")`,
              language: 'python',
              explanation:
                'Out of 80 training samples, only a handful lie near the boundary as support vectors; removing the other ~70 safe points changes nothing.',
            },
          ],
          practiceTask:
            'Re-fit the linear SVM above after dropping all non-support points, verify `coef_` and `intercept_` remain essentially identical, and test unscaled vs scaled feature ranges.',
          commonMistakes: [
            'Forgetting `StandardScaler` before `SVC`, distorting margin geometry along whichever column has the largest numeric range.',
            'Confusing logistic regression (affected by every point via smooth log loss) with SVM (driven strictly by margin/slack support vectors).',
            'Expecting `svm.predict_proba` to work out of the box without enabling `probability=True` (which runs internal Platt scaling CV).',
          ],
          quickRevision: [
            'What is the geometric distance between `w·x + b = +1` and `w·x + b = −1`?',
            'Which training points determine an SVM’s learned decision boundary?',
            'Why does standardizing features matter directly to the maximum-margin objective?',
          ],
          completionTask:
            'Confirm dropping non-support points reproduces the same learned hyperplane within `1e-5`.',
        },
        {
          id: 'lp-s04-d60',
          orderIndex: 4,
          dayNumber: 60,
          title: 'Soft-Margin SVM (`C`), Hinge Loss & the Kernel Trick (Linear vs RBF)',
          lessonType: 'LESSON',
          estimatedMinutes: 70,
          objective:
            'Tune soft-margin penalty `C` and RBF kernel width `gamma`, understanding hinge loss and how kernels map data into nonlinear boundaries implicitly.',
          explanation:
            'Real datasets are rarely cleanly separable, so **soft-margin SVM** introduces slack variables `ξᵢ ≥ 0`, minimizing `½ ||w||₂² + C Σ max(0, 1 − yᵢ(w·xᵢ + b))` (**hinge loss**). Large `C` punishes margin violations fiercely (narrow margin, risks overfitting noisy outliers); small `C` tolerates a few errors for a wider, smoother margin. For nonlinear shapes like concentric circles, the **kernel trick** replaces dot products `x·z` with similarity kernels—above all the **RBF (Gaussian) kernel** `K(x, z) = exp(−γ ||x − z||₂²)`—learning curved boundaries without explicitly materializing infinite-dimensional coordinates! Large `γ` creates tight wiggly islands around points (overfitting).',
          keyConcepts: [
            'Hinge loss: `max(0, 1 − y·f(x))` equals `0` safely beyond margin `≥ 1`',
            '`C` tradeoff: high `C` = strict fit (low bias / high variance); low `C` = wide forgiving margin',
            'RBF kernel `exp(−γ ||x − z||²)` measures local radial similarity smoothly',
            '`gamma` tradeoff: high `γ` = tiny local islands (overfit); low `γ` = smooth broad boundary',
          ],
          examples: [
            {
              title: 'Linear vs RBF kernel on concentric circles with `C`/`gamma` grid',
              body: 'Proving linear SVM fails near 50% on `make_circles` while RBF nails it cleanly.',
              code: `from sklearn.datasets import make_circles
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = make_circles(n_samples=500, noise=0.12, factor=0.45, random_state=42)
configs = [
    ("Linear(C=1)", SVC(kernel="linear", C=1.0)),
    ("RBF(C=1,g=0.1)", SVC(kernel="rbf", C=1.0, gamma=0.1)),
    ("RBF(C=1,g=1.0)", SVC(kernel="rbf", C=1.0, gamma=1.0)),
    ("RBF(C=100,g=20)", SVC(kernel="rbf", C=100.0, gamma=20.0)),
]
for label, clf in configs:
    pipe = make_pipeline(StandardScaler(), clf)
    acc = cross_val_score(pipe, X, y, cv=5).mean()
    print(f"{label:17} | 5-fold CV Acc: {acc:.3f}")`,
              language: 'python',
              explanation:
                'Linear SVM hovers near random guessing on rings; moderate RBF (`γ=1.0`) captures the circular boundary cleanly, whereas extreme `C=100, γ=20` starts carving overfitted pockets around noise.',
            },
          ],
          practiceTask:
            'Run a 2D `GridSearchCV` over `C ∈ [0.1, 1, 10, 100]` and `gamma ∈ [0.01, 0.1, 1, 10]` inside a `StandardScaler` pipeline on `make_moons(noise=0.25)` and record the best CV parameters.',
          commonMistakes: [
            'Choosing `RBF` kernel on huge datasets (`n > 50,000`) where `SVC` runtime scales roughly `O(n²)` to `O(n³)` — prefer `LinearSVC` or trees instead!',
            'Confusing the direction of `C` (high `C` = *less* regularization, tighter fit!).',
            'Setting huge `gamma` and mistaking tight islands around training points for true nonlinear signal.',
          ],
          quickRevision: [
            'Write the hinge-loss expression for a single sample `(y ∈ {−1, +1}, score f(x))`.',
            'How do high `C` and high `gamma` independently affect overfitting risk?',
            'Why does RBF-SVM struggle computationally when `n = 200,000` rows?',
          ],
          completionTask:
            'Log your `C × gamma` CV accuracy grid and explain why top-right extreme values lag moderate settings.',
        },
        {
          id: 'lp-s04-d61',
          orderIndex: 5,
          dayNumber: 61,
          title: 'Naive Bayes Classifiers: Conditional Independence & Laplace Smoothing',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Apply Bayes’ theorem under the conditional-independence assumption in log-space and fix zero-probability collapse with Laplace smoothing.',
          explanation:
            'Naive Bayes classifies by choosing the class `c` maximizing `P(c) · Πⱼ P(xⱼ | c)`—assuming features are **conditionally independent given the class** (often "naive" in practice, yet surprisingly strong in text filtering!). Multiplying hundreds of tiny probabilities underflows float64 to `0.0`, so implementations sum **log probabilities** instead: `log P(c) + Σⱼ log P(xⱼ | c)`. If a single word never appeared in class `spam` during training, `P(word | spam) = 0` wipes out the entire product! **Laplace (add-α) smoothing** adds pseudocount `α` (typically `1`) to every numerator and `α · V` (vocabulary size `V`) to the denominator so no probability ever collapses to zero.',
          keyConcepts: [
            'Naive conditional independence: `P(x | c) ≈ Πⱼ P(xⱼ | c)`',
            'Always compute in log-space (`log P(c) + Σ log P(xⱼ | c)`) to stop float underflow',
            'Laplace smoothing: `(count(w, c) + α) / (total_tokens(c) + α·V)` prevents zero-lockout',
            'Predicted *class rankings* are often strong even when raw probabilities are overconfident!',
          ],
          examples: [
            {
              title: 'Log-space Multinomial Naive Bayes with Laplace smoothing from scratch',
              body: 'Scoring a tiny spam/ham message without underflow or unseen-word crashes.',
              code: `import math
from collections import Counter


def train_mnb(docs: list[tuple[list[str], str]], alpha: float = 1.0):
    vocab = {tok for tokens, _ in docs for tok in tokens}
    V = len(vocab)
    class_docs = Counter(label for _, label in docs)
    token_counts = {c: Counter() for c in class_docs}
    total_tokens = {c: 0 for c in class_docs}
    for tokens, label in docs:
        token_counts[label].update(tokens)
        total_tokens[label] += len(tokens)
    return vocab, V, class_docs, token_counts, total_tokens, len(docs), alpha


def predict_mnb(tokens: list[str], model) -> dict[str, float]:
    vocab, V, class_docs, token_counts, total_tokens, n_docs, alpha = model
    scores = {}
    for c, doc_cnt in class_docs.items():
        log_p = math.log(doc_cnt / n_docs)
        for tok in tokens:
            if tok in vocab:
                prob = (token_counts[c][tok] + alpha) / (total_tokens[c] + alpha * V)
                log_p += math.log(prob)
        scores[c] = round(log_p, 3)
    return scores


corpus = [
    (["free", "prize", "click"], "spam"),
    (["free", "cash", "offer"], "spam"),
    (["team", "meeting", "agenda"], "ham"),
    (["project", "review", "meeting"], "ham"),
]
model = train_mnb(corpus, alpha=1.0)
print("Scores for 'free meeting click':", predict_mnb(["free", "meeting", "click"], model))`,
              language: 'python',
              explanation:
                'Even though `"click"` never appeared in `ham`, Laplace `alpha=1.0` gives it a smooth non-zero probability `1 / (6 + V)` instead of crashing `math.log(0)`!',
            },
          ],
          practiceTask:
            'Test what happens when `alpha = 0` on `"free meeting click"`, compare against `alpha = 0.1` and `1.0`, and verify why adding duplicate correlated features makes Naive Bayes overly confident in its posterior probabilities.',
          commonMistakes: [
            'Multiplying raw probabilities `p1 * p2 * ... * p500`, underflowing silently to `0.0` in float64.',
            'Omitting Laplace smoothing (`alpha=0`), letting a single rare unseen word zero out an entire class.',
            'Assuming Naive Bayes outputs well-calibrated probabilities when features are strongly correlated.',
          ],
          quickRevision: [
            'What assumption makes Naive Bayes "naive"?',
            'Why do implementations sum `log P(xⱼ | c)` instead of multiplying raw probabilities?',
            'What exact problem does Laplace smoothing solve?',
          ],
          completionTask:
            'Verify `predict_mnb` ranks `"free offer"` as spam and `"team review"` as ham with zero `math domain error`.',
        },
        {
          id: 'lp-s04-d62',
          orderIndex: 6,
          dayNumber: 62,
          title: 'Gaussian vs Multinomial Naive Bayes for Numeric vs Text Features',
          lessonType: 'LESSON',
          estimatedMinutes: 65,
          objective:
            'Choose the right Naive Bayes likelihood family (`GaussianNB` for continuous bell-shaped data, `MultinomialNB` / `ComplementNB` for counts/TF-IDF, `BernoulliNB` for binary flags).',
          explanation:
            'All Naive Bayes variants share Bayes’ rule and conditional independence—they differ only in how they model `P(xⱼ | c)`! **`GaussianNB`** estimates each continuous feature’s mean `μⱼ,c` and variance `σ²ⱼ,c` per class (watch zero-variance features; `var_smoothing` stabilizes them). **`MultinomialNB`** models non-negative word counts or TF-IDF weights cleanly—fast and competitive as a text baseline! **`BernoulliNB`** models binary presence/absence (`0`/`1`), explicitly penalizing the *absence* of informative words.',
          keyConcepts: [
            '`GaussianNB`: continuous numeric features modeled as per-class bell curves',
            '`MultinomialNB`: non-negative counts/TF-IDF (never pass negative scaled values!)',
            '`BernoulliNB`: binary indicator features (word present vs absent)',
            'Strong speed advantage: single linear pass over data makes NB an ideal text baseline',
          ],
          examples: [
            {
              title: 'Fast TF-IDF + MultinomialNB text classification pipeline',
              body: 'Classifying short support tickets cleanly without passing negative values to `MultinomialNB`.',
              code: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

texts = [
    "invoice failed payment charged twice",
    "refund missing from credit card statement",
    "app crashes on login button tap",
    "screen freezes after password reset",
]
labels = ["billing", "billing", "bug", "bug"]

clf = make_pipeline(TfidfVectorizer(), MultinomialNB(alpha=0.5))
clf.fit(texts, labels)
print("Predicted:", clf.predict(["credit card invoice error", "login screen crash"]))`,
              language: 'python',
              explanation:
                'TF-IDF produces non-negative sparse weights naturally matched to `MultinomialNB`; fitting a `TfidfVectorizer` inside `Pipeline` keeps vocab statistics strictly out of validation folds.',
            },
          ],
          practiceTask:
            'Train `GaussianNB` on `load_iris` and inspect `theta_` (per-class feature means) and `var_` (variances), then compare `MultinomialNB` vs `LogisticRegression` on a 100-sentence synthetic text set inside `TfidfVectorizer` pipelines.',
          commonMistakes: [
            'Applying `StandardScaler()` before `MultinomialNB()` (raises `ValueError: Negative values in data passed to MultinomialNB`).',
            'Fitting `TfidfVectorizer()` on the full text corpus *before* `train_test_split`, leaking test vocabulary and IDF weights.',
            'Using `GaussianNB` directly on raw high-cardinality categorical integers.',
          ],
          quickRevision: [
            'Why does `StandardScaler` break `MultinomialNB`?',
            'Which Naive Bayes variant matches binary `0/1` features vs continuous measurements?',
            'Why must `TfidfVectorizer` live inside a scikit-learn `Pipeline`?',
          ],
          completionTask:
            'Inspect `GaussianNB.theta_` vs class means from Pandas and record CV accuracy for both text pipelines.',
        },
        {
          id: 'lp-s04-d63',
          orderIndex: 7,
          dayNumber: 63,
          title: 'Classifier Comparison Lab: Picking KNN, SVM, NB or Trees',
          lessonType: 'PRACTICE',
          estimatedMinutes: 70,
          objective:
            'Benchmark six distinct classifier families fairly under identical stratified folds, tracking CV accuracy, ROC-AUC, log loss, and fit/predict latency.',
          explanation:
            'No single algorithm wins every dataset ("No Free Lunch"). Today you will run a clean, apples-to-apples comparison across Logistic Regression, Random Forest, HistGradientBoosting, KNN, RBF-SVM, and GaussianNB on identical `StratifiedKFold` splits—ensuring scale-sensitive models wrap `StandardScaler` inside their own `Pipeline`! Measure **fit time**, **predict time**, and **generalization metrics** together so your model-selection decision reflects real engineering constraints (latency, interpretability, calibration, dataset size), not leaderboard tunnel vision.',
          keyConcepts: [
            'Fair benchmarking: identical CV folds + leak-free per-model pipelines',
            'Compare quality *and* system costs: fit ms, inference ms, interpretability, calibration',
            'Algorithm cheat-sheet: Linear (fast/interpretable), Trees (mixed tabular/nonlinear), RBF-SVM (medium dense), NB (sparse text)',
            'Pick simpler model whenever score gap falls well within CV fold std',
          ],
          examples: [
            {
              title: 'Unified 6-classifier stratified benchmark script',
              body: 'Measuring CV ROC-AUC, std, and runtime cleanly across diverse model families.',
              code: `import time
from sklearn.datasets import make_classification
from sklearn.ensemble import HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.naive_bayes import GaussianNB
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = make_classification(n_samples=1000, n_features=12, n_informative=6, random_state=42)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
candidates = {
    "LogReg": make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
    "KNN(9)": make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=9)),
    "SVM(RBF)": make_pipeline(StandardScaler(), SVC(kernel="rbf", probability=False)),
    "GaussianNB": GaussianNB(),
    "RandomForest": RandomForestClassifier(n_estimators=150, random_state=42),
    "HistGBT": HistGradientBoostingClassifier(max_depth=4, random_state=42),
}
for name, pipe in candidates.items():
    t0 = time.perf_counter()
    aucs = cross_val_score(pipe, X, y, cv=cv, scoring="roc_auc")
    ms = (time.perf_counter() - t0) * 1000
    print(f"{name:14} | AUC={aucs.mean():.4f} ± {aucs.std():.4f} | 5-fold={ms:.0f} ms")`,
              language: 'python',
              explanation:
                'Notice `cross_val_score` works with `SVC` decision margins (`probability=False`) directly for `roc_auc`, avoiding slow internal Platt CV when only ranking matters.',
            },
          ],
          practiceTask:
            'Re-run this benchmark on a *linearly separable* dataset and a *noisy concentric/XOR* dataset, then write a crisp 5-line decision guide summarizing which model won each scenario and why.',
          commonMistakes: [
            'Comparing models evaluated on different random train/test splits.',
            'Picking a slow, complex model that beats Logistic Regression by `0.002` when fold std is `±0.015`.',
            'Scaling outside the CV loop before passing `X` to `cross_val_score`.',
          ],
          quickRevision: [
            'When is Logistic Regression preferable to Random Forest even if AUC is 0.01 lower?',
            'Which two classical classifiers fail hardest if `StandardScaler` is omitted?',
            'How do you know whether a 0.005 AUC difference across 5 folds is likely real or noise?',
          ],
          completionTask:
            'Record benchmark tables for both datasets and write your 5-line model-selection matrix.',
        },
      ],
    },
    {
      id: 'mod-s04-10',
      orderIndex: 10,
      title: 'Clustering & Unsupervised Learning',
      dayRange: 'Days 64–70',
      summary: 'Discover hidden structure without labels using K-Means, hierarchical clustering, DBSCAN, PCA, and silhouette diagnostics.',
      estimatedMinutes: 350,
      assessmentNote: 'Segment one unlabeled dataset with K-Means + DBSCAN + PCA projection and interpret cluster profiles.',
      lessons: [
        {
          id: 'lp-s04-d64',
          orderIndex: 1,
          dayNumber: 64,
          title: 'Unsupervised Learning Foundations & Distance Geometry',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Distinguish supervised prediction from unsupervised structure discovery and select suitable distance metrics.',
          explanation:
            'In unsupervised learning, there is no target column `y`—only feature matrix `X`. Algorithms organize points by similarity (clustering), compress correlated dimensions (dimensionality reduction), or flag rare outliers (anomaly detection). Because almost every clustering algorithm compares pairwise distances, **feature scaling is mandatory**: an annual salary ranging `0..2,000,000` completely drowns out age ranging `18..65` under Euclidean distance.',
          keyConcepts: [
            'Tasks: clustering (grouping), dimensionality reduction (compression), anomaly detection.',
            'Euclidean `‖x − y‖₂` vs Manhattan `‖x − y‖₁` vs Cosine distance `1 − (x·y)/(‖x‖‖y‖)`.',
            'Scale numeric features (`StandardScaler`) before distance-based clustering.',
            'Validate clusters quantitatively (silhouette) AND qualitatively (domain usefulness).',
          ],
          examples: [
            {
              title: 'Why scaling changes nearest neighbors',
              body: 'Compare Euclidean distance before vs after standardization.',
              language: 'python',
              code: `import numpy as np
from sklearn.preprocessing import StandardScaler

X = np.array([[22, 500000], [23, 520000], [60, 505000]])
print("Raw dist(0,2):", np.linalg.norm(X[0] - X[2]))
Xs = StandardScaler().fit_transform(X)
print("Scaled dist(0,2):", round(np.linalg.norm(Xs[0] - Xs[2]), 3))`,
              explanation:
                'Raw distance treats the 60-year-old as almost identical to the 22-year-old solely because salary units dominate age units.',
            },
          ],
          practiceTask: 'Compute Euclidean, Manhattan, and Cosine distances between 3 standardized feature vectors and note where Cosine disagrees.',
          commonMistakes: [
            'Running clustering on raw mixed-unit features without scaling.',
            'Treating arbitrary cluster IDs (`0, 1, 2`) as ordinal rankings.',
          ],
          quickRevision: [
            'When is Cosine distance preferred over Euclidean distance?',
            'Why is evaluation harder in unsupervised learning than supervised learning?',
          ],
          completionTask: 'Save a short note comparing Euclidean vs Cosine distance with one example each.',
        },
        {
          id: 'lp-s04-d65',
          orderIndex: 2,
          dayNumber: 65,
          title: 'K-Means Algorithm, Inertia & K-Means++',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective: 'Explain Lloyd’s alternating update loop, inertia (WCSS), and why K-Means++ beats random seeding.',
          explanation:
            'K-Means partitions data into `K` spherical clusters by minimizing **within-cluster sum of squares (inertia)**: `J = Σₖ Σ_{x∈Cₖ} ‖x − μₖ‖²`. Each iteration repeats two steps: (1) assign every point to its nearest centroid `μₖ`, and (2) recompute each centroid as the mean of its assigned points. Because the objective is non-convex, poor random starting centroids cause suboptimal local minima; **K-Means++** spreads initial centroids apart probabilistically proportional to squared distance `D(x)²`.',
          keyConcepts: [
            'Two-step alternating minimization guarantees `J` decreases monotonically until convergence.',
            'Inertia always falls as `K` increases (`J = 0` when `K = n`).',
            'K-Means++ reduces variance across restarts and speeds convergence.',
            'Works best on compact, roughly equal-size spherical clusters; sensitive to outliers.',
          ],
          examples: [
            {
              title: 'Fitting K-Means++ With Scikit-Learn',
              body: 'Inspect cluster labels, centers, and inertia.',
              language: 'python',
              code: `from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.preprocessing import StandardScaler

X, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.7, random_state=42)
Xs = StandardScaler().fit_transform(X)
km = KMeans(n_clusters=4, init="k-means++", n_init=10, random_state=42).fit(Xs)
print("Inertia:", round(km.inertia_, 2), "Centers shape:", km.cluster_centers_.shape)`,
              explanation:
                'Setting `n_init=10` runs multiple K-Means++ initializations and keeps the lowest-inertia solution.',
            },
          ],
          practiceTask: 'Run K-Means on `make_blobs` with 4 clusters using `K = 2..7` and verify how inertia drops steeply until `K=4`.',
          commonMistakes: [
            'Choosing `K` by blindly picking the lowest inertia (which always chooses `K = n`).',
            'Using K-Means on elongated moons or concentric rings where centroids fall in empty space.',
          ],
          quickRevision: [
            'Why does K-Means converge in finite steps?',
            'How does K-Means++ pick each next initial centroid?',
          ],
          completionTask: 'Record inertia across `K = 2..7` and explain why `K = 4` is the true knee.',
        },
        {
          id: 'lp-s04-d66',
          orderIndex: 3,
          dayNumber: 66,
          title: 'Choosing K: Elbow Method & Silhouette Score',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective: 'Combine inertia curves, silhouette coefficients, and domain interpretability to choose `K` rigorously.',
          explanation:
            'For each point `i`, the **silhouette coefficient** compares average distance to its own cluster `a(i)` against average distance to the nearest *other* cluster `b(i)`: `s(i) = (b(i) − a(i)) / max(a(i), b(i))`, ranging from `−1` (misassigned) to `+1` (well separated). While the Elbow plot looks for diminishing inertia returns, silhouette score gives a direct normalized measure of separation and cohesion. Always inspect cluster profiles too—a mathematically clean split that means nothing to the product is unhelpful.',
          keyConcepts: [
            'Silhouette score `s ∈ [−1, +1]`; near `0` indicates overlapping clusters, `< 0` likely misassigned.',
            'Combine Elbow curvature with mean silhouette AND cluster-size balance.',
            'Watch singleton/tiny outlier clusters inflating silhouette artificially.',
            'Fix `random_state` and check stability across bootstrap resamples.',
          ],
          examples: [
            {
              title: 'Sweeping K With Inertia & Silhouette',
              body: 'Print both diagnostics side by side.',
              language: 'python',
              code: `from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

for k in range(2, 8):
    km = KMeans(n_clusters=k, init="k-means++", n_init=10, random_state=42).fit(Xs)
    sil = silhouette_score(Xs, km.labels_)
    print(f"k={k} | inertia={km.inertia_:7.2f} | silhouette={sil:.3f}")`,
              explanation:
                'When Elbow bend and peak silhouette agree, you have strong evidence for `K`.',
            },
          ],
          practiceTask: 'Test overlapping vs well-separated blobs and compare how sharply Elbow and silhouette identify `K`.',
          commonMistakes: [
            'Trusting silhouette blindly without plotting cluster counts per label.',
            'Forgetting silhouette requires `K >= 2` and `K < n`.',
          ],
          quickRevision: [
            'What does a negative silhouette value for point `i` tell you?',
            'Why does `silhouette_score` scale as O(n²) on very large datasets?',
          ],
          completionTask: 'Save your `k=2..7` diagnostic table and chosen `K` justification.',
        },
        {
          id: 'lp-s04-d67',
          orderIndex: 4,
          dayNumber: 67,
          title: 'Hierarchical Agglomerative Clustering & Dendrograms',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective: 'Build bottom-up merge trees and contrast single, complete, average, and Ward linkage.',
          explanation:
            'Agglomerative clustering starts with every point as its own cluster and repeatedly merges the two closest clusters until one root remains, producing a **dendrogram** you can slice at any height to obtain `K` clusters. The choice of **linkage** defines inter-cluster distance: **single** (nearest pair; prone to long chaining), **complete** (farthest pair; compact clusters), **average** (mean pairwise), and **Ward** (minimum variance increase; balanced clusters under Euclidean distance).',
          keyConcepts: [
            'No pre-specified `K` needed before building the dendrogram.',
            'Ward linkage minimizes within-cluster variance gain per merge (Euclidean only).',
            'Single linkage detects arbitrary shapes but suffers chaining across noisy bridges.',
            'Memory/runtime grows ~O(n²)–O(n³), making it ideal for small-to-medium datasets.',
          ],
          examples: [
            {
              title: 'Agglomerative Clustering With Ward Linkage',
              body: 'Compare cluster counts and silhouette scores against K-Means.',
              language: 'python',
              code: `from sklearn.cluster import AgglomerativeClustering
from sklearn.metrics import silhouette_score

agg = AgglomerativeClustering(n_clusters=4, linkage="ward")
labels = agg.fit_predict(Xs)
print("Ward silhouette:", round(silhouette_score(Xs, labels), 3))`,
              explanation:
                'Cutting the dendrogram at the largest vertical jump selects the most distinct cluster hierarchy.',
            },
          ],
          practiceTask: 'Run `single`, `complete`, and `ward` linkage on `make_blobs` with slight noise bridges and compare outputs.',
          commonMistakes: [
            'Applying Ward linkage with non-Euclidean distance metrics.',
            'Calling hierarchical clustering directly on 500,000 rows without sampling/pre-clustering.',
          ],
          quickRevision: [
            'How does `single` linkage differ from `complete` linkage?',
            'Where should you horizontally cut a dendrogram?',
          ],
          completionTask: 'Record silhouette scores for single, complete, average, and Ward linkage.',
        },
        {
          id: 'lp-s04-d68',
          orderIndex: 5,
          dayNumber: 68,
          title: 'DBSCAN: Density-Based Clustering & Noise Detection',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective: 'Identify arbitrarily shaped clusters and explicit outliers (`-1`) using `eps` and `min_samples`.',
          explanation:
            'DBSCAN defines clusters as dense neighborhoods separated by sparse gaps. Given radius `eps` and threshold `min_samples`, a point is a **core point** if its `eps`-ball contains at least `min_samples` points (including itself), a **border point** if reachable from a core point without being core itself, and **noise (`-1`)** otherwise. Unlike K-Means, DBSCAN discovers curved crescents and isolates anomalies automatically—at the cost of struggling when clusters have wildly different densities.',
          keyConcepts: [
            'Three point types: core, border, and noise (`label == -1`).',
            'Never forces outliers into nearby centroids.',
            'Select `eps` using the elbow of the sorted `k`-nearest-neighbor distance plot (`k = min_samples`).',
            'Fails gracefully or splits clusters if densities vary steeply across regions.',
          ],
          examples: [
            {
              title: 'DBSCAN on Non-Convex Moons',
              body: 'Watch DBSCAN separate two interleaved crescents cleanly where K-Means cuts across them.',
              language: 'python',
              code: `from sklearn.cluster import DBSCAN
from sklearn.datasets import make_moons
from sklearn.preprocessing import StandardScaler

X, _ = make_moons(n_samples=300, noise=0.06, random_state=42)
Xs = StandardScaler().fit_transform(X)
db = DBSCAN(eps=0.3, min_samples=5).fit(Xs)
n_clusters = len(set(db.labels_) - {-1})
n_noise = int((db.labels_ == -1).sum())
print(f"Clusters={n_clusters}, noise={n_noise}")`,
              explanation:
                'Subtracting `{-1}` from unique labels gives the true cluster count excluding noise points.',
            },
          ],
          practiceTask: 'Run both K-Means (`K=2`) and DBSCAN (`eps=0.15, 0.3, 0.6`) on `make_moons` and observe under- vs over-merging.',
          commonMistakes: [
            'Forgetting to exclude noise label `-1` when reporting cluster count or silhouette.',
            'Picking `eps` arbitrarily before scaling features.',
          ],
          quickRevision: [
            'Define core, border, and noise points in DBSCAN.',
            'What happens if `eps` is chosen way too large or way too small?',
          ],
          completionTask: 'Save your `eps` sensitivity table showing cluster counts and noise counts.',
        },
        {
          id: 'lp-s04-d69',
          orderIndex: 6,
          dayNumber: 69,
          title: 'Principal Component Analysis (PCA) & Explained Variance',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective: 'Compress correlated features onto orthogonal principal axes while tracking retained variance.',
          explanation:
            'PCA finds orthogonal unit directions (**principal components**, eigenvectors of the covariance matrix) that successively maximize projected variance. After centering/scaling `X`, retaining the top `k` components projects `n × d` down to `n × k` with minimal squared reconstruction error. Inspect the **cumulative explained variance ratio** (often keeping 90–95% of variance) and remember that PCA is **unsupervised** and strictly **linear**—fit it on training data only inside a `Pipeline` to prevent leakage!',
          keyConcepts: [
            'Center/standardize features first; PCA captures variance, not arbitrary unit scale.',
            'Principal components are orthogonal (`PC₁ ⊥ PC₂`) and ordered by eigenvalue `λ₁ ≥ λ₂ ≥ ...`.',
            'PCA maximizes variance, NOT class separability (supervised LDA targets class separation).',
            'Fit PCA on `X_train` only; transform `X_val` and `X_test` with the same basis.',
          ],
          examples: [
            {
              title: 'PCA Projection & Cumulative Variance',
              body: 'Inspect how many components retain >= 95% variance.',
              language: 'python',
              code: `import numpy as np
from sklearn.datasets import load_wine
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

X, _ = load_wine(return_X_y=True)
Xs = StandardScaler().fit_transform(X)
pca = PCA().fit(Xs)
cum = np.cumsum(pca.explained_variance_ratio_)
k95 = int(np.argmax(cum >= 0.95) + 1)
print(f"Components for >=95% variance: {k95} of {X.shape[1]}")`,
              explanation:
                'Dropping collinear redundant directions shrinks noise and speeds up downstream models or 2D plotting.',
            },
          ],
          practiceTask: 'Project the wine dataset to 2D with PCA, inspect component loadings, and report retained variance.',
          commonMistakes: [
            'Fitting `StandardScaler` or `PCA` on the entire dataset before train/test splitting.',
            'Assuming PC1/PC2 automatically stay meaningful across unrelated datasets or nonlinear manifolds.',
          ],
          quickRevision: [
            'Why must you standardize features before running PCA on mixed-scale columns?',
            'Does high variance along PC1 guarantee high predictive power for a label `y`?',
          ],
          completionTask: 'Record `k95` and list the top 2 loaded features for PC1 and PC2.',
        },
        {
          id: 'lp-s04-d70',
          orderIndex: 7,
          dayNumber: 70,
          title: 'Unsupervised Capstone: Customer Segmentation & PCA Check',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Combine scaling, PCA, K-Means, DBSCAN, and cluster profiling into a coherent segmentation report.',
          explanation:
            'Real unsupervised workflows pair quantitative metrics with plain-language cluster personas. After standardizing features, compare K-Means and DBSCAN using silhouette scores, inspect a 2D PCA scatter for separation sanity, and then aggregate **original unscaled feature means/medians per cluster** so stakeholders understand what each group represents (e.g., "high frequency, low basket size"). Never leave raw standardized z-scores as the final business summary.',
          keyConcepts: [
            'Fit scaling + clustering reproducibly (`random_state`), then invert/join back to raw units for reporting.',
            'Profile clusters with count, %, mean, and median per key feature.',
            'Cross-check cluster stability across different random seeds.',
            'Flag isolated DBSCAN noise points for separate anomaly inspection.',
          ],
          examples: [
            {
              title: 'Cluster Profiling Summary Table Pattern',
              body: 'Translate cluster integers into actionable human profiles.',
              language: 'python',
              code: `import pandas as pd
from sklearn.cluster import KMeans
from sklearn.datasets import load_wine
from sklearn.preprocessing import StandardScaler

data = load_wine(as_frame=True)
df = data.data.copy()
Xs = StandardScaler().fit_transform(df)
df["cluster"] = KMeans(n_clusters=3, n_init=10, random_state=42).fit_predict(Xs)
print(df.groupby("cluster")[["alcohol", "flavanoids", "proline"]].mean().round(2))`,
              explanation:
                'Grouping original unscaled columns turns abstract labels (`0, 1, 2`) into concrete interpretable profiles.',
            },
          ],
          practiceTask: 'Run K-Means (`K=3`) and DBSCAN on the wine dataset, profile each cluster in raw units, and summarize which algorithm fit better.',
          commonMistakes: [
            'Reporting cluster means strictly in standardized z-scores that non-technical teammates cannot read.',
            'Choosing a clustering purely by max silhouette when one cluster holds only 1–2 outliers.',
          ],
          quickRevision: [
            'List the 5 steps of an end-to-end unsupervised segmentation workflow.',
            'How do you verify K-Means cluster assignments are not an artifact of one seed?',
          ],
          completionTask: 'Save your cluster profile table and 3-sentence comparison of K-Means vs DBSCAN.',
        },
      ],
    },
    {
      id: 'mod-s04-11',
      orderIndex: 11,
      title: 'Model Evaluation & Feature Engineering',
      dayRange: 'Days 71–77',
      summary: 'Eliminate leakage, master CV, tune hyperparameters responsibly, calibrate metrics, and engineer durable features.',
      estimatedMinutes: 355,
      assessmentNote: 'Audit one end-to-end sklearn Pipeline for zero leakage, proper CV scoring, and calibrated threshold selection.',
      lessons: [
        {
          id: 'lp-s04-d71',
          orderIndex: 1,
          dayNumber: 71,
          title: 'Data Leakage & Proper Train / Validation / Test Splits',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective: 'Identify target, preprocessing, and temporal leakage and enforce clean three-way data partitioning.',
          explanation:
            '**Data leakage** occurs when information unavailable at real-world prediction time sneaks into training—producing dazzling test scores that collapse completely in production. Common culprits include scaling/imputing on the full dataset before splitting, including post-outcome columns (like `account_closed_date` when predicting churn), and random-splitting time-series or grouped user records so future rows leak into training. Lock away a final **test set** touched exactly ONCE at the end, using train + validation (or CV) for all modeling choices.',
          keyConcepts: [
            'Three-way split discipline: Train (fit) → Validation/CV (choose/tune) → Test (final unbiased audit).',
            'Use `GroupKFold` for repeated users/patients and `TimeSeriesSplit` for chronological data.',
            'Put imputers, scalers, encoders, and feature selectors INSIDE `sklearn.pipeline.Pipeline`.',
            'Always question "suspiciously perfect" validation metrics (`0.999` AUC) first!',
          ],
          examples: [
            {
              title: 'Leakage-Free Pipeline Template',
              body: 'Guarantee every fold fits preprocessing strictly on its own training slice.',
              language: 'python',
              code: `from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

pipe = Pipeline([
    ("impute", SimpleImputer(strategy="median")),
    ("scale", StandardScaler()),
    ("model", LogisticRegression(max_iter=1000)),
])
# Each CV fold calls pipe.fit(X_train_fold, y_train_fold) independently!`,
              explanation:
                'Wrapping transforms inside `Pipeline` structurally makes full-dataset preprocessing leakage impossible.',
            },
          ],
          practiceTask: 'List 3 realistic leakage bugs in campus placement prediction (e.g., `offer_package_lpa` feature) and fix a leaky snippet into a `Pipeline`.',
          commonMistakes: [
            'Re-tuning hyperparameters 20 times against the final test set, effectively overfitting test.',
            'Using random splits on stock/demand/log timestamps where future rows inform past predictions.',
          ],
          quickRevision: [
            'What are the 3 main classes of data leakage?',
            'When must you replace `StratifiedKFold` with `GroupKFold` or `TimeSeriesSplit`?',
          ],
          completionTask: 'Save your 3-leakage audit checklist plus a clean `Pipeline` refactor.',
        },
        {
          id: 'lp-s04-d72',
          orderIndex: 2,
          dayNumber: 72,
          title: 'Cross-Validation Strategies & Variance Estimation',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective: 'Choose between K-Fold, Stratified K-Fold, Group K-Fold, and TimeSeriesSplit and read mean ± std.',
          explanation:
            'A single 80/20 split can fluctuate wildly by ±3–5% on small datasets purely by luck of which samples land in validation. **`k`-fold cross-validation** partitions training data into `k` folds, trains `k` times leaving one fold out each time, and aggregates **mean ± standard deviation** across folds. Use **StratifiedKFold** for classification (preserves class proportions in every fold), **GroupKFold** when multiple rows belong to one entity, and **TimeSeriesSplit** when order matters.',
          keyConcepts: [
            'Report `mean ± std` across folds, never just a single lucky split.',
            'Stratify classification folds so rare positives appear evenly.',
            'Nested CV separates hyperparameter selection from outer unbiased generalization estimation.',
            'Higher `k` (e.g., `10`) lowers bias slightly while raising compute cost.',
          ],
          examples: [
            {
              title: 'Comparing Stratified vs TimeSeries Splits',
              body: 'Inspect fold indices visually to prove zero future leakage.',
              language: 'python',
              code: `from sklearn.model_selection import TimeSeriesSplit
import numpy as np

X = np.arange(10).reshape(-1, 1)
tscv = TimeSeriesSplit(n_splits=3)
for fold, (tr, va) in enumerate(tscv.split(X), 1):
    print(f"Fold {fold}: train={tr.tolist()} -> val={va.tolist()}")`,
              explanation:
                'Every validation index is strictly greater than all training indices—matching real deployment in time.',
            },
          ],
          practiceTask: 'Run 5-fold StratifiedKFold across 3 seeds on a small dataset and compare fold variance against a single split.',
          commonMistakes: [
            'Shuffling time-series data before splitting.',
            'Reporting the best single fold score instead of mean ± std across all folds.',
          ],
          quickRevision: [
            'Why does `StratifiedKFold` matter most on imbalanced classification datasets?',
            'What problem does nested cross-validation solve?',
          ],
          completionTask: 'Save your `TimeSeriesSplit` fold trace and seed-variance table.',
        },
        {
          id: 'lp-s04-d73',
          orderIndex: 3,
          dayNumber: 73,
          title: 'Classification Metrics: Precision, Recall, F1, ROC-AUC & PR-AUC',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective: 'Pick business-aligned evaluation metrics for imbalanced problems and tune probability thresholds.',
          explanation:
            'On a 99%-negative fraud dataset, predicting "not fraud" for every transaction scores **99% accuracy** while catching **0% of fraud**! Read the confusion matrix directly: **Precision = TP / (TP + FP)** (when I raise an alarm, how often am I right?), **Recall = TP / (TP + FN)** (how many real positives did I catch?), and **F1 = 2PR / (P + R)** (harmonic mean). **ROC-AUC** evaluates ranking across thresholds, while **PR-AUC (Average Precision)** stays far more honest when positives are rare.',
          keyConcepts: [
            'High recall prioritizes avoiding false negatives (cancer screening, fraud alert).',
            'High precision prioritizes avoiding false positives (spam blocking, auto-rejection).',
            'Default `0.5` probability threshold is arbitrary—tune threshold using precision-recall curve on validation data.',
            'Use PR-AUC alongside ROC-AUC whenever positive class prevalence < 15%.',
          ],
          examples: [
            {
              title: 'Threshold Trade-Off Evaluation',
              body: 'Watch precision rise and recall fall as threshold climbs from 0.2 to 0.8.',
              language: 'python',
              code: `import numpy as np
from sklearn.metrics import average_precision_score, f1_score, precision_score, recall_score

y_true = np.array([0,0,0,0,0,0,1,1,1,0])
probs  = np.array([0.05,0.1,0.2,0.35,0.15,0.4,0.3,0.7,0.9,0.55])
print("PR-AUC:", round(average_precision_score(y_true, probs), 3))
for thr in [0.25, 0.5, 0.65]:
    pred = (probs >= thr).astype(int)
    print(f"thr={thr} | P={precision_score(y_true,pred):.2f} R={recall_score(y_true,pred):.2f} F1={f1_score(y_true,pred):.2f}")`,
              explanation:
                'Separate model **probability ranking** (ROC-AUC/PR-AUC) from the downstream **decision threshold**.',
            },
          ],
          practiceTask: 'Verify hand calculations of P, R, F1 on a 2×2 confusion matrix and check them against `sklearn.metrics`.',
          commonMistakes: [
            'Choosing a model purely on raw accuracy when classes are imbalanced.',
            'Tuning decision threshold on the final test set.',
          ],
          quickRevision: [
            'In spam filtering vs tumor screening, which error (FP vs FN) is costlier?',
            'Why can ROC-AUC look flattering when negatives outnumber positives 100:1?',
          ],
          completionTask: 'Record your threshold trade-off table and pick the optimal threshold for a stated error cost.',
          resources: [
            { type: 'aptitude', label: 'Practice AI/ML Foundations', refId: 'AI/ML Foundations (91–100)' },
          ],
        },
        {
          id: 'lp-s04-d74',
          orderIndex: 4,
          dayNumber: 74,
          title: 'Regression Metrics & Residual Diagnostics',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Interpret MAE, RMSE, MAPE, and R² accurately and spot bias/heteroscedasticity in residuals.',
          explanation:
            'In regression, summary numbers never tell the whole story without checking residuals `eᵢ = yᵢ − ŷᵢ`. **MAE** (`mean |eᵢ|`) treats all errors linearly in target units and resists outliers; **RMSE** (`√mean(eᵢ²)`) penalizes large misses heavily; **R² = 1 − SS_res / SS_tot** compares against predicting the constant mean (and can turn **negative** on bad test predictions!). Always inspect residuals vs predicted values: curved patterns signal missed nonlinearity; fanning width signals heteroscedasticity.',
          keyConcepts: [
            'MAE is robust to rare outliers; RMSE heavily penalizes big tail errors.',
            'Negative test `R²` means the model predicts worse than a flat constant mean baseline.',
            'Avoid MAPE when `yᵢ = 0` or near zero (division blow-up!).',
            'Healthy residuals center roughly symmetrically around `0` with no funnel or U-shape.',
          ],
          examples: [
            {
              title: 'MAE vs RMSE Sensitivity to One Outlier',
              body: 'Compare both metrics on a single extreme residual.',
              language: 'python',
              code: `import numpy as np
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score

y = np.array([10, 12, 14, 16, 18])
pred_ok  = np.array([11, 11, 15, 15, 19])
pred_out = np.array([11, 11, 15, 15, 28])
print("OK  MAE/RMSE/R2:", mean_absolute_error(y, pred_ok), round(root_mean_squared_error(y, pred_ok),2), round(r2_score(y, pred_ok),3))
print("OUT MAE/RMSE/R2:", mean_absolute_error(y, pred_out), round(root_mean_squared_error(y, pred_out),2), round(r2_score(y, pred_out),3))`,
              explanation:
                'One +10 miss lifts MAE from `1.0 → 2.8` while blowing RMSE up from `1.0 → 4.6`!',
            },
          ],
          practiceTask: 'Compute residuals on a simple linear fit of `y = x²` and describe the U-shaped residual signature proving underfitting.',
          commonMistakes: [
            'Assuming `R²` is always bounded between `0` and `1` on unseen test data.',
            'Using MAPE on sales datasets containing zero-demand days.',
          ],
          quickRevision: [
            'When does RMSE vastly exceed MAE?',
            'What does a U-shaped residual plot tell you to try next?',
          ],
          completionTask: 'Save your residual diagnostic check and metric selection guide.',
        },
        {
          id: 'lp-s04-d75',
          orderIndex: 5,
          dayNumber: 75,
          title: 'Feature Engineering: Encoding, Scaling & Transformations',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective: 'Engineer clean numeric, categorical, date, and skewed features inside `ColumnTransformer` without leakage.',
          explanation:
            'Strong features frequently beat swapping algorithms. Handle skewed positive numeric columns (`income`, `duration`) with `log1p` transforms; encode nominal categories with **`OneHotEncoder(handle_unknown="ignore")`** (never arbitrary integers that invent fake ordering for linear/distance models!); extract cyclic or calendar signals from timestamps (`hour`, `day_of_week`); and combine numeric + categorical branches cleanly inside **`ColumnTransformer`** so unseen test categories never crash inference.',
          keyConcepts: [
            '`OneHotEncoder(handle_unknown="ignore")` handles unseen production categories gracefully.',
            'Numeric missing values: impute median/mean + optional missingness indicator column.',
            'Power/log transforms (`np.log1p`) stabilize right-skewed distributions for linear models.',
            'Tree models tolerate unscaled skewed inputs; linear/KNN/SVM/NN models require scaling.',
          ],
          examples: [
            {
              title: 'Mixed Numeric + Categorical ColumnTransformer',
              body: 'Prevent leakage cleanly across heterogeneous tabular columns.',
              language: 'python',
              code: `from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

num_cols = ["cgpa", "projects"]
cat_cols = ["branch"]
pre = ColumnTransformer([
    ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), num_cols),
    ("cat", Pipeline([("imp", SimpleImputer(strategy="most_frequent")), ("oh", OneHotEncoder(handle_unknown="ignore"))]), cat_cols),
])`,
              explanation:
                'Every column group receives domain-appropriate transforms inside a single reusable CV-safe estimator.',
            },
          ],
          practiceTask: 'Extend `pre` with a `log1p` `FunctionTransformer` on a skewed `salary` feature and verify it transforms unseen category `"AI"` safely.',
          commonMistakes: [
            'Applying `pd.get_dummies()` separately on train and test, producing mismatched column widths.',
            'Using `LabelEncoder` on nominal `city` or `branch` names fed into Logistic Regression or KNN.',
          ],
          quickRevision: [
            'Why prefer `OneHotEncoder(handle_unknown="ignore")` over `pd.get_dummies` in pipelines?',
            'Which model families gain the most from `log1p` and `StandardScaler`?',
          ],
          completionTask: 'Build and verify a mixed-type `ColumnTransformer` handling missing + unseen values.',
        },
        {
          id: 'lp-s04-d76',
          orderIndex: 6,
          dayNumber: 76,
          title: 'Hyperparameter Tuning: GridSearchCV vs RandomizedSearchCV',
          lessonType: 'PRACTICE',
          estimatedMinutes: 50,
          objective: 'Tune pipeline parameters efficiently using randomized/grid CV while guarding against search overfitting.',
          explanation:
            'Model parameters (weights, split thresholds) are *learned* during `fit()`; **hyperparameters** (`C`, `max_depth`, `n_neighbors`, `learning_rate`) control model complexity and must be chosen via validation. **GridSearchCV** checks every combination exhaustively (good for 1–2 parameters); **RandomizedSearchCV** samples budgets across wide log-uniform spaces (`1e-4 .. 1e2`), finding strong regions dramatically faster when 3+ hyperparameters matter.',
          keyConcepts: [
            'Double-underscore syntax targets pipeline steps (`model__C`, `model__max_depth`).',
            'Use log-spaced grids (`np.logspace(-3, 2, 6)`) for scale parameters like `C` and `alpha`.',
            'Keep `n_iter` modest and evaluate the final selected winner once on held-out test data.',
            'Watch train-CV gap to ensure tuned settings did not simply memorize training rows.',
          ],
          examples: [
            {
              title: 'Tuning a Pipeline With RandomizedSearchCV',
              body: 'Search regularization `C` safely inside StratifiedKFold.',
              language: 'python',
              code: `import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import RandomizedSearchCV, StratifiedKFold
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
pipe = Pipeline([("sc", StandardScaler()), ("clf", LogisticRegression(max_iter=2000))])
search = RandomizedSearchCV(
    pipe,
    {"clf__C": np.logspace(-3, 2, 20)},
    n_iter=8,
    scoring="roc_auc",
    cv=StratifiedKFold(n_splits=5, shuffle=True, random_state=42),
    random_state=42,
).fit(X, y)
print("Best:", search.best_params_, "CV AUC:", round(search.best_score_, 4))`,
              explanation:
                'Every candidate hyperparameter refits `StandardScaler` cleanly inside every CV fold.',
            },
          ],
          practiceTask: 'Tune `max_depth` and `min_samples_leaf` on a `RandomForestClassifier` with `RandomizedSearchCV` and log train vs CV AUC.',
          commonMistakes: [
            'Searching 500 hyperparameter combos on a 200-row dataset and overfitting validation noise.',
            'Using linear spacing (`0.1, 10, 20, 30`) instead of logarithmic spacing for `C`/`alpha`/`lr`.',
          ],
          quickRevision: [
            'Explain the difference between a learned parameter and a hyperparameter.',
            'Why does `RandomizedSearchCV` usually beat `GridSearchCV` in 4+ dimensions?',
          ],
          completionTask: 'Save your tuned RF vs LogReg CV comparison table.',
        },
        {
          id: 'lp-s04-d77',
          orderIndex: 7,
          dayNumber: 77,
          title: 'Learning Curves, Error Analysis & Feature Selection Checkpoint',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 50,
          objective: 'Diagnose bias vs variance with learning curves and run structured error slicing on hardest failures.',
          explanation:
            'Before inventing complex ensembles, ask **what is actually limiting the model?** Plot **learning curves** (training vs validation score vs sample size): if both converge low → **high bias (underfitting)** (add informative features or richer model); if training stays high while validation lags behind → **high variance (overfitting)** (gather data, regularize, prune features). Then inspect your **20 worst confident errors**—discovering missing signals, noisy labels, or edge segments almost always yields the biggest real gains.',
          keyConcepts: [
            'High bias: train low, val low (more rows rarely help; richer features/model do).',
            'High variance: train high, val low (more rows, regularization, simpler model help).',
            'Slice validation errors by subgroup, missingness, and extreme feature ranges.',
            'Permutation importance measures feature contribution strictly on validation folds (unbiased!).',
          ],
          examples: [
            {
              title: 'Validation Permutation Importance',
              body: 'Measure true drop in AUC when each feature is shuffled on validation data.',
              language: 'python',
              code: `from sklearn.inspection import permutation_importance
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X_tr, X_va, y_tr, y_va = train_test_split(X, y, test_size=0.25, stratify=y, random_state=42)
m = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000)).fit(X_tr, y_tr)
imp = permutation_importance(m, X_va, y_va, scoring="roc_auc", n_repeats=10, random_state=42)
print("Top feature idx:", int(imp.importances_mean.argmax()), "drop:", round(imp.importances_mean.max(), 4))`,
              explanation:
                'Unlike tree impurity importance, permutation importance on held-out rows detects noisy high-cardinality overfitting.',
            },
          ],
          practiceTask: 'Run permutation importance on your tuned model, drop the bottom half zero-impact features, and check whether CV stays flat or improves.',
          commonMistakes: [
            'Collecting 10× more rows for a severely underfitting linear model.',
            'Inspecting training errors instead of held-out validation errors.',
          ],
          quickRevision: [
            'If train AUC = 0.99 and val AUC = 0.72, name 3 high-leverage fixes.',
            'Why is permutation importance on validation safer than default tree `feature_importances_`?',
          ],
          completionTask: 'Document one bias/variance diagnosis and your top 5 permutation-important features.',
        },
      ],
    },
    {
      id: 'mod-s04-12',
      orderIndex: 12,
      title: 'Neural-Network Foundations & Intro Deep Learning',
      dayRange: 'Days 78–84',
      summary: 'Connect linear/logistic regression directly to perceptrons, activations, backprop, SGD/Adam, regularization, and MLPs.',
      estimatedMinutes: 365,
      assessmentNote: 'Implement a tiny 2-layer MLP forward/backward pass in NumPy and train a regularized classifier.',
      lessons: [
        {
          id: 'lp-s04-d78',
          orderIndex: 1,
          dayNumber: 78,
          title: 'From Logistic Regression to the Perceptron & MLP',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective: 'Understand how a single neuron generalizes logistic regression and why stacking hidden layers unlocks nonlinear boundaries.',
          explanation:
            'Every prerequisite you learned—matrix multiplication, dot products, sigmoid, cross-entropy, and gradient descent—converges directly here. A **single neuron** computes `z = w·x + b` followed by a nonlinear activation `a = φ(z)`—which with sigmoid IS logistic regression! Stacking multiple neurons into hidden layers creates a **Multi-Layer Perceptron (MLP)** capable of solving XOR and learning smooth nonlinear feature representations automatically rather than relying solely on hand-crafted polynomial terms.',
          keyConcepts: [
            'Forward equation per layer: `Z⁽ˡ⁾ = A⁽ˡ⁻¹⁾ W⁽ˡ⁾ + b⁽ˡ⁾`, `A⁽ˡ⁾ = φ(Z⁽ˡ⁾)`.',
            'Without nonlinear activations, stacking 10 linear layers collapses into ONE linear matrix.',
            'Output layer matches task: linear (regression), sigmoid (binary), softmax (multi-class).',
            'Use tabular classical models (LogReg/RF/GBT) first; reach for deep nets when signal is high-dimensional or structured.',
          ],
          examples: [
            {
              title: 'Two-Layer Forward Pass in Pure NumPy',
              body: 'Trace exact tensor shapes through an MLP.',
              language: 'python',
              code: `import numpy as np

rng = np.random.default_rng(42)
X = rng.normal(size=(4, 3))         # 4 samples, 3 features
W1, b1 = rng.normal(size=(3, 5)), np.zeros((1, 5))
W2, b2 = rng.normal(size=(5, 1)), np.zeros((1, 1))

H = np.maximum(0, X @ W1 + b1)      # ReLU hidden layer (4, 5)
P = 1 / (1 + np.exp(-(H @ W2 + b2))) # Sigmoid output (4, 1)
print("Hidden:", H.shape, "Probabilities:", np.round(P.ravel(), 3))`,
              explanation:
                'Always verify matrix dimensions (`(4,3) @ (3,5) → (4,5)`) first whenever implementing neural layers.',
            },
          ],
          practiceTask: 'Hand-draw a 2-input → 2-hidden (ReLU) → 1-output network that solves XOR and verify all 4 truth-table outputs in Python.',
          commonMistakes: [
            'Skipping nonlinear activations between hidden layers and wondering why XOR stays unsolved.',
            'Launching deep neural networks on a 150-row spreadsheet before testing Logistic Regression or Random Forest.',
          ],
          quickRevision: [
            'How is a single sigmoid neuron identical to logistic regression?',
            'Why do 3 linear layers without activations equal 1 linear layer?',
          ],
          completionTask: 'Run and verify your 4-point XOR MLP forward pass in NumPy.',
        },
        {
          id: 'lp-s04-d79',
          orderIndex: 2,
          dayNumber: 79,
          title: 'Activation Functions: ReLU, Sigmoid, Tanh & Softmax',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Compare saturation, gradient flow, and output probability semantics across core activation functions.',
          explanation:
            'Activations shape both representation power and how cleanly gradients travel backward. **Sigmoid** (`1/(1+e⁻ᶻ)`) and **tanh** squash extreme values into `(0,1)` / `(−1,1)`, causing derivatives near `0` (**vanishing gradients**) in deep hidden layers. **ReLU** (`max(0, z)`) keeps gradient equal to `1` for positive inputs, making deep training fast—with a mild risk of "dead neurons" staying negative forever. **Softmax** converts a vector of raw class logits into probabilities summing to `1.0`.',
          keyConcepts: [
            'ReLU (`max(0, z)`) is the default hidden-layer baseline; Leaky ReLU avoids dead zero slopes.',
            'Sigmoid/tanh are prone to saturation when `|z|` grows large.',
            'Softmax subtracts `max(z)` first for numerical stability (`exp(z − max(z))`) to prevent overflow.',
            'Pair softmax output with multi-class cross-entropy loss.',
          ],
          examples: [
            {
              title: 'Numerically Stable Softmax in NumPy',
              body: 'Prevent `exp(1000) -> inf` overflow cleanly.',
              language: 'python',
              code: `import numpy as np

def softmax(logits):
    shifted = logits - np.max(logits, axis=-1, keepdims=True)
    exps = np.exp(shifted)
    return exps / np.sum(exps, axis=-1, keepdims=True)

print(np.round(softmax(np.array([[1000.0, 1001.0, 999.0]])), 4))`,
              explanation:
                'Subtracting the row maximum leaves exact output probabilities unchanged because the constant factor cancels in numerator and denominator.',
            },
          ],
          practiceTask: 'Compute derivatives of sigmoid at `z = 0, 3, 6` and explain why sigmoid saturates deep layers faster than ReLU.',
          commonMistakes: [
            'Calling naive `np.exp(logits)` without subtracting `max(logits)` first.',
            'Applying softmax on a single binary output logit instead of sigmoid.',
          ],
          quickRevision: [
            'What is the maximum value of the sigmoid derivative `σ(z)(1 − σ(z))`? (`0.25` at `z = 0`.)',
            'Why does subtracting `max(logits)` not alter softmax probabilities?',
          ],
          completionTask: 'Save your activation comparison table (formula, range, derivative, primary role).',
        },
        {
          id: 'lp-s04-d80',
          orderIndex: 3,
          dayNumber: 80,
          title: 'Loss Functions & Backpropagation Intuition (Chain Rule)',
          lessonType: 'LESSON',
          estimatedMinutes: 55,
          objective: 'Derive how the calculus chain rule propagates output error back into every weight efficiently.',
          explanation:
            '**Backpropagation** is simply the chain rule applied in reverse order from loss `L` to weights, reusing intermediate partial derivatives instead of recomputing them from scratch. Starting from the output error `dZ`, every layer computes three local quantities: gradient on weights `dW`, gradient on bias `db`, and upstream signal `dA_prev` handed to the layer before it. For sigmoid + binary cross-entropy, the derivative simplifies remarkably cleanly to **`dZ = P − y`**, matching logistic regression!',
          keyConcepts: [
            'Backward flow: `L → dZ₂ → (dW₂, db₂, dH) → dZ₁ → (dW₁, db₁)`.',
            'Reverse-mode autodiff computes ALL parameter gradients in one pass instead of `p` finite-difference runs.',
            'Gradient checking: verify analytic grads against central finite differences `(L(w+ε)−L(w−ε))/(2ε)`.',
            'Binary cross-entropy penalizes confident wrong predictions logarithmically (`−log(0.01) ≈ 4.6`).',
          ],
          examples: [
            {
              title: 'Manual 2-Layer Backprop Update Step (NumPy)',
              body: 'Inspect exact gradients and finite-difference match.',
              language: 'python',
              code: `import numpy as np

# Forward on 1 sample: X -> linear -> ReLU -> linear -> sigmoid -> BCE
X = np.array([[1.0, -2.0]])
y = np.array([[1.0]])
W1, W2 = np.array([[0.4, -0.3], [0.2, 0.5]]), np.array([[0.7], [-0.4]])

Z1 = X @ W1
H = np.maximum(0, Z1)
P = 1 / (1 + np.exp(-(H @ W2)))
dZ2 = P - y                     # sigmoid + BCE derivative
dW2 = H.T @ dZ2
dZ1 = (dZ2 @ W2.T) * (Z1 > 0)   # ReLU gate derivative
dW1 = X.T @ dZ1
print("dW2:", np.round(dW2.ravel(), 4), "dW1:\n", np.round(dW1, 4))`,
              explanation:
                'Every hidden neuron whose pre-activation `Z1 <= 0` blocks backward gradient via `(Z1 > 0)`—illustrating ReLU gating directly.',
            },
          ],
          practiceTask: 'Verify `dW2[0, 0]` above numerically using central difference with `eps = 1e-5` and confirm error `< 1e-7`.',
          commonMistakes: [
            'Confusing backpropagation (gradient calculation) with gradient descent (parameter update step).',
            'Forgetting to zero out accumulated gradients between mini-batches in deep frameworks.',
          ],
          quickRevision: [
            'Why is `(P − y)` such a clean gradient for sigmoid + binary cross-entropy?',
            'What happens to `dZ1` when a ReLU unit outputs `0`?',
          ],
          completionTask: 'Save your passing finite-difference gradient check output.',
        },
        {
          id: 'lp-s04-d81',
          orderIndex: 4,
          dayNumber: 81,
          title: 'Optimizers: Batch GD, Mini-Batch SGD, Momentum & Adam',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective: 'Choose learning rates, batch sizes, and optimizers intelligently across smooth and noisy loss landscapes.',
          explanation:
            'Full-batch gradient descent computes an exact step over all `n` rows—too slow for millions of samples. **Mini-batch SGD** updates weights on random slices (e.g., 32–256 rows), balancing vector speed with helpful gradient noise. **Momentum** adds an exponential moving average of past gradients to glide across narrow ravines, while **Adam** tracks both first moment (velocity) and second moment (per-parameter scale) so sparse and steep features progress smoothly with less fragile learning-rate tuning.',
          keyConcepts: [
            'Learning rate `η` is the single most sensitive neural hyperparameter: too high diverges, too low stalls.',
            'Momentum damps zig-zag oscillation along steep narrow valleys.',
            'Adam adapts step size per weight (bias-corrected `m̂ / (√v̂ + ε)`).',
            'Pair learning-rate warmup or cosine/step decay when training longer schedules.',
          ],
          examples: [
            {
              title: 'Mini-Batch Training Loop Pattern (NumPy)',
              body: 'Shuffle indices each epoch so batch order never creates periodic bias.',
              language: 'python',
              code: `import numpy as np

rng = np.random.default_rng(0)
n, batch_size = 100, 32
perm = rng.permutation(n)
for start in range(0, n, batch_size):
    idx = perm[start : start + batch_size]
    print("Batch slice:", len(idx))`,
              explanation:
                '1 epoch = 1 full shuffled pass over all training samples; `ceil(100/32) = 4` optimizer steps per epoch.',
            },
          ],
          practiceTask: 'Train `MLPClassifier(solver="adam")` vs `solver="sgd"` across learning rates `1e-4, 1e-2, 1e-1` and compare loss curves.',
          commonMistakes: [
            'Forgetting to shuffle training rows before slicing mini-batches (causes class-skewed batches!).',
            'Leaving learning rate fixed too high so validation loss oscillates violently.',
          ],
          quickRevision: [
            'Distinguish **epoch**, **batch size**, and **iteration/step**.',
            'What two running averages does Adam maintain for every parameter?',
          ],
          completionTask: 'Record your Adam vs SGD learning-rate convergence comparison.',
        },
        {
          id: 'lp-s04-d82',
          orderIndex: 5,
          dayNumber: 82,
          title: 'Weight Initialization, Normalization & Overfitting Controls',
          lessonType: 'LESSON',
          estimatedMinutes: 50,
          objective: 'Prevent exploding/vanishing activations and overfit using He/Xavier init, weight decay, dropout, and early stopping.',
          explanation:
            'Neural networks have far more parameters than classical models, so they can memorize pure noise effortlessly. Initialize weights to break symmetry without blowing up variance (**Xavier/Glorot** for tanh/sigmoid, **He** for ReLU). During training, combine **L2 weight decay**, **dropout** (randomly masking hidden activations during training only), **batch/layer normalization**, and **early stopping** (halting once validation loss stops improving for `patience` epochs and restoring best weights!).',
          keyConcepts: [
            'Never initialize all weights to `0`—every hidden neuron receives identical gradients forever (symmetry trap!).',
            'He initialization scales variance as `2 / fan_in` for ReLU layers.',
            'Dropout is active strictly during training; disabled during inference/evaluation.',
            'Early stopping restores the lowest-validation-loss checkpoint automatically.',
          ],
          examples: [
            {
              title: 'Regularized MLP With Early Stopping',
              body: 'Prevent memorization on a tabular classification problem.',
              language: 'python',
              code: `from sklearn.datasets import load_breast_cancer
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
mlp = make_pipeline(
    StandardScaler(),
    MLPClassifier(hidden_layer_sizes=(64, 32), alpha=1e-2, early_stopping=True,
                  validation_fraction=0.15, n_iter_no_change=15, max_iter=500, random_state=42),
).fit(X, y)
print("Stopped at epoch:", mlp.named_steps["mlpclassifier"].n_iter_)`,
              explanation:
                'Combining `StandardScaler`, L2 `alpha`, and `early_stopping=True` keeps validation generalization healthy.',
            },
          ],
          practiceTask: 'Compare `alpha=0, early_stopping=False` vs `alpha=0.1, early_stopping=True` on train/val gap.',
          commonMistakes: [
            'Initializing deep weights to all zeros or huge random values (`N(0, 10)`).',
            'Leaving dropout enabled at test/inference time.',
          ],
          quickRevision: [
            'Why do all-zero weights break neural network learning?',
            'How do `alpha` (L2) and `early_stopping` complement each other?',
          ],
          completionTask: 'Save your train vs validation comparison table demonstrating regularization impact.',
        },
        {
          id: 'lp-s04-d83',
          orderIndex: 6,
          dayNumber: 83,
          title: 'Deep Learning Landscape: CNNs, Sequences & Transformers (Conceptual)',
          lessonType: 'LESSON',
          estimatedMinutes: 45,
          objective: 'Understand why specialized architectures exploit image locality, sequence order, and self-attention.',
          explanation:
            'Fully connected MLPs flatten inputs and treat every pixel or token position independently—wasteful for images and text. **CNNs** slide small shared filter kernels across images to detect translation-invariant edges, textures, and shapes. **RNNs/LSTMs** maintain hidden state across time steps for sequential data. **Transformers** replace sequential bottlenecks with **self-attention**, allowing every token in a context window to attend directly to every other token in parallel—powering modern language and multimodal models.',
          keyConcepts: [
            'Inductive bias: match architecture structure to data geometry (spatial → CNN, sequence/text → Transformer, tabular → GBT/RF).',
            'Weight sharing in CNN kernels slashes parameter counts drastically vs dense layers.',
            'Self-attention computes similarity weights (`softmax(QKᵀ / √dₖ) V`) between all token pairs.',
            'Transfer learning fine-tunes pretrained backbones instead of training millions of parameters from scratch.',
          ],
          examples: [
            {
              title: 'Architecture Selection Quick Matrix',
              body: 'Match data modality to the right starting baseline.',
              language: 'text',
              code: `Tabular spreadsheet (rows × cols) -> LogReg / RandomForest / Gradient Boosting FIRST
Images / spatial grids            -> Pretrained CNN or Vision Transformer
Audio / ordered sensors           -> 1D CNN / Temporal models / LSTM
Text / code / long sequences      -> Pretrained Transformer embeddings or fine-tuning`,
              explanation:
                'Strong ML engineers justify *why* a simpler or pretrained architecture fits before training a massive network from scratch.',
            },
          ],
          practiceTask: 'Compute the parameter count of a dense layer mapping a `224×224×3` image to 100 neurons vs a single `3×3×3` conv filter and compare!',
          commonMistakes: [
            'Treating Transformers as mandatory magic for small clean CSV tables.',
            'Ignoring pretrained embeddings/transfer learning when labeled data is scarce.',
          ],
          quickRevision: [
            'Why do CNNs drastically outperform dense MLPs on raw images?',
            'What core equation summarizes scaled dot-product self-attention?',
          ],
          completionTask: 'Record your parameter-count calculation and 4-modality architecture table.',
        },
        {
          id: 'lp-s04-d84',
          orderIndex: 7,
          dayNumber: 84,
          title: 'Neural Baseline vs Classical Benchmark Checkpoint',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 55,
          objective: 'Benchmark a regularized MLP honestly against Logistic Regression and Random Forest using identical CV.',
          explanation:
            'Interviews love candidates who test deep learning with **scientific skepticism** instead of hype. On identical 5-fold StratifiedKFold splits, compare Logistic Regression, Random Forest, and your regularized MLP on ROC-AUC, PR-AUC, fit latency, and interpretability. Notice how on clean tabular datasets, well-tuned classical models frequently tie or beat small MLPs while training in milliseconds and explaining feature drivers effortlessly!',
          keyConcepts: [
            'Identical folds + identical preprocessing discipline = fair model comparison.',
            'Always track inference latency, memory footprint, and explainability alongside AUC.',
            'Save reproducible artifacts (seeds, package versions, CV metrics table).',
            'Document negative findings honestly—proving a simpler model wins is great engineering.',
          ],
          examples: [
            {
              title: 'Fair 3-Model CV Comparison Snippet',
              body: 'Compare classical vs neural models on the exact same folds.',
              language: 'python',
              code: `from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
for name, est in [
    ("LogReg", make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000))),
    ("RF", RandomForestClassifier(n_estimators=200, random_state=42)),
    ("MLP", make_pipeline(StandardScaler(), MLPClassifier(hidden_layer_sizes=(64,32), early_stopping=True, max_iter=500, random_state=42))),
]:
    s = cross_val_score(est, X, y, cv=cv, scoring="roc_auc")
    print(f"{name:6} | AUC={s.mean():.4f} ± {s.std():.4f}")`,
              explanation:
                'Running all three under one CV object reveals immediately whether neural complexity pays off.',
            },
          ],
          practiceTask: 'Execute the benchmark and write a 1-paragraph recommendation stating which model you would ship and why.',
          commonMistakes: [
            'Tuning the MLP exhaustively while leaving classical baselines untuned.',
            'Picking the winner on 0.001 AUC gain without checking fold std or complexity cost.',
          ],
          quickRevision: [
            'Name 2 practical advantages of Logistic Regression over an MLP in regulated industries.',
            'When does an MLP clearly justify its extra compute and tuning cost?',
          ],
          completionTask: 'Save your 3-model CV table and deployment choice rationale.',
        },
      ],
    },
    {
      id: 'mod-s04-13',
      orderIndex: 13,
      title: 'Applied Mini-Project & Final Revision',
      dayRange: 'Days 85–90',
      summary: 'Deliver one clean end-to-end ML mini-project (framing → EDA → pipeline → eval → packaging) and consolidate core revision.',
      estimatedMinutes: 360,
      assessmentNote: 'Complete the end-to-end mini-project repository with reproducible metrics, error analysis, and model card.',
      lessons: [
        {
          id: 'lp-s04-d85',
          orderIndex: 1,
          dayNumber: 85,
          title: 'Mini-Project Day 1: Problem Framing, Baseline & Data Audit',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Define target label, prediction timing, success metric, failure cost, and lock a clean train/test split.',
          explanation:
            'Strong ML projects start with crystal-clear **decision framing** before importing a single model. Pick one focused tabular problem (e.g., predicting student placement readiness, customer churn, or housing price), state **when** prediction occurs (banning post-outcome columns!), lock your held-out test split immediately, audit nulls/duplicates/outliers/class balance on **train only**, and compute a **dumb baseline** (majority class or median) so every future gain is measured honestly.',
          keyConcepts: [
            'Define target `y`, prediction trigger time, allowed input features, and business metric.',
            'Lock `test` split FIRST before inspecting histograms or correlations.',
            'Always compute a trivial baseline score before fitting ML models.',
            'Document dataset provenance, schema, and known biases/gaps.',
          ],
          examples: [
            {
              title: 'One-Page ML Project Framing Sheet',
              body: 'Prevent scope creep and target leakage on Day 1.',
              language: 'markdown',
              code: `- Prediction task: Binary classification (placed=1 / not yet=0)
- Decision time: End of 6th semester (NO 7th-sem offer fields allowed!)
- Primary metric: PR-AUC + Recall@Precision>=0.75
- Dumb baseline: Predict majority class
- Locked split: 80% dev (5-fold CV) / 20% final test (touched once)`,
              explanation:
                'Stating prediction time explicitly catches subtle target leakage immediately.',
            },
          ],
          practiceTask: 'Create your project folder with `README.md`, locked train/test split script, EDA audit on train only, and naive baseline score.',
          commonMistakes: [
            'Running exploratory feature selection across the combined train+test dataset.',
            'Leaving out a trivial baseline score so nobody knows if 78% accuracy is actually good.',
          ],
          quickRevision: [
            'Why must you lock the final test split before EDA?',
            'What question catches most real-world target leakage before coding starts?',
          ],
          completionTask: 'Commit your framing sheet, data-audit summary, and baseline metric.',
        },
        {
          id: 'lp-s04-d86',
          orderIndex: 2,
          dayNumber: 86,
          title: 'Mini-Project Day 2: End-to-End Pipeline & Feature Iteration',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Build a leak-free `ColumnTransformer + Pipeline` and test 2–3 hypothesis-driven feature improvements.',
          explanation:
            'Wrap all preprocessing (imputation, scaling, one-hot encoding, log transforms) and your estimator inside one serializable `Pipeline`. Start with a fast linear baseline (`LogisticRegression` or `Ridge`) to validate plumbing end to end, then add **one feature change at a time** (interaction term, ratio feature, skewed transform, or binned group) and keep it ONLY if mean 5-fold CV improves meaningfully beyond fold standard deviation.',
          keyConcepts: [
            'Keep iteration disciplined: hypothesis → single change → CV score → keep or revert.',
            'Track experiment rows in a compact Markdown table (date, change, CV mean ± std).',
            'Never edit test preprocessing independently of train.',
            'Check runtime and missing/unseen category resilience.',
          ],
          examples: [
            {
              title: 'Experiment Tracking Table (Markdown)',
              body: 'A lightweight honest log beats messy overwritten notebooks.',
              language: 'markdown',
              code: `| Exp | Change | CV AUC (mean ± std) | Decision |
|---|---|---|---|
| v0 | Majority baseline | 0.500 ± 0.000 | Baseline |
| v1 | LogReg + median/OHE | 0.812 ± 0.019 | Keep |
| v2 | Add log1p(skewed_col) | 0.829 ± 0.016 | Keep |
| v3 | Drop zero-perm features | 0.831 ± 0.015 | Keep (simpler) |`,
              explanation:
                'Reviewers immediately trust projects showing systematic hypothesis-driven iteration.',
            },
          ],
          practiceTask: 'Build your reproducible `Pipeline`, run 3 tracked experiments, and keep only changes backed by CV.',
          commonMistakes: [
            'Changing 6 features and the model at once so you cannot tell what actually helped.',
            'Deleting worse experiment rows instead of recording what failed and why.',
          ],
          quickRevision: [
            'Why test one hypothesis at a time inside CV?',
            'When should you prefer a simpler model that ties a complex model within fold std?',
          ],
          completionTask: 'Save your `pipeline.py` script and 4-row experiment table.',
        },
        {
          id: 'lp-s04-d87',
          orderIndex: 3,
          dayNumber: 87,
          title: 'Mini-Project Day 3: Model Selection, Tuning & Final Test Audit',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Compare 3 model families fairly, tune the winner via CV, pick threshold on val, and evaluate test ONCE.',
          explanation:
            'Benchmark your linear baseline against a tree ensemble (`RandomForest` or `HistGradientBoosting`) and one distance/neural candidate (`SVM` or `MLP`) under identical CV folds. Tune the best candidate’s top 2–3 hyperparameters with `RandomizedSearchCV`, calibrate decision threshold on out-of-fold validation probabilities, and ONLY then unlock the held-out **test set** to record your final honest performance metrics and confusion matrix.',
          keyConcepts: [
            'Tune hyperparameters and probability threshold strictly on out-of-fold/validation predictions.',
            'Unlock held-out `test` once for the final reported metrics.',
            'Inspect top 10 errors and check subgroup fairness/reliability where relevant.',
            'Save full metric bundle (`ROC-AUC`, `PR-AUC`, `P/R/F1`, or `MAE/RMSE/R²`).',
          ],
          examples: [
            {
              title: 'Out-of-Fold Probability Threshold Selection',
              body: 'Select operating threshold cleanly without touching `X_test`.',
              language: 'python',
              code: `import numpy as np
from sklearn.metrics import f1_score
from sklearn.model_selection import cross_val_predict

# oof_probs = cross_val_predict(best_pipe, X_dev, y_dev, cv=cv, method="predict_proba")[:, 1]
best_thr, best_f1 = 0.5, 0.0
for thr in np.linspace(0.2, 0.8, 25):
    score = f1_score(y_dev, (oof_probs >= thr).astype(int))
    if score > best_f1:
        best_thr, best_f1 = float(thr), float(score)
print(f"Chosen threshold={best_thr:.3f}, OOF F1={best_f1:.3f}")`,
              explanation:
                'Out-of-fold predictions mirror unseen validation behavior closely without peeking at the test set.',
            },
          ],
          practiceTask: 'Finalize model selection, record out-of-fold threshold choice, unlock test ONCE, and analyze your top 5 worst mistakes.',
          commonMistakes: [
            'Re-running tuning after seeing a disappointing test score (leaks test into decisions).',
            'Reporting only accuracy without confusion matrix or subgroup breakdown.',
          ],
          quickRevision: [
            'Why use `cross_val_predict` for threshold tuning instead of training-set probabilities?',
            'What should you do honestly if your final test score is slightly lower than CV?',
          ],
          completionTask: 'Log your final test metrics, confusion matrix, and 5-error slice analysis.',
        },
        {
          id: 'lp-s04-d88',
          orderIndex: 4,
          dayNumber: 88,
          title: 'Mini-Project Day 4: Model Serialization, Inference Script & Model Card',
          lessonType: 'PROJECT',
          estimatedMinutes: 60,
          objective: 'Package the trained pipeline cleanly with `joblib`, schema validation, and an honest Model Card.',
          explanation:
            'A Jupyter notebook buried on your laptop is hard to reuse; a clean `train.py` + `predict.py` pair loading one serialized `Pipeline` (`joblib.dump`) behaves like real software. Always validate incoming input columns/types before calling `.predict()`, handle unexpected nulls safely, and publish a concise **Model Card** documenting intended use, non-intended use, training data scope, final metrics, failure modes, and refresh triggers.',
          keyConcepts: [
            'Serialize the ENTIRE `Pipeline` (preprocessing + estimator) as one artifact.',
            'Validate inference input schema (`required columns`, numeric bounds, types).',
            'Write a Model Card listing limitations and scenarios where the model MUST NOT be used.',
            'Pin exact Python/package dependencies in `requirements.txt`.',
          ],
          examples: [
            {
              title: 'Safe Save & Reload Pattern',
              body: 'Keep preprocessing and model strictly coupled across training and serving.',
              language: 'python',
              code: `import joblib
import pandas as pd

# After fitting best_pipe on X_dev, y_dev:
# joblib.dump(best_pipe, "artifacts/model_v1.joblib")

# In predict.py:
def predict_single(pipe, payload: dict, required_cols: list[str], threshold: float = 0.5):
    missing = [c for c in required_cols if c not in payload]
    if missing:
        raise ValueError(f"Missing required features: {missing}")
    row = pd.DataFrame([payload])[required_cols]
    prob = float(pipe.predict_proba(row)[0, 1])
    return {"probability": round(prob, 4), "label": int(prob >= threshold)}`,
              explanation:
                'Checking required keys and enforcing column order prevents silent inference bugs in production.',
            },
          ],
          practiceTask: 'Create `train.py`, `predict.py`, `requirements.txt`, and `MODEL_CARD.md`, and verify a fresh CLI run predicts cleanly on 2 sample JSON payloads.',
          commonMistakes: [
            'Saving the bare estimator without its `StandardScaler`/`OneHotEncoder` pipeline.',
            'Loading untrusted `.joblib`/pickle files from strangers (security risk: arbitrary code execution!).',
          ],
          quickRevision: [
            'Why should `predict.py` reject missing columns explicitly instead of silently filling zeros?',
            'Name 4 essential sections of a trustworthy Model Card.',
          ],
          completionTask: 'Verify `train.py → predict.py` round-trip and commit `MODEL_CARD.md`.',
        },
        {
          id: 'lp-s04-d89',
          orderIndex: 5,
          dayNumber: 89,
          title: 'Comprehensive ML Revision: Math, Algorithms & Trade-Offs',
          lessonType: 'REVISION',
          estimatedMinutes: 60,
          objective: 'Consolidate assumptions, scaling rules, complexities, and interview trade-offs across all ML families.',
          explanation:
            'Technical ML interviews probe **why** one choice fits better than another rather than memorized API calls. Review every core family side by side: Linear/Logistic (interpretable, convex, needs scaling), Trees/RF (nonlinear, scale-invariant, handles interactions), KNN (lazy, O(nd) query cost, breaks in high dimensions), SVM (margin maximization + kernels, sensitive to `C`/`γ`/scaling), Naive Bayes (fast text baseline, strong independence assumption), K-Means/DBSCAN/PCA (unsupervised geometry).',
          keyConcepts: [
            'Scaling required: Linear+reg, Logistic, KNN, SVM, K-Means, PCA, Neural Nets.',
            'Bias-variance knob: `α`/`1/C` (regularization), `max_depth`, `K` neighbors, `patience`.',
            'Probability calibration: SVM margins ≠ probabilities; inspect calibration curves before acting on raw scores.',
            'Data beats fancy tuning: leakage checks, clean labels, right metric, smart features.',
          ],
          examples: [
            {
              title: 'Rapid Interview Recall Flash-Prompts',
              body: 'Answer each aloud in 30 seconds before reading notes.',
              language: 'text',
              code: `1. L1 vs L2 regularization geometric difference? (L1 induces sparsity; L2 shrinks smoothly.)
2. Why use log-loss instead of MSE for logistic regression? (Convexity + proper likelihood.)
3. Random Forest vs Gradient Boosting? (Parallel bagging lowers variance vs sequential boosting lowers bias.)
4. Why can 99% accuracy still mean a useless model? (Severe class imbalance.)
5. How do you detect data leakage fast? (Suspiciously high CV, post-outcome cols, pre-split transforms.)`,
              explanation:
                'Tight 30-second answers reflect deep conceptual clarity during ML screening rounds.',
            },
          ],
          practiceTask: 'Fill a one-page cheat sheet from memory covering scaling need, linearity, outlier sensitivity, and key hyperparameter for all 8 algorithms.',
          commonMistakes: [
            'Saying Random Forest boosts sequentially or Gradient Boosting bags independently.',
            'Confusing high variance (overfitting) with high bias (underfitting).',
          ],
          quickRevision: [
            'Contrast Bagging (RF) vs Boosting (GBT) in terms of bias and variance.',
            'Why is Naive Bayes still surprisingly strong for short text spam filtering?',
          ],
          completionTask: 'Complete your 1-page algorithm trade-off sheet from memory and grade gaps.',
        },
        {
          id: 'lp-s04-d90',
          orderIndex: 6,
          dayNumber: 90,
          title: 'Final ML Mock Interview & Portfolio Wrap-Up',
          lessonType: 'ASSESSMENT',
          estimatedMinutes: 60,
          objective: 'Present your end-to-end mini-project clearly, answer follow-up ML probe questions, and define next growth goals.',
          explanation:
            'Closing the 90-day series means turning knowledge into articulate engineering communication. Rehearse a crisp **3-minute walkthrough** of your mini-project covering problem framing, leakage controls, baseline vs final CV/test results, error analysis, and limitations. Follow it with a self-graded mock answering 5 conceptual prompts (bias-variance, imbalanced metrics, CV splits, regularization, neural vs tabular choice) without notes. You now have real foundations ready for deeper specialized study in deep learning, NLP, or MLOps.',
          keyConcepts: [
            'Walk through decisions and evidence, not line-by-line library imports.',
            'State exact metrics honestly (mean ± std CV + final test) and highlight what failed too.',
            'Propose one concrete v2 improvement grounded in your error analysis.',
            'Pair this track with Series 02 (SQL) and Series 10 (Portfolio) for strong data/ML applications.',
          ],
          examples: [
            {
              title: '3-Minute ML Project Defense Outline',
              body: 'Structure your story clearly for hiring panels.',
              language: 'markdown',
              code: `0:00–0:30  Problem, prediction time & why PR-AUC beats accuracy here.
0:30–1:15  Leak-free Pipeline, CV strategy & majority baseline.
1:15–2:00  Feature experiments (kept vs reverted) & 3-model comparison.
2:00–2:35  Final locked test score, threshold & worst error slice found.
2:35–3:00  Model Card limits & next iteration plan.`,
              explanation:
                'Every interviewer listening to this hears discipline, statistical rigor, and ownership.',
            },
          ],
          practiceTask: 'Deliver your 3-minute project defense aloud once, polish your README + Model Card, and complete 10 mixed Probability & AI/ML Foundations drills.',
          commonMistakes: [
            'Claiming test accuracy jumped without describing the split or baseline.',
            'Hiding limitations instead of naming known edge cases and data gaps proactively.',
          ],
          quickRevision: [
            'Which single concept from Days 1–90 changed how you think about ML most?',
            'What exact next project or specialization builds directly on your mini-project?',
          ],
          completionTask:
            'Publish your mini-project README + Model Card and finish your self-graded mock. Series 04 complete!',
          resources: [
            { type: 'aptitude', label: 'Review AI/ML Foundations Bank', refId: 'AI/ML Foundations (91–100)' },
            { type: 'aptitude', label: 'Review Probability Drills', refId: 'Probability' },
          ],
        },
      ],
    },
  ],
};



