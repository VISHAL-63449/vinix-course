import type { RichTopicContent } from "./web-frontend";

export const LANGUAGES_CONTENT: Record<string, Record<string, RichTopicContent>> = {
  Python: {
    "Introduction": {
      introduction:
        "Python is a high-level, dynamically typed, interpreted programming language celebrated for crystal-clear English-like readability — dominating AI/Machine Learning, backend web development (Django/FastAPI), automation scripting, and data science.",
      explanation:
        "Unlike C or Java where curly braces `{}` define code blocks and types must be declared explicitly, Python enforces **indentation** (standard 4 spaces per block), ensuring clean visual formatting everywhere. Python ships with a 'batteries-included' standard library (`math`, `datetime`, `json`, `os`, `pathlib`) and scales cleanly using isolated virtual environments (`python -m venv .venv`) and `pip install` packages.",
      concepts: [
        { term: "Indentation Defines Scope", detail: "Consistent 4-space indentation replaces curly braces; mixing tabs and spaces raises IndentationError." },
        { term: "Dynamic Typing & Readability", detail: "Variables bind to objects at runtime without type boilerplate while enforcing strong type rules." },
        { term: "REPL & .py Scripts", detail: "Test expressions interactively via `python` REPL or run full scripts with `python app.py`." },
        { term: "Virtual Environments (.venv)", detail: "Isolate per-project pip packages cleanly so dependencies never clash globally." },
      ],
      syntaxBlocks: [
        `# hello.py — First Python Program with Input & f-strings\nstudent_name = "Ananya"\ncourse = "Python Programming"\ntopics_total = 13\n\nprint(f"Welcome {student_name} to {course} ({topics_total} topics)!")`,
        `# Virtual Environment Setup & Script Execution\n# python -m venv .venv\n# source .venv/bin/activate   (Windows: .venv\\Scripts\\activate)\n# pip install requests pandas\n# python hello.py`,
      ],
      examples:
        "Example 1 — Indentation Enforcement:\nif True:\n    print('Inside block')   # 4 spaces\nprint('Outside block')      # 0 spaces\n\nExample 2 — Interactive Input & Conversion:\nage = int(input('Enter age: '))\nprint('Next year:', age + 1)",
      practicalDemo:
        "Write a Python script welcoming a user by name, computing total study hours across 13 topics (2 hours each), and printing formatted summary output.",
      realWorldUseCases:
        "AI/ML model training (PyTorch), FastAPI/Django REST services, DevOps automation scripts, and quantitative finance.",
      summary:
        "Python trades brace clutter for clean 4-space indentation, rich standard libraries, and clean virtual environments.",
    },
    "Variables": {
      introduction:
        "In Python, variables are labels referencing typed objects in memory — you don't allocate fixed memory boxes manually, and type hints (`name: str`) can optionally document expected types cleanly.",
      explanation:
        "Assigning `x = 10` binds the name `x` to an `int` object `10`; reassigning `x = 'hello'` rebinds `x` to a `str` object. Python supports 4 core scalar types (`int`, `float`, `str`, `bool`), arbitrary-precision integers (never overflows!), multiple unpacking (`a, b = 1, 2`), and clean swapping (`a, b = b, a` without a temporary variable!). Check types using `type(x)` or `isinstance(x, int)` and convert explicitly with `int()`, `float()`, `str()`, and `bool()`.",
      concepts: [
        { term: "Dynamic Reference Binding", detail: "Variables store references to objects; check runtime types cleanly with isinstance(val, int)." },
        { term: "Core Built-in Types", detail: "int (exact unbounded integer), float (decimal), str (immutable text), bool (True/False), and None." },
        { term: "Tuple Unpacking & Swap", detail: "a, b = 10, 20 and a, b = b, a swap values cleanly in one readable statement." },
        { term: "PEP 8 Naming & Constants", detail: "Use snake_case for variables (student_score) and UPPER_SNAKE_CASE for constants (MAX_ATTEMPTS = 3)." },
      ],
      syntaxBlocks: [
        `# Scalar Types, Multiple Assignment & Pythonic Swap\nMAX_SCORE = 100\nstudent_name = "Rohan"\npercentage = 87.5\nis_certified = True\ncertificate_id = None\n\nx, y = 15, 42\nx, y = y, x   # Swaps without temp variable: x=42, y=15\nprint(type(percentage), isinstance(MAX_SCORE, int))`,
        `# Explicit Type Casting & Optional Type Annotations\nraw_marks = "92"\nnumeric_marks: int = int(raw_marks)\nprint(f"Final grade input: {numeric_marks + 8}") # 100`,
      ],
      examples:
        "Example 1 — Arbitrary Precision Integers:\nprint(2 ** 100) # Prints exact 1267650600228229401496703205376 without overflow!\n\nExample 2 — Strong Type Safety:\n`'Marks: ' + 90` raises `TypeError`! Python refuses silent bad coercion -> use `f'Marks: {90}'`.",
      practicalDemo:
        "Declare variables for student name, float GPA, boolean enrollment, swap two integer scores cleanly, and convert numeric string input before adding.",
      realWorldUseCases:
        "Parsing CSV/form fields into clean numeric types, configuration constants, and unpacked API coordinates.",
      summary:
        "Follow snake_case conventions, leverage clean unpacking/swapping, and convert input strings explicitly before math.",
    },
    "Operators": {
      introduction:
        "Python operators perform exact division (`/`), floor integer division (`//`), exponentiation (`**`), chained range comparisons (`60 <= score <= 100`), logical checks (`and`/`or`/`not`), and membership tests (`in`).",
      explanation:
        "Distinguish `/` (ALWAYS returns `float`, so `10 / 2 == 5.0`) from `//` integer floor division (`7 // 2 == 3`) and `%` remainder (`7 % 2 == 1`). Python uniquely allows chained comparisons like `0 <= marks <= 100` (readable mathematical syntax!). Use `==` for value equality (same contents) and `is` ONLY for identity checks like `if result is None:` — NEVER write `x is 1000` for numbers!",
      concepts: [
        { term: "True Division (/) vs Floor (//)", detail: "9 / 2 gives 4.5 (float); 9 // 2 gives 4 (int floor); 2 ** 5 gives 32." },
        { term: "Chained Mathematical Comparisons", detail: "18 <= age < 65 evaluates cleanly just like math without repeating `age`." },
        { term: "Logical Keywords (and, or, not)", detail: "Short-circuiting boolean operators written in plain English words." },
        { term: "Identity (is) vs Equality (==) & in", detail: "Use `==` for values, `is None` for None checks, and `'py' in 'python'` for membership." },
      ],
      syntaxBlocks: [
        `# Arithmetic, Division Modes & Augmented Assignment\ntotal_minutes = 135\nhours = total_minutes // 60     # 2 (floor division)\nmins = total_minutes % 60       # 15 (modulo remainder)\ncompound = 2 ** 10              # 1024\n\nscore = 80\nscore += 5                      # 85`,
        `# Chained Comparisons, Membership ('in') & Identity ('is None')\nmarks = 84\npassed = 60 <= marks <= 100     # True\n\nskills = ["Python", "SQL", "AI"]\nhas_sql = "SQL" in skills       # True\n\ncert_code = None\nis_pending = cert_code is None  # Recommended PEP 8 None check`,
      ],
      examples:
        "Example 1 — Checking Leap Year Concisely:\nis_leap = (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)\n\nExample 2 — Why `is` Should Only Check None:\nTwo equal lists `a = [1, 2]; b = [1, 2]` satisfy `a == b` (True) but `a is b` is False (different memory objects)!",
      practicalDemo:
        "Write Python code converting total seconds into hours/minutes/seconds using `//` and `%`, checking range validity with `0 <= x <= 100`, and testing membership with `in`.",
      realWorldUseCases:
        "Time/currency conversions, pagination math, validation rules, and clean membership checks across sets/lists.",
      summary:
        "Use `//` for integer division, chained `a <= x <= b` comparisons, `in` for membership, and `is None` for null checks.",
    },
    "Conditional Statements": {
      introduction:
        "Conditional branching lets Python programs respond intelligently to grades, user permissions, edge cases, and commands using `if / elif / else`, ternary expressions, and Python 3.10+ structural `match / case`.",
      explanation:
        "Always check most-specific conditions FIRST in `if / elif / else` chains (check `>= 90` before `>= 60`!). Leverage Python's clean truthiness checks (`if not items:` instead of `if len(items) == 0:` — empty lists, dicts, strings, `0`, and `None` are all falsy). For simple inline value choices use conditional expressions (`label = 'Pass' if score >= 60 else 'Fail'`), and use `match / case` for clear multi-branch pattern dispatching.",
      concepts: [
        { term: "if / elif / else Order", detail: "Top-down short-circuiting evaluation; place strict thresholds before broader ones." },
        { term: "Pythonic Truthiness Checks", detail: "Empty containers ([], {}, '') and None evaluate False directly in `if` conditions." },
        { term: "Inline Conditional Expression", detail: "`status = 'Active' if verified else 'Pending'` evaluates cleanly in one expression." },
        { term: "Structural match / case (3.10+)", detail: "Matches exact commands, tuples, or wildcards (`case _:`) without long elif chains." },
      ],
      syntaxBlocks: [
        `# Grading Classifier + Pythonic Empty Check + Ternary\ndef classify_student(name: str, marks: int) -> str:\n    if not name.strip():\n        return "Invalid student name"\n    if not (0 <= marks <= 100):\n        return "Marks must be 0-100"\n\n    if marks >= 90:\n        grade = "A+" \n    elif marks >= 75:\n        grade = "A"\n    elif marks >= 60:\n        grade = "B"\n    else:\n        grade = "F"\n\n    badge = "Certified" if marks >= 60 else "Retry Needed"\n    return f"{name}: {grade} ({badge})"`,
        `# Command Dispatch with Python 3.10+ match / case\ndef handle_role(role: str) -> str:\n    match role.upper():\n        case "ADMIN":\n            return "Full platform access"\n        case "MENTOR" | "INSTRUCTOR":\n            return "Course authoring access"\n        case "STUDENT":\n            return "Learning dashboard access"\n        case _:\n            return "Guest read-only access"`,
      ],
      examples:
        "Example 1 — Ordering Bug Avoided:\nChecking `if marks >= 60` ABOVE `elif marks >= 90` prevents 95 from ever reaching A+! Top-down descending order fixes it.\n\nExample 2 — Empty List Guard:\n`if enrolled_courses:` skips empty-state math cleanly instead of crashing on zero division.",
      practicalDemo:
        "Write an e-commerce shipping fee calculator using `if/elif/else` (free over Rs. 999, discounted for members) plus a `match/case` status dispatcher.",
      realWorldUseCases:
        "Tax bracket calculators, API permission guards, chatbot intent routers, and input validation.",
      summary:
        "Order thresholds carefully, embrace truthy empty checks, use one-line ternary expressions for assignments, and use match/case for clean dispatch.",
    },
    "Loops": {
      introduction:
        "Python loops iterate directly over sequences (`for item in items`) without messy manual index counters, while offering `range()`, `enumerate()`, `zip()`, `while`, and concise List Comprehensions.",
      explanation:
        "Prefer `for x in collection:` directly, and reach for `enumerate(items, start=1)` whenever you need BOTH index and item — never `for i in range(len(items))` unless mutating indices in place! Pair multiple lists cleanly with `zip(names, scores)`. Use `while` for sentinel/input loops until a condition breaks (`break` exits early, `continue` skips current step, and `for ... else:` runs ONLY if the loop finished without hitting `break`!).",
      concepts: [
        { term: "for + range(start, stop, step)", detail: "range(1, 6) generates 1, 2, 3, 4, 5 lazily in O(1) memory." },
        { term: "enumerate() & zip() Helpers", detail: "enumerate gives (index, value) pairs cleanly; zip iterates multiple sequences in lockstep." },
        { term: "break, continue & loop-else", detail: "break stops loop immediately (skipping loop's `else:` block); continue jumps to next iteration." },
        { term: "List Comprehensions", detail: "`[x * x for x in nums if x > 0]` builds filtered/transformed lists faster and cleaner than append loops." },
      ],
      syntaxBlocks: [
        `# Clean Iteration with range, enumerate & zip\nfor num in range(2, 11, 2):\n    print(num, end=" ")        # 2 4 6 8 10\n\ntopics = ["Intro", "Variables", "Loops"]\nfor idx, title in enumerate(topics, start=1):\n    print(f"Topic {idx}: {title}")\n\nstudents = ["Diya", "Kiran"]\nscores = [94, 88]\nfor name, mark in zip(students, scores):\n    print(f"{name} -> {mark}")`,
        `# Prime Search with break / for-else & List Comprehension\nnums = [12, 45, 78, 91, 64]\nhigh_scores = [n for n in nums if n >= 70]  # [78, 91]\n\ntarget = 29\nfor d in range(2, int(target ** 0.5) + 1):\n    if target % d == 0:\n        print(target, "is not prime")\n        break\nelse:\n    print(target, "is prime!") # Runs only because break never fired!`,
      ],
      examples:
        "Example 1 — Flattening & Squaring with Comprehension:\nsquares = [n ** 2 for n in range(1, 6)] # [1, 4, 9, 16, 25]\n\nExample 2 — Avoiding Off-By-One Bugs:\nUsing `for idx, item in enumerate(items, 1):` eliminates `i + 1` indexing mistakes completely.",
      practicalDemo:
        "Write a `for` loop with `enumerate` numbering topics, a `while` menu/retry loop using `break`, and a list comprehension extracting even squares from 1..20.",
      realWorldUseCases:
        "Batch dataset preprocessing, paginated API crawling (`while next_cursor`), log line scanning, and vectorized matrix builds.",
      summary:
        "Use direct iteration, `enumerate`, `zip`, and comprehensions to write fast, concise Python loops without index clutter.",
    },
    "Functions": {
      introduction:
        "Functions encapsulate reusable behavior with clean signatures supporting default arguments, keyword arguments, arbitrary `*args`/`**kwargs`, type hints, and lightweight `lambda` expressions.",
      explanation:
        "CRITICAL PYTHON GOTCHA: NEVER use a mutable object like `def add_item(x, items=[]):` as a default parameter! Python evaluates defaults ONCE at function definition time, so every call shares and mutates the SAME list! Instead use `items=None` and initialize `if items is None: items = []`. Support flexible APIs cleanly with `*args` (tuple of positional args) and `**kwargs` (dict of keyword args), return multiple values via tuples, and document inputs/outputs clearly with docstrings (`\"\"\"...\"\"\"`).",
      concepts: [
        { term: "Positional, Keyword & Default Args", detail: "Keyword calls `enroll(course='Python', rush=True)` prevent argument-order mistakes." },
        { term: "Mutable Default Argument Trap", detail: "Always write `tags=None` -> `if tags is None: tags = []`, never `tags=[]`!" },
        { term: "Variable *args & **kwargs", detail: "*args packs extra positional args into a tuple; **kwargs packs extra named args into a dict." },
        { term: "lambda & Multiple Returns", detail: "Single-expression anonymous functions (lambda s: s['score']) pair cleanly with sorted()/max()." },
      ],
      syntaxBlocks: [
        `# Safe Mutable Default Pattern + Docstring + Multiple Return\ndef enroll_student(name: str, skills: list[str] | None = None) -> tuple[str, list[str]]:\n    \"\"\"Enroll a student with an isolated copy of skills.\"\"\"\n    if skills is None:\n        skills = []\n    skills.append("Core Foundations")\n    return name.strip(), skills`,
        `# *args, **kwargs & Sorting with lambda key\ndef log_metrics(title: str, *scores: int, **meta: str) -> float:\n    avg = sum(scores) / len(scores) if scores else 0.0\n    print(f"{title} | Avg: {avg:.1f} | Meta: {meta}")\n    return avg\n\nlog_metrics("Quiz 1", 80, 90, 85, batch="2026", mode="online")\n\nstudents = [{"name": "Ali", "score": 82}, {"name": "Zoya", "score": 96}]\nstudents.sort(key=lambda s: s["score"], reverse=True)`,
      ],
      examples:
        "Example 1 — Proving the `=[]` Mutable Default Bug:\n`def broken(x, lst=[]): lst.append(x); return lst`\n`broken(1)` -> `[1]`; `broken(2)` -> `[1, 2]` (unexpected shared list!). Using `lst=None` fixes it cleanly.\n\nExample 2 — Returning Multiple Stats Cleanly:\n`lo, hi, avg = summarize([10, 20, 30])` unpacks returned `(10, 30, 20.0)` cleanly.",
      practicalDemo:
        "Write a documented function using `None` safe defaults, `*args` average computation, and a `lambda` sort key on a list of student dicts.",
      realWorldUseCases:
        "API configuration helpers, data cleaning pipelines, sorting tabular records, and decorator wrappers.",
      summary:
        "Guard against mutable defaults with None, clarify calls with type hints + keyword arguments, and leverage *args/**kwargs and lambdas.",
    },
    "Data Structures": {
      introduction:
        "Choosing the right Python built-in container — `list`, `tuple`, `dict`, or `set` — makes programs 100x faster and dramatically cleaner.",
      explanation:
        "Use `list` (`[1, 2, 3]`) for ordered mutable sequences (append O(1), slice `items[1:4]`, reverse `[::-1]`). Use `tuple` (`(lat, lng)`) for fixed immutable records that also work as dictionary keys. Use `dict` (`{'id': 1}`) for O(1) instant key-value lookups (`d.get(key, default)` avoids `KeyError`!). Use `set` (`{'HTML', 'CSS'}`) for deduplicating collections automatically and fast math operations (`&` intersection, `|` union, `-` difference) with O(1) `x in seen` membership checks instead of slow O(n) list scans!",
      concepts: [
        { term: "list (Ordered, Mutable)", detail: "Supports append, pop, sort, and slicing [start:stop:step]; O(1) index lookup." },
        { term: "tuple (Ordered, Immutable)", detail: "Faster, memory-light fixed records; safely unpacks `x, y = point` and hashes cleanly." },
        { term: "dict (Hash Map Key -> Value)", detail: "O(1) lookup via .get(key, default), .items(), .setdefault(), and {k: v for ...} dict comprehensions." },
        { term: "set (Unique Unordered Elements)", detail: "Instant O(1) `in` check, automatic deduplication, and set algebra (|, &, -)." },
      ],
      syntaxBlocks: [
        `# List Slicing, Tuple Unpacking & Set Operations\nscores = [72, 85, 91, 64, 91]\ntop_three = sorted(scores, reverse=True)[:3]   # [91, 91, 85]\nunique_scores = set(scores)                    # {64, 72, 85, 91}\n\nweb = {"HTML", "CSS", "JS"}\nbackend = {"JS", "Node.js", "SQL"}\nshared = web & backend                         # {"JS"} (intersection)`,
        `# Dictionary Safe Reads, Frequency Counter & Dict Comprehension\nstudent = {"name": "Meera", "course": "Python"}\nphone = student.get("phone", "Not Provided")   # Never raises KeyError!\n\n# Word frequency count cleanly\nfreq = {}\nfor tag in ["py", "sql", "py", "ai"]:\n    freq[tag] = freq.get(tag, 0) + 1           # {"py": 2, "sql": 1, "ai": 1}\n\ncourse_upper = {k: v.upper() for k, v in student.items()}`,
      ],
      examples:
        "Example 1 — O(1) Set vs O(n) List Lookup Speed:\nChecking `999_999 in a_million_items` scans ~1,000,000 steps on a `list` vs 1 hash step on a `set`!\n\nExample 2 — Safe Key Access:\n`config['timeout']` crashes with `KeyError` if missing -> `config.get('timeout', 30)` safely defaults to `30`.",
      practicalDemo:
        "Write a script deduplicating enrollment tags with a `set`, computing common skills via `&`, and counting tag occurrences in a `dict` using `.get()`.",
      realWorldUseCases:
        "JSON API caches, duplicate email filtering, recommendation intersections, indexing records by ID, and Graph adjacency dicts.",
      summary:
        "Pick lists for order, tuples for fixed records, dicts for O(1) key-value lookup, and sets for uniqueness and fast membership.",
    },
    "Strings": {
      introduction:
        "Strings (`str`) in Python are immutable Unicode sequences packed with expressive slicing, splitting/joining, formatting, and validation helpers ideal for cleaning real-world user text.",
      explanation:
        "Because strings are immutable, every method (`.strip()`, `.lower()`, `.replace()`) returns a NEW string without modifying the original. Never concatenate thousands of pieces in a loop with `+=` — collect parts in a list and combine once in O(n) via `' '.join(parts)`! Format numbers, currency, padding, and precision cleanly with f-strings (`f'{price:,.2f}'`, `f'{pct:.1%}'`), and strip whitespace or prefixes cleanly (`.strip()`, `.removeprefix()`).",
      concepts: [
        { term: "Immutability & Slicing [a:b:step]", detail: "s[::-1] reverses a string; s[:5] extracts first 5 chars; methods return new strings." },
        { term: "Clean Normalization Methods", detail: ".strip(), .lower(), .title(), .replace(), .startswith(), and .isdigit() clean dirty inputs." },
        { term: "split() & join() Round-Trip", detail: "'a,b,c'.split(',') -> ['a', 'b', 'c']; ' | '.join(['a', 'b']) -> 'a | b'." },
        { term: "f-string Format Specifiers", detail: "f'{val:.2f}' fixes 2 decimals; f'{num:,}' adds thousands commas; f'{txt:>10}' aligns columns." },
      ],
      syntaxBlocks: [
        `# Cleaning, Parsing & Rejoining Messy Input\nraw_email = "   VISHAL.K@VINIX.IN  \\n"\nclean_email = raw_email.strip().lower()          # "vishal.k@vinix.in"\n\ncsv_tags = "html, css , javascript , python"\ntags = [t.strip().upper() for t in csv_tags.split(",")]\nformatted = " | ".join(tags)                     # "HTML | CSS | JAVASCRIPT | PYTHON"`,
        `# f-String Precision, Alignment & Slicing\ncourse, fee, progress = "Python", 1499.5, 0.875\nprint(f"{course:<10} | INR {fee:,.2f} | Progress: {progress:.1%}")\n# Output: "Python     | INR 1,499.50 | Progress: 87.5%"\n\nword = "vinix"\nprint("Palindrome check:", word == word[::-1])`,
      ],
      examples:
        "Example 1 — Slug Generator in 2 Lines:\nslug = title.strip().lower().replace(' ', '-')\n// 'Data Structures' -> 'data-structures'\n\nExample 2 — Why `' '.join(words)` Beats Loop `+=':\nJoining 50,000 log lines with `+=` copies ever-bigger strings O(n^2) times; `''.join(lines)` allocates memory once in O(n)!",
      practicalDemo:
        "Write a text cleaner parsing messy comma-separated student names, normalizing Title Case, joining with ` | `, and printing formatted report rows with f-strings.",
      realWorldUseCases:
        "Email normalization, URL slug generation, log parsing, invoice formatting, and NLP text preprocessing.",
      summary:
        "Use .strip()/.lower(), split()/join() instead of loop concatenation, slicing for substrings, and f-strings for clean output formatting.",
    },
    "OOP": {
      introduction:
        "Object-Oriented Programming (OOP) models real domain entities — `Student`, `Course`, `BankAccount` — as cohesive classes bundling state (attributes) and behavior (methods), supporting inheritance, encapsulation, and special dunder methods.",
      explanation:
        "Define blueprints with `class ClassName:` and initialize instance state inside `__init__(self, ...)` (`self` refers to the current object instance — distinguish instance attributes on `self.name` from shared class attributes defined on the class body). Enforce clean boundaries via single-underscore `_balance` conventions or `@property` getters/setters for validated updates, extend classes via `class Admin(User):` + `super().__init__(...)`, and implement `__str__` / `__repr__` for human-readable printing.",
      concepts: [
        { term: "Class vs Instance Attributes", detail: "Instance attributes (`self.name`) belong to each object; class attributes (`platform = 'VINIX'`) share across all." },
        { term: "Inheritance & super()", detail: "Subclasses extend parent behavior without duplicating initialization by calling `super().__init__(...)`." },
        { term: "@property Encapsulation", detail: "Expose validated computed or guarded fields seamlessly like normal attributes (`user.score = 95`)." },
        { term: "Dunder Methods (__str__, __len__)", detail: "Customize `print(obj)`, `len(obj)`, and comparisons (`__eq__`) natively in Python." },
      ],
      syntaxBlocks: [
        `# Complete Class with @property Validation, Inheritance & __str__\nclass User:\n    platform = "VINIX" # Class attribute\n\n    def __init__(self, name: str, email: str):\n        self.name = name\n        self.email = email.lower()\n\n    def __str__(self) -> str:\n        return f"{self.name} <{self.email}>"\n\nclass Student(User):\n    def __init__(self, name: str, email: str):\n        super().__init__(name, email)\n        self._progress = 0\n\n    @property\n    def progress(self) -> int:\n        return self._progress\n\n    @progress.setter\n    def progress(self, value: int) -> None:\n        if not (0 <= value <= 100): raise ValueError("Progress must be 0..100")\n        self._progress = value`,
      ],
      examples:
        "Example 1 — Protected Validation via @property:\ns = Student('Arjun', 'arjun@vinix.in')\ns.progress = 80   # Valid\n# s.progress = 150 -> Raises ValueError('Progress must be 0..100')!\n\nExample 2 — Polymorphism Across Subclasses:\nCalling `for member in [Student(...), Instructor(...)]: print(member.describe())` dispatches each class's own implementation cleanly!",
      practicalDemo:
        "Create a `Course` class tracking enrolled students with a `@property` price setter rejecting negative fees, plus a `PremiumCourse` subclass adding mentor hours.",
      realWorldUseCases:
        "SQLAlchemy/Django ORM models, PyTorch `nn.Module` architectures, game entities, and domain-driven business services.",
      summary:
        "Combine classes, super() inheritance, @property validation, and __str__ dunder methods to design clean, extensible Python models.",
    },
    "File Handling": {
      introduction:
        "Programs persist logs, user exports, configuration settings, and JSON/CSV reports to disk safely using Python's `with open(...)` context managers and the modern object-oriented `pathlib` module.",
      explanation:
        "ALWAYS open files inside a `with open(path, mode, encoding='utf-8') as f:` block! The context manager guarantees the file handle closes automatically even if an exception occurs mid-read/write, preventing file-descriptor leaks and corrupted buffers. Know the modes: `'r'` (read), `'w'` (overwrite/create), `'a'` (append/create), `'x'` (exclusive create — fails if exists). Use `pathlib.Path` instead of string concatenation for cross-platform paths, and Python's built-in `json` and `csv` modules for structured records.",
      concepts: [
        { term: "Context Manager (`with open`) Rule", detail: "Guarantees deterministic file closing on normal exit OR exception — never leave bare open() dangling." },
        { term: "File Modes & UTF-8 Encoding", detail: "'r' read, 'w' truncate+write, 'a' append; always pass encoding='utf-8' on Windows/Linux alike." },
        { term: "Modern pathlib.Path", detail: "Path('data') / 'students.json' builds safe paths and supports .exists(), .mkdir(parents=True)." },
        { term: "Built-in json & csv Modules", detail: "json.dump/load preserves Python dicts/lists; csv.DictReader/DictWriter handles spreadsheets cleanly." },
      ],
      syntaxBlocks: [
        `# Safe JSON & Text Persistence with pathlib + Context Managers\nimport json\nfrom pathlib import Path\n\ndata_dir = Path("storage")\ndata_dir.mkdir(parents=True, exist_ok=True)\nfile_path = data_dir / "students.json"\n\nstudents = [{"name": "Ananya", "score": 95}, {"name": "Kabir", "score": 82}]\nwith file_path.open("w", encoding="utf-8") as f:\n    json.dump(students, f, indent=2)\n\nwith file_path.open("r", encoding="utf-8") as f:\n    loaded = json.load(f)\nprint("Loaded records:", len(loaded))`,
        `# Reading & Writing CSV Reports with DictReader / DictWriter\nimport csv\n\nwith open("grades.csv", "w", newline="", encoding="utf-8") as f:\n    writer = csv.DictWriter(f, fieldnames=["name", "domain", "score"])\n    writer.writeheader()\n    writer.writerow({"name": "Ananya", "domain": "Python", "score": 95})`,
      ],
      examples:
        "Example 1 — Memory-Safe Large File Line Scanning:\nwith open('server.log', encoding='utf-8') as f:\n    errors = sum(1 for line in f if 'ERROR' in line)\n# Iterates line-by-line cleanly even on a 10 GB log file without loading it all into RAM!\n\nExample 2 — Windows CSV Blank-Line Fix:\nAlways pass `newline=''` inside `open(..., 'w', newline='')` for `csv.writer` so extra blank rows aren't inserted on Windows.",
      practicalDemo:
        "Write a script using `pathlib.Path` and `with open` to save a list of course dicts as formatted JSON, append a summary line to `audit.log`, and read both back.",
      realWorldUseCases:
        "ETL pipelines, automated Excel/CSV exports, config loaders, ML dataset preprocessors, and persistent CLI apps.",
      summary:
        "Combine `with open(..., encoding='utf-8')`, `pathlib.Path`, and standard `json`/`csv` modules for safe, cross-platform storage.",
    },
    "Exception Handling": {
      introduction:
        "Robust Python applications anticipate invalid user input, missing files, network timeouts, and bad data — catching specific exceptions cleanly with `try / except / else / finally` rather than letting programs crash abruptly.",
      explanation:
        "NEVER write bare `except:` or swallow silent `except Exception: pass` — catching everything blindly hides typos, `KeyboardInterrupt`, and real bugs! Catch exact expected exceptions (`ValueError`, `FileNotFoundError`, `ZeroDivisionError`), put success-only logic inside `else:` (runs only if `try` raised nothing), put cleanup in `finally:` (always runs), and `raise` meaningful built-in or custom domain exceptions (`InsufficientFundsError`) when validation rules break.",
      concepts: [
        { term: "Catch Specific Exceptions Only", detail: "except ValueError as err: isolates expected failures instead of masking unexpected bugs with bare except:." },
        { term: "Complete try / except / else / finally", detail: "else runs strictly on zero-error success; finally ALWAYS runs for guaranteed cleanup." },
        { term: "Raising Domain Validation Errors", detail: "raise ValueError('Age must be positive') enforces clear function contracts early." },
        { term: "Custom Exception Hierarchies", detail: "class EnrollmentError(Exception): pass makes application failures explicit and catchable." },
      ],
      syntaxBlocks: [
        `# Complete try / except / else / finally Flow\ndef parse_percentage(raw: str) -> float | None:\n    try:\n        val = float(raw)\n        if not (0 <= val <= 100):\n            raise ValueError("Percentage out of 0-100 range")\n    except ValueError as err:\n        print(f"[Validation Error] {err}")\n        return None\n    else:\n        print("Parsed cleanly!")\n        return val\n    finally:\n        print("Validation check completed.")`,
        `# Custom Domain Exception Class\nclass CourseFullError(Exception):\n    pass\n\ndef enroll(seats_left: int):\n    if seats_left <= 0:\n        raise CourseFullError("Batch seats are completely filled!")`,
      ],
      examples:
        "Example 1 — Ordering Multiple except Clauses:\nPlace specific child exceptions (`FileNotFoundError`) ABOVE broader parent exceptions (`OSError`) so the specific branch isn't shadowed!\n\nExample 2 — Exception Chaining:\n`except json.JSONDecodeError as e: raise ConfigError('Bad config') from e` preserves the original root cause cleanly.",
      practicalDemo:
        "Write a safe divider/config loader catching `FileNotFoundError` and `json.JSONDecodeError` separately, using `else` and `finally`, plus a custom `InvalidScoreError`.",
      realWorldUseCases:
        "Resilient HTTP clients, config/file loaders, safe user CLI prompts, and transactional backend API error handling.",
      summary:
        "Catch specific exceptions, keep `else` for clean non-failing paths, use `finally` for cleanup, and define domain exceptions cleanly.",
    },
    "Advanced Python": {
      introduction:
        "Senior Python engineers write expressive, memory-efficient systems using Decorators (`@timer`, `@require_auth`), lazy Generators (`yield`), Context Managers, and clean standard tools like `collections` and `dataclasses`.",
      explanation:
        "A Decorator is a higher-order wrapper function (`@functools.wraps(fn)`) that injects logging, caching (`@lru_cache`), timing, or permission checks cleanly around existing functions without duplicating boilerplate. Generators compute values lazily on demand with `yield` (consuming O(1) constant memory across millions of rows instead of storing massive lists in RAM!). Pair these with `@dataclass` to eliminate repetitive `__init__`/`__repr__` boilerplate for pure data records.",
      concepts: [
        { term: "Decorators & @functools.wraps", detail: "Wrap functions cleanly with timing, retry, or auth logic while preserving original __name__ & docstring." },
        { term: "Generators (`yield`) & O(1) Memory", detail: "Produce infinite or multi-million-row streams lazily one item at a time with yield or `(x for x in ...)`." },
        { term: "@dataclass Boilerplate Killer", detail: "Auto-generates __init__, __repr__, and __eq__ cleanly from type annotations." },
        { term: "collections.Counter & defaultdict", detail: "Count frequencies in 1 line (`Counter(items)`) and avoid manual missing-key initialization." },
      ],
      syntaxBlocks: [
        `# Custom Timing Decorator + @dataclass + Generator\nimport functools\nimport time\nfrom dataclasses import dataclass\n\ndef measure_time(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kwargs):\n        t0 = time.perf_counter()\n        result = fn(*args, **kwargs)\n        print(f"{fn.__name__} took {(time.perf_counter() - t0)*1000:.2f}ms")\n        return result\n    return wrapper\n\n@dataclass\nclass TopicRecord:\n    title: str\n    minutes: int = 20`,
        `# Memory-Safe Streaming Generator (yield)\ndef stream_even_numbers(limit: int):\n    for n in range(0, limit + 1, 2):\n        yield n   # Pauses and yields 1 integer at a time (O(1) RAM!)\n\ngen = stream_even_numbers(10_000_000)\nprint(next(gen), next(gen), next(gen)) # 0 2 4`,
      ],
      examples:
        "Example 1 — 100x Speedup with `@functools.lru_cache`:\nAdding `@lru_cache(maxsize=None)` above recursive `def fib(n)` caches repeated calls transparently, turning O(2^n) into O(n)!\n\nExample 2 — Generator vs List RAM:\n`sum([x*x for x in range(10_000_000)])` builds an ~80MB+ list first; `sum(x*x for x in range(10_000_000))` uses almost zero RAM!",
      practicalDemo:
        "Implement a `@log_calls` decorator using `functools.wraps`, a Fibonacci generator using `yield`, and a `@dataclass` model for `Certificate`.",
      realWorldUseCases:
        "Flask/FastAPI `@app.get` route decorators, PyTorch streaming DataLoaders, memoization caching, and clean config schemas.",
      summary:
        "Master decorators, lazy yield generators, and dataclasses to write concise, high-performance Python.",
    },
    "Mini Project: Library Management System": {
      introduction:
        "Integrate variables, loops, OOP classes (`Book`, `Library`), exception handling, data structures, and JSON file persistence into a complete Python Library Management System.",
      explanation:
        "Design a clean `Book` `@dataclass` (`isbn`, `title`, `author`, `available_copies`) managed by a `Library` class using a `dict[str, Book]` for O(1) ISBN lookup. Enforce stock validation with custom exceptions (`BookUnavailableError`), save/load catalog state cleanly with `json` + `with open`, and filter available books using list comprehensions.",
      concepts: [
        { term: "OOP Domain Modeling (Book & Library)", detail: "Keep catalog storage and business rules cleanly inside cohesive class methods." },
        { term: "O(1) ISBN Dictionary Indexing", detail: "Store books keyed by ISBN for instant borrow/return operations." },
        { term: "Custom Exceptions on Bad Operations", detail: "Raise clear errors when borrowing 0-copy books or returning unknown ISBNs." },
        { term: "JSON Catalog Persistence", detail: "Save/load catalog automatically via pathlib + with open so borrowed state persists across runs." },
      ],
      syntaxBlocks: [
        `# library_system.py — Complete Capstone Python Project\nimport json\nfrom dataclasses import asdict, dataclass\nfrom pathlib import Path\n\nclass BookUnavailableError(Exception): pass\n\n@dataclass\nclass Book:\n    isbn: str\n    title: str\n    copies: int\n\nclass Library:\n    def __init__(self, db_file: str = "library.json"):\n        self.path = Path(db_file)\n        self.books: dict[str, Book] = {}\n\n    def add_book(self, book: Book) -> None:\n        self.books[book.isbn] = book\n        self.save()\n\n    def borrow(self, isbn: str) -> Book:\n        book = self.books.get(isbn)\n        if not book or book.copies <= 0:\n            raise BookUnavailableError(f"Book {isbn} unavailable")\n        book.copies -= 1\n        self.save()\n        return book\n\n    def save(self) -> None:\n        with self.path.open("w", encoding="utf-8") as f:\n            json.dump({k: asdict(v) for k, v in self.books.items()}, f, indent=2)`,
      ],
      examples:
        "Example 1 — Complete Borrow & Safety Flow:\nAdd `Book('978-1', 'Python Mastery', copies=1)` -> first `lib.borrow('978-1')` succeeds (copies becomes 0) -> second borrow raises `BookUnavailableError` cleanly without negative stock!",
      practicalDemo:
        "Extend the Library Management System with `return_book(isbn)`, `search_by_title(query)` comprehension, and JSON reload on startup, then submit in the Practical Lab.",
      realWorldUseCases:
        "Inventory checkout backends, campus library portals, rental tracking CLI tools, and OOP design interviews.",
      summary:
        "Congratulations on mastering Python! Submit your Library Management lab and take the final exams for your Python credential.",
    },
  },

  Java: {
    "Introduction": {
      introduction:
        "Java is a strongly typed, object-oriented, platform-independent language powering enterprise backends (Spring Boot), Android applications, high-frequency trading systems, and large-scale distributed platforms.",
      explanation:
        "Java achieves 'Write Once, Run Anywhere' (WORA) through two steps: `javac` compiles `.java` source code into architecture-neutral **bytecode** (`.class`), and the **JVM (Java Virtual Machine)** on Windows, macOS, or Linux executes that bytecode via JIT (Just-In-Time) native machine-code optimization and automatic **Garbage Collection (GC)** memory management. Every Java application starts inside `public static void main(String[] args)` inside a class matching its filename.",
      concepts: [
        { term: "JDK vs JRE vs JVM", detail: "JVM executes bytecode; JRE runs apps (JVM + core libs); JDK includes javac compiler and debugger to build apps." },
        { term: "Write Once, Run Anywhere (Bytecode)", detail: "javac produces .class bytecode runnable identically on any OS hosting a JVM." },
        { term: "Static Strong Typing", detail: "Variables declare exact types at compile time, catching entire classes of errors before execution." },
        { term: "Automatic Garbage Collection", detail: "JVM reclaims unreferenced heap objects automatically, preventing manual C-style dangling frees." },
      ],
      syntaxBlocks: [
        `// HelloVinix.java — File name MUST match public class name\npublic class HelloVinix {\n    public static void main(String[] args) {\n        System.out.println("Welcome to VINIX Java Programming!");\n        System.out.println("Arguments count: " + args.length);\n    }\n}`,
        `# Compiling & Running Java Code from Terminal\njavac HelloVinix.java     # Compiles to HelloVinix.class bytecode\njava HelloVinix           # JVM runs bytecode (Java 11+ also allows: java HelloVinix.java)`,
      ],
      examples:
        "Example 1 — Class Name / Filename Match Rule:\nPutting `public class Student` inside `Main.java` triggers a compile error: `class Student is public, should be declared in Student.java`.\n\nExample 2 — JIT Warmup Speed:\nHot loops executed thousands of times get compiled directly to native CPU instructions by the HotSpot JIT compiler.",
      practicalDemo:
        "Write a `Welcome.java` class printing your name, chosen course domain, and JVM Java version (`System.getProperty(\"java.version\")`).",
      realWorldUseCases:
        "Spring Boot microservices (Netflix, Amazon, banking), Android apps, Apache Kafka/Spark engines, and enterprise ERPs.",
      summary:
        "Java pairs compile-time type safety with portable .class bytecode and an optimizing garbage-collected JVM.",
    },
    "Environment": {
      introduction:
        "Setting up Java smoothly requires installing an LTS JDK (Java 17 or Java 21 LTS), configuring `JAVA_HOME` and `PATH`, choosing an IDE (IntelliJ IDEA / VS Code), and managing real multi-file projects with Maven or Gradle.",
      explanation:
        "Always choose an LTS JDK (17 or 21 — avoid outdated JDK 8 for new builds) and confirm `java -version` and `javac -version` match. Configure `JAVA_HOME` pointing to your JDK root folder so build tools like **Maven** (`pom.xml`) and **Gradle** (`build.gradle`) compile cleanly. Organize code inside reverse-domain packages (`package com.vinix.lms;`) matching folder hierarchy (`src/main/java/com/vinix/lms/`) to avoid naming collisions across large libraries.",
      concepts: [
        { term: "LTS JDK Selection (17 / 21)", detail: "Enterprise apps standardize on Long-Term Support JDKs offering modern records, switch expressions, and security patches." },
        { term: "JAVA_HOME & PATH Setup", detail: "IDE and Maven/Gradle inspect JAVA_HOME to locate javac and standard libraries reliably." },
        { term: "Packages & Standard Layout", detail: "package com.vinix.app; organizes classes logically under src/main/java/com/vinix/app/." },
        { term: "Maven / Gradle Build Tools", detail: "Automate third-party dependency downloads (JUnit, Spring Boot), compilation, testing, and JAR packaging." },
      ],
      syntaxBlocks: [
        `# Verify Installed JDK & Compiler Versions\njava -version\njavac -version\necho $JAVA_HOME\n\n# Standard Maven Build & Run Commands\nmvn clean compile\nmvn test\njava -jar target/vinix-app-1.0.0.jar`,
        `// Using Java Package Names & Imports\npackage com.vinix.courses;\n\nimport java.time.LocalDate;\n\npublic class CourseInfo {\n    public static void main(String[] args) {\n        System.out.println("Initialized on " + LocalDate.now());\n    }\n}`,
      ],
      examples:
        "Example 1 — Checking Mismatched `java` vs `javac`:\nIf `java -version` says 21 while `javac -version` says 8, update `PATH` so `%JAVA_HOME%\\bin` comes first!\n\nExample 2 — Executable Uber-JAR Packaging:\nRunning `mvn package` bundles compiled classes into a single `.jar` runnable anywhere via `java -jar`.",
      practicalDemo:
        "Write the terminal verification steps for JDK installation and outline a Maven directory layout containing package `com.vinix.student`.",
      realWorldUseCases:
        "Bootstrapping Spring Boot services, automated CI/CD Maven builds, Dockerized Java containers, and JUnit testing suites.",
      summary:
        "Install JDK 17/21 LTS, set JAVA_HOME cleanly, structure code in packages, and automate builds with Maven or Gradle.",
    },
    "Fundamentals": {
      introduction:
        "Java Fundamentals cover the 8 primitive data types, reference types (`String`), explicit casting vs widening, arithmetic/boolean operators, and reading console input cleanly with `Scanner`.",
      explanation:
        "Java separates 8 stack-friendly **primitives** (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) from **reference types** (`String`, arrays, objects). Use `int` / `long` (append `L`, e.g., `10_000_000_000L`) for whole numbers, `double` for decimals (`float` requires `f`), and `BigDecimal` for exact currency! NOTE: NEVER compare Strings with `==` (that checks memory address references!) — ALWAYS use `a.equals(b)`! Also remember integer division truncates: `5 / 2 == 2`, whereas `5.0 / 2 == 2.5`.",
      concepts: [
        { term: "8 Primitive Data Types", detail: "int (32-bit), long (64-bit, L), double (64-bit decimal), char ('A'), boolean (true/false), byte/short/float." },
        { term: "String Comparison: .equals() vs ==", detail: "== compares object references; ALWAYS use str1.equals(str2) for content equality!" },
        { term: "Widening vs Explicit Narrowing Cast", detail: "int -> double happens automatically; double -> int requires explicit cast `(int) 9.8` -> 9." },
        { term: "final Constants & Scanner I/O", detail: "Declare constants with `final double TAX = 0.18;`; read user input safely via Scanner." },
      ],
      syntaxBlocks: [
        `// Primitives, Explicit Casting, String .equals() & Constants\npublic class FundamentalsDemo {\n    public static void main(String[] args) {\n        final double PASS_MARK = 60.0;\n        int obtained = 43, total = 50;\n        double pct = ((double) obtained / total) * 100; // Cast avoids integer 0!\n\n        String role = new String("STUDENT");\n        System.out.println("Passed: " + (pct >= PASS_MARK));       // true (86.0%)\n        System.out.println("Role match: " + role.equals("STUDENT")); // true!\n    }\n}`,
        `// Reading Input Safely with Scanner (try-with-resources)\nimport java.util.Scanner;\n\ntry (Scanner sc = new Scanner(System.in)) {\n    System.out.print("Enter student name: ");\n    String name = sc.nextLine();\n    System.out.print("Enter score: ");\n    int score = sc.nextInt();\n    System.out.printf("Student %s scored %d%%n", name, score);\n}`,
      ],
      examples:
        "Example 1 — Integer Division Trap:\n`double avg = 5 / 2;` produces `2.0` because integer `5 / 2` evaluates BEFORE widening to double! Fix: `5.0 / 2` -> `2.5`.\n\nExample 2 — String `==` Bug:\n`new String(\"Java\") == \"Java\"` is FALSE! `new String(\"Java\").equals(\"Java\")` is ALWAYS TRUE.",
      practicalDemo:
        "Write a Java program reading a student's name and marks out of 50 with `Scanner`, casting to `double` to print accurate percentage and pass status.",
      realWorldUseCases:
        "Financial math with BigDecimal, CLI utilities, input validation, and core business logic.",
      summary:
        "Cast ints before division, compare Strings exclusively with .equals(), declare constants with final, and close Scanner cleanly.",
    },
    "Control Statements": {
      introduction:
        "Java controls program execution through `if / else if / else` statements, modern Java 14+ arrow `switch` expressions, ternary operators, and structured `for`, `while`, `do-while`, and enhanced `for-each` loops.",
      explanation:
        "Modern Java enhanced `switch` with arrow labels (`case 1 -> \"Mon\";`) eliminates forgotten `break;` fall-through bugs and can return a value directly as an expression! For loops include classic `for (int i = 0; i < n; i++)`, condition-driven `while`, guaranteed-once `do { ... } while (...)`, and read-only enhanced `for (String s : list)` for clean collection traversal without index bugs.",
      concepts: [
        { term: "if / else if & Guard Clauses", detail: "Validate error cases first and return early to prevent deeply indented blocks." },
        { term: "Modern Arrow switch Expressions", detail: "case 'A' -> ... removes break boilerplate and avoids accidental fall-through." },
        { term: "for, while, do-while Loops", detail: "Choose counted for loops for ranges, while for sentinel loops, and do-while for menu prompts." },
        { term: "break & continue Flow Control", detail: "break exits the innermost loop; continue jumps straight to the next cycle." },
      ],
      syntaxBlocks: [
        `// Modern Java Switch Expression & If-Else Grading\npublic class ControlDemo {\n    static String getGrade(int marks) {\n        if (marks < 0 || marks > 100) return "Invalid";\n        if (marks >= 90) return "A+";\n        if (marks >= 75) return "A";\n        return marks >= 60 ? "B" : "Fail";\n    }\n\n    static String getPermissions(String role) {\n        return switch (role) {\n            case "ADMIN" -> "ALL_ACCESS";\n            case "INSTRUCTOR", "MENTOR" -> "COURSE_WRITE";\n            case "STUDENT" -> "COURSE_READ";\n            default -> "GUEST";\n        };\n    }\n}`,
        `// Loops: Counted for, Enhanced for-each & while with continue/break\nString[] modules = {"Basics", "OOP", "Collections"};\nfor (String mod : modules) {\n    System.out.println("Module: " + mod);\n}\n\nfor (int i = 1; i <= 10; i++) {\n    if (i % 2 == 0) continue; // Print odds only\n    if (i > 7) break;         // Stop after 7\n    System.out.print(i + " ");\n}`,
      ],
      examples:
        "Example 1 — Menu Loop with do-while:\nA CLI bank menu uses `do { showMenu(); choice = sc.nextInt(); } while (choice != 0);` so the menu always shows at least once!\n\nExample 2 — Multi-Label Switch Case:\n`case 12, 1, 2 -> \"Winter\";` matches multiple cases cleanly with zero break statements.",
      practicalDemo:
        "Write a Java class demonstrating an `if/else` fee tier rule, a Java 14+ arrow `switch` expression returning course category, and a loop skipping multiples of 3.",
      realWorldUseCases:
        "Backend state machines, menu-driven CLI programs, batch record iteration, and billing rule evaluation.",
      summary:
        "Prefer modern arrow switch expressions, guard clauses, and enhanced for-each loops for concise, bug-free Java flow.",
    },
    "Arrays": {
      introduction:
        "Java Arrays store fixed-size contiguous collections of same-type elements in memory with instant O(1) index access — ideal for dense numeric tables, matrices, and fixed-length buffers.",
      explanation:
        "An array's length is fixed once allocated (`new int[5]`) and accessed via field `.length` (not `.length()` like String!). Attempting to read `arr[5]` or `arr[-1]` throws `ArrayIndexOutOfBoundsException` immediately (unlike C, Java always checks bounds!). Java's `java.util.Arrays` utility class provides `Arrays.sort(arr)`, `Arrays.binarySearch(arr, key)`, `Arrays.copyOf(arr, newLen)`, and `Arrays.toString(arr)` (note printing `arr` directly prints memory hash like `[I@1a2b3c`!).",
      concepts: [
        { term: "Fixed Length & Bounds Checking", detail: "Allocated once (`new int[10]`); invalid indices throw ArrayIndexOutOfBoundsException safely." },
        { term: "1D Initialization & Default Values", detail: "Numeric arrays initialize to 0/0.0, booleans to false, object references to null." },
        { term: "2D Matrices (int[][])", detail: "Store rows & columns (seating charts, gradebooks) traversed with nested loops." },
        { term: "java.util.Arrays Helpers", detail: "Arrays.toString(), Arrays.sort(), Arrays.binarySearch(), and Arrays.equals()." },
      ],
      syntaxBlocks: [
        `// 1D Array Operations & java.util.Arrays Utilities\nimport java.util.Arrays;\n\npublic class ArrayDemo {\n    public static void main(String[] args) {\n        int[] marks = {88, 72, 95, 64, 81};\n        Arrays.sort(marks);\n        System.out.println("Sorted: " + Arrays.toString(marks)); // [64, 72, 81, 88, 95]\n        System.out.println("Highest: " + marks[marks.length - 1]);\n\n        int pos = Arrays.binarySearch(marks, 88); // Returns index 3 on sorted array\n        System.out.println("Index of 88: " + pos);\n    }\n}`,
        `// 2D Matrix Traversal (Student x 3 Subject Marks)\nint[][] gradebook = {\n    {90, 85, 92},\n    {78, 88, 84}\n};\nfor (int r = 0; r < gradebook.length; r++) {\n    int sum = 0;\n    for (int score : gradebook[r]) sum += score;\n    System.out.println("Student " + (r + 1) + " Avg: " + (sum / 3.0));\n}`,
      ],
      examples:
        "Example 1 — Why `System.out.println(marks)` Prints Gibberish:\n`marks` inherits `Object.toString()` (`[I@5acf9800`) -> ALWAYS wrap with `Arrays.toString(marks)` or `Arrays.deepToString(matrix)`!\n\nExample 2 — Binary Search Precondition:\n`Arrays.binarySearch(arr, target)` ONLY returns valid indices if `arr` is already sorted via `Arrays.sort(arr)`!",
      practicalDemo:
        "Create a Java program storing 5 exam scores in an `int[]`, sorting them with `Arrays.sort`, printing min/max/average, plus summing rows of a 2x3 matrix.",
      realWorldUseCases:
        "Fixed-size telemetry buffers, game grids, DP algorithm tables, and high-throughput numeric computation.",
      summary:
        "Java arrays offer O(1) bounds-checked indexing; pair them with `Arrays.sort`/`toString` and switch to `ArrayList` when size changes dynamically.",
    },
    "Methods": {
      introduction:
        "Methods define reusable actions inside classes — supporting strong return types, parameters, Method Overloading (same name, different parameter signatures), `static` vs instance binding, and recursion.",
      explanation:
        "EVERY parameter in Java passes strictly **by value** — meaning changing a primitive parameter inside a method never changes the caller's variable, while passing an object/array passes a copy of its *reference* (letting the method mutate fields inside that shared object, though reassigning `param = newObj` does not change the caller's reference). **Method Overloading** resolves which version runs at compile time based strictly on parameter types/count (NOT return type alone!). Distinguish `static` utility methods (`Math.max`) from instance methods requiring an object (`student.enroll()`).",
      concepts: [
        { term: "Method Signature & Overloading", detail: "Define `area(double r)` and `area(double w, double h)` cleanly with distinct parameter lists." },
        { term: "Static vs Instance Methods", detail: "static belongs to the class (`Course.count()`); instance methods read `this` object fields." },
        { term: "Strict Pass-by-Value Rule", detail: "Primitives copy value; objects copy reference value (can mutate object contents, not swap caller variable)." },
        { term: "Varargs (`int... nums`) & Recursion", detail: "Varargs accepts 0..N arguments cleanly as an internal array; recursion needs a clear base case." },
      ],
      syntaxBlocks: [
        `// Method Overloading, Varargs & Recursive Factorial\npublic class MathUtils {\n    public static int add(int a, int b) { return a + b; }\n    public static double add(double a, double b) { return a + b; }\n\n    public static int sumAll(int... numbers) {\n        int total = 0;\n        for (int n : numbers) total += n;\n        return total;\n    }\n\n    public static long factorial(int n) {\n        if (n <= 1) return 1; // Base case stops infinite recursion!\n        return n * factorial(n - 1);\n    }\n}`,
      ],
      examples:
        "Example 1 — Invalid Overload by Return Type:\n`int calc(int x)` and `double calc(int x)` FAIL to compile together because callers calling `calc(5)` are ambiguous!\n\nExample 2 — Calling Varargs Cleanly:\n`MathUtils.sumAll(10, 20, 30, 40)` returns `100` without manually creating an `int[]{...}`.",
      practicalDemo:
        "Write a class with overloaded `calculateFee` methods (base vs with discount %), a `varargs` average helper, and a recursive power/factorial method.",
      realWorldUseCases:
        "Builder/factory methods, API overloads with optional configs, tree traversal recursion, and utility classes.",
      summary:
        "Design cohesive methods with clear return types, safe overloads differentiated by parameters, varargs, and explicit recursion base cases.",
    },
    "OOP": {
      introduction:
        "Java is fundamentally object-oriented: classes serve as blueprints combining encapsulated fields and methods into objects created on the heap via `new` and initialized with constructors.",
      explanation:
        "Use `private` access modifiers on fields (`private double balance;`) and expose controlled `public` getters/setters (`deposit()`, `getBalance()`) so objects never enter invalid states. Provide constructors (`this.name = name;` resolves parameter shadowing and `this(...)` chains overloaded constructors cleanly). Remember: once you define *any* custom constructor, Java no longer generates a default no-arg constructor automatically! Use `static` only for class-wide counters/constants, and prefer composition over brittle hierarchies.",
      concepts: [
        { term: "Encapsulation (`private` + getters/setters)", detail: "Protects invariants (e.g., disallowing negative price/balance) behind public methods." },
        { term: "Constructors & `this` Chaining", detail: "Initialize objects cleanly; `this(name, 0)` avoids duplicating validation across overloaded constructors." },
        { term: "Access Modifiers (private, protected, public)", detail: "Control visibility inside class, subclasses/package, or everywhere." },
        { term: "Java 17+ `record` Classes", detail: "`record Student(int id, String name) {}` generates immutable fields, constructor, equals, hashCode, toString in 1 line!" },
      ],
      syntaxBlocks: [
        `// Encapsulated Class with Constructor Chaining & Validation\npublic class Course {\n    private final String title;\n    private int topicsCount;\n    private static int totalCourses = 0;\n\n    public Course(String title) { this(title, 10); } // Constructor chaining\n\n    public Course(String title, int topicsCount) {\n        if (topicsCount <= 0) throw new IllegalArgumentException("Topics must be > 0");\n        this.title = title;\n        this.topicsCount = topicsCount;\n        totalCourses++;\n    }\n    public String getTitle() { return title; }\n    public static int getTotalCourses() { return totalCourses; }\n}`,
        `// Concise Immutable Data Record (Java 16+)\npublic record StudentDTO(int id, String name, String domain) {}`,
      ],
      examples:
        "Example 1 — Invariant Protection:\nCalling `new Course(\"SQL\", -5)` throws `IllegalArgumentException` immediately — impossible to create a broken object!\n\nExample 2 — Instant DTO with `record`:\n`var dto = new StudentDTO(1, \"Diya\", \"Java\"); System.out.println(dto.name());` replaces 45 lines of getter/equals boilerplate!",
      practicalDemo:
        "Design an encapsulated `StudentAccount` class with private `name` and `score` fields, overloaded constructors via `this()`, a guarded `setScore(0..100)`, and a Java `record`.",
      realWorldUseCases:
        "Spring Boot domain entities & DTO records, banking accounts, e-commerce order models, and thread-safe singletons.",
      summary:
        "Hide mutable fields with private, enforce invariants inside constructors/setters, chain with `this()`, and use `record` for immutable data.",
    },
    "Inheritance": {
      introduction:
        "Inheritance lets specialized subclasses (`Mentor`, `Admin`) reuse and extend common state and behavior from a parent superclass (`User`) via `extends`, while enabling **Runtime Polymorphism** through method overriding.",
      explanation:
        "Java supports single class inheritance (`class Dog extends Animal`) to avoid C++ diamond ambiguity. Subclass constructors MUST call `super(...)` as their very first line to initialize parent state. Annotate overridden methods with **`@Override`** so the compiler immediately catches typos in method names or signatures! When calling `User u = new Admin(...); u.getDashboard();`, **Dynamic Method Dispatch** invokes `Admin`'s version at runtime based on the actual object type, not the variable reference type. Mark classes/methods `final` when subclassing must be prevented.",
      concepts: [
        { term: "`extends` & `super()` Chaining", detail: "Reuses parent fields/methods; super(...) initializes parent constructor state first." },
        { term: "`@Override` Compiler Safety", detail: "Always annotate overridden methods with @Override so misspelled method signatures fail to compile." },
        { term: "Runtime Polymorphism (Dynamic Dispatch)", detail: "Parent reference `User u = new Student()` runs Student's overridden method dynamically." },
        { term: "`final` Prevention & `Object` Root", detail: "Every class inherits Object (equals, hashCode, toString); `final` blocks inheritance/overriding." },
      ],
      syntaxBlocks: [
        `// Parent Superclass & Overridden Subclass with super() and @Override\nclass Member {\n    protected final String name;\n    public Member(String name) { this.name = name; }\n    public String roleAccess() { return "Standard Member"; }\n}\n\nclass AdminMember extends Member {\n    private final int level;\n    public AdminMember(String name, int level) {\n        super(name); // Must be first line!\n        this.level = level;\n    }\n    @Override\n    public String roleAccess() {\n        return "Admin Level " + level + " (" + name + ")";\n    }\n}`,
        `// Runtime Polymorphism Across Mixed Subclasses\nMember[] team = { new Member("Riya"), new AdminMember("Vishal", 1) };\nfor (Member m : team) {\n    System.out.println(m.roleAccess()); // Dynamic dispatch calls right method!\n}`,
      ],
      examples:
        "Example 1 — Overloading vs Overriding:\nOverloading = SAME class, SAME name, DIFFERENT parameters (compile-time). Overriding = SUBCLASS, EXACT SAME signature, `@Override` (runtime).\n\nExample 2 — Why Prefer Composition Over Deep Inheritance:\nIf a `Student` *has a* `Certificate`, store a `Certificate` field (composition) rather than `extends Certificate`!",
      practicalDemo:
        "Implement a `Payment` superclass with `process(double amount)` and two subclasses (`CardPayment`, `UpiPayment`) overriding `process` cleanly in a polymorphic loop.",
      realWorldUseCases:
        "Payment gateway strategies, UI component hierarchies, Spring Security UserDetails, and plugin drivers.",
      summary:
        "Initialize parents via super(), guard overrides with @Override, leverage dynamic dispatch, and prefer composition when relationships are 'has-a'.",
    },
    "Abstraction": {
      introduction:
        "Abstraction hides complex internal mechanics behind clean contracts — letting callers talk to a stable `PaymentGateway` or `NotificationService` interface without caring whether Stripe, Razorpay, or Email handles the internals.",
      explanation:
        "Java gives two abstraction tools: **Abstract Classes** (`abstract class`) and **Interfaces** (`interface`). Use an `abstract class` when closely related classes share common state (instance fields, constructors) alongside abstract methods (`abstract void pay()`). Use an `interface` when unrelated classes agree to satisfy a capability contract (`Comparable`, `Serializable`, `Payable`) — a class can `implements` MANY interfaces! Since Java 8+, interfaces also support `default` methods and `@FunctionalInterface` contracts usable with lambdas.",
      concepts: [
        { term: "Abstract Class vs Interface", detail: "Abstract classes hold instance fields & constructors (single extends); Interfaces define multi-implementable contracts." },
        { term: "Multiple Interface Implementation", detail: "class Report implements Printable, Exportable {} overcomes single-class inheritance cleanly." },
        { term: "Interface `default` & `static` Methods", detail: "Add non-breaking helper methods inside interfaces without breaking existing implementers." },
        { term: "@FunctionalInterface & Lambdas", detail: "Single-abstract-method interfaces (Runnable, Comparator) accept crisp `() -> ...` lambdas." },
      ],
      syntaxBlocks: [
        `// Capability Contract via Interface + Default Method\ninterface CertificateIssuer {\n    String issue(String studentName); // Abstract contract\n\n    default void printReceipt(String studentName) {\n        System.out.println("Issued: " + issue(studentName));\n    }\n}\n\nclass PdfIssuer implements CertificateIssuer {\n    @Override\n    public String issue(String studentName) {\n        return "PDF-CERT-" + studentName.toUpperCase();\n    }\n}`,
        `// Abstract Base Class Sharing Common State\nabstract class CourseExam {\n    protected final String title;\n    CourseExam(String title) { this.title = title; }\n    public abstract int passingPercentage();\n}`,
      ],
      examples:
        "Example 1 — Swapping Mock vs Production Gateways Easily:\nProgramming against `CertificateIssuer issuer = new PdfIssuer();` lets tests inject `new FakeIssuer()` without editing business code!\n\nExample 2 — Functional Interface Lambda:\n`CertificateIssuer quick = name -> \"VNX-\" + name;` works cleanly with 1 abstract method!",
      practicalDemo:
        "Create a `Notifier` interface (`send(String msg)`) with a `default` log helper, implemented by `EmailNotifier` and a lambda expression.",
      realWorldUseCases:
        "Dependency Injection in Spring Boot (`Repository` interfaces), JDBC database drivers, strategy patterns, and unit-test mocking.",
      summary:
        "Program against interfaces for loose coupling and multi-capability contracts; use abstract classes only to share core stateful code.",
    },
    "Exception Handling": {
      introduction:
        "Java separates normal business logic from failure recovery with compile-time **Checked Exceptions**, runtime **Unchecked Exceptions**, automatic resource closing (`try-with-resources`), and custom exception types.",
      explanation:
        "All exceptions inherit `Throwable` -> `Exception`. **Checked exceptions** (`IOException`, `SQLException`) MUST be caught or declared via `throws` in the method signature; **Unchecked exceptions** (`RuntimeException`: `NullPointerException`, `IllegalArgumentException`) indicate programming bugs or validation failures and do not force `throws`. NEVER write empty `catch (Exception e) {}` blocks! Always use **`try-with-resources`** (`try (BufferedReader br = ...)` ) on files, DB connections, and Scanners so resources auto-close safely without manual `finally` leaks.",
      concepts: [
        { term: "Checked vs Unchecked Exceptions", detail: "Checked (IOException) enforces caller handling at compile time; Unchecked (RuntimeException) flags bugs/bad input." },
        { term: "try / catch / finally & Multi-Catch", detail: "Catch specific exceptions first (`catch (FileNotFoundException | SecurityException e)`)." },
        { term: "try-with-resources (AutoCloseable)", detail: "`try (var res = ...)` closes streams/connections automatically on normal return OR crash." },
        { term: "`throw` & Custom Domain Exceptions", detail: "Extend RuntimeException or Exception (`class EnrollmentClosedException`) for clear API error contracts." },
      ],
      syntaxBlocks: [
        `// Auto-Closing Files Cleanly with try-with-resources\nimport java.io.*;\n\npublic class FileReaderSafe {\n    public static String readFirstLine(String path) throws IOException {\n        try (BufferedReader br = new BufferedReader(new FileReader(path))) {\n            return br.readLine();\n        } // Automatically closes BufferedReader even if readLine throws!\n    }\n}`,
        `// Custom Exception & try / catch / finally Recovery\nclass InsufficientMarksException extends RuntimeException {\n    public InsufficientMarksException(String msg) { super(msg); }\n}\n\npublic class ExamService {\n    public static void verifyPass(int marks) {\n        if (marks < 60) throw new InsufficientMarksException("Scored " + marks + "% (< 60%)");\n    }\n}`,
      ],
      examples:
        "Example 1 — Catch Order Compilation Error:\nPutting `catch (Exception e)` BEFORE `catch (IOException e)` fails to compile because the specific IOException block becomes unreachable!\n\nExample 2 — Avoiding NullPointerException:\nPrefer `Objects.requireNonNull(user)` or `\"ADMIN\".equals(role)` instead of `role.equals(\"ADMIN\")` when `role` could be null!",
      practicalDemo:
        "Write a `try-with-resources` file loader catching `FileNotFoundException` vs `IOException`, plus a custom `DuplicateEnrollmentException` thrown cleanly.",
      realWorldUseCases:
        "Spring `@ControllerAdvice` global error mappers, resilient JDBC queries, file parsers, and REST validation errors.",
      summary:
        "Prefer try-with-resources for AutoCloseable assets, catch specific exceptions cleanly, and model domain failures with custom exceptions.",
    },
    "Collections": {
      introduction:
        "Because raw arrays cannot grow dynamically, the Java Collections Framework (`List`, `Set`, `Map`, `Queue`) backed by Generics (`<Student>`) gives type-safe, high-performance data structures for virtually every task.",
      explanation:
        "Declare variables using interfaces (`List<String> list = new ArrayList<>()`) rather than concrete implementations so you can swap `ArrayList` <-> `LinkedList` effortlessly. Pick `ArrayList` for fast indexed reads/appends, `HashSet` (O(1) unique membership) or `TreeSet` (sorted unique), and `HashMap<K, V>` for O(1) key-value lookup (`map.getOrDefault(k, 0)`, `map.computeIfAbsent(...)`). Always override BOTH `equals()` and `hashCode()` together whenever custom objects enter a `HashSet` or act as `HashMap` keys!",
      concepts: [
        { term: "List (ArrayList vs LinkedList)", detail: "ArrayList offers fast O(1) get(i) and cache-friendly iteration; LinkedList/ArrayDeque shine for Queue/Deque ops." },
        { term: "Set (HashSet, LinkedHashSet, TreeSet)", detail: "HashSet = O(1) unique; LinkedHashSet = insertion-ordered unique; TreeSet = sorted O(log n) unique." },
        { term: "Map (HashMap, TreeMap)", detail: "Key-value storage with .getOrDefault(), .putIfAbsent(), .entrySet() iteration, and immutable Map.of()." },
        { term: "Generics & Comparable/Comparator", detail: "`List<Student>` enforces compile-time type safety; Comparator.comparing(Student::score) sorts cleanly." },
      ],
      syntaxBlocks: [
        `// Type-Safe ArrayList, HashSet & Comparator Sorting\nimport java.util.*;\n\nrecord Learner(String name, int score) {}\n\npublic class CollectionDemo {\n    public static void main(String[] args) {\n        List<Learner> learners = new ArrayList<>(List.of(\n            new Learner("Riya", 91), new Learner("Aman", 84), new Learner("Diya", 97)\n        ));\n        learners.sort(Comparator.comparingInt(Learner::score).reversed());\n        System.out.println("Top: " + learners.get(0)); // Diya (97)\n    }\n}`,
        `// HashMap Frequency Counter & Safe getOrDefault\nMap<String, Integer> counts = new HashMap<>();\nfor (String domain : List.of("Java", "SQL", "Java", "AI")) {\n    counts.put(domain, counts.getOrDefault(domain, 0) + 1);\n}\ncounts.forEach((k, v) -> System.out.println(k + " -> " + v));`,
      ],
      examples:
        "Example 1 — Fast `Map.of` / `List.of` Immutability Gotcha:\n`List.of(\"A\", \"B\").add(\"C\")` throws `UnsupportedOperationException`! Wrap in `new ArrayList<>(List.of(...))` if mutations are needed.\n\nExample 2 — Iterator Removal Safety:\nNever call `list.remove(x)` inside a `for-each` loop (`ConcurrentModificationException`)! Use `list.removeIf(s -> s.score() < 60)` instead!",
      practicalDemo:
        "Write a Java program tracking unique enrolled emails in a `HashSet`, course enrollments per domain in a `HashMap`, and sorting learners by score desc.",
      realWorldUseCases:
        "In-memory caches, API response sorting/grouping, deduplicating event streams, and graph/BFS queues (`ArrayDeque`).",
      summary:
        "Code against List/Set/Map interfaces with Generics, use ArrayList/HashSet/HashMap by default, and use removeIf/Comparators cleanly.",
    },
    "Advanced Java": {
      introduction:
        "Modern Java (Java 8 through 21+) transforms verbose imperative loops into expressive **Streams**, **Lambdas**, **`Optional<T>`** null-safety, and scalable **Concurrency** (`ExecutorService`, `CompletableFuture`, Virtual Threads).",
      explanation:
        "Use `Optional<Student>` as return types when a lookup might find nothing — forcing callers to handle missing records cleanly via `.orElse(...)` or `.orElseThrow(...)` instead of crashing with `NullPointerException`! Chain declarative Stream pipelines (`.stream().filter(...).map(...).sorted(...).toList()`) for collection transformations (note Streams are lazy and single-use!). For concurrent background I/O, submit tasks to thread pools (`ExecutorService` / Java 21 `Executors.newVirtualThreadPerTaskExecutor()`) instead of spawning unbounded raw `new Thread()` instances.",
      concepts: [
        { term: "Stream API Pipelines", detail: "Chain lazy filter/map/sorted steps followed by terminal toList(), count(), or Collectors.groupingBy()." },
        { term: "Method References & Lambdas", detail: "`Student::name` and `s -> s.score() >= 80` replace anonymous inner classes concisely." },
        { term: "`Optional<T>` Null Safety", detail: "Eliminates unexpected NullPointerExceptions via .map(), .orElse(), and .orElseThrow()." },
        { term: "ExecutorService & CompletableFuture", detail: "Run async tasks cleanly across thread pools (or lightweight Java 21 Virtual Threads) without OOM." },
      ],
      syntaxBlocks: [
        `// Declarative Stream Pipeline + Grouping + Optional\nimport java.util.*;\nimport java.util.stream.Collectors;\n\nrecord ExamScore(String name, String domain, int score) {}\n\npublic class ModernJavaDemo {\n    public static void main(String[] args) {\n        List<ExamScore> rows = List.of(\n            new ExamScore("Ananya", "Java", 94),\n            new ExamScore("Kabir", "SQL", 52),\n            new ExamScore("Meera", "Java", 88)\n        );\n\n        List<String> topNames = rows.stream()\n            .filter(r -> r.score() >= 80)\n            .sorted(Comparator.comparingInt(ExamScore::score).reversed())\n            .map(ExamScore::name)\n            .toList();\n\n        Optional<ExamScore> firstSql = rows.stream().filter(r -> r.domain().equals("SQL")).findFirst();\n        System.out.println("Top: " + topNames + " | SQL score: " + firstSql.map(ExamScore::score).orElse(0));\n    }\n}`,
        `// Bounded Thread Pool Execution with ExecutorService\nimport java.util.concurrent.*;\n\ntry (ExecutorService pool = Executors.newFixedThreadPool(4)) {\n    Future<String> res = pool.submit(() -> "Async report ready on " + Thread.currentThread().getName());\n    System.out.println(res.get());\n}`,
      ],
      examples:
        "Example 1 — Grouping Average Score by Domain in 1 Pipeline:\nMap<String, Double> avgByDomain = rows.stream().collect(Collectors.groupingBy(ExamScore::domain, Collectors.averagingInt(ExamScore::score)));\n\nExample 2 — Stream Reuse Trap:\nCalling two terminal ops on the same `Stream` throws `IllegalStateException: stream has already been operated upon` -> create a fresh `.stream()` from the List.",
      practicalDemo:
        "Refactor a loop over student scores into a Java Stream returning top-3 sorted names, plus an `Optional.orElseThrow()` lookup and an `ExecutorService` task.",
      realWorldUseCases:
        "High-throughput microservice pipelines, reactive async Spring endpoints, batch data aggregation, and null-safe service layers.",
      summary:
        "Streams, Optionals, method references, and managed Executors unlock concise, null-safe, concurrent modern Java.",
    },
    "Mini Project: Banking Management System": {
      introduction:
        "Synthesize Java OOP encapsulation, inheritance (`SavingsAccount`, `CurrentAccount`), interfaces, custom exceptions (`InsufficientBalanceException`), `BigDecimal`/precision balances, `HashMap` account lookup, and transaction history into a complete Banking Management System.",
      explanation:
        "A reliable banking core protects every account invariant behind synchronized/atomic methods: deposits reject `amount <= 0`, withdrawals reject amounts exceeding balance (raising a custom exception rather than going silently negative), `transfer()` performs debit + credit cleanly, and `HashMap<String, BankAccount>` looks up account numbers in O(1).",
      concepts: [
        { term: "Encapsulated Account Hierarchy", detail: "Abstract `BankAccount` base class + `SavingsAccount` interest calculation via @Override." },
        { term: "Custom Domain Exceptions", detail: "InsufficientBalanceException & InvalidAmountException prevent invalid ledger states." },
        { term: "O(1) HashMap Ledger + Audit Log", detail: "Index accounts by accountNumber and record an immutable List<String> transaction trail." },
        { term: "Atomic Transfer Method", detail: "Withdraws from source first (validating funds) before crediting destination." },
      ],
      syntaxBlocks: [
        `// BankSystem.java — Complete Capstone Java Architecture\nimport java.util.*;\n\nclass InsufficientBalanceException extends RuntimeException {\n    public InsufficientBalanceException(String msg) { super(msg); }\n}\n\nclass BankAccount {\n    private final String accountNo;\n    private final String holder;\n    private double balance;\n    private final List<String> ledger = new ArrayList<>();\n\n    public BankAccount(String accountNo, String holder, double initial) {\n        this.accountNo = accountNo; this.holder = holder; this.balance = initial;\n        ledger.add("OPEN +" + initial);\n    }\n\n    public void deposit(double amt) {\n        if (amt <= 0) throw new IllegalArgumentException("Deposit must be > 0");\n        balance += amt;\n        ledger.add("DEPOSIT +" + amt);\n    }\n\n    public void withdraw(double amt) {\n        if (amt > balance) throw new InsufficientBalanceException("Shortfall for " + accountNo);\n        balance -= amt;\n        ledger.add("WITHDRAW -" + amt);\n    }\n\n    public double getBalance() { return balance; }\n}`,
      ],
      examples:
        "Example 1 — Safe Account Transfer:\n`bank.transfer(\"ACC101\", \"ACC102\", 500)`: If ACC101 holds only 200, `withdraw(500)` throws `InsufficientBalanceException` BEFORE ACC102 receives a single rupee!",
      practicalDemo:
        "Complete `BankService` managing a `HashMap<String, BankAccount>`, adding `transfer()`, printing transaction history with Streams, and submitting in the Practical Lab.",
      realWorldUseCases:
        "Core banking ledgers, fintech wallet APIs, e-commerce escrow accounts, and Java LLD interviews.",
      summary:
        "Congratulations on completing Java! Practice the Banking System lab and pass the module and final exams for your Java certificate.",
    },
  },

  "C Programming": {
    "Introduction": {
      introduction:
        "C is the foundational procedural systems programming language created by Dennis Ritchie at Bell Labs — powering the Linux kernel, Windows/macOS cores, Git, PostgreSQL, Python's CPython runtime, and billions of embedded microcontrollers.",
      explanation:
        "Unlike interpreted Python or garbage-collected Java, C compiles directly via `gcc` into raw CPU machine instructions with zero runtime overhead and direct hardware memory access via pointers. Every C program executes through four build phases (Preprocess `#include` -> Compile to Assembly -> Assemble to `.o` object file -> Link libraries into executable) and starts at `int main(void)` returning `0` to the OS on clean exit.",
      concepts: [
        { term: "Compiled Machine Performance", detail: "gcc translates C directly into native CPU machine instructions with predictable speed." },
        { term: "Preprocessor Directives (#include)", detail: "`#include <stdio.h>` imports standard I/O declarations like printf and scanf before compilation." },
        { term: "Entry Point int main(void)", detail: "Execution always begins at main(); returning 0 signals normal success to the shell." },
        { term: "Manual Memory Discipline", detail: "Gives complete control over stack frames and heap allocations (malloc/free) without GC pauses." },
      ],
      syntaxBlocks: [
        `// hello.c — Standard C Program Structure\n#include <stdio.h>\n\nint main(void) {\n    printf("Welcome to VINIX C Programming!\\n");\n    return 0;\n}`,
        `# Compiling with Strict Warnings Enabled (Always use -Wall -Wextra!)\ngcc -Wall -Wextra -std=c11 hello.c -o hello\n./hello`,
      ],
      examples:
        "Example 1 — Returning Non-Zero Exit Status:\nReturning `1` from `main()` tells scripts (`./app && echo OK`) that an error occurred cleanly.\n\nExample 2 — Why `-Wall -Wextra` Flags Matter:\ngcc warns immediately about uninitialized variables, missing return statements, and wrong `printf` format specifiers!",
      practicalDemo:
        "Write a C program printing a 3-line formatted welcome banner using `\\n` and `\\t` escape sequences and compile conceptually with `-Wall -Wextra`.",
      realWorldUseCases:
        "Operating system kernels, embedded IoT firmware (ESP32/Arduino/ARM), high-speed database engines, and network drivers.",
      summary:
        "C delivers bare-metal native execution speed and exposes exact hardware memory behavior every systems engineer must know.",
    },
    "Environment Setup": {
      introduction:
        "Setting up a reliable C workflow requires installing a modern C compiler (GCC on Linux/MinGW-w64 on Windows or Clang on macOS), enabling strict compiler flags, and learning step-by-step debugging with `gdb`.",
      explanation:
        "Compile source files with `-Wall -Wextra -Werror` during learning so subtle undefined behavior never slips silently past the compiler. For multi-file C projects (`main.c`, `math_utils.c`), declare shared function prototypes inside header files (`math_utils.h`) guarded by `#ifndef MATH_UTILS_H / #define MATH_UTILS_H ... #endif` include guards to prevent duplicate declarations! Compile with `-g` to attach debug symbols for `gdb` breakpoint inspection.",
      concepts: [
        { term: "GCC / Clang Compiler Toolchain", detail: "gcc -std=c17 -Wall -Wextra catches bugs early and targets modern standard C." },
        { term: "Header Files (.h) & Include Guards", detail: "Separate interface declarations (.h) from implementation (.c) safely using #ifndef/#define/#endif." },
        { term: "Multi-File Linking & Makefiles", detail: "Compile separate .c files into .o objects and link together cleanly." },
        { term: "Debug Symbols (-g) & Sanitizers", detail: "`gcc -g -fsanitize=address` catches memory buffer overflows and leaks immediately during testing." },
      ],
      syntaxBlocks: [
        `// student_utils.h — Safe Include Guard Pattern\n#ifndef STUDENT_UTILS_H\n#define STUDENT_UTILS_H\n\ndouble compute_percentage(int obtained, int total);\n\n#endif`,
        `# Verifying Compiler & Building Debug Binary with AddressSanitizer\ngcc --version\ngcc -std=c17 -Wall -Wextra -g main.c student_utils.c -o app`,
      ],
      examples:
        "Example 1 — Why Header Guards Stop Errors:\nIf both `a.c` and `b.h` include `types.h`, `#ifndef TYPES_H` ensures structs inside `types.h` compile ONLY ONCE!\n\nExample 2 — AddressSanitizer Detection:\nCompiling with `-fsanitize=address` pinpoints exact line numbers on out-of-bounds array reads!",
      practicalDemo:
        "Write a header file `course.h` with `#ifndef` include guard declaring `void print_summary(int topics);`, plus the GCC build command with `-Wall -Wextra -g`.",
      realWorldUseCases:
        "Firmware build pipelines, C library packaging, CMake/Makefile automation, and catching memory bugs early.",
      summary:
        "Always compile C with -Wall -Wextra, protect headers with include guards, and inspect bugs with -g and sanitizers.",
    },
    "Variables": {
      introduction:
        "Variables in C reserve strongly typed bytes directly in memory — you declare exact bit-widths (`int`, `double`, `char`) and match exact `printf`/`scanf` format specifiers (`%d`, `%f`, `%c`).",
      explanation:
        "In C, reading an **uninitialized local variable** (`int x; printf(\"%d\", x);`) reads random stack garbage (Undefined Behavior) — ALWAYS initialize variables on declaration! Check exact byte sizes on your machine using `sizeof(int)` (`4` bytes typically, holding approx `-2.14B` to `+2.14B`). Match `printf`/`scanf` specifiers carefully (`%d` for `int`, `%ld` for `long`, `%lf` for `scanf` into `double`, `%c` for `char`) — and always pass `&` (address-of) to `scanf`!",
      concepts: [
        { term: "Core C Data Types & sizeof()", detail: "char (1 byte), int (usually 4 bytes), float (4 bytes), double (8 bytes), plus signed/unsigned modifiers." },
        { term: "Initialization Prevents Garbage Reads", detail: "Stack locals do NOT auto-zero; always write `int count = 0;`!" },
        { term: "Format Specifiers (%d, %f, %lf, %c)", detail: "printf uses %f/%lf for double; scanf REQUIRES %lf for double and &var address-of!" },
        { term: "const Constants & Explicit Cast", detail: "`const double PI = 3.14159;` marks read-only values; `(double)a / b` prevents integer truncation." },
      ],
      syntaxBlocks: [
        `// Variables, sizeof(), Type Sizes & Format Specifiers\n#include <stdio.h>\n\nint main(void) {\n    const int TOTAL_MARKS = 100;\n    int obtained = 84;\n    char grade = 'A';\n    double pct = ((double)obtained / TOTAL_MARKS) * 100.0;\n\n    printf("Marks: %d/%d (%.2f%%) | Grade: %c\\n", obtained, TOTAL_MARKS, pct, grade);\n    printf("Size of int=%zu bytes, double=%zu bytes\\n", sizeof(int), sizeof(double));\n    return 0;\n}`,
        `// Safe User Input with scanf (Note '&' address-of & space before %c!)\nint age = 0;\ndouble gpa = 0.0;\nprintf("Enter age and GPA: ");\nscanf("%d %lf", &age, &gpa); // %lf mandatory for scanf double!`,
      ],
      examples:
        "Example 1 — `scanf(\" %c\", &ch)` Whitespace Trap:\nAfter pressing Enter for `%d`, a `'\\n'` stays in stdin buffer! Putting a leading space `\" %c\"` skips leftover whitespace cleanly.\n\nExample 2 — Integer Overflow Awareness:\n`int` holds up to ~2.14 billion; use `long long` (`%lld`) for larger counts or timestamps.",
      practicalDemo:
        "Write a C program reading two integers and a double radius via `scanf`, displaying `sizeof` each type and formatted output with 2 decimal places.",
      realWorldUseCases:
        "Embedded sensor register mapping, binary file protocol headers, numeric simulations, and fast CLI calculators.",
      summary:
        "Initialize every C variable, verify byte sizes with sizeof(), cast before division, and pass `&` with matching scanf specifiers.",
    },
    "Operators": {
      introduction:
        "C operators span arithmetic (`%` modulo), relational/logical checks (`&&`, `||`, `!`), prefix vs postfix increment (`++i` vs `i++`), ternary (`? :`), and low-level **Bitwise operators** (`&`, `|`, `^`, `<<`, `>>`) crucial for embedded flags.",
      explanation:
        "Notice C treats `0` as FALSE and ANY non-zero integer as TRUE (`!0 == 1`, `42` is truthy). Logical `&&` and `||` short-circuit (so `ptr != NULL && *ptr == 5` never dereferences a NULL pointer!). Distinguish `++x` (increments FIRST, returns new value) from `x++` (returns old value FIRST, then increments) — and NEVER modify the same variable twice inside one expression like `i = i++ + ++i;` (Undefined Behavior!). Bitwise operators manipulate individual hardware bits cleanly (`x << 1` multiplies by 2).",
      concepts: [
        { term: "Arithmetic & Integer Truncation", detail: "`7 / 2 == 3` in integer math; `7 % 2 == 1` finds remainders cleanly." },
        { term: "Prefix (++x) vs Postfix (x++)", detail: "Pre-increment updates before yielding; post-increment yields old value before updating." },
        { term: "Logical Short-Circuiting (&&, ||)", detail: "Safely guard `denom != 0 && (num / denom > 2)` from divide-by-zero crashes." },
        { term: "Bitwise Operators (& | ^ ~ << >>)", detail: "Set (`flags |= MASK`), clear (`flags &= ~MASK`), or test (`flags & MASK`) individual bits in hardware registers." },
      ],
      syntaxBlocks: [
        `// Relational, Short-Circuit Guard, Ternary & Pre/Post Increment\n#include <stdio.h>\n\nint main(void) {\n    int a = 5, b = 5;\n    printf("Pre: %d, Post: %d\\n", ++a, b++); // Prints Pre: 6, Post: 5 (b now 6)\n\n    int total = 100, count = 0;\n    double avg = (count != 0) ? ((double)total / count) : 0.0; // Safe division guard\n    printf("Safe Avg: %.1f\\n", avg);\n    return 0;\n}`,
        `// Embedded Bitmask Flags Using Bitwise &, |, ^, <<\nunsigned int READ = 1 << 0;  // 0001 (1)\nunsigned int WRITE = 1 << 1; // 0010 (2)\nunsigned int perms = READ | WRITE; // 0011 (3)\nif (perms & WRITE) printf("Write permission enabled\\n");\nperms &= ~WRITE;             // Clear WRITE bit cleanly`,
      ],
      examples:
        "Example 1 — Fast Odd/Even Check with Bitwise `&`:\n`if (n & 1) printf(\"Odd\"); else printf(\"Even\");` inspects only the least-significant bit!\n\nExample 2 — Guarding Zero Division:\n`if (count > 0 && sum / count >= 60)` never divides by zero because `count > 0` fails first.",
      practicalDemo:
        "Write a C snippet demonstrating safe division via short-circuit `&&`, pre vs post increment difference, and bitwise flag set/check/clear.",
      realWorldUseCases:
        "Microcontroller GPIO pin registers, Unix file permission masks (`chmod`), network checksums, and game state flags.",
      summary:
        "Use short-circuit guards before division/pointer access, keep ++/-- simple, and leverage bitwise masks for compact hardware/permission flags.",
    },
    "Control Statements": {
      introduction:
        "Control statements govern program decision paths in C using `if / else if / else` branches, integer/character `switch / case` dispatchers (remembering `break;`!), and concise conditional operators.",
      explanation:
        "Classic C trap #1: writing `if (x = 5)` with a single `=` instead of `if (x == 5)`! Because `x = 5` assigns 5 and evaluates to non-zero (TRUE!), `if (x = 5)` ALWAYS executes! A defensive habit ('Yoda condition' or `-Wall`) helps catch it. In `switch (choice)`, cases MUST be integer or `char` constants (never strings or `float`!), and omitting `break;` causes execution to fall into the next case automatically.",
      concepts: [
        { term: "Equality (==) vs Assignment (=) Trap", detail: "Enable -Wall or notice `if (x = 1)` assigns instead of comparing!" },
        { term: "Nested vs Else-If Ladders", detail: "Keep validation flat using early returns rather than deep nested braces." },
        { term: "switch Case Rules (int/char only)", detail: "switch only accepts integer/char expressions and constant labels, plus break; and default:." },
        { term: "Ternary Expression (? :)", detail: "Concise expression `max = (a > b) ? a : b;` picks values cleanly." },
      ],
      syntaxBlocks: [
        `// Else-If Grading & Calculator Switch with break\n#include <stdio.h>\n\nint main(void) {\n    char op = '+';\n    int x = 20, y = 4;\n\n    switch (op) {\n        case '+': printf("Result: %d\\n", x + y); break;\n        case '-': printf("Result: %d\\n", x - y); break;\n        case '/':\n            if (y == 0) printf("Error: Divide by zero\\n");\n            else printf("Result: %d\\n", x / y);\n            break;\n        default:\n            printf("Unknown operator\\n");\n    }\n    return 0;\n}`,
      ],
      examples:
        "Example 1 — Intentional Multi-Case Share vs Buggy Missing Break:\ncase 'A':\ncase 'a':\n    printf(\"Excellent!\\n\");\n    break;\n// Both 'A' and 'a' share the same handler cleanly, then exit via break!\n\nExample 2 — Braces Safety:\nAlways wrap multi-statement `if` bodies in `{ ... }` — adding a second indented line without braces creates a notorious security bug!",
      practicalDemo:
        "Write a C menu program accepting choice `'1'`..`'3'` via `switch` (handling invalid inputs in `default`) and an `if/else-if` leap-year or grading check.",
      realWorldUseCases:
        "Command parsers, ATM/kiosk state machines, input range validators, and embedded button event decoders.",
      summary:
        "Guard against `=` inside `if`, always wrap blocks in braces, and remember `break;` inside every `switch` branch.",
    },
    "Loops": {
      introduction:
        "C loops (`for`, `while`, `do-while`) execute repetitive numerical math, array scans, and CLI menus directly at CPU speed with zero interpreter overhead.",
      explanation:
        "Use `for (int i = 0; i < n; i++)` when iteration count is known upfront (array traversals from index `0` to `n - 1`). Use `while (cond)` when looping until a sentinel condition turns false (e.g., reading until EOF or draining digits `while (num > 0) { num /= 10; }`). Use `do { ... } while (cond);` when a prompt or menu MUST execute at least once before checking continuation (note the required semicolon `;` after `while (...)`!). Avoid modifying loop variables carelessly or writing `for (int i = 0; i < n; i++);` with an accidental trailing semicolon!",
      concepts: [
        { term: "for Loop (0 to n-1 Convention)", detail: "Matches C's 0-based arrays cleanly (`for (int i = 0; i < len; i++)`)." },
        { term: "while vs do-while;", detail: "while checks condition before entry; do-while checks after running once (ends with semicolon!)." },
        { term: "break & continue Control", detail: "break stops the innermost loop early; continue jumps to loop update/condition immediately." },
        { term: "Nested Loops (O(n^2) Grids)", detail: "Outer loop iterates rows while inner loop iterates columns for matrices and patterns." },
      ],
      syntaxBlocks: [
        `// Digit Sum (while), Prime Search (for + break) & Menu Loop (do-while)\n#include <stdio.h>\n\nint main(void) {\n    int n = 4825, digit_sum = 0;\n    while (n > 0) {\n        digit_sum += n % 10;\n        n /= 10;\n    }\n    printf("Digit sum = %d\\n", digit_sum); // 19\n\n    // Multiplication grid (nested loops)\n    for (int r = 1; r <= 3; r++) {\n        for (int c = 1; c <= 3; c++) {\n            printf("%3d", r * c);\n        }\n        printf("\\n");\n    }\n    return 0;\n}`,
      ],
      examples:
        "Example 1 — Accidental Semicolon Bug:\n`for (int i = 0; i < 5; i++); printf(\"%d\", i);` executes an EMPTY body 5 times because of the trailing `;`!\n\nExample 2 — Sentinel Exit Menu:\ndo { printf(\"1.Enroll 0.Exit: \"); scanf(\"%d\", &ch); } while (ch != 0);",
      practicalDemo:
        "Write C loops to reverse an integer's digits using `while`, compute factorial using `for`, and print a 5-row right-triangle pattern with nested loops.",
      realWorldUseCases:
        "Matrix math, signal processing buffers, CLI prompts, checksum accumulation, and embedded polling loops.",
      summary:
        "Match loop kind to intent (for=counted, while=sentinel, do-while=at-least-once) and double-check off-by-one array bounds.",
    },
    "Arrays": {
      introduction:
        "C Arrays allocate contiguous blocks of identical-type elements directly in memory (`int marks[5]`), delivering unmatched cache locality and O(1) indexing — though C performs NO automatic bounds checking!",
      explanation:
        "Indices run strictly from `0` to `N - 1`. Writing past `marks[5]` corrupts neighboring stack variables silently (Buffer Overflow — one of the most serious bugs in C!). Compute fixed local array element count cleanly using `size_t len = sizeof(arr) / sizeof(arr[0]);`, EXCEPT once an array is passed into a function where it **decays to a pointer** (`sizeof(arr)` becomes pointer size 8 bytes!), so ALWAYS pass array length `int n` explicitly as a second parameter!",
      concepts: [
        { term: "Contiguous 0-Based Memory Layout", detail: "arr[i] sits directly at memory address (base + i * sizeof(element))." },
        { term: "No Automatic Bounds Check!", detail: "Accessing arr[n] triggers silent memory corruption/segfault; always keep `0 <= i < n`." },
        { term: "Array-to-Pointer Decay in Functions", detail: "Inside `void print(int arr[], int n)`, `arr` is a pointer — always pass `int n` alongside it!" },
        { term: "2D Matrix Layout (Row-Major)", detail: "int grid[3][4] stores rows contiguously in memory; traverse row-outer, col-inner for best CPU cache speed." },
      ],
      syntaxBlocks: [
        `// 1D Array Traversal, Partial Zero-Init & Explicit Length Parameter\n#include <stdio.h>\n\nint find_max(const int arr[], int n) {\n    int best = arr[0];\n    for (int i = 1; i < n; i++) {\n        if (arr[i] > best) best = arr[i];\n    }\n    return best;\n}\n\nint main(void) {\n    int scores[5] = {78, 92, 85, 64, 96};\n    int n = (int)(sizeof(scores) / sizeof(scores[0]));\n    printf("Top score = %d\\n", find_max(scores, n));\n    return 0;\n}`,
        `// Partial Initialization Zeroes Remaining Elements Automatically\nint zeros[100] = {0}; // All 100 elements guaranteed 0!\nint matrix[2][3] = { {10, 20, 30}, {40, 50, 60} };`,
      ],
      examples:
        "Example 1 — Pointer Decay Bug Caught:\nsizeof(scores) inside `main()` = 20 bytes (`20/4 = 5` elements).\nsizeof(scores) inside `void fn(int scores[])` = 8 bytes (pointer size) -> `8/4 = 2` (WRONG!) -> pass `int n` explicitly!\n\nExample 2 — Linear Search Returning -1 if Missing:\nAlways mark read-only array arguments `const int arr[]` to protect caller data.",
      practicalDemo:
        "Write C functions `compute_avg(const int a[], int n)` and `reverse_array(int a[], int n)` in-place, plus sum a 2x3 matrix.",
      realWorldUseCases:
        "Audio/image pixel buffers, lookup tables, sorting/searching algorithms, and sensor ring buffers.",
      summary:
        "Stay strictly within 0..n-1 bounds, initialize arrays (`= {0}`), and pass `int n` whenever passing arrays to functions.",
    },
    "Strings": {
      introduction:
        "In C, there is NO built-in `string` type — a string is simply a `char` array terminated by a mandatory null sentinel byte `'\\0'` (`0x00`), manipulated via `<string.h>` functions.",
      explanation:
        "Every C string holding `N` visible characters needs `N + 1` bytes of capacity to reserve space for the trailing `'\\0'` null terminator! Forgetting `'\\0'` sends `printf(\"%s\")` and `strlen()` scanning straight past your buffer into random memory! Avoid unsafe `gets()` (removed from C11 for buffer overflows) and prefer `fgets(buf, sizeof(buf), stdin)` (remembering `fgets` keeps trailing `'\\n'`, easily stripped via `buf[strcspn(buf, \"\\n\")] = '\\0';`). Compare strings using `strcmp(a, b) == 0` (NOT `==`) and prefer bounded `snprintf`/`strncat` over `strcpy`.",
      concepts: [
        { term: "Null-Terminated char Array ('\\0')", detail: "char s[6] = \"VINIX\"; stores ['V','I','N','I','X','\\0'] (6 bytes total!)." },
        { term: "Safe Input: fgets() over gets()/scanf(\"%s\")", detail: "fgets respects buffer limit sizeof(buf) and reads spaces cleanly without overflowing." },
        { term: "<string.h> Essential Functions", detail: "strlen (length excluding \\0), strcmp == 0 (equality), snprintf (safe formatting)." },
        { term: "String Literal Read-Only Safety", detail: "const char *p = \"Hi\"; points to read-only memory; use char buf[] = \"Hi\"; if mutating characters." },
      ],
      syntaxBlocks: [
        `// Safe String Input, Newline Trim, Length & Comparison\n#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[50];\n    printf("Enter full name: ");\n    if (fgets(name, sizeof(name), stdin)) {\n        name[strcspn(name, "\\n")] = '\\0'; // Safely strip trailing Enter newline!\n    }\n    printf("Hello %s (len=%zu)\\n", name, strlen(name));\n    if (strcmp(name, "Admin") == 0) printf("Welcome Admin!\\n");\n    return 0;\n}`,
        `// Safe Bounded Formatting with snprintf (Zero Buffer Overflow!)\nchar summary[64];\nsnprintf(summary, sizeof(summary), "%s - Score: %d%%", "C Programming", 95);`,
      ],
      examples:
        "Example 1 — `strcmp()` Return Value Confusion:\n`strcmp(\"cat\", \"cat\")` returns `0` (meaning 0 difference!), so `if (strcmp(a, b) == 0)` tests equality!\n\nExample 2 — Off-by-One Allocation:\nStoring `\"HTML\"` requires `char s[5]` (4 chars + `'\\0'`), NOT `char s[4]`.",
      practicalDemo:
        "Write a C program reading a sentence safely via `fgets`, stripping `'\\n'`, counting vowels manually by scanning until `'\\0'`, and reversing the string in place.",
      realWorldUseCases:
        "Command-line argument parsing, HTTP header parsers, embedded LCD display formatting, and safe serialization.",
      summary:
        "Always reserve space for '\\0', read with fgets, format with snprintf, and compare with strcmp(...) == 0.",
    },
    "Functions": {
      introduction:
        "Functions break monolithic C logic into modular, testable units declared via prototypes above `main()` or in `.h` headers, supporting pass-by-value, pass-by-address (via pointers), stack frames, and recursion.",
      explanation:
        "C compiles top-to-bottom: calling a function defined below `main()` requires a **Function Prototype** (`int square(int x);`) above `main()` (or in a header). C passes ALL arguments **by value** — modifying `int x` inside `void bump(int x)` modifies only the function's local stack copy! To let a function swap or update caller variables (`swap(&a, &b)`), pass pointers explicitly (`int *pa, int *pb`). Understand **Storage Classes**: `local` auto variables live on the stack for one call, whereas `static` inside a function preserves value across calls.",
      concepts: [
        { term: "Function Prototypes & Signatures", detail: "Declare `double calc(int a, int b);` before main() so compiler type-checks calls strictly." },
        { term: "Pass-by-Value vs Pass-by-Pointer", detail: "Values copy onto the callee's stack frame; pass `&var` pointers to mutate caller variables." },
        { term: "Stack Frame Lifecycle & Recursion", detail: "Each call gets its own local frame; recursive functions MUST reach a base case before exhausting stack!" },
        { term: "static Persistence & File Scope", detail: "static inside a function keeps count across calls; static at file top makes helper private to that .c file." },
      ],
      syntaxBlocks: [
        `// Prototypes, Pass-by-Pointer Swap & static Call Counter\n#include <stdio.h>\n\nvoid swap_ints(int *a, int *b);\nint next_ticket_id(void);\n\nint main(void) {\n    int x = 10, y = 25;\n    swap_ints(&x, &y);\n    printf("Swapped: x=%d, y=%d\\n", x, y); // x=25, y=10\n    printf("Tickets: %d, %d\\n", next_ticket_id(), next_ticket_id()); // 1, 2\n    return 0;\n}\n\nvoid swap_ints(int *a, int *b) {\n    int tmp = *a; *a = *b; *b = tmp;\n}\n\nint next_ticket_id(void) {\n    static int counter = 0; // Initialized once, persists across calls!\n    return ++counter;\n}`,
      ],
      examples:
        "Example 1 — Why Returning Pointer to Local Stack Variable Crashes:\n`int *bad() { int x = 5; return &x; }` returns a dangling pointer because `x` vanishes when `bad()` returns!\n\nExample 2 — Recursive Binary Search Base Case:\nReturns `-1` immediately when `low > high`, preventing stack overflow.",
      practicalDemo:
        "Write a C file with prototypes above `main()`, a `min_max(const int a[], int n, int *min_out, int *max_out)` helper returning two results via pointers, and recursive GCD.",
      realWorldUseCases:
        "Modular C APIs, returning multiple outputs via out-parameters, driver callbacks (function pointers), and tree algorithms.",
      summary:
        "Declare prototypes cleanly, pass `&` pointers when mutating caller state or returning multiple values, and never return addresses of locals.",
    },
    "Pointers": {
      introduction:
        "Pointers are C's superpower — variables storing raw memory addresses (`&x`), enabling dynamic heap allocation (`malloc`/`calloc`/`free`), zero-copy array traversal, function pointers, and systems data structures (linked lists, trees).",
      explanation:
        "Read `int *p = &x;` carefully: `p` holds the address of `x`; `*p` dereferences (reads/writes the `int` stored at that address). NEVER dereference an uninitialized wild pointer or `NULL` pointer (initialize pointers to `NULL` and check `if (p != NULL)` before `*p`!). For runtime-sized memory on the heap, allocate with `malloc(n * sizeof *arr)` (or `calloc` which zeroes bytes), ALWAYS verify the return isn't `NULL`, pair every allocation with `free(arr)`, and set `arr = NULL;` afterward to prevent dangling use-after-free bugs!",
      concepts: [
        { term: "Address-Of (&) & Dereference (*)", detail: "`p = &x` captures address; `*p = 99` mutates x indirectly; always initialize unassigned pointers to NULL." },
        { term: "Pointer Arithmetic & Arrays", detail: "p + 1 advances by sizeof(*p) bytes (not 1 byte!) — *(arr + i) is identical to arr[i]." },
        { term: "Dynamic Heap (malloc, calloc, realloc, free)", detail: "Allocate variable-sized buffers on heap; check `!= NULL` and always free() once when done." },
        { term: "Preventing Memory Leaks & Dangling Pointers", detail: "Don't lose the pointer before calling free(), never free() twice, and reset `ptr = NULL;` after freeing." },
      ],
      syntaxBlocks: [
        `// Pointer Basics, Arithmetic & Null Guard\n#include <stdio.h>\n\nint main(void) {\n    int score = 75;\n    int *ptr = &score;\n    *ptr = 90; // Modifies 'score' directly via address\n\n    int arr[3] = {10, 20, 30};\n    int *it = arr;\n    printf("Score=%d | First=%d Second=%d\\n", score, *it, *(it + 1));\n    return 0;\n}`,
        `// Safe Dynamic Heap Allocation (malloc -> check NULL -> free -> NULL)\n#include <stdlib.h>\n\nint n = 5;\nint *buf = malloc((size_t)n * sizeof *buf);\nif (buf == NULL) {\n    fprintf(stderr, "Out of memory!\\n");\n    return 1;\n}\nfor (int i = 0; i < n; i++) buf[i] = (i + 1) * 10;\nfree(buf);\nbuf = NULL; // Guards against accidental double-free or dangling read!`,
      ],
      examples:
        "Example 1 — Classic Heap Leak vs Clean Ownership:\n`buf = malloc(100); buf = malloc(200);` leaks the first 100-byte block permanently unless `free(buf)` runs first (or use `realloc`!).\n\nExample 2 — `const int *p` vs `int * const p`:\n`const int *p` = pointer to read-only int (cannot change `*p`); `int * const p` = constant pointer address (cannot move `p`).",
      practicalDemo:
        "Write a C program dynamically allocating `n` student scores via `calloc`, reading values via pointer notation, computing average, and freeing cleanly.",
      realWorldUseCases:
        "Linked lists/trees, dynamic resizeable buffers, DMA/hardware register pointers, and zero-copy packet parsers.",
      summary:
        "Initialize pointers to NULL, check malloc return != NULL, pair every malloc with one free(), and clear freed pointers to NULL.",
    },
    "Structures": {
      introduction:
        "C `struct` packs heterogeneous fields (name, roll number, marks, grade) into a single custom record type, serving as C's building block for real records, linked-list nodes, and binary packets.",
      explanation:
        "Combine `typedef struct { ... } Student;` to give records clean type names without repeating `struct Student` everywhere. Access members with `.` (`s.marks`) on value variables and with arrow `->` (`ptr->marks`, equivalent to `(*ptr).marks`) on struct pointers! Pass large structs into functions by `const Student *s` pointer rather than copying hundreds of bytes onto the stack on every call. Know also that compilers insert **padding bytes** for CPU alignment, so `sizeof(struct)` can exceed the sum of field sizes.",
      concepts: [
        { term: "typedef struct Clean Naming", detail: "`typedef struct { int id; double gpa; } Student;` lets you declare `Student s1;` directly." },
        { term: "Dot (.) vs Arrow (->) Member Access", detail: "Use s.name on struct variables; use p->name when p is a Student * pointer." },
        { term: "Passing Structs via const Pointer", detail: "`void print_student(const Student *s)` avoids copying entire structs while guarding against edits." },
        { term: "Nested Structs & Self-Referential Nodes", detail: "Structs can contain Date structs or `struct Node *next;` pointers for linked lists." },
      ],
      syntaxBlocks: [
        `// typedef struct + Array of Structs + Arrow (->) Access\n#include <stdio.h>\n\ntypedef struct {\n    int roll_no;\n    char name[40];\n    double average;\n} Student;\n\nvoid print_student(const Student *s) {\n    printf("Roll #%d | %-12s | Avg: %.2f\\n", s->roll_no, s->name, s->average);\n}\n\nint main(void) {\n    Student batch[2] = {\n        {101, "Ananya", 92.5},\n        {102, "Rohan", 84.0}\n    };\n    for (int i = 0; i < 2; i++) print_student(&batch[i]);\n    return 0;\n}`,
      ],
      examples:
        "Example 1 — Memory Padding Optimization:\nOrdering fields `{ char a; int b; char c; }` takes 12 bytes due to alignment padding; ordering `{ int b; char a; char c; }` packs into 8 bytes!\n\nExample 2 — Updating via Pointer:\n`void award_bonus(Student *s, double pts) { s->average += pts; }` mutates caller's record directly.",
      practicalDemo:
        "Define `typedef struct` for `Course` (id, title, topics, fee) and write functions accepting `const Course *` to display and `Course *` to apply a percentage discount.",
      realWorldUseCases:
        "Database record structs, linked lists/trees, OS process control blocks (`task_struct`), and binary network headers.",
      summary:
        "Use typedef struct for cohesive records, pass large structs by const pointer (`->`), and group fields neatly to minimize padding.",
    },
    "File Handling": {
      introduction:
        "C persists student records, logs, and structured binary files to disk via `FILE *` streams (`fopen`, `fprintf`, `fgets`, `fread`, `fwrite`, `fclose`), ensuring data survives program termination.",
      explanation:
        "Always check `FILE *fp = fopen(path, mode); if (fp == NULL) { perror(\"Open failed\"); return 1; }` BEFORE touching the stream — passing `NULL` to `fprintf` or `fclose` crashes immediately! Pick text modes (`\"r\"`, `\"w\"`, `\"a\"`) for human-readable CSV/logs or binary modes (`\"rb\"`, `\"wb\"`, `\"ab\"`) with `fwrite`/`fread` to dump exact `Student` structs quickly without formatting overhead. Always pair every successful `fopen` with `fclose(fp)` to flush OS write buffers.",
      concepts: [
        { term: "Mandatory NULL Open Check", detail: "if (!fp) { perror(\"fopen\"); return 1; } handles missing paths or permission errors safely." },
        { term: "Text vs Binary Stream Modes", detail: "\"r\"/\"w\"/\"a\" handle text lines; \"rb\"/\"wb\" preserve exact raw bytes cleanly across Windows & Linux." },
        { term: "fwrite() & fread() Struct Serialization", detail: "Save/load entire Student struct arrays in 1 call (`fwrite(&s, sizeof(Student), 1, fp)`)." },
        { term: "EOF & Error Loops (fgets)", detail: "Loop `while (fgets(line, sizeof(line), fp) != NULL)` — NEVER write `while (!feof(fp))` (reads last line twice!)." },
      ],
      syntaxBlocks: [
        `// Writing & Safely Reading Text File Lines in C\n#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen("records.txt", "w");\n    if (fp == NULL) { perror("Cannot open records.txt"); return 1; }\n    fprintf(fp, "Aarav,92.5\\nDiya,88.0\\n");\n    fclose(fp);\n\n    fp = fopen("records.txt", "r");\n    if (fp == NULL) { perror("Cannot read records.txt"); return 1; }\n    char line[128];\n    while (fgets(line, sizeof(line), fp) != NULL) {\n        printf("Read: %s", line);\n    }\n    fclose(fp);\n    return 0;\n}`,
        `// Binary Struct Write & Read Pattern\nFILE *bf = fopen("students.dat", "wb");\nif (bf) {\n    fwrite(batch, sizeof(Student), 2, bf);\n    fclose(bf);\n}`,
      ],
      examples:
        "Example 1 — Why `while (!feof(fp))` Is a Classic Bug:\n`feof()` only turns TRUE *after* a read attempts past EOF! So `while (!feof(fp))` processes the last record twice -> always test the read function itself (`while (fgets(...) != NULL)` or `while (fread(...) == 1)`).\n\nExample 2 — Text vs Binary Portability:\nText CSV (`fprintf`) opens in Excel and works across CPU endianness; binary `fwrite` is faster for local native snapshots.",
      practicalDemo:
        "Write a C program saving 3 `Student` records to binary `students.dat` via `fwrite` and reading them back cleanly with `while (fread(&s, sizeof(s), 1, fp) == 1)`.",
      realWorldUseCases:
        "High-speed binary telemetry logging, CSV export tools, firmware EEPROM persistence, and local index files.",
      summary:
        "Check fopen != NULL, drive read loops by fgets/fread return values instead of feof(), and always call fclose() to flush data.",
    },
    "Mini Project: Student Mark Management": {
      introduction:
        "Combine C structs, pointers, dynamic/fixed arrays, input validation, loops, and binary/text file handling into a complete CLI Student Mark Management System.",
      explanation:
        "Structure the project cleanly around a `Student` struct (`roll`, `name`, 3 subject marks, `average`, `grade`), compute grades automatically with a helper function accepting `Student *`, search records by roll number, sort or identify the class topper, and persist records cleanly to disk (`marks.dat` or `marks.csv`) using safe `fopen`/`fgets`/`fwrite` checks.",
      concepts: [
        { term: "Struct + Auto-Computed Average/Grade", detail: "Encapsulate student marks calculation in a dedicated `compute_grade(Student *s)` function." },
        { term: "Search & Class Topper Logic", detail: "Scan array by roll number cleanly via pointers and find highest average." },
        { term: "Safe String & File Error Handling", detail: "Use fgets (not gets), validate numeric inputs, and guard every fopen != NULL." },
        { term: "Binary/CSV Record Persistence", detail: "Save added records cleanly across runs with fclose()." },
      ],
      syntaxBlocks: [
        `// mark_manager.c — Complete C Capstone Foundation\n#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    int roll;\n    char name[40];\n    int marks[3];\n    double avg;\n    char grade;\n} Student;\n\nvoid compute_result(Student *s) {\n    int sum = s->marks[0] + s->marks[1] + s->marks[2];\n    s->avg = sum / 3.0;\n    if (s->avg >= 85) s->grade = 'A';\n    else if (s->avg >= 60) s->grade = 'B';\n    else s->grade = 'F';\n}\n\nint save_all(const char *path, const Student list[], int n) {\n    FILE *fp = fopen(path, "wb");\n    if (!fp) return 0;\n    fwrite(list, sizeof(Student), (size_t)n, fp);\n    fclose(fp);\n    return 1;\n}`,
      ],
      examples:
        "Example 1 — Complete Add -> Compute -> Save -> Topper Flow:\nCreate Student `{ 101, \"Diya\", {92, 88, 95} }` -> `compute_result(&s)` sets `avg = 91.67`, `grade = 'A'` -> `save_all(\"marks.dat\", list, n)` persists cleanly to disk.",
      practicalDemo:
        "Extend the Student Mark Management code with `load_all`, `find_by_roll(const Student list[], int n, int roll)`, and display topper details before submitting in the Practical Lab.",
      realWorldUseCases:
        "Embedded terminal utilities, school exam processing tools, fast CSV batch processors, and OS/Systems foundation interviews.",
      summary:
        "You have completed C Programming from pointers to file streams — ready for C++, OOP, and STL!",
    },
  },

  "C++ Programming": {
    "Introduction": {
      introduction:
        "C++ extends C's bare-metal native speed with zero-overhead abstractions, Object-Oriented Programming, templates, smart pointers, and the Standard Template Library (STL) — powering game engines (Unreal), browsers (Chrome V8), trading systems, and AI inference runtimes.",
      explanation:
        "Modern C++ (C++17 / C++20) compiles straight to native machine code just like C (`g++ -std=c++17 -Wall -Wextra`) while offering type-safe `<iostream>` streams (`std::cout`, `std::cin`), automatic `std::string` and `std::vector` memory management (RAII), and generic containers/algorithms with zero runtime tax. Follow clean namespace practice (`std::cout` explicitly, especially in headers — avoid polluting headers with `using namespace std;`).",
      concepts: [
        { term: "Zero-Overhead Principle", detail: "What you don't use doesn't cost runtime speed; templates inline cleanly at compile time." },
        { term: "C++ vs C Core Upgrades", detail: "Native bool/string, references (&), function overloading, classes, templates, exceptions, and STL." },
        { term: "Type-Safe <iostream> I/O", detail: "`std::cout <<` and `std::cin >>` infer types safely without fragile printf %d/%lf mismatches." },
        { term: "RAII Memory Safety", detail: "Resources tie lifetime directly to scope: objects auto-clean destructors cleanly when leaving `{}`!" },
      ],
      syntaxBlocks: [
        `// hello.cpp — Modern C++17 Program\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string course = "C++ Programming";\n    int topics = 13;\n    std::cout << "Welcome to VINIX " << course << " (" << topics << " topics)\\n";\n    return 0;\n}`,
        `# Compiling Modern C++ with Strict Warnings\ng++ -std=c++17 -Wall -Wextra hello.cpp -o hello\n./hello`,
      ],
      examples:
        "Example 1 — Fast I/O in Competitive Programming:\n`std::ios::sync_with_stdio(false); std::cin.tie(nullptr);` paired with `'\\n'` instead of `std::endl` (which flushes every line) speeds large I/O by 5x!\n\nExample 2 — Namespace Discipline:\nKeep `using namespace std;` out of `.h` header files so downstream includes never suffer symbol collisions.",
      practicalDemo:
        "Write a C++17 greeting program reading user name cleanly with `std::getline(std::cin, name)` and printing course summary.",
      realWorldUseCases:
        "Unreal Engine AAA games, LLVM/Chrome engines, TensorRT/PyTorch C++ kernels, and microsecond-latency finance.",
      summary:
        "Modern C++ unites hardware-level speed with safe RAII abstractions, STL containers, and zero-overhead generics.",
    },
    "Fundamentals": {
      introduction:
        "C++ Fundamentals cover `auto` type deduction, `constexpr` compile-time constants, type-safe references (`int&`), range conversions, `std::cin`/`std::getline` gotchas, and scoped enums (`enum class`).",
      explanation:
        "`auto` lets the compiler deduce long iterator/object types safely (`auto score = 95.5;`) while keeping strict static typing. Prefer `const` and `constexpr` over C `#define` macros so the compiler respects scope and types. When mixing `std::cin >> age` and `std::getline(std::cin, name)`, ALWAYS clear the leftover newline via `std::cin.ignore(...)` before `getline`! Prefer `enum class Role { Student, Admin };` over legacy C enums to keep names scoped safely.",
      concepts: [
        { term: "`auto` & `constexpr` Type Safety", detail: "`auto` reduces type verbosity safely; `constexpr` evaluates constants right at compile time." },
        { term: "References (`int&`) vs Pointers", detail: "A reference is a non-null permanent alias (`int& ref = x;`) — cleaner and safer than raw pointers." },
        { term: "`cin >>` vs `std::getline` Buffer Sync", detail: "Consume leftover newline (`std::cin >> std::ws` or `cin.ignore()`) before calling `getline`." },
        { term: "Scoped `enum class`", detail: "Strongly typed enums (`Status::Active`) avoid integer implicit conversions and global collisions." },
      ],
      syntaxBlocks: [
        `// auto, constexpr, const Reference & Scoped enum class\n#include <iostream>\n#include <string>\n\nenum class Role { Student, Mentor, Admin };\n\nconstexpr int MAX_TOPICS = 13;\n\nint main() {\n    auto name = std::string("Ananya");\n    Role myRole = Role::Student;\n    int score = 88;\n    const int& readOnlyRef = score;\n    std::cout << name << " | Score=" << readOnlyRef << " | Admin=" << (myRole == Role::Admin) << "\\n";\n    return 0;\n}`,
        `// Mixing Numeric Input and Full-Line String Input Safely\nint id;\nstd::string fullName;\nstd::cin >> id;\nstd::getline(std::cin >> std::ws, fullName); // std::ws skips leading whitespace/newline!`,
      ],
      examples:
        "Example 1 — Reference Alias Behavior:\nint x = 10; int& r = x; r = 25; // Now x is 25!\n\nExample 2 — Why `enum class` Beats Old `enum`:\n`if (Role::Student == 0)` fails to compile with `enum class`, catching accidental cross-enum comparisons immediately!",
      practicalDemo:
        "Write a C++ program defining `enum class Grade`, reading an integer roll and full student name safely with `std::ws`, and demonstrating `const auto&`.",
      realWorldUseCases:
        "Readable type-safe configs, zero-copy `const T&` inputs, clean state enums, and interactive CLI input.",
      summary:
        "Use constexpr/const over macros, references over raw pointers where non-null, scoped enum class, and std::ws before getline.",
    },
    "Control Statements": {
      introduction:
        "C++ extends C's `if/else`, `switch`, and loops with **if-with-initializer** (C++17), **Range-Based `for` Loops** (`for (const auto& x : vec)`), and `[[fallthrough]]` switch annotations.",
      explanation:
        "C++11 introduced the **Range-based `for` loop** (`for (const auto& item : collection)`), eliminating off-by-one loop bugs completely! Use `const auto&` to read without expensive string/object copies, or `auto&` to modify elements in place. C++17 lets `if (auto it = map.find(k); it != map.end())` limit lookup variable scope strictly to the `if/else` block!",
      concepts: [
        { term: "Range-Based `for` (`const auto&`)", detail: "Cleanly iterates arrays, std::vector, std::string, and std::map with zero index boilerplate." },
        { term: "C++17 `if` / `switch` Initializers", detail: "Limit temporary lookup variables strictly inside the conditional block (`if (auto x = fn(); x > 0)`)." },
        { term: "Counted `for`, `while`, `do-while`", detail: "Classic loop constructs with `break` and `continue` for numeric bounds and menu retries." },
        { term: "Structured Bindings (C++17)", detail: "`for (const auto& [name, score] : scoreMap)` unpacks pairs/tuples cleanly inside loops!" },
      ],
      syntaxBlocks: [
        `// Range-Based for Loop + C++17 Structured Bindings + if Initializer\n#include <iostream>\n#include <vector>\n#include <map>\n\nint main() {\n    std::vector<int> scores = {75, 92, 68, 88};\n    for (auto& s : scores) s += 2; // Mutates elements cleanly in place!\n\n    for (const auto& s : scores) std::cout << s << " ";\n    std::cout << "\\n";\n\n    std::map<std::string, int> stats = {{"C++", 95}, {"STL", 90}};\n    if (auto it = stats.find("C++"); it != stats.end()) {\n        std::cout << "Found C++: " << it->second << "\\n";\n    }\n    for (const auto& [topic, mark] : stats) {\n        std::cout << topic << " -> " << mark << "\\n";\n    }\n    return 0;\n}`,
      ],
      examples:
        "Example 1 — Copy vs Reference Cost in Range Loops:\n`for (auto s : bigStrings)` copies every string! `for (const auto& s : bigStrings)` borrows read-only in O(1)!\n\nExample 2 — Guard Clause Pattern:\nReturn early on negative/out-of-range inputs cleanly before running switch/loop computations.",
      practicalDemo:
        "Write C++ loops using range-based `auto&` to curve marks upward, structured bindings over a `map`, and an `if` initializer check.",
      realWorldUseCases:
        "Clean STL traversal, map lookup without leaking iterators, matrix algorithms, and menu loops.",
      summary:
        "Default to range-based `for (const auto& x : container)`, use `auto&` for in-place edits, and scope lookup variables inside C++17 `if` headers.",
    },
    "Functions": {
      introduction:
        "C++ functions go far beyond C with **Default Arguments**, **Function Overloading**, **Pass-by-Const-Reference (`const T&`)**, **Function Templates (`template <typename T>`)**, and inline **Lambda Expressions**.",
      explanation:
        "Passing big objects like `std::string` or `std::vector` by value copies all heap data — ALWAYS pass read-only heavy objects by **`const std::string&`** (zero copy + caller protected from edits!). Give trailing parameters clean defaults (`void log(std::string msg, int level = 1)`), overload functions cleanly by distinct parameter lists, write type-generic helpers once with `template <typename T> T maxOf(T a, T b)`, and write inline callbacks (`[](int x) { return x > 60; }`) with lambdas.",
      concepts: [
        { term: "Pass by Value vs `T&` vs `const T&`", detail: "Copy small ints by value; mutate caller via `T&`; read heavy objects zero-copy via `const T&`." },
        { term: "Overloading & Default Arguments", detail: "Specify default values rightmost-first (`int base, int tax = 18`); overload on parameter types." },
        { term: "Generic Function Templates", detail: "`template <typename T>` generates type-safe specialized code for int, double, or string automatically." },
        { term: "Lambdas (`[capture](params) { body }`)", detail: "Capture local variables (`[=]`, `[&]`, `[threshold]`) for STL sorting and callbacks." },
      ],
      syntaxBlocks: [
        `// const Reference, Default Params, Overloading & Template Function\n#include <iostream>\n#include <string>\n\ntemplate <typename T>\nT clampValue(T val, T lo, T hi) {\n    return (val < lo) ? lo : (val > hi ? hi : val);\n}\n\nvoid printReceipt(const std::string& item, double price, double taxRate = 0.18) {\n    std::cout << item << ": INR " << price * (1.0 + taxRate) << "\\n";\n}\n\nint main() {\n    printReceipt("C++ Course", 1000.0); // Uses default taxRate 0.18\n    std::cout << clampValue(120, 0, 100) << " | " << clampValue(3.75, 0.0, 5.0) << "\\n";\n    return 0;\n}`,
        `// Lambda Expression with Capture for Custom Sorting\n#include <algorithm>\n#include <vector>\nint minPass = 60;\nstd::vector<int> v = {45, 92, 68};\nint passed = std::count_if(v.begin(), v.end(), [minPass](int s) { return s >= minPass; });`,
      ],
      examples:
        "Example 1 — Template Type Safety:\n`clampValue(5, 0, 10)` instantiates `int` version automatically at compile time — zero void* casts!\n\nExample 2 — Default Argument Placement Rule:\n`void f(int a = 1, int b)` FAILS to compile — defaulted arguments MUST be on the far right!",
      practicalDemo:
        "Write a C++ template function `maxElement` taking `const std::vector<T>&`, a helper using default args + `const std::string&`, and a `std::count_if` lambda.",
      realWorldUseCases:
        "Zero-copy parser helpers, STL comparator lambdas, generic math/algorithm libraries, and callback event handlers.",
      summary:
        "Pass heavy types by `const T&`, generalize utilities with templates, and use lambdas with explicit captures cleanly.",
    },
    "Arrays and Strings": {
      introduction:
        "Modern C++ replaces error-prone raw C arrays and manual `\\0`-terminated `char[]` buffers with safe, resizeable, RAII-managed `std::array`, `std::vector`, `std::string`, and zero-copy `std::string_view`.",
      explanation:
        "`std::vector<int>` manages dynamic contiguous heap memory automatically (growing via `.push_back()`, reserving upfront via `.reserve(1000)` to skip reallocations, checking bounds safely with `.at(i)`). `std::string` supports intuitive `==`, `+` concatenation, `.substr(pos, len)`, `.find()` (`std::string::npos` when missing!), and `.empty()` — completely eliminating `strcpy`/`\\0` buffer overflows! For fixed sizes known at compile time, `std::array<int, 5>` matches C speed while carrying `.size()` cleanly.",
      concepts: [
        { term: "std::vector Dynamic Arrays", detail: "push_back(), pop_back(), size(), reserve(), and range-for iteration with automatic memory cleanup." },
        { term: "std::array Fixed Safety", detail: "Stack-allocated fixed arrays retaining `.size()` without decaying silently to pointers." },
        { term: "std::string Operations", detail: "Safe `==`, `+`, `.length()`, `.substr()`, and `.find() != std::string::npos` without buffer overflows." },
        { term: "C++17 std::string_view", detail: "Lightweight non-owning read-only view over string data passing slices with zero heap allocation." },
      ],
      syntaxBlocks: [
        `// Safe std::vector, std::array & std::string Usage\n#include <array>\n#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::array<int, 3> fixed = {10, 20, 30};\n    std::vector<std::string> skills = {"C", "C++"};\n    skills.push_back("STL");\n\n    std::string email = "ananya@vinix.in";\n    if (auto atPos = email.find('@'); atPos != std::string::npos) {\n        std::cout << "Domain: " << email.substr(atPos + 1) << "\\n"; // vinix.in\n    }\n    std::cout << "Fixed size=" << fixed.size() << ", Skills=" << skills.size() << "\\n";\n    return 0;\n}`,
      ],
      examples:
        "Example 1 — Checking `.find()` Properly:\nNEVER test `if (email.find('@'))` because index `0` is valid (`0` is falsy)! ALWAYS check `!= std::string::npos`!\n\nExample 2 — `vec[i]` vs `vec.at(i)`:\n`vec[i]` skips bounds check for speed; `vec.at(i)` throws `std::out_of_range` cleanly on invalid index.",
      practicalDemo:
        "Write a C++ program storing course titles in `std::vector<std::string>`, extracting username before `@` using `.find()`/`substr()`, and checking `.at()` bounds.",
      realWorldUseCases:
        "Dynamic dataset buffers, fast token parsers (`string_view`), dynamic lists, and game entity pools.",
      summary:
        "Prefer std::vector, std::array, and std::string over raw C arrays and char[] buffers for automatic bounds and memory safety.",
    },
    "Pointers": {
      introduction:
        "While C++ supports raw pointers (`&`, `*`, `nullptr`), **Modern C++ eliminates manual `new`/`delete` leaks** using RAII **Smart Pointers** (`std::unique_ptr`, `std::shared_ptr`) from `<memory>`.",
      explanation:
        "Always use `nullptr` instead of legacy `NULL` or `0` (because `nullptr` has type `std::nullptr_t` and never ambigously matches `int` overloads!). When dynamic ownership IS required (polymorphic factory objects, trees, large heap assets), prefer **`std::unique_ptr<T>`** created via `std::make_unique<T>(...)`: it gives exclusive ownership, auto-deletes cleanly when leaving scope (even if an exception throws!), and transfers ownership explicitly via `std::move()`. Use `std::shared_ptr` ONLY when multiple owners genuinely share lifetime.",
      concepts: [
        { term: "Type-Safe `nullptr` Keyword", detail: "Replaces legacy `NULL` (0) macro cleanly without integer overload ambiguity." },
        { term: "RAII & Why Avoid Raw `new`/`delete`", detail: "An early return or thrown exception skips manual `delete`; smart pointers NEVER forget cleanup." },
        { term: "`std::unique_ptr` (Exclusive Ownership)", detail: "Zero runtime overhead over raw pointers; movable (`std::move`), non-copyable, auto-deleted on exit." },
        { term: "`std::shared_ptr` & `std::weak_ptr`", detail: "Reference-counted shared ownership; pair with `weak_ptr` to break cyclic parent<->child leaks." },
      ],
      syntaxBlocks: [
        `// Modern Smart Pointers (std::make_unique & std::make_shared)\n#include <iostream>\n#include <memory>\n#include <string>\n\nstruct Certificate {\n    std::string code;\n    Certificate(std::string c) : code(std::move(c)) {\n        std::cout << "Created " << code << "\\n";\n    }\n    ~Certificate() { std::cout << "Auto-destroyed " << code << "\\n"; }\n};\n\nint main() {\n    auto cert = std::make_unique<Certificate>("VNX-CPP-2026");\n    std::cout << "Holding: " << cert->code << "\\n";\n\n    auto transferred = std::move(cert); // cert is now nullptr; transferred owns it!\n    if (!cert) std::cout << "Original ptr cleared safely\\n";\n    return 0; // ~Certificate runs automatically right here!\n}`,
      ],
      examples:
        "Example 1 — Exception-Safe Memory Cleanup:\nWith raw `Widget* w = new Widget(); riskFn(); delete w;`, if `riskFn()` throws, `delete w` is skipped -> memory leak!\nWith `auto w = std::make_unique<Widget>(); riskFn();`, C++ stack unwinding ALWAYS destroys `w` cleanly!\n\nExample 2 — Prefer References When Non-Owning:\nIf a function only borrows an object temporarily, pass `const Certificate&` instead of smart pointers.",
      practicalDemo:
        "Write a C++ program allocating a resource with `std::make_unique`, moving ownership with `std::move`, and verifying constructor/destructor RAII order.",
      realWorldUseCases:
        "Engine resource handles (textures, sockets, files), polymorphic plugin registries, and leak-free systems architecture.",
      summary:
        "Use `nullptr`, borrow via references when non-owning, and default to `std::make_unique` over raw `new`/`delete`.",
    },
    "OOP Fundamentals": {
      introduction:
        "C++ classes fuse private data invariants with constructors, member initializer lists, `const`-correct methods, destructors (Rule of Zero / Five), and deterministic RAII lifecycle management.",
      explanation:
        "Always initialize member fields in the **Member Initializer List** (`Student(std::string n) : name(std::move(n)), score(0) {}`) rather than assigning inside the constructor body (which default-constructs first and reassigns second — and fails completely for `const` or reference members!). Mark read-only getters **`const`** (`int getScore() const { return score; }`) so callers passing `const Student&` can call them! Follow the **Rule of Zero**: use `std::string`/`std::vector`/`std::unique_ptr` fields so compiler-generated destructors/copy/move handle everything automatically.",
      concepts: [
        { term: "`class` vs `struct` Default Access", detail: "Identical except `class` members default to `private:` while `struct` members default to `public:`." },
        { term: "Member Initializer Lists (`: a(x)`)", detail: "Constructs fields directly with zero extra default-construction overhead." },
        { term: "Const-Correct Member Functions", detail: "`double getAvg() const` promises not to mutate `this`, allowing calls on `const Obj&` references." },
        { term: "Destructors (~ClassName) & Rule of Zero", detail: "Destructors run deterministically at scope exit; Rule of Zero avoids manual copy/destructor bugs." },
      ],
      syntaxBlocks: [
        `// Idiomatic Modern C++ Class (Initializer List + const Methods)\n#include <iostream>\n#include <string>\n\nclass CourseModule {\nprivate:\n    std::string title;\n    int completedTopics;\n    const int totalTopics;\n\npublic:\n    CourseModule(std::string t, int total)\n        : title(std::move(t)), completedTopics(0), totalTopics(total) {}\n\n    void completeOne() {\n        if (completedTopics < totalTopics) ++completedTopics;\n    }\n    double progressPct() const {\n        return totalTopics > 0 ? (100.0 * completedTopics / totalTopics) : 0.0;\n    }\n    const std::string& getTitle() const { return title; }\n};`,
      ],
      examples:
        "Example 1 — Compiler Rejecting Non-Const Method:\n`void print(const CourseModule& m) { m.progressPct(); }` ONLY compiles because `progressPct()` has trailing `const`!\n\nExample 2 — Destructor Scope Cleanup:\n`{ FileLock lock(\"db.lck\"); doWork(); }` unlocks automatically at `}` whether `doWork()` returns or throws!",
      practicalDemo:
        "Design a `QuizSession` class with `private` fields, a member initializer list, a `const` `getAccuracy()` method, and an `explicit` single-arg constructor.",
      realWorldUseCases:
        "Mutex lock guards (`std::lock_guard`), file handles, graphics buffers, and domain business models.",
      summary:
        "Construct members cleanly via initializer lists, mark getters `const`, guard single-arg constructors `explicit`, and prefer Rule of Zero.",
    },
    "Inheritance": {
      introduction:
        "C++ Inheritance models hierarchical specialization (`class SavingsAccount : public Account`) — controlling inherited visibility, constructor chaining, and safe resource cleanup across base and derived destructors.",
      explanation:
        "Almost always inherit with **`public`** (`class Derived : public Base`), which preserves public interfaces ('is-a' relationship) unlike `private` inheritance. Initialize the base class inside the derived initializer list (`: Base(arg)`). **CRITICAL C++ RULE**: Whenever a class is meant to be inherited polymorphically (deleted via `Base*`), declare its base destructor **`virtual ~Base() = default;`** — otherwise `delete basePtr;` skips `~Derived()` and leaks derived fields!",
      concepts: [
        { term: "Public Inheritance (`: public Base`)", detail: "Derived inherits public & protected members while keeping private base members encapsulated." },
        { term: "Base Constructor Initializer Chaining", detail: "Derived constructor passes args up via `: Base(x, y)` before running its own body." },
        { term: "Mandatory `virtual` Base Destructor", detail: "`virtual ~Base() = default;` guarantees Derived's destructor runs cleanly through Base pointers." },
        { term: "Protected vs Private Members", detail: "Protected lets subclasses read helpers directly; keep core mutable state private behind methods." },
      ],
      syntaxBlocks: [
        `// Clean Public Inheritance + Base Chaining + Virtual Destructor\n#include <iostream>\n#include <string>\n\nclass User {\nprivate:\n    std::string name;\npublic:\n    explicit User(std::string n) : name(std::move(n)) {}\n    virtual ~User() = default; // Essential for polymorphic base classes!\n    const std::string& getName() const { return name; }\n};\n\nclass Instructor : public User {\nprivate:\n    std::string domain;\npublic:\n    Instructor(std::string n, std::string d)\n        : User(std::move(n)), domain(std::move(d)) {}\n    void teach() const { std::cout << getName() << " teaches " << domain << "\\n"; }\n};`,
      ],
      examples:
        "Example 1 — Destructor Order:\nConstructing `Instructor` calls `User()` THEN `Instructor()`. Destroying `Instructor` runs `~Instructor()` THEN `~User()` (reverse order!).\n\nExample 2 — Object Slicing Warning:\nPassing `Instructor` by value `void f(User u)` strips away `Instructor`'s extra fields! Always pass `const User&` or `std::unique_ptr<User>`.",
      practicalDemo:
        "Write a `Notification` base class with virtual destructor and a `SmsNotification : public Notification` derived class chaining constructor args cleanly.",
      realWorldUseCases:
        "Game Actor hierarchies, UI widget trees, plugin interfaces, and transport/protocol handlers.",
      summary:
        "Always inherit publicly for 'is-a' hierarchies, chain base constructors, pass by base reference to avoid slicing, and add virtual destructors.",
    },
    "Polymorphism": {
      introduction:
        "Polymorphism ('many forms') in C++ works both at **compile time** (overloading, templates, operator overloading) and at **runtime** (`virtual` functions, `override`, pure virtual abstract classes, and vtable dispatch).",
      explanation:
        "Unlike Java where methods are virtual automatically, C++ methods use fast **static binding by default**! To get true **runtime polymorphism** through a `Shape&` or `std::unique_ptr<Shape>` handle, mark the base method `virtual`, mark derived implementations **`override`** (so the compiler verifies exact signature & `const`-ness!), and use **`= 0`** (`virtual double area() const = 0;`) for **Pure Virtual** abstract interfaces that subclasses MUST implement.",
      concepts: [
        { term: "Compile-Time vs Runtime Polymorphism", detail: "Templates/overloads resolve statically at compile time; `virtual` functions dispatch dynamically at runtime." },
        { term: "`virtual` + `override` Specifier", detail: "Without `virtual` in base, `Base* p = new Derived()` calls Base's method! `override` catches typos." },
        { term: "Pure Virtual (`= 0`) Abstract Class", detail: "Cannot instantiate abstract bases directly; acts like an interface enforcing contract methods." },
        { term: "Operator Overloading (`operator+`, `<<`)", detail: "Define natural syntax for custom math/string/matrix types (e.g. `Money a + b`)." },
      ],
      syntaxBlocks: [
        `// Abstract Interface (= 0) + Virtual/Override Runtime Dispatch\n#include <iostream>\n#include <memory>\n#include <vector>\n\nclass PaymentMethod {\npublic:\n    virtual ~PaymentMethod() = default;\n    virtual void pay(double amount) const = 0; // Pure virtual contract\n};\n\nclass UpiPayment : public PaymentMethod {\npublic:\n    void pay(double amount) const override {\n        std::cout << "Paid INR " << amount << " via UPI\\n";\n    }\n};\n\nclass CardPayment : public PaymentMethod {\npublic:\n    void pay(double amount) const override {\n        std::cout << "Paid INR " << amount << " via Credit Card\\n";\n    }\n};`,
        `// Polymorphic Heterogeneous Collection Without Slicing\nstd::vector<std::unique_ptr<PaymentMethod>> checkoutQueue;\ncheckoutQueue.push_back(std::make_unique<UpiPayment>());\ncheckoutQueue.push_back(std::make_unique<CardPayment>());\nfor (const auto& pm : checkoutQueue) pm->pay(999.0);`,
      ],
      examples:
        "Example 1 — Forgotten `const` Caught by `override`:\nIf base has `virtual void pay(double) const = 0;` and derived writes `void pay(double) override`, C++ refuses to compile immediately — saving hours of debugging!\n\nExample 2 — Operator Overloading:\n`bool operator==(const Point& rhs) const { return x == rhs.x && y == rhs.y; }` makes custom structs work natively with `==` and STL.",
      practicalDemo:
        "Create an abstract `Shape` class with pure virtual `area() const = 0`, implement `Circle` and `Rectangle` with `override`, and sum areas inside `vector<unique_ptr<Shape>>`.",
      realWorldUseCases:
        "Rendering pipelines (drawables), payment gateways, simulation physics shapes, and compiler AST nodes.",
      summary:
        "Opt into runtime dispatch explicitly with `virtual` + `override` + virtual destructors, and define clean contracts with `= 0`.",
    },
    "Encapsulation": {
      introduction:
        "Encapsulation hides an object's internal representation behind invariant-preserving public methods — preventing corrupted balances, negative ages, or invalid states while allowing internal refactorings without breaking callers.",
      explanation:
        "Keep data fields **`private:`** and expose only purposeful `public:` operations rather than blindly generating setters for every field! For example, instead of `account.setBalance(-5000)`, provide `deposit(amount)` and `withdraw(amount)` that validate positivity and sufficient funds (`throw std::invalid_argument(...)`). Reserve `friend` declarations strictly for tight symmetric helpers like `operator<<` stream printing without punching holes in class invariants.",
      concepts: [
        { term: "Invariant Enforcement Over Raw Setters", detail: "Validate every state transition inside domain methods (deposit/enroll) instead of raw setField()." },
        { term: "Access Specifiers (public/private/protected)", detail: "Minimize public surface area so internal data structures (vector vs map) can swap freely." },
        { term: "Judicious `friend` Functions", detail: "Grant non-member `operator<<` read access cleanly without exposing private state globally." },
        { term: "Read-Only `const` Getters", detail: "Return `const T&` for strings/vectors so callers inspect without modifying internal storage." },
      ],
      syntaxBlocks: [
        `// Strong Invariant Encapsulation + Friend Stream Operator\n#include <iostream>\n#include <stdexcept>\n#include <string>\n\nclass Wallet {\nprivate:\n    std::string owner;\n    double balance;\n\npublic:\n    Wallet(std::string who, double initial) : owner(std::move(who)), balance(0.0) {\n        if (initial < 0) throw std::invalid_argument("Initial balance cannot be negative");\n        balance = initial;\n    }\n    void addFunds(double amt) {\n        if (amt <= 0) throw std::invalid_argument("Deposit must be positive");\n        balance += amt;\n    }\n    double getBalance() const { return balance; }\n\n    friend std::ostream& operator<<(std::ostream& os, const Wallet& w) {\n        return os << w.owner << " [INR " << w.balance << "]";\n    }\n};`,
      ],
      examples:
        "Example 1 — Swapping Internals Safely:\nIf `GradeBook` stores scores in `std::vector` privately and later switches to `std::map` for O(log n) lookup, zero caller code breaks!\n\nExample 2 — Returning `const std::vector<int>&`:\nPrevents callers from mutating `student.getMarks().clear()` while avoiding any copy!",
      practicalDemo:
        "Create an encapsulated `ExamAttempt` class ensuring score stays within `0..maxMarks` on every update and implementing a `friend operator<<` printer.",
      realWorldUseCases:
        "Thread-safe banking cores, library API design (PIMPL), immutable configuration objects, and invariant-heavy state machines.",
      summary:
        "Make fields private, enforce domain rules inside methods/constructors, expose const views, and limit `friend` to tight operators like `<<`.",
    },
    "STL": {
      introduction:
        "The **STL (Standard Template Library)** is C++'s crown jewel — combining battle-tested generic **Containers** (`vector`, `unordered_map`, `set`, `deque`, `priority_queue`), **Iterators**, and `<algorithm>` utilities (`sort`, `binary_search`, `find_if`, `accumulate`).",
      explanation:
        "Stop re-writing sorting, hash maps, or heaps by hand! Pick the right container by access pattern: `std::vector` (default dynamic array), `std::unordered_map` (O(1) average hash lookup), `std::map` (O(log n) sorted keys), `std::unordered_set` / `std::set` (unique elements), and `std::priority_queue` (O(log n) min/max heap). Pair them with `<algorithm>` functions taking `[begin(), end())` half-open iterator ranges and custom lambda comparators — note `std::sort` runs in guaranteed O(n log n) Introsort!",
      concepts: [
        { term: "Sequence & Adapter Containers", detail: "vector (default), deque (push_front/back), stack, queue, and priority_queue (heap)." },
        { term: "Associative Containers (map vs unordered_map)", detail: "map keeps keys sorted in O(log n) tree; unordered_map gives O(1) average hash lookup." },
        { term: "Iterator Ranges [begin, end)", detail: "Algorithms operate uniformly across any container using begin()/end() iterator pairs." },
        { term: "<algorithm> & <numeric> Powerhouses", detail: "std::sort, std::lower_bound, std::count_if, std::transform, and std::accumulate." },
      ],
      syntaxBlocks: [
        `// Sorting Objects, Hash Frequency Counting & Priority Heap\n#include <algorithm>\n#include <iostream>\n#include <queue>\n#include <string>\n#include <unordered_map>\n#include <vector>\n\nstruct StudentScore { std::string name; int marks; };\n\nint main() {\n    std::vector<StudentScore> list = {{"Diya", 88}, {"Aarav", 96}, {"Kabir", 79}};\n    std::sort(list.begin(), list.end(), [](const auto& a, const auto& b) {\n        return a.marks > b.marks; // Descending sort\n    });\n\n    std::unordered_map<std::string, int> counts;\n    for (const auto& tag : {"C++", "STL", "C++"}) counts[tag]++;\n\n    std::priority_queue<int> maxHeap;\n    maxHeap.push(40); maxHeap.push(95); maxHeap.push(72);\n    std::cout << "Top: " << list[0].name << " | Heap max: " << maxHeap.top() << "\\n";\n    return 0;\n}`,
      ],
      examples:
        "Example 1 — Checking Presence Without Inserting in `unordered_map`:\nNote `counts[\"missing\"]` silently INSERTS `0` into the map! Use `counts.contains(\"missing\")` (C++20) or `counts.find(...) != counts.end()` for read-only checks!\n\nExample 2 — Iterator Invalidation Trap:\nNever store iterators or references into a `std::vector` across `.push_back()` — reallocation moves elements in memory!",
      practicalDemo:
        "Use STL containers + `<algorithm>` to deduplicate tags via `std::unordered_set`, count frequencies with `unordered_map`, and sort structs descending via `std::sort` lambda.",
      realWorldUseCases:
        "Competitive programming, search engine inverted indexes, shortest-path priority queues, and high-frequency order books.",
      summary:
        "Default to std::vector, use unordered_map/set for O(1) lookup, and compose <algorithm> functions instead of manual loops.",
    },
    "File Handling": {
      introduction:
        "C++ file I/O uses RAII-safe stream classes in `<fstream>` (`std::ifstream`, `std::ofstream`, `std::fstream`) paired with `<filesystem>` (`std::filesystem::path`, C++17) so open files close deterministically whenever variables leave scope.",
      explanation:
        "Open output files with `std::ofstream out(path, std::ios::app)` (append) or default truncate (`std::ios::out`), and read input streams with `std::ifstream in(path)`. Always verify `if (!in.is_open())` (or `if (!in)`). Read text lines cleanly with `while (std::getline(in, line))` — NEVER write `while (!in.eof())`, which suffers the exact same extra-trailing-line bug as C's `feof`! Use `std::filesystem` to check file existence, sizes, and create directories portably.",
      concepts: [
        { term: "RAII File Streams (<fstream>)", detail: "ifstream (read), ofstream (write), fstream (read/write) close files automatically in destructors." },
        { term: "Clean Read Loop (`while (std::getline(...))`)", detail: "Drives loop strictly from stream read success rather than fragile `!eof()` checks." },
        { term: "File Modes (`app`, `binary`, `trunc`)", detail: "Combine with `|`, e.g., `std::ios::out | std::ios::app` to append logs safely." },
        { term: "C++17 `<filesystem>` Utilities", detail: "`fs::create_directories()`, `fs::exists()`, `fs::file_size()` simplify OS paths cleanly." },
      ],
      syntaxBlocks: [
        `// Safe Text Logging & Line-by-Line Reading with <fstream> + <filesystem>\n#include <filesystem>\n#include <fstream>\n#include <iostream>\n#include <string>\n\nnamespace fs = std::filesystem;\n\nint main() {\n    fs::create_directories("logs");\n    fs::path logPath = fs::path("logs") / "activity.log";\n\n    {\n        std::ofstream out(logPath, std::ios::app);\n        if (!out) { std::cerr << "Failed to open log\\n"; return 1; }\n        out << "Enrolled in C++ File Handling\\n";\n    } // 'out' flushes and closes automatically here!\n\n    std::ifstream in(logPath);\n    std::string line;\n    while (std::getline(in, line)) {\n        std::cout << "> " << line << "\\n";\n    }\n    return 0;\n}`,
      ],
      examples:
        "Example 1 — Why Scoped `{ std::ofstream out(...); }` Matters:\nPutting `ofstream` inside `{}` before opening `ifstream` on the same path guarantees buffers flush to disk BEFORE reading!\n\nExample 2 — Parsing Delimited CSV Fields:\nWrap each `line` in `std::istringstream ss(line)` and read columns with `std::getline(ss, col, ',')`.",
      practicalDemo:
        "Write a C++17 file manager using `std::filesystem` + `<fstream>` to append student CSV rows, read them back cleanly via `std::getline`, and parse fields with `std::istringstream`.",
      realWorldUseCases:
        "Game save states, telemetry log rotation, CSV dataset ingestion, and config persistence.",
      summary:
        "Combine RAII <fstream> streams, `while (std::getline(...))` loops, and C++17 `std::filesystem` for clean, leak-free disk I/O.",
    },
    "Mini Project: Banking Application": {
      introduction:
        "Bring together modern C++ OOP encapsulation, inheritance (`Account`, `SavingsAccount`), runtime polymorphism (`virtual`/`override`), STL (`std::unordered_map`, `std::vector`, `std::unique_ptr`), exception safety, and `<fstream>` persistence into a Banking Application.",
      explanation:
        "Design an abstract/polymorphic `BankAccount` storing private balance & transaction ledger, deriving `SavingsAccount` (adds monthly interest via `override`). Store accounts in `std::unordered_map<std::string, std::unique_ptr<BankAccount>>` for O(1) lookup with zero memory leaks, enforce positive deposits and sufficient balance checks via `std::runtime_error`, and log transactions via RAII `std::ofstream`.",
      concepts: [
        { term: "Polymorphic Account Hierarchy", detail: "Base `Account` with virtual destructor and `virtual void applyMonthlyUpdate() override`." },
        { term: "Smart-Pointer + Hash-Map Ledger", detail: "`unordered_map<string, unique_ptr<Account>>` owns accounts safely with O(1) lookup." },
        { term: "Exception-Guarded Transactions", detail: "Deposit/withdraw/transfer reject invalid sums cleanly without corrupting balances." },
        { term: "RAII Transaction Audit File", detail: "Append timestamped entries safely to `transactions.log` using `<fstream>`." },
      ],
      syntaxBlocks: [
        `// banking_app.cpp — Complete Modern C++ Capstone Foundation\n#include <fstream>\n#include <iostream>\n#include <memory>\n#include <stdexcept>\n#include <string>\n#include <unordered_map>\n\nclass Account {\nprivate:\n    std::string id;\n    double balance;\npublic:\n    Account(std::string accId, double bal) : id(std::move(accId)), balance(bal) {}\n    virtual ~Account() = default;\n    virtual void applyMonthlyRule() = 0;\n    void deposit(double amt) { if (amt <= 0) throw std::invalid_argument("Bad amt"); balance += amt; }\n    void withdraw(double amt) { if (amt > balance) throw std::runtime_error("Insufficient"); balance -= amt; }\n    double getBalance() const { return balance; }\n    const std::string& getId() const { return id; }\n};\n\nclass SavingsAccount : public Account {\npublic:\n    using Account::Account;\n    void applyMonthlyRule() override { deposit(getBalance() * 0.005); }\n};`,
      ],
      examples:
        "Example 1 — Safe Transfer Across `unordered_map` Accounts:\nLookup `from` and `to` -> call `from->withdraw(amt)` first (throws if short) -> call `to->deposit(amt)` -> append audit line to `transactions.log`.",
      practicalDemo:
        "Implement the `BankSystem` manager class holding `unordered_map<string, unique_ptr<Account>>`, add `transfer()` + `<fstream>` audit export, and submit in the Practical Lab.",
      realWorldUseCases:
        "Core financial transaction engines, C++ interview LLD design rounds, and high-reliability ledger services.",
      summary:
        "Congratulations on completing C++ Programming! Master the Banking Application lab and verify your skills in the final exams.",
    },
  },
};
