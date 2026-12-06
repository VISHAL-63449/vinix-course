import type { CourseCurriculumSpec } from "../curriculum-data";
import type { RichTopicContent } from "./web-frontend";

export const EXPAND_PYTHON_MODULES: CourseCurriculumSpec["modules"] = [
  {
    title: "Module 1: Python Core, Types, Operators & Control Flow",
    description:
      "Indentation & REPL, virtual environments, I/O formatting, primitive types & mutability, Python operators, truthiness, match/case conditionals, sequence slicing, and loop idioms.",
    topics: [
      {
        title: "Introduction",
        subtopics: "Interpreted Bytecode, 4-Space Indentation, REPL, Batteries-Included Standard Lib",
      },
      {
        title: "Environment and Virtual Environments",
        subtopics: "python -m venv .venv, pip install, requirements.txt, Clean VS Code Setup",
      },
      {
        title: "Input, Output Formatting & f-Strings",
        subtopics: "input() Parsing, print(sep/end), f-String Alignment, Precision, Debug f'{x=}'",
      },
      {
        title: "Variables",
        subtopics: "Dynamic Object References, int/float/str/bool/None, Unpacking, PEP 8 & Type Hints",
      },
      {
        title: "Numeric, Boolean & None Types",
        subtopics: "Arbitrary-Precision int, IEEE-754 float vs Decimal, bool Subclass of int, None Sentinel",
      },
      {
        title: "Type Conversion & Mutability Basics",
        subtopics: "Explicit Casting int/float/str, id() Object Identity, Mutable list vs Immutable str/tuple",
      },
      {
        title: "Operators",
        subtopics: "True / vs Floor // Division, Exponent **, Chained Comparisons, is None vs ==, in",
      },
      {
        title: "Bitwise, Membership & Identity Operators",
        subtopics: "Bitwise & | ^ ~ << >>, Bitmasks, in / not in Complexity, is vs == Interning",
      },
      {
        title: "Truthiness & Short-Circuit Evaluation",
        subtopics: "bool() Falsy Rules, and/or Return Values, Guarded Evaluation, any() & all()",
      },
      {
        title: "Conditional Statements",
        subtopics: "if/elif/else Order, Truthy/Falsy Empty Checks, Inline Ternary, match/case 3.10+",
      },
      {
        title: "Structural Pattern Matching (match-case)",
        subtopics: "Literal & OR Patterns, Sequence/Mapping Unpacking, Guards (if), Class Patterns",
      },
      {
        title: "Sequence Indexing & Slicing",
        subtopics: "Zero & Negative Indexing, [start:stop:step], Reversing [::-1], slice() Objects",
      },
      {
        title: "Loops",
        subtopics: "for in Sequences, range(), enumerate(), zip(), while, break/continue & loop-else",
      },
      {
        title: "Loop Else, enumerate() & zip()",
        subtopics: "for-else Search Completion, enumerate(start=1), zip(strict=True), itertools.zip_longest",
      },
      {
        title: "Nested Loops & Control Flow Patterns",
        subtopics: "2D Grid Traversal, Early Return vs Nested Flags, Guard Clauses, Sentinel while Loops",
      },
    ],
  },
  {
    title: "Module 2: Functions, Containers, Comprehensions, Strings & OOP",
    description:
      "Functions, *args/**kwargs unpacking, functional helpers, type hints, containers, dict merging, comprehensions, strings & regex, packaging, OOP, properties/dunders, and dataclasses.",
    topics: [
      {
        title: "Functions",
        subtopics: "Positional/Keyword Args, Mutable Default=None Fix, *args/**kwargs, lambda, Docstrings",
      },
      {
        title: "*args, **kwargs & Sequence Unpacking",
        subtopics: "Variadic Parameters, Starred Iterable Unpacking, Dict ** Merging, Positional-Only / & Keyword-Only *",
      },
      {
        title: "Lambda, map(), filter() & functools.reduce",
        subtopics: "Anonymous Single-Expression Functions, Lazy map/filter Iterators, sort(key=), reduce() Accumulation",
      },
      {
        title: "Type Hints & the typing Module",
        subtopics: "PEP 484 Annotations, Union | None, list[T]/dict[K,V], Callable, Protocol & mypy Checking",
      },
      {
        title: "Data Structures",
        subtopics: "List Slicing, Immutable Tuple, Dict O(1) .get(), Set Deduplication & Set Algebra",
      },
      {
        title: "Tuples, NamedTuples & Sets",
        subtopics: "Immutability & Hashability, Single-Element (x,), typing.NamedTuple, frozenset & Set Operations",
      },
      {
        title: "Dictionary Merging, defaultdict & Counter",
        subtopics: "Merge | & |= (3.9+), setdefault vs defaultdict, Counter.most_common(), Dict Key Ordering",
      },
      {
        title: "Comprehensions and Iterators",
        subtopics: "List/Dict/Set Comprehensions, Filtering Conditions, any()/all(), Sorted Keys",
      },
      {
        title: "Strings",
        subtopics: "Immutability, Slicing [::-1], strip/split/join O(n), f-String Format Specifiers",
      },
      {
        title: "Regular Expressions with the re Module",
        subtopics: "Raw Strings r'', re.search/findall/sub, Compiled Patterns, Named Capture Groups (?P<name>)",
      },
      {
        title: "Modules and Packages",
        subtopics: "import/from As, __name__ == '__main__', Package __init__.py, datetime/math/random",
      },
      {
        title: "Packaging with pip & pyproject.toml",
        subtopics: "PEP 621 [project] Table, Editable Installs pip install -e ., Build Backends, Entry-Point Scripts",
      },
      {
        title: "OOP",
        subtopics: "class & __init__, Class vs Instance Attributes, @property Validation, __str__/__repr__",
      },
      {
        title: "Properties & Dunder (Magic) Methods",
        subtopics: "@property Getters/Setters, __eq__/__lt__/__hash__, __len__/__getitem__, __call__ Objects",
      },
      {
        title: "Dataclasses & Immutable Models",
        subtopics: "@dataclass Boilerplate Removal, field(default_factory=list), frozen=True, slots=True & __post_init__",
      },
    ],
  },
  {
    title: "Module 3: Inheritance, Files, Exceptions, Advanced Python & Capstone",
    description:
      "Inheritance, file I/O, context managers, pathlib, JSON/CSV pipelines, exceptions, logging/debugging, decorators/generators, datetime/collections, memory/GC, concurrency, asyncio, pytest, and Library System project.",
    topics: [
      {
        title: "Inheritance and Polymorphism",
        subtopics: "Subclassing, super().__init__, Method Overriding, Duck Typing & ABC Contracts",
      },
      {
        title: "File Handling",
        subtopics: "with open UTF-8 Context Managers, pathlib.Path, Streaming Lines, json & csv Modules",
      },
      {
        title: "Context Managers & the with Protocol",
        subtopics: "__enter__/__exit__ Lifecycle, Exception Suppression, @contextmanager Generator, ExitStack",
      },
      {
        title: "pathlib & OS Automation",
        subtopics: "Path Cross-Platform Joins, glob/rglob, read_text/write_text, shutil & subprocess.run",
      },
      {
        title: "JSON & CSV Data Pipelines",
        subtopics: "json.load/dump & Custom Encoders, csv.DictReader/DictWriter, newline='', Streaming Large Files",
      },
      {
        title: "Exception Handling",
        subtopics: "Specific try/except/else/finally, raise Validation Errors, Custom Exception Classes",
      },
      {
        title: "Logging & Interactive Debugging",
        subtopics: "logging Levels vs print(), RotatingFileHandler, Structured Formatters, pdb & breakpoint()",
      },
      {
        title: "Decorators and Generators",
        subtopics: "@functools.wraps Decorators, @lru_cache, lazy yield Generators & O(1) RAM Streams",
      },
      {
        title: "datetime & collections Utilities",
        subtopics: "Timezone-Aware datetime/zoneinfo, timedelta, deque Ring Buffers, ChainMap",
      },
      {
        title: "Advanced Python",
        subtopics: "@dataclass Models, collections Counter/defaultdict, Type Annotations, Logging & Pytest",
      },
      {
        title: "Memory Management & Garbage Collection",
        subtopics: "Reference Counting sys.getrefcount, Cyclic gc Module, Weak References, __slots__ Footprint",
      },
      {
        title: "Multiprocessing vs Threading & the GIL",
        subtopics: "Global Interpreter Lock (GIL), I/O-Bound ThreadPoolExecutor, CPU-Bound ProcessPoolExecutor",
      },
      {
        title: "Asynchronous Programming with asyncio",
        subtopics: "Event Loop, async def Coroutines, await, asyncio.gather & TaskGroup, Async Contexts",
      },
      {
        title: "Unit Testing with pytest & unittest",
        subtopics: "Assertions & pytest.raises, @pytest.fixture Setup, @pytest.mark.parametrize, Mocking & Coverage",
      },
      {
        title: "Mini Project: Library Management System",
        subtopics: "OOP Book & Library Classes, Custom Exceptions, O(1) ISBN Dict & JSON Persistence",
      },
    ],
  },
];

export const EXPAND_AI_MODULES: CourseCurriculumSpec["modules"] = [
  {
    title: "Module 1: AI Foundations, Search, Probability & Data Pipelines",
    description:
      "Intelligent agents, probability & Bayes' theorem, linear algebra for ML, graph search & CSPs, adversarial Minimax, leakage-free feature engineering, and NumPy/Pandas EDA.",
    topics: [
      {
        title: "Introduction",
        subtopics: "AI vs ML vs Deep Learning vs GenAI, Intelligent Agents (PEAS), Narrow AI & Ethics",
      },
      {
        title: "AI Fundamentals",
        subtopics: "State-Space Formulation, Environment Types, Propositional Logic, Bayes' Theorem Updates",
      },
      {
        title: "Probability & Bayes' Theorem for AI",
        subtopics: "Conditional Probability, Prior/Likelihood/Posterior Updates, Naive Bayes Assumption, Log-Probabilities",
      },
      {
        title: "Linear Algebra: Vectors & Matrices",
        subtopics: "Dot Products & Cosine Similarity, Matrix Multiplication Shapes, Eigenvalues/SVD Intuition, NumPy Broadcasting",
      },
      {
        title: "Search Algorithms",
        subtopics: "Uninformed BFS/DFS, Uniform-Cost Dijkstra, Informed A* Search f(n)=g(n)+h(n)",
      },
      {
        title: "Heuristics and Game Playing",
        subtopics: "Admissible vs Consistent Heuristics, Manhattan Distance, Minimax & Alpha-Beta Pruning",
      },
      {
        title: "Constraint Satisfaction Problems (CSP)",
        subtopics: "Variables/Domains/Constraints, Backtracking Search, MRV & Forward Checking, AC-3 Arc Consistency",
      },
      {
        title: "Data Processing",
        subtopics: "Imputation, One-Hot vs Ordinal Encoding, StandardScaler & Zero-Leakage Pipelines",
      },
      {
        title: "Exploratory Data Analysis & NumPy",
        subtopics: "Vectorized NumPy Arrays, Pandas Grouping/Outliers, Correlation & Distribution Checks",
      },
      {
        title: "Pandas Feature Engineering & Leakage Prevention",
        subtopics: "Temporal & Target-Safe Features, ColumnTransformer, Target Encoding Out-of-Fold, GroupKFold",
      },
    ],
  },
  {
    title: "Module 2: Machine Learning, Evaluation & Neural Deep Learning",
    description:
      "ML paradigms, regression/classification, trees & gradient boosting, clustering/PCA, evaluation/tuning, neural nets, backpropagation/optimizers, regularization, and deep learning.",
    topics: [
      {
        title: "Machine Learning",
        subtopics: "Train/Val/Test Splits, Bias-Variance Tradeoff, Preventing Overfitting & Underfitting",
      },
      {
        title: "Supervised Regression and Classification",
        subtopics: "Linear/Ridge Regression, Logistic Regression, Decision Trees, Random Forest & Gradient Boosting",
      },
      {
        title: "Decision Trees & Random Forests",
        subtopics: "Gini Impurity & Entropy Splits, max_depth Pruning, Bagging & Out-of-Bag Error, Feature Importance",
      },
      {
        title: "Gradient Boosting: XGBoost & LightGBM",
        subtopics: "Residual Fitting, Learning Rate Shrinkage, Histogram Split Finding, Early Stopping on Validation",
      },
      {
        title: "Unsupervised Clustering and PCA",
        subtopics: "K-Means Centroids & Elbow Method, Hierarchical Clustering, PCA Dimensionality Reduction",
      },
      {
        title: "Model Evaluation and Hyperparameter Tuning",
        subtopics: "Confusion Matrix, Precision/Recall/F1/ROC-AUC, MSE/RMSE, K-Fold Cross-Validation & GridSearch",
      },
      {
        title: "Neural Networks",
        subtopics: "Weights & Bias, ReLU/Sigmoid/Softmax, MSE & Cross-Entropy Loss, Backprop & Adam Loop",
      },
      {
        title: "Backpropagation & Optimizers (SGD & Adam)",
        subtopics: "Computational Graph Chain Rule, Vanishing Gradients, Momentum vs AdamW, Cosine LR Schedules",
      },
      {
        title: "Regularization: Dropout & BatchNorm",
        subtopics: "L1/L2 Weight Decay, Inverted Dropout (train vs eval), BatchNorm vs LayerNorm, Early Stopping",
      },
      {
        title: "Deep Learning",
        subtopics: "CNNs, Transformers & Self-Attention, Skip Connections, Dropout & Transfer Learning",
      },
    ],
  },
  {
    title: "Module 3: NLP, Vision, LLMs, RAG, Serving & AI Chatbot",
    description:
      "NLP embeddings, Transformer self-attention, Computer Vision, Generative AI, LoRA fine-tuning, RAG vector DBs, AI agents & tool calling, AI tools, serving/guardrails, and Chatbot project.",
    topics: [
      {
        title: "NLP",
        subtopics: "BPE Tokenization, TF-IDF vs Dense Embeddings, Cosine Similarity & HuggingFace Pipelines",
      },
      {
        title: "Transformer & Self-Attention Architecture",
        subtopics: "Query/Key/Value Scaled Dot-Product Attention, Multi-Head Projections, Positional Encodings, Decoder KV Cache",
      },
      {
        title: "Computer Vision",
        subtopics: "Image Tensors (HWC), BGR vs RGB Fix, Classification/Detection/Segmentation & Box IoU",
      },
      {
        title: "Generative AI",
        subtopics: "LLM Context Windows, Temperature Sampling, System Prompts, Few-Shot & Structured JSON Tools",
      },
      {
        title: "Fine-Tuning & LoRA (PEFT)",
        subtopics: "Instruction Tuning vs RAG, Low-Rank Adaptation (r, alpha), QLoRA 4-Bit Quantization, Catastrophic Forgetting",
      },
      {
        title: "RAG and Vector Databases",
        subtopics: "Chunking, Dense Indexing (HNSW/pgvector/Chroma), Top-K Grounding & Citation Prompts",
      },
      {
        title: "AI Agents & Function Calling",
        subtopics: "ReAct Thought-Action-Observation Loops, JSON Schema Tool Contracts, Memory & Max-Step Budgets",
      },
      {
        title: "AI Tools",
        subtopics: "Hugging Face Hub, Singleton FastAPI Inference APIs, Pydantic Schemas & LLM Evals",
      },
      {
        title: "Model Serving, Evaluation & Guardrails",
        subtopics: "vLLM/ONNX Batching & Latency P95, LLM-as-a-Judge Evals, Prompt Injection Defense & PII Redaction",
      },
      {
        title: "Mini Project: AI Chatbot Application",
        subtopics: "Threshold-Gated RAG Retriever, Bounded Multi-Turn History & Grounded Tutor Endpoint",
      },
    ],
  },
];

export const EXPAND_PYTHON_AI_CONTENT: Record<string, Record<string, RichTopicContent>> = {
  Python: {
    "Input, Output Formatting & f-Strings": {
      introduction:
        "Every interactive command-line tool, data report, and diagnostic script communicates through standard input (`stdin`) and standard output (`stdout`). In Python, `input()` always returns a raw `str` that must be stripped and parsed into numbers or booleans before computation, while `print()` gives flexible control over separators, line endings, and output streams.\n\nFor formatting output, Python 3.6+ f-strings (`f\"...\"`) replaced older `%` formatting and verbose `.format()` calls by embedding expressions directly inside string literals with a rich mini-language for alignment, thousands separators, fixed decimal precision, and Python 3.8+ self-documenting debug output (`f\"{total=}\"`).",
      explanation:
        "### How It Works\nWhen `input(prompt)` runs, Python flushes `prompt` to `stdout`, blocks until the user presses Enter, strips the trailing newline, and returns a `str`. Because `input()` never auto-converts numbers, arithmetic requires explicit parsing (`int()`, `float()`) wrapped in validation.\n\n- **`print()` Parameters:** `print(*objects, sep=' ', end='\\n', file=sys.stdout, flush=False)` joins arguments with `sep` and terminates with `end`. Passing `end=''` keeps output on the same line for progress indicators.\n- **f-String Format Specifiers:** Inside `{expr:spec}`, `:.2f` rounds floats to 2 decimal places, `:,` inserts comma thousands separators, `:>10` right-aligns in a 10-character column, and `:.1%` multiplies by 100 with a percent sign.\n- **Self-Documenting Debug (`=`):** Writing `f\"{latency_ms=:.1f}\"` evaluates to `'latency_ms=42.7'`, eliminating repetitive debug print boilerplate.\n\n### Key Comparison / Rules\n- **f-Strings vs `.format()` vs `%`:** Always prefer f-strings for inline readability and C-level speed; reserve `.format()` only when loading user-supplied or translated template strings from config files.\n- **Always `.strip()` User Input:** Users accidentally paste leading or trailing spaces; call `raw = input().strip()` before comparing or converting.\n\n### Common Mistakes & Fixes\n- **Adding `input()` Directly to an Integer:** `age = input('Age: '); age + 1` raises `TypeError`. Fix: Convert with `int(input('Age: ').strip())` inside a `try/except ValueError` block.\n- **Formatting Inside Loops with `+` Concatenation:** Building multi-column tables by concatenating strings is error-prone. Fix: Use fixed-width f-string alignment (`f\"{name:<18} {score:>6.2f}\"`).",
      concepts: [
        {
          term: "input() Always Returns str",
          detail: "Even if a user types `42`, `input()` returns the string `'42'`. You must explicitly convert it with `int()`, `float()`, or `Decimal()` before performing numeric calculations.",
        },
        {
          term: "print(sep=..., end=...)",
          detail: "The `sep` keyword controls what sits between multiple arguments (default single space), while `end` controls what follows the last argument (default newline `'\\n'`).",
        },
        {
          term: "f-String Mini-Language",
          detail: "After a colon inside `{value:spec}`, Python accepts alignment (`<`, `>`, `^`), width, grouping (`,`, `_`), and precision (`.2f`, `.1%`) without extra helper calls.",
        },
        {
          term: "Debug Specifier f'{expr=}'",
          detail: "Introduced in Python 3.8, appending `=` inside braces prints both the source expression text and its evaluated result, optionally combined with a format specifier like `f'{price=:.2f}'`.",
        },
        {
          term: "sys.stderr vs sys.stdout",
          detail: "Diagnostic warnings and progress messages can be routed to `file=sys.stderr` so piped program output on `stdout` stays clean and machine-readable.",
        },
      ],
      syntaxBlocks: [
        `# 1. Safe input parsing and print customization
import sys

raw_price = input("Enter unit price: ").strip()
price = float(raw_price) if raw_price else 0.0

print("Item", "Qty", "Subtotal", sep=" | ")
print("Notebook", 3, f"{price * 3:.2f}", sep=" | ", file=sys.stdout)`,
        `# 2. f-String alignment, currency, percentages, and debugging
items = [("API Gateway", 12, 149.5), ("Vector DB", 4, 899.0)]

print(f"{'Service':<16} {'Nodes':>5} {'Monthly Cost':>15}")
print("-" * 38)
for name, nodes, cost in items:
    print(f"{name:<16} {nodes:>5d} {cost:>15,.2f}")

conversion_rate = 0.1845
latency_ms = 23.47
print(f"Conversion: {conversion_rate:.1%} | Debug -> {latency_ms=:.1f}")`,
      ],
      examples:
        "Example 1 — Formatted Invoice Line:\nqty, unit = 5, 19.9\nprint(f\"Total: ${qty * unit:,.2f}\")\n# Output: Total: $99.50\n\nExample 2 — Debug Printing Without Boilerplate:\nuser_id, retries = 408, 2\nprint(f\"{user_id=}, {retries=}\")\n# Output: user_id=408, retries=2",
      practicalDemo:
        "1. Write a CLI script `receipt.py` that asks for item name, quantity (`int`), and unit price (`float`).\n2. Compute an 18% tax and print a 3-column aligned receipt using f-strings with `:<20`, `:>5`, and `:>10,.2f`.\n3. Add a debug line using `f\"{subtotal=:.2f}\"` and verify clean formatting for large quantities like `1500`.",
      realWorldUseCases:
        "CLI developer tools (`pip`, `pytest`, `rich` dashboards), financial summary scripts, structured server startup banners, and readable logging messages.",
      summary:
        "Parse `input()` explicitly because it always returns `str`, control output layout with `print(sep, end)`, and rely on f-strings for fast, readable alignment, numeric precision, and `=` debug prints.",
    },
    "Numeric, Boolean & None Types": {
      introduction:
        "Python keeps its core scalar type system compact yet surprisingly deep: arbitrary-precision integers (`int`), IEEE-754 double-precision floats (`float`), complex numbers (`complex`), booleans (`bool`), and the singleton `None` (`NoneType`). Understanding how each behaves in memory and arithmetic prevents subtle financial rounding errors, boolean coercion bugs, and null-check mistakes.\n\nUnlike C or Java where 32-bit integers silently overflow, Python `int` grows dynamically to consume whatever memory is needed—meaning `2 ** 1000` computes exact digits cleanly, while `float` obeys binary floating-point approximation rules.",
      explanation:
        "### How It Works\n- **`int` (Arbitrary Precision):** Python integers never overflow into negative wrap-around. Underscores like `1_000_000` are ignored by the parser and improve readability.\n- **`float` vs `decimal.Decimal`:** Standard `float` uses 64-bit IEEE-754 binary representations, so `0.1 + 0.2 == 0.30000000000000004`. Use `math.isclose()` for scientific comparisons or `Decimal('0.1')` for exact base-10 money.\n- **`bool` is a Subclass of `int`:** `True == 1` and `False == 0` (`isinstance(True, int)` is `True`), which lets `sum(x > 0 for x in nums)` count matching items cleanly.\n- **`None` Sentinel:** `None` is the sole instance of `NoneType`, representing the intentional absence of a value. Because there is only one `None` object in the process, always check it with `is None` or `is not None`.\n\n### Key Comparison / Rules\n- **Binary Float vs Exact Decimal:** Never store currency balances in `float`; store integer cents (`int`) or use `decimal.Decimal` initialized from strings.\n- **Identity Check for `None`:** PEP 8 requires `if result is None:` rather than `if result == None:` because custom classes can override `==`.\n\n### Common Mistakes & Fixes\n- **Writing `Decimal(0.1)` Instead of `Decimal('0.1')`:** Passing a binary float passes its imprecise binary value into `Decimal`. Fix: Always pass a string: `Decimal('0.10')`.\n- **Testing `if count:` When `0` Is Valid:** Because `0` is falsy, `if count:` treats `count = 0` identically to `count = None`. Fix: Check `if count is not None:` when `0` is a meaningful number.",
      concepts: [
        {
          term: "Arbitrary-Precision int",
          detail: "Python `int` objects allocate variable-length digit arrays internally, allowing exact integer arithmetic on numbers with hundreds of digits without overflow errors.",
        },
        {
          term: "IEEE-754 Binary float",
          detail: "A 64-bit floating-point number with ~15–17 decimal digits of precision. Base-10 fractions such as `0.1` cannot be represented exactly in base 2, causing small rounding artifacts.",
        },
        {
          term: "decimal.Decimal",
          detail: "A standard-library fixed/floating base-10 numeric type built for accounting, tax rates, and currency where exact decimal rounding rules are mandatory.",
        },
        {
          term: "bool Subclassing int",
          detail: "`bool` inherits from `int`, with `True` behaving as `1` and `False` as `0` in arithmetic. This enables concise expressions like `passed = sum(score >= 80 for score in scores)`.",
        },
        {
          term: "None Singleton",
          detail: "`None` represents missing or uninitialized state, and every `None` reference points to the exact same object in memory, making `is None` both faster and safer than `== None`.",
        },
      ],
      syntaxBlocks: [
        `# 1. Exact int precision vs IEEE-754 float vs Decimal
import math
from decimal import Decimal

big_num = 1_000_000_000 * 2 ** 64          # Exact, never overflows
print(0.1 + 0.2 == 0.3)                    # False (0.30000000000000004)
print(math.isclose(0.1 + 0.2, 0.3))        # True

price = Decimal("19.99")
tax = Decimal("0.18")
print((price * (1 + tax)).quantize(Decimal("0.01")))  # 23.59`,
        `# 2. bool arithmetic and None sentinel checks
scores = [92, 65, 84, 79, 88]
passing_count = sum(s >= 80 for s in scores)
print("Passing:", passing_count)           # 3

def find_discount(tier: str) -> float | None:
    return {"gold": 0.15, "silver": 0.05}.get(tier)

discount = find_discount("bronze")
if discount is None:
    print("No tier discount applied")`,
      ],
      examples:
        "Example 1 — Counting True Conditions:\nflags = [True, False, True, True]\nprint(sum(flags))  # Output: 3\n\nExample 2 — Distinguishing 0 From None:\nretries = 0\nprint(retries is not None)  # Output: True (0 is a valid retry count)",
      practicalDemo:
        "1. In the Python REPL, run `0.1 + 0.2` and `Decimal('0.1') + Decimal('0.2')` to observe the binary vs base-10 difference.\n2. Compute `2 ** 128` to verify arbitrary-precision integers.\n3. Write a function returning `int | None` where `0` is a valid return value and verify your caller checks `is None` instead of `if not val:`.",
      realWorldUseCases:
        "Financial billing ledgers (`Decimal`), cryptography and big-integer math (`int`), scientific tolerance checks (`math.isclose`), and optional database fields (`None`).",
      summary:
        "Use `int` for exact counts, `Decimal` for currency, `math.isclose()` for floating-point comparisons, `bool` for logical conditions, and `is None` / `is not None` for missing values.",
    },
    "Type Conversion & Mutability Basics": {
      introduction:
        "Python variables are not typed boxes holding bytes; they are names bound to heap objects. Every object has three traits: an identity (`id(obj)`), a type (`type(obj)`), and a value. Knowing whether an object's value can change in place (mutable) or never changes after creation (immutable) explains aliasing bugs, function side effects, and why strings and tuples behave differently from lists and dictionaries.\n\nExplicit type conversion (`int()`, `float()`, `str()`, `list()`, `tuple()`, `set()`) constructs a new object of the target type without altering the original object.",
      explanation:
        "### How It Works\n- **Immutable Types (`int`, `float`, `bool`, `str`, `tuple`, `frozenset`):** Reassigning `x += 1` or `s += '!'` never mutates the old object; Python allocates a new object and rebinds the variable name to the new `id()`.\n- **Mutable Types (`list`, `dict`, `set`, user instances):** Methods such as `.append()`, `.sort()`, or `d['k'] = v` modify the object in place while keeping the same `id()`. If two names reference the same list (`b = a`), mutating `b` visibly changes `a`.\n- **Shallow vs Independent Copy:** Use `a.copy()` or `list(a)` for a fresh outer list, and `copy.deepcopy(a)` when nested lists or dicts are inside.\n\n### Key Comparison / Rules\n- **No Implicit String-Number Coercion:** Python refuses `\"Age: \" + 25` with `TypeError`; convert explicitly via `str(25)` or an f-string.\n- **`list.sort()` vs `sorted(list)`:** `nums.sort()` mutates in place and returns `None`; `sorted(nums)` leaves the original intact and returns a new list.\n\n### Common Mistakes & Fixes\n- **Aliasing a List With `backup = items`:** Mutating `items` silently corrupts `backup`. Fix: Use `backup = items.copy()` (or `copy.deepcopy(items)` for nested containers).\n- **Chaining `.append()` or `.sort()`:** Writing `x = items.sort()` sets `x` to `None`. Fix: Call `items.sort()` on its own line or assign `x = sorted(items)`.",
      concepts: [
        {
          term: "Object Identity id()",
          detail: "`id(obj)` returns a unique integer identifier for the object in memory during its lifetime. Two names pointing to the exact same object share the same `id()`, which `a is b` tests.",
        },
        {
          term: "Immutable Objects",
          detail: "Strings, numbers, and tuples cannot change state after creation. Operations like `s.upper()` or `t + (4,)` always return brand-new objects leaving the original untouched.",
        },
        {
          term: "Mutable Objects & Aliasing",
          detail: "Lists, dicts, and sets support in-place updates. When multiple variables alias the same mutable container, mutations through one name appear through every alias.",
        },
        {
          term: "Explicit Type Casting",
          detail: "Built-in constructors like `int('42')`, `float('3.5')`, `list('abc')`, and `set([1, 1, 2])` convert values explicitly and raise `ValueError` when the input format is invalid.",
        },
        {
          term: "Shallow vs Deep Copy",
          detail: "`obj.copy()` duplicates only the outermost container while inner mutable items remain shared; `copy.deepcopy(obj)` recursively clones all nested mutable objects.",
        },
      ],
      syntaxBlocks: [
        `# 1. Immutable rebinding vs mutable in-place update
word = "vinix"
before_id = id(word)
word = word.upper()
print(id(word) == before_id)   # False: new str object created

nums = [3, 1, 2]
list_id = id(nums)
nums.append(4)
print(id(nums) == list_id)     # True: mutated in place`,
        `# 2. Explicit conversions and safe copying
import copy

raw_tags = "ai,python,ai,ml"
unique_tags = sorted(set(raw_tags.split(",")))  # ['ai', 'ml', 'python']

matrix = [[1, 2], [3, 4]]
shallow = matrix.copy()
deep = copy.deepcopy(matrix)
matrix[0].append(99)

print("Shallow sees nested change:", shallow)   # [[1, 2, 99], [3, 4]]
print("Deep stays isolated:", deep)             # [[1, 2], [3, 4]]`,
      ],
      examples:
        "Example 1 — Parsing Integer With Base:\nbinary_val = int(\"1010\", 2)\nprint(binary_val)  # Output: 10\n\nExample 2 — Avoiding List Aliasing:\na = [10, 20]\nb = a.copy()\nb.append(30)\nprint(a, b)  # Output: [10, 20] [10, 20, 30]",
      practicalDemo:
        "1. Create a list `cart = ['book', 'pen']`, bind `alias = cart`, and copy `snapshot = cart.copy()`.\n2. Append `'lamp'` to `cart` and print `id(cart)`, `id(alias)`, and `id(snapshot)`.\n3. Observe how `alias` changes while `snapshot` stays preserved, then test `int('42')` vs `int('42.5')`.",
      realWorldUseCases:
        "Preventing accidental mutation of shared configuration dictionaries, defensive copying in REST request handlers, and clean ETL type normalization.",
      summary:
        "Variables bind names to objects: immutable objects create new identities on change, mutable containers mutate in place across aliases, and Python requires explicit type conversions.",
    },
    "Bitwise, Membership & Identity Operators": {
      introduction:
        "Beyond arithmetic and comparisons, Python provides three specialized operator families used heavily in systems programming, permissions, and container lookups: bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`), membership operators (`in`, `not in`), and identity operators (`is`, `is not`).\n\nUnderstanding the performance and semantic distinction between these families is essential: `x in my_set` runs in O(1) hash time whereas `x in my_list` scans O(n), and `is` compares memory identity while `==` compares logical equality.",
      explanation:
        "### How It Works\n- **Bitwise Operators:** Operate directly on binary bits of integers—`&` (AND), `|` (OR), `^` (XOR), `~` (NOT / `-(x+1)`), `<<` (left shift / multiply by `2**k`), and `>>` (right shift / floor divide by `2**k`). Ideal for compact feature flags and binary protocols.\n- **Membership (`in`, `not in`):** Checks whether an item exists in a collection or substring exists in a `str`. On `dict`, `k in d` checks keys (not values) in O(1) average time.\n- **Identity (`is`, `is not`):** Tests `id(a) == id(b)`—whether two variables point to the exact same object in memory.\n\n### Key Comparison / Rules\n- **`is` vs `==`:** Use `is` ONLY for singletons (`None`, `True`, `False`, or sentinel objects). Never use `is` to compare strings or numbers (`1000 is 1000` can be `False` outside small-integer interning `[-5, 256]`).\n- **`in` Complexity:** Checking membership in a `set` or `dict` is O(1); doing it repeatedly inside a loop over a `list` creates O(n^2) slowdowns.\n\n### Common Mistakes & Fixes\n- **Using `is` for String/Number Equality:** `name is 'alice'` works only by accident on interned literals and fails on dynamic input. Fix: Always write `name == 'alice'`.\n- **Confusing Logical `and`/`or` With Bitwise `&`/`|`:** `x & y` evaluates bit-by-bit on ints (and element-wise in NumPy/Pandas) rather than short-circuiting booleans. Fix: Use `and`/`or` for Python scalar logic and `&`/`|` for bitmasks or NumPy masks.",
      concepts: [
        {
          term: "Bitmask Flags (&, |, ^, <<)",
          detail: "Represent multiple boolean permissions in a single integer where each power of two (`1 << 0`, `1 << 1`, `1 << 2`) is one bit flag toggled with `|`, tested with `&`, and flipped with `^`.",
        },
        {
          term: "Membership Complexity (in)",
          detail: "`x in container` delegates to `__contains__`. It runs in O(n) linear scan on `list`/`tuple`, substring search on `str`, and O(1) hash lookup on `set` and `dict` keys.",
        },
        {
          term: "Identity (is) vs Equality (==)",
          detail: "`a == b` compares values via `__eq__`, whereas `a is b` checks whether `a` and `b` refer to the exact same object address (`id(a) == id(b)`).",
        },
        {
          term: "Small-Integer & String Interning",
          detail: "CPython caches small integers (`-5` to `256`) and identifier-like strings for memory efficiency, which is an implementation detail you must never rely on with `is`.",
        },
        {
          term: "Sentinel Object Pattern",
          detail: "Creating `_MISSING = object()` lets a function distinguish between a caller passing `None` explicitly and omitting an argument, tested safely via `arg is _MISSING`.",
        },
      ],
      syntaxBlocks: [
        `# 1. Bitmask permissions with bitwise operators
READ, WRITE, ADMIN = 1 << 0, 1 << 1, 1 << 2   # 1, 2, 4
user_perms = READ | WRITE                     # 0b011 (3)

can_write = bool(user_perms & WRITE)          # True
toggled = user_perms ^ WRITE                  # Removes WRITE -> 1
print(f"{user_perms=:03b}, {can_write=}, {toggled=:03b}")`,
        `# 2. O(1) set membership vs identity vs equality
allowed_roles = {"admin", "editor", "reviewer"}
role = "".join(["adm", "in"])

print(role in allowed_roles)   # True (O(1) hash lookup)
print(role == "admin")         # True (value equality)
print(role is "admin")         # False! Dynamic string is a distinct object`,
      ],
      examples:
        "Example 1 — Checking Dict Keys vs Values:\nscores = {'alice': 95}\nprint('alice' in scores)           # True (key check)\nprint(95 in scores.values())       # True (value check)\n\nExample 2 — Sentinel vs None:\n_UNSET = object()\ndef update(val=_UNSET):\n    return 'omitted' if val is _UNSET else f'set to {val}'",
      practicalDemo:
        "1. Define `FLAG_EMAIL = 1 << 0`, `FLAG_SMS = 1 << 1`, and `FLAG_PUSH = 1 << 2`.\n2. Combine `FLAG_EMAIL | FLAG_PUSH`, test membership with `&`, and format the binary mask with `f'{mask:03b}'`.\n3. Compare `a = 1000; b = 1000` using `a == b` vs `a is b` in a Python script.",
      realWorldUseCases:
        "UNIX file permission flags (`os.chmod`), regex compiler flags (`re.IGNORECASE | re.MULTILINE`), NumPy/Pandas boolean masks, and fast O(1) blocklist/allowlist membership checks.",
      summary:
        "Use bitwise operators for flags and binary math, prefer `set`/`dict` with `in` for O(1) membership tests, and reserve `is` strictly for `None` and unique sentinel objects.",
    },
    "Truthiness & Short-Circuit Evaluation": {
      introduction:
        "In Python, every object can be evaluated in a boolean context (`if`, `while`, `and`, `or`, `not`) without explicitly calling `len(x) > 0` or `x != None`. Python defines a small, consistent set of falsy values while treating nearly everything else as truthy.\n\nCrucially, `and` and `or` in Python do not blindly return `True` or `False`—they evaluate left-to-right, stop early (short-circuit) as soon as the outcome is determined, and return the actual deciding operand object.",
      explanation:
        "### How It Works\n- **Falsy Values in Python:** Only `False`, `None`, numeric zeros (`0`, `0.0`, `0j`, `Decimal(0)`), empty collections (`''`, `[]`, `()`, `{}`, `set()`, `range(0)`), and objects whose `__bool__()` returns `False` or `__len__()` returns `0` are falsy. Everything else—including `'False'` and `[0]`—is truthy.\n- **Short-Circuit `and` / `or`:**\n  - `A and B` evaluates `A`; if `A` is falsy it returns `A` immediately without evaluating `B`, otherwise it evaluates and returns `B`.\n  - `A or B` evaluates `A`; if `A` is truthy it returns `A` immediately without evaluating `B`, otherwise it evaluates and returns `B`.\n- **Guarded Expressions:** `if user is not None and user.is_active:` never evaluates `user.is_active` when `user` is `None`, avoiding `AttributeError`.\n\n### Key Comparison / Rules\n- **Idiomatic Emptiness Check:** Write `if not items:` rather than `if len(items) == 0:`, except when `items` could be a NumPy array or Pandas DataFrame (which raises `ValueError` on `bool()`).\n- **Fallback Idiom Caution:** `timeout = custom_timeout or 30` treats `custom_timeout = 0` as falsy and silently overrides it with `30`! Use `30 if custom_timeout is None else custom_timeout` when `0` is valid.\n\n### Common Mistakes & Fixes\n- **Checking `if x == True:`:** Fails on truthy non-bools and violates PEP 8. Fix: Write `if x:`.\n- **Assuming Non-Empty String `'False'` Is Falsy:** `bool('False')` is `True` because the string has length 5. Fix: Parse string booleans explicitly (`val.lower() == 'true'`).",
      concepts: [
        {
          term: "Python Truthiness Rules",
          detail: "Python determines truth value via `__bool__()` (or `__len__() != 0` as fallback). Empty containers, zero numbers, `False`, and `None` are falsy; all non-empty containers and non-zero numbers are truthy.",
        },
        {
          term: "Short-Circuit Evaluation",
          detail: "Boolean operators `and` and `or` stop evaluating operands as soon as the final logical outcome is certain, preventing unnecessary function calls or division-by-zero / null-attribute errors.",
        },
        {
          term: "Operand Return Semantics",
          detail: "Unlike C/Java where `&&` and `||` return booleans, Python's `and` and `or` return the last evaluated operand itself, powering fallback expressions like `name = input_name or 'Guest'`.",
        },
        {
          term: "any() and all()",
          detail: "Built-in `any(iterable)` short-circuits to `True` on the first truthy element, while `all(iterable)` short-circuits to `False` on the first falsy element.",
        },
        {
          term: "Zero vs None Trap with or",
          detail: "Using `val = arg or default` breaks when `0`, `0.0`, or `''` is a valid user-provided value; an explicit `is None` ternary avoids discarding valid falsy inputs.",
        },
      ],
      syntaxBlocks: [
        `# 1. Truthiness checks and short-circuit guards
users = []
if not users:
    print("Queue is empty")

divisor = 0
# Safe: second half never runs because divisor != 0 is False
if divisor != 0 and (100 / divisor) > 5:
    print("High ratio")`,
        `# 2. or fallback vs explicit None check, plus any()/all()
display_name = "" or "Anonymous"       # 'Anonymous'
port_input = 0
safe_port = 8080 if port_input is None else port_input  # Keeps 0!

latencies = [12, 18, 195, 22]
has_spike = any(ms > 150 for ms in latencies)           # True (stops at 195)
all_fast = all(ms < 100 for ms in latencies)            # False (stops at 195)
print(f"{display_name=}, {safe_port=}, {has_spike=}, {all_fast=}")`,
      ],
      examples:
        "Example 1 — Non-Empty String Trap:\nflag = \"False\"\nprint(bool(flag))  # True! String is non-empty.\n\nExample 2 — Guarding Dict Lookup:\ncfg = {\"retries\": 0}\nretries = cfg[\"retries\"] if cfg.get(\"retries\") is not None else 3\nprint(retries)     # Output: 0",
      practicalDemo:
        "1. Test `bool()` on `0`, `0.0`, `''`, `'0'`, `[]`, `[0]`, `{}`, and `None` in the REPL.\n2. Write two functions `left()` and `right()` that print when called, then run `left() and right()` when `left()` returns `False` to observe short-circuiting.\n3. Replace a manual `for` flag loop with `any()` and `all()` over a generator expression.",
      realWorldUseCases:
        "Validating non-empty API payloads, guarding optional attributes before dereferencing, computing feature flags with `any()`/`all()`, and resolving environment configuration defaults.",
      summary:
        "Python treats zeros, `None`, `False`, and empty collections as falsy; `and`/`or` short-circuit and return the deciding operand, so prefer explicit `is None` checks whenever `0` or `''` is valid.",
    },
    "Structural Pattern Matching (match-case)": {
      introduction:
        "Introduced in Python 3.10 (PEP 634), `match` / `case` brings structural pattern matching to Python. Far more powerful than a C-style `switch` statement on integers or strings, `match` inspects the shape, length, keys, and attributes of incoming data structures and binds matched inner values directly to local variables.\n\nWhenever your code dispatches on parsed JSON events, CLI command tokens, AST nodes, or API response payloads, `match-case` replaces deeply nested `if isinstance(...) and len(...)` ladders with declarative, readable patterns.",
      explanation:
        "### How It Works\nPython evaluates the subject expression once after `match` and checks each `case` branch top-to-bottom until one pattern matches and its optional `if` guard evaluates to `True`.\n\n- **Literal & OR Patterns:** `case 200 | 201:` matches either status code; `case _:` acts as the wildcard catch-all.\n- **Sequence Unpacking:** `case [\"move\", x, y]:` matches any 3-element sequence starting with `'move'` and binds `x` and `y`; `case [\"log\", *msgs]:` captures remaining items.\n- **Mapping Patterns:** `case {\"type\": \"click\", \"x\": x, \"y\": y}:` matches any `dict` containing those keys (ignoring extra keys unless `**rest` is used).\n- **Guards (`if`):** `case (x, y) if x == y:` runs the guard only after the structural pattern matches.\n\n### Key Comparison / Rules\n- **Simple Equality vs Structural Shape:** For simple 1-to-1 value lookups, a dictionary dispatch table (`handlers.get(cmd)`) is shorter and O(1); use `match-case` when branching on nested shapes, lengths, or class types.\n- **Variable Name Trap:** Bare lowercase names like `case ok:` are capture patterns that ALWAYS match and bind a variable named `ok`—to match a constant value, use a dotted name (`Status.OK`).\n\n### Common Mistakes & Fixes\n- **Putting a Capture Name Before Specific Cases:** `case cmd:` matches everything and makes later cases unreachable. Fix: Put wildcard `case _:` or catch-all captures last.\n- **Using Bare Constants Without Dots:** `OK = 200; match code: case OK:` binds `OK` as a wildcard instead of comparing `200`! Fix: Wrap constants in an `Enum` or class (`case Http.OK:`).",
      concepts: [
        {
          term: "Subject & Wildcard (_)",
          detail: "The expression after `match` is evaluated once, and `case _:` acts as the non-binding wildcard default branch that matches anything remaining.",
        },
        {
          term: "Sequence & Starred Patterns",
          detail: "Patterns like `case [cmd, *args]:` verify the subject is a non-string sequence of minimum length and unpack elements into variables automatically.",
        },
        {
          term: "Mapping Patterns",
          detail: "`case {'event': 'paid', 'amount': amt}:` matches dictionaries possessing the specified keys, leaving extra unrelated keys allowed unless forbidden.",
        },
        {
          term: "Guard Clauses (case ... if ...)",
          detail: "An optional `if condition` attached to a `case` lets you filter matched bindings (for example `if amt > 0`) before executing the branch.",
        },
        {
          term: "Dotted Name Rule",
          detail: "In `match-case`, bare names bind variables while dotted names (`Color.RED`) look up constants by value—preventing accidental shadowing bugs via `Enum`.",
        },
      ],
      syntaxBlocks: [
        `# 1. Matching CLI command sequences with starred unpacking and guards
def handle_command(tokens: list[str]) -> str:
    match tokens:
        case ["quit" | "exit"]:
            return "Shutting down..."
        case ["open", filename] if filename.endswith(".py"):
            return f"Editing Python script {filename}"
        case ["copy", src, *targets] if targets:
            return f"Copying {src} to {len(targets)} destinations"
        case _:
            return f"Unknown command: {tokens}"

print(handle_command(["copy", "app.py", "bak1.py", "bak2.py"]))`,
        `# 2. Matching JSON webhook dicts and Enum constants
from enum import Enum

class Role(Enum):
    ADMIN = "admin"
    USER = "user"

def route_event(event: dict) -> str:
    match event:
        case {"type": "login", "role": Role.ADMIN.value, "user": name}:
            return f"Audit log: admin {name} signed in"
        case {"type": "error", "code": code} if code >= 500:
            return f"Page on-call for server error {code}"
        case _:
            return "Ignored event"`,
      ],
      examples:
        "Example 1 — Point Classification With Tuple Patterns:\ndef describe_point(pt):\n    match pt:\n        case (0, 0): return 'Origin'\n        case (x, 0): return f'X-axis at {x}'\n        case (x, y) if x == y: return f'Diagonal {x}'\n        case (x, y): return f'({x}, {y})'\n\nExample 2 — Matching Mixed API Payloads:\nmatch payload:\n    case {'ok': True, 'data': [*items]}: print(len(items))",
      practicalDemo:
        "1. Write a function `parse_packet(packet: dict)` that uses `match-case` to handle `ping`, `upload` (requiring `size > 0` via guard), and `error` events.\n2. Test both valid and invalid packets, including nested lists inside the dict.\n3. Verify that putting `case _:` at the bottom catches unrecognized payloads cleanly.",
      realWorldUseCases:
        "Webhook event routers, compiler/interpreter AST evaluators, LLM tool-call dispatchers, and interactive CLI command parsers.",
      summary:
        "Python 3.10+ `match-case` destructures sequences, dicts, and objects declaratively with optional `if` guards—remembering to keep `case _:` last and use dotted names for constants.",
    },
    "Sequence Indexing & Slicing": {
      introduction:
        "Lists, tuples, strings, and `range` objects share Python's unified sequence protocol for accessing single elements and extracting sub-ranges. Negative indices count cleanly from the end without computing `len(seq) - 1`, and slice notation `[start:stop:step]` extracts sub-sequences, steps over elements, or reverses an entire sequence in a single expression.\n\nUnlike single-index lookups—which raise `IndexError` when out of bounds—slices clamp gracefully to sequence boundaries, making them safe for pagination, sliding windows, and text parsing.",
      explanation:
        "### How It Works\n- **Zero & Negative Indexing:** `seq[0]` is the first item; `seq[-1]` is the last item; `seq[-2]` is second-to-last.\n- **Half-Open Slice `[start:stop:step]`:** Includes `start`, excludes `stop`, and advances by `step`. Defaults are `start=0`, `stop=len(seq)`, and `step=1` (or reversed bounds when `step < 0`).\n- **Slice Assignment on Mutable Lists:** `nums[1:3] = [20, 30, 40]` replaces a sub-range in place, even changing list length.\n- **Named `slice()` Objects:** `HEADER = slice(0, 4)` lets you store reusable slice boundaries for fixed-width file parsing.\n\n### Key Comparison / Rules\n- **`seq[::-1]` vs `reversed(seq)`:** `seq[::-1]` allocates a new reversed copy in memory, while `reversed(seq)` returns a lazy O(1)-RAM reverse iterator for `for` loops.\n- **Slice Out-of-Bounds Behavior:** `items[:100]` safely returns all items without raising `IndexError`, whereas `items[100]` raises `IndexError`.\n\n### Common Mistakes & Fixes\n- **Thinking `stop` Is Inclusive:** `s[0:3]` returns 3 characters (indices 0, 1, 2), NOT index 3. Remember `stop - start == length` when `step == 1`.\n- **Using `items[len(items)-1]` Verbosity:** Writing `len(items) - 1` clutters code and fails on empty checks. Fix: Use `items[-1]`.",
      concepts: [
        {
          term: "Half-Open Interval [start:stop]",
          detail: "Slices include the element at `start` and stop right before `stop`. Consequently, `seq[:k] + seq[k:] == seq` always holds for any integer `k`.",
        },
        {
          term: "Negative Indexing",
          detail: "Negative indices count backward from the end of a sequence (`-1` is the final element), eliminating manual `len(seq) - k` offset arithmetic.",
        },
        {
          term: "Step & Reversal [::step]",
          detail: "A positive `step` skips forward (e.g. `seq[::2]` takes even indices), while a negative `step` walks backward (`seq[::-1]` reverses a copy).",
        },
        {
          term: "Slice Clamping",
          detail: "Out-of-range slice bounds never raise `IndexError`; Python automatically clamps them to `[0, len(seq)]`, returning an empty sequence when no indices fall inside.",
        },
        {
          term: "Reusable slice() Objects",
          detail: "Built-in `slice(start, stop, step)` encapsulates slice parameters as a named constant—ideal when parsing fixed-column log lines or tabular records.",
        },
      ],
      syntaxBlocks: [
        `# 1. Indexing, slicing, stepping, and reversing
logs = ["INFO", "DEBUG", "WARN", "ERROR", "CRITICAL"]

print(logs[-1])         # 'CRITICAL'
print(logs[1:4])        # ['DEBUG', 'WARN', 'ERROR']
print(logs[::2])        # ['INFO', 'WARN', 'CRITICAL']
print(logs[::-1])       # Reversed shallow copy`,
        `# 2. Named slice objects & in-place list slice replacement
TIMESTAMP = slice(0, 10)
LEVEL = slice(11, 16)
row = "2026-12-04 ERROR Disk 92%"
print(row[TIMESTAMP], "|", row[LEVEL].strip())

batch = [10, 20, 30, 40, 50]
batch[1:4] = [200, 300]  # Shrinks list in place -> [10, 200, 300, 50]
del batch[-1:]           # Deletes trailing element safely -> [10, 200, 300]`,
      ],
      examples:
        "Example 1 — Safe Pagination With Slicing:\ndef paginate(items, page, size=3):\n    start = (page - 1) * size\n    return items[start : start + size]\nprint(paginate([1, 2, 3, 4, 5], page=2))  # Output: [4, 5]\n\nExample 2 — Palindrome Check:\nword = \"radar\"\nprint(word == word[::-1])  # Output: True",
      practicalDemo:
        "1. Given `record = 'INV-2026-0042-PAID'`, extract the year and status using slicing and negative indices.\n2. Write a `chunk(seq, size)` slice loop that splits a 10-item list into slices of length 3.\n3. Verify that `items[99:120]` returns `[]` cleanly without throwing an error.",
      realWorldUseCases:
        "API page-size slicing, sliding time-window analytics, fixed-width mainframe/banking file parsers, and string token extraction.",
      summary:
        "Master negative indices (`-1`), half-open `[start:stop:step]` slices, boundary clamping, and named `slice()` objects to manipulate sequences cleanly without off-by-one index math.",
    },
    "Loop Else, enumerate() & zip()": {
      introduction:
        "Writing C-style index counters (`i = 0; while i < len(arr):`) in Python introduces off-by-one bugs and obscures intent. Python replaces manual index bookkeeping with two core built-ins—`enumerate()` and `zip()`—alongside a unique `for ... else` (and `while ... else`) construct that runs cleanly when a loop finishes without hitting `break`.\n\nTogether, these three tools eliminate temporary boolean `found = False` flags and parallel indexing bugs across multi-list processing.",
      explanation:
        "### How It Works\n- **`enumerate(iterable, start=0)`:** Yields `(index, item)` pairs lazily without mutating or indexing the original container. Use `start=1` for 1-based human numbering.\n- **`zip(*iterables, strict=False)`:** Pairs elements from two or more iterables in lockstep. By default it stops at the shortest iterable; Python 3.10+ adds `strict=True`, which raises `ValueError` if lengths differ.\n- **Loop `else` Clause:** The `else:` suite attached to a `for` or `while` loop executes ONLY if the loop completes normally without encountering a `break` statement—think of `else` as meaning `no_break`.\n\n### Key Comparison / Rules\n- **`zip()` vs `zip(strict=True)`:** Always pass `strict=True` (Python 3.10+) when unequal lengths indicate a data bug; use `itertools.zip_longest(a, b, fillvalue=0)` when shorter sequences should be padded.\n- **Loop `else` Readability:** Use `for ... else` exclusively for search-and-break loops (`if target_found: break ... else: raise LookupError`).\n\n### Common Mistakes & Fixes\n- **Iterating `for i in range(len(items)):` Unnecessarily:** Clutters code with `items[i]`. Fix: Use `for i, item in enumerate(items):`.\n- **Silent Data Truncation in `zip()`:** `zip([1, 2, 3], ['a', 'b'])` quietly drops `3`. Fix: Pass `strict=True` to catch mismatched lengths immediately.",
      concepts: [
        {
          term: "enumerate(iterable, start=0)",
          detail: "Wraps any iterable and yields `(index, value)` tuples on demand, removing manual counter variables and supporting custom starting numbers like `start=1`.",
        },
        {
          term: "zip(..., strict=True)",
          detail: "Aggregates corresponding elements from multiple iterables into tuples lazily; `strict=True` enforces equal lengths by raising `ValueError` on mismatch.",
        },
        {
          term: "itertools.zip_longest",
          detail: "Continues pairing until the longest input iterable is exhausted, filling missing slots from shorter inputs with a configurable `fillvalue`.",
        },
        {
          term: "for ... else (No-Break Clause)",
          detail: "An `else:` block aligned with `for` or `while` runs strictly when the loop finishes naturally without executing `break`—ideal for search loops without a `found` flag.",
        },
        {
          term: "Unzipping with zip(*pairs)",
          detail: "Passing unpacked pairs `zip(*[(1, 'a'), (2, 'b')])` transposes rows back into separate column tuples `(1, 2)` and `('a', 'b')`.",
        },
      ],
      syntaxBlocks: [
        `# 1. enumerate(start=1) and zip(strict=True)
students = ["Asha", "Vikram", "Neha"]
scores = [91, 86, 95]

for rank, (name, score) in enumerate(zip(students, scores, strict=True), start=1):
    print(f"#{rank}: {name} -> {score}")`,
        `# 2. for-else search pattern (eliminates 'found = False' flag)
def first_failing_port(ports: list[int], busy: set[int]) -> int | None:
    for port in ports:
        if port in busy:
            print(f"Conflict detected on port {port}")
            break
    else:
        print("All candidate ports are free!")
        return None
    return port`,
      ],
      examples:
        "Example 1 — Building a Dict From Parallel Lists:\nkeys = ['host', 'port']\nvals = ['localhost', 5432]\ncfg = dict(zip(keys, vals, strict=True))\n# {'host': 'localhost', 'port': 5432}\n\nExample 2 — Prime Check With for-else:\nn = 29\nfor d in range(2, int(n ** 0.5) + 1):\n    if n % d == 0:\n        print('Composite'); break\nelse:\n    print('Prime')",
      practicalDemo:
        "1. Loop over `['alpha', 'beta', 'gamma']` with `enumerate(..., start=1)` to print numbered lines.\n2. Combine two lists of equal length with `zip(..., strict=True)`, then remove one item and observe the `ValueError`.\n3. Write a prime-number checker using `for ... else` with no boolean flag variable.",
      realWorldUseCases:
        "Aligning CSV column headers with row cells (`dict(zip(headers, row))`), batching retry attempts with `for ... else`, and ranking leaderboards cleanly.",
      summary:
        "Use `enumerate()` instead of `range(len(...))`, `zip(..., strict=True)` to align parallel sequences safely, and `for ... else` to handle search loops cleanly without flag variables.",
    },
    "Nested Loops & Control Flow Patterns": {
      introduction:
        "Real programs frequently traverse two-dimensional matrices, cartesian product combinations, or streaming records that require multi-level exits. Naive nested loops quickly produce deep 'arrow code' (4–5 indentation levels) and subtle `break` bugs because Python's `break` only exits the innermost loop.\n\nProfessional Python developers flatten control flow using guard clauses (early returns), helper functions for multi-level exit, sentinel `while` loops (`iter(callable, sentinel)`), and `itertools.product`.",
      explanation:
        "### How It Works\n- **2D Grid Traversal:** Outer loop iterates rows, inner loop iterates columns (`for r, row in enumerate(grid): for c, cell in enumerate(row):`).\n- **`break` Scope:** `break` and `continue` apply strictly to the nearest enclosing `for` or `while`. To exit two nested loops at once, extract the loop into a function and `return` immediately, or iterate with `itertools.product()`.\n- **Guard Clauses:** Checking failure conditions at the top of a loop (`if not row.is_valid: continue`) or function (`if not user: return`) keeps the main logic at shallow indentation.\n- **Sentinel Loops:** Instead of `while True: chunk = f.read(4096); if not chunk: break`, `for chunk in iter(lambda: f.read(4096), b''):` reads until the sentinel value cleanly.\n\n### Key Comparison / Rules\n- **Extracting a Function vs Boolean Flags:** Never maintain `stop_outer = True` flags across nested loops; extracting a small helper function with `return` is clearer and faster.\n- **`itertools.product` vs Nested `for`:** Two independent nested `for` loops can be flattened into one loop: `for x, y in itertools.product(xs, ys):`, enabling a single `break`.\n\n### Common Mistakes & Fixes\n- **Initializing a 2D Grid With `[[0] * 3] * 3`:** Copies references to the SAME inner list three times, so editing `grid[0][0]` edits all rows! Fix: Use a comprehension: `[[0] * 3 for _ in range(3)]`.\n- **Forgetting `continue` Skips the Rest of the Current Iteration Only:** Ensure cleanup or counter updates happen before `continue` in `while` loops to avoid infinite loops.",
      concepts: [
        {
          term: "Guard Clause (continue / return)",
          detail: "Handling invalid or edge-case inputs at the top of a loop body (`continue`) or function (`return`) prevents deep nested `if/else` pyramids.",
        },
        {
          term: "Single-Level break Scope",
          detail: "Python's `break` exits only the innermost loop. Multi-level exits are cleanest via `return` from a helper function or flattening loops with `itertools.product`.",
        },
        {
          term: "2D List Initialization Trap",
          detail: "Multiplying a list of mutable lists (`[[0]*cols]*rows`) aliases every row to the same list object; always construct grids with `[[0]*cols for _ in range(rows)]`.",
        },
        {
          term: "Sentinel while / iter() Loop",
          detail: "The two-argument `iter(func, sentinel)` calls `func()` repeatedly until its return value equals `sentinel`, turning `while True` + `break` boilerplate into a clean `for` loop.",
        },
        {
          term: "Cartesian Flattening (itertools.product)",
          detail: "Replaces nested independent loops with a single flat iterator, keeping nesting shallow and allowing a single `break` to stop the whole search.",
        },
      ],
      syntaxBlocks: [
        `# 1. Safe 2D grid creation and flattened search via helper return
from itertools import product

grid = [[r * 3 + c for c in range(3)] for r in range(3)]

def find_cell(matrix: list[list[int]], target: int) -> tuple[int, int] | None:
    for r, c in product(range(len(matrix)), range(len(matrix[0]))):
        if matrix[r][c] == target:
            return (r, c)   # Exits both dimensions cleanly!
    return None

print(find_cell(grid, 7))   # (2, 1)`,
        `# 2. Guard clauses inside loops + sentinel iter()
records = ["", "# comment", "alice,95", "bob,bad", "carol,88"]

for line in records:
    if not line or line.startswith("#"):
        continue
    name, raw_score = line.split(",")
    if not raw_score.isdigit():
        continue
    print(f"Loaded {name}: {int(raw_score)}")`,
      ],
      examples:
        "Example 1 — Guarded While Loop With Counter:\nattempts = 0\nwhile attempts < 3:\n    attempts += 1\n    if attempts == 2:\n        continue\n    print(f'Attempt {attempts}')\n\nExample 2 — Avoiding Shared Row Aliasing:\nboard = [['.' for _ in range(3)] for _ in range(3)]\nboard[0][1] = 'X'  # Only row 0 changes",
      practicalDemo:
        "1. Reproduce the `[[0] * 3] * 3` bug in the REPL by modifying `grid[0][0] = 1` and printing `grid`, then fix it with a list comprehension.\n2. Write `find_pair(nums, target)` using `itertools.product` or a helper `return` to exit immediately when two numbers sum to `target`.\n3. Refactor a 3-level nested `if` loop using `continue` guard clauses.",
      realWorldUseCases:
        "Pathfinding and game-board grids, streaming chunked file/socket reads, CSV/log row filtering pipelines, and hyperparameter grid searches.",
      summary:
        "Keep control flow flat with `continue`/`return` guard clauses, build 2D grids using comprehensions instead of `*` multiplication, and exit nested loops cleanly via helper functions or `itertools.product`.",
    },
    "*args, **kwargs & Sequence Unpacking": {
      introduction:
        "Python functions and assignments support remarkably flexible argument forwarding and sequence destructuring via `*` (iterable unpacking) and `**` (mapping unpacking). Whether you are writing a decorator wrapper that forwards arbitrary parameters, merging configuration dictionaries, or enforcing strict keyword-only APIs, mastering `*` and `**` is essential for clean library design.\n\nPython 3 also allows positional-only (`/`) and keyword-only (`*`) parameter markers in function signatures so library authors can evolve internal parameter names without breaking callers.",
      explanation:
        "### How It Works\n- **`*args` & `**kwargs` in Definitions:** `*args` collects extra positional arguments into a `tuple`, while `**kwargs` collects extra keyword arguments into a `dict`.\n- **Unpacking at Call Sites (`*seq`, `**mapping`):** Prefixing an iterable with `*` expands its elements into positional arguments; prefixing a dict with `**` expands key-value pairs into keyword arguments.\n- **Extended Iterable Unpacking:** `first, *middle, last = [1, 2, 3, 4, 5]` binds `first=1`, `middle=[2, 3, 4]`, and `last=5` (`middle` is always a `list`).\n- **Signature Separators (`/` and `*`):** Parameters before `/` are positional-only; parameters after `*` are keyword-only (`def connect(host, /, *, timeout=5):`).\n\n### Key Comparison / Rules\n- **Parameter Order Rule:** Every function signature must follow: `positional_only, /, regular, *args, keyword_only, **kwargs`.\n- **Keyword-Only Boolean Flags:** Place optional booleans after `*` (`def save(path, *, overwrite=False):`) so call sites stay self-documenting instead of mysterious `save(p, True)`.\n\n### Common Mistakes & Fixes\n- **Swapping `*args` and `**kwargs` Order:** `def f(**kwargs, *args):` is a `SyntaxError`. Fix: Always place `*args` before `**kwargs`.\n- **Overusing `**kwargs` When Explicit Typed Parameters Fit:** Passing blind `**kwargs` hides typos until runtime. Fix: Use explicit parameters with defaults whenever the argument set is known.",
      concepts: [
        {
          term: "Variadic *args (Tuple)",
          detail: "Captures zero or more extra positional arguments passed to a function into an immutable `tuple`, allowing functions like `max()` or `sum_all()` to accept arbitrary counts.",
        },
        {
          term: "Variadic **kwargs (Dict)",
          detail: "Captures any unmatched keyword arguments into a `dict`, commonly used in wrapper functions, decorators, and subclass `super().__init__(**kwargs)` forwarding.",
        },
        {
          term: "Call-Site & Assignment Unpacking",
          detail: "Using `*` or `**` when calling a function or building literals (`[*a, *b]`, `{**d1, **d2}`) spreads containers cleanly without intermediate loops.",
        },
        {
          term: "Positional-Only (/) & Keyword-Only (*)",
          detail: "Parameters left of `/` cannot be passed by name, while parameters right of `*` must be passed by name—giving API designers fine-grained control over compatibility.",
        },
        {
          term: "Starred Target Unpacking",
          detail: "In `head, *tail = items`, the starred variable absorbs zero or more middle/trailing items into a `list` regardless of total length.",
        },
      ],
      syntaxBlocks: [
        `# 1. Forwarding *args/**kwargs and enforcing positional/keyword-only params
def request(url: str, /, *, method: str = "GET", timeout: float = 5.0, **headers: str) -> dict:
    return {"url": url, "method": method, "timeout": timeout, "headers": headers}

print(request("https://api.vinix.edu", method="POST", Authorization="Bearer xyz"))`,
        `# 2. Sequence unpacking and wrapper forwarding
head, *middle, tail = [10, 20, 30, 40, 50]
print(head, middle, tail)   # 10 [20, 30, 40] 50

def log_and_call(fn, *args, **kwargs):
    print(f"Calling {fn.__name__} with {args=} {kwargs=}")
    return fn(*args, **kwargs)

print(log_and_call(pow, 2, 10))`,
      ],
      examples:
        "Example 1 — Merging Lists & Dicts With Unpacking:\ncombined = [0, *[1, 2], *[3, 4]]\nmerged_cfg = {**{'retries': 3}, **{'timeout': 10}}\n\nExample 2 — Swapping & Unpacking CSV Columns:\nname, *scores = ['Asha', 90, 88, 95]\navg = sum(scores) / len(scores)",
      practicalDemo:
        "1. Write `audit_call(fn, *args, **kwargs)` that prints the function name, calls `fn(*args, **kwargs)`, and returns its result.\n2. Create a function `create_user(user_id, /, *, is_admin=False)` and verify Python rejects `create_user(user_id=1)` and `create_user(1, True)`.\n3. Unpack `[100, 200, 300, 400]` into `first, *rest`.",
      realWorldUseCases:
        "Decorators and middleware wrappers, FastAPI/Django class-based view mixins calling `super().__init__(*args, **kwargs)`, and clean keyword-only configuration APIs.",
      summary:
        "Use `*args` and `**kwargs` for flexible forwarding, `*`/`**` unpacking to spread containers cleanly, and `/` or `*` separators to enforce readable positional-only and keyword-only function contracts.",
    },
    "Lambda, map(), filter() & functools.reduce": {
      introduction:
        "Python treats functions as first-class objects—you can store them in variables, pass them as arguments, and return them from other functions. This underpins lightweight functional utilities: `lambda` expressions for throwaway single-expression callbacks, lazy `map()` and `filter()` iterators, sorting keys, and `functools.reduce()` for folding sequences into a single value.\n\nKnowing both how these functional tools work and when a list comprehension or `sum()` is more Pythonic makes your data-transformation code concise and idiomatic.",
      explanation:
        "### How It Works\n- **`lambda args: expr`:** Creates an anonymous function restricted to a single expression (no `return`, loops, or assignments except walrus `:=`). Primarily passed inline to `sorted(..., key=...)`, `min()`, or `max()`.\n- **`map(fn, *iterables)` & `filter(pred, iterable)`:** Both return lazy iterators (not lists!) that compute values on demand as you iterate or pass them to `list()`.\n- **`functools.reduce(fn, iterable[, initializer])`:** Repeatedly applies a two-argument function left-to-right to collapse an iterable to one value (for example multiplying all elements).\n\n### Key Comparison / Rules\n- **Comprehensions vs `map`/`filter`:** `[x * 2 for x in nums if x > 0]` is usually clearer than `list(map(lambda x: x * 2, filter(lambda x: x > 0, nums)))`. Use `map()` when passing an existing named function like `map(str.strip, lines)`.\n- **Never Assign a Lambda to a Variable:** PEP 8 forbids `square = lambda x: x * x` because stack traces show `<lambda>` instead of a real name; write `def square(x):` instead.\n\n### Common Mistakes & Fixes\n- **Printing `map(...)` Directly:** `print(map(int, ['1', '2']))` prints `<map object at 0x...>`. Fix: Iterate over it or wrap with `list(...)`.\n- **Late-Binding Closure Bug in Loops:** `[lambda: i for i in range(3)]` all return `2`! Fix: Capture loop variable as a default argument: `lambda i=i: i`.",
      concepts: [
        {
          term: "First-Class Functions",
          detail: "In Python, `def` functions and `lambda` objects are runtime values that can live in dictionaries (dispatch tables) or be passed as `key=` callbacks to `sorted()`.",
        },
        {
          term: "lambda Expression",
          detail: "A compact anonymous function limited to one evaluated expression—best suited for inline callbacks like `sorted(users, key=lambda u: u['score'])`.",
        },
        {
          term: "Lazy map() and filter()",
          detail: "Both return single-pass iterators that evaluate elements lazily in O(1) extra memory until consumed by a loop, `sum()`, or `list()`.",
        },
        {
          term: "operator.itemgetter / attrgetter",
          detail: "Standard-library C-level key extractors (`itemgetter('price')`) that run faster and read cleaner than `lambda row: row['price']`.",
        },
        {
          term: "functools.reduce()",
          detail: "Cumulatively folds an iterable into a single summary value (`reduce(operator.mul, [2, 3, 4], 1)` -> `24`). Prefer built-in `sum()`, `any()`, `all()`, or `math.prod()` when available.",
        },
      ],
      syntaxBlocks: [
        `# 1. Sorting with lambda and operator.itemgetter
from operator import itemgetter

products = [
    {"name": "Keyboard", "price": 75, "stock": 12},
    {"name": "Mouse", "price": 35, "stock": 0},
    {"name": "Monitor", "price": 290, "stock": 4},
]

in_stock = list(filter(lambda p: p["stock"] > 0, products))
by_price = sorted(in_stock, key=itemgetter("price"), reverse=True)
print([p["name"] for p in by_price])   # ['Monitor', 'Keyboard']`,
        `# 2. Named function with map() and functools.reduce()
from functools import reduce
import operator

raw_ids = [" 101 ", " 204", "309 "]
clean_ids = list(map(lambda s: int(s.strip()), raw_ids))

factorial_5 = reduce(operator.mul, range(1, 6), 1)
print(clean_ids, factorial_5)          # [101, 204, 309] 120`,
      ],
      examples:
        "Example 1 — Multi-Key Sorting:\nrows = [('b', 2), ('a', 3), ('a', 1)]\nprint(sorted(rows, key=lambda r: (r[0], -r[1])))\n# [('a', 3), ('a', 1), ('b', 2)]\n\nExample 2 — Avoiding Late-Binding Lambda Trap:\ncallbacks = [lambda x=i: x * 10 for i in range(3)]\nprint([cb() for cb in callbacks])  # [0, 10, 20]",
      practicalDemo:
        "1. Sort a list of `(name, age, score)` tuples first by descending `score` and then ascending `name` using a `lambda` returning `(-row[2], row[0])`.\n2. Parse `[' 12.5 ', ' 8.0 ']` using `map(float, map(str.strip, raw))`.\n3. Compute the product of `[2, 3, 5, 7]` using `functools.reduce` and verify it matches `math.prod`.",
      realWorldUseCases:
        "Custom multi-column sorting in APIs, Pandas `.apply()` / `.map()` transformations, UI event callback factories, and functional reducer pipelines.",
      summary:
        "Use `lambda` for short inline sort/filter keys, remember `map()` and `filter()` are lazy iterators, prefer comprehensions when mapping + filtering together, and reach for `functools.reduce()` or `operator` helpers for cumulative folds.",
    },
    "Type Hints & the typing Module": {
      introduction:
        "Python remains dynamically typed at runtime, yet modern Python codebases (FastAPI, Pydantic, SQLAlchemy 2.0, PyTorch) rely heavily on PEP 484 type annotations. Type hints document expected inputs and outputs directly in signatures, supercharge IDE autocomplete, and let static type checkers (`mypy`, `pyright`) catch `None`-dereference and mismatched-argument bugs before code ever runs.\n\nSince Python 3.9 and 3.10, built-in generics (`list[str]`, `dict[str, int]`) and union pipe syntax (`int | None`) eliminated most verbose `typing.List` / `typing.Optional` imports.",
      explanation:
        "### How It Works\n- **Runtime Behavior:** Annotations on parameters (`x: int`), returns (`-> str`), and variables (`count: int = 0`) are stored in `__annotations__` and are NOT enforced automatically at runtime unless a library like Pydantic inspects them.\n- **Modern Generics & Unions:** In Python 3.10+, write `list[int]`, `dict[str, float]`, `tuple[int, ...]`, and `str | None` directly.\n- **Advanced `typing` Primitives:** Use `Callable[[int, int], bool]` for callbacks, `TypeVar` for generic functions, `Literal['asc', 'desc']` for fixed string options, and `Protocol` for structural duck-typed interfaces.\n\n### Key Comparison / Rules\n- **Type Hints vs Runtime Validation:** Static checkers (`mypy`, `pyright`) catch type errors offline; at API boundaries (JSON payloads), pair type hints with runtime validation (`pydantic` or explicit checks).\n- **`Protocol` vs `ABC`:** Use `typing.Protocol` when you want structural typing ('anything with a `.read()` method') without forcing classes to inherit from a base class.\n\n### Common Mistakes & Fixes\n- **Mutable Default + Type Hint Confusion:** `def f(items: list[str] = []):` still shares one list across calls! Fix: `items: list[str] | None = None`.\n- **Using `Any` Everywhere:** Overusing `typing.Any` disables static type checking. Fix: Use `object` for unknown safe values or `Protocol` / `TypeVar` for polymorphic helpers.",
      concepts: [
        {
          term: "PEP 484 Static Annotations",
          detail: "Syntax (`param: Type -> ReturnType`) checked statically by tools like `mypy` and `pyright` without adding runtime execution overhead in standard Python.",
        },
        {
          term: "Built-in Generics & Unions (3.10+)",
          detail: "`list[str]`, `dict[str, int]`, and `User | None` replace legacy `List`, `Dict`, and `Optional` imports from `typing`.",
        },
        {
          term: "Callable & TypeVar",
          detail: "`Callable[[Arg1, Arg2], Return]` types higher-order function parameters, while `TypeVar('T')` preserves exact input-to-output element types in generic helpers.",
        },
        {
          term: "Structural Typing with Protocol",
          detail: "Classes satisfy a `Protocol` automatically if they implement the required methods and attributes—bringing static verification to Python duck typing.",
        },
        {
          term: "Literal & TypedDict",
          detail: "`Literal['read', 'write']` restricts allowed constants statically, and `TypedDict` types fixed-schema dictionaries cleanly.",
        },
      ],
      syntaxBlocks: [
        `# 1. Modern Python 3.10+ annotations with Callable, TypeVar, Literal
from collections.abc import Callable
from typing import Literal, TypeVar

T = TypeVar("T")

def first_match(items: list[T], predicate: Callable[[T], bool]) -> T | None:
    for item in items:
        if predicate(item):
            return item
    return None

def sort_items(vals: list[int], order: Literal["asc", "desc"] = "asc") -> list[int]:
    return sorted(vals, reverse=(order == "desc"))`,
        `# 2. Structural duck typing with Protocol and TypedDict
from typing import Protocol, TypedDict

class Renderable(Protocol):
    def render(self) -> str: ...

class UserRow(TypedDict):
    id: int
    email: str

def display(widget: Renderable) -> None:
    print(widget.render())`,
      ],
      examples:
        "Example 1 — Catching None Bugs Statically:\ndef greet(name: str | None) -> str:\n    if name is None:\n        return 'Hello, guest'\n    return f'Hello, {name.upper()}'  # Narrowed to str!\n\nExample 2 — Variable-Length Tuple Hint:\nscores: tuple[int, ...] = (90, 85, 88)",
      practicalDemo:
        "1. Annotate a small module with `dict[str, list[int]]`, `str | None`, and `Literal['fast', 'accurate']`.\n2. Install `mypy` or enable Pylance strict mode in VS Code and intentionally pass an `int` where `str` is expected to watch the static checker catch it.\n3. Define a `Protocol` named `Serializer` with `def to_json(self) -> str: ...` and pass an unrelated class implementing `to_json()`.",
      realWorldUseCases:
        "FastAPI automatic OpenAPI schema generation and validation, Pydantic data models, large-scale Python monorepos enforced with `mypy`/`pyright` in CI.",
      summary:
        "Use `list[T]`, `dict[K, V]`, `T | None`, `Callable`, and `Protocol` to document contracts, enable precise IDE refactoring, and eliminate entire classes of runtime `TypeError` and `AttributeError` bugs.",
    },
    "Tuples, NamedTuples & Sets": {
      introduction:
        "While lists and dictionaries dominate everyday scripts, choosing `tuple`, `NamedTuple`, `set`, or `frozenset` often yields cleaner invariants, faster lookups, and zero accidental mutations. Tuples represent fixed-position immutable records and can serve as dictionary keys; `NamedTuple` attaches readable field names to tuples with zero memory overhead; and `set` / `frozenset` provide mathematical set algebra and O(1) deduplication.\n\nChoosing the right container communicates intent immediately to both readers and Python's runtime.",
      explanation:
        "### How It Works\n- **Tuples (`tuple`):** Immutable, ordered sequences created with `(a, b)` or just `a, b`. A single-element tuple MUST include a trailing comma: `(42,)` (`(42)` is just integer `42`).\n- **`typing.NamedTuple`:** A tuple subclass where elements are accessible both by position (`pt[0]`) and by attribute (`pt.x`), supporting type annotations and immutability.\n- **Sets (`set`) & `frozenset`:** Unordered hash-table collections of unique, hashable elements. Support union (`|`), intersection (`&`), difference (`-`), and symmetric difference (`^`). `frozenset` is immutable and can itself be stored inside another `set` or used as a `dict` key.\n\n### Key Comparison / Rules\n- **List vs Tuple:** Use `list` for homogeneous, variable-length collections (`users: list[str]`); use `tuple` for fixed-structure records (`(lat, lon)`), dictionary keys, or read-only safety.\n- **Hashability Requirement:** Only immutable, hashable objects (`int`, `str`, `tuple` of immutables, `frozenset`) can enter a `set` or act as a `dict` key—putting a `list` inside fails with `TypeError: unhashable type`.\n\n### Common Mistakes & Fixes\n- **Writing `{}` for an Empty Set:** `{}` creates an empty `dict`! Fix: Always write `set()`.\n- **Forgetting Trailing Comma on 1-Tuple:** `single = ('admin')` creates a `str`. Fix: Write `single = ('admin',)`.",
      concepts: [
        {
          term: "Single-Element Tuple Comma",
          detail: "Parentheses group expressions, whereas commas construct tuples. `(x,)` is a 1-element tuple while `(x)` is just `x`.",
        },
        {
          term: "typing.NamedTuple",
          detail: "Combines tuple memory compactness, immutability, and unpacking with self-documenting attribute access (`record.status`) and static type hints.",
        },
        {
          term: "Set Algebra (| & - ^)",
          detail: "`a | b` computes union, `a & b` intersection, `a - b` difference, and `a ^ b` elements present in exactly one set, all backed by O(1) hash lookups.",
        },
        {
          term: "Hashability & frozenset",
          detail: "Set elements and dict keys must implement consistent `__hash__` and `__eq__`. `frozenset` freezes a set so it becomes hashable and safe for caching or graph edges.",
        },
        {
          term: "Order-Preserving Deduplication",
          detail: "`set(items)` drops original order; when order matters, `list(dict.fromkeys(items))` deduplicates in O(n) while keeping first-seen order.",
        },
      ],
      syntaxBlocks: [
        `# 1. Tuples, single-tuple comma, and typing.NamedTuple
from typing import NamedTuple

singleton = ("only_item",)          # Tuple of length 1
empty_set = set()                   # NOT {}, which is an empty dict

class GeoPoint(NamedTuple):
    lat: float
    lon: float
    label: str = "Unknown"

hq = GeoPoint(13.0827, 80.2707, "Chennai")
lat, lon, _ = hq                    # Supports unpacking + hq.lat access
print(hq.label, lat, lon)`,
        `# 2. Set algebra and frozenset dict keys
backend_skills = {"python", "sql", "docker", "redis"}
ml_skills = {"python", "numpy", "pytorch", "sql"}

print("Overlap:", backend_skills & ml_skills)      # {'python', 'sql'}
print("Backend only:", backend_skills - ml_skills) # {'docker', 'redis'}
print("Either:", backend_skills ^ ml_skills)       # Symmetric difference

edge_weights = {frozenset({"A", "B"}): 4.5}`,
      ],
      examples:
        "Example 1 — Order-Preserving Deduplication:\ntags = ['py', 'ai', 'py', 'ml', 'ai']\nprint(list(dict.fromkeys(tags)))  # ['py', 'ai', 'ml']\n\nExample 2 — Composite Tuple Dict Key:\ncache = {(2026, 'US'): 14200}\nprint(cache[(2026, 'US')])      # 14200",
      practicalDemo:
        "1. Define a `NamedTuple` `Metric(name: str, value: float)` and store several instances as keys or items.\n2. Compare `required_perms = {'read', 'write'}` against `user_perms = {'read'}` using `required_perms - user_perms` to list missing permissions.\n3. Deduplicate `[3, 1, 3, 2, 1]` using both `set()` and `dict.fromkeys()` to compare ordering.",
      realWorldUseCases:
        "Permission diffing (`required - granted`), deduplicating streaming IDs, composite `(tenant_id, user_id)` cache keys, and undirected graph edges (`frozenset`).",
      summary:
        "Use `tuple` and `NamedTuple` for lightweight immutable records and composite dict keys, `set` for O(1) membership and set algebra, and `frozenset` when a set itself must be hashable.",
    },
    "Dictionary Merging, defaultdict & Counter": {
      introduction:
        "Python dictionaries (`dict`) are insertion-ordered hash tables since Python 3.7, offering O(1) average lookup, insertion, and deletion. Beyond basic `.get()`, Python 3.9+ introduced clean merge operators (`|` and `|=`), while the `collections` module supplies two workhorse `dict` subclasses—`defaultdict` and `Counter`—that eliminate verbose key-initialization boilerplate in grouping, indexing, and frequency analysis.\n\nMastering these idioms turns 10-line nested counting loops into clean 2-line pipelines.",
      explanation:
        "### How It Works\n- **Dict Merge Operators (`|` & `|=`):** `merged = base | override` returns a new dict where matching keys in `override` win; `base |= override` updates `base` in place cleanly without mutating earlier references.\n- **`collections.defaultdict(factory)`:** Automatically invokes `factory()` (e.g., `list`, `set`, `int`) whenever a missing key is accessed with `d[key]`, making grouping (`groups[dept].append(emp)`) effortless.\n- **`collections.Counter(iterable)`:** Tallies element frequencies automatically, returns `0` for unseen keys instead of raising `KeyError`, and exposes `.most_common(k)` and multiset arithmetic (`+`, `-`).\n\n### Key Comparison / Rules\n- **`setdefault()` vs `defaultdict`:** `d.setdefault(k, [])` constructs a throwaway empty `[]` on EVERY lookup even when `k` already exists! Use `defaultdict(list)` inside loops, and convert back via `dict(dd)` if downstream code shouldn't auto-create missing keys on read.\n- **`d1 | d2` vs `{**d1, **d2}`:** Both create a merged shallow dict; `d1 | d2` works directly on any mapping and supports `|=` in-place updates.\n\n### Common Mistakes & Fixes\n- **Reading Missing Keys From a `defaultdict` During Lookup:** Simply checking `if dd['missing']:` inserts `'missing': []` into `dd`! Fix: Use `dd.get('missing')` or `key in dd` when checking without inserting.\n- **Modifying a Dict While Iterating Over It:** Adding or deleting keys during `for k in d:` raises `RuntimeError`. Fix: Iterate over `list(d.keys())` or build a new comprehension.",
      concepts: [
        {
          term: "Insertion-Ordered Hash Map",
          detail: "Python 3.7+ guarantees `dict` preserves key insertion order while retaining O(1) average lookup speed via compact hash tables.",
        },
        {
          term: "Merge Operators (| and |=)",
          detail: "Introduced in Python 3.9 (PEP 584), `d1 | d2` returns a new combined dictionary with right-hand precedence, while `d1 |= d2` updates `d1` in place.",
        },
        {
          term: "collections.defaultdict",
          detail: "A `dict` subclass accepting a zero-argument factory callable (`list`, `set`, `int`) that creates missing entries automatically on `d[key]` access.",
        },
        {
          term: "collections.Counter",
          detail: "A specialized frequency map supporting `.most_common(n)`, `.update()`, and vector-like addition/subtraction of counts while returning `0` for absent keys.",
        },
        {
          term: "Key-Access Side Effects",
          detail: "Remember that `defaultdict[missing]` mutates the dictionary by inserting a default entry, whereas `Counter[missing]` returns `0` without storing the key.",
        },
      ],
      syntaxBlocks: [
        `# 1. Merging configurations with | and |=
defaults = {"host": "0.0.0.0", "port": 8000, "debug": False}
env_overrides = {"port": 9000, "debug": True}

effective = defaults | env_overrides
print(effective)   # {'host': '0.0.0.0', 'port': 9000, 'debug': True}`,
        `# 2. Grouping with defaultdict and frequency counting with Counter
from collections import Counter, defaultdict

events = [("auth", "login"), ("api", "200"), ("auth", "logout"), ("api", "500"), ("api", "200")]
by_service: defaultdict[str, list[str]] = defaultdict(list)
for svc, action in events:
    by_service[svc].append(action)

word_counts = Counter("to be or not to be".split())
print(dict(by_service))
print("Top 2 words:", word_counts.most_common(2))`,
      ],
      examples:
        "Example 1 — Counting Characters Without KeyError:\nc = Counter('banana')\nprint(c['a'], c['z'])  # Output: 3 0\n\nExample 2 — Nested Counting With lambda Factory:\nmatrix_counts = defaultdict(lambda: defaultdict(int))\nmatrix_counts['US']['mobile'] += 1",
      practicalDemo:
        "1. Merge three config dicts (`base | user | cli`) and confirm right-most keys override earlier ones.\n2. Group a list of `(department, employee)` pairs into a `defaultdict(list)`.\n3. Tokenize a paragraph and print the top 5 most frequent words using `Counter(...).most_common(5)`.",
      realWorldUseCases:
        "Layered CLI/env/file configuration merging, inverted search indexes (`defaultdict(set)`), log error frequency dashboards (`Counter`), and histogram aggregations.",
      summary:
        "Use `|` and `|=` for clean dictionary merging, `defaultdict` to group items without boilerplate, and `Counter` for zero-overhead frequency tallies and `.most_common()` rankings.",
    },
    "Regular Expressions with the re Module": {
      introduction:
        "Built-in string methods (`split`, `startswith`, `replace`) handle fixed delimiters effortlessly, but real-world text extraction—validating semantic versions, parsing unstructured server logs, masking credit cards, or extracting named fields—requires pattern matching. Python's standard `re` module provides full Perl-style regular expressions.\n\nUsing raw strings (`r\"...\"`), compiled patterns (`re.compile`), and named capture groups (`(?P<name>...)`) keeps regex patterns readable, fast, and maintainable.",
      explanation:
        "### How It Works\n- **Always Use Raw Strings (`r\"...\"`):** Python strings interpret `\\n` or `\\b` before regex sees them; prefixing `r` passes backslashes directly to the regex engine (`r\"\\d+\"`).\n- **Core Functions:**\n  - `re.search(pattern, text)`: Finds the first match anywhere in `text` (returns a `Match` object or `None`).\n  - `re.match(pattern, text)` / `re.fullmatch(pattern, text)`: `match` anchors only at the start; `fullmatch` requires the ENTIRE string to match (ideal for validation!).\n  - `re.findall()` / `re.finditer()`: Extracts all matches (`finditer` yields `Match` objects lazily).\n  - `re.sub(pattern, repl, text)`: Replaces matches using a replacement string or callback function.\n- **Compiled Patterns & Named Groups:** `re.compile(r\"(?P<year>\\d{4})-(?P<month>\\d{2})\")` caches the compiled state machine and exposes `m.group('year')` or `m.groupdict()`.\n\n### Key Comparison / Rules\n- **Greedy (`.*`) vs Non-Greedy (`.*?`):** `.*` consumes as much text as possible; add `?` (`.*?`) to stop at the first closing delimiter.\n- **Validation Rule:** Never validate inputs with `re.match()` alone because `'123abc'` matches `r'\\d+'` at the start! Always use `re.fullmatch()` or explicit `^...$` anchors.\n\n### Common Mistakes & Fixes\n- **Forgetting `r` Raw Prefix:** `'\\bword\\b'` sends ASCII backspace bytes instead of word boundaries! Fix: Write `r'\\bword\\b'`.\n- **Catastrophic Backtracking:** Nested quantifiers like `(a+)+b` stall CPU on non-matching input. Fix: Keep quantifiers non-overlapping and benchmark untrusted regex inputs.",
      concepts: [
        {
          term: "Raw Strings (r'...')",
          detail: "Disables Python's backslash escape interpretation so regex tokens such as `\\d`, `\\w`, `\\s`, and `\\b` reach the `re` compiler intact.",
        },
        {
          term: "re.search vs re.fullmatch",
          detail: "`re.search` locates a pattern anywhere inside text, whereas `re.fullmatch` succeeds only if the entire string matches from start to end—crucial for form/ID validation.",
        },
        {
          term: "Named Capture Groups (?P<name>...)",
          detail: "Assigns descriptive names to captured sub-expressions so `match.group('code')` or `match.groupdict()` returns readable fields instead of brittle numeric indices.",
        },
        {
          term: "re.compile() & Flags",
          detail: "Pre-compiling a pattern with flags (`re.IGNORECASE | re.VERBOSE`) speeds up repeated loop matching and allows commented multi-line regexes.",
        },
        {
          term: "Callback Substitution in re.sub",
          detail: "Passing a function `re.sub(pat, fn, text)` lets you inspect each `Match` dynamically to compute custom replacements such as redacting or normalizing tokens.",
        },
      ],
      syntaxBlocks: [
        `# 1. Pre-compiled verbose regex with named groups for log parsing
import re

LOG_PATTERN = re.compile(
    r"^(?P<level>INFO|WARN|ERROR)\\s+"
    r"(?P<ts>\\d{4}-\\d{2}-\\d{2})\\s+"
    r"(?P<msg>.+)$"
)

m = LOG_PATTERN.fullmatch("ERROR 2026-12-04 Connection timed out")
if m:
    print(m.groupdict())  # {'level': 'ERROR', 'ts': '2026-12-04', 'msg': 'Connection timed out'}`,
        `# 2. Safe validation with fullmatch + dynamic masking with re.sub
SKU_RE = re.compile(r"[A-Z]{3}-\\d{4}")
print(bool(SKU_RE.fullmatch("VIN-2026")))       # True
print(bool(SKU_RE.fullmatch("VIN-2026-EXTRA"))) # False

text = "Contact alice@vinix.edu or bob@vinix.edu"
masked = re.sub(r"([\\w.]+)@([\\w.]+)", lambda m: f"***@{m.group(2)}", text)
print(masked)`,
      ],
      examples:
        "Example 1 — Extracting All Hashtags:\npost = 'Learning #Python and #AI_Engineering!'\nprint(re.findall(r'#(\\w+)', post))  # ['Python', 'AI_Engineering']\n\nExample 2 — Non-Greedy HTML Tag Stripping:\nhtml = '<b>Hi</b> <i>World</i>'\nprint(re.findall(r'<.*?>', html))   # ['<b>', '</b>', '<i>', '</i>']",
      practicalDemo:
        "1. Write a compiled `re.VERBOSE` pattern with named groups `(?P<major>\\d+)`, `(?P<minor>\\d+)`, `(?P<patch>\\d+)` to validate SemVer strings like `3.12.4` via `fullmatch`.\n2. Use `re.sub` with a lambda to mask all 4-digit numbers except the last 4 digits in a sample string.\n3. Compare greedy `r'\".*\"'` vs non-greedy `r'\".*?\"'` on `'\"a\" and \"b\"'`.",
      realWorldUseCases:
        "Log ingestion parsers, PII email/phone redaction before LLM prompts, CLI input validators, URL routing tables, and text tokenization.",
      summary:
        "Always write regexes as raw strings (`r'...'`), validate whole inputs with `re.fullmatch()`, name captures with `(?P<name>...)`, and pre-compile patterns with `re.compile()` inside loops.",
    },
    "Packaging with pip & pyproject.toml": {
      introduction:
        "Splitting code into packages works locally while running from the project root, but sharing libraries across projects or deploying clean CLI entry points requires formal Python packaging. Modern Python standardized around `pyproject.toml` (PEP 517, 518, and 621), replacing fragile imperative `setup.py` scripts with a single declarative TOML manifest.\n\nCombined with `src/` layouts, editable installs (`pip install -e .`), and `[project.scripts]` console entry points, `pyproject.toml` turns loose `.py` files into installable, testable, versioned distributions.",
      explanation:
        "### How It Works\n- **`[build-system]`:** Declares the build backend (`hatchling`, `setuptools`, or `flit_core`) so `pip` or `python -m build` knows how to construct a wheel (`.whl`) and source tarball (`.tar.gz`).\n- **`[project]` Metadata:** Specifies `name`, `version`, `requires-python`, runtime `dependencies`, and optional extras (`[project.optional-dependencies]` such as `dev = ['pytest', 'ruff']`).\n- **Editable Installs (`pip install -e .[dev]`):** Links your live `src/` directory directly into `.venv` so code edits take effect immediately without re-installing.\n- **Console Entry Points (`[project.scripts]`):** Maps a terminal command (`vinix-cli = \"vinix_pkg.cli:main\"`) so users invoke `vinix-cli` directly inside `.venv`.\n\n### Key Comparison / Rules\n- **`src/` Layout vs Flat Layout:** Placing your package under `src/my_pkg/` prevents accidental imports of uninstalled local folders during `pytest` runs—testing the actual installed package.\n- **Runtime `dependencies` vs Lockfiles:** Keep version ranges flexible (`httpx>=0.27`) in libraries (`pyproject.toml`) while pinning exact hashes/versions in application lockfiles (`requirements.txt` / `uv.lock`).\n\n### Common Mistakes & Fixes\n- **Running `pytest` Without Installing the Package:** Causes `ModuleNotFoundError: No module named 'my_pkg'`. Fix: Run `python -m pip install -e .[dev]` inside `.venv`.\n- **Using Deprecated `setup.py install`:** Invoking `python setup.py` directly bypasses isolated PEP 517 builds. Fix: Always build/install via `pip` and `pyproject.toml`.",
      concepts: [
        {
          term: "pyproject.toml (PEP 621)",
          detail: "The single declarative configuration file holding build backend instructions, package metadata, dependencies, CLI scripts, and linter/test tool settings.",
        },
        {
          term: "src/ Package Layout",
          detail: "Placing source packages inside `src/pkg_name/` instead of the repo root guarantees tests import the installed distribution rather than stray working-directory files.",
        },
        {
          term: "Editable Install (-e)",
          detail: "`pip install -e .` installs package metadata and CLI scripts pointing directly to your local source directory so edits reflect immediately.",
        },
        {
          term: "Wheel (.whl) Distribution",
          detail: "A built binary-ready archive containing package code and metadata that `pip` extracts rapidly without running build scripts on end-user machines.",
        },
        {
          term: "[project.scripts] Entry Points",
          detail: "Generates cross-platform launcher executables inside `.venv/bin` or `.venv/Scripts` wired straight to a Python `module:function` target.",
        },
      ],
      syntaxBlocks: [
        `# 1. Minimal modern pyproject.toml (PEP 621)
# [build-system]
# requires = ["hatchling"]
# build-backend = "hatchling.build"
#
# [project]
# name = "vinix-tools"
# version = "0.1.0"
# requires-python = ">=3.11"
# dependencies = ["httpx>=0.27"]
#
# [project.optional-dependencies]
# dev = ["pytest>=8.0", "ruff>=0.6"]
#
# [project.scripts]
# vinix-check = "vinix_tools.cli:main"`,
        `# 2. Recommended src/ layout and install workflow
# project_root/
# ├── pyproject.toml
# ├── src/
# │   └── vinix_tools/
# │       ├── __init__.py
# │       └── cli.py
# └── tests/
#     └── test_cli.py
#
# Terminal commands inside activated .venv:
# python -m pip install -e ".[dev]"
# vinix-check --help
# python -m build`,
      ],
      examples:
        "Example 1 — Tool Configuration Inside pyproject.toml:\n[tool.pytest.ini_options]\ntestpaths = ['tests']\naddopts = '-q'\n\nExample 2 — Inspecting Installed Metadata at Runtime:\nfrom importlib.metadata import version\nprint(version('httpx'))",
      practicalDemo:
        "1. Create a tiny `src/hello_pkg/` folder with `__init__.py` and `cli.py` defining `def main(): print('Hello from package!')`.\n2. Add a `pyproject.toml` with `[project.scripts]` pointing `hello-cli = 'hello_pkg.cli:main'`.\n3. Inside `.venv`, run `python -m pip install -e .` and execute `hello-cli` from any directory.",
      realWorldUseCases:
        "Publishing internal SDKs to private PyPI registries, building installable CLI tools, and standardizing FastAPI/ML microservice repositories.",
      summary:
        "Adopt `pyproject.toml` with a `src/` layout, `[project.optional-dependencies]` for dev tools, `[project.scripts]` for CLIs, and `pip install -e .` for clean local development.",
    },
    "Properties & Dunder (Magic) Methods": {
      introduction:
        "Python objects integrate seamlessly with built-in operators (`+`, `==`, `<`), `len()`, indexing (`obj[i]`), iteration, and function-call syntax (`obj()`) through special double-underscore ('dunder') methods. Rather than exposing raw attributes or writing Java-style `getPrice()`/`setPrice()` boilerplate, Python pairs `@property` descriptors with dunder protocols so validation stays invisible to callers while objects behave like native built-in types.\n\nUnderstanding `@property` and core dunder methods unlocks idiomatic, expressive APIs across Python libraries.",
      explanation:
        "### How It Works\n- **`@property` & `@attr.setter`:** Lets you start with simple public attributes (`item.price`) and later attach validation or derived calculation without breaking caller syntax.\n- **Representation (`__repr__` vs `__str__`):** `__repr__` targets developers (unambiguous, ideally valid Python like `Vector(3, 4)`); `__str__` targets end-user display (`print(v)`). If `__str__` is omitted, Python falls back to `__repr__`.\n- **Equality & Hashing (`__eq__`, `__hash__`):** Defining `__eq__` disables default identity hashing (`__hash__ = None`), making instances unhashable unless `__hash__` is also implemented on immutable fields.\n- **Container & Callable Protocols:** `__len__` enables `len(obj)` and truthiness; `__getitem__` enables `obj[k]` and slicing; `__call__` lets an instance be invoked like a function.\n\n### Key Comparison / Rules\n- **Infinite Recursion in `@property.setter`:** Inside `@price.setter`, storing `self.price = value` calls the setter recursively until `RecursionError`! Always store the backing value on a private-convention attribute: `self._price = value`.\n- **Returning `NotImplemented` in Binary Dunders:** In `__eq__` or `__add__`, return `NotImplemented` (not `False` or `raise TypeError`) when `other` is an unsupported type so Python can try `other.__req__` / `other.__radd__`.\n\n### Common Mistakes & Fixes\n- **Defining `__eq__` Without Checking `isinstance`:** Accessing `other.x` crashes when comparing `vec == 'hello'`. Fix: `if not isinstance(other, Vector): return NotImplemented`.\n- **Using `__repr__` Only for Pretty Text:** Always implement `__repr__` first so debugger traces and lists (`[obj1, obj2]`) remain readable.",
      concepts: [
        {
          term: "@property Descriptor",
          detail: "Intercepts attribute read (`@property`), write (`@x.setter`), and delete (`@x.deleter`) using normal dot-access syntax while keeping validation encapsulated.",
        },
        {
          term: "__repr__ vs __str__",
          detail: "`__repr__` produces an unambiguous developer representation used in debuggers and containers; `__str__` formats friendly user-facing output for `str()` and `print()`.",
        },
        {
          term: "Rich Comparisons & NotImplemented",
          detail: "`__eq__`, `__lt__`, etc., return `NotImplemented` for incompatible operand types so Python can fall back gracefully to the other operand's reflected method.",
        },
        {
          term: "Container Dunders (__len__, __getitem__)",
          detail: "Implementing `__len__` and `__getitem__` makes custom objects work with `len()`, indexing, slicing, and `for` iteration automatically.",
        },
        {
          term: "Callable Objects (__call__)",
          detail: "Defining `def __call__(self, *args):` allows stateful class instances to behave like functions—commonly used in neural network layers (`model(x)`) and configurable validators.",
        },
      ],
      syntaxBlocks: [
        `# 1. @property validation + __repr__, __eq__, __add__
class Money:
    def __init__(self, cents: int, currency: str = "USD") -> None:
        self.cents = cents  # Invokes @cents.setter validation!
        self.currency = currency

    @property
    def cents(self) -> int:
        return self._cents

    @cents.setter
    def cents(self, value: int) -> None:
        if value < 0:
            raise ValueError("Amount cannot be negative")
        self._cents = value

    def __repr__(self) -> str:
        return f"Money(cents={self._cents!r}, currency={self.currency!r})"

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Money):
            return NotImplemented
        return self._cents == other._cents and self.currency == other.currency

    def __add__(self, other: "Money") -> "Money":
        if not isinstance(other, Money) or other.currency != self.currency:
            return NotImplemented
        return Money(self._cents + other._cents, self.currency)`,
        `# 2. Container dunder (__len__, __getitem__) and __call__
class Deck:
    def __init__(self, cards: list[str]) -> None:
        self._cards = list(cards)

    def __len__(self) -> int:
        return len(self._cards)

    def __getitem__(self, index: int | slice):
        return self._cards[index]

    def __call__(self, prefix: str) -> list[str]:
        return [c for c in self._cards if c.startswith(prefix)]

deck = Deck(["AS", "AH", "KS"])
print(len(deck), deck[0], deck("A"))   # 3 AS ['AS', 'AH']`,
      ],
      examples:
        "Example 1 — Computed Read-Only Property:\nclass Circle:\n    def __init__(self, r): self.r = r\n    @property\n    def area(self): return 3.14159 * self.r ** 2\n\nExample 2 — @functools.total_ordering:\nfrom functools import total_ordering\n# Implementing __eq__ and __lt__ auto-generates <=, >, >=!",
      practicalDemo:
        "1. Build a `Temperature` class storing `_celsius` with a `@celsius.setter` rejecting values below `-273.15` and a read-only `@property fahrenheit`.\n2. Implement `__repr__`, `__eq__`, and `__lt__` using `@functools.total_ordering`.\n3. Sort a list of `Temperature` objects and inspect them in a list literal.",
      realWorldUseCases:
        "PyTorch `nn.Module` (`__call__` forward pass), `pathlib.Path` operator overloading (`/` via `__truediv__`), NumPy array indexing (`__getitem__`), and validated domain models.",
      summary:
        "Use `@property` for clean attribute validation and computed fields, always implement `__repr__`, return `NotImplemented` for mismatched comparison types, and adopt dunder protocols so custom objects act like native Python types.",
    },
    "Dataclasses & Immutable Models": {
      introduction:
        "Data-holding classes in standard Python often force developers to repeat identical `__init__`, `__repr__`, and `__eq__` boilerplate across dozens of models. Introduced in Python 3.7 (`dataclasses`), the `@dataclass` decorator inspects class-level type annotations and generates clean, fast dunder methods automatically at class creation time.\n\nWith options like `frozen=True` (hashable, read-only value objects), `slots=True` (Python 3.10+ memory savings), `field(default_factory=...)`, and `__post_init__` validation, dataclasses hit the sweet spot between plain dicts and heavy external schemas.",
      explanation:
        "### How It Works\n- **Automatic Code Generation:** `@dataclass` reads annotated fields (`name: str`, `qty: int = 1`) and writes `__init__`, `__repr__`, and `__eq__` (plus `__lt__..__ge__` when `order=True`).\n- **`field(default_factory=...)`:** Prevents mutable default bugs cleanly—`tags: list[str] = field(default_factory=list)` creates a fresh list for every instance.\n- **`frozen=True`:** Blocks attribute reassignment after initialization (`FrozenInstanceError`) and auto-generates `__hash__` so instances can act as `set` items or `dict` keys.\n- **`__post_init__` Hook:** Runs right after generated `__init__` finishes—ideal for cross-field validation or setting derived attributes via `object.__setattr__(self, ...)` on frozen instances.\n\n### Key Comparison / Rules\n- **Dataclass vs Dict vs Pydantic:** Use `@dataclass` for fast internal Python domain objects with zero third-party deps; use `Pydantic` at untrusted JSON/HTTP boundaries where type coercion and JSON Schema generation are needed.\n- **Mutable Defaults Forbidden:** Writing `items: list[str] = []` inside a `@dataclass` raises `ValueError: mutable default` immediately at import time!\n\n### Common Mistakes & Fixes\n- **Assigning Inside `frozen=True` `__post_init__` Directly:** `self.slug = ...` raises `FrozenInstanceError`. Fix: Call `object.__setattr__(self, 'slug', ...)` inside `__post_init__`.\n- **Making a `frozen=True` Dataclass Containing a `list` Hashable:** Hashing fails at runtime because `list` is unhashable. Fix: Store `tuple[str, ...]` for truly immutable hashable fields.",
      concepts: [
        {
          term: "@dataclass Decorator",
          detail: "Generates `__init__`, `__repr__`, and `__eq__` automatically from type-annotated class fields without runtime library dependencies.",
        },
        {
          term: "field(default_factory=...)",
          detail: "Safely initializes mutable per-instance defaults like `list`, `dict`, or `uuid4` by calling the factory function fresh for every new object.",
        },
        {
          term: "frozen=True Value Objects",
          detail: "Prevents post-construction attribute mutation and generates `__hash__` automatically when all fields are hashable.",
        },
        {
          term: "slots=True (Python 3.10+)",
          detail: "Replaces per-instance `__dict__` dictionaries with compact fixed attribute slots, cutting RAM usage and speeding up attribute lookups.",
        },
        {
          term: "__post_init__ Validation",
          detail: "Lifecycle hook executed immediately after `__init__` finishes, enabling invariant checks (`if self.end < self.start: raise ValueError(...)`).",
        },
      ],
      syntaxBlocks: [
        `# 1. Dataclass with default_factory, validation, and dataclasses.replace
from dataclasses import dataclass, field, replace

@dataclass(frozen=True, slots=True)
class OrderItem:
    sku: str
    unit_price: float
    qty: int = 1
    tags: tuple[str, ...] = field(default_factory=tuple)

    def __post_init__(self) -> None:
        if self.qty <= 0 or self.unit_price < 0:
            raise ValueError("Invalid quantity or price")

    @property
    def total(self) -> float:
        return round(self.unit_price * self.qty, 2)

item = OrderItem("BOOK-01", 24.5, qty=2)
updated = replace(item, qty=3)
print(item.total, updated.total)   # 49.0 73.5`,
        `# 2. Ordering and excluding sensitive fields from repr
@dataclass(order=True)
class Job:
    priority: int
    name: str = field(compare=False)
    api_token: str = field(default="", repr=False, compare=False)

jobs = [Job(2, "sync", "secret"), Job(1, "alert", "secret")]
print(sorted(jobs))   # [Job(priority=1, name='alert'), Job(priority=2, name='sync')]`,
      ],
      examples:
        "Example 1 — Converting Dataclass to Dict:\nfrom dataclasses import asdict\npayload = asdict(OrderItem('PEN', 2.0, 5))\n\nExample 2 — Kw-Only Dataclasses (Python 3.10+):\n@dataclass(kw_only=True)\nclass Config: host: str; port: int = 8080",
      practicalDemo:
        "1. Convert a hand-written class with `__init__`/`__repr__`/`__eq__` into a `@dataclass(frozen=True, slots=True)`.\n2. Add a `__post_init__` check validating a positive numeric field and test creating an updated copy with `dataclasses.replace()`.\n3. Add `repr=False` to a sensitive field like `password_hash` and print the instance.",
      realWorldUseCases:
        "ML training hyperparameter configs, immutable event messages, domain entities in clean architecture, and priority-queue tasks (`order=True`).",
      summary:
        "Reach for `@dataclass` whenever modeling structured data: use `field(default_factory=...)` for mutable fields, `__post_init__` for validation, and `frozen=True, slots=True` for fast immutable value objects.",
    },
    "Context Managers & the with Protocol": {
      introduction:
        "Every file handle, database connection, thread lock, and temporary directory must be released cleanly—even if an exception occurs halfway through processing. Manually writing `try ... finally: resource.close()` everywhere leaks resources the moment someone forgets a `finally` block.\n\nPython's `with` statement solves deterministic resource cleanup via the Context Manager protocol (`__enter__` and `__exit__`). Better yet, `@contextlib.contextmanager` lets you write custom context managers as simple generator functions, and `contextlib.ExitStack` manages a dynamic number of resources at runtime.",
      explanation:
        "### How It Works\n- **Class-Based Protocol (`__enter__`, `__exit__`):** `with expr as var:` evaluates `expr.__enter__()`, binds its return value to `var`, runs the suite, and ALWAYS calls `expr.__exit__(exc_type, exc_val, exc_tb)` on exit. Returning `True` from `__exit__` suppresses the exception; returning `False`/`None` propagates it.\n- **`@contextlib.contextmanager`:** Write setup before `yield value` and cleanup inside a `finally:` block after `yield`—turning 20 lines of class boilerplate into 6 readable lines.\n- **`contextlib.ExitStack`:** Safely opens and automatically closes a variable-length list of files or locks determined only at runtime.\n\n### Key Comparison / Rules\n- **Always Wrap `yield` in `try ... finally:`:** Inside `@contextmanager`, if the caller's `with` body raises an exception, Python injects that exception at the `yield` line! Without `try ... finally:`, cleanup code after `yield` gets skipped.\n- **Suppressing Exceptions Deliberately:** Prefer `contextlib.suppress(FileNotFoundError)` instead of empty `try: os.remove(p) except FileNotFoundError: pass`.\n\n### Common Mistakes & Fixes\n- **Forgetting `finally:` in `@contextmanager`:** Resource leaks whenever an exception happens inside the `with` block. Fix: Always wrap `yield` inside `try: yield ... finally: cleanup()`.\n- **Reusing a Single-Use Context Manager:** Generator-based context managers can only be entered once. Fix: Call the `@contextmanager` factory fresh on each `with` block.",
      concepts: [
        {
          term: "__enter__ & __exit__ Protocol",
          detail: "`__enter__` acquires and returns the target resource; `__exit__(exc_type, exc, tb)` guarantees deterministic teardown whether the block succeeds or raises.",
        },
        {
          term: "@contextlib.contextmanager",
          detail: "A decorator converting a generator function with one `yield` inside `try/finally` into a full context manager without defining a class.",
        },
        {
          term: "Exception Propagation vs Suppression",
          detail: "Returning `False` or `None` from `__exit__` lets exceptions bubble normally, whereas returning `True` (or using `contextlib.suppress`) swallows specified errors cleanly.",
        },
        {
          term: "contextlib.ExitStack",
          detail: "Dynamically registers an arbitrary number of context managers via `stack.enter_context(...)` and unwinds them in strict reverse LIFO order.",
        },
        {
          term: "Async Context Managers (async with)",
          detail: "Implement `__aenter__` and `__aexit__` (or `@asynccontextmanager`) for non-blocking setup/teardown of network pools and database sessions.",
        },
      ],
      syntaxBlocks: [
        `# 1. Custom timer & resource cleanup using @contextmanager
from contextlib import contextmanager, suppress
import time

@contextmanager
def timed_step(label: str):
    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed_ms = (time.perf_counter() - start) * 1000
        print(f"[{label}] took {elapsed_ms:.2f} ms")

with timed_step("sort-batch"):
    sorted(range(50_000, 0, -1))`,
        `# 2. Class-based __enter__/__exit__ and ExitStack for dynamic files
from contextlib import ExitStack
from pathlib import Path

class TempFlag:
    def __enter__(self):
        print("Acquired lock")
        return self
    def __exit__(self, exc_type, exc_val, exc_tb) -> bool:
        print("Released lock cleanly")
        return False   # Never swallow unexpected exceptions silently

def read_many(paths: list[Path]) -> list[str]:
    with ExitStack() as stack:
        files = [stack.enter_context(p.open(encoding="utf-8")) for p in paths]
        return [f.read() for f in files]`,
      ],
      examples:
        "Example 1 — Clean Error Suppression:\nfrom contextlib import suppress\nimport os\nwith suppress(FileNotFoundError):\n    os.remove('stale_cache.tmp')\n\nExample 2 — Multi-Resource Single with Line:\nwith open('in.txt') as src, open('out.txt', 'w') as dst:\n    dst.write(src.read())",
      practicalDemo:
        "1. Write a `@contextmanager` `temporary_env(key, value)` that saves `os.environ.get(key)`, sets the new value, yields, and restores the original in `finally:`.\n2. Raise a `RuntimeError` inside the `with` block and verify `os.environ` is still restored.\n3. Replace a `try: ... except FileNotFoundError: pass` block with `contextlib.suppress(FileNotFoundError)`.",
      realWorldUseCases:
        "Database transactions (auto-commit on exit, auto-rollback on exception), `threading.Lock()` acquisition, temporary test directories, and PyTorch `with torch.no_grad():` inference scopes.",
      summary:
        "Use `with` and `@contextmanager` (always wrapping `yield` in `try ... finally:`) for leak-free setup/teardown, `suppress()` for intentional ignored errors, and `ExitStack` for dynamic resource lists.",
    },
    "pathlib & OS Automation": {
      introduction:
        "Cross-platform scripts break quickly when developers concatenate paths with `'/'` or `'\\\\'` strings (`os.path.join` spaghetti). Introduced in Python 3.4, `pathlib.Path` treats filesystem paths as rich objects with `/` operator joining, attribute accessors (`.stem`, `.suffix`, `.parent`), recursive globbing, and concise `.read_text()` / `.write_text()` helpers.\n\nPaired with `shutil` for high-level file copying/archiving and `subprocess.run` for invoking external OS commands safely without shell injection, `pathlib` forms the backbone of modern Python DevOps and automation scripts.",
      explanation:
        "### How It Works\n- **`Path` Construction & Joining:** `base = Path(__file__).resolve().parent` finds the current script's directory portably; `data_file = base / 'data' / 'users.json'` joins segments safely on Windows, macOS, and Linux.\n- **Inspection & Globbing:** `p.name` (`'report.csv'`), `p.stem` (`'report'`), `p.suffix` (`'.csv'`), `p.exists()`, `p.is_file()`, and `p.rglob('*.py')` recursively locate matching files.\n- **Directory & File Mutations:** `p.mkdir(parents=True, exist_ok=True)` creates nested directories idempotently; `shutil.copy2()` preserves timestamps; `shutil.make_archive()` creates zip archives.\n- **Safe External Commands (`subprocess.run`):** Pass an argument list `['git', 'status']` with `check=True, capture_output=True, text=True` and avoid `shell=True`.\n\n### Key Comparison / Rules\n- **`pathlib.Path` vs `os.path`:** Prefer `pathlib.Path` for all new code—almost every modern standard-library function (`open()`, `shutil`, `subprocess`) accepts `Path` objects directly.\n- **`shell=False` vs `shell=True`:** Passing untrusted input to `subprocess.run(..., shell=True)` opens OS command-injection vulnerabilities. Always pass a list of string tokens with `shell=False` (the default).\n\n### Common Mistakes & Fixes\n- **Calling `p.read_text()` Without `encoding='utf-8'`:** Windows defaults to legacy `cp1252`, crashing on emojis or accented text. Fix: Always specify `encoding='utf-8'`.\n- **Ignoring Non-Zero Exit Codes in `subprocess.run`:** Without `check=True`, failed commands silently continue. Fix: Pass `check=True` and catch `subprocess.CalledProcessError`.",
      concepts: [
        {
          term: "pathlib.Path & / Operator",
          detail: "Object-oriented path representation where `/` joins path segments cleanly across Windows and POSIX without trailing-slash bugs.",
        },
        {
          term: "Path Anatomy (.stem, .suffix, .parent)",
          detail: "Exposes filename parts directly: for `Path('/tmp/model.v2.pt')`, `.stem` is `'model.v2'`, `.suffix` is `'.pt'`, and `.with_suffix('.onnx')` swaps extensions cleanly.",
        },
        {
          term: "glob() vs rglob()",
          detail: "`dir_path.glob('*.json')` matches one directory level, while `dir_path.rglob('*.json')` walks subdirectories recursively as a lazy generator.",
        },
        {
          term: "shutil High-Level File Ops",
          detail: "Handles operations `Path` omits, including recursive directory copy (`copytree`), safe tree deletion (`rmtree`), disk usage stats, and `.zip`/`.tar.gz` archiving.",
        },
        {
          term: "subprocess.run(args, check=True)",
          detail: "Executes external CLI binaries directly via an argument list (preventing shell injection), capturing `stdout`/`stderr` and raising `CalledProcessError` on non-zero exits.",
        },
      ],
      syntaxBlocks: [
        `# 1. Portable path manipulation, directory creation, and rglob
from pathlib import Path

workspace = Path.cwd() / "build_artifacts"
workspace.mkdir(parents=True, exist_ok=True)

log_file = workspace / "run.log"
log_file.write_text("Build started\\n", encoding="utf-8")

py_files = sorted(Path.cwd().rglob("*.py"))
print(f"Found {len(py_files)} Python files; log stem={log_file.stem}")`,
        `# 2. Safe subprocess invocation & shutil archiving
import shutil
import subprocess

res = subprocess.run(
    ["python", "--version"],
    capture_output=True,
    text=True,
    check=True,
)
print("Runtime:", res.stdout.strip())

# Archive a directory cleanly (returns path to .zip)
# archive = shutil.make_archive("backup", "zip", root_dir=workspace)`,
      ],
      examples:
        "Example 1 — Renaming Extensions Safely:\nfrom pathlib import Path\np = Path('logs/app.txt')\nprint(p.with_suffix('.bak'))  # logs/app.bak\n\nExample 2 — Handling Failed Subprocess:\ntry:\n    subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], check=True, text=True, capture_output=True)\nexcept subprocess.CalledProcessError as err:\n    print('Git command failed:', err.stderr)",
      practicalDemo:
        "1. Write an organizer script using `Path.iterdir()` and `.suffix` that prints file counts grouped by extension in a target folder.\n2. Use `p.mkdir(parents=True, exist_ok=True)` and `.write_text(..., encoding='utf-8')` to write a summary file.\n3. Invoke `python --version` with `subprocess.run(..., capture_output=True, text=True, check=True)`.",
      realWorldUseCases:
        "Automated dataset download/extraction pipelines, CI build/release scripts, log rotation & archival jobs, and cross-platform CLI file tools.",
      summary:
        "Replace brittle string path joins with `pathlib.Path`, pass `encoding='utf-8'` on text I/O, use `shutil` for tree copies/archives, and invoke OS tools via list-based `subprocess.run(..., check=True)`.",
    },
    "JSON & CSV Data Pipelines": {
      introduction:
        "JSON and CSV are the two universal interchange formats in backend engineering and AI data pipelines: REST APIs and config files speak hierarchical JSON, while tabular exports, spreadsheets, and ML datasets travel as CSV. Python's standard `json` and `csv` modules handle both reliably—provided you avoid subtle traps around `newline=''`, UTF-8 BOMs, custom object serialization (`datetime`, `Path`, `Decimal`), and streaming multi-gigabyte files.\n\nIn production ETL scripts, streaming rows lazily with generators prevents out-of-memory crashes when files outgrow RAM.",
      explanation:
        "### How It Works\n- **JSON (`json.load` / `json.dump` vs `loads` / `dumps`):** `load`/`dump` operate on open file objects; `loads`/`dumps` operate on in-memory strings. Pass `indent=2, ensure_ascii=False` for readable UTF-8 output and `default=str` (or a custom converter) when serializing `Path` or `date` objects.\n- **CSV (`csv.DictReader` & `csv.DictWriter`):** Maps each row to a dictionary keyed by column headers—far less brittle than positional index `row[3]` when columns reorder. Always open CSV files with `newline=''` so the `csv` module controls CRLF/LF handling across Windows and Linux.\n- **Streaming Pipelines:** Yield transformed dicts one row at a time from `DictReader` into `DictWriter` (or JSON Lines `.jsonl`) in O(1) memory.\n\n### Key Comparison / Rules\n- **JSON vs JSON Lines (`.jsonl`):** Standard `.json` arrays require loading the whole list to parse; `.jsonl` stores one independent JSON object per line so multi-GB LLM datasets stream line by line.\n- **`newline=''` Mandatory on Windows CSV:** Omitting `newline=''` causes `csv.writer` to emit blank empty lines between every row on Windows!\n\n### Common Mistakes & Fixes\n- **Writing `json.load(filepath)` Instead of Opening the File:** `json.load()` expects a file stream, not a path string. Fix: `with path.open(encoding='utf-8') as f: data = json.load(f)`.\n- **Passing `float` or `dict` Inside CSV Without Formatting:** CSV cells are always strings on read; convert numeric columns explicitly (`int(row['qty'])`).",
      concepts: [
        {
          term: "load/dump vs loads/dumps",
          detail: "Functions without `s` read/write file-like streams; functions with `s` (`loads`, `dumps`) parse or produce Python `str` values.",
        },
        {
          term: "Custom JSON Serialization (default=)",
          detail: "`json.dumps(obj, default=custom_fn)` invokes `custom_fn` whenever encountering non-JSON types like `datetime`, `Decimal`, or `dataclass` instances.",
        },
        {
          term: "csv.DictReader & DictWriter",
          detail: "Reads rows as `{header: value}` dicts and writes dicts aligned automatically to `fieldnames`, avoiding fragile column-index arithmetic.",
        },
        {
          term: "newline='' Requirement",
          detail: "Disables Python's universal newline translation when opening CSV files so embedded newlines inside quoted fields and Windows line endings work without double-spacing.",
        },
        {
          term: "JSON Lines (.jsonl) Streaming",
          detail: "Stores one JSON record per line (`json.dumps(row) + '\\n'`), enabling append-only logging and constant-memory streaming over huge datasets.",
        },
      ],
      syntaxBlocks: [
        `# 1. Streaming CSV -> transformed JSONL pipeline in O(1) RAM
import csv
import json
from pathlib import Path

def csv_to_jsonl(csv_path: Path, jsonl_path: Path) -> int:
    count = 0
    with (
        csv_path.open("r", encoding="utf-8-sig", newline="") as src,
        jsonl_path.open("w", encoding="utf-8") as dst,
    ):
        reader = csv.DictReader(src)
        for row in reader:
            record = {
                "user": row["name"].strip(),
                "score": float(row["score"]),
            }
            dst.write(json.dumps(record, ensure_ascii=False) + "\\n")
            count += 1
    return count`,
        `# 2. Custom JSON encoder for datetime & Path + safe CSV DictWriter
from datetime import datetime, timezone

def json_default(obj: object) -> str:
    if isinstance(obj, datetime):
        return obj.isoformat()
    if isinstance(obj, Path):
        return str(obj)
    raise TypeError(f"Type {type(obj)} is not JSON serializable")

payload = {"exported_at": datetime.now(timezone.utc), "source": Path("data/orders.csv")}
print(json.dumps(payload, default=json_default, indent=2))`,
      ],
      examples:
        "Example 1 — Writing Clean CSV With DictWriter:\nwith open('out.csv', 'w', encoding='utf-8', newline='') as f:\n    writer = csv.DictWriter(f, fieldnames=['id', 'status'])\n    writer.writeheader()\n    writer.writerow({'id': 1, 'status': 'ok'})\n\nExample 2 — Reading UTF-8 BOM Exports From Excel:\n# Use encoding='utf-8-sig' so '\\ufeff' does not pollute the first header key!",
      practicalDemo:
        "1. Create a sample `grades.csv` with columns `student,score` (including an accented name).\n2. Stream it with `csv.DictReader(..., newline='')` (`encoding='utf-8-sig'`), filter scores `>= 80`, and write passing students to `passed.jsonl`.\n3. Verify that `json.dumps(..., default=json_default)` serializes a `datetime.now()` cleanly.",
      realWorldUseCases:
        "Preparing LLM fine-tuning `.jsonl` datasets, exporting analytics reports from databases, ingesting Excel-exported CSVs (`utf-8-sig`), and ETL microservices.",
      summary:
        "Always open CSVs with `newline=''` and `utf-8-sig` when Excel files may appear, prefer `DictReader`/`DictWriter`, use `default=` for non-JSON types, and stream large tables as `.jsonl`.",
    },
    "Logging & Interactive Debugging": {
      introduction:
        "Scattering `print('here 1')` statements throughout production code is slow to clean up, lacks timestamps or severity filtering, and breaks CLI pipes. Python's built-in `logging` module provides hierarchical loggers, five severity levels (`DEBUG`, `INFO`, `WARNING`, `ERROR`, `CRITICAL`), pluggable formatters, and rotating file handlers.\n\nWhen diagnosing tricky state bugs locally, Python's built-in `breakpoint()` (PEP 553) pauses execution straight inside the interactive `pdb` debugger so you can inspect variables, step line by line, and evaluate expressions live.",
      explanation:
        "### How It Works\n- **Module-Level Logger:** Create `logger = logging.getLogger(__name__)` in every module. By default, only `WARNING` and above print unless configured at the application entry point via `logging.basicConfig(...)` or `dictConfig`.\n- **Lazy `%s` Formatting:** Write `logger.info('Loaded %d rows from %s', count, path)` instead of f-strings so string interpolation is skipped completely when `INFO` logging is disabled.\n- **Exception Tracebacks:** Calling `logger.exception('Job failed')` inside an `except` block automatically attaches the full stack trace at `ERROR` level.\n- **Interactive `pdb` & `breakpoint()`:** Placing `breakpoint()` pauses execution and opens `(Pdb)` with commands: `n` (next line), `s` (step into), `c` (continue), `p expr` (print), `ll` (list current function), and `w` (stack trace).\n\n### Key Comparison / Rules\n- **Libraries vs Applications:** Reusable library modules should NEVER call `logging.basicConfig()`—they only obtain `getLogger(__name__)` and let the top-level app decide log destination and level.\n- **Rotating Logs in Production:** Use `RotatingFileHandler` or `TimedRotatingFileHandler` so unbounded log files never fill server disks.\n\n### Common Mistakes & Fixes\n- **Using `print()` in Libraries/Services:** Cannot be silenced or routed to JSON log aggregators. Fix: Use `logger.debug()` / `logger.info()`.\n- **Leaving `breakpoint()` Committed to Git:** Halts production servers waiting for interactive stdin! Fix: Run linters (`ruff` rule `T100`) and run with `PYTHONBREAKPOINT=0` in production.",
      concepts: [
        {
          term: "Hierarchical getLogger(__name__)",
          detail: "Names loggers after Python's dotted module path (`app.services.auth`), letting operators tune verbosity per subsystem independently.",
        },
        {
          term: "Severity Levels (DEBUG..CRITICAL)",
          detail: "Five ordered thresholds (`10`..`50`) allow verbose `DEBUG` traces locally while running `INFO` or `WARNING` in production without changing code.",
        },
        {
          term: "logger.exception()",
          detail: "Logs an `ERROR` message and automatically captures and appends the active exception's full traceback when called inside an `except` handler.",
        },
        {
          term: "RotatingFileHandler",
          detail: "Automatically rolls log files over once they reach `maxBytes`, keeping `backupCount` historical archives and bounding disk usage.",
        },
        {
          term: "breakpoint() & pdb",
          detail: "Built-in PEP 553 hook launching `pdb` (or configured IDE/remote debugger) at the exact line of interest without manual `import pdb` edits.",
        },
      ],
      syntaxBlocks: [
        `# 1. Production-ready module logger + rotating file handler
import logging
from logging.handlers import RotatingFileHandler

logger = logging.getLogger("vinix.pipeline")

def configure_logging() -> None:
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
        handlers=[
            logging.StreamHandler(),
            RotatingFileHandler("app.log", maxBytes=1_000_000, backupCount=3, encoding="utf-8"),
        ],
    )

def divide_safe(a: float, b: float) -> float | None:
    try:
        return a / b
    except ZeroDivisionError:
        logger.exception("Division failed for a=%s b=%s", a, b)
        return None`,
        `# 2. Interactive debugging with breakpoint() and pdb commands
def compute_discount(price: float, tier: str) -> float:
    rates = {"gold": 0.2, "silver": 0.1}
    # Uncomment locally to pause in pdb:
    # breakpoint()  # Commands: n(ext), s(tep), p rates, w(here), c(ontinue)
    return price * (1.0 - rates.get(tier, 0.0))`,
      ],
      examples:
        "Example 1 — Disabling Breakpoints in Production:\n# Set environment variable PYTHONBREAKPOINT=0 so accidental breakpoint() calls become no-ops.\n\nExample 2 — Silencing Noisy Third-Party Loggers:\nlogging.getLogger('urllib3').setLevel(logging.WARNING)",
      practicalDemo:
        "1. Configure `logging.basicConfig(level=logging.DEBUG)` in a small script and emit messages across `debug`, `info`, `warning`, and `exception`.\n2. Change level to `logging.WARNING` and verify `debug`/`info` disappear without removing lines.\n3. Drop `breakpoint()` inside a loop, run the script, inspect a variable with `p`, step with `n`, and resume with `c`.",
      realWorldUseCases:
        "FastAPI/Django request tracing, background worker crash diagnostics (`logger.exception`), rotating daemon logs, and stepping through failing unit tests with `pytest --pdb`.",
      summary:
        "Replace `print()` debugging with module-scoped `logging.getLogger(__name__)`, lazy `%s` placeholders, `RotatingFileHandler`, and `breakpoint()` for interactive `pdb` inspection.",
    },
    "datetime & collections Utilities": {
      introduction:
        "Time-zone bugs and ad-hoc list queues cause subtle production outages. Python's `datetime` module distinguishes between *naive* timestamps (no timezone info) and *aware* timestamps anchored to UTC or an IANA zone via Python 3.9+'s `zoneinfo.ZoneInfo`. Storing UTC internally and converting only at display boundaries avoids daylight-saving-time jumps and midnight boundary errors.\n\nMeanwhile, the `collections` module complements `dict` and `list` with `deque` (O(1) double-ended queue and bounded ring buffer) and `ChainMap` (layered configuration lookup without copying dicts).",
      explanation:
        "### How It Works\n- **Timezone-Aware `datetime`:** Create current UTC timestamps using `datetime.now(timezone.utc)` (Python 3.12 deprecated naive `datetime.utcnow()`). Convert to user local zones with `.astimezone(ZoneInfo('Asia/Kolkata'))`.\n- **Arithmetic & ISO-8601:** Add or subtract durations with `timedelta(days=7, hours=3)` and serialize/parse standard API strings via `.isoformat()` and `datetime.fromisoformat()`.\n- **`collections.deque`:** Implemented as a doubly-linked block list supporting O(1) `.append()`, `.appendleft()`, `.pop()`, and `.popleft()`. Passing `maxlen=N` turns a `deque` into a fixed-size sliding window that automatically evicts oldest items.\n- **`collections.ChainMap`:** Searches multiple dicts sequentially (`ChainMap(cli_args, env_vars, defaults)`) without allocating a merged copy.\n\n### Key Comparison / Rules\n- **Never Mix Naive and Aware `datetime` Objects:** Subtracting a naive `datetime` from an aware one raises `TypeError`! Always normalize inputs to `timezone.utc` immediately.\n- **`list.pop(0)` vs `deque.popleft()`:** `list.pop(0)` shifts every remaining element in O(n) time; `deque.popleft()` is O(1).\n\n### Common Mistakes & Fixes\n- **Calling Deprecated `datetime.utcnow()`:** Returns a *naive* datetime lacking `tzinfo`! Fix: Always call `datetime.now(timezone.utc)`.\n- **Doing `+ timedelta(days=30)` as 'One Month':** Calendar months vary in length. Use `timedelta` for exact durations and `dateutil.relativedelta` when true calendar-month arithmetic is required.",
      concepts: [
        {
          term: "Aware vs Naive datetime",
          detail: "Aware datetimes carry `tzinfo` (such as `timezone.utc` or `ZoneInfo`), preventing ambiguous daylight-saving times and cross-region comparison errors.",
        },
        {
          term: "zoneinfo.ZoneInfo (IANA DB)",
          detail: "Built into Python 3.9+, `ZoneInfo('America/New_York')` handles historical and current daylight-saving transitions accurately without external `pytz` quirks.",
        },
        {
          term: "timedelta & ISO-8601",
          detail: "`timedelta` represents exact elapsed durations between timestamps, while `.isoformat()` / `fromisoformat()` handle standardized RFC 3339 / ISO-8601 strings.",
        },
        {
          term: "collections.deque(maxlen=...)",
          detail: "A double-ended queue with O(1) push/pop at both ends; setting `maxlen` creates an automatic bounded ring buffer for recent history or sliding windows.",
        },
        {
          term: "collections.ChainMap",
          detail: "Combines multiple mappings into a single read-through view with first-match precedence—useful for layered CLI, environment, and default settings.",
        },
      ],
      syntaxBlocks: [
        `# 1. Timezone-aware UTC timestamps, ZoneInfo conversion, and timedelta
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

now_utc = datetime.now(timezone.utc)
expires_at = now_utc + timedelta(hours=24)
ist_time = expires_at.astimezone(ZoneInfo("Asia/Kolkata"))

print("UTC ISO:", now_utc.isoformat())
print("IST:", ist_time.strftime("%Y-%m-%d %H:%M %Z"))`,
        `# 2. Bounded sliding window with deque and layered config with ChainMap
from collections import ChainMap, deque

recent_events: deque[str] = deque(maxlen=3)
for ev in ["e1", "e2", "e3", "e4"]:
    recent_events.append(ev)
print("Last 3:", list(recent_events))   # ['e2', 'e3', 'e4']

defaults = {"timeout": 30, "retries": 3}
env_cfg = {"timeout": 10}
cfg = ChainMap(env_cfg, defaults)
print(cfg["timeout"], cfg["retries"])   # 10 3`,
      ],
      examples:
        "Example 1 — Parsing ISO Timestamps Safely:\ndt = datetime.fromisoformat('2026-12-04T15:30:00+00:00')\nprint(dt.tzinfo)  # datetime.timezone.utc\n\nExample 2 — BFS Queue With deque:\nq = deque(['start'])\nnode = q.popleft()  # O(1) FIFO pop",
      practicalDemo:
        "1. Capture `datetime.now(timezone.utc)`, add `timedelta(days=7)`, and convert it to two `ZoneInfo` timezones (`America/New_York` and `Asia/Tokyo`).\n2. Push 10 numbers into a `deque(maxlen=4)` and print the final contents.\n3. Use `ChainMap` over three dicts (`cli`, `env`, `defaults`) and verify lookup order.",
      realWorldUseCases:
        "JWT expiration validation in UTC, BFS graph traversal queues (`deque`), rate-limiter sliding timestamps, and multi-tier configuration resolution (`ChainMap`).",
      summary:
        "Always construct `datetime.now(timezone.utc)` instead of naive timestamps, convert at edges with `ZoneInfo`, use `deque` for O(1) FIFO queues or bounded history, and layer lookups with `ChainMap`.",
    },
    "Memory Management & Garbage Collection": {
      introduction:
        "Python automates memory allocation and reclamation so developers rarely worry about manual `free()` calls, yet understanding *how* CPython manages memory explains memory leaks, high-RAM data structures, and subtle circular reference issues. CPython combines two complementary mechanisms: immediate **reference counting** on every object and a periodic **cyclic garbage collector** (`gc`) that detects unreachable reference cycles.\n\nBeyond GC mechanics, knowing tools like `__slots__`, `weakref`, and `tracemalloc` allows engineers to shrink per-object memory footprints by 50%+ and pinpoint memory growth in long-running services.",
      explanation:
        "### How It Works\n- **Reference Counting (Primary):** Every Python object tracks `ob_refcnt`. Assigning another variable or putting the object in a list increments the count; exiting a scope or calling `del` decrements it. When `ob_refcnt` hits `0`, CPython frees the object immediately.\n- **Cyclic Garbage Collector (`gc`):** Reference counting alone cannot free cycles (`a.next = b; b.next = a`) because counts stay `>= 1` even when unreachable from the program. The generational `gc` tracks container objects across Generations 0, 1, and 2 and reclaims unreachable cycles.\n- **`__slots__` Optimization:** By default, each class instance allocates a dynamic `__dict__` hash table (~100+ extra bytes). Declaring `__slots__ = ('x', 'y')` stores attributes in a compact fixed array.\n- **`weakref`:** Holds a reference to an object *without* incrementing its reference count—ideal for caches and observer registries that shouldn't keep dead objects alive.\n\n### Key Comparison / Rules\n- **`del x` Does NOT Immediately Delete an Object:** `del x` only removes the name `x` and decrements the object's reference count by 1; memory frees only when the *last* reference drops.\n- **Generators vs Lists for Memory:** Replacing `[process(x) for x in million_rows]` with `(process(x) for x in million_rows)` cuts peak memory from hundreds of megabytes to a few hundred bytes.\n\n### Common Mistakes & Fixes\n- **Unbounded Global Dict Caches:** Storing request objects in a global dict without eviction leaks memory forever (`ob_refcnt >= 1`). Fix: Use `@functools.lru_cache(maxsize=1024)` or `weakref.WeakValueDictionary`.\n- **Expecting `__del__` Finalizers on Cycles:** Relying on `__del__` for cleanup is unpredictable. Fix: Always use `with` context managers for deterministic cleanup.",
      concepts: [
        {
          term: "Reference Counting (sys.getrefcount)",
          detail: "CPython frees most objects the exact instant their reference count drops to zero, giving predictable low-latency reclamation for non-cyclic objects.",
        },
        {
          term: "Generational Cyclic GC (gc module)",
          detail: "Periodically scans container objects across three age generations (0, 1, 2) to break and reclaim unreachable reference cycles that reference counting misses.",
        },
        {
          term: "__slots__ Memory Reduction",
          detail: "Eliminates per-instance `__dict__` hash tables on high-volume classes, saving substantial RAM when instantiating millions of lightweight objects.",
        },
        {
          term: "Weak References (weakref)",
          detail: "References an object without preventing garbage collection, returning `None` once the target's strong references all vanish.",
        },
        {
          term: "tracemalloc Profiling",
          detail: "Built-in allocation profiler (`tracemalloc.start()`) that snapshots heap memory and pinpoints exact file/line locations responsible for memory growth.",
        },
      ],
      syntaxBlocks: [
        `# 1. Inspecting reference counts and __slots__ memory savings
import sys

class RegularPoint:
    def __init__(self, x: float, y: float) -> None:
        self.x, self.y = x, y

class SlottedPoint:
    __slots__ = ("x", "y")
    def __init__(self, x: float, y: float) -> None:
        self.x, self.y = x, y

p1 = RegularPoint(1.0, 2.0)
p2 = SlottedPoint(1.0, 2.0)
print("Regular dict size:", sys.getsizeof(p1) + sys.getsizeof(p1.__dict__))
print("Slotted size:", sys.getsizeof(p2))`,
        `# 2. Breaking cache leaks with weakref & profiling with tracemalloc
import tracemalloc
import weakref

class Session:
    def __init__(self, uid: str) -> None:
        self.uid = uid

cache: weakref.WeakValueDictionary[str, Session] = weakref.WeakValueDictionary()
s = Session("u-42")
cache["u-42"] = s
print("Alive in cache:", "u-42" in cache)   # True
del s                                       # Refcount -> 0 immediately
print("After del:", "u-42" in cache)        # False

tracemalloc.start()
_data = [i * 2 for i in range(50_000)]
current, peak = tracemalloc.get_traced_memory()
print(f"Peak RAM: {peak / 1024:.1f} KB")
tracemalloc.stop()`,
      ],
      examples:
        "Example 1 — Circular Reference Reclaimed by gc:\nimport gc\na, b = [], []\na.append(b); b.append(a)\ndel a, b\ncollected = gc.collect()  # Breaks cycle and frees objects\n\nExample 2 — Bounded LRU Cache:\nfrom functools import lru_cache\n@lru_cache(maxsize=256)\ndef compute(k): return k * k",
      practicalDemo:
        "1. Instantiate 100,000 `RegularPoint` vs `SlottedPoint` instances while running `tracemalloc` and print peak memory difference.\n2. Create a cyclic list pair (`a.append(b); b.append(a)`), delete both names, and run `gc.collect()` to observe reclaimed object counts.\n3. Verify `WeakValueDictionary` drops entries automatically once strong references leave scope.",
      realWorldUseCases:
        "Profiling memory leaks in long-running FastAPI/Celery workers (`tracemalloc`), ORM identity-map caches (`WeakValueDictionary`), and high-volume AST/graph node classes (`__slots__`).",
      summary:
        "CPython frees objects immediately via reference counting and cleans cycles via generational `gc`; keep memory lean using generators, `__slots__`, bounded caches, `weakref`, and `tracemalloc`.",
    },
    "Multiprocessing vs Threading & the GIL": {
      introduction:
        "Choosing the wrong concurrency model in Python either gives zero speedup or creates race conditions. Because standard CPython uses the **Global Interpreter Lock (GIL)**—a mutex allowing only one OS thread to execute Python bytecode at a time—spawning 8 threads to crunch prime numbers runs no faster (and often slower) than 1 thread.\n\nHowever, CPython releases the GIL whenever threads wait on network sockets, disk I/O, or C extensions like NumPy. Knowing when to choose `ThreadPoolExecutor` (I/O-bound) versus `ProcessPoolExecutor` (CPU-bound) is fundamental to scaling Python.",
      explanation:
        "### How It Works\n- **Threading (`concurrent.futures.ThreadPoolExecutor`):** Threads share the same memory space and are lightweight to spawn. While one thread waits on HTTP responses or database queries, CPython releases the GIL so other threads run concurrently. Protect shared mutable state with `threading.Lock()`.\n- **Multiprocessing (`concurrent.futures.ProcessPoolExecutor`):** Spawns separate OS processes, each with its own Python interpreter and independent GIL—unlocking true multi-core parallelism for pure-Python CPU work.\n- **The `if __name__ == '__main__':` Guard:** Mandatory on Windows and macOS (`spawn` start method) so child processes importing your script do not recursively spawn infinite worker processes!\n\n### Key Comparison / Rules\n- **I/O-Bound vs CPU-Bound Decision:**\n  - Network calls, file downloads, DB queries -> `asyncio` or `ThreadPoolExecutor`.\n  - Image/video encoding, heavy Python loops, parsing GBs of text -> `ProcessPoolExecutor`.\n- **Pickling Overhead in Multiprocessing:** Arguments and results sent between processes must be serialized (`pickle`), so passing huge objects back and forth can erase multi-core gains; pass file paths or chunk IDs instead.\n\n### Common Mistakes & Fixes\n- **Omitting `if __name__ == '__main__':` With `ProcessPoolExecutor`:** Crashes on Windows with `RuntimeError: An attempt has been made to start a new process before the current process has finished bootstrapping`. Fix: Always guard pool execution inside `if __name__ == '__main__':`.\n- **Incrementing Shared Globals Across Threads Without a Lock:** `counter += 1` is non-atomic and loses updates. Fix: Use `with lock:` or return results from `executor.map()`.",
      concepts: [
        {
          term: "Global Interpreter Lock (GIL)",
          detail: "A mutex in standard CPython ensuring only one thread executes Python bytecode simultaneously, protecting reference counts while still releasing during blocking I/O.",
        },
        {
          term: "ThreadPoolExecutor (I/O-Bound)",
          detail: "Manages a pool of OS threads sharing process memory, giving dramatic speedups when overlapping network requests, API calls, or disk waits.",
        },
        {
          term: "ProcessPoolExecutor (CPU-Bound)",
          detail: "Distributes work across independent OS processes with separate GILs, utilizing all CPU cores for computation at the cost of IPC pickling overhead.",
        },
        {
          term: "threading.Lock Race Guard",
          detail: "A mutual-exclusion lock used via `with lock:` to ensure compound read-modify-write operations on shared state execute atomically.",
        },
        {
          term: "__main__ Spawn Guard",
          detail: "Required before spawning child processes on Windows/macOS so imported modules inside worker processes do not re-execute top-level pool creation.",
        },
      ],
      syntaxBlocks: [
        `# 1. I/O-bound concurrency with ThreadPoolExecutor + Lock
from concurrent.futures import ThreadPoolExecutor
import threading
import time

lock = threading.Lock()
completed: list[str] = []

def fetch_mock(url: str) -> str:
    time.sleep(0.1)  # Simulates network I/O (releases GIL)
    with lock:
        completed.append(url)
    return f"200:{url}"

with ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(fetch_mock, ["a.com", "b.com", "c.com", "d.com"]))
print(results)`,
        `# 2. CPU-bound parallelism with ProcessPoolExecutor (requires __main__ guard)
from concurrent.futures import ProcessPoolExecutor

def sum_squares(n: int) -> int:
    return sum(i * i for i in range(n))

if __name__ == "__main__":
    work = [500_000, 600_000, 700_000, 800_000]
    with ProcessPoolExecutor() as pool:
        totals = list(pool.map(sum_squares, work))
    print("Parallel sums:", totals)`,
      ],
      examples:
        "Example 1 — Handling Exceptions From Futures:\nfrom concurrent.futures import ThreadPoolExecutor, as_completed\nwith ThreadPoolExecutor(max_workers=3) as ex:\n    futs = {ex.submit(fetch_mock, u): u for u in ['a', 'b']}\n    for fut in as_completed(futs): print(futs[fut], fut.result())\n\nExample 2 — Choosing Worker Count:\nimport os\ncpu_workers = os.cpu_count() or 4",
      practicalDemo:
        "1. Benchmark fetching 8 simulated `time.sleep(0.2)` tasks sequentially (~1.6s) vs `ThreadPoolExecutor(max_workers=8)` (~0.2s).\n2. Implement a CPU-heavy function (`sum(i*i for i in range(4_000_000))`) and compare `ThreadPoolExecutor` vs `ProcessPoolExecutor` inside `if __name__ == '__main__':`.\n3. Verify removing the `__main__` guard triggers Windows spawn safety errors (and restore it).",
      realWorldUseCases:
        "Scraping or calling dozens of external REST APIs concurrently (`ThreadPoolExecutor`), parallel batch PDF/image/CSV preprocessing across CPU cores (`ProcessPoolExecutor`), and ML data loaders.",
      summary:
        "Use `ThreadPoolExecutor` (with `Lock` if sharing state) for I/O-bound workloads where the GIL releases, and `ProcessPoolExecutor` guarded by `if __name__ == '__main__':` to achieve true multi-core CPU parallelism.",
    },
    "Asynchronous Programming with asyncio": {
      introduction:
        "When a backend service or scraper needs to manage thousands of simultaneous network connections—WebSockets, streaming LLM APIs, or microservice calls—creating thousands of OS threads wastes gigabytes of stack memory and context-switching overhead. Python's `asyncio` solves high-concurrency I/O using a single-threaded cooperative **event loop**.\n\nBy marking functions `async def` and pausing at `await` points whenever waiting on sockets or timers, one Python thread can multiplex thousands of concurrent tasks cleanly with predictable control flow.",
      explanation:
        "### How It Works\n- **Coroutines (`async def`) & `await`:** Calling an `async def` function returns a coroutine object without running it yet; `await coro` suspends the current task until the awaited I/O completes, yielding control back to the event loop.\n- **Concurrent Execution (`asyncio.gather` / `TaskGroup`):** Writing `await a(); await b()` runs sequentially! To run coroutines concurrently, schedule them with `asyncio.gather(a(), b())` or Python 3.11+ `async with asyncio.TaskGroup() as tg:` (which cancels sibling tasks cleanly if one fails).\n- **Timeouts & Semaphores:** Wrap external calls with `async with asyncio.timeout(3.0):` (3.11+) and throttle concurrency with `asyncio.Semaphore(10)` so you don't overwhelm downstream APIs.\n\n### Key Comparison / Rules\n- **Never Call Blocking I/O Inside `async def`:** Calling `time.sleep(5)` or synchronous `requests.get()` freezes the ENTIRE event loop for every active user! Use `await asyncio.sleep()`, `httpx.AsyncClient`, or offload unavoidable blocking calls with `await asyncio.to_thread(sync_fn)`.\n- **`asyncio.TaskGroup` vs `asyncio.gather`:** Prefer Python 3.11+ `TaskGroup` for structured concurrency so uncaught errors cancel orphaned background tasks cleanly.\n\n### Common Mistakes & Fixes\n- **Forgetting `await` on a Coroutine:** Calling `fetch_data()` without `await` does not execute it and logs `RuntimeWarning: coroutine was never awaited`. Fix: Always `await` or wrap in `create_task()`.\n- **Unbounded `gather` Over 10,000 URLs:** Hits OS file-descriptor limits or rate limits. Fix: Gate tasks with `async with sem:` (`asyncio.Semaphore(20)`).",
      concepts: [
        {
          term: "Event Loop (asyncio.run)",
          detail: "Single-threaded scheduler driving cooperative coroutines by switching tasks whenever one pauses at an `await` I/O boundary.",
        },
        {
          term: "Coroutine (async def / await)",
          detail: "A suspendable function whose execution pauses cleanly at `await` without blocking OS threads and resumes once its Future resolves.",
        },
        {
          term: "Structured Concurrency (TaskGroup / gather)",
          detail: "`asyncio.gather` and Python 3.11+ `asyncio.TaskGroup` run multiple coroutines concurrently; `TaskGroup` guarantees all child tasks finish or cancel before exiting the block.",
        },
        {
          term: "asyncio.Semaphore & timeout",
          detail: "A `Semaphore(limit)` caps simultaneous in-flight tasks, while `asyncio.timeout(secs)` aborts hung network operations cleanly.",
        },
        {
          term: "asyncio.to_thread()",
          detail: "Offloads legacy synchronous blocking functions onto a background worker thread while allowing `async` callers to `await` the result safely.",
        },
      ],
      syntaxBlocks: [
        `# 1. Concurrent coroutines with Semaphore rate limiting & TaskGroup (3.11+)
import asyncio

async def call_api(sem: asyncio.Semaphore, item_id: int) -> str:
    async with sem:
        await asyncio.sleep(0.05)  # Non-blocking async I/O wait
        return f"item-{item_id}:ok"

async def main() -> None:
    sem = asyncio.Semaphore(3)
    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(call_api(sem, i)) for i in range(6)]
    print([t.result() for t in tasks])

asyncio.run(main())`,
        `# 2. Timeout protection and offloading blocking sync code
import time

def legacy_sync_parse(payload: str) -> int:
    time.sleep(0.05)
    return len(payload)

async def safe_pipeline() -> None:
    async with asyncio.timeout(1.0):
        n = await asyncio.to_thread(legacy_sync_parse, "hello async")
        print("Parsed length:", n)

asyncio.run(safe_pipeline())`,
      ],
      examples:
        "Example 1 — Sequential vs Concurrent Timing:\n# Sequential (0.2s): a = await fetch(); b = await fetch()\n# Concurrent (0.1s): a, b = await asyncio.gather(fetch(), fetch())\n\nExample 2 — Async Generator Stream:\nasync def stream_tokens():\n    for tok in ['Hello', ' ', 'AI']:\n        await asyncio.sleep(0.01)\n        yield tok",
      practicalDemo:
        "1. Write an `async def fetch(i)` coroutine using `await asyncio.sleep(0.1)` and measure running 10 calls with `asyncio.gather` (~0.1s total).\n2. Add `asyncio.Semaphore(2)` and observe total runtime rise cleanly to ~0.5s as concurrency is capped.\n3. Wrap a slow `asyncio.sleep(5)` inside `async with asyncio.timeout(0.2):` and catch `TimeoutError`.",
      realWorldUseCases:
        "FastAPI high-concurrency endpoints, streaming LLM responses (`AsyncOpenAI`), concurrent RAG retrieval + reranking, and WebSocket chat servers.",
      summary:
        "Use `asyncio` for high-concurrency I/O by awaiting non-blocking calls, running batches concurrently via `TaskGroup` or `gather`, capping load with `Semaphore`, and offloading blocking code via `asyncio.to_thread()`.",
    },
    "Unit Testing with pytest & unittest": {
      introduction:
        "Manual print-testing breaks down the moment a codebase grows past a single file: refactoring one helper can silently break three edge cases elsewhere. Automated unit tests verify behavior deterministically in milliseconds on every commit. While Python includes `unittest` in the standard library (inspired by Java JUnit classes), **`pytest`** is the universal industry standard thanks to plain `assert` statements with rich diff output, clean fixture dependency injection, and concise parameterized test matrices.\n\nWriting isolated, fast unit tests transforms refactoring from guesswork into fearless engineering.",
      explanation:
        "### How It Works\n- **Plain `assert` & `pytest.raises`:** `pytest` rewrites Python `assert a == b` AST nodes to print exact mismatched values and diffs automatically. Verify expected exceptions via `with pytest.raises(ValueError, match='negative'):`.\n- **`@pytest.fixture` Setup & Teardown:** Fixtures inject clean, isolated dependencies (temporary folders via built-in `tmp_path`, mock clients, fresh DB connections) into any test declaring the fixture name as a parameter; code after `yield` in a fixture acts as teardown.\n- **`@pytest.mark.parametrize`:** Runs one test function across dozens of `(input, expected)` edge cases with separate clear pass/fail rows.\n- **Isolation (`monkeypatch` / `unittest.mock`):** Replace external HTTP requests, clocks, or env vars in unit tests so tests run offline in milliseconds.\n\n### Key Comparison / Rules\n- **`pytest` vs `unittest`:** Use `pytest` for concise functions, `tmp_path`, and `parametrize` (note `pytest` also runs legacy `unittest.TestCase` classes seamlessly).\n- **Test Behavior, Not Private Internals:** Assert public return values, state transitions, and raised exceptions rather than fragile internal helper call counts unless testing side-effect boundaries.\n\n### Common Mistakes & Fixes\n- **Mutating Shared Global Fixtures:** Using `scope='session'` on a mutable list leaks state between tests. Fix: Keep fixtures default `scope='function'` for fresh state per test.\n- **Testing `pytest.raises` Without `match=`:** Passing `pytest.raises(Exception)` catches unrelated errors. Fix: Assert the specific exception type and substring (`match='empty'`).",
      concepts: [
        {
          term: "pytest Assertion Introspection",
          detail: "Converts standard Python `assert` statements into detailed failure diffs showing left/right values without needing `assertEqual` or `assertIn` boilerplate.",
        },
        {
          term: "pytest.raises(Exc, match=...)",
          detail: "Context manager verifying that a specific exception class—and optional regex message—is raised by the code under test.",
        },
        {
          term: "@pytest.fixture & tmp_path",
          detail: "Composable dependency-injection functions that provision isolated resources (including built-in `tmp_path` directories) and tear them down after `yield`.",
        },
        {
          term: "@pytest.mark.parametrize",
          detail: "Drives one test implementation over a table of input/output tuples, surfacing exact failing cases independently.",
        },
        {
          term: "monkeypatch & unittest.mock",
          detail: "Safely stubs environment variables (`monkeypatch.setenv`) or external API clients (`MagicMock` / `patch`) during unit test execution.",
        },
      ],
      syntaxBlocks: [
        `# 1. Parameterized pytest tests, exception checks, and tmp_path fixture
import pytest
from pathlib import Path

def apply_discount(price: float, pct: int) -> float:
    if price < 0 or not (0 <= pct <= 100):
        raise ValueError("Invalid discount input")
    return round(price * (1 - pct / 100), 2)

@pytest.mark.parametrize("price,pct,expected", [
    (100.0, 20, 80.0),
    (49.99, 0, 49.99),
    (50.0, 100, 0.0),
])
def test_apply_discount_valid(price: float, pct: int, expected: float) -> None:
    assert apply_discount(price, pct) == expected

def test_apply_discount_invalid() -> None:
    with pytest.raises(ValueError, match="Invalid discount"):
        apply_discount(-5.0, 10)

def test_save_config(tmp_path: Path) -> None:
    cfg = tmp_path / "cfg.txt"
    cfg.write_text("mode=prod", encoding="utf-8")
    assert cfg.read_text(encoding="utf-8") == "mode=prod"`,
        `# 2. Stubbing env vars with monkeypatch and verifying stdlib unittest
import os
import unittest

def test_env_override(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("APP_ENV", "staging")
    assert os.environ["APP_ENV"] == "staging"

class TestMathBuiltins(unittest.TestCase):
    def test_pow(self) -> None:
        self.assertEqual(pow(2, 5), 32)`,
      ],
      examples:
        "Example 1 — Fixture With Yield Teardown:\n@pytest.fixture\ndef sample_items():\n    data = [1, 2, 3]\n    yield data\n    data.clear()\n\nExample 2 — Running Tests With Coverage:\n# pytest -v --cov=src --cov-report=term-missing",
      practicalDemo:
        "1. Create `tests/test_pricing.py` with a `@pytest.mark.parametrize` matrix covering normal, zero, and boundary cases plus `pytest.raises` for negative inputs.\n2. Write a test using the built-in `tmp_path` fixture to verify file persistence without leaving files behind.\n3. Run `pytest -v` in your `.venv` and intentionally break an assertion to inspect pytest's diff output.",
      realWorldUseCases:
        "CI pull-request test suites, API endpoint regression testing with FastAPI `TestClient`, ML preprocessing unit tests, and test-driven bug reproduction.",
      summary:
        "Write clean `pytest` tests using plain `assert`, `pytest.raises(..., match=...)`, `@pytest.mark.parametrize` edge-case tables, isolated `tmp_path` / `@pytest.fixture` setups, and `monkeypatch` for offline isolation.",
    },
  },
  "Artificial Intelligence (AI)": {
    "Probability & Bayes' Theorem for AI": {
      introduction:
        "Real-world AI systems rarely operate with absolute certainty: sensors are noisy, medical symptoms overlap across diseases, and spam words appear in legitimate emails too. Probability theory gives intelligent agents a principled calculus for reasoning under uncertainty, updating belief scores dynamically as new evidence arrives.\n\nAt the center of probabilistic AI sits **Bayes' Theorem**, linking prior beliefs (`P(H)`), observation likelihoods (`P(E|H)`), and updated posterior probabilities (`P(H|E)`). In software implementations, engineers compute log-probabilities (`log P`) rather than raw products so multiplying dozens of small fractions never underflows IEEE-754 floats to `0.0`.",
      explanation:
        "### How It Works\n- **Bayes' Theorem:** `P(H | E) = (P(E | H) * P(H)) / P(E)`, where `P(H)` is the **prior** before seeing evidence, `P(E | H)` is the **likelihood** of observing evidence `E` assuming hypothesis `H` holds, `P(E)` is the normalizing **marginal evidence** (`sum_i P(E|H_i)P(H_i)`), and `P(H | E)` is the updated **posterior**.\n- **Base-Rate Fallacy:** Even a 99% accurate test produces mostly false positives when the condition itself is rare (e.g., 0.1% prevalence) because `P(H)` anchors the numerator.\n- **Naive Bayes Classifier:** Assumes features are conditionally independent given the class label: `P(y | x_1..x_n) proportional to P(y) * prod_j P(x_j | y)`. Computing in log space turns products into numerically stable sums: `log P(y) + sum_j log P(x_j | y)` with **Laplace smoothing** (`+ alpha`) so unseen words never produce `log(0)`.\n\n### Key Comparison / Rules\n- **Probabilities vs Log-Probabilities:** Multiplying 100 probabilities around `0.01` underflows 64-bit float (`1e-200` -> `0.0`); always sum `math.log(p)` and apply log-sum-exp normalization when converting back.\n- **Laplace (Add-One) Smoothing:** Without smoothing, a single unseen word sets the entire class probability to zero regardless of every other feature.\n\n### Common Mistakes & Fixes\n- **Confusing `P(A | B)` With `P(B | A)` (Prosecutor's Fallacy):** `P(positive test | disease)` is NOT `P(disease | positive test)`! Always apply Bayes' Theorem using the base rate `P(disease)`.\n- **Skipping Smoothing in Naive Bayes:** Unseen test tokens cause `ZeroDivisionError` or `-inf` in log space. Fix: Add `alpha = 1.0` to counts in the numerator and `alpha * vocab_size` in the denominator.",
      concepts: [
        {
          term: "Prior, Likelihood & Posterior",
          detail: "The prior `P(H)` encodes baseline belief before evidence; the likelihood `P(E|H)` scores how compatible evidence `E` is with `H`; the posterior `P(H|E)` is the updated belief.",
        },
        {
          term: "Base-Rate Effect",
          detail: "When a target event is rare (`P(H)` is tiny), even a high-sensitivity detector generates many false alarms unless precision is weighed against the prior.",
        },
        {
          term: "Conditional Independence (Naive Bayes)",
          detail: "Simplifies joint feature probabilities into a product of per-feature likelihoods conditioned on the class, yielding fast, surprisingly strong text baselines.",
        },
        {
          term: "Log-Probability Stability",
          detail: "Converting probability multiplication into addition of logarithms prevents floating-point underflow on long sequences or high-dimensional feature vectors.",
        },
        {
          term: "Laplace Smoothing",
          detail: "Adds a small pseudo-count `alpha` (typically `1.0`) to every feature frequency so unseen words at inference time receive non-zero probability.",
        },
      ],
      syntaxBlocks: [
        `# 1. Exact Bayesian posterior update (medical/fraud base-rate example)
def bayes_posterior(prior: float, sensitivity: float, false_pos_rate: float) -> float:
    # P(H|E) = P(E|H)*P(H) / [P(E|H)*P(H) + P(E|~H)*P(~H)]
    p_e_given_h = sensitivity
    p_e_given_not_h = false_pos_rate
    evidence = p_e_given_h * prior + p_e_given_not_h * (1.0 - prior)
    return (p_e_given_h * prior) / evidence

# 1% fraud prevalence, 98% true positive rate, 5% false positive rate
print(f"Posterior P(fraud | alert) = {bayes_posterior(0.01, 0.98, 0.05):.3f}")  # 0.165`,
        `# 2. Numerically stable log-space Naive Bayes scoring with Laplace smoothing
import math

def log_likelihood_score(tokens: list[str], word_counts: dict[str, int], total_words: int, vocab_size: int, prior: float, alpha: float = 1.0) -> float:
    score = math.log(prior)
    denom = total_words + alpha * vocab_size
    for tok in tokens:
        score += math.log((word_counts.get(tok, 0) + alpha) / denom)
    return score`,
      ],
      examples:
        "Example 1 — Iterative Bayesian Updating:\nApplying Bayes twice sequentially uses the first posterior as the new prior when independent sensor readings arrive.\n\nExample 2 — Comparing Spam vs Ham Log-Scores:\n# log_spam = -14.2, log_ham = -19.8 -> Predict 'spam' because -14.2 > -19.8",
      practicalDemo:
        "1. Compute `bayes_posterior(0.005, 0.99, 0.02)` and observe why a 99% accurate rare-event alert still has < 25% posterior precision.\n2. Chain two independent positive alerts (setting the second prior equal to the first posterior) and watch posterior confidence jump above 90%.\n3. Implement a tiny 10-line Naive Bayes spam scorer using `math.log` and `alpha=1.0` smoothing.",
      realWorldUseCases:
        "Sensor fusion and Bayesian filtering in robotics, spam/phishing detection, Bayesian A/B testing, anomaly alerting with rare base rates, and LLM token log-probability scoring.",
      summary:
        "Bayes' Theorem updates prior beliefs with likelihoods while respecting base rates; in code, always sum log-probabilities and apply Laplace smoothing to prevent underflow and zero-count collapses.",
    },
    "Linear Algebra: Vectors & Matrices": {
      introduction:
        "Every neural network forward pass, PCA dimensionality reduction, and RAG vector similarity query reduces to linear algebra operations over vectors and matrices. A feature sample is a vector; a batch of samples is a matrix; and a linear neural layer `Y = X @ W + b` transforms entire batches in a single hardware-accelerated matrix multiplication.\n\nTracking tensor **shapes** `(rows, cols)`, understanding **dot products** and **cosine similarity**, and leveraging **NumPy broadcasting** let you write vectorized AI code that runs 100x faster than Python `for` loops.",
      explanation:
        "### How It Works\n- **Dot Product & Cosine Similarity:** `u . v = sum(u_i * v_i) = ||u|| ||v|| cos(theta)`. Dividing the dot product by vector L2 norms (`u / ||u||`) yields cosine similarity in `[-1, 1]`, measuring directional alignment regardless of vector magnitude.\n- **Matrix Multiplication (`A @ B`):** Valid strictly when inner dimensions match: `(m, k) @ (k, n) -> (m, n)`. Unlike element-wise `*`, `@` combines every row of `A` with every column of `B`.\n- **Transpose & Eigen/SVD Intuition:** `A.T` flips rows and columns (`(m, n) -> (n, m)`). Eigenvectors represent axes along which a square transformation only stretches space (by eigenvalue `lambda`), powering PCA variance extraction.\n- **NumPy Broadcasting:** NumPy aligns trailing dimensions right-to-left (`(batch, features) - (features,)`), subtracting feature means across all samples with zero manual tiling.\n\n### Key Comparison / Rules\n- **`@` vs `*` in NumPy:** `A * B` performs element-wise Hadamard multiplication; `A @ B` (or `np.matmul`) performs true matrix multiplication.\n- **Row Vectors vs Column Vectors:** Keep ML data batches consistently `(N_samples, N_features)` so weights `(N_features, N_out)` multiply cleanly as `X @ W`.\n\n### Common Mistakes & Fixes\n- **Silent Broadcasting Bugs With 1D `(N,)` vs 2D `(N, 1)`:** Subtracting a `(N,)` vector from `(N, N)` aligns along the WRONG axis! Fix: Use `x[:, None]` or `.reshape(-1, 1)` when broadcasting column-wise.\n- **Dividing by Zero Norm in Cosine Similarity:** Zero vectors cause `NaN`. Fix: Guard with `np.maximum(norm, 1e-12)`.",
      concepts: [
        {
          term: "Vector Norms (L1 & L2)",
          detail: "L2 (`||x||_2 = sqrt(sum x_i^2)`) measures Euclidean length, while L1 (`sum |x_i|`) measures Manhattan distance—both used heavily in loss penalties and normalization.",
        },
        {
          term: "Dot Product & Cosine Similarity",
          detail: "Computes directional alignment between two vectors; normalizing embeddings to unit L2 length reduces cosine similarity to a fast single dot product.",
        },
        {
          term: "Matrix Shape Rule (m, k) @ (k, n)",
          detail: "Inner dimensions `k` must match exactly, producing an `(m, n)` matrix—the single most important sanity check when debugging neural and ML pipelines.",
        },
        {
          term: "NumPy Broadcasting",
          detail: "Automatically expands size-1 or missing leading axes during arithmetic (e.g., `(100, 4) - (4,)`) without duplicating memory.",
        },
        {
          term: "Eigenvalues & SVD Intuition",
          detail: "Decompose matrices into orthogonal principal directions ranked by singular/eigen values, forming the mathematical engine behind PCA compression and LoRA low-rank updates.",
        },
      ],
      syntaxBlocks: [
        `# 1. Cosine similarity & batch normalization with NumPy broadcasting
import numpy as np

def cosine_sim(a: np.ndarray, b: np.ndarray) -> float:
    denom = max(float(np.linalg.norm(a) * np.linalg.norm(b)), 1e-12)
    return float((a @ b) / denom)

u = np.array([1.0, 2.0, 3.0])
v = np.array([2.0, 4.0, 6.0])
print("Cosine similarity:", round(cosine_sim(u, v), 4))  # 1.0

X = np.array([[10.0, 200.0], [20.0, 400.0], [30.0, 600.0]])  # Shape (3, 2)
X_centered = X - X.mean(axis=0)                              # Broadcasts (3,2)-(2,)`,
        `# 2. Linear neural layer forward pass tracking exact shapes
rng = np.random.default_rng(42)
batch_X = rng.normal(size=(8, 4))     # (batch=8, in_features=4)
W = rng.normal(size=(4, 3))           # (in_features=4, out_features=3)
b = np.zeros(3)                       # (out_features=3,)

logits = batch_X @ W + b              # Shape: (8, 3)
print("Logits shape:", logits.shape)`,
      ],
      examples:
        "Example 1 — Fixing (N,) vs (N, 1) Broadcast Trap:\nrow_sums = X.sum(axis=1, keepdims=True)  # Shape (3, 1)\nprobs = X / row_sums                     # Divides each row cleanly!\n\nExample 2 — Batch Cosine Similarity Matrix:\nX_norm = X / np.maximum(np.linalg.norm(X, axis=1, keepdims=True), 1e-12)\nsim_matrix = X_norm @ X_norm.T",
      practicalDemo:
        "1. Create a `(4, 3)` feature matrix `X` and normalize each row to unit L2 length using `keepdims=True`.\n2. Compute the `(4, 4)` pairwise cosine similarity matrix via `X_norm @ X_norm.T` and check the diagonal equals `1.0`.\n3. Verify that omitting `keepdims=True` when dividing `(4, 3)` by `(4,)` raises a shape error instead of silently miscomputing.",
      realWorldUseCases:
        "Vector database similarity search, Transformer `Q @ K.T` attention scoring, PCA/SVD dimensionality reduction, and batched GPU matrix multiplications.",
      summary:
        "Always track `(rows, cols)` shapes across `@` matrix multiplications, use `keepdims=True` for safe row-wise broadcasting, and normalize embeddings to unit L2 length for fast dot-product similarity.",
    },
    "Constraint Satisfaction Problems (CSP)": {
      introduction:
        "Unlike pathfinding problems where we care about the sequence of moves to reach a goal, **Constraint Satisfaction Problems (CSPs)** ask for *any valid assignment* of values to variables that satisfies every rule simultaneously. Classic examples include university exam timetabling, Sudoku, N-Queens, register allocation in compilers, and resource scheduling.\n\nInstead of brute-forcing exponential combinations, CSP solvers combine **backtracking search** with **Minimum Remaining Values (MRV)** variable ordering, **Forward Checking**, and **AC-3 Arc Consistency** to prune dead branches early—turning intractable search trees into millisecond solutions.",
      explanation:
        "### How It Works\n- **CSP Formulation:** Defined by three components: **Variables** (`X_1..X_n`), **Domains** (`D_i` of allowed values), and **Constraints** (e.g., `X_1 != X_2` or `sum <= budget`).\n- **Backtracking Search:** Assigns one variable at a time and immediately recurses only if all constraints involving assigned variables remain satisfied; otherwise it backtracks.\n- **MRV Heuristic ('Fail-First'):** Always pick the unassigned variable with the *fewest legal values left* in its domain so doomed branches fail immediately rather than deep in the tree.\n- **Forward Checking & AC-3:** When assigning `X = v`, Forward Checking deletes `v` (or conflicting values) from neighboring unassigned domains immediately. **AC-3** propagates arc consistency across the entire constraint graph until no domain shrinks further.\n\n### Key Comparison / Rules\n- **MRV vs LCV:** Use **MRV** (Minimum Remaining Values) to pick *which variable* to assign next (fail fast), and **LCV** (Least Constraining Value) to pick *which value* to try first (keep options open for neighbors).\n- **Local Search (Min-Conflicts) vs Backtracking:** For huge problems (e.g., 10,000-Queens), hill-climbing with Min-Conflicts beats systematic backtracking.\n\n### Common Mistakes & Fixes\n- **Mutating Shared Domain Sets During Recursion:** Without copying or undo logs, failed branches corrupt domains for sibling branches! Fix: Snapshot modified domains per recursion frame and restore on backtrack.\n- **Checking Constraints Only at Leaf Nodes:** Testing rules only after assigning all `N` variables turns backtracking into slow brute force. Fix: Enforce constraint checks incrementally at every assignment.",
      concepts: [
        {
          term: "Variables, Domains & Constraints",
          detail: "The formal triple representing a CSP: unknowns to assign (`X`), candidate value sets (`D`), and relational rules (`C`) linking subsets of variables.",
        },
        {
          term: "Backtracking Search",
          detail: "Depth-first search that assigns one variable per level, tests consistency incrementally, and immediately unwinds on constraint violations.",
        },
        {
          term: "Minimum Remaining Values (MRV)",
          detail: "Variable-selection heuristic choosing the unassigned variable with the smallest remaining legal domain to expose contradictions as high in the search tree as possible.",
        },
        {
          term: "Forward Checking",
          detail: "After assigning a variable, immediately removes incompatible values from directly connected neighbors' domains and backtracks early if any neighbor hits an empty domain.",
        },
        {
          term: "AC-3 Arc Consistency",
          detail: "Queue-based propagation algorithm ensuring for every edge `(X, Y)` that every value in `D(X)` has at least one compatible partner in `D(Y)`.",
        },
      ],
      syntaxBlocks: [
        `# 1. Backtracking CSP solver with MRV + Forward Checking (Map Coloring)
def solve_csp(
    variables: list[str],
    domains: dict[str, list[str]],
    neighbors: dict[str, list[str]],
    assignment: dict[str, str],
) -> dict[str, str] | None:
    if len(assignment) == len(variables):
        return assignment

    # MRV: pick unassigned variable with smallest remaining domain
    unassigned = [v for v in variables if v not in assignment]
    var = min(unassigned, key=lambda v: len(domains[v]))

    for value in domains[var]:
        if all(assignment.get(nb) != value for nb in neighbors[var]):
            assignment[var] = value
            # Forward checking snapshot on unassigned neighbors
            pruned: list[tuple[str, str]] = []
            wiped_out = False
            for nb in neighbors[var]:
                if nb not in assignment and value in domains[nb]:
                    domains[nb].remove(value)
                    pruned.append((nb, value))
                    if not domains[nb]:
                        wiped_out = True
                        break
            if not wiped_out:
                result = solve_csp(variables, domains, neighbors, assignment)
                if result is not None:
                    return result
            for nb, val in pruned:
                domains[nb].append(val)
            del assignment[var]
    return None`,
        `# 2. Running the CSP solver on a 4-region map with 3 colors
vars_ = ["A", "B", "C", "D"]
doms = {v: ["Red", "Green", "Blue"] for v in vars_}
adj = {"A": ["B", "C"], "B": ["A", "C", "D"], "C": ["A", "B", "D"], "D": ["B", "C"]}

solution = solve_csp(vars_, doms, adj, {})
print("Valid coloring:", solution)`,
      ],
      examples:
        "Example 1 — Sudoku as a CSP:\n81 variables (cells), domains {1..9}, 27 AllDiff constraints (9 rows, 9 cols, 9 boxes).\n\nExample 2 — Early Failure Detection:\nIf assigning Node A = 'Red' empties Node B's domain during Forward Checking, the solver skips searching C and D entirely.",
      practicalDemo:
        "1. Run the map-coloring CSP solver above and count recursive calls with MRV vs naive fixed variable order.\n2. Reduce colors to 2 (`['Red', 'Green']`) on the triangle `A-B-C` and watch Forward Checking detect unsatisfiability immediately.\n3. Extend the constraint check to enforce an additional unary rule (`A != 'Red'`).",
      realWorldUseCases:
        "Shift/classroom timetabling, flight crew rostering, VLSI chip layout & compiler register allocation, package dependency SAT/CSP resolvers, and puzzle solvers.",
      summary:
        "Model scheduling and combinatorial rules as Variables + Domains + Constraints, and accelerate backtracking dramatically using MRV variable ordering, Forward Checking, and AC-3 propagation.",
    },
    "Pandas Feature Engineering & Leakage Prevention": {
      introduction:
        "In applied machine learning, cleaner features almost always beat fancier model architectures. Feature engineering transforms raw timestamps, messy text categories, and grouped histories into predictive numeric signals—yet **data leakage** (accidentally feeding future or validation-set statistics into training features) is the #1 reason models score 99% in notebooks and collapse in production.\n\nCombining Pandas transformations with scikit-learn's `ColumnTransformer`, `Pipeline`, `GroupKFold`, and out-of-fold encoders guarantees every scaling, imputation, and aggregation statistic is learned strictly from training folds.",
      explanation:
        "### How It Works\n- **Two Forms of Data Leakage:**\n  1. *Preprocessing Leakage:* Calling `scaler.fit_transform(X)` or filling missing values with `df['age'].median()` BEFORE `train_test_split` leaks validation distribution stats into training.\n  2. *Target / Temporal Leakage:* Using post-event columns (e.g., `refund_issued` when predicting `fraud_at_checkout`) or random shuffling on time-series / grouped user IDs so tomorrow predicts yesterday.\n- **`ColumnTransformer` + `Pipeline`:** Fits numeric medians/scalers and categorical encoders exclusively on `X_train` during `.fit(X_train, y_train)`, then applies identical frozen parameters to `X_val` and production inputs.\n- **Cyclical & Interaction Features:** Extract `hour` as `sin`/`cos` pairs (`sin(2*pi*hour/24)`), compute domain ratios (`debt / income`), and use `GroupKFold` or `TimeSeriesSplit` when rows belong to repeated users or timestamps.\n\n### Key Comparison / Rules\n- **Random `KFold` vs `GroupKFold` / `TimeSeriesSplit`:** Never randomly split rows if the same user/patient appears in multiple rows or if records are ordered in time; split by group or chronological cutoff.\n- **Out-of-Fold Target Encoding:** Scikit-learn 1.3+ `TargetEncoder` computes smoothed category target means inside cross-validation folds automatically so categories do not memorize their own row's label.\n\n### Common Mistakes & Fixes\n- **Calling `pd.get_dummies(df)` Before Splitting:** Leaks test-only category columns and fails when unseen categories appear in production! Fix: Use `OneHotEncoder(handle_unknown='ignore')` inside a `ColumnTransformer`.\n- **Applying Rolling Aggregates Over Future Rows:** `df.groupby('user')['spend'].transform('mean')` uses future orders to compute past features! Fix: Use `.shift(1).expanding().mean()` or strictly causal lookback windows.",
      concepts: [
        {
          term: "Preprocessing Leakage",
          detail: "Occurs when imputation medians, standardization means, or vocabulary encoders are computed over the combined dataset before splitting train and test sets.",
        },
        {
          term: "Target & Temporal Leakage",
          detail: "Occurs when features encode information unavailable at prediction time—such as post-outcome fields or future time-series rows.",
        },
        {
          term: "ColumnTransformer + Pipeline",
          detail: "Encapsulates heterogeneous numeric and categorical preprocessing steps into a single estimator whose `.fit()` learns statistics strictly from training data.",
        },
        {
          term: "GroupKFold & TimeSeriesSplit",
          detail: "Validation splitters preventing the same entity (patient/user) or future timestamps from appearing in both training and validation folds.",
        },
        {
          term: "Causal Expanding / Rolling Features",
          detail: "Time-ordered user aggregates shifted by 1 step (`.shift(1)`) so predictions for event `t` use only history strictly prior to `t`.",
        },
      ],
      syntaxBlocks: [
        `# 1. Zero-leakage ColumnTransformer + Pipeline with OneHotEncoder(handle_unknown='ignore')
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GroupShuffleSplit
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

df = pd.DataFrame({
    "user_id": [1, 1, 2, 2, 3, 3],
    "age": [25, 25, None, 41, 33, 33],
    "plan": ["free", "pro", "free", "free", "pro", "enterprise"],
    "churned": [0, 0, 1, 1, 0, 0],
})

splitter = GroupShuffleSplit(n_splits=1, test_size=0.33, random_state=42)
train_idx, test_idx = next(splitter.split(df, df["churned"], groups=df["user_id"]))
X_train, X_test = df.iloc[train_idx][["age", "plan"]], df.iloc[test_idx][["age", "plan"]]
y_train, y_test = df.iloc[train_idx]["churned"], df.iloc[test_idx]["churned"]

pre = ColumnTransformer([
    ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), ["age"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["plan"]),
])
clf = Pipeline([("pre", pre), ("model", LogisticRegression())]).fit(X_train, y_train)
print("Test score:", clf.score(X_test, y_test))`,
        `# 2. Causal past-only user feature (no future leakage)
orders = pd.DataFrame({"user": ["u1", "u1", "u1"], "day": [1, 2, 3], "amt": [10.0, 50.0, 20.0]})
orders = orders.sort_values(["user", "day"])
orders["prev_avg_spend"] = (
    orders.groupby("user")["amt"]
    .transform(lambda s: s.shift(1).expanding().mean())
    .fillna(0.0)
)
print(orders)`,
      ],
      examples:
        "Example 1 — Cyclical Hour Encoding:\nimport numpy as np\nhour_sin = np.sin(2 * np.pi * df['hour'] / 24.0)\nhour_cos = np.cos(2 * np.pi * df['hour'] / 24.0)  # Keeps 23:00 close to 00:00!\n\nExample 2 — Safe Log Skew Transform:\n# Use np.log1p(x) inside FunctionTransformer for right-skewed positive revenue.",
      practicalDemo:
        "1. Build a synthetic dataset with repeated `user_id`s and compare naive `train_test_split` vs `GroupShuffleSplit` to verify users no longer straddle train and test.\n2. Pass an unseen category `'vip'` in `X_test` to `OneHotEncoder(handle_unknown='ignore')` and confirm zero runtime errors.\n3. Compute `.shift(1).expanding().mean()` on sorted user transactions and verify row 0 never sees row 1's amount.",
      realWorldUseCases:
        "Credit risk & fraud scoring pipelines, churn prediction, demand forecasting without future leakage, and Kaggle tabular feature engineering.",
      summary:
        "Split data before fitting any transformer, respect entity groups and time ordering with `GroupKFold`/`TimeSeriesSplit`, compute causal lagged features with `.shift(1)`, and lock preprocessing inside `ColumnTransformer` + `Pipeline`.",
    },
    "Decision Trees & Random Forests": {
      introduction:
        "Linear models struggle when relationships are non-linear or involve step thresholds (for example, `'age < 25 AND credit_score > 700'`). **Decision Trees** partition feature space recursively into axis-aligned boxes using pure if/else splits, offering natural interpretability without needing feature scaling.\n\nBecause single deep trees overfit training noise severely (high variance), **Random Forests** combine hundreds of decorrelated trees trained on bootstrap samples and random feature subsets—dramatically reducing variance while remaining one of the strongest out-of-the-box tabular ML baselines.",
      explanation:
        "### How It Works\n- **Impurity Splitting (Gini vs Entropy):** At each node, a classification tree evaluates candidate `(feature, threshold)` splits and chooses the one maximizing purity gain. **Gini Impurity** (`1 - sum p_k^2`) is fast and default; **Entropy** (`-sum p_k log2 p_k`) yields nearly identical splits. Regression trees minimize Mean Squared Error (MSE).\n- **Controlling Tree Depth:** Unconstrained trees grow until every leaf is 100% pure, memorizing noise. Pre-prune with `max_depth`, `min_samples_leaf`, or `min_impurity_decrease`.\n- **Bagging + Feature Subsampling (Random Forest):** Each tree trains on a random bootstrap sample (~63.2% unique rows, leaving ~36.8% **Out-of-Bag (OOB)** rows for free validation) and considers only `sqrt(p)` random features at each split so dominant features don't make every tree identical.\n\n### Key Comparison / Rules\n- **Feature Scaling Not Required:** Monotonic transforms and scaling (`StandardScaler`) do NOT change Decision Tree or Random Forest splits.\n- **MDI vs Permutation Importance:** Built-in `.feature_importances_` (Mean Decrease in Impurity) is biased toward high-cardinality numeric features; always verify importance using `permutation_importance` on a held-out validation set.\n\n### Common Mistakes & Fixes\n- **Leaving `max_depth=None` on Small Noisy Datasets:** Single trees hit 100% train accuracy and poor test generalization. Fix: Tune `max_depth` and `min_samples_leaf` via cross-validation.\n- **Expecting Trees to Extrapolate Linear Trends:** Tree predictions clamp to the min/max leaf values seen in training! Fix: Use linear/hybrid models when predicting trends outside the training range.",
      concepts: [
        {
          term: "Gini Impurity & Entropy",
          detail: "Measures node label mixing (0 means pure single-class leaf); trees greedily pick the split reducing weighted child impurity the most.",
        },
        {
          term: "Pre-Pruning (max_depth, min_samples_leaf)",
          detail: "Hyperparameters stopping tree growth before leaves memorize single noisy examples, trading slight bias for large variance reduction.",
        },
        {
          term: "Bootstrap Aggregating (Bagging)",
          detail: "Trains independent deep trees on random with-replacement samples and averages their votes/predictions to slash model variance.",
        },
        {
          term: "Random Feature Subsampling (max_features)",
          detail: "Restricting each split to a random subset (`'sqrt'` in classification) decorrelates trees in a Random Forest so averaging works far better.",
        },
        {
          term: "Out-of-Bag (OOB) & Permutation Importance",
          detail: "OOB score evaluates each tree on its ~37% excluded samples, while `permutation_importance` measures true validation drop when shuffling a column.",
        },
      ],
      syntaxBlocks: [
        `# 1. Training a regularized RandomForestClassifier with OOB validation
from sklearn.datasets import make_classification
from sklearn.ensemble import RandomForestClassifier
from sklearn.inspection import permutation_importance
from sklearn.model_selection import train_test_split

X, y = make_classification(n_samples=600, n_features=8, n_informative=4, random_state=42)
X_tr, X_val, y_tr, y_val = train_test_split(X, y, test_size=0.25, random_state=42, stratify=y)

rf = RandomForestClassifier(
    n_estimators=200,
    max_depth=10,
    min_samples_leaf=3,
    oob_score=True,
    n_jobs=-1,
    random_state=42,
).fit(X_tr, y_tr)

print(f"OOB acc: {rf.oob_score_:.3f} | Val acc: {rf.score(X_val, y_val):.3f}")`,
        `# 2. Auditing true feature importance on validation data
perm = permutation_importance(rf, X_val, y_val, n_repeats=10, random_state=42)
top_idx = perm.importances_mean.argsort()[::-1][:3]
print("Top 3 informative feature indices:", top_idx.tolist())`,
      ],
      examples:
        "Example 1 — Inspecting Single Tree Rules:\nfrom sklearn.tree import DecisionTreeClassifier, export_text\ndt = DecisionTreeClassifier(max_depth=3, random_state=42).fit(X_tr, y_tr)\nprint(export_text(dt))\n\nExample 2 — Reproducibility With n_jobs=-1:\n# Always set random_state=42 so parallel tree construction stays deterministic.",
      practicalDemo:
        "1. Train an unconstrained `DecisionTreeClassifier()` vs `max_depth=5` and compare train vs validation accuracy to observe overfitting.\n2. Train `RandomForestClassifier(n_estimators=200, oob_score=True)` and confirm `oob_score_` closely tracks `val` accuracy.\n3. Compare `rf.feature_importances_` against `permutation_importance` on `X_val`.",
      realWorldUseCases:
        "Tabular credit scoring, medical triage baselines, churn modeling, sensor fault classification, and fast non-linear feature importance screening.",
      summary:
        "Single Decision Trees capture non-linear thresholds without scaling but overfit easily; Random Forests average decorrelated bootstrap trees to cut variance, validated cleanly via `oob_score` and `permutation_importance`.",
    },
    "Gradient Boosting: XGBoost & LightGBM": {
      introduction:
        "While Random Forests build independent trees in parallel to reduce variance, **Gradient Boosting** builds shallow trees *sequentially*—each new tree trains directly on the residual errors (negative gradients of the loss function) left behind by the ensemble so far. This additive stage-wise refinement steadily drives down bias, making **XGBoost**, **LightGBM**, and scikit-learn's `HistGradientBoostingClassifier` the gold standard for structured tabular data.\n\nModern implementations bin continuous features into discrete histograms (256 buckets) and support native missing-value routing plus early stopping on a validation set.",
      explanation:
        "### How It Works\n- **Additive Residual Fitting:** Start with constant prediction `F_0(x)`. At step `m`, compute pseudo-residuals `r_m = -dL(y, F_{m-1}(x)) / dF`, fit a shallow tree `h_m(x)` (often `max_depth` 3–8) to `r_m`, and update `F_m(x) = F_{m-1}(x) + eta * h_m(x)`.\n- **Learning Rate (`eta`) & `n_estimators`:** Small learning rates (`0.01`–`0.1`) shrink each tree's contribution so the ensemble generalizes smoothly rather than over-correcting single errors.\n- **Histogram Splitting & Leaf-Wise Growth:** `HistGradientBoosting` / LightGBM bucket continuous columns into <= 255 integer bins for huge speedups; LightGBM grows leaves with highest loss reduction first (`num_leaves`), whereas XGBoost historically grows level-wise (`max_depth`).\n- **Early Stopping:** Monitor validation loss every round and stop automatically when validation stops improving for `early_stopping_rounds` (e.g., 50 rounds).\n\n### Key Comparison / Rules\n- **Random Forest vs Gradient Boosting:** Random Forests are forgiving with minimal tuning and parallelize trees trivially; Gradient Boosting achieves higher peak tabular accuracy when `learning_rate`, `max_depth`/`num_leaves`, regularization (`reg_lambda`), and early stopping are tuned carefully.\n- **Overfitting Check:** Unlike Random Forests (where adding more trees rarely hurts), adding too many boosting rounds *without* early stopping WILL overfit.\n\n### Common Mistakes & Fixes\n- **Early Stopping on the Final Test Set:** Using `X_test` in `eval_set` leaks test performance into model stopping! Fix: Split a separate `X_val` solely for early stopping.\n- **Setting `max_depth` Too High in LightGBM:** Because LightGBM grows leaf-wise, leaving `num_leaves` large on small datasets overfits fast. Fix: Tune `num_leaves <= 2 ** max_depth` (e.g. `31` or `15`) and `min_child_samples`.",
      concepts: [
        {
          term: "Stage-Wise Residual Boosting",
          detail: "Sequentially fits each weak shallow tree to the negative gradient of the loss function with respect to the current ensemble's predictions.",
        },
        {
          term: "Shrinkage (learning_rate)",
          detail: "Scales each new tree's step size (`0.01`–`0.1`) so more trees combine smoothly without overshooting or overfitting noise.",
        },
        {
          term: "Histogram Binning",
          detail: "Quantizes continuous features into discrete integer bins before tree building, cutting memory and making split search O(bins) instead of O(rows).",
        },
        {
          term: "Early Stopping",
          detail: "Halts training automatically after `K` consecutive rounds fail to improve a held-out validation metric, preventing over-boosting.",
        },
        {
          term: "Native Missing & Categorical Support",
          detail: "Modern gradient boosters learn optimal default branch directions for `NaN` values and support categorical partitions directly without wide one-hot expansion.",
        },
      ],
      syntaxBlocks: [
        `# 1. Built-in scikit-learn HistGradientBoosting (LightGBM-style) with early stopping
from sklearn.datasets import make_regression
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.metrics import root_mean_squared_error
from sklearn.model_selection import train_test_split

X, y = make_regression(n_samples=1200, n_features=12, noise=12.0, random_state=42)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)

gbm = HistGradientBoostingRegressor(
    max_iter=500,
    learning_rate=0.05,
    max_leaf_nodes=31,
    l2_regularization=1.0,
    early_stopping=True,
    n_iter_no_change=25,
    random_state=42,
).fit(X_tr, y_tr)

preds = gbm.predict(X_te)
print(f"Stopped at {gbm.n_iter_} trees | Test RMSE: {root_mean_squared_error(y_te, preds):.2f}")`,
        `# 2. Standard XGBoost / LightGBM API pattern with dedicated eval_set
# import xgboost as xgb
# model = xgb.XGBClassifier(
#     n_estimators=1000, learning_rate=0.05, max_depth=5,
#     subsample=0.8, colsample_bytree=0.8, early_stopping_rounds=40,
#     eval_metric="logloss", random_state=42,
# )
# model.fit(X_train, y_train, eval_set=[(X_val, y_val)], verbose=False)`,
      ],
      examples:
        "Example 1 — Handling Class Imbalance in XGBoost:\n# scale_pos_weight = count(negatives) / count(positives)\n\nExample 2 — Subsampling for Robustness:\n# Setting subsample=0.8 and colsample_bytree=0.8 injects stochastic bagging into boosting to prevent overfitting.",
      practicalDemo:
        "1. Run `HistGradientBoostingRegressor` with `early_stopping=True` and note `gbm.n_iter_` stopped well below `max_iter=500`.\n2. Introduce 10% `np.nan` missing values into `X_tr` and `X_te` and verify `HistGradientBoostingRegressor` trains cleanly without manual imputation.\n3. Compare `learning_rate=0.3` vs `0.05` on test RMSE.",
      realWorldUseCases:
        "Click-through rate (CTR) prediction, dynamic pricing, credit default risk, demand forecasting, and winning tabular ML competitions.",
      summary:
        "Gradient boosting fits shallow trees sequentially onto loss residuals; tune `learning_rate`, `max_leaf_nodes`/`max_depth`, subsampling, and L2 regularization, and always guard against overfitting with early stopping on a validation split.",
    },
    "Backpropagation & Optimizers (SGD & Adam)": {
      introduction:
        "Training a deep neural network with millions of parameters requires knowing *which direction* and *how far* to nudge every weight after every batch. **Backpropagation** applies the multivariable chain rule backward from the loss scalar through the computational graph in O(1) extra passes, while **optimizers** (`SGD`, `Momentum`, `Adam`, `AdamW`) translate those raw gradients into stable weight updates.\n\nUnderstanding gradient flow, exploding/vanishing gradients, decoupled weight decay (`AdamW`), and learning-rate warmup/cosine schedules distinguishes brittle training scripts from reliable convergence.",
      explanation:
        "### How It Works\n- **Computational Graph & Chain Rule:** Forward pass computes intermediate activations and caches values needed for local derivatives. Backward pass multiplies upstream gradient `dL/dz` by each layer's local Jacobian (`dz/dw`, `dz/dx`).\n- **SGD vs Momentum:** Vanilla SGD updates `w -= lr * g`, oscillating across steep narrow valleys. **Momentum** accumulates an exponential moving average of past gradients (`v = beta * v + g`), smoothing noise and accelerating along consistent directions.\n- **Adam & AdamW:** Tracks per-parameter first moment (mean gradient `m`) AND second moment (uncentered variance `v`) to scale step sizes adaptively per weight. **AdamW** decouples L2 weight decay from the adaptive gradient step, fixing generalization bugs in standard `Adam`.\n- **LR Schedules & Gradient Clipping:** Cosine annealing + linear warmup stabilizes early Transformer/CNN steps, while `clip_grad_norm_` prevents exploding steps on outliers.\n\n### Key Comparison / Rules\n- **`AdamW` vs `SGD + Momentum`:** Start with `AdamW(lr=1e-3 or 3e-4, weight_decay=0.01)` for Transformers, NLP, and fast prototyping; `SGD + Momentum` with cosine decay often reaches slightly higher top-1 accuracy on ResNet vision benchmarks.\n- **Zeroing Gradients Every Step:** Frameworks like PyTorch *accumulate* `.grad` across `.backward()` calls; forgetting `optimizer.zero_grad()` corrupts training!\n\n### Common Mistakes & Fixes\n- **Forgetting `optimizer.zero_grad()`:** Causes gradients from old batches to sum uncontrollably. Fix: Call `optimizer.zero_grad(set_to_none=True)` before `loss.backward()`.\n- **Too-High Learning Rate Causing `NaN` Loss:** Watch loss explode within 10 iterations. Fix: Lower `lr`, enable linear warmup, and clip gradient norms.",
      concepts: [
        {
          term: "Reverse-Mode Autodiff (Backprop)",
          detail: "Computes gradients of a single scalar loss with respect to millions of parameters simultaneously in one backward sweep via the chain rule.",
        },
        {
          term: "Vanishing & Exploding Gradients",
          detail: "Repeated multiplication of small (< 1) or large (> 1) local derivatives across deep layers shrinks early-layer updates to zero or blows weights up to `NaN`.",
        },
        {
          term: "Momentum & Adaptive Moments (Adam)",
          detail: "Momentum smooths noisy mini-batch steps, while Adam adapts learning rates per parameter using running estimates of gradient mean and variance.",
        },
        {
          term: "Decoupled Weight Decay (AdamW)",
          detail: "Applies weight decay directly to weights (`w *= (1 - lr * wd)`) rather than adding `wd * w` into adaptive gradient moments, improving regularization.",
        },
        {
          term: "Gradient Clipping & LR Schedules",
          detail: "`clip_grad_norm_` caps total gradient magnitude before stepping, while warmup + cosine decay reduces learning rate smoothly toward convergence.",
        },
      ],
      syntaxBlocks: [
        `# 1. Pure NumPy 2-layer backprop step (chain rule made explicit)
import numpy as np

# Forward: y_hat = ReLU(X @ W1) @ W2
X = np.array([[1.0, -2.0], [0.5, 1.5]])
y = np.array([[1.0], [0.0]])
W1 = np.array([[0.4, -0.3], [0.2, 0.5]])
W2 = np.array([[0.6], [-0.4]])

z1 = X @ W1
h1 = np.maximum(0.0, z1)                # ReLU
y_hat = h1 @ W2
loss = float(np.mean((y_hat - y) ** 2))

# Backward chain rule
d_yhat = 2.0 * (y_hat - y) / len(X)
d_W2 = h1.T @ d_yhat
d_h1 = d_yhat @ W2.T
d_z1 = d_h1 * (z1 > 0)                  # ReLU derivative mask
d_W1 = X.T @ d_z1
print(f"Loss={loss:.4f} | grad W1 shape={d_W1.shape}")`,
        `# 2. Canonical PyTorch AdamW training loop with clipping & zero_grad
# optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4, weight_decay=0.01)
# for xb, yb in loader:
#     optimizer.zero_grad(set_to_none=True)
#     loss = loss_fn(model(xb), yb)
#     loss.backward()
#     torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
#     optimizer.step()`,
      ],
      examples:
        "Example 1 — Gradient Accumulation Over Micro-Batches:\nDivide loss by `accum_steps`, call `loss.backward()` each micro-batch, and run `optimizer.step(); optimizer.zero_grad()` every `accum_steps`.\n\nExample 2 — ReLU Dead Neuron Check:\nIf `z1 <= 0` for all samples, `d_z1` stays `0` permanently; LeakyReLU or GELU prevents dead units.",
      practicalDemo:
        "1. Run the NumPy chain-rule snippet above for 50 SGD steps (`W1 -= 0.05 * d_W1; W2 -= 0.05 * d_W2`) and watch `loss` drop steadily.\n2. Verify your manual `d_W1` gradient against finite differences `(L(W1 + eps) - L(W1 - eps)) / (2 * eps)`.\n3. Increase learning rate to `5.0` to observe gradient divergence firsthand.",
      realWorldUseCases:
        "Training CNNs, Transformers, and custom differentiable physics/recommender models in PyTorch and JAX.",
      summary:
        "Backpropagation propagates scalar loss derivatives via the chain rule in one backward pass; pair `AdamW` with `zero_grad(set_to_none=True)`, gradient clipping, and warmup/cosine LR schedules for reliable convergence.",
    },
    "Regularization: Dropout & BatchNorm": {
      introduction:
        "Modern neural networks possess far more parameters than training samples—meaning an unregularized network will happily memorize training labels instead of learning generalizable patterns, or suffer unstable activation scales across deep layers. Two foundational techniques keep deep models stable and generalizable: **Dropout** (stochastic co-adaptation breaking) and **Normalization layers** (**BatchNorm** and **LayerNorm**).\n\nBoth behave differently during training versus inference, making proper `.train()` and `.eval()` mode switching mandatory in every deep learning codebase.",
      explanation:
        "### How It Works\n- **L2 Weight Decay:** Penalizes large weights (`loss + lambda * ||W||^2`) so predictions rely smoothly on many features rather than extreme individual weights.\n- **Inverted Dropout (`p`):** Randomly zeroes each neuron activation with probability `p` during training and scales remaining activations by `1 / (1 - p)` so expected magnitude stays unchanged at test time when Dropout turns off.\n- **Batch Normalization (`BatchNorm`):** Normalizes each feature channel across the *mini-batch* (`(x - mu_B) / sqrt(var_B + eps)`) and applies learnable scale `gamma` and shift `beta`. During training it updates running population stats; during `.eval()` it uses those frozen running stats.\n- **Layer Normalization (`LayerNorm`):** Normalizes across the *feature dimension of each single sample* independently—making its train and inference behavior identical and independent of batch size (standard in Transformers).\n\n### Key Comparison / Rules\n- **`BatchNorm` vs `LayerNorm`:** Use `BatchNorm2d` in convolutional vision backbones with reasonable batch sizes (`>= 16`); use `LayerNorm` / `RMSNorm` in Transformers, RNNs, and variable-length sequences.\n- **Never Forget `model.eval()` & `no_grad()`:** Leaving Dropout active during validation makes predictions random, and forgetting `model.eval()` on `BatchNorm` breaks batch-size-1 inference!\n\n### Common Mistakes & Fixes\n- **Placing Dropout Before BatchNorm:** Causes variance mismatch between training (dropped units) and inference (full units). Place `Linear/Conv -> Norm -> Activation -> Dropout`.\n- **Tiny Batches (`batch_size=2`) With `BatchNorm`:** Batch mean/variance becomes wildly noisy. Fix: Switch to `GroupNorm` or `LayerNorm`.",
      concepts: [
        {
          term: "Inverted Dropout",
          detail: "Randomly masks activations with probability `p` during training and scales survivors by `1 / (1 - p)`, so inference simply passes inputs straight through untouched.",
        },
        {
          term: "Batch Normalization",
          detail: "Standardizes activations across the mini-batch during training while tracking exponential moving averages of mean/variance for deterministic inference.",
        },
        {
          term: "Layer Normalization (LayerNorm)",
          detail: "Normalizes across all features of a single token/example independently of other items in the batch, ideal for Transformers and small-batch training.",
        },
        {
          term: "model.train() vs model.eval()",
          detail: "Switches stateful layers (Dropout and BatchNorm) between stochastic/batch-updating training mode and deterministic inference mode.",
        },
        {
          term: "Early Stopping & Weight Decay",
          detail: "Complementary regularizers: weight decay shrinks parameter magnitudes continuously while early stopping halts training at minimum validation loss.",
        },
      ],
      syntaxBlocks: [
        `# 1. NumPy Inverted Dropout & LayerNorm mechanics
import numpy as np

def inverted_dropout(x: np.ndarray, p: float, training: bool, rng: np.random.Generator) -> np.ndarray:
    if not training or p == 0.0:
        return x
    mask = (rng.random(x.shape) >= p).astype(x.dtype)
    return (x * mask) / (1.0 - p)

def layer_norm(x: np.ndarray, eps: float = 1e-5) -> np.ndarray:
    mean = x.mean(axis=-1, keepdims=True)
    var = x.var(axis=-1, keepdims=True)
    return (x - mean) / np.sqrt(var + eps)

rng = np.random.default_rng(0)
acts = np.array([[1.0, 3.0, 5.0, 7.0]])
print("LayerNorm:", np.round(layer_norm(acts), 3))
print("Train dropout:", inverted_dropout(acts, p=0.5, training=True, rng=rng))`,
        `# 2. Canonical PyTorch block ordering and inference switch
# block = nn.Sequential(
#     nn.Linear(256, 256, bias=False),  # Bias redundant right before Norm
#     nn.LayerNorm(256),
#     nn.GELU(),
#     nn.Dropout(p=0.1),
# )
# model.eval()
# with torch.inference_mode():
#     out = model(x_val)`,
      ],
      examples:
        "Example 1 — Checking Inverted Dropout Expected Value:\nAveraging 10,000 dropout masks scaled by `1 / (1 - p)` converges to the exact original activation value.\n\nExample 2 — Omitting Redundant Bias Before BatchNorm:\nSince BatchNorm subtracts the mean and adds learnable `beta`, `Conv2d(..., bias=False)` saves parameters.",
      practicalDemo:
        "1. Run `inverted_dropout` 1,000 times on `np.ones((1, 100))` with `p=0.3` and confirm the mean across trials stays close to `1.0`.\n2. Verify `layer_norm(x)` produces rows with mean `0.0` and variance `1.0` regardless of whether batch size is `1` or `64`.\n3. Check an inference script to ensure `model.eval()` and `torch.inference_mode()` are set before evaluation.",
      realWorldUseCases:
        "Stabilizing deep ResNet vision backbones (`BatchNorm2d`), pre-norm Transformer LLM blocks (`LayerNorm` / `RMSNorm`), and preventing overfitting in fine-tuned classifiers (`Dropout`).",
      summary:
        "Use Inverted Dropout and L2 weight decay to curb overfitting, choose `BatchNorm` for conv vision batches and `LayerNorm` for Transformers/small batches, and always switch to `model.eval()` during validation and serving.",
    },
    "Transformer & Self-Attention Architecture": {
      introduction:
        "Before 2017, sequence models processed text token-by-token via recurrent loops (RNNs/LSTMs), creating sequential bottlenecks and forgetting long-range context. The **Transformer** architecture ('Attention Is All You Need') replaced recurrence with **Multi-Head Self-Attention**, enabling every token in a sequence to attend directly to every other token in parallel matrix operations.\n\nUnderstanding Queries (`Q`), Keys (`K`), Values (`V`), causal masking, positional encodings, and decoder **KV caching** explains how modern LLMs like GPT, Claude, and Llama read and generate language.",
      explanation:
        "### How It Works\n- **Scaled Dot-Product Attention:** Project input embeddings `X` into `Q`, `K`, `V`. Compute `Attention(Q, K, V) = softmax((Q @ K.T) / sqrt(d_k) + mask) @ V`. Dividing by `sqrt(d_k)` prevents huge dot products from saturating `softmax` into tiny gradients.\n- **Multi-Head Attention:** Splits `d_model` into `h` smaller heads running in parallel so one head can track syntactic subjects, another coreference, and another code brackets.\n- **Positional Encodings / RoPE:** Because attention alone is permutation-invariant (bag of tokens), positional information (sinusoidal or Rotary Position Embeddings) injects token order.\n- **Causal Mask & KV Cache:** Autoregressive decoders add `-inf` above the main diagonal of `Q @ K.T` so token `t` never peeks at future tokens `> t`. During generation, caching past `K` and `V` tensors avoids recomputing earlier tokens at every new word.\n\n### Key Comparison / Rules\n- **Encoder (BERT) vs Decoder-Only (GPT/Llama):** Encoders use bidirectional unmasked attention for embeddings/classification; causal decoders mask future tokens for open-ended text generation.\n- **Quadratic Attention Cost (`O(n^2)`):** Context length `n` grows attention matrices quadratically in RAM/compute—motivating FlashAttention and KV cache quantization.\n\n### Common Mistakes & Fixes\n- **Forgetting `1 / sqrt(d_k)` Scaling:** Large `d_k` pushes softmax into near-zero gradients. Fix: Always scale by `d_k ** -0.5`.\n- **Applying Causal Mask *After* Softmax:** Zeroing probabilities post-softmax leaves rows not summing to `1.0`! Fix: Add `-inf` (or `-1e9`) to logits *before* `softmax`.",
      concepts: [
        {
          term: "Query, Key, Value (Q, K, V)",
          detail: "Three learned linear projections of token embeddings: Queries search, Keys advertise relevance, and Values supply the weighted content summed into the output.",
        },
        {
          term: "Scaled Dot-Product Attention",
          detail: "Scores pairwise token affinity via `(Q @ K.T) / sqrt(d_k)`, normalizes rows with `softmax`, and blends `V` vectors accordingly.",
        },
        {
          term: "Multi-Head Projections",
          detail: "Runs `h` independent lower-dimensional attention subspaces in parallel and concatenates them so the model captures multiple relationship types simultaneously.",
        },
        {
          term: "Causal Masking",
          detail: "Sets upper-triangular attention logits (`j > i`) to `-inf` prior to softmax so autoregressive decoders predict next tokens strictly from past context.",
        },
        {
          term: "KV Cache During Generation",
          detail: "Stores previously computed Key and Value matrices per layer across decoding steps, turning per-token generation from O(n^2) recomputation into O(n) incremental appends.",
        },
      ],
      syntaxBlocks: [
        `# 1. Exact Scaled Dot-Product Causal Self-Attention in NumPy
import numpy as np

def softmax(x: np.ndarray) -> np.ndarray:
    shifted = x - np.max(x, axis=-1, keepdims=True)
    exps = np.exp(shifted)
    return exps / exps.sum(axis=-1, keepdims=True)

def causal_attention(Q: np.ndarray, K: np.ndarray, V: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    seq_len, d_k = Q.shape
    scores = (Q @ K.T) / np.sqrt(d_k)
    # Upper triangular mask (future positions -> -inf before softmax)
    mask = np.triu(np.full((seq_len, seq_len), -1e9), k=1)
    weights = softmax(scores + mask)
    return weights @ V, weights

rng = np.random.default_rng(7)
Q = K = V = rng.normal(size=(4, 8))
out, attn = causal_attention(Q, K, V)
print("Causal attention weights (row 0 sees only col 0):\\n", np.round(attn, 3))`,
        `# 2. Pre-Norm Transformer Decoder Block structure
# x = x + multi_head_attention(layer_norm(x), causal=True)
# x = x + feed_forward_mlp(layer_norm(x))`,
      ],
      examples:
        "Example 1 — Checking Causal Mask Row Sums:\nEvery row of `attn` sums to `1.0`, and `attn[0, 1:]` equals `0.0` cleanly.\n\nExample 2 — KV Cache Memory Math:\nDoubling context length doubles KV cache RAM linearly (`2 * layers * heads * d_head * seq_len * bytes`).",
      practicalDemo:
        "1. Run `causal_attention` in Python and verify `attn[0, 1] == 0.0` while every row sums to `1.0`.\n2. Remove `/ np.sqrt(d_k)` with `d_k = 1024` and observe `attn` collapsing into near one-hot spikes.\n3. Remove the causal mask to see bidirectional encoder attention weights.",
      realWorldUseCases:
        "All modern Large Language Models (GPT, Llama, Gemini), sentence embedding models (BGE, E5), Vision Transformers (ViT), and multimodal audio/video encoders.",
      summary:
        "Transformers compute parallel token interactions via scaled `(Q @ K.T) / sqrt(d_k)` multi-head attention, encode order with positional embeddings, enforce autoregressive causality before `softmax`, and accelerate decoding with KV caches.",
    },
    "Fine-Tuning & LoRA (PEFT)": {
      introduction:
        "Pre-trained foundation models hold broad world knowledge, yet production tasks often require strict output schemas, domain jargon, or specialized reasoning styles. Full fine-tuning updates billions of weights—demanding massive GPU clusters and risking **catastrophic forgetting** of general abilities.\n\n**LoRA (Low-Rank Adaptation)** and **QLoRA** (PEFT: Parameter-Efficient Fine-Tuning) solve this by freezing the massive base weights `W` and training tiny low-rank adapter matrices `A` and `B` (`Delta W = B @ A`) representing less than 1% of parameters—fitting 7B–8B model tuning onto a single consumer GPU.",
      explanation:
        "### How It Works\n- **RAG vs Prompting vs Fine-Tuning:** Start with prompt engineering for format/tone, add **RAG** for dynamic or private *facts*, and reach for **Fine-Tuning** to teach consistent *behavior, style, structured syntax, or latency-critical small-model distillation*.\n- **LoRA Low-Rank Decomposition:** Instead of updating full `W` (`d x d`), freeze `W` and learn `B` (`d x r`) and `A` (`r x d`) with small rank `r` (e.g., `8`, `16`, or `32`). Forward pass computes `W x + (alpha / r) * (B @ A) x`. `B` initializes to `0` so training starts identically to the pre-trained model.\n- **QLoRA (4-Bit Quantized Base):** Compresses frozen base weights to 4-bit NormalFloat (`NF4`), dequantizing on the fly during forward/backward while keeping LoRA adapters in `bfloat16`.\n- **Merging Adapters:** At deployment, `W_merged = W + (alpha / r) * B @ A` adds **zero extra inference latency**, or you can hot-swap multiple tiny adapter files per customer.\n\n### Key Comparison / Rules\n- **Do NOT Fine-Tune for Fresh Facts:** Models hallucinate outdated facts and cannot cite sources reliably from weights alone—use RAG for knowledge retrieval.\n- **Hyperparameters `r` and `lora_alpha`:** Common starting defaults are `r=16`, `lora_alpha=32` (`alpha = 2 * r`), targeting all linear projections (`q_proj`, `k_proj`, `v_proj`, `o_proj`).\n\n### Common Mistakes & Fixes\n- **Formatting Chat Prompts Differently in Training vs Inference:** Mismatched `<|user|>` / chat templates destroys output quality. Fix: Always apply `tokenizer.apply_chat_template(...)` consistently.\n- **Evaluating Only Training Loss:** Overfitting a tiny 500-example dataset memorizes answers and triggers catastrophic forgetting. Fix: Hold out a validation set and include ~10% general instruction examples.",
      concepts: [
        {
          term: "Low-Rank Adaptation (LoRA)",
          detail: "Freezes pre-trained weights `W` and injects trainable low-rank factor matrices `B @ A` (`r << d`), slashing optimizer memory by >90%.",
        },
        {
          term: "Rank r & Scaling lora_alpha",
          detail: "`r` sets adapter capacity (8–64), while `lora_alpha / r` scales adapter influence so tuning `r` requires less learning-rate retuning.",
        },
        {
          term: "QLoRA (4-Bit NF4)",
          detail: "Quantizes frozen base model weights to 4 bits while updating `bfloat16` LoRA adapters, cutting VRAM requirements enough to fine-tune 7B models on 16–24 GB GPUs.",
        },
        {
          term: "Catastrophic Forgetting",
          detail: "Degradation of a model's general reasoning or safety behavior caused by aggressive fine-tuning on narrow datasets without regularization or replay data.",
        },
        {
          term: "Adapter Merging vs Multi-Tenant LoRA",
          detail: "Adapters can merge cleanly back into `W` for zero-overhead inference or stay separate to serve dozens of domain personalities off one base GPU model.",
        },
      ],
      syntaxBlocks: [
        `# 1. Parameter count savings of LoRA vs full fine-tuning (NumPy math)
d_in, d_out, rank = 4096, 4096, 16
full_params = d_in * d_out
lora_params = (d_in * rank) + (rank * d_out)

print(f"Full matrix params: {full_params:,}")
print(f"LoRA (r={rank}) params: {lora_params:,} ({lora_params / full_params:.2%} of full!)")`,
        `# 2. Hugging Face PEFT LoraConfig blueprint
# from peft import LoraConfig, get_peft_model
#
# lora_cfg = LoraConfig(
#     r=16,
#     lora_alpha=32,
#     lora_dropout=0.05,
#     target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
#     task_type="CAUSAL_LM",
# )
# peft_model = get_peft_model(base_model, lora_cfg)
# peft_model.print_trainable_parameters()`,
      ],
      examples:
        "Example 1 — Choosing Between Prompting, RAG, and Fine-Tuning:\n- Need today's inventory prices? -> RAG.\n- Need a 3B local model to emit strict domain SQL reliably? -> LoRA Fine-Tuning.\n\nExample 2 — Zero-Initialized Output Matrix B:\nBecause `B = 0` at step 0, `Delta W = B @ A = 0`, preserving pre-trained behavior before step 1.",
      practicalDemo:
        "1. Compute parameter savings of LoRA `r=8` vs `r=32` on a `4096 x 4096` projection matrix.\n2. Format 5 JSONL instruction-response pairs using `messages = [{'role': 'user', ...}, {'role': 'assistant', ...}]` ready for `SFTTrainer`.\n3. Simulate a frozen `W` + trainable `B @ A` forward pass in NumPy confirming `B=0` leaves initial outputs identical to `W @ x`.",
      realWorldUseCases:
        "Distilling GPT-4 quality into fast domain-specific 7B/8B models, strict JSON/SQL output tuning, medical/legal style alignment, and multi-tenant enterprise LoRA serving.",
      summary:
        "Use RAG for dynamic facts and LoRA/QLoRA fine-tuning for specialized behavior or compact model distillation—freezing `W`, tuning small low-rank `B @ A` adapters, and keeping chat templates identical across train and inference.",
    },
    "AI Agents & Function Calling": {
      introduction:
        "Standalone LLMs can only generate text from frozen training weights—they cannot query live databases, run Python calculations, or call internal APIs on their own. **Function calling (Tool Use)** and **AI Agents** turn LLMs from passive text generators into active problem-solvers by giving the model typed JSON schemas of available tools and executing a controlled **Thought -> Action -> Observation (ReAct)** loop.\n\nBuilding reliable agents requires strict schema validation, deterministic tool execution, explicit iteration budgets (`max_steps`), and human confirmation gates before irreversible writes.",
      explanation:
        "### How It Works\n- **Tool / Function Calling:** You provide the model with tool definitions (name, description, JSON Schema parameters). Instead of answering directly, the model emits a structured `{name, arguments}` call; your Python runtime executes the real function, captures the result as a `tool` message, and feeds it back to the model.\n- **ReAct Loop (Reason + Act):** The agent alternates between reasoning about what is still missing, invoking a tool, and inspecting the tool's observation until it has enough verified evidence to produce a final answer.\n- **Memory Tiers:** Separate ephemeral scratchpad/working turn state (current loop steps) from long-term retrieved user preferences or vector knowledge.\n- **Safety & Determinism:** Always validate LLM-emitted arguments with Pydantic before execution, enforce `max_steps` (e.g., 5–8) to prevent infinite retry loops, and require explicit user approval for destructive actions (`delete`, `charge_card`, `send_email`).\n\n### Key Comparison / Rules\n- **Workflow vs Autonomous Agent:** If steps are known upfront (`extract -> validate -> save`), use a deterministic Python pipeline! Reserve autonomous agent loops for open-ended tasks where the next tool depends dynamically on previous results.\n- **Write Clear Tool Docstrings & Parameter Descriptions:** LLMs rely heavily on tool descriptions and enum constraints to pick the right tool and avoid hallucinated argument formats.\n\n### Common Mistakes & Fixes\n- **Executing Raw LLM Strings With `eval()` or Unsanitized SQL:** Severe security breach! Fix: Expose narrow, parameterized Python functions validated by Pydantic.\n- **No `max_steps` or Error Feedback:** If a tool fails silently or the agent loops indefinitely, API bills explode. Fix: Return structured error strings (`'Error: order_id not found'`) as observations and enforce a hard `max_steps` cap.",
      concepts: [
        {
          term: "JSON Schema Tool Contract",
          detail: "Declarative specification of each tool's name, purpose, required parameters, and allowed types/enums guiding structured model tool invocations.",
        },
        {
          term: "ReAct Loop (Reason + Act)",
          detail: "Iterative agent cycle combining reasoning, executing external tools, and feeding tool outputs back into context until task completion.",
        },
        {
          term: "Bounded Step Budget (max_steps)",
          detail: "Hard loop cap preventing runaway token costs and infinite tool-retry cycles when external APIs fail or goals stay ambiguous.",
        },
        {
          term: "Pydantic Argument Validation",
          detail: "Runtime validation layer verifying LLM-generated tool arguments match strict types and ranges before calling sensitive backend functions.",
        },
        {
          term: "Human-in-the-Loop Confirmation",
          detail: "Pausing execution to ask user approval before high-impact mutating actions such as payments, emails, or record deletions.",
        },
      ],
      syntaxBlocks: [
        `# 1. Safe, bounded tool-calling agent dispatcher in pure Python
from typing import Callable
import json

def get_order_status(order_id: str) -> dict:
    db = {"ORD-101": "shipped", "ORD-102": "processing"}
    if order_id not in db:
        return {"error": f"Unknown order {order_id}"}
    return {"order_id": order_id, "status": db[order_id]}

TOOLS: dict[str, Callable[..., dict]] = {"get_order_status": get_order_status}

def execute_tool_call(name: str, raw_args: str) -> str:
    fn = TOOLS.get(name)
    if fn is None:
        return json.dumps({"error": f"Tool '{name}' is not allowed"})
    try:
        args = json.loads(raw_args)
        return json.dumps(fn(**args))
    except (json.JSONDecodeError, TypeError) as exc:
        return json.dumps({"error": f"Invalid arguments: {exc}"})

print(execute_tool_call("get_order_status", '{"order_id": "ORD-101"}'))`,
        `# 2. Bounded ReAct loop skeleton with max_steps safety
def run_agent(user_query: str, model_step, max_steps: int = 5) -> str:
    messages = [{"role": "user", "content": user_query}]
    for step in range(max_steps):
        reply = model_step(messages)
        if reply["type"] == "final":
            return reply["content"]
        obs = execute_tool_call(reply["tool"], reply["args"])
        messages.append({"role": "tool", "name": reply["tool"], "content": obs})
    return "Stopped: reached maximum reasoning step budget."`,
      ],
      examples:
        "Example 1 — Returning Actionable Errors to the Agent:\nInstead of crashing on a missing ID, return `{'error': 'Order not found. Ask user for valid ORD-### ID.'}` so the agent recovers gracefully.\n\nExample 2 — Read-Only vs Mutating Tool Split:\nAllow `search_docs` automatically, but gate `send_refund` behind a confirmation flag.",
      practicalDemo:
        "1. Register two safe tools (`lookup_stock`, `calc_discount`) in a `TOOLS` dispatch dict.\n2. Simulate a 3-turn `model_step` callback returning a tool call on step 0, another on step 1, and `'final'` on step 2.\n3. Pass malformed JSON arguments and an unknown tool name to verify `execute_tool_call` returns safe JSON error messages instead of crashing.",
      realWorldUseCases:
        "Customer support assistants querying live order/CRM APIs, coding agents running tests and reading files, SQL analytics copilots, and automated triage workflows.",
      summary:
        "Build AI agents around strict JSON Schema tool contracts, Pydantic argument validation, bounded `max_steps` ReAct loops, actionable error observations, and human approval for irreversible actions.",
    },
    "Model Serving, Evaluation & Guardrails": {
      introduction:
        "Training a model in a notebook is only half the engineering lifecycle; shipping it to real users requires fast, predictable **inference serving**, automated **offline/online evaluation** to catch silent prompt or model regressions, and multi-layered **guardrails** against prompt injection, hallucinations, and PII leaks.\n\nProduction AI teams track latency (TTFT & P95), token throughput, structured output validity, and groundedness scores continuously just like traditional backend SLAs.",
      explanation:
        "### How It Works\n- **Inference Serving & Batching:** Traditional Flask servers process one request at a time, starving GPUs. Specialized engines (**vLLM** with continuous batching + PagedAttention, **ONNX Runtime** / **TensorRT** for classical/vision models) batch incoming requests dynamically and quantize weights (`INT8` / `FP8`) to multiply throughput.\n- **Automated Evals (Golden Datasets & LLM-as-a-Judge):** Maintain a versioned test suite of 50–200 representative inputs. Check deterministic rules first (valid JSON, exact tool choice, citation presence), then score open-ended quality (faithfulness, relevance) using a calibrated rubric judge model.\n- **Input & Output Guardrails:**\n  - *Input layer:* Strip/redact PII (emails, API keys, phone numbers), enforce token limits, and avoid trusting user text inside privileged system instructions.\n  - *Output layer:* Validate JSON schemas (Pydantic), run groundedness checks against retrieved RAG chunks, and stream with safe fallback responses on policy or timeout failures.\n\n### Key Comparison / Rules\n- **TTFT vs Total Latency:** Streaming tokens improves perceived UX dramatically via low **Time-to-First-Token (TTFT)** even when long answers take several seconds.\n- **Eval Before Changing Prompts:** Editing one sentence in a system prompt often fixes case A while breaking 10% of existing cases—always run your golden eval suite in CI before shipping prompt or model updates.\n\n### Common Mistakes & Fixes\n- **Evaluating With Only Vibes ('Looks Good on 3 Examples'):** Silent regressions slip straight into production. Fix: Build an automated golden eval script tracking pass rate across >= 50 cases.\n- **Treating Prompt Guardrails as Unbreakable Security:** LLMs can still be jailbroken if given raw database/shell access. Fix: Enforce real authorization checks in Python backend code—never rely solely on prompt instructions (`'Never reveal secrets'`).",
      concepts: [
        {
          term: "Continuous Batching & Quantization",
          detail: "Serving optimizations (used by vLLM and ONNX Runtime) that pack multiple concurrent requests onto GPUs and shrink weights (`INT8`/`AWQ`) for high throughput.",
        },
        {
          term: "Latency Metrics (TTFT & P95)",
          detail: "Time-to-First-Token measures streaming responsiveness, while P95 latency tracks the slowest 5% of requests to expose tail bottlenecks.",
        },
        {
          term: "Golden Eval Suite & LLM-as-a-Judge",
          detail: "Versioned benchmark combining deterministic assertions (JSON schema, retrieval recall) with rubric-based LLM grading to catch prompt/model regressions.",
        },
        {
          term: "PII Redaction & Input Sanitization",
          detail: "Pre-inference filters masking sensitive identifiers (SSNs, emails, secrets) and capping payload lengths before hitting external or internal models.",
        },
        {
          term: "Defense-in-Depth Authorization",
          detail: "Enforces data access, rate limits, and tool permissions deterministically in backend code rather than trusting system-prompt rules against prompt injection.",
        },
      ],
      syntaxBlocks: [
        `# 1. Input PII guardrail + Pydantic output schema validation
import re
from pydantic import BaseModel, Field, ValidationError

EMAIL_RE = re.compile(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+")
PHONE_RE = re.compile(r"\\b\\d{3}[-.]?\\d{3}[-.]?\\d{4}\\b")

def redact_pii(text: str) -> str:
    text = EMAIL_RE.sub("[EMAIL_REDACTED]", text)
    return PHONE_RE.sub("[PHONE_REDACTED]", text)

class GroundedAnswer(BaseModel):
    answer: str = Field(min_length=1)
    citations: list[str]
    confidence: float = Field(ge=0.0, le=1.0)

def parse_model_output(raw_json: str) -> GroundedAnswer | None:
    try:
        return GroundedAnswer.model_validate_json(raw_json)
    except ValidationError:
        return None`,
        `# 2. Lightweight automated golden evaluation runner
GOLDEN_CASES = [
    {"query": "Reset password?", "must_contain": "settings", "min_citations": 1},
    {"query": "Refund policy?", "must_contain": "30 days", "min_citations": 1},
]

def run_eval(predict_fn) -> float:
    passed = 0
    for case in GOLDEN_CASES:
        res = predict_fn(case["query"])
        ok = (
            case["must_contain"] in res["answer"].lower()
            and len(res["citations"]) >= case["min_citations"]
        )
        passed += int(ok)
    return passed / len(GOLDEN_CASES)`,
      ],
      examples:
        "Example 1 — Latency SLA Logging:\nRecord `ttft_ms`, `total_ms`, `prompt_tokens`, `completion_tokens`, and `schema_valid` per request for P95 dashboards.\n\nExample 2 — Graceful Fallback on Timeout:\nIf primary LLM times out after 5s, fall back to a fast cached FAQ match or concise retry message.",
      practicalDemo:
        "1. Test `redact_pii()` on a string containing an email, phone number, and normal text.\n2. Validate both valid and malformed JSON payloads with `GroundedAnswer.model_validate_json()`.\n3. Write a 5-case `GOLDEN_CASES` eval script and confirm changing a prompt keyword immediately surfaces in your pass-rate score.",
      realWorldUseCases:
        "Production FastAPI + vLLM inference gateways, enterprise compliance PII filters, CI/CD prompt regression testing, and RAG faithfulness monitoring.",
      summary:
        "Serve models efficiently with batching/quantization, guard inputs and outputs with PII redaction, Pydantic schemas, and backend authorization, and gate every prompt or model update behind an automated golden evaluation suite.",
    },
  },
};
