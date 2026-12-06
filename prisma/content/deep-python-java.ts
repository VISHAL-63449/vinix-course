import type { RichTopicContent } from "./web-frontend";

export const DEEP_PYTHON_JAVA: Record<string, Record<string, RichTopicContent>> = {
  Python: {
    "Introduction": {
      introduction:
        "Python is a high-level, dynamically typed, general-purpose programming language designed by Guido van Rossum and first released in 1991 around a single guiding philosophy: code is read far more often than it is written. By replacing curly braces and verbose type ceremony with clean, English-like syntax and mandatory indentation, Python enables engineers to express complex algorithms in a fraction of the lines required by lower-level languages.\n\nUnder the hood, the standard CPython runtime compiles your `.py` source files into platform-independent bytecode (`.pyc`) and executes it inside a stack-based virtual machine. Paired with an interactive REPL for instant feedback, Python's 'batteries-included' standard library, and an unmatched ecosystem on PyPI, Python dominates machine learning, backend web APIs, scientific computing, and automation scripting.",
      explanation:
        "### How It Works\nWhen you execute `python app.py`, CPython does not interpret raw text line by line from scratch. Instead, it tokenizes and parses your source code into an Abstract Syntax Tree (AST), compiles that AST into compact bytecode instructions stored in `__pycache__/`, and feeds those instructions into the CPython Virtual Machine (PVM) evaluation loop.\n\n- **Indentation as Block Scope:** Unlike C or Java, where `{}` braces delimit blocks and indentation is purely cosmetic, Python enforces indentation (PEP 8 standard: 4 spaces per nesting level) at compile time.\n- **Interactive REPL:** Running `python` without a filename opens the Read-Eval-Print Loop, allowing instant experimentation, expression evaluation, and introspection with `help()`, `dir()`, and `type()`.\n- **Batteries-Included Standard Library:** Modules like `math`, `datetime`, `json`, `pathlib`, `csv`, and `http.server` ship with every Python installation—no external package manager required for core tasks.\n- **Strong, Dynamic Typing:** Variables carry no fixed static type declarations, yet every runtime object has a strict type that prevents silent coercion bugs like `\"5\" + 3`.\n\n### Key Comparison / Rules\n- **4 Spaces vs Tabs:** Always configure your editor to insert 4 spaces per Tab; Python 3 raises `TabError` if tabs and spaces are mixed in the same block.\n- **Strong vs Weak Typing:** Python is dynamically typed (types checked at runtime) AND strongly typed (`\"10\" + 5` raises `TypeError`, unlike JavaScript which coerces to `\"105\"`).\n- **Python 3 vs Legacy Python 2:** Python 2 reached end-of-life in 2020; always target Python 3.10+ (`python3` / `python`) with `print()` as a function and UTF-8 strings by default.\n\n### Common Mistakes & Fixes\n- **Mixing Tabs and Spaces:** Copying snippets from different sources can introduce invisible tab characters that trigger `IndentationError` or `TabError`. Fix: Enable 'Render Whitespace' in VS Code and convert tabs to 4 spaces.\n- **Forgetting the Colon (`:`):** Every compound header (`if`, `for`, `def`, `class`) must end with `:` before the indented suite begins, or Python raises `SyntaxError`.\n- **Naming Scripts After Standard Modules:** Naming your file `json.py` or `random.py` shadows the built-in module when you run `import json`. Fix: Use descriptive project filenames like `parse_orders.py`.",
      concepts: [
        { term: "CPython Bytecode (.pyc)", detail: "CPython compiles `.py` source files into bytecode cached inside `__pycache__` before executing them on the Python Virtual Machine. This speeds up subsequent module imports because parsing is skipped when source timestamps are unchanged." },
        { term: "4-Space Indentation (PEP 8)", detail: "Indentation defines logical block membership for conditionals, loops, functions, and classes rather than curly braces. PEP 8 mandates exactly 4 spaces per indentation level and forbids mixing tabs with spaces." },
        { term: "Interactive REPL", detail: "Launching `python` with no file opens a Read-Eval-Print Loop where expressions evaluate immediately and `_` stores the last result. Developers use it to test standard library calls, inspect objects with `dir()`, and prototype small formulas." },
        { term: "Batteries-Included Standard Library", detail: "Python ships with over 200 built-in modules covering file systems (`pathlib`), serialization (`json`, `csv`), dates (`datetime`), math, and networking. Relying on the standard library first keeps scripts portable with zero third-party dependencies." },
        { term: "Strong Dynamic Typing", detail: "Names bind to objects at runtime without type declarations, so the same variable can later reference a different object type. However, operations between incompatible types fail loudly with `TypeError` rather than silently coercing values." },
        { term: "PEP 8 & Zen of Python", detail: "PEP 8 is Python's official style guide covering naming, spacing, and line length conventions for readable teams. Running `import this` prints Tim Peters' 'Zen of Python' aphorisms emphasizing simplicity and explicitness." },
      ],
      syntaxBlocks: [
        `# 1. Clean 4-space indentation & standard library usage
import math
from datetime import date

def circle_report(radius: float) -> str:
    # Everything indented 4 spaces belongs to circle_report
    area = math.pi * (radius ** 2)
    today = date.today().isoformat()
    return f"[{today}] Radius {radius} -> Area {area:.2f}"

print(circle_report(5.0))`,
        `# 2. Exploring objects in the Python REPL
# Start REPL: python
# >>> x = "vinix"
# >>> type(x)          # <class 'str'>
# >>> dir(x)           # Lists all string methods
# >>> help(str.title)  # Reads built-in documentation
# >>> 2 ** 10          # 1024 (last value stored in _)`,
        `# 3. Inspecting compiled CPython bytecode with dis
import dis

def add_tax(price: float) -> float:
    return price * 1.18

# Prints the stack-machine instructions CPython executes
dis.dis(add_tax)`,
      ],
      examples:
        "Example 1 — Indentation Defines Scope:\ndef greet(name):\n    message = f\"Hello, {name}!\"   # Inside function (4 spaces)\n    print(message)\nprint(\"Done\")                     # Top level (0 spaces)\n# Output: Done (and Hello, <name>! when greet() is called)\n\nExample 2 — Standard Library Without Extra Installs:\nimport statistics\nscores = [82, 91, 78, 95, 88]\nprint(f\"Mean: {statistics.mean(scores):.1f}, Median: {statistics.median(scores)}\")\n# Output: Mean: 86.8, Median: 88\n\nExample 3 — Strong Typing Prevents Silent Bugs:\ntotal = \"100\"\n# total + 25 -> TypeError: can only concatenate str (not \"int\") to str\nprint(int(total) + 25)\n# Output: 125",
      practicalDemo:
        "1. Open your terminal and verify your Python version using `python --version` (ensure Python 3.10+).\n2. Launch the interactive REPL (`python`), run `import this`, and inspect methods on a string using `dir(\"hello\")`.\n3. Create `welcome.py` in your workspace using `datetime` and `math` to print today's date and the square root of 144.\n4. Run `python welcome.py` and confirm `__pycache__` is only generated when importing a module.",
      realWorldUseCases:
        "Python powers backend APIs at Instagram, Spotify, and Dropbox via Django and FastAPI, serves as the primary interface for PyTorch and TensorFlow AI pipelines, and runs automated cloud infrastructure scripts across AWS, GCP, and DevOps toolchains.",
      summary:
        "Python compiles readable, 4-space indented source files into CPython bytecode and provides a rich standard library out of the box. Mastering the REPL, strong dynamic typing, and PEP 8 conventions sets the foundation for every Python discipline.",
    },
    "Environment and Virtual Environments": {
      introduction:
        "Real-world Python projects rarely rely solely on the standard library—they depend on external packages such as FastAPI, SQLAlchemy, Pandas, or Pytest installed from the Python Package Index (PyPI). Installing these packages directly into your operating system's global Python folder creates immediate dependency conflicts when Project A requires `pydantic==1.10` while Project B requires `pydantic==2.9`, or when an OS tool breaks after a library upgrade.\n\nVirtual environments solve this cleanly by creating an isolated, lightweight folder (commonly `.venv/`) inside each project containing its own Python interpreter symlink and `site-packages` directory. Pairing `.venv` with pinned dependency manifests (`requirements.txt` or `pyproject.toml`) and clean VS Code interpreter selection guarantees reproducible builds across developer laptops, CI runners, and production containers.",
      explanation:
        "### How It Works\nThe built-in `venv` module copies or symlinks the base Python binary into `.venv/` and creates an isolated `site-packages` directory. When you activate `.venv`, your shell prepends `.venv/Scripts` (Windows) or `.venv/bin` (macOS/Linux) to the `PATH` environment variable so `python` and `pip` resolve inside the project rather than globally.\n\n- **Creating an Environment:** Run `python -m venv .venv` in the project root. Using `python -m pip` guarantees you invoke the `pip` tied to that exact interpreter.\n- **Activating and Verifying:** On Windows PowerShell run `.venv\\Scripts\\Activate.ps1`; on macOS/Linux run `source .venv/bin/activate`. Confirm with `which python` (Unix) or `Get-Command python` (PowerShell).\n- **Dependency Manifests (`requirements.txt`):** Run `pip freeze > requirements.txt` to capture exact installed versions, and `pip install -r requirements.txt` on another machine to replicate the environment.\n- **VS Code Interpreter Selection:** Press `Ctrl+Shift+P` -> `Python: Select Interpreter` and pick `.venv` so IntelliSense, linting, and the debugger resolve project packages accurately.\n\n### Key Comparison / Rules\n- **Global Python vs `.venv`:** Never run `pip install` globally for application dependencies; reserve global installs strictly for CLI tools managed via `pipx`.\n- **Never Commit `.venv/` to Git:** Virtual environments contain platform-specific binaries and thousands of files. Always add `.venv/` to `.gitignore` and commit `requirements.txt` or `pyproject.toml` instead.\n- **`pip install` vs `python -m pip install`:** Prefer `python -m pip install` so Windows never accidentally installs packages into a different Python version on `PATH`.\n\n### Common Mistakes & Fixes\n- **PowerShell Script Execution Policy Error:** Windows may block `Activate.ps1` with `UnauthorizedAccess`. Fix: Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or invoke `.venv\\Scripts\\python.exe` directly without activation.\n- **Installing Without Activating:** Running `pip install fastapi` while `.venv` is inactive pollutes global Python and causes `ModuleNotFoundError` inside VS Code. Fix: Check the `(.venv)` shell prompt prefix before installing.\n- **Unpinned `requirements.txt`:** Writing bare names like `requests` without `==` or `>=` causes surprise breaking upgrades months later. Fix: Pin tested versions via `pip freeze > requirements.txt`.",
      concepts: [
        { term: "Virtual Environment (.venv)", detail: "A self-contained directory holding a project-specific Python binary link and isolated `site-packages` folder. Multiple projects on the same machine can safely use incompatible library versions side by side." },
        { term: "python -m venv vs pip", detail: "The `-m` flag runs a standard library module as a script using the exact Python executable you typed. Running `python -m pip install` eliminates interpreter mismatch bugs on systems with multiple Python installs." },
        { term: "requirements.txt", detail: "A plain-text manifest listing third-party packages and pinned version specifiers such as `httpx==0.27.2`. Teammates and CI pipelines recreate the identical environment via `pip install -r requirements.txt`." },
        { term: "pyproject.toml", detail: "Modern Python's standardized project configuration file (PEP 518/621) replacing legacy `setup.py` files. It stores package metadata, dependencies, and tool settings for Ruff, Black, and Pytest in one place." },
        { term: "PATH Activation", detail: "Activating a virtual environment updates your current terminal session's `PATH` so `python` and `pytest` resolve to `.venv` first. Activation is per-terminal-tab and does not modify the system permanently." },
        { term: "VS Code Python Interpreter", detail: "VS Code's Python extension needs to know which `.venv` holds your packages to power autocomplete and breakpoints. Selecting `.venv` ensures integrated terminals auto-activate the environment on launch." },
      ],
      syntaxBlocks: [
        `# 1. Create and activate .venv (Windows PowerShell vs macOS/Linux)
python -m venv .venv

# Windows PowerShell:
# .venv\\Scripts\\Activate.ps1

# macOS / Linux:
# source .venv/bin/activate

# Always upgrade pip inside the new environment
python -m pip install --upgrade pip`,
        `# 2. Install packages, verify location, and freeze manifest
python -m pip install requests rich pytest
python -c "import sys; print(sys.executable)"
python -m pip freeze > requirements.txt

# On a fresh machine or CI runner:
python -m pip install -r requirements.txt`,
        `# 3. Minimal .gitignore and pyproject.toml snippet
# --- .gitignore ---
# .venv/
# __pycache__/
# *.pyc
# .env

# --- pyproject.toml ---
# [project]
# name = "inventory-service"
# version = "0.1.0"
# requires-python = ">=3.11"
# dependencies = ["fastapi>=0.115.0", "uvicorn>=0.32.0"]`,
      ],
      examples:
        "Example 1 — Verifying Active Interpreter:\nimport sys\nprint(sys.prefix != sys.base_prefix, sys.executable)\n# Output: True C:\\Projects\\demo\\.venv\\Scripts\\python.exe\n\nExample 2 — Sample Pinned requirements.txt:\nannotated-types==0.7.0\nanyio==4.6.2\nfastapi==0.115.4\npydantic==2.9.2\n# Output: Reproducible exact versions across dev, staging, and prod\n\nExample 3 — Running Scripts Without Shell Activation:\n# .venv\\Scripts\\python.exe -m pytest -q\n# Output: Executes pytest strictly inside .venv even in restricted shells",
      practicalDemo:
        "1. Create a fresh folder `env-lab`, navigate into it, and initialize an isolated environment with `python -m venv .venv`.\n2. Activate `.venv` and inspect `sys.executable` using `python -c \"import sys; print(sys.executable)\"` to confirm it points inside `.venv`.\n3. Install `rich` with `python -m pip install rich` and export your manifest using `python -m pip freeze > requirements.txt`.\n4. Add `.venv/` and `__pycache__/` to `.gitignore`, then select `.venv` in VS Code via `Python: Select Interpreter`.",
      realWorldUseCases:
        "Every production Python service—from Dockerized FastAPI microservices to Airflow data pipelines and PyTorch research repos—pins dependencies in `requirements.txt` or `pyproject.toml` and builds inside isolated virtual environments to prevent 'works on my machine' deployment failures.",
      summary:
        "Isolated `.venv` folders prevent global dependency collisions across projects. Create environments with `python -m venv .venv`, install with `python -m pip`, exclude `.venv/` from Git, and pin versions in `requirements.txt`.",
    },
    "Variables": {
      introduction:
        "Unlike C or Java, where a variable is a fixed-size memory slot declared to hold one specific type forever, a Python variable is a named reference (label) bound to an object living on the heap. When you write `count = 42`, Python creates or reuses an `int` object `42` and attaches the name `count` to it; reassigning `count = \"forty-two\"` simply moves the label to a new `str` object without altering the original integer.\n\nUnderstanding reference semantics explains everything from tuple unpacking and zero-temp variable swaps to why mutating a shared list affects every variable pointing at it. Modern Python pairs this flexibility with PEP 484 optional type hints (`price: float = 19.99`) so editors and static checkers like `mypy` catch type mismatches before code ever runs.",
      explanation:
        "### How It Works\nEvery Python value is an object with three properties: an identity (`id(obj)`, its memory address in CPython), a type (`type(obj)`), and a value. Assignment (`=`) binds a name in the current namespace to an object reference—it never copies data unless you explicitly copy a mutable container.\n\n- **Core Built-in Scalar Types:** `int` (arbitrary-precision integers that never overflow), `float` (64-bit IEEE-754 decimals), `str` (immutable Unicode text), `bool` (`True`/`False`, a subclass of `int`), and `None` (`NoneType`, representing absence of a value).\n- **Multiple Assignment & Unpacking:** `x, y, z = 10, 20, 30` unpacks iterables positionally, while `first, *rest = [1, 2, 3, 4]` captures trailing items into a list. Swapping needs no temporary variable: `a, b = b, a`.\n- **PEP 8 Naming & Constants:** Use `snake_case` for variables and functions (`total_amount`), `UPPER_SNAKE_CASE` for module-level constants (`MAX_RETRIES = 3`), and avoid shadowing built-ins like `list`, `str`, `id`, or `sum`.\n- **PEP 484 Type Hints:** Annotations like `username: str` or `discount: float | None = None` document intent for humans, IDEs, and `mypy`/`pyright` while remaining zero-overhead at runtime.\n\n### Key Comparison / Rules\n- **Immutable vs Mutable Binding:** Reassigning `x = x + 1` creates a new `int` object and rebinds `x`; appending to a list (`items.append(4)`) mutates the existing object in place for all aliases.\n- **`type(x)` vs `isinstance(x, T)`:** Prefer `isinstance(x, (int, float))` in production checks because it properly respects inheritance (for instance, `bool` subclasses `int`).\n- **Type Hints Are Not Enforced at Runtime:** Python will not raise an error if you assign an `int` to `name: str` at runtime unless you use a static type checker (`mypy`) or runtime validator (`pydantic`).\n\n### Common Mistakes & Fixes\n- **Shadowing Built-in Names:** Writing `list = [1, 2, 3]` or `sum = 0` overwrites Python's built-in `list()` and `sum()` functions in the local scope. Fix: Name them `items` or `running_total`.\n- **Chained Assignment with Mutables:** Writing `a = b = []` makes both `a` and `b` point to the exact same list object. Fix: Initialize separate lists via `a, b = [], []`.\n- **Using `float` for Exact Currency:** Binary floating-point math produces `0.1 + 0.2 == 0.30000000000000004`. Fix: Use `decimal.Decimal(\"0.10\")` or integer cents for financial arithmetic.",
      concepts: [
        { term: "Object Reference Semantics", detail: "Variables in Python are labels referencing heap objects rather than fixed memory boxes. Two variables assigned `b = a` share the same object identity (`id(a) == id(b)`) until one is rebound." },
        { term: "Arbitrary-Precision int", detail: "Python integers automatically expand to hold numbers of any magnitude, such as `2 ** 500`, without integer overflow. This makes Python ideal for cryptography and combinatorics without special BigInteger classes." },
        { term: "Sequence Unpacking & Swapping", detail: "Python unpacks tuples and lists directly into multiple names (`host, port = \"localhost\", 8080`) and supports starred targets (`head, *tail = seq`). Swapping (`a, b = b, a`) evaluates the right-hand tuple first before rebinding both names." },
        { term: "None & NoneType", detail: "`None` is Python's singleton null object representing a missing value, uninitialized field, or void function return. Because only one `None` instance exists in memory, always check `if value is None` rather than `== None`." },
        { term: "PEP 8 Naming Conventions", detail: "PEP 8 prescribes `snake_case` for variables and functions, `UPPER_SNAKE_CASE` for constants, and `PascalCase` for classes. Following PEP 8 prevents subtle bugs like shadowing built-ins (`dict`, `id`, `file`)." },
        { term: "PEP 484 Type Annotations", detail: "Syntax like `age: int = 21` and `tags: list[str]` attaches static type metadata to variables and functions. Tools like `mypy`, `pyright`, and VS Code Pylance analyze annotations statically to surface bugs before execution." },
      ],
      syntaxBlocks: [
        `# 1. Core scalar types, arbitrary-precision int, and type hints
MAX_CONNECTIONS: int = 100
user_id: int = 900719925474099312345  # Never overflows
unit_price: float = 49.95
is_verified: bool = True
middle_name: str | None = None

print(type(user_id), isinstance(is_verified, int))`,
        `# 2. Tuple unpacking, starred capture, and zero-temp swap
record = ("Ananya", "Backend", 94, 98, 91)
name, track, *scores = record
print(name, track, scores)

# Idiomatic swap without a temp variable
left, right = "A", "B"
left, right = right, left`,
        `# 3. Reference identity vs explicit conversion
a = [1, 2]
b = a          # Alias: same object in memory
c = a.copy()   # Shallow copy: distinct list object
print(id(a) == id(b), id(a) == id(c))

raw_qty = "15"
qty = int(raw_qty)
ratio = float("0.75")`,
      ],
      examples:
        "Example 1 — Unpacking Coordinates and Swapping:\nx, y = 10, 25\nx, y = y, x\nprint(f\"x={x}, y={y}\")\n# Output: x=25, y=10\n\nExample 2 — Explicit Casting from User Input:\nprice_text = \"199.50\"\nquantity_text = \"3\"\ntotal = float(price_text) * int(quantity_text)\nprint(f\"Total: {total:.2f}\")\n# Output: Total: 598.50\n\nExample 3 — Avoiding Shared Mutable Aliasing:\nuser_a = []\nuser_b = []\nuser_a.append(\"Python\")\nprint(user_a, user_b)\n# Output: ['Python'] []",
      practicalDemo:
        "1. Create `variables_lab.py` with typed variables for a student profile (`name: str`, `credits: int`, `gpa: float`, `advisor: str | None`).\n2. Demonstrate tuple unpacking on `(\"IND\", \"Bengaluru\", 560001)` and swap two variables without a temporary variable.\n3. Print `id()` of two aliased lists (`a = [1]; b = a`) versus a copied list (`c = a.copy()`) and observe how mutating `a` affects `b` but not `c`.\n4. Convert a numeric string `\"42\"` to `int` and `float`, verifying `isinstance()` on each result.",
      realWorldUseCases:
        "Modern Python backends built with FastAPI and Pydantic use type-annotated variables to validate incoming JSON request payloads automatically, while data teams unpack structured rows from database cursors and CSV files using starred unpacking.",
      summary:
        "Python variables are object references rather than static containers, supporting arbitrary-precision integers, clean unpacking, and PEP 484 type hints. Use `snake_case`, avoid shadowing built-ins, and copy mutable objects explicitly when independence is needed.",
    },
    "Operators": {
      introduction:
        "Python's operator suite combines familiar arithmetic and comparison symbols with uniquely expressive idioms that make numerical, logical, and membership checks read almost like mathematical notation. Distinguishing true division (`/`) from floor division (`//`), leveraging right-associative exponentiation (`**`), and writing chained comparisons (`0 <= score <= 100`) prevent subtle logic errors and redundant bounds checks early in your coding journey.\n\nEqually crucial is Python's distinction between value equality (`==`) and object identity (`is`), as well as the `in` membership protocol and short-circuiting boolean operators (`and`, `or`, `not`). Knowing exactly what each operator returns—including why `is None` is mandatory for singletons and how `and`/`or` return actual operands rather than mere booleans—unlocks concise, idiomatic, bug-free Python.",
      explanation:
        "### How It Works\nOperators in Python map directly to special dunder methods on objects (`+` calls `__add__`, `in` calls `__contains__`, `==` calls `__eq__`). Because operators are dispatched dynamically on objects, `\"ha\" * 3` repeats strings cleanly while `3 / 2` always returns a `float`.\n\n- **True Division (`/`) vs Floor Division (`//`):** `/` always yields a `float` (`6 / 2 == 3.0`), whereas `//` rounds down toward negative infinity (`7 // 2 == 3`, `-7 // 2 == -4`). Remainder `%` satisfies `(a // b) * b + (a % b) == a`.\n- **Exponentiation (`**`) and Precedence:** `2 ** 3 ** 2` associates right-to-left (`2 ** 9 == 512`), and `**` binds tighter than unary minus (`-3 ** 2 == -9`, whereas `(-3) ** 2 == 9`).\n- **Chained Comparisons:** Python natively evaluates `0 <= score <= 100` as `(0 <= score) and (score <= 100)` without evaluating `score` twice.\n- **Identity (`is`) vs Equality (`==`):** `==` compares logical values; `is` checks whether two variables reference the exact same object in memory (`id(a) == id(b)`). Reserve `is` / `is not` strictly for singletons like `None`.\n- **Membership (`in`, `not in`) and Walrus (`:=`):** `in` checks membership in strings, lists, tuples, sets, and dict keys. Python 3.8's walrus operator `:=` assigns and returns a value inside an expression.\n\n### Key Comparison / Rules\n- **`is None` vs `== None`:** Always write `if result is None:` because custom classes can override `__eq__` to behave unexpectedly, whereas `is` is a fast pointer comparison.\n- **`and` / `or` Short-Circuiting:** `a and b` evaluates `b` only if `a` is truthy; `a or b` returns `a` immediately if `a` is truthy, else evaluates and returns `b`.\n- **Bitwise vs Logical:** `&`, `|`, `^`, `~`, `<<`, `>>` operate on binary bits (and set algebra), whereas `and`, `or`, `not` operate on boolean truthiness.\n\n### Common Mistakes & Fixes\n- **Using `is` for String/Integer Equality:** Small integers (`-5` to `256`) are interned by CPython, making `a = 256; b = 256; a is b` accidentally `True` while `a = 1000; b = 1000; a is b` is `False`! Fix: Always use `==` for numbers and strings.\n- **Assuming `//` Truncates Toward Zero:** `-7 // 2` equals `-4`, not `-3`, because Python floors toward negative infinity. Fix: Use `int(-7 / 2)` if truncation toward zero is required.\n- **Confusing `^` with Exponentiation:** `2 ^ 3` performs bitwise XOR (`1`), not `2` cubed (`8`). Fix: Use `2 ** 3` for powers.",
      concepts: [
        { term: "True (/) vs Floor (//) Division", detail: "True division `/` always produces a `float` even when operands divide evenly (`10 / 2 == 5.0`). Floor division `//` returns the largest integer less than or equal to the exact quotient (`-7 // 2 == -4`)." },
        { term: "Exponentiation (**)", detail: "The `**` operator raises a base to a power, supporting integers, floats, and fractional roots (`16 ** 0.5 == 4.0`). It is right-associative and has higher precedence than unary negation." },
        { term: "Chained Comparisons", detail: "Python allows chaining comparison operators of any length, such as `18 <= age < 65` or `a < b == c`. The middle expression is evaluated only once, making range checks concise and bug-free." },
        { term: "Identity (is) vs Equality (==)", detail: "`==` checks whether two objects have equal values by invoking `__eq__`, while `is` checks whether both names point to the identical object in memory. Use `==` for data comparisons and `is None` exclusively for singleton checks." },
        { term: "Membership (in / not in)", detail: "The `in` operator tests whether a substring or element exists inside a sequence, set, or dictionary's keys. It runs in $O(1)$ average time on sets and dicts versus $O(n)$ on lists and tuples." },
        { term: "Short-Circuit Logic & Walrus (:=)", detail: "Logical `and`/`or` stop evaluating as soon as the outcome is determined, safely guarding expressions like `user is not None and user.is_active`. The assignment expression `:=` binds a variable inline during condition or loop checks." },
      ],
      syntaxBlocks: [
        `# 1. Arithmetic, floor division, modulo, and exponentiation
total_seconds = 3725
hours = total_seconds // 3600
minutes = (total_seconds % 3600) // 60
seconds = total_seconds % 60
print(f"{hours}h {minutes}m {seconds}s")  # 1h 2m 5s

# Precedence reminder: ** binds tighter than unary -
print(-3 ** 2, (-3) ** 2)              # -9 9`,
        `# 2. Chained comparisons, identity vs equality, and membership
score = 88
is_b_grade = 80 <= score < 90          # True

token: str | None = None
if token is None:
    print("Missing auth token")

allowed_roles = {"admin", "editor"}    # Set -> O(1) lookup
print("editor" in allowed_roles)       # True`,
        `# 3. Short-circuit fallback and walrus operator (Python 3.8+)
display_name = "" or "Guest User"      # Returns first truthy operand

lines = ["alpha", "beta", ""]
if (n := len(lines)) > 2:
    print(f"Processing {n} lines")`,
      ],
      examples:
        "Example 1 — Pagination Calculation with Floor & Modulo:\ntotal_items = 53\npage_size = 10\npages = (total_items + page_size - 1) // page_size\nprint(f\"Total pages needed: {pages}\")\n# Output: Total pages needed: 6\n\nExample 2 — Range Validation with Chained Comparisons:\ntemp_c = 22.5\nif 18.0 <= temp_c <= 26.0:\n    print(\"Room temperature optimal\")\n# Output: Room temperature optimal\n\nExample 3 — Identity vs Equality Trap:\nx = 1000\ny = 1000\nprint(\"x == y:\", x == y, \"| x is y:\", x is y)\n# Output: x == y: True | x is y: False",
      practicalDemo:
        "1. Write a duration converter script taking `9512` seconds and computing hours, minutes, and remaining seconds using `//` and `%`.\n2. Test `0 <= age <= 120` in a range check and verify `is None` vs `is not None` on an optional variable.\n3. Benchmark or trace `'admin' in {'admin', 'staff'}` versus checking substring `'py' in 'python'`.\n4. Experiment in the REPL with `-5 ** 2` vs `(-5) ** 2` and `10 / 2` vs `10 // 2`.",
      realWorldUseCases:
        "Floor division and modulo drive pagination offsets in REST APIs and time-bucket aggregations, chained comparisons validate financial thresholds and sensor bounds, and `is None` checks guard optional configuration values across every Python codebase.",
      summary:
        "Python separates true float division `/` from floor division `//`, supports readable chained comparisons like `low <= x <= high`, and distinguishes value equality `==` from singleton identity `is None`.",
    },
    "Conditional Statements": {
      introduction:
        "Conditional branching lets a program inspect runtime data and choose distinct execution paths cleanly based on business rules, user roles, or error states. Python streamlines traditional `if / elif / else` chains with mandatory indentation, truthy and falsy evaluation rules that eliminate verbose `.length == 0` checks on empty collections, and concise inline ternary expressions for clean single-line value selection.\n\nStarting in Python 3.10, structural pattern matching (`match` / `case`) elevated branching even further—allowing developers not only to switch on exact literals and OR patterns, but also to destructure tuples, dictionaries, and class instances while binding extracted variables and applying inline guard conditions inside one declarative construct without accidental fall-through.",
      explanation:
        "### How It Works\nPython evaluates conditions top-to-bottom and executes only the first branch whose condition evaluates as truthy, skipping all subsequent `elif` and `else` blocks. Because any object can appear in an `if` header, Python invokes `__bool__()` (or `__len__()` if `__bool__` is absent) to determine truthiness.\n\n- **Truthy & Falsy Values:** Falsy values are `False`, `None`, numeric zeros (`0`, `0.0`), and empty containers (`\"\"`, `[]`, `()`, `{}`, `set()`). Every non-zero number and non-empty container is truthy, making `if not items:` the idiomatic empty check.\n- **Ordering & Guard Clauses:** Place the most specific conditions first in `if / elif / else` ladders, and prefer early-return guard clauses inside functions to avoid deep arrow-shaped nesting.\n- **Conditional (Ternary) Expression:** `label = \"Pass\" if score >= 50 else \"Fail\"` evaluates lazily and requires both `if` and `else` clauses.\n- **Structural Pattern Matching (`match`/`case`, 3.10+):** Compares a subject against literal values, OR patterns (`400 | 404`), sequence/dict shapes (`{\"type\": \"click\", \"x\": x}`), wildcards (`_`), and inline `if` guards.\n\n### Key Comparison / Rules\n- **`if not seq:` vs `if len(seq) == 0:`:** PEP 8 recommends `if not seq:` for emptiness checks, while `if x is None:` should be used when `0` or `[]` must be distinguished from `None`.\n- **Ternary Expression vs `if` Statement:** Use `a if cond else b` only for short, single-line expressions; use a standard `if / else` block whenever logic spans multiple statements or nests ternaries.\n- **`match` Does Not Fall Through:** Unlike C/Java `switch` statements, Python `match` cases never fall through to the next `case`, so no `break` keyword is needed.\n\n### Common Mistakes & Fixes\n- **Shadowing or Missing `else` in Ternary:** Writing `x = 10 if flag` raises `SyntaxError`; Python requires `x = 10 if flag else 0`.\n- **Accidental Unconditional `case var:`:** In `match`, writing `case status:` without a dotted attribute (`HttpStatus.OK`) creates a capture pattern that binds ANY value into `status` and always matches! Fix: Use literals, dotted constants, or type patterns like `case int(n):`.\n- **Checking `if count:` When `0` Is Valid:** If `0` is a legitimate numeric input, `if not count:` treats `0` as missing. Fix: Check `if count is None:` instead.",
      concepts: [
        { term: "Truthy and Falsy Protocol", detail: "Every Python object has a boolean truth value: zeros, `None`, `False`, and empty collections are falsy, while non-empty objects and non-zero numbers are truthy. Idiomatic Python checks `if items:` rather than `if len(items) > 0:`." },
        { term: "Ordered if / elif / else", detail: "Branches execute sequentially until the first truthy predicate matches, bypassing remaining clauses. Ordering narrower conditions before broader ones prevents unreachable `elif` branches." },
        { term: "Guard Clauses (Early Return)", detail: "Checking invalid states at the top of a function and returning or raising immediately eliminates deep indentation. Flat guard clauses keep the happy path at a single indentation level." },
        { term: "Inline Ternary Expression", detail: "The syntax `true_val if condition else false_val` selects between two expressions inline without mutating variables across blocks. Only the winning branch is evaluated." },
        { term: "Structural match / case (3.10+)", detail: "Introduced in Python 3.10, `match` inspects both the shape and contents of data structures such as tuples, dicts, and objects. Matched sub-values bind directly to pattern variables for clean dispatch logic." },
        { term: "Pattern Guards & Wildcard (_)", detail: "Adding `if condition` to a `case` clause applies extra filtering after structural matching succeeds. The wildcard `case _:` acts as the fallback default branch without binding any variable." },
      ],
      syntaxBlocks: [
        `# 1. Guard clauses and ordered if / elif / else
def calculate_shipping(cart_total: float, is_vip: bool) -> float:
    if cart_total <= 0:
        return 0.0
    if is_vip or cart_total >= 100.0:
        return 0.0
    elif cart_total >= 50.0:
        return 4.99
    else:
        return 9.99`,
        `# 2. Truthy empty checks & inline ternary expression
pending_orders = []
status_banner = "Queue ready" if pending_orders else "No pending orders"

user_input: int | None = 0
# Distinguish 0 from None explicitly!
if user_input is not None:
    print(f"Configured retries: {user_input}")`,
        `# 3. Structural Pattern Matching (Python 3.10+)
def handle_event(event: dict) -> str:
    match event:
        case {"type": "purchase", "amount": amt} if amt > 0:
            return f"Charged \${amt:.2f}"
        case {"type": "refund", "reason": reason}:
            return f"Refunded: {reason}"
        case {"type": "ping" | "health"}:
            return "OK"
        case _:
            return "Unknown event"`,
      ],
      examples:
        "Example 1 — HTTP Status Routing with match/case:\nstatus = 404\nmatch status:\n    case 200 | 201:\n        msg = \"Success\"\n    case 401 | 403:\n        msg = \"Unauthorized\"\n    case 404:\n        msg = \"Not Found\"\n    case _:\n        msg = \"Server Error\"\nprint(msg)\n# Output: Not Found\n\nExample 2 — Idiomatic Truthy Check:\nerrors = [\"Missing email\"]\nif errors:\n    print(f\"Fix {len(errors)} error(s)\")\n# Output: Fix 1 error(s)\n\nExample 3 — Inline Ternary Label:\nbattery = 18\nalert = \"Low Battery\" if battery < 20 else \"Normal\"\nprint(alert)\n# Output: Low Battery",
      practicalDemo:
        "1. Write a `classify_grade(score: int)` function using ordered `if / elif / else` branches and a guard clause for scores outside `0..100`.\n2. Replace a `len(cart) == 0` check with `if not cart:` and use a ternary expression to set `shipping_label`.\n3. Implement a CLI command parser using Python 3.10+ `match command.split():` handling `[\"quit\"]`, `[\"open\", filename]`, and `[\"resize\", w, h]`.\n4. Test a numeric `0` variable with `if val is not None:` vs `if val:` to observe the difference.",
      realWorldUseCases:
        "Webhooks, AST interpreters, and event-driven APIs use `match/case` to unpack nested JSON payloads cleanly, while service layers rely on guard clauses and truthy checks to validate request preconditions before hitting the database.",
      summary:
        "Python conditionals combine truthy/falsy emptiness checks, guard clauses, ternary expressions, and Python 3.10+ structural `match/case` pattern matching. Always guard `None` explicitly when `0` or empty containers are valid inputs.",
    },
    "Loops": {
      introduction:
        "Iteration in Python is built around the iterator protocol rather than manual index counters. Instead of writing C-style `for (int i = 0; i < n; i++)` loops that invite off-by-one indexing bugs, Python's `for` loop directly pulls elements one by one from any iterable—lists, strings, tuples, dictionary views, file streams, or lazy generators—while keeping loop bodies clean and focused on domain logic.\n\nWhen you genuinely need positional indices, paired sequences, or early termination logic, Python provides dedicated built-in helpers: `range()` for memory-constant integer sequences, `enumerate()` for clean index-value pairs, and `zip()` for lockstep iteration, alongside `while` loops for open-ended state machines and the `for ... else` clause for flag-free search verification.",
      explanation:
        "### How It Works\nA `for item in iterable:` loop calls `iter(iterable)` once to obtain an iterator, then repeatedly invokes `next()` until `StopIteration` is raised internally. Because items are yielded lazily on demand, iterating over a million-element `range(1_000_000)` or a multi-gigabyte file consumes $O(1)$ extra memory.\n\n- **`range(start, stop, step)`:** Generates integer sequences lazily with half-open bounds `[start, stop)`. `range(5)` yields `0..4`; `range(10, 0, -2)` counts down `10, 8, 6, 4, 2`.\n- **`enumerate(seq, start=0)`:** Yields `(index, element)` tuples so you never have to write `range(len(seq))` just to track positions.\n- **`zip(seq1, seq2, strict=False)`:** Iterates multiple sequences in lockstep, stopping at the shortest unless `strict=True` (Python 3.10+) raises `ValueError` on mismatched lengths.\n- **`while`, `break`, `continue`, and `loop-else`:** `while` repeats while a condition stays truthy; `break` exits the loop immediately, `continue` jumps to the next iteration, and the optional `else:` block runs *only* if the loop finished naturally without hitting `break`.\n\n### Key Comparison / Rules\n- **Direct `for item in items` vs `range(len(items))`:** Use direct iteration or `enumerate(items)` 99% of the time; reserve `range(len(items))` only when mutating indices in place.\n- **`zip(..., strict=True)`:** Enable `strict=True` in Python 3.10+ when combining parallel arrays (like `headers` and `row_values`) so unequal lengths fail loudly instead of silently dropping trailing data.\n- **`for ... else` Naming:** Think of `else:` on a loop as `nobreak:`—it runs when a search loop exhausts all items without finding a target via `break`.\n\n### Common Mistakes & Fixes\n- **Mutating a List While Iterating Over It:** Calling `items.remove(x)` inside `for x in items:` shifts indices and skips elements. Fix: Iterate over a copy (`for x in items[:]`) or build a filtered list with a comprehension.\n- **Infinite `while` Loops:** Forgetting to update the loop condition variable or missing a `break` freezes execution. Fix: Ensure every path modifies state toward termination.\n- **Exhausting a `zip` Iterator Twice:** `zip()` returns a one-shot iterator, so looping over a stored `z = zip(a, b)` a second time yields nothing. Fix: Call `zip()` inline or convert with `list(zip(a, b))` if reused.",
      concepts: [
        { term: "Iterator Protocol (for-in)", detail: "Python's `for` loop works uniformly across lists, strings, dictionaries, files, and generators by calling `iter()` and `next()`. It eliminates manual index bounds and prevents off-by-one slicing bugs." },
        { term: "Lazy range() Sequences", detail: "`range(start, stop, step)` computes integers on the fly using constant memory regardless of range size. Its stop bound is exclusive, matching Python's zero-based slicing convention." },
        { term: "enumerate() Indexing", detail: "`enumerate(iterable, start=1)` pairs each item with a running counter without calling `len()`. Unpacking `for idx, val in enumerate(items):` keeps both index and value readable." },
        { term: "zip() Parallel Iteration", detail: "`zip(a, b)` pairs corresponding elements from multiple iterables into tuples in lockstep. Passing `strict=True` (Python 3.10+) enforces equal lengths and raises `ValueError` on mismatches." },
        { term: "break & continue Control", detail: "`break` immediately exits the innermost enclosing loop, whereas `continue` skips the remainder of the current iteration and moves to the next item. Combining `continue` with early checks keeps loop bodies flat." },
        { term: "Loop else (No-Break Clause)", detail: "An `else:` clause attached to `for` or `while` executes exclusively when the loop finishes all iterations without encountering `break`. It eliminates boilerplate `found = False` flag variables in linear search loops." },
      ],
      syntaxBlocks: [
        `# 1. Idiomatic enumerate() and zip(..., strict=True)
students = ["Aarav", "Meera", "Kabir"]
scores = [92, 87, 95]

for rank, (name, score) in enumerate(zip(students, scores, strict=True), start=1):
    print(f"#{rank}: {name} -> {score}")`,
        `# 2. for-else search pattern (no boolean flag needed!)
ports = [22, 80, 443, 8080]
target = 5432

for port in ports:
    if port == target:
        print(f"Port {target} is open")
        break
else:
    print(f"Port {target} not found in scan")`,
        `# 3. Bounded while loop with continue and break
attempts = 0
max_attempts = 3

while attempts < max_attempts:
    attempts += 1
    code = "0000" if attempts < 2 else "4242"
    if code != "4242":
        print("Invalid PIN, retrying...")
        continue
    print("Unlocked!")
    break`,
      ],
      examples:
        "Example 1 — Countdown with range():\nfor sec in range(3, 0, -1):\n    print(sec)\nprint(\"Lift off!\")\n# Output: 3, 2, 1, Lift off!\n\nExample 2 — Building Lookup with enumerate():\ntasks = [\"Lint\", \"Test\", \"Deploy\"]\nfor step, task in enumerate(tasks, start=1):\n    print(f\"Step {step}: {task}\")\n# Output: Step 1: Lint | Step 2: Test | Step 3: Deploy\n\nExample 3 — Safe Filtering Without Mutating During Iteration:\nnums = [1, 2, 3, 4, 5, 6]\nevens = [n for n in nums if n % 2 == 0]\nprint(evens)\n# Output: [2, 4, 6]",
      practicalDemo:
        "1. Write a script pairing two equal-length lists (`products` and `prices`) using `zip(..., strict=True)` and numbering each line with `enumerate(..., start=1)`.\n2. Implement a prime-number checker for `n = 29` using `for d in range(2, int(n ** 0.5) + 1):` paired with a `for ... else:` clause.\n3. Write a `while` loop that simulates retry attempts capped at `MAX_RETRIES = 3`, skipping invalid blank inputs with `continue`.\n4. Observe what happens when deleting from a list during iteration vs building a filtered copy.",
      realWorldUseCases:
        "ETL pipelines iterate over database cursors and CSV rows with `enumerate()` for line-numbered error reporting, API clients use bounded `while` loops with exponential backoff for retries, and ML preprocessing zips feature matrices with target labels.",
      summary:
        "Python loops iterate directly over sequences and use `range()`, `enumerate()`, and `zip()` to replace manual index arithmetic. Pair `break`/`continue` with `for ... else` for clean search and retry workflows.",
    },
    "Functions": {
      introduction:
        "Functions (`def`) are the fundamental unit of modularity, abstraction, and code reuse in Python. By encapsulating discrete business logic behind clear parameter contracts, typed return values, and searchable docstrings, functions transform sprawling monolithic scripts into testable, self-documenting building blocks that teams can reason about independently and compose safely.\n\nPython's function signature model is remarkably expressive—supporting positional and keyword arguments, sensible default values, variable-length `*args` and `**kwargs` forwarding, keyword-only separators (`*`) that prevent ambiguous boolean calls, first-class function objects, and concise inline `lambda` expressions. Mastering one notorious trap—mutable default arguments like `items=[]` leaking state across invocations—separates beginners from production Python engineers.",
      explanation:
        "### How It Works\nIn Python, `def` is an executable statement evaluated at module load time that creates a `function` object and binds it to the function's name. Crucially, **default argument expressions are evaluated once when `def` executes, not each time the function is called**. Functions without an explicit `return` statement implicitly return `None`.\n\n- **Positional vs Keyword Arguments:** Callers can pass arguments by position (`connect(\"db\", 5432)`) or explicitly by name (`connect(port=5432, host=\"db\")`), improving call-site clarity.\n- **The Mutable Default `=None` Fix:** Never write `def add_item(item, box=[])` because every call shares the exact same list! Instead, use `box: list[str] | None = None` and assign `if box is None: box = []` inside the body.\n- **Variadic `*args` & `**kwargs`:** `*args` collects extra positional arguments into a tuple; `**kwargs` collects extra keyword arguments into a dict. Placing a bare `*` forces subsequent parameters to be passed strictly as keywords.\n- **Lambdas & Docstrings:** `lambda x: x * 2` creates a single-expression anonymous function ideal for `sorted(..., key=...)`. Triple-quoted docstrings (`\"\"\"...\"\"\"`) immediately under `def` populate `help()` and IDE tooltips.\n\n### Key Comparison / Rules\n- **Parameter Order Rule:** Signatures must follow: positional-or-keyword -> `*args` -> keyword-only -> `**kwargs`.\n- **`def` vs `lambda`:** Use `def` whenever a function needs a name, docstring, type hints, or more than one expression; reserve `lambda` strictly for short inline callbacks.\n- **Return Values vs Side Effects:** Prefer returning computed values cleanly over mutating global variables so functions remain easy to unit test.\n\n### Common Mistakes & Fixes\n- **Mutable Default Argument Bug:** `def append_log(msg, logs=[]):` retains `logs` across all future calls. Fix: Default to `None` and initialize a fresh list/dict inside the function.\n- **Forgetting `return`:** Printing inside a function (`print(total)`) instead of returning (`return total`) causes `result = calc()` to evaluate to `None`.\n- **Using `lambda` Assigned to a Name:** Writing `square = lambda x: x * x` violates PEP 8 (E731) and hides stack trace names. Fix: Write `def square(x): return x * x`.",
      concepts: [
        { term: "First-Class Function Objects", detail: "Functions in Python are full objects that can be assigned to variables, stored in lists or dicts, passed as arguments, and returned from other functions. This enables decorators, callbacks, and dispatch tables." },
        { term: "Mutable Default Argument Trap", detail: "Python evaluates default parameter values once at function definition time rather than per invocation. Defaulting a parameter to `[]` or `{}` shares one mutated container across calls; always use `= None` instead." },
        { term: "*args and **kwargs", detail: "`*args` packs arbitrary trailing positional arguments into a `tuple`, while `**kwargs` packs extra named arguments into a `dict`. Inside a function call, `*seq` and `**mapping` perform the inverse unpacking operation." },
        { term: "Keyword-Only Parameters (*)", detail: "Placing a bare `*` in a signature forces all parameters after it to be passed explicitly by keyword. This prevents callers from mixing up boolean flags like `delete_user(42, True, False)`." },
        { term: "Lambda Expressions", detail: "A `lambda` creates a small anonymous single-expression function without a `return` keyword. It is most useful inline as a `key=` argument to `sorted()`, `min()`, or `max()`." },
        { term: "Docstrings & Type Hints", detail: "A triple-quoted string on the first line of a function becomes its `__doc__` attribute, surfaced by `help()` and Sphinx/MkDocs generators. Combining docstrings with type annotations gives complete API clarity." },
      ],
      syntaxBlocks: [
        `# 1. Safe default=None pattern, keyword-only flag, and docstring
def enroll_student(
    name: str,
    courses: list[str] | None = None,
    *,
    send_welcome: bool = True,
) -> dict[str, object]:
    """Create an enrollment record safely without shared mutable defaults."""
    if courses is None:
        courses = []
    return {"name": name, "courses": courses, "welcomed": send_welcome}

print(enroll_student("Priya", send_welcome=False))`,
        `# 2. *args, **kwargs, and call-site unpacking
def log_event(level: str, *messages: str, **metadata: object) -> None:
    joined = " | ".join(messages)
    print(f"[{level.upper()}] {joined} -> {metadata}")

extra = {"user_id": 104, "region": "ap-south-1"}
log_event("info", "Login succeeded", "MFA verified", **extra)`,
        `# 3. Inline lambda with sorted() vs proper def function
products = [("Keyboard", 45), ("Mouse", 25), ("Monitor", 220)]
by_price = sorted(products, key=lambda item: item[1])
print(by_price)`,
      ],
      examples:
        "Example 1 — Proving the Mutable Default Fix:\ndef add_tag(tag: str, tags: list[str] | None = None) -> list[str]:\n    if tags is None:\n        tags = []\n    tags.append(tag)\n    return tags\nprint(add_tag(\"python\"), add_tag(\"java\"))\n# Output: ['python'] ['java']\n\nExample 2 — Aggregating Variadic Arguments:\ndef average(*nums: float) -> float:\n    return sum(nums) / len(nums) if nums else 0.0\nprint(average(10, 20, 30))\n# Output: 20.0\n\nExample 3 — Keyword-Only Safety:\ndef export_csv(path: str, *, include_header: bool = True) -> str:\n    return f\"{path} (header={include_header})\"\nprint(export_csv(\"report.csv\", include_header=False))\n# Output: report.csv (header=False)",
      practicalDemo:
        "1. Deliberately write a buggy `def add_item(x, items=[]):` function, call it twice, observe the shared-list bug, and fix it with `items: list | None = None`.\n2. Build a `build_url(base, *segments, **query_params)` function using `*args` and `**kwargs`.\n3. Add a keyword-only `*, precision: int = 2` parameter to a calculation helper and verify positional passing raises `TypeError`.\n4. Write a concise Google-style docstring and inspect it in the REPL with `help(build_url)`.",
      realWorldUseCases:
        "Web frameworks like FastAPI use typed function signatures and keyword-only parameters to generate OpenAPI documentation automatically, while logging and wrapper utilities pass arbitrary arguments cleanly via `*args` and `**kwargs`.",
      summary:
        "Python functions support positional, keyword, keyword-only (`*`), and variadic (`*args`/`**kwargs`) parameters alongside docstrings and type hints. Always default mutable parameters to `None` to prevent cross-call state leakage.",
    },
    "Data Structures": {
      introduction:
        "Choosing the right built-in container is often the single highest-leverage performance and clarity decision in Python. Rather than reaching for external libraries prematurely, Python ships four powerhouse built-in data structures written in optimized C: `list` (dynamic ordered array with slicing), `tuple` (immutable fixed record), `dict` (insertion-ordered hash table with safe `.get()`), and `set` (hash-backed unique collection).\n\nUnderstanding the time complexity, ordering guarantees, and mutability contract of each container prevents catastrophic production bottlenecks—such as scanning a 100,000-item `list` repeatedly in $O(n)$ linear time when a `set` or `dict` answers membership queries, deduplication, and key-value lookups in $O(1)$ average time while supporting expressive set algebra.",
      explanation:
        "### How It Works\nLists and tuples store contiguous arrays of object pointers, giving $O(1)$ random index access (`seq[i]`). Dictionaries and sets use open-addressing hash tables, computing `hash(key)` to jump directly to a slot in $O(1)$ average time—which requires keys and set elements to be **hashable** (immutable types like `str`, `int`, `tuple` of immutables).\n\n- **List & Slicing (`seq[start:stop:step]`):** Lists grow dynamically via amortized $O(1)$ `.append()`, support negative indexing (`items[-1]`), and slice cleanly without mutating the original (`items[1:4]`, `items[::-1]`).\n- **Tuple Immutability:** Tuples (`(lat, lng)` or single-element `(42,)`) cannot add, remove, or rebind slots, use less memory than lists, and can serve as dictionary keys.\n- **Dictionary ($O(1)$ Lookup & `.get()`):** Since Python 3.7+, dicts preserve insertion order. Use `d.get(key, default)` for safe missing-key fallbacks, `d.items()` to iterate key-value pairs, and `|` (`d1 | d2`, Python 3.9+) to merge dicts.\n- **Set Deduplication & Algebra:** `{1, 2, 3}` automatically eliminates duplicates and supports union (`|`), intersection (`&`), difference (`-`), and symmetric difference (`^`).\n\n### Key Comparison / Rules\n- **`list` vs `tuple`:** Use `list` for homogeneous, changing collections (shopping cart items); use `tuple` for heterogeneous fixed records (database rows, `(x, y)` coordinates).\n- **Lookup Complexity (`in`):** `x in my_list` is $O(n)$ linear scan; `x in my_set` and `k in my_dict` are $O(1)$ hash lookups.\n- **`{}` Creates an Empty Dict, Not a Set:** Always initialize an empty set with `set()`, never `{}`.\n\n### Common Mistakes & Fixes\n- **Single-Element Tuple Missing Trailing Comma:** Writing `(42)` evaluates to the integer `42`, not a tuple! Fix: Always include the comma: `(42,)`.\n- **Using Mutable Keys in Dicts/Sets:** Putting a `list` inside a `set` or as a `dict` key raises `TypeError: unhashable type: 'list'`. Fix: Convert to a `tuple` first.\n- **Unchecked Bracket Access `d[key]`:** Accessing a missing key with `d[\"missing\"]` crashes with `KeyError`. Fix: Use `d.get(\"missing\", fallback)` or `d.setdefault()`.",
      concepts: [
        { term: "Dynamic List & Slicing", detail: "A `list` is a mutable, ordered sequence backed by a resizable C pointer array with amortized $O(1)$ `.append()`. Slicing (`a[1:4]`) returns a shallow copy of the selected range without raising index errors on out-of-bounds slices." },
        { term: "Immutable Tuple Records", detail: "Tuples are fixed-length, immutable sequences ideal for heterogeneous records and returning multiple values from functions. Because they are immutable, tuples containing immutable elements are hashable and valid dictionary keys." },
        { term: "Dictionary Hash Table (O(1))", detail: "A `dict` maps hashable keys to values in $O(1)$ average time while preserving key insertion order. Methods like `.get()`, `.items()`, and the `|` merge operator prevent brittle `KeyError` crashes." },
        { term: "Set Deduplication & Algebra", detail: "A `set` stores unique, unordered hashable elements with $O(1)$ membership testing. Built-in operators `|` (union), `&` (intersection), `-` (difference), and `^` (symmetric difference) replace nested comparison loops." },
        { term: "Hashability Requirement", detail: "Only objects with a stable hash over their lifetime (`int`, `str`, `float`, `tuple` of hashables) can live in a `set` or act as `dict` keys. Mutable containers like `list`, `dict`, and `set` are unhashable and raise `TypeError`." },
        { term: "Shallow vs Deep Copy", detail: "Slicing `b = a[:]` or calling `a.copy()` creates a new outer container, but nested mutable objects inside remain shared. Use `copy.deepcopy(a)` when cloning nested dicts or 2D lists independently." },
      ],
      syntaxBlocks: [
        `# 1. List slicing, negative indices, and safe tuple syntax
nums = [10, 20, 30, 40, 50]
print(nums[-2:], nums[::-1])      # [40, 50] [50, 40, 30, 20, 10]

singleton = ("only_one",)         # Trailing comma makes it a tuple!
coords = (12.9716, 77.5946)`,
        `# 2. Dictionary O(1) lookups, .get(), and Python 3.9+ merge (|)
defaults = {"theme": "dark", "retries": 3}
user_prefs = {"retries": 5, "lang": "en"}
config = defaults | user_prefs    # {'theme': 'dark', 'retries': 5, 'lang': 'en'}

timeout = config.get("timeout", 30)
for key, val in config.items():
    print(f"{key}={val}")`,
        `# 3. Set deduplication and set algebra
backend_devs = {"Asha", "Ravi", "Neha", "Asha"}
ml_devs = {"Ravi", "Kiran", "Zoya"}

both = backend_devs & ml_devs     # {'Ravi'}
only_backend = backend_devs - ml_devs
all_devs = backend_devs | ml_devs`,
      ],
      examples:
        "Example 1 — Counting Frequencies with dict.get():\nwords = [\"api\", \"db\", \"api\", \"cache\", \"db\", \"api\"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)\n# Output: {'api': 3, 'db': 2, 'cache': 1}\n\nExample 2 — Set Difference for Missing Permissions:\nrequired = {\"read\", \"write\", \"audit\"}\ngranted = {\"read\", \"audit\"}\nmissing = required - granted\nprint(\"Missing:\", missing)\n# Output: Missing: {'write'}\n\nExample 3 — Tuple as Composite Dict Key:\ngrid = {(0, 0): \"Start\", (2, 3): \"Goal\"}\nprint(grid.get((2, 3)))\n# Output: Goal",
      practicalDemo:
        "1. Take a list of duplicate email strings and deduplicate them in one line using `set()`, then convert back to a sorted list.\n2. Build a product catalog `dict` mapping SKU strings to prices and safely query an unknown SKU using `.get(sku, 0.0)`.\n3. Compute common and unique skills between two developer teams using `&` and `-` set operators.\n4. Store 2D `(row, col)` coordinates as `tuple` keys in a game board dictionary.",
      realWorldUseCases:
        "Backend services cache user sessions and configuration maps in `dict`s for $O(1)$ lookup, access-control layers compute permission diffs with `set` algebra, and database drivers return immutable rows as `tuple`s.",
      summary:
        "Use `list` for ordered mutable collections, `tuple` for immutable records and composite keys, `dict` for $O(1)$ key-value lookups via `.get()`, and `set` for instant deduplication and set algebra.",
    },
    "Comprehensions and Iterators": {
      introduction:
        "Comprehensions are one of Python's signature features, letting you construct transformed or filtered lists, dictionaries, and sets in a single declarative expression that replaces multi-line `.append()` loops and temporary accumulator variables. Because comprehension loops run inside CPython's optimized bytecode instructions without repeated attribute lookups on `.append()`, they are typically both shorter to read and noticeably faster than equivalent manual `for` loops.\n\nAlongside comprehensions, Python's lazy generator expressions (`(x for x in seq)`) and built-in functional helpers—short-circuiting `any()` and `all()` predicates plus stable `sorted(..., key=...)` ranking—let you validate, filter, and aggregate massive datasets cleanly without materializing unnecessary intermediate lists in RAM.",
      explanation:
        "### How It Works\nA comprehension follows the template `[transform(x) for x in iterable if predicate(x)]`. Python evaluates the source iterable, keeps only items passing the optional `if` filter, applies `transform`, and collects results directly into a new `list`, `dict` (`{k: v for ...}`), or `set` (`{expr for ...}`). Replacing square brackets with parentheses (`(x * 2 for x in nums)`) produces a **generator expression** that yields values lazily one by one in $O(1)$ memory.\n\n- **List, Dict, and Set Comprehensions:** Build transformed lists, invert/filter dictionaries (`{k: v for k, v in d.items() if v > 0}`), or extract unique normalized tokens with sets.\n- **Generator Expressions Inside `any()` / `all()`:** Passing a generator directly to `any(u.is_admin for u in users)` or `all(p > 0 for p in prices)` short-circuits immediately on the first decisive item without building a throwaway list!\n- **Custom Sorting with `sorted(..., key=...)`:** `sorted()` returns a new sorted list (unlike `list.sort()`, which mutates in place and returns `None`). Pass a `key` function (and optional `reverse=True`) to sort complex objects or multi-field tuples.\n\n### Key Comparison / Rules\n- **Readability Limit:** Keep comprehensions to at most one or two `for` clauses; deeply nested 3-level comprehensions hurt readability and belong in normal `for` loops.\n- **Filter vs Ternary Position:** Filtering `if` sits at the end (`[x for x in a if x > 0]`); value-transforming `if/else` sits before `for` (`[x if x > 0 else 0 for x in a]`).\n- **`sorted()` vs `.sort()`:** Use `sorted(seq)` when you need a new list or are sorting a tuple/dict/set; use `items.sort()` only when mutating an existing list in place.\n\n### Common Mistakes & Fixes\n- **Assigning `result = items.sort()`:** `.sort()` mutates in place and returns `None`, wiping out `result`. Fix: Use `result = sorted(items)`.\n- **Building a List Inside `any([...])`:** Writing `any([x > 10 for x in big_list])` forces Python to compute every element before checking. Fix: Drop the brackets (`any(x > 10 for x in big_list)`) for short-circuiting lazy evaluation.\n- **Using Comprehensions Purely for Side Effects:** Writing `[print(x) for x in items]` allocates a pointless list of `None` values. Fix: Use a plain `for` loop for side effects.",
      concepts: [
        { term: "List / Dict / Set Comprehensions", detail: "Comprehensions provide concise declarative syntax to map and filter iterables directly into new lists, dicts, or sets. They avoid `.append()` boilerplate and run faster than manual Python loops." },
        { term: "Filtering vs Conditional Mapping", detail: "A trailing `if` clause drops unwanted elements from the output, whereas an inline `a if cond else b` before `for` transforms every element into one of two values. Knowing this placement rule prevents syntax confusion." },
        { term: "Generator Expressions", detail: "Replacing `[]` with `()` creates a lazy iterator yielding one value per `next()` call with $O(1)$ memory overhead. Generators can be iterated once and are ideal inputs to `sum()`, `max()`, `any()`, and `all()`." },
        { term: "Short-Circuiting any() & all()", detail: "`any()` returns `True` on the first truthy element and `all()` returns `False` on the first falsy element. When paired with generator expressions, both stop scanning immediately without computing remaining elements." },
        { term: "sorted() with key Functions", detail: "`sorted(iterable, key=fn, reverse=False)` sorts any iterable cleanly into a new list using `fn(item)` as the comparison proxy. Python's Timsort guarantees $O(n \\log n)$ worst-case performance and preserves equal-key relative order (stability)." },
        { term: "Iterator Exhaustion", detail: "Unlike lists, iterators and generators maintain an internal cursor and become empty once fully consumed. Convert to a `list` or `tuple` only if multiple passes over the data are required." },
      ],
      syntaxBlocks: [
        `# 1. List, Dict, and Set comprehensions
raw_prices = [" 12.50 ", "-5.00", " 40.00", "12.50 "]
valid_prices = [float(p.strip()) for p in raw_prices if float(p) > 0]
unique_domains = {email.split("@")[1].lower() for email in ["a@Vinix.io", "b@vinix.io"]}

scores = {"Asha": 91, "Dev": 44, "Kiran": 82}
passed = {name: mark for name, mark in scores.items() if mark >= 50}`,
        `# 2. Short-circuiting any() / all() with generator expressions (no []!)
transactions = [120.0, 45.0, 980.0, 15.0]
all_positive = all(t > 0 for t in transactions)
has_high_value = any(t >= 500 for t in transactions)
total_cents = sum(int(t * 100) for t in transactions)`,
        `# 3. Multi-key sorting with sorted()
students = [
    {"name": "Zara", "gpa": 3.9, "age": 21},
    {"name": "Arjun", "gpa": 3.9, "age": 19},
    {"name": "Maya", "gpa": 3.5, "age": 20},
]
# Sort by GPA descending, then age ascending
ranked = sorted(students, key=lambda s: (-s["gpa"], s["age"]))`,
      ],
      examples:
        "Example 1 — Normalization with Comprehension:\nnames = [\"  alice\", \"BOB \", \"Charlie\"]\nclean = [n.strip().title() for n in names]\nprint(clean)\n# Output: ['Alice', 'Bob', 'Charlie']\n\nExample 2 — Password Validation Using any() & all():\npwd = \"Vinix2026\"\nis_valid = len(pwd) >= 8 and any(c.isdigit() for c in pwd) and any(c.isupper() for c in pwd)\nprint(\"Valid password:\", is_valid)\n# Output: Valid password: True\n\nExample 3 — Inverting a Unique Dictionary:\nroles = {\"u1\": \"admin\", \"u2\": \"editor\"}\nby_role = {role: uid for uid, role in roles.items()}\nprint(by_role)\n# Output: {'admin': 'u1', 'editor': 'u2'}",
      practicalDemo:
        "1. Convert a list of Celsius temperatures into Fahrenheit using a list comprehension, filtering out readings below `0°C`.\n2. Use a dict comprehension to extract only products costing under `\$50` from an inventory mapping.\n3. Validate a list of user passwords with `all()` and `any()` using generator expressions (no inner brackets).\n4. Sort a list of `(name, score)` tuples by score descending and name ascending using `sorted(..., key=...)`.",
      realWorldUseCases:
        "Data engineers clean API responses and reshape JSON records in one line using dict/list comprehensions, validation middleware checks rule compliance with `all()`, and search backends rank results using multi-field `sorted()` key tuples.",
      summary:
        "Comprehensions build lists, dicts, and sets concisely, while generator expressions power memory-efficient, short-circuiting `any()`, `all()`, and `sum()` calls. Use `sorted(..., key=...)` whenever you need custom ordering without mutating the source.",
    },
    "Strings": {
      introduction:
        "Every string (`str`) in Python 3 is an immutable sequence of Unicode code points—capable of representing English, Devanagari, emojis, currency symbols, and mathematical notation natively without separate byte-string hacks. Because strings are immutable, transformation methods like `.upper()`, `.strip()`, or `.replace()` never alter characters in place; instead, they always return a brand-new `str` object while keeping the original safe for dictionary keys and concurrent reads.\n\nThat immutability carries major performance implications: concatenating strings inside a loop with `+=` can degrade to $O(n^2)$ copying, whereas collecting fragments in a list and calling `\"\".join(parts)` runs in linear $O(n)$ time. Paired with slicing (`[::-1]`), `.split()`, and modern f-string format specifiers (`f\"{val:,.2f}\"`), Python makes text processing effortless.",
      explanation:
        "### How It Works\nPython strings implement the full immutable sequence protocol: indexing (`s[0]`, `s[-1]`), slicing (`s[start:stop:step]`), `len(s)`, and `in` substring search. When encoding text to disk or network sockets, `str.encode(\"utf-8\")` produces raw `bytes`, and `raw.decode(\"utf-8\")` reconstructs Unicode `str`.\n\n- **Immutability & $O(n)$ `join()`:** Reassigning `s[0] = 'X'` raises `TypeError`. To assemble thousands of substrings efficiently, build a list and join once with `sep.join(chunks)`.\n- **Essential Cleaning & Parsing Methods:** `.strip()` removes leading/trailing whitespace (or specified characters), `.split(sep)` tokenizes text into a list (whitespace-collapsing when `sep` is omitted), and `.replace(old, new)` substitutes substrings.\n- **Slicing & Reversal:** `s[::-1]` reverses any string cleanly; `s.removeprefix(\"https://\")` and `s.removesuffix(\".csv\")` (Python 3.9+) safely strip exact affixes unlike `.lstrip()`/`.rstrip()`.\n- **f-String Format Specifiers (Python 3.6+ / 3.12+):** Embed expressions inside `{expr:format}`—controlling decimals (`:.2f`), thousands separators (`:,`), zero-padding (`:05d`), alignment (`:<12`, `:^10`), and debug printing (`f\"{user=}\"`).\n\n### Key Comparison / Rules\n- **`join()` vs Loop `+=`:** Use `\", \".join(items)` for 3+ strings; avoid building large CSV/HTML outputs with `out += row` in a loop.\n- **`.removeprefix()` vs `.lstrip()`:** `.lstrip(\"pre\")` removes *any* character in the set `{'p', 'r', 'e'}`, often eating too much; `.removeprefix(\"pre\")` removes only the exact prefix.\n- **f-Strings vs `%` and `.format()`:** Prefer f-strings for readability and speed; use `.format()` only for deferred template strings stored before values exist.\n\n### Common Mistakes & Fixes\n- **Ignoring Return Values of String Methods:** Calling `name.strip()` on a line by itself discards the cleaned string because `str` is immutable. Fix: Rebind `name = name.strip()`.\n- **Using `.split(\" \")` on Irregular Whitespace:** Splitting on a single space leaves empty `\"\"` strings for double spaces. Fix: Call `.split()` with no arguments to split on arbitrary whitespace runs.\n- **Using `.lstrip()` to Strip File Extensions or Prefixes:** `\"test.py\".rstrip(\".py\")` strips `'p'` and `'y'` characters greedily! Fix: Use `\"test.py\".removesuffix(\".py\")`.",
      concepts: [
        { term: "Unicode String Immutability", detail: "Python 3 `str` objects hold immutable Unicode code points, ensuring thread safety and hashability as dictionary keys. Every transformation method returns a new string rather than mutating the original." },
        { term: "Sequence Slicing ([::-1])", detail: "Strings support `[start:stop:step]` slicing just like lists, allowing instant substring extraction and reversal (`text[::-1]`). Out-of-range slice bounds clamp gracefully instead of raising `IndexError`." },
        { term: "O(n) ''.join() Assembly", detail: "Because repeated `+=` concatenation inside loops reallocates buffers repeatedly, joining a list of fragments via `sep.join(parts)` allocates the exact final buffer once in $O(n)$ time. It is the standard idiom for generating CSV, SQL, or log lines." },
        { term: "strip / split / removeprefix", detail: "`.strip()` trims outer whitespace, `.split()` splits runs of whitespace cleanly into tokens, and `.removeprefix()`/`.removesuffix()` (3.9+) remove exact affix strings safely. Together they handle 90% of real-world log and form sanitization." },
        { term: "f-String Format Mini-Language", detail: "Inside `{val:spec}`, developers can format currency (`:,.2f`), percentages (`:.1%`), padded IDs (`:04d`), and fixed-width table columns (`:<15`). Debug syntax `f\"{total=}\"` prints both the variable name and its value." },
        { term: "str vs bytes Encoding", detail: "`str` represents abstract Unicode text, while `bytes` (`b\"abc\"`) holds raw 8-bit octets for sockets, files, and hashing. Always specify explicit `\"utf-8\"` when converting via `.encode()` and `.decode()`." },
      ],
      syntaxBlocks: [
        `# 1. Immutability, slicing, and safe prefix/suffix removal
raw_url = "  https://api.vinix.edu/v1/users.json  "
clean_url = raw_url.strip()
endpoint = clean_url.removeprefix("https://").removesuffix(".json")
reversed_code = "VINIX"[::-1]
print(endpoint, reversed_code)`,
        `# 2. O(n) tokenization and reassembly with split() and join()
csv_row = "Ananya ,  Python  ,  96 "
fields = [col.strip() for col in csv_row.split(",")]
normalized = " | ".join(fields)
print(normalized)  # Ananya | Python | 96`,
        `# 3. f-string formatting specifiers and debug (=) syntax
order_id = 42
revenue = 128450.5
growth = 0.184
print(f"Order #{order_id:05d} | Revenue: \${revenue:,.2f} | YoY: {growth:+.1%}")
print(f"Debug -> {order_id=}, {growth=}")`,
      ],
      examples:
        "Example 1 — Palindrome Check via Slicing:\nword = \"Radar\".lower()\nis_pal = word == word[::-1]\nprint(is_pal)\n# Output: True\n\nExample 2 — Building a Formatted Table with f-Strings:\nrows = [(\"Python\", 18), (\"Java\", 18)]\nfor lang, count in rows:\n    print(f\"{lang:<10} | {count:>2} lessons\")\n# Output: Python     | 18 lessons\n#         Java       | 18 lessons\n\nExample 3 — Cleaning Whitespace & Tokenizing:\nline = \"  GET   /api/health   200  \"\nmethod, path, status = line.split()\nprint(method, path, int(status))\n# Output: GET /api/health 200",
      practicalDemo:
        "1. Take a messy user input string `\"   vIniX_cLOUd_2026   \"`, strip whitespace, lowercase it, and replace underscores with hyphens.\n2. Parse `" + `\"apple, banana, cherry\"` + "` using `.split(\",\")`, clean each item, and reassemble using `\" | \".join(...)`.\n3. Format a mini invoice using f-strings with `:04d` invoice IDs, `:<15` left-aligned item names, and `:>,.2f` right-aligned prices.\n4. Verify why `\"notes.py\".removesuffix(\".py\")` behaves safely compared to `.rstrip(\".py\")`.",
      realWorldUseCases:
        "Log parsers split and sanitize gigabytes of server requests with `.split()` and `.strip()`, financial reports format localized summaries with f-string specifiers, and template engines assemble HTML/CSV outputs via `join()`.",
      summary:
        "Python strings are immutable Unicode sequences supporting clean slicing (`[::-1]`), tokenization (`.split()`), linear-time `''.join()` assembly, and expressive f-string format specifiers. Always reassign the return value of string methods and avoid `+` concatenation inside loops.",
    },
    "Modules and Packages": {
      introduction:
        "As programs grow past a single script, organizing code into reusable **modules** (individual `.py` files) and **packages** (directories containing `__init__.py` and submodules) keeps namespaces collision-free, testable, and cleanly separated by domain responsibility. Python's import system caches loaded modules inside `sys.modules`, meaning a module's top-level definitions execute only once per process regardless of how many files import it.\n\nEqually essential is Python's execution guard—`if __name__ == \"__main__\":`—which separates importable library functions from CLI entry-point logic, alongside mastery of core standard library modules (`datetime`, `math`, `random`, and cryptographically secure `secrets`) that handle timezones, numerical precision, sampling, and token generation cleanly.",
      explanation:
        "### How It Works\nWhen you write `import utils`, Python checks `sys.modules`, searches `sys.path` (current directory, `.venv` `site-packages`, and standard library paths), compiles `utils.py` if needed, runs its top-level statements once, and binds the module object to `utils`.\n\n- **Import Forms:** Use `import math` (explicit namespace), `from datetime import datetime, timezone` (direct symbol import), or `import numpy as np` (conventional alias). Never use `from mod import *` because it pollutes namespaces and hides where names originate.\n- **The `if __name__ == \"__main__\":` Guard:** When Python runs `python helpers.py`, `__name__` is set to `\"__main__\"`. When another file runs `import helpers`, `__name__` equals `\"helpers\"`, so code inside the guard runs *only* when invoked directly as a script.\n- **Packages & `__init__.py`:** A folder `billing/` with `__init__.py`, `invoices.py`, and `taxes.py` forms a package imported via `from billing.invoices import create_invoice`. `__init__.py` can re-export a clean public API.\n- **Standard Library Powerhouses:** `datetime` (prefer timezone-aware `datetime.now(timezone.utc)`), `math` (`sqrt`, `ceil`, `floor`, `isclose`), and `random` (`choice`, `sample`, `shuffle`—and `secrets` for passwords/tokens).\n\n### Key Comparison / Rules\n- **Import Style Priority:** Order imports in three PEP 8 groups separated by blank lines: (1) standard library, (2) third-party packages, (3) local project modules.\n- **`random` vs `secrets`:** `random` uses a deterministic Mersenne Twister PRNG (great for simulations/games, terrible for security); use `secrets.token_urlsafe()` for API keys, OTPs, and session tokens.\n- **Relative vs Absolute Imports:** Prefer clear absolute imports (`from app.billing import taxes`) inside applications; use relative imports (`.taxes`) sparingly within tightly coupled packages.\n\n### Common Mistakes & Fixes\n- **Circular Imports (`ImportError`):** `a.py` imports `b.py` while `b.py` imports `a.py` at top level. Fix: Extract shared types/helpers into a third `models.py` module.\n- **Using `from module import *`:** Wildcard imports overwrite local names silently and break IDE static analysis. Fix: Import specific symbols explicitly.\n- **Naive `datetime.now()` Comparisons:** Mixing timezone-naive datetimes with UTC timestamps raises `TypeError`. Fix: Always create `datetime.now(timezone.utc)`.",
      concepts: [
        { term: "Module Caching (sys.modules)", detail: "A module is any `.py` file whose definitions become attributes on a module namespace object. Python executes a module only on first import and caches it in `sys.modules` so repeated imports are instant." },
        { term: "__name__ == '__main__' Guard", detail: "Python sets `__name__` to `'__main__'` when a file is executed directly and to the module name when imported. Wrapping CLI execution inside `if __name__ == '__main__':` lets files act cleanly as both importable libraries and standalone scripts." },
        { term: "Packages & __init__.py", detail: "A package is a directory grouping related submodules under a dotted namespace such as `payments.stripe`. Placing `__init__.py` inside lets you expose curated symbols at the package root and run package initialization." },
        { term: "PEP 8 Import Ordering", detail: "PEP 8 groups imports into standard library, third-party (`pip`), and local application sections, each sorted alphabetically. Explicit `import mod` or `from mod import Symbol` avoids namespace collisions caused by `import *`." },
        { term: "Timezone-Aware datetime", detail: "The `datetime` module represents dates, times, and `timedelta` intervals. Modern applications avoid naive local timestamps by anchoring backend calculations to `datetime.now(timezone.utc)`." },
        { term: "math, random, and secrets", detail: "`math` provides C-speed floating-point primitives including `math.isclose()` for safe float comparison, while `random` supports sampling and reproducible `random.seed()` simulations. Cryptographic tokens and OTPs must always use `secrets` instead of `random`." },
      ],
      syntaxBlocks: [
        `# 1. Clean PEP 8 imports and __name__ == "__main__" entry guard
import math
import secrets
from datetime import datetime, timedelta, timezone

def generate_expiry(hours: int = 24) -> datetime:
    return datetime.now(timezone.utc) + timedelta(hours=hours)

if __name__ == "__main__":
    token = secrets.token_hex(8)
    print(f"Token {token} expires at {generate_expiry().isoformat()}")`,
        `# 2. Package layout and __init__.py re-exports
# shop/
#   __init__.py   -> from .pricing import apply_tax
#   pricing.py    -> def apply_tax(amount: float) -> float: ...
#   models.py     -> shared classes

# Caller usage:
# from shop import apply_tax`,
        `# 3. Safe float comparison (math.isclose) & reproducible random sampling
import math
import random

print(math.isclose(0.1 + 0.2, 0.3))   # True!
rng = random.Random(42)               # Isolated seeded PRNG
winners = rng.sample(["A", "B", "C", "D"], k=2)
print(winners)`,
      ],
      examples:
        "Example 1 — Importable Helper with CLI Guard:\n# math_tools.py\ndef hypotenuse(a: float, b: float) -> float:\n    return math.hypot(a, b)\n\nif __name__ == \"__main__\":\n    print(hypotenuse(3, 4))\n# Output (when run directly): 5.0 (silent when imported!)\n\nExample 2 — Date Arithmetic with timedelta:\nfrom datetime import date, timedelta\ndue_date = date(2026, 12, 1) + timedelta(days=14)\nprint(due_date.isoformat())\n# Output: 2026-12-15\n\nExample 3 — Secure OTP vs Simulation Random:\nimport secrets\notp = \"\".join(str(secrets.randbelow(10)) for _ in range(6))\nprint(len(otp) == 6)\n# Output: True",
      practicalDemo:
        "1. Create a `utils/` package directory with `__init__.py` and `dates.py`, implementing a UTC timestamp helper.\n2. Import `dates.py` into `main.py` and verify code inside `dates.py`'s `if __name__ == \"__main__\":` block does NOT execute during import.\n3. Use `math.isclose()` to compare `0.1 + 0.2` against `0.3`, contrasting it with `==`.\n4. Generate a 16-byte URL-safe token with `secrets.token_urlsafe(16)` and draw 3 random sample names with `random.sample()`.",
      realWorldUseCases:
        "Large Django and FastAPI applications split domain logic into packages (`users/`, `billing/`, `notifications/`) with clean `__init__.py` exports, use `timezone.utc` everywhere for distributed audit logs, and rely on `secrets` for JWT/reset-link generation.",
      summary:
        "Modules and packages structure Python code into cached, collision-free namespaces. Guard executable entry points with `if __name__ == '__main__':`, avoid wildcard imports, use UTC-aware `datetime`, and choose `secrets` over `random` for security.",
    },
    "OOP": {
      introduction:
        "Object-Oriented Programming (OOP) bundles data (attributes) and the behavior that operates on that data (methods) into cohesive blueprints called **classes**. Rather than passing raw, unvalidated dictionaries across dozens of functions where misspelled keys (`\"usr_id\"` vs `\"user_id\"`) or negative balances go unnoticed until runtime, classes enforce structure, domain invariants, and clear API boundaries.\n\nPython makes OOP both approachable and remarkably clean without Java-style getter/setter boilerplate: `__init__` initializes each instance's state via `self`, class attributes share constants across instances, `@property` lets callers keep plain dot-attribute syntax (`account.balance`) while running validation behind the scenes, and `__str__` / `__repr__` make logging and REPL debugging effortless.",
      explanation:
        "### How It Works\nCalling `User(\"Asha\")` allocates a new object and automatically passes it as the first parameter (`self`) to `__init__(self, name)`. Inside methods, `self.attr = val` attaches data to that specific instance's `__dict__`, whereas attributes defined directly inside the `class` body belong to the class itself and are shared by all instances unless shadowed.\n\n- **Instance vs Class Attributes:** Store per-object state (`self.balance`, `self.owner`) on `self`. Store shared constants or counters (`BANK_NAME = \"Vinix Bank\"`, `total_accounts = 0`) on the class—never put a mutable list on the class unless intentionally shared across every instance!\n- **Validation with `@property`:** Instead of Java-style `getBalance()`/`setBalance()` boilerplate from day one, Python uses `@property` getters and `@balance.setter` methods so `acct.balance = -50` runs validation transparently while keeping clean dot syntax.\n- **Dunder Representation (`__repr__` vs `__str__`):** `__repr__` targets developers and logs (ideally looking like a valid constructor call, e.g., `Account(owner='Asha', balance=500.0)`), while `__str__` provides friendly display text for `print(obj)`.\n\n### Key Comparison / Rules\n- **Always Define `__repr__` First:** If `__str__` is omitted, Python falls back to `__repr__`, giving useful output in both `print(obj)` and debugger/list inspections.\n- **Private Convention (`_attr` vs `__attr`):** Prefix internal attributes with a single underscore (`self._balance`) to signal 'internal implementation—use the property'. Reserve double underscore (`__attr`) only for rare inheritance name-mangling.\n- **`@classmethod` & `@staticmethod`:** Use `@classmethod` (`cls`) for alternative constructors (like `User.from_csv(...)`) and `@staticmethod` for pure helpers logically grouped on the class.\n\n### Common Mistakes & Fixes\n- **Mutable Class Attribute Trap:** Writing `tags = []` on the class body causes `user1.tags.append(\"vip\")` to mutate `user2.tags` too! Fix: Initialize `self.tags = []` inside `__init__`.\n- **Forgetting `self` in Method Signatures:** Defining `def deposit(amount):` raises `TypeError: deposit() takes 1 positional argument but 2 were given` when called as `acct.deposit(100)`.\n- **Infinite Recursion in `@property` Setter:** Writing `self.price = value` inside `@price.setter` calls the setter recursively! Fix: Store the backing value in `self._price = value`.",
      concepts: [
        { term: "Class & __init__(self, ...)", detail: "A `class` defines a new custom type, and `__init__` initializes each newly allocated instance passed via `self`. Setting `self.field = val` creates instance-specific state isolated from other objects." },
        { term: "Instance vs Class Attributes", detail: "Instance attributes live on `self` per object, whereas class attributes live on the class object itself and are shared across all instances. Mutable defaults like lists must always be created per instance inside `__init__`." },
        { term: "@property & Setter Validation", detail: "The `@property` decorator turns a method into a computed or validated attribute accessed with `obj.attr` instead of `obj.get_attr()`. Adding `@attr.setter` enforces invariants like non-negative balances without changing caller syntax." },
        { term: "__repr__ vs __str__", detail: "`__repr__` returns an unambiguous developer representation displayed in lists, tracebacks, and the REPL. `__str__` returns a human-friendly string used by `str(obj)` and `print(obj)`, falling back to `__repr__` if omitted." },
        { term: "@classmethod & @staticmethod", detail: "`@classmethod` receives the class (`cls`) rather than an instance, making it ideal for factory constructors like `Order.from_json(raw)`. `@staticmethod` receives neither `self` nor `cls` and serves as a namespaced utility function." },
        { term: "Underscore Encapsulation (_name)", detail: "Python relies on convention ('we are all consenting adults'): a single leading underscore `_balance` marks internal state wrapped by properties. Double underscore `__secret` invokes name mangling (`_ClassName__secret`) to avoid subclass collisions." },
      ],
      syntaxBlocks: [
        `# 1. Class, instance vs class attributes, and @property validation
class Product:
    TAX_RATE: float = 0.18  # Class attribute shared by all products

    def __init__(self, sku: str, price: float) -> None:
        self.sku = sku
        self.price = price  # Triggers @price.setter validation!

    @property
    def price(self) -> float:
        return self._price

    @price.setter
    def price(self, value: float) -> None:
        if value < 0:
            raise ValueError("Price cannot be negative")
        self._price = float(value)`,
        `# 2. __repr__, __str__, and @classmethod factory constructor
class Customer:
    def __init__(self, name: str, tier: str = "standard") -> None:
        self.name = name
        self.tier = tier

    @classmethod
    def from_csv(cls, row: str) -> "Customer":
        name, tier = [part.strip() for part in row.split(",")]
        return cls(name, tier)

    def __repr__(self) -> str:
        return f"Customer(name={self.name!r}, tier={self.tier!r})"

    def __str__(self) -> str:
        return f"{self.name} ({self.tier.upper()})"`,
        `# 3. Instantiation and inspecting properties vs __repr__
item = Product("SKU-101", 250)
print(item.price, Product.TAX_RATE)

vip = Customer.from_csv("Meera, gold")
print(str(vip), "|", repr(vip))`,
      ],
      examples:
        "Example 1 — Validating State via @property:\nclass Temperature:\n    def __init__(self, celsius: float):\n        self.celsius = celsius\n    @property\n    def celsius(self) -> float:\n        return self._c\n    @celsius.setter\n    def celsius(self, val: float) -> None:\n        if val < -273.15:\n            raise ValueError(\"Below absolute zero\")\n        self._c = val\nt = Temperature(25)\nprint(t.celsius)\n# Output: 25\n\nExample 2 — Computed Read-Only Property:\nclass Rectangle:\n    def __init__(self, w: float, h: float): self.w, self.h = w, h\n    @property\n    def area(self) -> float: return self.w * self.h\nr = Rectangle(4, 5)\nprint(r.area)\n# Output: 20\n\nExample 3 — Avoiding Shared Mutable Class State:\nclass Cart:\n    def __init__(self): self.items = []\nc1, c2 = Cart(), Cart()\nc1.items.append(\"Book\")\nprint(c1.items, c2.items)\n# Output: ['Book'] []",
      practicalDemo:
        "1. Design a `BankAccount` class with `owner: str`, validated `@property balance` (rejecting negative values with `ValueError`), and `deposit`/`withdraw` methods.\n2. Implement both `__repr__` and `__str__` on `BankAccount` and print both `[acct]` (uses `__repr__`) and `print(acct)` (uses `__str__`).\n3. Add a class attribute `account_count = 0` incremented in `__init__` and verify it increments across multiple instances.\n4. Add a `@classmethod` `from_dict(cls, data: dict)` constructor and instantiate an account from a dictionary.",
      realWorldUseCases:
        "SQLAlchemy ORM models, Pydantic schemas, and Django models all build upon Python classes and descriptors like `@property` to validate domain invariants, compute derived attributes, and format clean logs via `__repr__`.",
      summary:
        "Python OOP combines `__init__` instance setup, shared class constants, `@property` validation without getter/setter boilerplate, and informative `__repr__`/`__str__` formatting. Keep mutable per-object data on `self`, never on the class body.",
    },

    "Inheritance and Polymorphism": {
      introduction:
        "Inheritance allows a specialized subclass to reuse and extend the attributes and methods of a base class without duplicating shared validation or setup logic. Polymorphism complements inheritance by allowing calling code to invoke a uniform interface—such as `.charge()`, `.send()`, or `.render()`—across completely different object types while each instance executes its own specialized behavior at runtime.\n\nPython supports both classic single/multiple class inheritance via `super()` along its deterministic Method Resolution Order (MRO) and structural polymorphism through **duck typing** ('if it walks like a duck and quacks like a duck, treat it as a duck'). When building larger frameworks or plugin architectures, Python's `abc` (Abstract Base Classes) and `typing.Protocol` enforce explicit method contracts cleanly.",
      explanation:
        "### How It Works\nWhen you declare `class SavingsAccount(Account):`, `SavingsAccount` inherits all attributes and methods from `Account`. Calling `super().__init__(...)` inside the subclass delegates parent initialization along Python's **Method Resolution Order (MRO)**—the C3-linearized lookup chain visible via `ClassName.__mro__`.\n\n- **Subclassing & `super()`:** Always invoke `super().__init__(...)` instead of hardcoding `Parent.__init__(self, ...)` so cooperative multiple inheritance and mixins resolve each ancestor exactly once.\n- **Method Overriding:** Redefining a parent method in a subclass customizes behavior while preserving the public method signature. You can still extend parent behavior by calling `super().process()` inside the override.\n- **Duck Typing vs Abstract Base Classes (`ABC`):** In idiomatic Python, any object implementing `.read()` works anywhere a reader is expected (duck typing). When a contract *must* be enforced at instantiation time, inherit from `abc.ABC` and decorate required methods with `@abstractmethod`—instantiating an incomplete subclass immediately raises `TypeError`.\n- **Composition Over Deep Inheritance:** Favor 'has-a' composition (injecting a `Notifier` or `StorageBackend` into a service) over 5-level inheritance trees when sharing orthogonal capabilities.\n\n### Key Comparison / Rules\n- **Inheritance ('is-a') vs Composition ('has-a'):** A `Manager` *is an* `Employee` (inheritance); an `Order` *has a* `PaymentGateway` (composition). Prefer composition whenever behavior needs to swap at runtime.\n- **`ABC` vs `typing.Protocol`:** `ABC` enforces nominal inheritance (`class S3Store(Storage):`) at runtime; `Protocol` checks structural duck typing statically via `mypy`/`pyright` with zero runtime base class requirement.\n- **Liskov Substitution Principle:** Overridden methods should accept at least the same inputs and return compatible outputs so subclasses can seamlessly replace base classes.\n\n### Common Mistakes & Fixes\n- **Forgetting `super().__init__()`:** Overriding `__init__` in a subclass without calling `super().__init__()` leaves parent attributes unset and triggers `AttributeError` later. Fix: Call `super().__init__(...)` as the first step.\n- **Changing Method Signatures Incompatible with Parent:** Adding a required positional parameter to an overridden method breaks callers expecting the base signature. Fix: Keep compatible signatures or give new parameters defaults.\n- **Abusing Deep Multiple Inheritance:** Diamond hierarchies with overlapping stateful `__init__` signatures become fragile. Fix: Use small stateless mixins or dependency injection.",
      concepts: [
        { term: "Subclassing & super()", detail: "Declaring `class Child(Parent):` inherits parent methods and attributes into the child's lookup chain. Calling `super()` resolves the next class in the Method Resolution Order (MRO), keeping initialization cooperative and maintainable." },
        { term: "Method Overriding", detail: "A subclass provides its own implementation of an inherited method using the same name and compatible parameters. It may completely replace parent logic or invoke `super().method()` to wrap and extend it." },
        { term: "Method Resolution Order (MRO)", detail: "Python computes a deterministic C3 linearization (`cls.__mro__`) to decide which class's method runs first during lookup. This guarantees every ancestor in a diamond inheritance graph executes at most once with `super()`." },
        { term: "Duck Typing Polymorphism", detail: "Python functions operate on objects based on the methods and attributes they expose rather than their concrete class ancestry. Two unrelated classes implementing `.serialize()` can sit in the same list and be processed identically." },
        { term: "Abstract Base Classes (abc.ABC)", detail: "Inheriting from `abc.ABC` and marking methods with `@abstractmethod` defines an explicit interface contract. Python refuses to instantiate any subclass that fails to implement every abstract method, catching omissions early." },
        { term: "Composition Over Inheritance", detail: "Composition embeds helper objects as attributes (`self.mailer = mailer`) instead of inheriting from multiple concrete classes. It decouples components, simplifies unit testing with mocks, and avoids rigid class hierarchies." },
      ],
      syntaxBlocks: [
        `# 1. Subclassing, super().__init__, and method overriding
class Notification:
    def __init__(self, recipient: str) -> None:
        self.recipient = recipient

    def send(self, message: str) -> str:
        return f"Sending to {self.recipient}: {message}"

class EmailNotification(Notification):
    def __init__(self, recipient: str, subject: str) -> None:
        super().__init__(recipient)
        self.subject = subject

    def send(self, message: str) -> str:
        base = super().send(message)
        return f"[Subject: {self.subject}] {base}"`,
        `# 2. Enforcing contracts with Abstract Base Classes (ABC)
from abc import ABC, abstractmethod

class PaymentProcessor(ABC):
    @abstractmethod
    def charge(self, amount: float) -> bool:
        """Charge the customer and return True if settled."""

class StripeProcessor(PaymentProcessor):
    def charge(self, amount: float) -> bool:
        print(f"Charged \${amount:.2f} via Stripe")
        return True`,
        `# 3. Duck typing & polymorphism across unrelated classes
class CsvExporter:
    def export(self, rows: list[dict]) -> str:
        return f"CSV({len(rows)} rows)"

class JsonExporter:
    def export(self, rows: list[dict]) -> str:
        return f"JSON({len(rows)} rows)"

def run_report(exporter, data: list[dict]) -> str:
    return exporter.export(data)  # Works for any object with .export()`,
      ],
      examples:
        "Example 1 — Polymorphic Checkout Loop:\nclass CardPay:\n    def pay(self, amt): return f\"Card charged {amt}\"\nclass UpiPay:\n    def pay(self, amt): return f\"UPI charged {amt}\"\nfor method in [CardPay(), UpiPay()]:\n    print(method.pay(499))\n# Output: Card charged 499\n#         UPI charged 499\n\nExample 2 — ABC Prevents Incomplete Instantiation:\nfrom abc import ABC, abstractmethod\nclass Shape(ABC):\n    @abstractmethod\n    def area(self) -> float: ...\nclass BrokenShape(Shape): pass\n# BrokenShape() -> TypeError: Can't instantiate abstract class BrokenShape\n\nExample 3 — Inspecting MRO:\nclass A: pass\nclass B(A): pass\nclass C(B): pass\nprint([cls.__name__ for cls in C.__mro__])\n# Output: ['C', 'B', 'A', 'object']",
      practicalDemo:
        "1. Create an abstract base class `StorageBackend(ABC)` with `@abstractmethod def save(self, key: str, data: str) -> None` and `@abstractmethod def load(self, key: str) -> str`.\n2. Implement two concrete subclasses: `MemoryStorage` (backed by a `dict`) and `FileStorage`, verifying `StorageBackend()` itself raises `TypeError`.\n3. Add a `TimestampedMemoryStorage(MemoryStorage)` subclass that overrides `save()` using `super().save(...)`.\n4. Write a polymorphic `backup_config(store: StorageBackend)` function that works identically with both backends.",
      realWorldUseCases:
        "Django's class-based views (`ListView`, `DetailView`), FastAPI storage adapters, and Scikit-Learn's unified `.fit()`/`.predict()` estimator APIs all combine inheritance hierarchies, `super()`, ABCs, and duck typing for extensible plugin ecosystems.",
      summary:
        "Inheritance shares behavior cleanly via `super()` and MRO, while polymorphism lets callers treat diverse types uniformly through duck typing or explicit `abc.ABC` contracts. Favor shallow hierarchies and composition whenever components evolve independently.",
    },
    "File Handling": {
      introduction:
        "Persistent applications must safely read configuration files, stream large server logs, and serialize structured records to disk without leaking operating system file descriptors or mangling international Unicode characters. In Python, the golden rule of file I/O is the `with` context manager paired with explicit `encoding=\"utf-8\"` and modern object-oriented paths via `pathlib.Path`, eliminating OS-specific path separators and unclosed handle bugs.\n\nBeyond raw text files, Python's standard library includes rock-solid `json` and `csv` modules so you never write fragile string-splitting parsers by hand—handling nested objects, escaping commas inside quoted CSV fields via `csv.DictReader`, and streaming multi-gigabyte files line by line in $O(1)$ RAM.",
      explanation:
        "### How It Works\nCalling `with open(path, \"r\", encoding=\"utf-8\") as f:` invokes `f.__enter__()` on entry and guarantees `f.__exit__()` closes the OS file handle automatically—even if an exception occurs mid-read. Meanwhile, `pathlib.Path` replaces legacy `os.path.join()` string concatenation with clean `/` path composition (`Path(\"data\") / \"users.json\"`) that works identically across Windows and Linux.\n\n- **File Modes:** `\"r\"` (read, fails if missing), `\"w\"` (write, truncates existing file!), `\"a\"` (append to end), `\"x\"` (exclusive create, fails if exists), plus `\"b\"` (`\"rb\"`/`\"wb\"`) for binary images/PDFs.\n- **Streaming Lines vs `.read()`:** Calling `f.read()` loads the entire file into RAM; iterating `for line in f:` streams one line at a time in $O(1)$ memory, handling multi-gigabyte logs effortlessly.\n- **Modern `pathlib.Path`:** Provides `.exists()`, `.is_file()`, `.mkdir(parents=True, exist_ok=True)`, `.glob(\"*.csv\")`, `.read_text(encoding=\"utf-8\")`, and `.write_text(..., encoding=\"utf-8\")`.\n- **Structured `json` & `csv`:** Use `json.dump(data, f, indent=2)` / `json.load(f)` for JSON files, and `csv.DictReader(f)` / `csv.DictWriter(f, fieldnames=...)` with `newline=\"\"` for header-aware CSV processing.\n\n### Key Comparison / Rules\n- **Always Specify `encoding=\"utf-8\"`:** Windows defaults `open()` to legacy `cp1252`, crashing with `UnicodeDecodeError` on emojis or accented characters. Always pass `encoding=\"utf-8\"` explicitly.\n- **Use `newline=\"\"` with `csv`:** On Windows, `csv.writer` writes extra blank rows unless `open(..., newline=\"\", encoding=\"utf-8\")` is passed.\n- **`pathlib.Path` vs `os.path`:** Prefer `Path` for all new Python code; `open(path_obj)` accepts `Path` objects natively.\n\n### Common Mistakes & Fixes\n- **Opening Without `with`:** Calling `f = open(\"out.txt\", \"w\")` without `with` can lose buffered writes or exhaust OS file handles if an error occurs before `f.close()`. Fix: Always wrap `open()` in `with`.\n- **Calling `open(..., \"w\")` Accidentally:** Mode `\"w\"` immediately erases any existing file contents before you write a single byte. Fix: Use `\"a\"` to append or `\"x\"` when overwriting is forbidden.\n- **Manual CSV Splitting (`line.split(\",\")`):** Fails on quoted fields like `\"Bengaluru, India\"` or escaped quotes. Fix: Always use `csv.DictReader`.",
      concepts: [
        { term: "with Context Manager", detail: "The `with open(...) as f:` statement guarantees deterministic file closure when the block exits, whether normally or via an exception. This flushes write buffers safely and prevents OS descriptor leaks." },
        { term: "Explicit UTF-8 Encoding", detail: "Text files store raw bytes that must be decoded using a character encoding, and different OSes use different defaults (`cp1252` on Windows vs `utf-8` on Linux). Passing `encoding=\"utf-8\"` guarantees cross-platform consistency." },
        { term: "pathlib.Path API", detail: "`pathlib.Path` models filesystem paths as objects supporting the `/` operator (`base / \"logs\" / \"app.log\"`) rather than raw strings. It bundles directory creation, globbing, suffix inspection, and quick `.read_text()` helpers in one consistent API." },
        { term: "O(1) Line Streaming", detail: "File objects are lazy iterators yielding one line per iteration via `for line in f:`. Streaming avoids loading multi-gigabyte log or dataset files into memory all at once via `.read()` or `.readlines()`." },
        { term: "json Serialization", detail: "The `json` module converts Python dicts, lists, strings, numbers, booleans, and `None` to and from JSON text via `dump`/`load` (files) and `dumps`/`loads` (strings). Passing `indent=2` produces human-readable persisted files." },
        { term: "csv.DictReader & DictWriter", detail: "`csv.DictReader` maps each CSV row into a dictionary keyed by header column names while respecting RFC-4180 quoting rules. Opening CSV files with `newline=\"\"` prevents doubled blank lines on Windows." },
      ],
      syntaxBlocks: [
        `# 1. pathlib.Path + safe UTF-8 streaming with context manager
from pathlib import Path

log_dir = Path("logs")
log_dir.mkdir(parents=True, exist_ok=True)
log_file = log_dir / "events.log"

with log_file.open("a", encoding="utf-8") as f:
    f.write("2026-12-03T10:00:00Z INFO Service started\\n")

# Stream lines in O(1) RAM
with log_file.open("r", encoding="utf-8") as f:
    error_count = sum(1 for line in f if "ERROR" in line)`,
        `# 2. Reading and writing structured JSON cleanly
import json
from pathlib import Path

config_path = Path("config.json")
settings = {"env": "production", "max_workers": 4, "features": ["audit", "cache"]}

with config_path.open("w", encoding="utf-8") as f:
    json.dump(settings, f, indent=2)

with config_path.open("r", encoding="utf-8") as f:
    loaded = json.load(f)`,
        `# 3. Header-aware CSV reading & writing (note newline="")
import csv
from pathlib import Path

csv_path = Path("grades.csv")
with csv_path.open("w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "score"])
    writer.writeheader()
    writer.writerow({"name": "Ananya", "score": 95})

with csv_path.open("r", newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))`,
      ],
      examples:
        "Example 1 — Safe JSON Round-Trip:\nimport json\npayload = {\"user\": \"Ravi\", \"roles\": [\"admin\"]}\nraw = json.dumps(payload, indent=2)\nrestored = json.loads(raw)\nprint(restored[\"roles\"])\n# Output: ['admin']\n\nExample 2 — Discovering Files with pathlib.glob:\nfrom pathlib import Path\npy_files = [p.name for p in Path(\".\").glob(\"*.py\")]\nprint(len(py_files))\n# Output: <number of .py files in current directory>\n\nExample 3 — Streaming Large Text Files Safely:\nwith open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"alpha\\nbeta\\ngamma\\n\")\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as f:\n    lines = [line.strip() for line in f]\nprint(lines)\n# Output: ['alpha', 'beta', 'gamma']",
      practicalDemo:
        "1. Use `pathlib.Path(\"output\")` to create a folder safely with `.mkdir(parents=True, exist_ok=True)`.\n2. Write a list of student dictionaries to `students.csv` using `csv.DictWriter` with `newline=\"\"` and `encoding=\"utf-8\"`.\n3. Stream `students.csv` back with `csv.DictReader`, compute the average score, and export a summary object to `summary.json` via `json.dump(..., indent=2)`.\n4. Confirm `summary.json` exists via `Path.exists()` and inspect its UTF-8 text via `.read_text(encoding=\"utf-8\")`.",
      realWorldUseCases:
        "CLI tools persist user preferences in `Path.home()` JSON files, data pipelines ingest multi-gigabyte server logs via line-by-line streaming, and analytics exports generate RFC-compliant spreadsheets using `csv.DictWriter`.",
      summary:
        "Always manage files with `with` context managers, explicit `encoding=\"utf-8\"`, and `pathlib.Path`. Stream large files line by line instead of calling `.read()`, and rely on the `json` and `csv` modules for structured persistence.",
    },
    "Exception Handling": {
      introduction:
        "Programs operating in the real world constantly face unpredictable runtime failures: missing configuration files, malformed user inputs, expired network tokens, or violated domain rules. Python uses structured exceptions rather than silent integer error codes so failures propagate cleanly up the call stack with full tracebacks until an appropriate handler recovers, retries, or logs context and exits gracefully.\n\nWriting resilient Python requires knowing how to catch **specific** exception classes rather than bare `except:`, separating risky lines cleanly with `try / except / else / finally`, raising clear validation errors early with `raise ... from err` chaining, and designing custom exception hierarchies that cleanly distinguish recoverable domain errors from unexpected programming bugs.",
      explanation:
        "### How It Works\nPython executes the `try` suite first. If an exception is raised, execution jumps to the first matching `except SomeError as err:` handler; if *no* exception occurred, the optional `else:` block runs (keeping only risky code inside `try`); and `finally:` *always* executes afterward—even on `return` or unhandled exceptions—making it ideal for cleanup.\n\n- **Catch Specific Exceptions Only:** Always catch narrow exceptions (`except (ValueError, KeyError) as exc:`) rather than bare `except:` or broad `except Exception:`. Bare `except:` even swallows `KeyboardInterrupt` (Ctrl+C) and `SystemExit`!\n- **`try / except / else / finally` Separation:** Put only the single failure-prone statement inside `try:`, run success-dependent follow-up code in `else:`, and reserve `finally:` for guaranteed cleanup.\n- **Raising Validation Errors & Chaining (`raise ... from err`):** Validate inputs early with `raise ValueError(\"Quantity must be positive\")`. When translating a low-level error into a domain error, write `raise ConfigError(\"Bad JSON\") from err` so the original traceback is preserved.\n- **Custom Exception Hierarchies:** Subclass `Exception` (e.g., `class InsufficientFundsError(BankError):`) so callers can handle domain failures cleanly without catching unrelated `TypeError` bugs.\n\n### Key Comparison / Rules\n- **EAFP vs LBYL:** Python favors EAFP ('Easier to Ask for Forgiveness than Permission': `try: return cache[key] except KeyError: ...`) over LBYL ('Look Before You Leap') when race conditions or double lookups occur.\n- **`except Exception` vs Bare `except:`:** Only use `except Exception as exc:` at top-level worker/API boundaries where you log the traceback and return a 500 error; never silently `pass`!\n- **Exception Hierarchy Order:** List specific subclass handlers (`FileNotFoundError`) *before* parent classes (`OSError`), otherwise the parent catches everything first.\n\n### Common Mistakes & Fixes\n- **Silent Swallowing (`except Exception: pass`):** Hiding errors makes debugging impossible when data silently corrupts. Fix: Log the exception (`logger.exception(...)`) or re-raise with `raise`.\n- **Wrapping 50 Lines Inside One `try` Block:** Putting unrelated logic in `try:` accidentally catches `ValueError` from the wrong line. Fix: Narrow `try` to the exact risky call and move normal logic into `else:`.\n- **Inheriting Custom Exceptions from `BaseException`:** Subclassing `BaseException` instead of `Exception` bypasses standard `except Exception:` handlers. Fix: Always inherit from `Exception`.",
      concepts: [
        { term: "Specific except Clauses", detail: "Catching named exception types like `FileNotFoundError` or `ValueError` handles expected failures while allowing unrelated programmer bugs (`TypeError`, `NameError`) to surface immediately. Bare `except:` is dangerous because it traps `KeyboardInterrupt` and `SystemExit`." },
        { term: "try / except / else / finally", detail: "The `else` clause runs strictly when `try` succeeds without raising, isolating post-success logic from accidental catches. The `finally` block executes unconditionally for cleanup regardless of returns or errors." },
        { term: "Exception Chaining (raise ... from)", detail: "Using `raise DomainError(...) from orig_err` wraps a low-level failure in a meaningful domain exception while attaching the root cause traceback. Debugging tools display both tracebacks clearly." },
        { term: "Custom Exception Classes", detail: "Defining a base `AppError(Exception)` and specific subclasses (`ValidationError`, `NotFoundError`) lets API layers map exceptions cleanly to HTTP status codes. Custom classes can also carry structured fields like `error_code` or `field_name`." },
        { term: "EAFP Idiom", detail: "Pythonic 'Easier to Ask for Forgiveness than Permission' tries an operation and handles failure with `except`, avoiding time-of-check-to-time-of-use race conditions in files and dicts. It is faster when the happy path dominates." },
        { term: "Suppressing vs Re-raising", detail: "Using bare `raise` inside an `except` block re-throws the exact active exception with its original stack trace intact after logging or cleanup. Avoid `raise exc` in `except` handlers as it alters traceback frames." },
      ],
      syntaxBlocks: [
        `# 1. Narrow try / except / else / finally structure
def parse_port(raw: str) -> int:
    try:
        port = int(raw)
    except ValueError as err:
        raise ValueError(f"Invalid port number: {raw!r}") from err
    else:
        if not (1 <= port <= 65535):
            raise ValueError(f"Port {port} out of valid range 1..65535")
        return port
    finally:
        pass  # Cleanup hook (locks, temp handles) runs unconditionally`,
        `# 2. Custom domain exception hierarchy
class InventoryError(Exception):
    """Base exception for inventory operations."""

class OutOfStockError(InventoryError):
    def __init__(self, sku: str, requested: int, available: int) -> None:
        super().__init__(f"{sku}: requested {requested}, only {available} left")
        self.sku = sku
        self.available = available`,
        `# 3. Catching specific domain error & preserving traceback on unexpected error
try:
    raise OutOfStockError("SKU-9", requested=5, available=2)
except OutOfStockError as exc:
    print(f"Handled cleanly -> {exc} (available={exc.available})")
except InventoryError:
    print("Other inventory failure")`,
      ],
      examples:
        "Example 1 — Safe JSON Parsing with else:\nimport json\ndef load_json_safe(raw: str) -> dict | None:\n    try:\n        data = json.loads(raw)\n    except json.JSONDecodeError as err:\n        print(f\"Bad JSON at col {err.colno}\")\n        return None\n    else:\n        return data\nprint(load_json_safe('{\"ok\": true}'))\n# Output: {'ok': True}\n\nExample 2 — Exception Chaining:\ndef read_int(text: str) -> int:\n    try:\n        return int(text)\n    except ValueError as e:\n        raise RuntimeError(\"Config value must be numeric\") from e\n# Output: RuntimeError chained with original ValueError cause\n\nExample 3 — Order Matters (Specific Before General):\ntry:\n    open(\"missing.txt\")\nexcept FileNotFoundError:\n    print(\"File missing\")\nexcept OSError:\n    print(\"General OS error\")\n# Output: File missing",
      practicalDemo:
        "1. Define a custom exception hierarchy: `class RegistrationError(Exception): pass` and `class WeakPasswordError(RegistrationError): pass`.\n2. Write `register_user(email: str, password: str)` that raises `ValueError` for missing `@` and `WeakPasswordError` for short passwords.\n3. Wrap a file/JSON loader in a tight `try / except (FileNotFoundError, json.JSONDecodeError) / else / finally` block.\n4. Test exception chaining (`raise RegistrationError(...) from err`) and inspect the printed traceback.",
      realWorldUseCases:
        "FastAPI registers custom exception handlers that automatically map domain exceptions (`EntityNotFoundError`, `PermissionDeniedError`) to structured JSON 404/403 HTTP responses, while background workers catch transient network timeouts for retry while letting fatal bugs alert on-call engineers.",
      summary:
        "Catch only specific exception types, keep `try` blocks narrow with `else` and `finally`, never silently swallow errors, and model domain failures with custom subclasses of `Exception`.",
    },
    "Decorators and Generators": {
      introduction:
        "Two features elevate intermediate Python code into concise, scalable software architecture: **decorators** and **generators**. Because functions in Python are first-class objects, a decorator is simply a higher-order callable that wraps another function to inject cross-cutting behavior—such as latency timing, authorization checks, retries, or `@lru_cache` memoization—without modifying or cluttering the wrapped function's core business body.\n\nGenerators solve the complementary challenge of **lazy data pipelines** and bounded memory consumption. Using the `yield` keyword, a generator function suspends and resumes local stack execution across iterations, streaming millions of log records or infinite ID sequences using $O(1)$ RAM instead of buffering an entire materialized list in memory.",
      explanation:
        "### How It Works\nThe `@my_decorator` syntax above `def foo():` is syntactic sugar for `foo = my_decorator(foo)`. Inside `my_decorator(func)`, you define a `wrapper(*args, **kwargs)` decorated with `@functools.wraps(func)`—which copies `__name__`, `__doc__`, and type metadata onto `wrapper` so stack traces and `help()` stay intact.\n\n- **Built-in `@functools.lru_cache` / `@cache`:** Memoizes pure function results by arguments automatically, turning exponential $O(2^n)$ recursive algorithms (like dynamic programming or expensive config lookups) into $O(1)$ cache hits.\n- **Generator Functions (`yield`):** Calling a function containing `yield` returns a generator object immediately without running its body. Each `next(gen)` runs until the next `yield value`, freezes local variables, and yields control back to the caller.\n- **`yield from` Delegation:** `yield from sub_iterable` cleanly flattens or delegates to nested generators without manual inner loops.\n- **Streaming Pipelines:** Chaining generators (`read_lines -> parse_json -> filter_errors`) processes arbitrarily large datasets in constant memory because each item flows end-to-end before the next line is even read from disk.\n\n### Key Comparison / Rules\n- **List Return vs `yield` Generator:** Return a `list` when callers need `len()`, indexing (`res[0]`), or multiple passes; `yield` when datasets are huge, streamed from disk/network, or potentially infinite.\n- **`@functools.wraps(func)` Is Mandatory:** Never write a decorator without `@functools.wraps(func)`—otherwise every decorated function reports its name as `wrapper`.\n- **`@lru_cache` Argument Constraint:** Arguments to cached functions must be **hashable** (no unhashable lists or dicts); also avoid `@lru_cache` on instance methods directly unless caching `self` lifetime intentionally.\n\n### Common Mistakes & Fixes\n- **Exhausting a Generator Twice:** Iterating over `gen = stream_rows()` a second time yields zero items because its state machine finished. Fix: Re-invoke `stream_rows()` or materialize with `list()` only when small.\n- **Forgetting `return func(*args, **kwargs)` in Wrapper:** Omitting `return` inside the decorator's `wrapper` silently turns every decorated function's return value into `None`!\n- **Caching Functions with Mutable Arguments or Side Effects:** Applying `@lru_cache` to `fetch_now()` freezes stale timestamps forever.",
      concepts: [
        { term: "Decorator Pattern (@syntax)", detail: "A decorator takes a function and returns a wrapped function with added behavior like logging, timing, or auth verification. Applying `@timer` above `def work():` is identical to reassigning `work = timer(work)`." },
        { term: "@functools.wraps(func)", detail: "Decorating the inner `wrapper` function with `@functools.wraps(func)` preserves the original function's `__name__`, `__doc__`, and `__wrapped__` signature. Without it, debugging tracebacks, Sphinx docs, and FastAPI inspectors break." },
        { term: "Memoization (@functools.lru_cache)", detail: "`@lru_cache(maxsize=128)` caches recent function call outputs keyed by hashable arguments in an LRU dictionary. Repeated calls with identical inputs return instantly without recomputing." },
        { term: "Lazy Generator Functions (yield)", detail: "Any function containing `yield` compiles into a generator whose local stack frame suspends between values. This produces items strictly on demand, keeping memory footprint $O(1)$ even over millions of rows." },
        { term: "Composable Generator Pipelines", detail: "Generator functions can consume another generator as input, forming pull-based streaming pipelines. Memory stays flat because each element advances all the way through the pipeline before the next element is pulled." },
        { term: "yield from Delegation", detail: "Introduced in PEP 380, `yield from sub_gen` forwards every yielded item directly from a nested iterable or recursive generator. It replaces manual `for item in sub_gen: yield item` boilerplate cleanly." },
      ],
      syntaxBlocks: [
        `# 1. Production-grade timing decorator with @functools.wraps
import functools
import time
from typing import Callable, TypeVar

T = TypeVar("T")

def timed(func: Callable[..., T]) -> Callable[..., T]:
    @functools.wraps(func)
    def wrapper(*args, **kwargs) -> T:
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = (time.perf_counter() - start) * 1000
        print(f"{func.__name__} took {elapsed:.2f} ms")
        return result
    return wrapper`,
        `# 2. Memoization with @functools.lru_cache
from functools import lru_cache

@lru_cache(maxsize=256)
def fib(n: int) -> int:
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(50), fib.cache_info())`,
        `# 3. O(1) RAM lazy generator & composable streaming pipeline
from pathlib import Path
from typing import Iterator

def stream_errors(path: Path) -> Iterator[str]:
    with path.open("r", encoding="utf-8") as f:
        for line in f:
            if "ERROR" in line:
                yield line.strip()

def take(n: int, seq: Iterator[str]) -> list[str]:
    return [item for _, item in zip(range(n), seq)]`,
      ],
      examples:
        "Example 1 — Preserving Function Metadata with @wraps:\nimport functools\ndef trace(fn):\n    @functools.wraps(fn)\n    def inner(*a, **kw):\n        print(\"Calling\", fn.__name__)\n        return fn(*a, **kw)\n    return inner\n@trace\ndef greet(name): \"\"\"Say hi.\"\"\"\n    return f\"Hi {name}\"\nprint(greet.__name__, greet(\"Asha\"))\n# Output: Calling greet\n#         greet Hi Asha\n\nExample 2 — Infinite ID Generator:\ndef id_stream(prefix: str):\n    n = 1\n    while True:\n        yield f\"{prefix}-{n:04d}\"\n        n += 1\ngen = id_stream(\"ORD\")\nprint(next(gen), next(gen))\n# Output: ORD-0001 ORD-0002\n\nExample 3 — Recursive Flatten with yield from:\ndef flatten(nested):\n    for item in nested:\n        if isinstance(item, list): yield from flatten(item)\n        else: yield item\nprint(list(flatten([1, [2, [3, 4]], 5])))\n# Output: [1, 2, 3, 4, 5]",
      practicalDemo:
        "1. Write a `@retry(times=3)` decorator (or `@timed` decorator) using `@functools.wraps` and verify `decorated_fn.__name__` matches the original function.\n2. Implement recursive `climb_stairs(n)` first without `@lru_cache`, then add `@lru_cache` and compare speed on `n = 35`.\n3. Build a lazy `chunked(iterable, size)` generator using `yield` and stream a range of 100,000 numbers in batches of 1,000.\n4. Chain two generators (`numbers -> evens -> squared`) and pull only the first 5 values using `zip(range(5), pipeline)`.",
      realWorldUseCases:
        "Web frameworks rely heavily on decorators (`@app.get(\"/users\")`, `@login_required`, `@pytest.mark.parametrize`), while data-engineering ETL jobs stream multi-terabyte S3/JSONL archives through `yield` generator pipelines without exhausting container RAM.",
      summary:
        "Decorators wrap functions cleanly via `@functools.wraps` and `@lru_cache` without cluttering core business logic, while `yield` generators stream unbounded datasets in $O(1)$ memory.",
    },
    "Advanced Python": {
      introduction:
        "Writing production-grade Python goes beyond core syntax—it means leveraging the modern standard library and tooling features that eliminate boilerplate, prevent silent data corruption, and keep backend services observable and regression-tested. Four pillars define professional Python engineering today: `@dataclass` for clean value objects and domain models, `collections` (`Counter`, `defaultdict`) for expressive aggregation, strict type annotations (`typing`), and structured `logging` paired with `pytest`.\n\nTogether, these tools replace repetitive manual `__init__`/`__repr__` classes, brittle dictionary initialization `if` branches, unsearchable `print()` debugging, and ad-hoc script checks with industry-standard maintainability, static analysis support, and automated CI verification.",
      explanation:
        "### How It Works\n- **`@dataclass` (`dataclasses` module):** Automatically generates `__init__`, `__repr__`, and `__eq__` from type-annotated class fields. Pass `frozen=True` for immutable value objects (which also become hashable!) and `slots=True` (3.10+) for lower memory overhead. Use `field(default_factory=list)` for mutable defaults.\n- **`collections` Power Tools:** `Counter(items)` counts frequencies in one line and provides `.most_common(k)`. `defaultdict(list)` automatically initializes missing keys on access without checking `if key not in d:`.\n- **Rich Type Annotations:** Python 3.10+ supports built-in generics (`list[str]`, `dict[str, int]`, `str | None`) directly without importing `List`/`Dict` from `typing`, alongside `TypedDict`, `Protocol`, and `Literal` for strict static checks with `mypy`.\n- **Structured `logging` vs `print()`:** The `logging` module adds timestamps, severity levels (`DEBUG`, `INFO`, `WARNING`, `ERROR`), module names, and configurable handlers (`StreamHandler`, `FileHandler`) without changing application code.\n- **Automated Testing with `pytest`:** Plain `assert` statements inside `test_*.py` functions give rich failure diffs, reusable `@pytest.fixture` setup, and `@pytest.mark.parametrize` for table-driven test cases.\n\n### Key Comparison / Rules\n- **`@dataclass(frozen=True)` vs `dict`:** Use `@dataclass` whenever keys are fixed and known ahead of time—giving IDE autocomplete, type safety, and value equality.\n- **`logging.info(\"User %s\", uid)` vs f-strings:** Pass `%s` placeholders to `logger` calls so Python skips string formatting entirely if that log level is disabled.\n- **`pytest` vs `unittest`:** Prefer `pytest` for concise `assert` syntax, fixtures, and parameterized tests; Python's built-in `unittest` remains useful in zero-dependency environments.\n\n### Common Mistakes & Fixes\n- **Mutable Default Inside `@dataclass`:** Writing `tags: list[str] = []` raises `ValueError: mutable default <class 'list'> for field tags is not allowed`. Fix: Write `tags: list[str] = field(default_factory=list)`.\n- **Using `print()` in Backend Services:** `print()` lacks severity filtering, timestamps, and log-file routing, and buffers inconsistently in containers. Fix: Configure `logging.getLogger(__name__)`.\n- **Accidentally Creating Keys While Reading a `defaultdict`:** Reading `dd[\"missing\"]` inserts `\"missing\": []` into `dd`! Fix: Use `dd.get(\"missing\")` when probing without mutating.",
      concepts: [
        { term: "@dataclass & field(default_factory)", detail: "The `@dataclass` decorator inspects annotated fields to synthesize `__init__`, `__repr__`, and `__eq__` automatically. Passing `frozen=True` enforces immutability, while `field(default_factory=list)` safely creates fresh mutable containers per instance." },
        { term: "collections.Counter", detail: "`Counter` is a `dict` subclass optimized for tallying hashable items, supporting `.most_common(n)`, arithmetic addition/subtraction of counts, and `0` fallback for absent keys. It replaces manual frequency-counting loops cleanly." },
        { term: "collections.defaultdict", detail: "`defaultdict(factory)` invokes `factory()` automatically whenever a missing key is accessed via `[]`, eliminating `setdefault()` boilerplate when grouping items into lists or sets. Use `.get()` if you want to read without inserting missing keys." },
        { term: "Modern Type Annotations", detail: "Modern Python combines built-in parameterized generics (`dict[str, float]`), union pipes (`int | None`), and `Literal` / `Protocol` types for static verification via `mypy` or `pyright`. Annotations catch contract violations before deployment." },
        { term: "logging Module Best Practices", detail: "Creating a module-scoped `logger = logging.getLogger(__name__)` tags every log record with its module origin and severity level. Configuring handlers at the application entry point routes logs cleanly to stdout, files, or JSON aggregators." },
        { term: "pytest Fixtures & Parametrize", detail: "`pytest` discovers `test_*.py` functions automatically, evaluates native `assert` statements with detailed diffs, and runs `@pytest.mark.parametrize` across input tables. Fixtures (`@pytest.fixture`) provide clean, reusable test data and teardown." },
      ],
      syntaxBlocks: [
        `# 1. Immutable @dataclass with safe mutable default_factory
from dataclasses import dataclass, field

@dataclass(frozen=True, slots=True)
class OrderItem:
    sku: str
    qty: int
    unit_price: float

@dataclass
class Order:
    order_id: str
    items: list[OrderItem] = field(default_factory=list)

    @property
    def total(self) -> float:
        return sum(i.qty * i.unit_price for i in self.items)`,
        `# 2. collections Counter & defaultdict grouping
from collections import Counter, defaultdict

events = ["login", "view", "login", "purchase", "view", "login"]
freq = Counter(events)
print(freq.most_common(2))  # [('login', 3), ('view', 2)]

by_dept: dict[str, list[str]] = defaultdict(list)
for dept, emp in [("Eng", "Asha"), ("Ops", "Ravi"), ("Eng", "Neha")]:
    by_dept[dept].append(emp)`,
        `# 3. Structured logging & pytest parametrized test
import logging

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
logger = logging.getLogger(__name__)
logger.info("Processed %d orders", 12)

# --- test_pricing.py (run with: pytest -v) ---
# import pytest
# @pytest.mark.parametrize("qty,price,expected", [(2, 10.0, 20.0), (0, 10.0, 0.0)])
# def test_subtotal(qty: int, price: float, expected: float) -> None:
#     assert qty * price == expected`,
      ],
      examples:
        "Example 1 — Value Equality with @dataclass:\nfrom dataclasses import dataclass\n@dataclass(frozen=True)\nclass Point:\n    x: int\n    y: int\nprint(Point(1, 2) == Point(1, 2), {Point(1, 2): \"Origin\"})\n# Output: True {Point(x=1, y=2): 'Origin'}\n\nExample 2 — Word Frequency Top-2 with Counter:\nfrom collections import Counter\ncounts = Counter(\"abracadabra\")\nprint(counts.most_common(2))\n# Output: [('a', 5), ('b', 2)]\n\nExample 3 — Grouping with defaultdict(set):\nfrom collections import defaultdict\ngroups = defaultdict(set)\ngroups[\"python\"].add(\"pytest\")\ngroups[\"python\"].add(\"pytest\")\nprint(dict(groups))\n# Output: {'python': {'pytest'}}",
      practicalDemo:
        "1. Refactor a standard `__init__`/`__repr__` `Book` class into a `@dataclass(slots=True)` and verify automatic `==` equality and `repr()`.\n2. Parse a list of `(category, item)` pairs into a `defaultdict(list)` and tally category frequencies with `Counter`.\n3. Replace `print()` calls in a module with `logging.getLogger(__name__)` configured at `INFO` level.\n4. Write `test_discount.py` with `@pytest.mark.parametrize` testing valid and boundary inputs, and run `pytest -v`.",
      realWorldUseCases:
        "FastAPI, ML pipelines, and CLI utilities use `@dataclass` for clean internal DTOs, `Counter`/`defaultdict` for log and telemetry aggregation, structured `logging` for Datadog/CloudWatch ingestion, and `pytest` CI suites before every merge.",
      summary:
        "Modern Python replaces boilerplate with `@dataclass`, streamlines grouping and tallying via `defaultdict` and `Counter`, enforces contracts with type annotations, and validates behavior with `logging` and `pytest`.",
    },
    "Mini Project: Library Management System": {
      introduction:
        "A well-structured capstone project ties every core Python skill together into a coherent, persistent, error-safe application you can extend and test confidently. In this Library Management System, you design clean OOP domain models (`Book` via `@dataclass` and `Library`), enforce business invariants via custom `LibraryError` exception subclasses, maintain $O(1)$ catalog lookups by ISBN using a dictionary index, and persist the entire inventory safely to UTF-8 JSON across restarts.\n\nInstead of scattering raw nested dictionaries and fragile `print` checks through a single procedural script, this layered architecture cleanly separates domain models, custom exceptions, storage serialization via `pathlib.Path`, and automated `pytest` verification—mirroring real backend microservices.",
      explanation:
        "### How It Works\nThe system centers on two cooperating classes backed by custom exceptions and `pathlib.Path` + `json` persistence:\n\n- **Domain Model (`Book` Dataclass):** Stores `isbn`, `title`, `author`, `total_copies`, and `borrowed_copies` with computed `@property available_copies` and `to_dict()` / `from_dict()` serialization helpers.\n- **Custom Exception Hierarchy:** `LibraryError(Exception)` branches into `DuplicateBookError`, `BookNotFoundError`, and `OutOfCopiesError`, ensuring callers receive actionable, semantic failures instead of generic `KeyError` or silent `False` returns.\n- **O(1) Catalog Index (`Library`):** Internally stores `_catalog: dict[str, Book]` keyed by normalized `isbn` so adding, searching, borrowing, and returning a book all execute in $O(1)$ average time.\n- **UTF-8 JSON Persistence:** `save(path)` writes the serialized catalog cleanly via `with path.open(\"w\", encoding=\"utf-8\")`; `load(path)` reconstructs `Book` instances and gracefully initializes an empty library if the JSON file does not exist yet.\n\n### Key Comparison / Rules\n- **Dict Keyed by ISBN vs List Scan:** Storing `dict[str, Book]` guarantees $O(1)$ checkout/return and prevents duplicate ISBNs naturally, whereas a `list[Book]` requires $O(n)$ linear search on every operation.\n- **Raise Domain Exceptions vs Return `False`:** Raising `OutOfCopiesError` forces callers to handle edge cases explicitly rather than ignoring a boolean return value.\n- **Atomic State + Persistence:** Validate copy counts *before* mutating `borrowed_copies`, and persist only after the mutation succeeds.\n\n### Common Mistakes & Fixes\n- **Returning Negative Available Copies:** Allowing `return_book()` when `borrowed_copies == 0` corrupts inventory totals. Fix: Guard `if book.borrowed_copies == 0: raise LibraryError(...)`.\n- **JSON Type Mismatch on Reload:** `json.dump` fails if you pass raw `Book` objects directly instead of dicts (`dataclasses.asdict`). Fix: Convert via `asdict(book)` on save and `Book(**row)` on load.\n- **Non-Normalized ISBN Whitespace:** Treating `\"978-01\"` and `\" 978-01 \"` as different keys creates ghost entries. Fix: Strip whitespace in a helper or `__post_init__`.",
      concepts: [
        { term: "Book @dataclass & Invariants", detail: "Modeling `Book` with `@dataclass` eliminates boilerplate constructors while `__post_init__` validates non-negative copy counts and normalized ISBNs. A computed `@property available_copies` guarantees availability never drifts out of sync." },
        { term: "O(1) ISBN Hash Index", detail: "Indexing books inside `self._books: dict[str, Book]` makes lookup, checkout, and return operations constant time regardless of catalog size. It also makes duplicate-ISBN detection instantaneous on insertion." },
        { term: "Custom LibraryError Hierarchy", detail: "Specific exceptions (`DuplicateBookError`, `BookNotFoundError`, `OutOfCopiesError`) separate domain rule failures from unexpected bugs. Callers can catch `LibraryError` broadly or branch on specific error types." },
        { term: "JSON Serialization Round-Trip", detail: "Converting `Book` instances with `dataclasses.asdict()` before `json.dump(..., indent=2)` produces clean, human-readable storage. Reloading via `Book(**item)` restores strongly typed objects on startup." },
        { term: "Safe Missing-File Initialization", detail: "Checking `if not path.exists(): return cls()` when loading storage ensures first-run execution starts cleanly with an empty catalog instead of crashing with `FileNotFoundError`." },
        { term: "Encapsulated Mutation Methods", detail: "Exposing `.borrow_book(isbn)` and `.return_book(isbn)` on `Library` rather than letting external code tweak `borrowed_copies` directly keeps business rules and inventory counts consistent." },
      ],
      syntaxBlocks: [
        `# 1. Custom exceptions & Book model with invariants
from dataclasses import dataclass, asdict

class LibraryError(Exception): pass
class DuplicateBookError(LibraryError): pass
class BookNotFoundError(LibraryError): pass
class OutOfCopiesError(LibraryError): pass

@dataclass
class Book:
    isbn: str
    title: str
    author: str
    total_copies: int = 1
    borrowed_copies: int = 0

    def __post_init__(self) -> None:
        self.isbn = self.isbn.strip()
        if self.total_copies < 0 or self.borrowed_copies > self.total_copies:
            raise LibraryError("Invalid copy counts")

    @property
    def available_copies(self) -> int:
        return self.total_copies - self.borrowed_copies`,
        `# 2. Library service with O(1) dict index and JSON persistence
import json
from pathlib import Path

class Library:
    def __init__(self) -> None:
        self._books: dict[str, Book] = {}

    def add_book(self, book: Book) -> None:
        if book.isbn in self._books:
            raise DuplicateBookError(f"ISBN {book.isbn} already exists")
        self._books[book.isbn] = book

    def borrow(self, isbn: str) -> Book:
        book = self._books.get(isbn.strip())
        if book is None:
            raise BookNotFoundError(f"Unknown ISBN: {isbn}")
        if book.available_copies <= 0:
            raise OutOfCopiesError(f"No copies left for {book.title}")
        book.borrowed_copies += 1
        return book`,
        `# 3. Persistence save/load methods & end-to-end demo
    def save(self, path: Path) -> None:
        data = [asdict(b) for b in self._books.values()]
        with path.open("w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)

    @classmethod
    def load(cls, path: Path) -> "Library":
        lib = cls()
        if not path.exists():
            return lib
        with path.open("r", encoding="utf-8") as f:
            for row in json.load(f):
                lib.add_book(Book(**row))
        return lib`,
      ],
      examples:
        "Example 1 — Adding and Borrowing a Book:\nlib = Library()\nlib.add_book(Book(\"978-013\", \"Fluent Python\", \"Luciano Ramalho\", total_copies=2))\nchecked_out = lib.borrow(\"978-013\")\nprint(checked_out.title, checked_out.available_copies)\n# Output: Fluent Python 1\n\nExample 2 — Handling OutOfCopiesError Cleanly:\ntry:\n    lib.borrow(\"978-013\")\n    lib.borrow(\"978-013\")\nexcept OutOfCopiesError as err:\n    print(\"Caught:\", err)\n# Output: Caught: No copies left for Fluent Python\n\nExample 3 — Saving and Reloading Catalog:\nfrom pathlib import Path\ndb = Path(\"library.json\")\nlib.save(db)\nreloaded = Library.load(db)\nprint(len(reloaded._books))\n# Output: 1",
      practicalDemo:
        "1. Assemble `library_app.py` containing the custom `LibraryError` subclasses, `Book` dataclass, and `Library` manager with `add_book`, `borrow`, `return_book`, and `search_by_title`.\n2. Persist the catalog to `catalog.json` via `save(Path(\"catalog.json\"))` and reload it in a second run using `Library.load(...)`.\n3. Write `test_library.py` with `pytest` verifying duplicate ISBN rejection, borrowing down to 0 copies, `OutOfCopiesError`, and JSON round-trip fidelity.\n4. Run `pytest -v` and verify every test passes cleanly.",
      realWorldUseCases:
        "This exact pattern—type-safe domain models, $O(1)$ indexed repositories, explicit domain exceptions, and serialized state—forms the blueprint for inventory systems, reservation engines, and RESTful Python microservices.",
      summary:
        "The Library Management System unites `@dataclass` models, custom exception hierarchies, $O(1)$ dictionary indexing, and UTF-8 JSON persistence into a clean, testable Python application.",
    },
  },
  Java: {

    "Introduction": {
      introduction:
        "Java is a statically typed, class-based, object-oriented programming language engineered by James Gosling and released in 1995 around a transformative promise: **Write Once, Run Anywhere (WORA)**. Rather than compiling source code directly into CPU-specific machine instructions for Windows, macOS, or Linux, the Java compiler (`javac`) translates `.java` files into platform-neutral **Java bytecode** (`.class` files) verified and executed by the Java Virtual Machine (JVM).\n\nOver nearly three decades, the JVM has evolved into one of the fastest managed runtimes in software engineering—combining Just-In-Time (JIT) native compilation for hot execution paths, automatic generational Garbage Collection (GC), and strict backward compatibility across enterprise banking cores, cloud microservices (Spring Boot), Android internals, and distributed infrastructure like Kafka and Elasticsearch.",
      explanation:
        "### How It Works\nEvery Java program passes through a two-stage pipeline: compile-time verification and runtime execution. First, `javac HelloWorld.java` checks strict static types, access rules, and syntax before emitting `HelloWorld.class` bytecode. Second, `java HelloWorld` launches the JVM, whose **ClassLoader** verifies bytecode safety, the interpreter starts running immediately, and the **HotSpot JIT compiler** profiles frequently executed loops to compile them into optimized native CPU machine code.\n\n- **JDK vs JRE vs JVM:** The **JVM** is the abstract runtime engine executing bytecode and managing heap memory. The **JRE** (Java Runtime Environment) bundles the JVM plus core class libraries (`java.lang`, `java.util`). The **JDK** (Java Development Kit) includes the JRE plus developer tools (`javac`, `jar`, `jdb`, `javadoc`).\n- **Strict Entry Point:** Every runnable Java application begins inside `public static void main(String[] args)` inside a `public class` whose name matches the `.java` filename exactly (Java 21 also previews compact instance main methods).\n- **Automatic Garbage Collection:** Java allocates objects on the managed Heap and automatically reclaims unreachable objects via collectors like G1GC or ZGC—eliminating manual `free()` dangling pointers and memory leaks from forgotten deallocations.\n\n### Key Comparison / Rules\n- **File Name Must Match Public Class Name:** A `public class InvoiceApp` *must* live in `InvoiceApp.java` (case-sensitive), or `javac` refuses to compile.\n- **Compiled-to-Bytecode vs Interpreted Scripts:** Java catches type mismatches, missing imports, and invalid method calls at compile time before a single line executes.\n- **JDK 17 & JDK 21 LTS:** Always build production projects on Long-Term Support (LTS) releases—JDK 17 or JDK 21—rather than expired 6-month feature releases.\n\n### Common Mistakes & Fixes\n- **Running `java HelloWorld.class`:** Passing the `.class` extension makes the JVM look for a package named `HelloWorld` and a class named `class`! Fix: Run `java HelloWorld` (or `java HelloWorld.java` for single-file source launch in JDK 11+).\n- **Case Mismatch Between Filename and Class:** Naming a file `helloworld.java` for `public class HelloWorld` triggers a compiler error. Fix: Match PascalCase spelling identically.\n- **Missing `static` on `main`:** Without `static`, the JVM cannot invoke `main` before instantiating the class. Fix: Declare `public static void main(String[] args)`.",
      concepts: [
        { term: "JDK vs JRE vs JVM", detail: "The JVM executes platform-neutral bytecode, manages the heap, and performs garbage collection on the target OS. The JRE packages the JVM with standard class libraries, while the JDK adds `javac`, `jar`, and debugging tools needed to build software." },
        { term: "Bytecode & WORA", detail: "`javac` compiles human-readable `.java` source into compact `.class` bytecode instructions independent of CPU architecture. Any platform with a compliant JVM runs the exact same compiled `.class` or `.jar` artifact without recompiling." },
        { term: "HotSpot JIT Compiler", detail: "Instead of purely interpreting bytecode at slow speed, the JVM profiles execution at runtime and Just-In-Time (JIT) compiles frequently run 'hot' methods into native machine code. It can even inline virtual calls speculatively based on live runtime profiling." },
        { term: "Automatic Garbage Collection", detail: "Java manages heap object lifetimes automatically using generational and low-pause collectors such as G1GC and ZGC. Developers do not call `free()` manually, eliminating use-after-free vulnerabilities while preventing unreferenced heap bloat." },
        { term: "Static Type Verification", detail: "Java verifies every variable type, return type, and checked exception at compile time via `javac`. This catches entire categories of typo and type-mismatch bugs before the program is ever deployed." },
        { term: "public static void main", detail: "The JVM launches an application by locating `public static void main(String[] args)` on the entry class. `public` makes it visible to the runtime, `static` lets it run without an instance, and `args` receives CLI flags." },
      ],
      syntaxBlocks: [
        `// 1. Canonical Java entry point (Filename MUST be HelloVinix.java)
public class HelloVinix {
    public static void main(String[] args) {
        String runtime = System.getProperty("java.version");
        System.out.println("Running on JVM version: " + runtime);
    }
}`,
        `// 2. Compiling and running from the terminal
// Compile source -> generates HelloVinix.class bytecode
// javac HelloVinix.java
//
// Execute bytecode on the JVM (no .class extension!)
// java HelloVinix arg1 arg2
//
// JDK 11+ single-file direct launch (great for quick scripts):
// java HelloVinix.java`,
        `// 3. Inspecting JVM memory & CPU environment programmatically
public class RuntimeCheck {
    public static void main(String[] args) {
        Runtime rt = Runtime.getRuntime();
        System.out.println("Cores: " + rt.availableProcessors());
        System.out.println("Max Heap MB: " + (rt.maxMemory() / (1024 * 1024)));
    }
}`,
      ],
      examples:
        "Example 1 — Passing Command-Line Arguments to main:\npublic class Greeter {\n    public static void main(String[] args) {\n        String target = args.length > 0 ? args[0] : \"Developer\";\n        System.out.println(\"Welcome, \" + target + \"!\");\n    }\n}\n// Output (java Greeter Asha): Welcome, Asha!\n\nExample 2 — Inspecting Bytecode with javap:\n// javac Greeter.java && javap -c Greeter\n// Output: Prints JVM stack instructions (getstatic, invokevirtual, return)\n\nExample 3 — Single-File Source Execution (JDK 11+):\n// java Greeter.java Ravi\n// Output: Welcome, Ravi!",
      practicalDemo:
        "1. Verify both `java -version` and `javac -version` in your terminal to confirm a full JDK (17 or 21 LTS) is installed.\n2. Create `HelloVinix.java`, compile it manually with `javac HelloVinix.java`, and confirm `HelloVinix.class` appears.\n3. Run `java HelloVinix` (without `.class`) and inspect the generated bytecode using `javap -c HelloVinix`.\n4. Print `Runtime.getRuntime().availableProcessors()` and `System.getProperty(\"os.name\")` to observe JVM host introspection.",
      realWorldUseCases:
        "Enterprise banking cores, high-throughput Spring Boot REST APIs, Apache Kafka message brokers, and Netflix/LinkedIn backend microservices rely on the JVM's JIT optimization and low-latency garbage collectors to handle millions of requests per second.",
      summary:
        "Java compiles strongly typed `.java` files into platform-independent bytecode executed by the JVM, pairing HotSpot JIT speed with automatic garbage collection. Always distinguish the JDK (compiler + tools) from the JRE/JVM runtime and match filenames to `public class` names.",
    },
    "Environment": {
      introduction:
        "Setting up a clean Java development environment eliminates the majority of early build failures—especially classpath errors, mismatched JDK versions, and missing package directories. Professional Java teams standardize on Long-Term Support (LTS) JDKs (Java 17 or Java 21), point `JAVA_HOME` cleanly to the JDK root, expose its `bin` folder on `PATH`, and organize source files under reverse-domain **packages** (`com.vinix.billing`).\n\nOnce a project grows past one or two files, nobody invokes `javac` manually on dozens of classes. Build tools like **Apache Maven** (`pom.xml`) and **Gradle** (`build.gradle`) automate standard `src/main/java` layouts, transitive dependency resolution from Maven Central, JUnit test execution, and packaging deployable `.jar` archives.",
      explanation:
        "### How It Works\nThe `JAVA_HOME` environment variable points build tools, IDEs (IntelliJ IDEA, VS Code Extension Pack for Java), and application servers to the root directory of your JDK installation, while `%JAVA_HOME%\\bin` (or `$JAVA_HOME/bin`) on `PATH` exposes `javac`, `java`, and `jar`.\n\n- **Package Naming & Directory Mapping:** Packages mirror folders on disk: `package com.vinix.orders;` *must* reside at `src/main/java/com/vinix/orders/OrderService.java`. Reverse-domain naming prevents class name collisions globally.\n- **Maven Standard Directory Layout:** Both Maven and Gradle share the standard convention: `src/main/java` for production code, `src/main/resources` for config/YAML files, and `src/test/java` for JUnit tests.\n- **Maven (`pom.xml`) vs Gradle (`build.gradle`):** Maven uses declarative XML and lifecycle commands (`mvn clean test package`); Gradle uses concise Groovy/Kotlin DSL with an incremental build cache (`./gradlew build`).\n- **JAR & Fat/Uber JAR Packaging:** A `.jar` (Java Archive) zips compiled `.class` files plus `META-INF/MANIFEST.MF` specifying `Main-Class`. Spring Boot and Maven Shade build executable 'fat JARs' bundling dependencies inside one deployable file.\n\n### Key Comparison / Rules\n- **System JDK vs Project SDK:** A machine may have Java 8, 17, and 21 installed; always verify `java -version` and `mvn -version` agree on the same LTS JDK.\n- **Wrapper Scripts (`mvnw` / `gradlew`):** Commit the Maven/Gradle wrapper so teammates build with the exact build-tool version without global installs.\n- **Never Use the Default (Unnamed) Package in Production:** Classes without a `package` declaration cannot be imported by packaged classes.\n\n### Common Mistakes & Fixes\n- **`JAVA_HOME` Pointing to `bin/` or a JRE:** Setting `JAVA_HOME=C:\\Java\\jdk-21\\bin` breaks Maven! Fix: Point `JAVA_HOME` to the root JDK folder (`C:\\Java\\jdk-21`) and add `%JAVA_HOME%\\bin` to `PATH`.\n- **Package Declaration Doesn't Match Folder Path:** Putting `package app;` in root without an `app/` directory triggers `NoClassDefFoundError` at runtime. Fix: Align folder structure strictly to the package.\n- **Running `java -jar app.jar` Without `Main-Class`:** Throws `no main manifest attribute`. Fix: Configure `Main-Class` in `pom.xml` or run `java -cp app.jar com.vinix.Main`.",
      concepts: [
        { term: "LTS JDK (17 / 21)", detail: "Long-Term Support releases receive multi-year security and performance patches from vendors like Eclipse Temurin, Amazon Corretto, and Oracle. Enterprise teams standardize on Java 17 or 21 rather than short-lived interim releases." },
        { term: "JAVA_HOME & PATH", detail: "`JAVA_HOME` tells build tools and servers where the JDK root directory lives, while adding its `bin` folder to `PATH` exposes `javac` and `java` in every terminal. Pointing `JAVA_HOME` at the `bin` subfolder is a common misconfiguration." },
        { term: "Reverse-Domain Packages", detail: "Java namespaces classes with lowercase reverse-domain packages like `com.vinix.inventory`. The compiler and JVM enforce an exact 1-to-1 correspondence between package segments and filesystem directories." },
        { term: "Maven Standard Layout", detail: "Maven and Gradle organize code into `src/main/java`, `src/main/resources`, and `src/test/java`. Following this universal convention lets any IDE open and build the project immediately with zero custom configuration." },
        { term: "Maven (pom.xml) & Gradle", detail: "Build tools resolve third-party libraries from Maven Central, compile sources, run unit tests, and bundle artifacts in repeatable lifecycles (`mvn test`, `./gradlew build`). Using wrappers (`mvnw`/`gradlew`) guarantees identical build-tool versions across teams." },
        { term: "JAR Archives & Manifests", detail: "A `.jar` file packages `.class` bytecode and resources in ZIP format with a `META-INF/MANIFEST.MF` descriptor. Executable JARs declare `Main-Class` so `java -jar service.jar` launches directly." },
      ],
      syntaxBlocks: [
        `// 1. Package declaration matching src/main/java/com/vinix/app/App.java
package com.vinix.app;

public class App {
    public static void main(String[] args) {
        System.out.println("Packaged Java app ready!");
    }
}`,
        `// 2. Minimal Maven pom.xml for Java 21 LTS + executable JAR
// <project>
//   <modelVersion>4.0.0</modelVersion>
//   <groupId>com.vinix</groupId>
//   <artifactId>billing-app</artifactId>
//   <version>1.0.0</version>
//   <properties>
//     <maven.compiler.release>21</maven.compiler.release>
//   </properties>
// </project>`,
        `// 3. Common Maven, Gradle, and JAR CLI commands
// Verify environment:
//   echo $env:JAVA_HOME   (PowerShell) | echo $JAVA_HOME (Bash)
//   javac -version
// Build & package manually or via Maven:
//   javac -d out src/main/java/com/vinix/app/App.java
//   java -cp out com.vinix.app.App
//   mvn clean package
//   java -jar target/billing-app-1.0.0.jar`,
      ],
      examples:
        "Example 1 — Compiling Packaged Classes with -d Flag:\n// File: src/com/vinix/Main.java -> package com.vinix;\n// javac -d out src/com/vinix/Main.java\n// java -cp out com.vinix.Main\n// Output: Executes com.vinix.Main from the out/ classpath root\n\nExample 2 — Creating a Runnable JAR with Entry Point:\n// jar --create --file app.jar --main-class=com.vinix.Main -C out .\n// java -jar app.jar\n// Output: Launches com.vinix.Main directly from app.jar\n\nExample 3 — Checking Active JDK in Maven:\n// mvn -version\n// Output: Apache Maven 3.9.x | Java version: 21.0.x, vendor: Eclipse Adoptium",
      practicalDemo:
        "1. Check `JAVA_HOME` and `javac -version` in your terminal to confirm Java 17 or 21 LTS is active.\n2. Create a directory tree `src/com/vinix/demo/App.java` declaring `package com.vinix.demo;`.\n3. Compile into an `out/` directory using `javac -d out src/com/vinix/demo/App.java` and run it with `java -cp out com.vinix.demo.App`.\n4. Bundle `out/` into `demo.jar` using `jar --create --file demo.jar --main-class=com.vinix.demo.App -C out .` and execute `java -jar demo.jar`.",
      realWorldUseCases:
        "Every enterprise Spring Boot, Quarkus, and Micronaut service builds inside Docker multi-stage pipelines using `./mvnw package` or `./gradlew bootJar`, producing self-contained executable JAR artifacts deployed to Kubernetes.",
      summary:
        "Point `JAVA_HOME` to an LTS JDK (17/21), align package declarations with folder paths, adopt Maven/Gradle standard `src/main/java` layouts, and package deployable applications into `.jar` archives.",
    },
    "Fundamentals": {
      introduction:
        "Java cleanly divides all data into two distinct worlds: **8 primitive types** (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`) that store raw binary values directly in stack frames or object fields for maximum speed, and **reference types** (classes, arrays, interfaces) that store pointers to objects allocated on the Heap. Choosing the right numeric type—and understanding why binary `double` must *never* be used for financial currency—is foundational to bug-free Java.\n\nJust as critical are implicit widening versus explicit narrowing type casts, avoiding integer division and 32-bit multiplication overflow, the infamous `==` vs `.equals()` trap when comparing `String` objects, and handling `Scanner` newline buffer quirks cleanly.",
      explanation:
        "### How It Works\nJava's 8 primitives have fixed, platform-independent bit widths guaranteed by the JVM specification:\n\n- **8 Primitives:** Integer types `byte` (8-bit), `short` (16-bit), `int` (32-bit default, up to ~2.14B), `long` (64-bit, suffix `L`); floating-point `float` (32-bit, suffix `f`) and `double` (64-bit IEEE-754 default); `char` (16-bit UTF-16 code unit); and `boolean` (`true`/`false`, never `0`/`1`).\n- **`BigDecimal` for Exact Money:** `0.1 + 0.2` in `double` equals `0.30000000000000004`. Always represent currency with `new BigDecimal(\"19.99\")` (constructed from a `String`, never a `double`!) or integer cents (`long`).\n- **Widening vs Narrowing Casting:** Widening (`int -> long -> double`) happens automatically without data loss. Narrowing (`double -> int`) requires an explicit cast `(int) 9.8` (which truncates to `9`), and integer division `5 / 2` yields `2` unless one operand is `double` (`5.0 / 2`).\n- **`String .equals()` vs `==`:** `==` compares **memory addresses** on reference types! Two distinct `String` objects with identical text fail `==`, so always write `expected.equals(actual)` (or `Objects.equals(a, b)` for null-safety).\n- **`Scanner` Input Pitfall:** `scanner.nextInt()` leaves the trailing newline `\\n` in the input buffer, causing a subsequent `scanner.nextLine()` to return an empty string. Consume the leftover newline with `scanner.nextLine()` or parse `Integer.parseInt(scanner.nextLine())`.\n\n### Key Comparison / Rules\n- **Construct `BigDecimal` from `String`:** `new BigDecimal(0.1)` captures binary float noise (`0.10000000000000000555...`); always use `new BigDecimal(\"0.1\")` or `BigDecimal.valueOf(0.1)`.\n- **Safe String Comparison Order:** Calling `\"ADMIN\".equals(role)` never throws `NullPointerException` even if `role` is `null`.\n- **Java 10+ `var` Type Inference:** Local variables can use `var count = 10;` while remaining 100% statically typed at compile time.\n\n### Common Mistakes & Fixes\n- **Comparing Strings with `==`:** `new String(\"hi\") == \"hi\"` evaluates to `false`. Fix: Always use `.equals()` or `.equalsIgnoreCase()`.\n- **Integer Division Truncation:** `double pct = 3 / 4;` computes integer `0` first and widens to `0.0`! Fix: Write `3.0 / 4` or `(double) a / b`.\n- **Overflowing `int` in Multiplication:** `long bytes = 1024 * 1024 * 1024 * 4;` overflows 32-bit `int` *before* assigning to `long`! Fix: Suffix `4L` or `1024L`.",
      concepts: [
        { term: "8 Primitive Types", detail: "Java provides `byte`, `short`, `int`, `long`, `float`, `double`, `char`, and `boolean` with identical bit widths across all CPUs. Unlike objects, primitives hold raw values directly, cannot be `null`, and avoid heap allocation overhead." },
        { term: "BigDecimal for Financial Precision", detail: "Binary `float` and `double` cannot represent base-10 fractions like `0.10` or `0.20` exactly, causing penny rounding errors in invoices. `java.math.BigDecimal` (initialized from `String`) performs exact base-10 arithmetic with explicit `RoundingMode`." },
        { term: "Widening vs Narrowing Casts", detail: "Widening converts smaller types into larger ones implicitly (`int` to `long` or `double`). Narrowing (`double` to `int`) may drop precision or overflow, so Java forces an explicit `(targetType)` cast." },
        { term: "Reference == vs .equals()", detail: "On primitives, `==` compares numeric values; on objects like `String`, `==` checks whether two variables point to the exact same heap object. Content equality always requires `.equals()` or `Objects.equals(a, b)`." },
        { term: "Integer Division & Overflow", detail: "Dividing two `int` values drops any fractional remainder (`7 / 2 == 3`) before widening to a `double` variable. Similarly, arithmetic between `int` literals occurs in 32 bits unless one literal carries the `L` suffix." },
        { term: "Scanner Buffer Handling", detail: "Token methods like `nextInt()` and `nextDouble()` read numbers without consuming the trailing Enter newline character. Always clear the buffer with `nextLine()` before reading text, or parse lines via `Integer.parseInt(sc.nextLine())`." },
      ],
      syntaxBlocks: [
        `// 1. Primitives, literal underscores, and BigDecimal currency
import java.math.BigDecimal;
import java.math.RoundingMode;

public class FundamentalsDemo {
    public static void main(String[] args) {
        long population = 1_428_600_000L;
        double ratio = (double) 3 / 4; // 0.75 (not 0.0!)

        BigDecimal price = new BigDecimal("19.99");
        BigDecimal tax = price.multiply(new BigDecimal("0.18"))
                              .setScale(2, RoundingMode.HALF_UP);
        System.out.println("Tax: " + tax + ", Ratio: " + ratio);
    }
}`,
        `// 2. String .equals() vs == and null-safe Objects.equals()
import java.util.Objects;

public class EqualityCheck {
    public static void main(String[] args) {
        String a = new String("VINIX");
        String b = "VINIX";
        System.out.println(a == b);            // false (different objects)
        System.out.println(a.equals(b));       // true  (same characters)
        System.out.println("VINIX".equals(a)); // true & null-safe!
        System.out.println(Objects.equals(null, a)); // false (no NPE)
    }
}`,
        `// 3. Safe Scanner usage with try-with-resources & Integer.parseInt
import java.util.Scanner;

public class SafeInput {
    public static void main(String[] args) {
        try (Scanner sc = new Scanner(System.in)) {
            int age = Integer.parseInt(sc.nextLine().trim());
            String fullName = sc.nextLine();
            System.out.println(fullName + " -> " + age);
        }
    }
}`,
      ],
      examples:
        "Example 1 — Binary Float Noise vs BigDecimal:\nSystem.out.println(0.1 + 0.2);\nBigDecimal exact = new BigDecimal(\"0.1\").add(new BigDecimal(\"0.2\"));\nSystem.out.println(exact);\n// Output: 0.30000000000000004\n//         0.3\n\nExample 2 — Explicit Cast & Overflow Prevention:\nlong fourGiB = 1024L * 1024 * 1024 * 4;\nint truncated = (int) 99.95;\nSystem.out.println(fourGiB + \" | \" + truncated);\n// Output: 4294967296 | 99\n\nExample 3 — Wrapper Parsing & Constants:\nString raw = \"42\";\nint parsed = Integer.parseInt(raw);\nSystem.out.println(parsed * 2);\n// Output: 84",
      practicalDemo:
        "1. Write a checkout calculator using `BigDecimal` (from `String`) to compute an `18%` GST tax rounded with `RoundingMode.HALF_UP`.\n2. Create two `String` variables (`\"Java\"` and `new String(\"Java\")`) and print both `==` and `.equals()` results.\n3. Demonstrate integer division `7 / 2` vs `(double) 7 / 2` and `int` overflow without `L` vs with `L`.\n4. Build a small CLI prompt using `Scanner` reading an integer ID followed by a full-line name without skipping the name line.",
      realWorldUseCases:
        "FinTech payment gateways (Stripe, Razorpay Java SDKs) mandate `BigDecimal` or integer minor-unit `long` cents for every monetary field, while backend validators rely on `Objects.equals()` and null-safe `.equals()` constants to prevent `NullPointerException` crashes.",
      summary:
        "Master Java's 8 fixed-size primitives, use `BigDecimal` from strings for currency, cast narrowing conversions explicitly, and always compare `String` values with `.equals()` rather than `==`.",
    },
    "Control Statements": {
      introduction:
        "Control flow determines how a Java program evaluates boolean conditions, selects execution branches, and repeats work across arrays, collections, or numeric bounds. Classic `if / else` blocks remain essential, and experienced Java engineers keep them readable by placing early-return **guard clauses** at the top of methods so invalid inputs exit immediately rather than nesting five levels deep.\n\nModern Java (JDK 14+) also replaced the notoriously error-prone fall-through `switch` statement with **arrow `switch` expressions** (`case A -> ...` and `yield`) that return values directly, enforce exhaustiveness, and eliminate forgotten `break` bugs. Combined with `for`, `while`, `do-while`, and enhanced `for-each` loops, Java offers clear constructs for every iteration pattern.",
      explanation:
        "### How It Works\nJava requires every conditional expression in `if`, `while`, and `for` to evaluate strictly to `boolean`—integers like `1` or `0` never coerce to truthy/falsy as in C or Python, preventing accidental `if (x = 5)` assignment bugs at compile time.\n\n- **Guard Clauses (`if` Early Return):** Handle invalid or null inputs immediately at the top of a method so the main happy-path logic stays flat and unindented.\n- **Java 14+ Arrow `switch` Expressions:** Syntax `int days = switch (month) { case JAN, MAR -> 31; case FEB -> 28; default -> 30; };` supports comma-separated labels, never falls through, and returns a value cleanly. Multi-line blocks inside a branch use `yield value;`.\n- **4 Loop Variants:** Standard `for (int i = 0; i < n; i++)` for index control; enhanced `for-each` (`for (String s : list)`) for clean read-only traversal; `while` for pre-checked conditions; and `do-while` when the body must execute at least once (e.g., interactive menus).\n- **`break` and `continue`:** `break` exits the innermost loop; `continue` skips to the next iteration. Labeled `break outer;` exits nested loops cleanly when needed.\n\n### Key Comparison / Rules\n- **Arrow `switch` (`->`) vs Colon `switch` (`:`):** Prefer `->` everywhere in Java 14+; it requires no `break` and prevents silent fall-through bugs.\n- **Enhanced `for-each` vs Indexed `for`:** Use `for (Item x : items)` whenever you don't need the index; use indexed `for` only when mutating array elements by index or stepping backwards.\n- **`switch` Exhaustiveness:** When a `switch` expression returns a value over `String`/`int`, a `default` branch is mandatory (unless switching exhaustively over every constant of an `enum` or sealed type).\n\n### Common Mistakes & Fixes\n- **Semicolon After `if` or `for` Header:** Writing `if (x > 0); { ... }` terminates the `if` immediately and runs `{ ... }` unconditionally! Fix: Never put `;` after `)`.\n- **Modifying a `List` Inside `for-each`:** Removing elements inside `for (String s : list)` throws `ConcurrentModificationException`. Fix: Use `list.removeIf(...)` or an `Iterator`.\n- **Forgetting `break` in Legacy `switch`:** Colon `case 1:` falls right into `case 2:`. Fix: Upgrade to Java 14+ arrow syntax `case 1 -> ...`.",
      concepts: [
        { term: "Strict Boolean Conditions", detail: "Java insists that `if`, `while`, and `for` conditions evaluate strictly to `boolean` rather than numbers or pointers. This catches classic assignment typos like `if (flag = true)` or `if (count)` at compile time." },
        { term: "Guard Clauses (Early Return)", detail: "Guard clauses validate preconditions and return or throw immediately at the top of a method. This flattens nested `if / else` pyramids and clarifies method invariants for readers." },
        { term: "Java 14+ Arrow switch Expressions", detail: "Arrow labels (`case MON, TUE -> 8;`) execute only the matched branch with zero fall-through and can produce a value assigned directly to a variable. Multi-statement branches return a value with the `yield` keyword." },
        { term: "for vs Enhanced for-each", detail: "Classic `for` exposes the loop index `i` for bounds, reverse strides, or element assignment. Enhanced `for (T item : collection)` iterates cleanly over any array or `Iterable` without index boilerplate." },
        { term: "while vs do-while", detail: "`while` tests its condition before the first iteration and may execute zero times. `do { ... } while (cond);` tests at the bottom, guaranteeing the loop body runs at least once." },
        { term: "Labeled break & continue", detail: "Standard `break` exits only the innermost loop, whereas `continue` jumps to the next step of that loop. Naming an outer loop (`search: for (...)`) lets `break search;` exit nested loops cleanly without boolean flags." },
      ],
      syntaxBlocks: [
        `// 1. Guard clauses + Java 14+ arrow switch expression with yield
public class ControlDemo {
    static int daysInMonth(int month, boolean leapYear) {
        if (month < 1 || month > 12) {
            throw new IllegalArgumentException("Month must be 1..12");
        }
        return switch (month) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11 -> 30;
            case 2 -> {
                System.out.println("Checking February");
                yield leapYear ? 29 : 28;
            }
            default -> throw new IllegalStateException("Unreachable");
        };
    }
}`,
        `// 2. Standard for, enhanced for-each, and labeled break
import java.util.List;

public class LoopVariants {
    public static void main(String[] args) {
        List<String> tiers = List.of("Free", "Pro", "Enterprise");
        for (String tier : tiers) {
            System.out.println("Tier: " + tier);
        }

        int[][] grid = {{1, 2}, {3, 9}, {4, 5}};
        outer:
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[r].length; c++) {
                if (grid[r][c] == 9) {
                    System.out.println("Found 9 at " + r + "," + c);
                    break outer;
                }
            }
        }
    }
}`,
        `// 3. while vs do-while menu simulation
public class RetryAndMenu {
    public static void main(String[] args) {
        int retries = 0;
        while (retries < 3) {
            retries++;
        }

        int choice = 0;
        do {
            System.out.println("Displaying menu once...");
        } while (choice != 0);
    }
}`,
      ],
      examples:
        "Example 1 — Arrow switch Expression Returning Tier Discount:\nString plan = \"PRO\";\nint discount = switch (plan) {\n    case \"PRO\", \"TEAM\" -> 15;\n    case \"ENTERPRISE\" -> 30;\n    default -> 0;\n};\nSystem.out.println(discount + \"%\");\n// Output: 15%\n\nExample 2 — Guard Clause Keeping Logic Flat:\nstatic double safeDivide(double a, double b) {\n    if (b == 0.0) return 0.0;\n    return a / b;\n}\n// Output (safeDivide(10, 0)): 0.0\n\nExample 3 — Skipping Even Numbers with continue:\nfor (int i = 1; i <= 5; i++) {\n    if (i % 2 == 0) continue;\n    System.out.print(i + \" \");\n}\n// Output: 1 3 5 ",
      practicalDemo:
        "1. Write an `httpStatusMessage(int code)` method using a Java 14+ arrow `switch` expression mapping `200`, `400/404`, and `500` cleanly.\n2. Refactor a 3-level nested `if` discount method into flat guard clauses.\n3. Traverse an array of integers using both a classic indexed `for` loop (printing in reverse) and an enhanced `for-each` loop (computing the sum).\n4. Implement a `do-while` counter loop that executes once even when the termination condition starts `false`.",
      realWorldUseCases:
        "REST controllers and state machines use arrow `switch` expressions over `enum` statuses (guaranteed exhaustive by `javac`), while input validators rely on guard clauses to reject bad DTO fields before touching the database.",
      summary:
        "Use early-return guard clauses to flatten conditionals, modern arrow `switch` expressions (`->` and `yield`) to eliminate fall-through bugs, and `for-each` loops whenever index manipulation isn't required.",
    },
    "Strings and StringBuilder": {
      introduction:
        "In Java, `String` objects are completely **immutable**—once constructed, their underlying character bytes can never be altered in place. This immutability enables the JVM's **String Pool**, where identical string literals share a single cached instance in memory, and makes `String` inherently thread-safe, hash-cacheable, and reliable as `HashMap` keys across concurrent applications.\n\nHowever, immutability creates a famous performance trap: concatenating strings inside a loop (`result += item`) allocates and discards a brand-new `String` on every iteration, degrading to $O(n^2)$ copying and heavy garbage collection. For dynamic or loop-based text assembly, Java provides `StringBuilder`—a mutable character buffer that appends in amortized $O(1)$ time alongside modern Java 15+ Text Blocks.",
      explanation:
        "### How It Works\nWhen you write `String s = \"Java\";`, the JVM checks the **String Pool** inside the Heap and reuses the shared `\"Java\"` instance if present. By contrast, `new String(\"Java\")` forces a separate heap allocation outside the pool. Every transformation (`s.trim()`, `s.toUpperCase()`, `s.replace(...)`) returns a *new* `String` leaving the original untouched.\n\n- **Essential `String` Methods:** `.length()`, `.isBlank()` (Java 11+, checks whitespace too unlike `.isEmpty()`), `.strip()` (Unicode-aware trim), `.substring(start, end)`, `.split(regex)`, `.contains()`, `.startsWith()`, and `.formatted(args...)` (Java 15+).\n- **Java 15+ Text Blocks (`\"\"\"...\"\"\"`):** Multi-line strings for SQL queries, JSON payloads, or HTML templates without ugly `\\n` and `\\\"` escaping.\n- **Mutable `StringBuilder` in Loops:** `StringBuilder sb = new StringBuilder();` maintains an internal resizable array. Calling `sb.append(...)` mutates the buffer in place in $O(n)$ total time, then `sb.toString()` creates one final immutable `String`.\n- **Formatting & Joining:** Use `String.join(\", \", items)` for delimiter-separated text and `\"Order #%04d: $%.2f\".formatted(id, amt)` for clean formatting.\n\n### Key Comparison / Rules\n- **`String` vs `StringBuilder` vs `StringBuffer`:** Use `String` for constants and fixed values; use `StringBuilder` for single-threaded loop assembly (fastest); `StringBuffer` is legacy synchronized and rarely needed today.\n- **`.isBlank()` vs `.isEmpty()`:** `\"   \".isEmpty()` is `false`, whereas `\"   \".isBlank()` is `true`. Prefer `.isBlank()` for user input validation.\n- **`.split(\".\")` Regex Trap:** `.split()` takes a **regular expression**, not a literal character! `\"a.b\".split(\".\")` matches any character and returns an empty array! Fix: Escape regex metacharacters (`\"a.b\".split(\"\\\\.\")` or `Pattern.quote(\".\")`).\n\n### Common Mistakes & Fixes\n- **Concatenating with `+=` Inside Loops:** Writing `s += \",\" + i` inside a 50,000-step loop copies gigabytes of garbage. Fix: Use `StringBuilder`.\n- **Discarding Return Values of `String` Methods:** Calling `email.strip().toLowerCase();` without reassigning leaves `email` unchanged.\n- **Forgetting `StringBuilder` `.toString()`:** Comparing two `StringBuilder` instances with `.equals()` checks reference identity because `StringBuilder` does not override `equals`! Fix: Convert via `.toString()` first.",
      concepts: [
        { term: "String Immutability & String Pool", detail: "Because `String` instances cannot mutate, the JVM safely interns string literals in a shared String Pool to save memory. Immutability also guarantees cached hash codes and thread safety across concurrent requests." },
        { term: "O(n) StringBuilder Buffer", detail: "`StringBuilder` wraps a mutable, dynamically resizing character buffer whose `.append()` runs in amortized $O(1)$ time. Using it inside loops turns $O(n^2)$ string concatenation into linear $O(n)$ work with minimal GC pressure." },
        { term: "substring / strip / isBlank", detail: "`substring(begin, end)` extracts slices with exclusive end bounds, while Java 11's `.strip()` removes all Unicode whitespace. `.isBlank()` returns `true` for both empty and whitespace-only strings." },
        { term: "Regex Pitfall in split()", detail: "`String.split(regex)` interprets its argument as a regular expression rather than a plain delimiter. Splitting on `.` or `|` requires escaping (`\"\\\\.\"`) or wrapping with `Pattern.quote(delim)`." },
        { term: "String.join & .formatted()", detail: "`String.join(\", \", list)` joins elements cleanly without trailing delimiter bugs, while Java 15's `.formatted(...)` lets you format placeholders directly on a string or Text Block." },
        { term: "Java 15+ Text Blocks", detail: "Triple-quoted `\"\"\"` text blocks embed multi-line SQL, JSON, or HTML cleanly while automatically stripping common leading indentation. They pair seamlessly with `.formatted(...)` for readable templates." },
      ],
      syntaxBlocks: [
        `// 1. Immutability, substring, regex-safe split, and Java 15 formatting
import java.util.regex.Pattern;

public class StringTools {
    public static void main(String[] args) {
        String raw = "  user@vinix.edu  ";
        String email = raw.strip().toLowerCase();
        String domain = email.substring(email.indexOf('@') + 1);
        String[] parts = domain.split(Pattern.quote("."));

        String msg = "Domain: %s (parts=%d)".formatted(domain, parts.length);
        System.out.println(msg);
    }
}`,
        `// 2. O(n) StringBuilder inside loops (never += in a loop!)
public class BuilderDemo {
    public static String buildCsvRow(int[] ids) {
        StringBuilder sb = new StringBuilder(ids.length * 4);
        for (int i = 0; i < ids.length; i++) {
            if (i > 0) sb.append(',');
            sb.append("ID-").append(ids[i]);
        }
        return sb.toString();
    }
}`,
        `// 3. Java 15+ Text Block for clean multi-line JSON/SQL
public class TextBlockDemo {
    public static void main(String[] args) {
        String json = """
                {
                  "course": "%s",
                  "lessons": %d
                }
                """.formatted("Java", 18);
        System.out.println(json);
    }
}`,
      ],
      examples:
        "Example 1 — StringBuilder Reverse & Palindrome Check:\nString word = \"level\";\nString reversed = new StringBuilder(word).reverse().toString();\nSystem.out.println(word.equals(reversed));\n// Output: true\n\nExample 2 — Escaping Dots in split():\nString ip = \"192.168.1.10\";\nString[] octets = ip.split(\"\\\\.\");\nSystem.out.println(octets.length + \" -> \" + octets[3]);\n// Output: 4 -> 10\n\nExample 3 — String.join Without Trailing Comma:\nSystem.out.println(String.join(\" | \", \"Java\", \"Python\", \"SQL\"));\n// Output: Java | Python | SQL",
      practicalDemo:
        "1. Benchmark or write a loop building a 10,000-token comma-separated string using `StringBuilder` and inspect its `.length()`.\n2. Parse `" + `\"  dev.api.vinix.io  \"` + "` using `.strip()`, `.substring()`, and `.split(Pattern.quote(\".\"))`.\n3. Check `\"   \".isEmpty()` versus `\"   \".isBlank()` on whitespace input.\n4. Format a multi-line JSON response template using a Java 15+ Text Block and `.formatted()`.",
      realWorldUseCases:
        "Backend services build dynamic SQL `WHERE` clauses, CSV exports, and structured audit payloads with `StringBuilder`, store clean SQL queries in Java Text Blocks, and sanitize incoming user strings with `.strip()` and `.isBlank()`.",
      summary:
        "Java `String` objects are immutable and pooled, making them safe and shareable but expensive to concatenate repeatedly in loops. Use `StringBuilder` for dynamic construction, escape regex delimiters in `.split()`, and adopt `.isBlank()` and Text Blocks in modern Java.",
    },
    "Arrays": {
      introduction:
        "Arrays are Java's lowest-overhead container structure: fixed-size, contiguous blocks of memory storing elements of a single homogeneous type—either raw primitives (`int[]`, `double[]`) or object references (`String[]`). Unlike `ArrayList<Integer>`, an `int[]` stores unboxed 32-bit integers side by side in contiguous memory for superior CPU cache locality, making arrays ideal for numerical computation, byte buffers, and 2D matrices.\n\nBecause an array's length is locked at allocation (`new int[5]`) and every index lookup is strictly bounds-checked by the JVM at runtime to prevent memory corruption, Java complements raw arrays with the `java.util.Arrays` utility class for sorting, binary search, defensive copying, equality checks, and readable printing.",
      explanation:
        "### How It Works\nAllocating `int[] scores = new int[4];` reserves space for 4 contiguous integers on the Heap initialized automatically to type defaults (`0` for numbers, `false` for `boolean`, `null` for object references). Reading or writing `scores[i]` executes in $O(1)$ time, and the JVM automatically enforces `0 <= i < scores.length`—throwing `ArrayIndexOutOfBoundsException` rather than silently corrupting adjacent memory as in C.\n\n- **Declaration & Initialization:** Prefer `int[] nums = {10, 20, 30};` (`[]` attached to the type, not `int nums[]`). Note that `scores.length` is a `final` field, whereas `String.length()` is a method!\n- **2D & Jagged Arrays:** `int[][] matrix = new int[3][4];` allocates an array of 3 row arrays, each of length 4. Rows can even have varying lengths (jagged arrays).\n- **`java.util.Arrays` Utilities:** Never print an array directly (`System.out.println(nums)` prints `[I@15db9742`!). Use `Arrays.toString(nums)` (or `Arrays.deepToString(matrix)` for 2D), `Arrays.sort(nums)` (Dual-Pivot Quicksort for primitives), `Arrays.binarySearch(sorted, key)`, `Arrays.copyOf(nums, newLen)`, and `Arrays.equals(a, b)`.\n\n### Key Comparison / Rules\n- **Fixed Array vs `ArrayList`:** Use raw arrays (`double[]`, `byte[]`) for fixed-size performance-critical buffers and matrices; use `ArrayList<T>` when the collection grows/shrinks dynamically.\n- **`Arrays.equals(a, b)` vs `a.equals(b)`:** Calling `a.equals(b)` on arrays falls back to `Object.equals` (`==` reference identity)! Always use `Arrays.equals(a, b)` (or `Arrays.deepEquals` for 2D).\n- **Primitive Array vs Object Array Sorting:** `Arrays.sort(int[])` runs Dual-Pivot Quicksort ($O(n \\log n)$ average); `Arrays.sort(T[])` runs Timsort (stable $O(n \\log n)$).\n\n### Common Mistakes & Fixes\n- **Printing Raw Array Reference:** `System.out.println(arr)` outputs unreadable hash strings like `[Ljava.lang.String;@6d06d69c`. Fix: Wrap with `Arrays.toString(arr)`.\n- **Off-by-One Loop Bound (`i <= arr.length`):** Valid indices end at `arr.length - 1`. Fix: Always write `i < arr.length`.\n- **Null Elements in Object Arrays:** `String[] names = new String[3];` starts filled with `null`—calling `names[0].length()` throws `NullPointerException` until initialized.",
      concepts: [
        { term: "Contiguous Fixed Allocation", detail: "An array reserves a fixed number of homogeneous slots at creation time (`new int[10]`) stored contiguously for CPU cache locality. Because length cannot change after creation, resizing requires allocating a new array via `Arrays.copyOf()`." },
        { term: "JVM Runtime Bounds Checking", detail: "Every `arr[i]` access verifies `0 <= i < arr.length` inside the JVM, throwing `ArrayIndexOutOfBoundsException` on invalid indices. This prevents C-style buffer overflows and silent memory corruption." },
        { term: "Default Zero Initialization", detail: "Newly allocated arrays are never filled with random stack garbage: numeric slots default to `0` or `0.0`, `boolean` to `false`, and object references to `null`. Always populate object array slots before dereferencing methods on them." },
        { term: "2D Matrices & Jagged Arrays", detail: "In Java, `int[][] grid` is an array of references to inner `int[]` row arrays. Rows can all share identical widths for rectangular matrices or vary independently as jagged triangular tables." },
        { term: "java.util.Arrays Utilities", detail: "`Arrays.toString()`, `Arrays.sort()`, `Arrays.binarySearch()`, `Arrays.fill()`, and `Arrays.copyOf()` provide battle-tested operations out of the box. Use `Arrays.deepToString()` and `Arrays.deepEquals()` for multi-dimensional arrays." },
        { term: "Array Equality Pitfall", detail: "Arrays do not override `Object.equals()`, so `a.equals(b)` compares memory addresses just like `==`. Always compare element contents using `Arrays.equals(a, b)`." },
      ],
      syntaxBlocks: [
        `// 1. 1D array creation, Arrays.sort, binarySearch, and copyOf
import java.util.Arrays;

public class ArrayBasics {
    public static void main(String[] args) {
        int[] scores = {88, 72, 95, 81};
        Arrays.sort(scores); // In-place sort -> [72, 81, 88, 95]
        int idx = Arrays.binarySearch(scores, 88);

        int[] expanded = Arrays.copyOf(scores, 6); // Pads with 0s
        System.out.println(Arrays.toString(expanded) + " idx=" + idx);
    }
}`,
        `// 2. 2D Matrix traversal & Arrays.deepToString
import java.util.Arrays;

public class MatrixDemo {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6}
        };
        int sum = 0;
        for (int[] row : matrix) {
            for (int cell : row) {
                sum += cell;
            }
        }
        System.out.println(Arrays.deepToString(matrix) + " sum=" + sum);
    }
}`,
        `// 3. Array equality check (Arrays.equals vs ==)
import java.util.Arrays;

public class ArrayCompare {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = {1, 2, 3};
        System.out.println(a == b);               // false
        System.out.println(Arrays.equals(a, b));  // true
    }
}`,
      ],
      examples:
        "Example 1 — Finding Min/Max in One Linear Pass:\nint[] temps = {24, 19, 31, 27};\nint max = temps[0];\nfor (int i = 1; i < temps.length; i++) {\n    if (temps[i] > max) max = temps[i];\n}\nSystem.out.println(\"Peak: \" + max);\n// Output: Peak: 31\n\nExample 2 — Binary Search Requires Sorted Array:\nint[] ids = {40, 10, 30, 20};\nArrays.sort(ids);\nSystem.out.println(Arrays.binarySearch(ids, 30));\n// Output: 2\n\nExample 3 — Defensive Array Copy:\nint[] orig = {5, 6};\nint[] clone = Arrays.copyOf(orig, orig.length);\nclone[0] = 99;\nSystem.out.println(orig[0] + \" vs \" + clone[0]);\n// Output: 5 vs 99",
      practicalDemo:
        "1. Allocate an `int[]` of 6 daily sales figures, sort it with `Arrays.sort()`, and print it using `Arrays.toString()`.\n2. Run `Arrays.binarySearch()` on the sorted array for both a present value and a missing value (observe the negative insertion-point encoding!).\n3. Build a `3x3` 2D identity matrix using nested `for` loops and print it with `Arrays.deepToString()`.\n4. Copy an array with `Arrays.copyOf()` and confirm `Arrays.equals(a, b)` returns `true` while `a == b` returns `false`.",
      realWorldUseCases:
        "Network I/O buffers (`byte[]`), image-processing pixel grids (`int[][]`), cryptography primitives, and internal backing stores of `ArrayList` and `HashMap` all depend on contiguous Java arrays for predictable cache-friendly throughput.",
      summary:
        "Java arrays provide fixed-length, bounds-checked contiguous storage with zero boxing overhead for primitives. Use `java.util.Arrays` (`toString`, `sort`, `binarySearch`, `copyOf`, `equals`) rather than raw `Object.equals` or manual printing.",
    },
    "Methods": {
      introduction:
        "Methods decompose Java classes into focused, testable operations with explicit parameter types and return contracts verified statically by `javac`. Mastering methods in Java requires understanding four core mechanics: how **method overloading** resolves at compile time, why Java is **strictly pass-by-value** even for object references, how **varargs** (`int...`) accept variable-length arguments cleanly, and how base-case guards protect recursive algorithms from stack exhaustion.\n\nClearing up the pass-by-value misconception early saves hours of subtle debugging: passing an `ArrayList` or domain object copies the *reference pointer* by value onto the callee's stack frame—so mutating fields through that pointer persists to the caller, whereas reassigning the parameter variable itself never affects the caller.",
      explanation:
        "### How It Works\nEvery method call pushes a new **stack frame** holding parameters and local variables onto the thread's call stack, returning control and popping the frame when `return` executes.\n\n- **Method Overloading Rules:** A class can define multiple methods sharing the same name (`log(String msg)` and `log(String msg, int code)`) as long as their parameter lists differ in **count, types, or order**. Return type alone *cannot* distinguish overloaded methods!\n- **Strict Pass-by-Value:** Primitives copy their numeric value into the parameter (`x = 99` never changes caller's `a`). Object variables store a reference (pointer); Java copies that pointer value—meaning `list.add(\"X\")` mutates the shared heap object, while `list = new ArrayList<>()` only rebinds the local parameter!\n- **Varargs (`Type... args`):** `static int sum(int... nums)` accepts 0 or more `int` arguments (or an `int[]`), compiled internally as an array. Varargs *must* be the final parameter in the signature.\n- **Recursion & Base Cases:** A recursive method calling itself must define an explicit base case (`if (n <= 1) return 1;`) and make measurable progress toward it, otherwise the JVM's finite call stack overflows with `StackOverflowError`.\n\n### Key Comparison / Rules\n- **Overloading vs Overriding:** Overloading happens in the *same* class (or subclass with new params) and resolves at **compile time**; overriding redefines an inherited signature and dispatches at **runtime**.\n- **Mutating Parameters vs Returning New Values:** Prefer returning computed values over mutating caller lists silently unless mutation is clearly documented (e.g., `Collections.sort(list)`).\n- **Iteration vs Deep Recursion:** Java does *not* guarantee tail-call optimization; for depths beyond a few thousand frames (e.g., linked lists of 100k nodes), convert recursion to an iterative `while` loop.\n\n### Common Mistakes & Fixes\n- **Overloading Only by Return Type:** Writing `int parse(String s)` and `double parse(String s)` fails to compile. Fix: Rename (`parseInt`, `parseDouble`) or change parameter types.\n- **Expecting `swap(a, b)` to Swap Caller Variables:** Reassigning `int tmp = a; a = b; b = tmp;` inside `swap` only swaps local stack copies. Fix: Swap elements inside an array/object or return a record.\n- **Missing Recursion Base Case:** Infinite recursion crashes with `StackOverflowError`. Fix: Write and test the base-case `if` guard on line 1.",
      concepts: [
        { term: "Method Overloading", detail: "Multiple methods in a class may share one name provided their parameter counts, types, or type orders differ. `javac` selects the most specific overload statically at compile time; differing solely by return type is illegal." },
        { term: "Strict Pass-by-Value", detail: "Java always copies the argument's value onto the callee's stack frame—whether it is a primitive number or an object reference pointer. Mutating an object through the copied reference is visible to the caller, but reassigning the parameter variable is not." },
        { term: "Varargs (Type... name)", detail: "A trailing `int... values` parameter accepts zero, one, or many arguments—or an existing array—and exposes them inside the method as an array. A method may declare at most one varargs parameter, and it must appear last." },
        { term: "Stack Frames & Scope", detail: "Each method invocation creates a private stack frame storing its local variables and parameters, isolated from other calls and threads. Variables declared inside a method vanish immediately when the frame pops on `return`." },
        { term: "Recursion & Base Cases", detail: "Recursive methods solve self-similar problems like tree traversals and divide-and-conquer sorting by reducing inputs toward a base case. Omitting or skipping the base case exhausts the JVM call stack with `StackOverflowError`." },
        { term: "Ambiguous Overload Resolution", detail: "Overloads involving autoboxing or widening (such as `foo(int, long)` vs `foo(long, int)` called with `(1, 2)`) cause a compile-time ambiguity error. Keeping overload parameter shapes distinct prevents confusing resolution failures." },
      ],
      syntaxBlocks: [
        `// 1. Method overloading & varargs (Type... must be last!)
public class MethodDesign {
    static double area(double radius) {
        return Math.PI * radius * radius;
    }

    static double area(double width, double height) {
        return width * height;
    }

    static int sumAll(String label, int... nums) {
        int total = 0;
        for (int n : nums) total += n;
        System.out.println(label + ": " + total);
        return total;
    }
}`,
        `// 2. Demonstrating strict pass-by-value on primitives & object references
import java.util.ArrayList;
import java.util.List;

public class PassByValueDemo {
    static void tryReassign(List<String> list) {
        list.add("Mutated");           // Visible to caller (same heap object)
        list = new ArrayList<>();      // Rebinds local copy ONLY!
        list.add("Lost");
    }

    public static void main(String[] args) {
        List<String> items = new ArrayList<>();
        tryReassign(items);
        System.out.println(items);     // [Mutated]
    }
}`,
        `// 3. Base-case guarded recursion (Binary Search)
public class RecursiveSearch {
    static int binarySearch(int[] arr, int target, int lo, int hi) {
        if (lo > hi) return -1; // Base case: empty range
        int mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return mid;
        return arr[mid] < target
            ? binarySearch(arr, target, mid + 1, hi)
            : binarySearch(arr, target, lo, mid - 1);
    }
}`,
      ],
      examples:
        "Example 1 — Overloaded Formatters:\nstatic String formatPrice(double p) { return \"$%.2f\".formatted(p); }\nstatic String formatPrice(double p, String sym) { return \"%s%.2f\".formatted(sym, p); }\nSystem.out.println(formatPrice(49.5) + \" | \" + formatPrice(49.5, \"EUR \"));\n// Output: $49.50 | EUR 49.50\n\nExample 2 — Varargs Flexibility:\nSystem.out.println(sumAll(\"Empty\"));\nSystem.out.println(sumAll(\"Three\", 10, 20, 30));\n// Output: Empty: 0\n//         Three: 60\n\nExample 3 — Recursive Factorial with Base Guard:\nstatic long factorial(int n) {\n    if (n < 0) throw new IllegalArgumentException(\"Negative input\");\n    if (n <= 1) return 1L;\n    return n * factorial(n - 1);\n}\n// Output (factorial(5)): 120",
      practicalDemo:
        "1. Write three overloaded `log()` methods: `log(String msg)`, `log(String level, String msg)`, and `log(String level, String... tags)`.\n2. Write a test proving `tryChange(int x)` leaves the caller's primitive untouched while `appendItem(List<String> list)` mutates the caller's list.\n3. Implement recursive `power(double base, int exp)` with `exp == 0` base case and negative-exponent handling.\n4. Implement recursive binary search using `lo + (hi - lo) / 2` to avoid integer overflow.",
      realWorldUseCases:
        "Java standard libraries like `String.valueOf(...)` and `Arrays.sort(...)` use method overloading heavily for clean API ergonomics, logging frameworks (`Logger.info(String, Object...)`) use varargs for structured parameters, and parsers/AST walkers rely on guarded recursion.",
      summary:
        "Java resolves overloaded methods at compile time by parameter signature, passes both primitives and object references strictly by value, accepts flexible trailing varargs (`Type...`), and enforces stack safety through explicit recursive base cases.",
    },
    "OOP": {
      introduction:
        "Object-Oriented Programming is the core paradigm of Java: every class models real domain entities such as `BankAccount`, `ShoppingCart`, or `Order` by uniting private internal state with cohesive public behavior. The cornerstone of maintainable OOP is **encapsulation**—hiding raw fields behind `private` access and exposing validated behavioral methods that enforce **domain invariants** across every state transition.\n\nWhen fields are exposed as `public`, any external caller can set `account.balance = -5000` or mutate internal lists directly while bypassing audit rules. By locking state behind `private` fields, validating inputs in constructors and mutators, returning defensive copies, and selecting `public`, `protected`, package-private, or `private` visibility carefully, Java classes guarantee valid state throughout their lifecycle.",
      explanation:
        "### How It Works\nA Java class defines fields (instance state) and methods (behavior). When you instantiate `new Order(...)`, the JVM allocates memory on the Heap and returns a reference. Encapsulation ensures external classes cannot corrupt internal invariants directly.\n\n- **4 Access Modifiers:**\n  - `private`: Visible *only* inside the declaring class (default choice for all mutable fields).\n  - *(package-private, no keyword)*: Visible only to classes inside the *same package* (great for internal helpers).\n  - `protected`: Visible in the same package *plus* subclasses in other packages.\n  - `public`: Visible everywhere.\n- **Getters, Setters & Behavioral Methods:** Avoid generating mindless setters for every field! If an account balance shouldn't be arbitrarily overwritten, omit `setBalance()` and expose `deposit(BigDecimal)` and `withdraw(BigDecimal)` that enforce business rules.\n- **Domain Invariants:** Check preconditions (non-blank names, positive quantities, `start <= end` date ranges) before mutating fields so an object can never enter an illegal state.\n\n### Key Comparison / Rules\n- **Rich Domain Behavior vs Anemic Getters/Setters:** Instead of pulling `order.getItems()`, looping externally, and calling `order.setTotal(...)`, put `order.addItem(item)` and `order.calculateTotal()` inside `Order`.\n- **Defensive Copying:** If a class stores a mutable `Date` or `List`, copy it in the constructor and return `List.copyOf(items)` from the getter so callers cannot mutate internal state behind your back.\n- **Cohesion:** Keep each class focused on one cohesive responsibility rather than creating 2,000-line 'God classes'.\n\n### Common Mistakes & Fixes\n- **Making Fields `public` for Convenience:** Breaks encapsulation and prevents future validation or thread-safety refactoring. Fix: Make fields `private`.\n- **Leaking Internal Mutable Collections:** Returning `return this.items;` directly lets callers call `order.getItems().clear()`! Fix: Return `List.copyOf(this.items)` or `Collections.unmodifiableList(...)`.\n- **Shadowing Fields Without `this.`:** Writing `name = name;` inside a setter assigns the parameter to itself while leaving `this.name` `null`! Fix: Always qualify `this.name = name;`.",
      concepts: [
        { term: "Private Encapsulation", detail: "Marking instance fields `private` hides internal representation details from outside callers. You can later refactor internal data structures (e.g., from `ArrayList` to `HashMap`) without breaking a single client class." },
        { term: "Domain Invariants", detail: "An invariant is a business rule that must always hold true for an object, such as `balance >= 0` or `quantity > 0`. Enforcing invariants inside constructors and mutator methods makes invalid object states impossible." },
        { term: "Access Modifier Spectrum", detail: "Java provides `private` (class-only), default package-private (same package), `protected` (package + subclasses), and `public` (global). Following the principle of least privilege minimizes coupling across modules." },
        { term: "Behavioral Methods vs Blind Setters", detail: "Exposing `setStatus()` or `setBalance()` indiscriminately turns classes into dumb data bags. Modeling real domain verbs (`approve()`, `deposit()`, `cancel()`) keeps business rules and state transitions cohesive." },
        { term: "Defensive Copying", detail: "Passing or returning mutable lists or arrays directly allows external code to alter an object's private state silently. Copying incoming collections (`List.copyOf(...)`) preserves strict encapsulation." },
        { term: "this Reference Qualifier", detail: "`this` refers to the current executing instance inside any non-static method or constructor. It disambiguates instance fields from identically named parameters (`this.id = id`) and enables fluent chaining." },
      ],
      syntaxBlocks: [
        `// 1. Encapsulated domain class enforcing invariants & defensive copies
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class ShoppingCart {
    private final String customerId;
    private final List<String> items = new ArrayList<>();
    private BigDecimal total = BigDecimal.ZERO;

    public ShoppingCart(String customerId) {
        if (customerId == null || customerId.isBlank()) {
            throw new IllegalArgumentException("Customer ID required");
        }
        this.customerId = customerId;
    }

    public void addItem(String sku, BigDecimal price) {
        if (price.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Price must be positive");
        }
        items.add(sku);
        total = total.add(price);
    }

    public List<String> getItems() { return List.copyOf(items); }
    public BigDecimal getTotal() { return total; }
}`,
        `// 2. Access modifiers across package boundaries
package com.vinix.auth;

public class SessionToken {
    private String secretHash;       // Only SessionToken sees this
    String issuerNode;               // Package-private: com.vinix.auth only
    protected long expiresAtEpoch;   // Package + subclasses
    public String getTokenId() { return issuerNode; }
}`,
        `// 3. Domain behavior method instead of raw setter
public class Ticket {
    private String status = "OPEN";

    public void resolve(String resolutionNote) {
        if ("CLOSED".equals(status)) {
            throw new IllegalStateException("Already closed");
        }
        if (resolutionNote == null || resolutionNote.isBlank()) {
            throw new IllegalArgumentException("Resolution note required");
        }
        this.status = "CLOSED";
    }
}`,
      ],
      examples:
        "Example 1 — Rejecting Invalid State at Construction:\n// new ShoppingCart(\"   \") -> throws IllegalArgumentException: Customer ID required\nShoppingCart cart = new ShoppingCart(\"CUST-42\");\ncart.addItem(\"KB-01\", new BigDecimal(\"49.99\"));\nSystem.out.println(cart.getTotal());\n// Output: 49.99\n\nExample 2 — Defensive Copy Protects Internal List:\nList<String> view = cart.getItems();\n// view.add(\"HACK\") -> throws UnsupportedOperationException!\nSystem.out.println(cart.getItems());\n// Output: [KB-01]\n\nExample 3 — Preventing Double-Close State Violation:\nTicket t = new Ticket();\nt.resolve(\"Restarted worker\");\n// t.resolve(\"Again\") -> throws IllegalStateException: Already closed\n// Output: Enforced valid state transition",
      practicalDemo:
        "1. Build an encapsulated `Thermostat` class with a `private double celsius` field, validating `10.0 <= celsius <= 35.0` in both constructor and `setTargetTemperature()`.\n2. Replace a public `List<String> tags` field with `private final List<String> tags` and return `List.copyOf(tags)` from `getTags()`.\n3. Verify in `main()` that calling `.add(...)` on the returned list throws `UnsupportedOperationException`.\n4. Add a package-private helper class in the same package and confirm it cannot access `private` fields directly.",
      realWorldUseCases:
        "Domain-Driven Design (DDD) entities in Spring Boot and Jakarta EE enforce financial, inventory, and workflow invariants inside private-field domain objects so corrupt states can never be persisted to PostgreSQL.",
      summary:
        "Java OOP achieves safety through `private` fields, constructor/method invariant validation, defensive copying of mutable collections, and least-privilege access modifiers rather than exposing raw public data.",
    },
    "Constructors, Static and Final": {
      introduction:
        "Initializing objects reliably, sharing class-wide constants or counters, and locking references against accidental reassignment are governed in Java by three fundamental pillars: **constructors**, `static`, and `final`. Constructors guarantee every newly allocated instance begins in a validated state, while constructor chaining via `this(...)` funnels overloaded constructors through one canonical validation path without duplicating invariant checks.\n\nMeanwhile, `static` cleanly separates class-level members (shared once per loaded class in JVM Metaspace, including readable static factory methods like `Temperature.ofCelsius(25)`) from per-instance state, and `final` enforces single-assignment reference guarantees across variables, fields, non-overridable methods, and unextendable classes—forming the foundation of thread-safe Java design.",
      explanation:
        "### How It Works\nIf you write no constructors at all, `javac` synthesizes a no-argument default constructor. The moment you write *any* custom constructor, the compiler stops generating the default no-arg constructor.\n\n- **Constructor Chaining (`this(...)`):** Overloaded convenience constructors delegate to one canonical constructor via `this(...)` on the very first line, centralizing validation in a single place.\n- **`static` Members & Blocks:** A `static` field (`private static int nextId = 1;`) has one shared copy across all instances. A `static` method (`Math.max`, `User.of(...)`) has no `this` reference and therefore cannot access non-static instance fields directly.\n- **`final` Across Contexts:**\n  - `final` variable/field: Reference cannot be reassigned after initialization (`private final String id;`). Note: A `final List` reference *still* allows `list.add(...)`—`final` freezes the reference, not the object's contents!\n  - `final` method: Subclasses cannot `@Override` it.\n  - `final` class (like `String`, `Integer`): Cannot be extended via `extends`.\n- **Constants (`public static final`):** Always `UPPER_SNAKE_CASE`, e.g., `public static final int MAX_RETRIES = 3;`.\n\n### Key Comparison / Rules\n- **`final` Reference vs Deep Immutability:** `final List<String> list = new ArrayList<>();` prevents `list = other;`, NOT `list.add(\"x\")`. True immutability requires `List.of(...)` or `List.copyOf(...)`.\n- **`static` Factory Methods (`of`, `from`) vs Constructors:** Static factories can have descriptive names (`Money.ofUsd(50)`), cache instances, or return subtypes.\n- **Initialization Order:** Static fields/blocks run once when the class loads -> instance initializers run -> constructor body runs.\n\n### Common Mistakes & Fixes\n- **Calling Instance Field from `static main`:** Writing `System.out.println(count);` inside `static main` fails with `non-static variable count cannot be referenced from a static context`. Fix: Create an instance `new App().count` or make `count` static if truly shared.\n- **`this(...)` Not on Line 1:** Placing any statement before `this(...)` inside a constructor fails compilation.\n- **Assuming `final` Makes Mutable Objects Immutable:** Storing `public final Date createdAt;` still lets callers call `createdAt.setTime(0)`! Fix: Use immutable `java.time.Instant` or `record` types.",
      concepts: [
        { term: "Constructor Chaining (this(...))", detail: "Calling `this(...)` as the first line of an overloaded constructor delegates to another constructor in the same class. This funnels all validation and field setup through one canonical constructor without code duplication." },
        { term: "Compiler Default Constructor Rule", detail: "`javac` inserts an implicit public no-arg constructor only when a class defines zero explicit constructors. Defining any parameterized constructor removes the implicit no-arg constructor unless you declare it yourself." },
        { term: "static Shared State & Factories", detail: "`static` fields and methods belong to the class metadata rather than individual heap instances, making them accessible via `ClassName.member`. Static methods lack a `this` pointer and cannot read instance fields directly." },
        { term: "final Reference Semantics", detail: "A `final` variable or field must be assigned exactly once—either at declaration or inside every constructor—and cannot be rebound afterward. It freezes the pointer itself, though mutable objects behind that pointer can still change internally." },
        { term: "final Methods & Classes", detail: "Marking a method `final` prevents subclasses from overriding critical invariants, while marking a class `final` prevents inheritance altogether. Core JDK types like `String` and `LocalDate` are `final` to guarantee immutability and security." },
        { term: "Constants (static final)", detail: "Class constants combine `public static final` with `UPPER_SNAKE_CASE` naming so one immutable value is shared across the JVM. Compile-time constant primitives and strings are even inlined into calling bytecode." },
      ],
      syntaxBlocks: [
        `// 1. Constructor chaining (this()), static counter, and final fields
public final class Invoice {
    public static final String CURRENCY = "USD";
    private static int sequence = 1000;

    private final int invoiceId;
    private final String client;
    private final double amount;

    public Invoice(String client) {
        this(client, 0.0); // Must be line 1!
    }

    public Invoice(String client, double amount) {
        if (amount < 0) throw new IllegalArgumentException("Negative amount");
        this.invoiceId = ++sequence;
        this.client = client;
        this.amount = amount;
    }

    public static int getIssuedCount() { return sequence - 1000; }
}`,
        `// 2. Static factory method pattern (descriptive naming)
public class Temperature {
    private final double celsius;
    private Temperature(double celsius) { this.celsius = celsius; }

    public static Temperature ofCelsius(double c) { return new Temperature(c); }
    public static Temperature ofFahrenheit(double f) {
        return new Temperature((f - 32.0) * 5.0 / 9.0);
    }
    public double celsius() { return celsius; }
}`,
        `// 3. Proving final freezes the reference, NOT mutable object contents
import java.util.ArrayList;
import java.util.List;

public class FinalNuance {
    public static void main(String[] args) {
        final List<String> mutable = new ArrayList<>();
        mutable.add("Allowed");     // Object mutated in place!
        // mutable = List.of("No"); // Compile error: cannot assign final var

        final List<String> trulyImmutable = List.of("Locked");
        System.out.println(mutable + " | " + trulyImmutable);
    }
}`,
      ],
      examples:
        "Example 1 — Auto-Incrementing Static Sequence:\nInvoice inv1 = new Invoice(\"Acme Corp\");\nInvoice inv2 = new Invoice(\"Vinix Labs\", 450.0);\nSystem.out.println(Invoice.getIssuedCount());\n// Output: 2\n\nExample 2 — Static Factory Clarity:\nTemperature boil = Temperature.ofFahrenheit(212);\nSystem.out.println(boil.celsius());\n// Output: 100.0\n\nExample 3 — Blank final Field Initialized in Constructor:\nclass IdCard { final String code; IdCard(String c) { this.code = c; } }\nSystem.out.println(new IdCard(\"EMP-7\").code);\n// Output: EMP-7",
      practicalDemo:
        "1. Write an `Employee` class with `private final int id`, a `private static int nextId = 1` generator, and two chained constructors using `this(...)`.\n2. Add a `public static final double MIN_WAGE = 15.0` constant and validate wages inside the canonical constructor.\n3. Replace a public constructor with two static factory methods (`Money.usd(amount)` and `Money.inr(amount)`).\n4. Test mutating a `final List<String> = new ArrayList<>()` vs `List.of(...)` to observe reference finality vs deep immutability.",
      realWorldUseCases:
        "The JDK's `java.time` (`LocalDate.of(...)`), `List.of(...)`, and Spring configuration constants rely on `final` classes, private constructors with `static` factories, and `static final` constants for thread-safe immutable APIs.",
      summary:
        "Chain constructors with `this(...)` to centralize invariants, use `static` for class-wide counters and readable factory methods, and apply `final` to lock references, prevent overriding, and anchor immutable designs.",
    },

    "Inheritance": {
      introduction:
        "Inheritance lets a Java subclass specialize an existing superclass via `extends`, inheriting its non-private fields and methods while refining behavior through method overriding and `super(...)` constructor chaining. Unlike C++, Java intentionally forbids multiple class inheritance (`class C extends A, B`) to eliminate the notorious 'diamond problem' of ambiguous inherited state—supporting single class inheritance alongside multiple `interface` implementations.\n\nAt runtime, Java achieves subtype polymorphism through **dynamic method dispatch**: holding an `Employee` or `Payment` reference variable pointing to a `Manager` or `CardPayment` heap object invokes the actual runtime subclass's overridden method automatically. Knowing when to use `extends` + `@Override` versus **composition** ('has-a') separates resilient object models from fragile hierarchies.",
      explanation:
        "### How It Works\nWhen you instantiate `new SavingsAccount(...)`, its constructor *must* invoke a parent constructor via `super(...)` on the very first line (if omitted, `javac` inserts `super()` automatically—which fails if the parent has no zero-arg constructor). Every class without an explicit `extends` clause implicitly inherits from `java.lang.Object`, gaining `toString()`, `equals()`, and `hashCode()`.\n\n- **`@Override` Compiler Safety:** Always annotate overridden methods with `@Override`. If you misspell the method name (`toStrng()`) or change a parameter type, `javac` immediately raises a compile error instead of silently creating a new unrelated method.\n- **Dynamic Method Dispatch:** Variable type (`Account acc`) determines *which methods are legal at compile time*; actual heap object type (`new CheckingAccount(...)`) determines *which implementation executes at runtime*.\n- **`instanceof` Pattern Matching (Java 16+):** Instead of verbose casting (`if (a instanceof Dog) { Dog d = (Dog) a; ... }`), write `if (a instanceof Dog d) { d.bark(); }`.\n- **Composition vs Inheritance:** Use `extends` strictly for genuine 'is-a' domain specializations that obey Liskov Substitution; use composition (`private final TaxCalculator taxCalc;`) when sharing pluggable behaviors.\n\n### Key Comparison / Rules\n- **`super(...)` vs `this(...)`:** Both must sit on constructor line 1, so a constructor can call one or the other, never both.\n- **Covariant Return Types:** An overriding method may return a *narrower* subtype than the parent's return type (e.g., parent returns `Account`, subclass returns `SavingsAccount`).\n- **Static Methods Are Hidden, Not Overridden:** Calling a `static` method resolves based on the *declared reference type* at compile time, never runtime polymorphism.\n\n### Common Mistakes & Fixes\n- **Omitting `@Override`:** A typo like `public boolean equals(User other)` instead of `equals(Object other)` compiles silently as an overload and breaks `HashSet`! Fix: Always put `@Override` on every override.\n- **Calling Overridable Methods Inside a Parent Constructor:** If `Parent()` invokes an overridable method before `Child` fields initialize, `Child` sees `null`/`0` uninitialized fields! Fix: Only call `private` or `final` helpers from constructors.\n- **Inheriting Just to Reuse Helper Methods (`class UserService extends DatabaseUtil`):** Couples unrelated domains. Fix: Inject `DatabaseUtil` via composition.",
      concepts: [
        { term: "Single Inheritance (extends)", detail: "A Java class can extend at most one parent class (`class Manager extends Employee`), avoiding state ambiguity across multiple parents. Every class ultimately roots at `java.lang.Object`." },
        { term: "Constructor Chaining with super()", detail: "Subclass constructors must initialize superclass state first by calling `super(...)` on line 1. If the superclass lacks a no-arg constructor, omitting an explicit `super(args)` causes a compile error." },
        { term: "@Override Annotation", detail: "`@Override` instructs `javac` to verify that the method signature matches an inherited superclass or interface method exactly. It catches parameter mismatches and typos (`toStrng`, wrong `equals` parameter) at compile time." },
        { term: "Dynamic Method Dispatch", detail: "At runtime, the JVM inspects the actual object's class on the Heap rather than the variable's declared reference type to pick which overridden method executes. This powers polymorphic collections like `List<Notification>`." },
        { term: "Pattern Matching instanceof (16+)", detail: "Java 16 introduced `if (shape instanceof Circle c)` to combine type testing and scoped variable binding in one clean check. It removes redundant manual `(Circle) shape` casts." },
        { term: "Composition Over Fragile Inheritance", detail: "Composition embeds collaborator objects as `private final` fields (`class Car { private final Engine engine; }`) instead of subclassing them. It allows swapping implementations at runtime and prevents tight coupling to parent internals." },
      ],
      syntaxBlocks: [
        `// 1. Subclassing, super(), and @Override compiler verification
public class Employee {
    private final String name;
    private final double baseSalary;

    public Employee(String name, double baseSalary) {
        this.name = name;
        this.baseSalary = baseSalary;
    }

    public double calculatePay() { return baseSalary; }
    public String getName() { return name; }
}

class Manager extends Employee {
    private final double bonus;

    public Manager(String name, double baseSalary, double bonus) {
        super(name, baseSalary); // Initializes parent fields first
        this.bonus = bonus;
    }

    @Override
    public double calculatePay() {
        return super.calculatePay() + bonus;
    }
}`,
        `// 2. Dynamic dispatch & Java 16+ pattern-matching instanceof
import java.util.List;

public class Payroll {
    public static void printSummary(List<Employee> staff) {
        for (Employee e : staff) {
            System.out.println(e.getName() + " -> $" + e.calculatePay());
            if (e instanceof Manager m) {
                System.out.println("  (Includes manager tier: " + m.getName() + ")");
            }
        }
    }
}`,
        `// 3. Composition ('has-a') instead of brittle inheritance
interface AuditLog { void record(String msg); }

class OrderProcessor {
    private final AuditLog auditLog; // Composition!

    public OrderProcessor(AuditLog auditLog) {
        this.auditLog = auditLog;
    }

    public void process(String orderId) {
        auditLog.record("Processed " + orderId);
    }
}`,
      ],
      examples:
        "Example 1 — Polymorphic Payroll Dispatch:\nList<Employee> team = List.of(\n    new Employee(\"Asha\", 70_000),\n    new Manager(\"Ravi\", 80_000, 15_000)\n);\ndouble total = 0;\nfor (Employee e : team) total += e.calculatePay();\nSystem.out.println(total);\n// Output: 165000.0\n\nExample 2 — Catching Wrong equals Signature with @Override:\nclass Point {\n    int x, y;\n    @Override public boolean equals(Object o) {\n        return (o instanceof Point p) && p.x == x && p.y == y;\n    }\n}\n// Output: Compiles cleanly and integrates safely with HashSet/List\n\nExample 3 — Compile-Time Type vs Runtime Type:\nEmployee emp = new Manager(\"Meera\", 90_000, 10_000);\nSystem.out.println(emp.calculatePay());\n// Output: 100000.0 (Manager's override runs dynamically)",
      practicalDemo:
        "1. Create a base `Shape` class with `color` and a `double area()` method, then subclass `Circle` and `Rectangle` using `super(color)` and `@Override`.\n2. Store mixed `Circle` and `Rectangle` objects inside a `List<Shape>` and compute total area polymorphically.\n3. Use Java 16+ `if (s instanceof Circle c)` to print radii only for circles without manual casting.\n4. Refactor a hypothetical `Logger` dependency into a composed `private final` field rather than subclassing `FileLogger`.",
      realWorldUseCases:
        "Spring Security filters, JPA entity inheritance strategies, and GUI component trees use `extends` + `@Override` for shared lifecycle hooks while favoring composition (constructor dependency injection) for service wiring.",
      summary:
        "Java supports single class inheritance via `extends` and `super()`, enforces safe overriding with `@Override`, and dispatches overridden methods dynamically at runtime. Prefer composition over inheritance whenever sharing orthogonal behavior.",
    },
    "Abstraction": {
      introduction:
        "Abstraction separates *what* a software component does from *how* it is implemented, enabling teams to program against stable contracts instead of concrete vendor classes. Java expresses abstraction through two complementary mechanisms: **abstract classes** (`abstract class`) for partial base implementations sharing constructors and internal state, and **interfaces** (`interface`) for pure capability contracts that any class—even across completely unrelated inheritance hierarchies—can implement simultaneously.\n\nSince Java 8, interfaces gained backward-compatible `default` and `static` helper methods alongside single-abstract-method **`@FunctionalInterface`** contracts, turning interfaces into the foundation for lambda expressions, the Streams API, dependency injection, and modern Spring Boot architecture.",
      explanation:
        "### How It Works\nAn **abstract class** cannot be instantiated with `new`; it may declare both concrete fields/methods *and* `abstract` methods lacking a body that non-abstract subclasses must implement. An **interface** defines a pure contract (`public abstract` methods by default, plus `public static final` constants), and a class can `implements` as many interfaces as needed (`class S3Store implements Storage, Closeable`).\n\n- **Abstract Class vs Interface:** Abstract classes hold constructors and mutable instance state (`protected String endpoint`); interfaces hold *no* instance state and support multiple inheritance of capabilities.\n- **Java 8+ `default` & `static` Interface Methods:** Interfaces can evolve without breaking existing implementations by supplying a `default` method body (e.g., `List.sort(...)`), or package factory helpers via `static` methods (`Comparator.comparing(...)`).\n- **`@FunctionalInterface`:** Any interface with **exactly one** abstract method (like `Predicate<T>`, `Function<T, R>`, `Comparator<T>`, or custom `DiscountRule`) can be implemented concisely with a lambda expression `x -> ...`. Annotating `@FunctionalInterface` makes `javac` enforce the single-method rule.\n- **Java 17+ `sealed` Hierarchies:** `public sealed interface Result permits Success, Failure` restricts which classes may implement an abstraction, enabling exhaustive `switch` checks.\n\n### Key Comparison / Rules\n- **Program to an Interface, Not an Implementation:** Declare parameters and fields as `List<String>` or `PaymentGateway`, not `ArrayList<String>` or `StripeGateway`, so tests can swap fakes/mocks effortlessly.\n- **Interface Conflict Resolution:** If a class implements two interfaces offering conflicting `default` methods with the same signature, `javac` forces the class to override it and disambiguate via `InterfaceA.super.method()`.\n- **When to Choose Abstract Class vs Interface:** Default to `interface` first; reach for `abstract class` only when multiple closely related classes share non-public fields or constructor initialization.\n\n### Common Mistakes & Fixes\n- **Attempting `new AbstractClass()` Directly:** Abstract types cannot be instantiated except via concrete subclasses or anonymous classes.\n- **Adding a Second Abstract Method to a `@FunctionalInterface`:** Breaks all caller lambdas! Fix: Keep only one abstract method (extra helpers must be `default` or `static`).\n- **Marker Interface Confusion:** Don't put unused methods into giant 'kitchen-sink' interfaces; split cohesive small interfaces (Interface Segregation Principle).",
      concepts: [
        { term: "Abstract Class (abstract)", detail: "An `abstract class` cannot be instantiated directly and serves as a shared partial blueprint containing constructors, fields, concrete helpers, and unimplemented `abstract` methods. Subclasses must implement all abstract methods or remain `abstract` themselves." },
        { term: "Multi-Implement Interfaces", detail: "A Java class can implement multiple interfaces (`implements Serializable, Comparable<User>`), gaining polymorphic contracts across unrelated hierarchies. Interfaces declare capabilities without tying a class to a single parent lineage." },
        { term: "Default & Static Interface Methods", detail: "Added in Java 8, `default` methods allow interfaces to add backward-compatible behavior without breaking existing implementers, while `static` methods provide clean utility factories directly on the interface type." },
        { term: "@FunctionalInterface", detail: "An interface with a single abstract method qualifies as a functional interface and acts as the target type for lambda expressions and method references. Adding `@FunctionalInterface` asks the compiler to guard against accidentally adding a second abstract method." },
        { term: "Programming to Interfaces", detail: "Typing variables and constructor dependencies as interfaces (`Map`, `Queue`, `Notifier`) decouples business logic from concrete storage or transport vendors. This makes unit testing with in-memory stubs trivial." },
        { term: "Sealed Types (Java 17+)", detail: "`sealed` classes and interfaces explicitly list allowed subtypes using `permits`, striking a balance between open extensibility and closed algebraic domain modeling. Combined with Java 21 pattern `switch`, compilers verify all cases exhaustively." },
      ],
      syntaxBlocks: [
        `// 1. Abstract class sharing state + constructor vs pure interface
abstract class ReportGenerator {
    protected final String title;
    protected ReportGenerator(String title) { this.title = title; }

    public final String generate() { // Template Method pattern!
        return "=== " + title + " ===\\n" + renderBody();
    }
    protected abstract String renderBody();
}

class SalesReport extends ReportGenerator {
    SalesReport() { super("Q4 Sales"); }
    @Override protected String renderBody() { return "Revenue: \$120,000"; }
}`,
        `// 2. Interface with default, static, and multiple implementation
interface Exportable {
    String toCsv();
    default String exportHeader() { return "CSV-V1\\n" + toCsv(); }
    static boolean isSupported(String fmt) { return "csv".equalsIgnoreCase(fmt); }
}

interface Auditable { String auditTag(); }

class InvoiceRow implements Exportable, Auditable {
    @Override public String toCsv() { return "INV-1,250.00"; }
    @Override public String auditTag() { return "AUDIT-INV-1"; }
}`,
        `// 3. @FunctionalInterface powering concise lambda strategies
@FunctionalInterface
interface PricingRule {
    double apply(double basePrice);

    default PricingRule andThenTax(double taxRate) {
        return p -> apply(p) * (1.0 + taxRate);
    }
}

public class StrategyDemo {
    public static void main(String[] args) {
        PricingRule vip = price -> price * 0.85;
        System.out.println(vip.andThenTax(0.18).apply(100.0));
    }
}`,
      ],
      examples:
        "Example 1 — Swapping Implementations Behind an Interface:\ninterface Cache { void put(String k, String v); String get(String k); }\nclass MapCache implements Cache {\n    private final java.util.Map<String, String> m = new java.util.HashMap<>();\n    public void put(String k, String v) { m.put(k, v); }\n    public String get(String k) { return m.get(k); }\n}\nCache c = new MapCache(); c.put(\"k\", \"v\");\nSystem.out.println(c.get(\"k\"));\n// Output: v\n\nExample 2 — Template Method in Abstract Class:\nReportGenerator r = new SalesReport();\nSystem.out.println(r.generate());\n// Output: === Q4 Sales ===\\nRevenue: $120,000\n\nExample 3 — @FunctionalInterface Lambda Dispatch:\nPricingRule flatOff = p -> Math.max(0, p - 20);\nSystem.out.println(flatOff.apply(75));\n// Output: 55.0",
      practicalDemo:
        "1. Define an `interface Notifier` with `void notifyUser(String user, String msg)` and a `default void notifyBatch(...)` method.\n2. Implement `EmailNotifier` and `SmsNotifier`, and test passing both into a `CheckoutService(Notifier notifier)` constructor.\n3. Define a `@FunctionalInterface DiscountPolicy` with `double apply(double amount)` and test two lambda policies (`10% off` and `\$25 flat off`).\n4. Create an `abstract class DataImporter` implementing the Template Method pattern (`open -> parse -> close`).",
      realWorldUseCases:
        "Spring Data JPA repositories (`JpaRepository`), JDBC drivers (`Connection`, `PreparedStatement`), and Java's Collections/Streams API (`List`, `Predicate`, `Comparator`) are built entirely on interface-driven abstraction and functional contracts.",
      summary:
        "Prefer small interfaces (with `default`, `static`, and `@FunctionalInterface` support) to decouple callers from concrete implementations, and reserve `abstract class` for tightly related subtypes sharing internal state and template workflows.",
    },
    "Exception Handling": {
      introduction:
        "Java builds reliability directly into its static type system through **checked** (`IOException`, `SQLException`) and **unchecked** (`RuntimeException`) exceptions—forcing developers to decide explicitly which external failures callers must recover from at compile time versus which represent contract violations or bugs. Combined with **`try-with-resources`**, Java guarantees that files, JDBC connections, and network sockets close deterministically in reverse order without verbose nested `finally` blocks.\n\nWriting clean, production-ready exception handling means catching narrow exception types rather than swallowing broad `Exception`, wrapping low-level technical errors into meaningful custom domain exceptions (`InsufficientFundsException`), and preserving causal stack traces via `(message, cause)` so production incidents are diagnosable immediately.",
      explanation:
        "### How It Works\nAll throwables inherit from `Throwable`, splitting into `Error` (JVM catastrophes like `OutOfMemoryError`—never catch!), **checked exceptions** (`Exception` subclasses other than `RuntimeException`, e.g., `IOException`, `SQLException`), and **unchecked exceptions** (`RuntimeException` subclasses like `IllegalArgumentException`, `NullPointerException`, `IllegalStateException`).\n\n- **Checked vs Unchecked Exceptions:** `javac` forces you to either `catch` a checked exception or declare `throws IOException` on the method signature. Unchecked (`RuntimeException`) exceptions do not require `throws` declarations and are preferred by modern frameworks like Spring for domain validation and unrecoverable DB errors.\n- **`try-with-resources` (`AutoCloseable`):** Any resource implementing `AutoCloseable` declared inside `try (var br = Files.newBufferedReader(p)) { ... }` closes automatically in reverse declaration order when the block exits—and preserves primary exceptions via suppressed exceptions if `.close()` also throws!\n- **Multi-Catch & Custom Exceptions:** Catch multiple unrelated types cleanly (`catch (IOException | SQLException e)`), and model domain failures with custom exceptions (`class InsufficientBalanceException extends RuntimeException`) carrying structured metadata.\n\n### Key Comparison / Rules\n- **Checked vs Unchecked in Modern Java:** Use checked exceptions sparingly for truly recoverable external I/O boundaries; use unchecked `RuntimeException` subclasses for domain rule violations and invalid arguments.\n- **Never Swallow Exceptions (`catch (Exception e) {}`):** Empty catch blocks hide corruption and make bugs invisible. Either recover cleanly, log + rethrow, or wrap with `throw new ServiceException(\"msg\", e)`.\n- **Catch Specific Before General:** Always place `FileNotFoundException` before `IOException`; otherwise `javac` rejects the unreachable subclass catch block.\n\n### Common Mistakes & Fixes\n- **Losing the Root Cause When Rethrowing:** Writing `throw new MyException(e.getMessage())` discards the original stack trace! Fix: Pass `e` as the second argument: `throw new MyException(\"Failed\", e)`.\n- **Manual `close()` Inside `finally`:** Leaks the first exception if `close()` also throws, and clutters code with null checks. Fix: Always use `try-with-resources`.\n- **Using Exceptions for Normal Control Flow:** Throwing exceptions inside loops to break or check existence is slow due to stack-trace capture. Fix: Check `map.containsKey(...)` or return `Optional`.",
      concepts: [
        { term: "Checked Exceptions", detail: "Subclasses of `Exception` outside `RuntimeException` (such as `IOException` and `InterruptedException`) are checked by `javac`. Callers must explicitly handle them with `try/catch` or propagate them via `throws`." },
        { term: "Unchecked (RuntimeException)", detail: "Exceptions extending `RuntimeException` (`IllegalArgumentException`, `IllegalStateException`, `NullPointerException`) represent contract violations or runtime failures without mandatory `throws` clutter. Modern Java domain libraries favor custom `RuntimeException` hierarchies." },
        { term: "try-with-resources (AutoCloseable)", detail: "Introduced in Java 7, `try (Resource r = ...)` automatically invokes `r.close()` at block exit in reverse acquisition order. It prevents file-handle and connection leaks even when exceptions occur inside the body." },
        { term: "Custom Domain Exceptions", detail: "Extending `RuntimeException` (or `Exception`) lets services throw expressive errors like `AccountLockedException` with domain fields like `accountId`. Keeping the `(String message, Throwable cause)` constructor preserves full causal tracebacks." },
        { term: "Multi-Catch Blocks", detail: "Java allows handling multiple disjoint exceptions with one handler using `catch (IOException | ParseException ex)`. The parameter `ex` is implicitly `final` inside a multi-catch block." },
        { term: "Exception Chaining & Suppressed Errors", detail: "Passing the original `cause` into `new DomainException(msg, cause)` links stack traces end-to-end via `getCause()`. Similarly, `try-with-resources` attaches cleanup errors from `.close()` as suppressed exceptions rather than hiding the primary failure." },
      ],
      syntaxBlocks: [
        `// 1. try-with-resources closing AutoCloseable automatically
import java.io.BufferedReader;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class SafeFileRead {
    public static String firstLine(Path path) throws IOException {
        try (BufferedReader reader = Files.newBufferedReader(path)) {
            return reader.readLine();
        } // reader.close() guaranteed here even on exception!
    }
}`,
        `// 2. Custom domain exception preserving cause & structured fields
class InsufficientFundsException extends RuntimeException {
    private final double shortfall;

    public InsufficientFundsException(String message, double shortfall) {
        super(message);
        this.shortfall = shortfall;
    }

    public InsufficientFundsException(String message, double shortfall, Throwable cause) {
        super(message, cause);
        this.shortfall = shortfall;
    }

    public double getShortfall() { return shortfall; }
}`,
        `// 3. Custom AutoCloseable resource & multi-catch handling
class AuditSession implements AutoCloseable {
    @Override public void close() { System.out.println("Session closed cleanly"); }
}

public class ExceptionFlow {
    public static void main(String[] args) {
        try (AuditSession session = new AuditSession()) {
            int val = Integer.parseInt("abc");
        } catch (NumberFormatException | IllegalStateException ex) {
            System.err.println("Validation failed: " + ex.getMessage());
        }
    }
}`,
      ],
      examples:
        "Example 1 — Throwing and Catching Custom Domain Exception:\nstatic void withdraw(double bal, double amt) {\n    if (amt > bal) throw new InsufficientFundsException(\"Low balance\", amt - bal);\n}\ntry {\n    withdraw(100, 150);\n} catch (InsufficientFundsException e) {\n    System.out.println(e.getMessage() + \" | Short by: \" + e.getShortfall());\n}\n// Output: Low balance | Short by: 50.0\n\nExample 2 — Exception Chaining Preserves Root Cause:\ntry {\n    Integer.parseInt(\"bad\");\n} catch (NumberFormatException nfe) {\n    IllegalArgumentException wrapped = new IllegalArgumentException(\"Bad port\", nfe);\n    System.out.println(wrapped.getCause().getClass().getSimpleName());\n}\n// Output: NumberFormatException\n\nExample 3 — AutoCloseable Ordering:\n// try (A a = new A(); B b = new B()) -> closes B first, then A!\n// Output: LIFO deterministic resource teardown",
      practicalDemo:
        "1. Create a custom `InvalidOrderException extends RuntimeException` with constructors for `(String msg)` and `(String msg, Throwable cause)`.\n2. Implement a `MockDbConnection implements AutoCloseable` whose `close()` prints `'Connection returned to pool'` and use it inside `try (var conn = new MockDbConnection())`.\n3. Intentionally throw an exception inside the `try` block and verify `close()` still executes before the `catch` handler.\n4. Parse user configuration strings with a multi-catch `catch (IOException | NumberFormatException e)` and wrap with causal chaining.",
      realWorldUseCases:
        "Spring Boot `@RestControllerAdvice` global exception handlers intercept custom `RuntimeException` hierarchies to return clean RFC-7807 JSON problem details, while JDBC `DataSource` connections rely strictly on `try-with-resources` to prevent connection pool exhaustion.",
      summary:
        "Use `try-with-resources` for all `AutoCloseable` resources, prefer unchecked custom domain exceptions for business rules, never swallow exceptions silently, and always preserve root causes via `(message, cause)` chaining.",
    },
    "Generics and Records": {
      introduction:
        "Before Java 5 introduced **Generics**, collections held raw `Object` references, forcing error-prone manual casts everywhere and crashing with `ClassCastException` only when wrong objects surfaced at runtime. Generics (`Box<T>`, `List<Order>`, `<T extends Comparable<T>>`) and bounded wildcards (`? extends T`, `? super T`) shift type safety to **compile time**, letting you build reusable containers and algorithms verified strictly by `javac`.\n\nPair Generics with **Java 17 `record` classes**, and Java's historic DTO boilerplate vanishes completely: a concise declaration like `public record UserDto(String id, String email) {}` automatically synthesizes `private final` fields, a canonical constructor (supporting compact validation blocks), accessor methods, `equals()`, `hashCode()`, and `toString()`.",
      explanation:
        "### How It Works\nJava implements Generics via **type erasure**: `javac` enforces type arguments `<String>` at compile time, inserts casts automatically in bytecode, and erases `T` to `Object` (or its upper bound) at runtime for backward compatibility. Because primitives cannot substitute for `T`, generic collections use wrapper types (`List<Integer>`).\n\n- **Generic Classes & Methods:** Declare type parameters on classes (`class ApiResponse<T>`) or standalone methods (`static <T extends Comparable<T>> T maxOf(T a, T b)`). Use the diamond operator `<>` (`new ArrayList<>()`) to avoid repeating types.\n- **Wildcards & PECS Principle:** Use `? extends T` (upper-bounded) when *reading/producing* `T` values (`List<? extends Number>`), and `? super T` (lower-bounded) when *writing/consuming* `T` values (`List<? super Integer>`). Remember **PECS: Producer Extends, Consumer Super**.\n- **Java 17+ `record` Classes:** Records are shallowly immutable transparent data carriers (`record Point(int x, int y)`). They cannot `extends` other classes (they implicitly extend `java.lang.Record`), cannot declare mutable instance fields, and support **compact constructors** (`public Point { if (x < 0) throw ...; }`) for validation without repeating `this.x = x;`!\n\n### Key Comparison / Rules\n- **`record` vs Traditional POJO Class:** Use `record` for immutable DTOs, API payloads, composite map keys, and value objects; use normal `class` for mutable JPA entities or stateful services.\n- **Invariant Generics (`List<Dog>` is NOT a `List<Animal>`):** Even though `Dog` extends `Animal`, `List<Dog>` cannot be passed to `List<Animal>` (otherwise someone could insert a `Cat`!). Use `List<? extends Animal>` for read-only traversal.\n- **Type Erasure Limitations:** You cannot write `new T()` or `instanceof List<String>` at runtime; pass `Class<T>` tokens when runtime reflection is needed.\n\n### Common Mistakes & Fixes\n- **Using Raw Types (`List items = new ArrayList()`):** Bypasses all compile-time safety and triggers `unchecked` warnings. Fix: Always parameterize (`List<String>`).\n- **Trying to Mutate a `record` Field or Put Mutable Lists Inside Uncopied:** Record accessors are `p.x()` (not `p.getX()`), and while fields are `final`, a `List` inside a record can still mutate unless defensively copied with `List.copyOf(items)` in the compact constructor!\n- **Confusing `extends` vs `super` Wildcards:** Calling `.add(...)` on `List<? extends Number>` fails compilation because the list might actually be `List<Double>`. Fix: Follow PECS.",
      concepts: [
        { term: "Compile-Time Generic Type Safety", detail: "Parameterizing classes and methods with type variables like `<T>` eliminates manual casting and turns potential runtime `ClassCastException` crashes into immediate `javac` compile errors. The diamond operator `<>` infers type arguments from the left-hand declaration." },
        { term: "Bounded Type Parameters", detail: "Writing `<T extends Number & Comparable<T>>` restricts `T` to types guaranteeing specific superclasses or interfaces. Note that Java uses `extends` for both classes and interfaces in generic bounds." },
        { term: "Wildcards & PECS Rule", detail: "Because `List<Integer>` is not a subtype of `List<Number>`, bounded wildcards enable variance: **Producer Extends** (`List<? extends Number>` to read safely) and **Consumer Super** (`List<? super Integer>` to write safely). Unbounded `List<?>` accepts any element type read-only as `Object`." },
        { term: "Type Erasure", detail: "The Java compiler verifies generic constraints at compile time and erases type parameters to their bounds (`Object` if unbounded) in `.class` bytecode. Consequently, runtime `new T()` and `obj instanceof List<String>` are disallowed." },
        { term: "Java 17 Immutable record", detail: "A `record` concisely declares an immutable data carrier with `private final` fields, canonical constructor, accessors (`user.name()`), `equals()`, `hashCode()`, and `toString()` synthesized automatically. Records eliminate hundreds of lines of error-prone POJO boilerplate." },
        { term: "Record Compact Constructors", detail: "Inside `public record Price(BigDecimal amount) { public Price { ... } }`, the compact constructor validates or normalizes parameters (like `List.copyOf(...)`) before `javac` automatically assigns every field. It keeps validation concise without duplicating `this.field = field` lines." },
      ],
      syntaxBlocks: [
        `// 1. Generic response wrapper & bounded generic method
public class ApiResult<T> {
    private final boolean ok;
    private final T data;

    public ApiResult(boolean ok, T data) { this.ok = ok; this.data = data; }
    public T getData() { return data; }

    public static <E extends Comparable<E>> E max(E a, E b) {
        return a.compareTo(b) >= 0 ? a : b;
    }
}`,
        `// 2. Wildcards following PECS (Producer Extends, Consumer Super)
import java.util.List;

public class WildcardDemo {
    static double sumNumbers(List<? extends Number> producer) {
        double sum = 0;
        for (Number n : producer) sum += n.doubleValue();
        return sum;
    }

    static void addDefaults(List<? super Integer> consumer) {
        consumer.add(10);
        consumer.add(20);
    }
}`,
        `// 3. Java 17 Record with compact validation & defensive copy
import java.util.List;

public record OrderSummary(String orderId, List<String> skus, double total) {
    public OrderSummary {
        if (orderId == null || orderId.isBlank()) {
            throw new IllegalArgumentException("orderId required");
        }
        if (total < 0) throw new IllegalArgumentException("total < 0");
        skus = List.copyOf(skus); // Guarantees deep immutability!
    }
}`,
      ],
      examples:
        "Example 1 — Automatic equals/hashCode/toString on Record:\nrecord Coordinate(int x, int y) {}\nCoordinate a = new Coordinate(3, 4);\nCoordinate b = new Coordinate(3, 4);\nSystem.out.println(a.equals(b) + \" | \" + a);\n// Output: true | Coordinate[x=3, y=4]\n\nExample 2 — Generic Max Across Any Comparable:\nSystem.out.println(ApiResult.max(\"Java\", \"Python\"));\nSystem.out.println(ApiResult.max(42, 99));\n// Output: Python\n//         99\n\nExample 3 — PECS Sum Accepting List<Integer> or List<Double>:\nSystem.out.println(WildcardDemo.sumNumbers(List.of(1, 2, 3)));\nSystem.out.println(WildcardDemo.sumNumbers(List.of(1.5, 2.5)));\n// Output: 6.0\n//         4.0",
      practicalDemo:
        "1. Create a generic `Pair<K, V>` record (`public record Pair<K, V>(K key, V value) {}`) and instantiate `Pair<String, Integer>`.\n2. Write a generic method `<T> List<T> filterNonNull(List<T> input)` returning only non-null elements.\n3. Implement a `sumAll(List<? extends Number> nums)` method and pass both `List<Integer>` and `List<Double>` to it.\n4. Add a compact constructor to `record EmailAddress(String value)` validating `.contains(\"@\")` and normalizing `.strip().toLowerCase()`.",
      realWorldUseCases:
        "Spring Boot 3 microservices use Java 17/21 `record` classes natively for REST request/response DTOs and Jackson JSON serialization, while libraries like Guava and Jackson use bounded generics and PECS wildcards throughout their APIs.",
      summary:
        "Generics provide compile-time type safety across reusable classes and methods (`PECS`: `? extends` to produce, `? super` to consume), while Java 17 `record` types replace mutable boilerplate DTOs with concise, immutable value carriers.",
    },
    "Collections": {
      introduction:
        "Java's Collections Framework (`java.util`) delivers battle-tested, generic data structures unified under clean interfaces: `List` (`ArrayList` vs `LinkedList`), `Set` (`HashSet`, `LinkedHashSet`, `TreeSet`), `Queue`/`Deque` (`ArrayDeque`), and `Map` (`HashMap`, `TreeMap`). Selecting the right concrete implementation directly determines memory overhead, CPU cache locality, lookup latency, and ordering guarantees across high-throughput services.\n\nCrucially, hash-based collections (`HashMap`, `HashSet`, `LinkedHashMap`) rely on a strict invariant contract between **`equals()` and `hashCode()`** alongside modern Java 8+ methods like `getOrDefault`, `computeIfAbsent`, and `merge`. Violating that contract causes silent 'lost key' bugs where an object inserted into a `HashMap` can never be retrieved again.",
      explanation:
        "### How It Works\n- **`List`: `ArrayList` vs `LinkedList`:** `ArrayList` wraps a resizable array giving $O(1)$ random access `get(i)` and amortized $O(1)$ trailing `add()`. `LinkedList` allocates doubly-linked node objects with $O(n)$ indexing and worse CPU cache locality—meaning `ArrayList` (or `ArrayDeque` for queues/stacks) beats `LinkedList` in nearly every workload!\n- **`Set`: `HashSet` vs `LinkedHashSet` vs `TreeSet`:** `HashSet` gives $O(1)$ lookup with arbitrary order; `LinkedHashSet` preserves insertion order; `TreeSet` maintains sorted order in $O(\\log n)$ using `Comparable` or a `Comparator`.\n- **`Map`: `HashMap` vs `LinkedHashMap` vs `TreeMap`:** `HashMap` maps keys to values in $O(1)$ average time (Java 8+ converts heavily collided buckets to balanced red-black trees for $O(\\log n)$ worst-case safety!). Use `map.getOrDefault(key, 0)`, `map.merge(word, 1, Integer::sum)`, and `map.computeIfAbsent(k, x -> new ArrayList<>())`.\n- **The `equals()` & `hashCode()` Contract:** If `a.equals(b)` is `true`, then `a.hashCode() == b.hashCode()` **MUST** be `true`! Overriding `equals()` without `hashCode()` strands equal keys in different hash buckets (Java `record`s auto-generate both correctly!).\n\n### Key Comparison / Rules\n- **Unmodifiable Factories (`List.of`, `Map.of`, `Set.of`):** Java 9+ factory methods return compact, unmodifiable collections that forbid `null` elements/keys and reject `.add()`/`.put()` with `UnsupportedOperationException`.\n- **Never Use Legacy `Vector`, `Hashtable`, or `Stack`:** All three synchronize every single method coarsely and are obsolete; use `ArrayList`, `HashMap`, and `ArrayDeque` (or `ConcurrentHashMap` for thread safety).\n- **Iterate Maps Efficiently with `entrySet()`:** Loop `for (var entry : map.entrySet())` rather than iterating `keySet()` and calling `map.get(k)` repeatedly.\n\n### Common Mistakes & Fixes\n- **Overriding `equals()` Without `hashCode()`:** Causes `new HashSet<>(List.of(k1)).contains(k2)` to return `false` even when `k1.equals(k2)` is `true`! Fix: Always override both via `Objects.hash(...)` or use a `record`.\n- **Mutating a Key After Putting It in a `HashMap`/`HashSet`:** Changes its `hashCode()`, making the entry unreachable! Fix: Use immutable keys (`String`, `Integer`, `UUID`, or `record`).\n- **Removing Items Inside `for-each`:** Throws `ConcurrentModificationException`. Fix: Use `list.removeIf(x -> x < 0)` or `Iterator.remove()`.",
      concepts: [
        { term: "ArrayList vs LinkedList & ArrayDeque", detail: "`ArrayList` provides fast $O(1)$ random index reads and compact contiguous storage, outperforming `LinkedList` almost universally. When you need FIFO queues or LIFO stacks, prefer `ArrayDeque` over `LinkedList` and legacy `Stack`." },
        { term: "HashSet, LinkedHashSet & TreeSet", detail: "`HashSet` deduplicates elements in $O(1)$ average time without ordering guarantees, while `LinkedHashSet` preserves insertion order. `TreeSet` keeps elements continuously sorted via `Comparable` or a `Comparator` in $O(\\log n)$ time." },
        { term: "HashMap Modern Methods", detail: "`HashMap` provides $O(1)$ key-value lookup and Java 8+ methods like `getOrDefault`, `putIfAbsent`, `computeIfAbsent`, and `merge` that replace verbose null checks. Iterating `entrySet()` retrieves keys and values in one pass." },
        { term: "equals() & hashCode() Contract", detail: "Two objects considered equal by `.equals()` must return identical `.hashCode()` integers so hash tables land both in the same bucket. Failing to override `hashCode()` alongside `equals()` breaks `HashMap` and `HashSet` lookups." },
        { term: "Immutable Collection Factories", detail: "`List.of(...)`, `Set.of(...)`, and `Map.of(...)` (Java 9+) construct compact immutable collections that reject `null` entries and mutations. Wrapping an existing list with `List.copyOf(list)` prevents defensive-copy leaks." },
        { term: "Fail-Fast Iterators & removeIf", detail: "Collection iterators detect structural modifications during enhanced `for-each` loops and throw `ConcurrentModificationException`. Safe filtering uses `collection.removeIf(predicate)` or explicit `Iterator.remove()`." },
      ],
      syntaxBlocks: [
        `// 1. HashMap modern idioms: getOrDefault, computeIfAbsent, merge
import java.util.*;

public class MapIdioms {
    public static void main(String[] args) {
        Map<String, Integer> counts = new HashMap<>();
        for (String w : List.of("java", "spring", "java", "kafka")) {
            counts.merge(w, 1, Integer::sum); // Atomic tally in 1 line!
        }

        Map<String, List<String>> byRole = new HashMap<>();
        byRole.computeIfAbsent("admin", k -> new ArrayList<>()).add("Asha");

        int hit = counts.getOrDefault("redis", 0);
        System.out.println(counts + " | redis=" + hit);
    }
}`,
        `// 2. equals() & hashCode() contract (or simply use a record!)
import java.util.Objects;

final class BookKey {
    private final String isbn;
    BookKey(String isbn) { this.isbn = isbn; }

    @Override public boolean equals(Object o) {
        return (o instanceof BookKey bk) && Objects.equals(isbn, bk.isbn);
    }
    @Override public int hashCode() {
        return Objects.hash(isbn);
    }
}`,
        `// 3. TreeSet sorted ordering, ArrayDeque queue, and safe removeIf
import java.util.*;

public class SetAndQueue {
    public static void main(String[] args) {
        Set<String> sorted = new TreeSet<>(List.of("Zara", "Aarav", "Meera"));
        Deque<String> queue = new ArrayDeque<>();
        queue.offerLast("Job-1");
        queue.offerLast("Job-2");

        List<Integer> nums = new ArrayList<>(List.of(-2, 5, -1, 8));
        nums.removeIf(n -> n < 0); // Safe in-place removal!
        System.out.println(sorted + " | next=" + queue.pollFirst() + " | " + nums);
    }
}`,
      ],
      examples:
        "Example 1 — Word Frequency with Map.merge():\nMap<String, Integer> freq = new HashMap<>();\nfor (String tag : List.of(\"api\", \"db\", \"api\")) {\n    freq.merge(tag, 1, Integer::sum);\n}\nSystem.out.println(freq);\n// Output: {api=2, db=1}\n\nExample 2 — Deduplicating While Preserving Order:\nList<String> raw = List.of(\"B\", \"A\", \"B\", \"C\", \"A\");\nSet<String> uniqueOrdered = new LinkedHashSet<>(raw);\nSystem.out.println(uniqueOrdered);\n// Output: [B, A, C]\n\nExample 3 — Iterating entrySet Cleanly:\nMap<String, Integer> stock = Map.of(\"Laptop\", 4, \"Mouse\", 12);\nfor (var e : stock.entrySet()) {\n    System.out.println(e.getKey() + \" -> \" + e.getValue());\n}\n// Output: Laptop -> 4 (and Mouse -> 12)",
      practicalDemo:
        "1. Count word frequencies from a sentence array using `HashMap` and `map.merge(word, 1, Integer::sum)`.\n2. Group student names by department using `Map<String, List<String>>` and `computeIfAbsent`.\n3. Create a custom `EmployeeId` class (or `record`) and verify two equal keys map to the same entry in a `HashMap`.\n4. Remove negative numbers from a mutable `ArrayList<Integer>` safely using `list.removeIf(n -> n < 0)`.",
      realWorldUseCases:
        "In-memory caches and indexes rely on `HashMap` and `ConcurrentHashMap`, task schedulers and BFS graph algorithms use `ArrayDeque`, and sorted leaderboards or range queries use `TreeSet` and `TreeMap`.",
      summary:
        "Choose `ArrayList` for indexed lists, `ArrayDeque` for queues/stacks, `HashSet`/`TreeSet` for uniqueness, and `HashMap` (`merge`, `computeIfAbsent`) for $O(1)$ lookups—always preserving the `equals()` + `hashCode()` contract on keys.",
    },
    "File I/O and Serialization": {
      introduction:
        "Modern Java file handling centers on the **NIO.2** (`java.nio.file`) API introduced in Java 7 and streamlined in Java 11 around `Path` and `Files`. Replacing clunky `java.io.File` chains, `Path.of(\"data\", \"logs\", \"app.log\")` builds portable paths cleanly across Windows and Linux, while `Files` provides single-call helpers (`Files.readString`, `Files.writeString`) for small files alongside lazy `Stream<String>` and `BufferedReader` pipelines for massive datasets.\n\nCrucially, every reader, writer, or `Files.lines()` stream holds an OS file descriptor implementing `AutoCloseable` and must sit inside `try-with-resources` with explicit `StandardCharsets.UTF_8`—and while legacy `ObjectInputStream` binary serialization exists in the JDK, modern enterprise Java strictly avoids it due to security vulnerabilities, preferring JSON or CSV.",
      explanation:
        "### How It Works\n`Path` is an immutable representation of a filesystem path created via `Path.of(...)`. The `Files` utility class performs atomic operations against `Path` objects:\n\n- **Quick Helpers (Small Files):** `Files.writeString(path, text, StandardCharsets.UTF_8)` and `Files.readString(path)` (Java 11+) read/write entire config files in one call.\n- **Buffered Streaming (Large Files):** `try (BufferedReader br = Files.newBufferedReader(path, StandardCharsets.UTF_8))` reads lines efficiently through an internal buffer without exhausting heap RAM. Similarly, `try (Stream<String> lines = Files.lines(path))` streams lazily—and *must* be wrapped in `try-with-resources` because `Files.lines()` holds an open OS file handle!\n- **Directory & File Operations:** `Files.createDirectories(dir)`, `Files.exists(path)`, `Files.copy(src, dst, StandardCopyOption.REPLACE_EXISTING)`, and `Files.walk(root)` (also requires `try-with-resources`).\n- **Serialization Safety:** Java's built-in `Serializable` + `ObjectInputStream` allows arbitrary gadget-chain deserialization attacks on untrusted bytes. Production systems serialize DTOs/records to JSON (via Jackson `ObjectMapper`) or UTF-8 CSV instead.\n\n### Key Comparison / Rules\n- **`Files.readString()` vs `BufferedReader` / `Files.lines()`:** Use `readString()` only for small (<10 MB) files; use `BufferedReader` or `try (var s = Files.lines(path))` for large logs or exports.\n- **Always Pass `StandardCharsets.UTF_8`:** While Java 18+ defaulted file charset to UTF-8, Java 17 and earlier depended on OS locale (`windows-1252`). Passing `StandardCharsets.UTF_8` guarantees consistency.\n- **Close `Files.lines()` and `Files.walk()`:** Unlike in-memory `list.stream()`, NIO stream methods hold OS descriptors and leak file handles unless closed in `try-with-resources`.\n\n### Common Mistakes & Fixes\n- **Forgetting `try-with-resources` on `Files.lines(path)`:** Leaves file handles open on Windows, locking the file against deletion! Fix: `try (Stream<String> s = Files.lines(path)) { ... }`.\n- **Writing Without Creating Parent Folders:** `Files.writeString(Path.of(\"out/sub/a.txt\"), ...)` throws `NoSuchFileException` if `out/sub` doesn't exist. Fix: Call `Files.createDirectories(path.getParent())` first.\n- **Deserializing Untrusted Bytes with `ObjectInputStream`:** Major security vulnerability (CWE-502). Fix: Use JSON/Protobuf schemas.",
      concepts: [
        { term: "java.nio.file.Path & Files", detail: "`Path.of(...)` constructs OS-independent path objects cleanly without manual `/` or `\\\\` concatenation. The `Files` static utility provides atomic file reading, writing, copying, and directory creation." },
        { term: "Files.readString & writeString (11+)", detail: "Added in Java 11, `Files.readString(path)` and `Files.writeString(path, content)` handle opening, UTF-8 encoding, buffering, and closing in a single call. They are ideal for small JSON configs and templates." },
        { term: "BufferedReader & BufferedWriter", detail: "Wrapping file streams in `BufferedReader`/`BufferedWriter` batches tiny disk reads/writes into 8 KB chunks, delivering orders-of-magnitude faster I/O. Always declare them inside `try-with-resources`." },
        { term: "Lazy Files.lines() Stream Safety", detail: "`Files.lines(path)` lazily streams lines one by one so multi-gigabyte logs can be filtered without `OutOfMemoryError`. Because it backs onto an OS file descriptor, it must always sit inside `try-with-resources`." },
        { term: "Explicit StandardCharsets.UTF_8", detail: "Specifying `StandardCharsets.UTF_8` prevents mojibake character corruption when files move between Windows (`cp1252`) and Linux (`UTF-8`) environments. Java 11+ `Files` methods default to UTF-8, while legacy `FileReader` did not." },
        { term: "JSON/Text vs Java Serializable", detail: "Native Java binary serialization (`Serializable`) is brittle across class refactoring and poses severe remote-code-execution risks on untrusted payloads. Modern applications serialize `record` DTOs using UTF-8 JSON or CSV instead." },
      ],
      syntaxBlocks: [
        `// 1. NIO.2 Path creation, parent dirs, and Java 11+ readString/writeString
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;

public class NioQuickDemo {
    public static void main(String[] args) throws IOException {
        Path file = Path.of("build-out", "notes.txt");
        Files.createDirectories(file.getParent());

        Files.writeString(file, "Line 1\\nLine 2\\n", StandardCharsets.UTF_8);
        String content = Files.readString(file, StandardCharsets.UTF_8);
        System.out.println(content);
    }
}`,
        `// 2. Streaming large files safely with BufferedWriter & Files.lines()
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.stream.Stream;

public class StreamFileDemo {
    public static long countErrors(Path logPath) throws IOException {
        try (Stream<String> lines = Files.lines(logPath, StandardCharsets.UTF_8)) {
            return lines.filter(line -> line.contains("ERROR")).count();
        }
    }

    public static void appendLog(Path path, String entry) throws IOException {
        try (BufferedWriter bw = Files.newBufferedWriter(
                path, StandardCharsets.UTF_8,
                StandardOpenOption.CREATE, StandardOpenOption.APPEND)) {
            bw.write(entry);
            bw.newLine();
        }
    }
}`,
        `// 3. Scanning directories safely with Files.list() & try-with-resources
import java.io.IOException;
import java.nio.file.*;

public class DirScanner {
    public static void listJavaFiles(Path dir) throws IOException {
        try (var entries = Files.list(dir)) {
            entries.filter(p -> p.toString().endsWith(".java"))
                   .forEach(p -> System.out.println(p.getFileName()));
        }
    }
}`,
      ],
      examples:
        "Example 1 — Writing and Reading UTF-8 Text Safely:\nPath p = Path.of(\"greeting.txt\");\nFiles.writeString(p, \"Hello VINIX!\", StandardCharsets.UTF_8);\nSystem.out.println(Files.readString(p, StandardCharsets.UTF_8));\n// Output: Hello VINIX!\n\nExample 2 — Counting Non-Blank Lines lazily:\ntry (var lines = Files.lines(Path.of(\"greeting.txt\"))) {\n    long count = lines.filter(l -> !l.isBlank()).count();\n    System.out.println(\"Non-blank: \" + count);\n}\n// Output: Non-blank: 1\n\nExample 3 — Atomic File Copy with Overwrite:\nFiles.copy(Path.of(\"greeting.txt\"), Path.of(\"backup.txt\"), StandardCopyOption.REPLACE_EXISTING);\n// Output: backup.txt mirrors greeting.txt cleanly",
      practicalDemo:
        "1. Create a nested path `Path.of(\"data\", \"logs\", \"app.log\")` and ensure its parent folders exist via `Files.createDirectories(path.getParent())`.\n2. Append 5 timestamped log lines (2 containing `ERROR`) using `Files.newBufferedWriter` inside `try-with-resources`.\n3. Count `ERROR` lines using `try (var lines = Files.lines(path))` without loading the file into a `List`.\n4. Copy `app.log` to `app.log.bak` using `Files.copy(..., StandardCopyOption.REPLACE_EXISTING)`.",
      realWorldUseCases:
        "Batch ingestion services stream multi-gigabyte CSV/NDJSON exports via `BufferedReader` and `Files.lines()`, CLI tools store configuration under `Path.of(System.getProperty(\"user.home\"))`, and build plugins scan directory trees with `Files.walk()`.",
      summary:
        "Use `java.nio.file.Path` and `Files` with `StandardCharsets.UTF_8` for modern file I/O. Wrap `BufferedReader`, `BufferedWriter`, and `Files.lines()` in `try-with-resources`, and prefer JSON/CSV over legacy Java `Serializable`.",
    },
    "Streams and Lambda Expressions": {
      introduction:
        "Introduced in Java 8, **Lambda Expressions**, **Method References** (`Order::amount`), and the **Streams API** (`java.util.stream`) transformed Java from verbose imperative `for` loops into expressive, declarative data-processing pipelines. Instead of allocating temporary intermediate lists and mutating accumulator variables, a Stream lets you compose lazy transformations—`filter`, `map`, `flatMap`, `sorted`, `distinct`, and `Collectors.groupingBy`—that fuse cleanly and short-circuit on terminal operations like `findFirst` or `anyMatch`.\n\nPaired with **`Optional<T>`** for modeling potentially absent return values explicitly instead of returning bare `null`, Streams, method references, and `Optional` composition eliminate entire classes of `NullPointerException` and off-by-one loop bugs across modern Java backends.",
      explanation:
        "### How It Works\nA Stream is **not** a data structure storing elements; it is a lazy pipeline wrapping a source (`list.stream()`, `Arrays.stream(arr)`). A pipeline consists of:\n1. **Source** (`orders.stream()`)\n2. **Zero or more Intermediate Operations** (`filter`, `map`, `flatMap`, `sorted`, `distinct`, `limit`)—these are lazy and run *nothing* until a terminal operation triggers evaluation!\n3. **One Terminal Operation** (`toList()` [Java 16+], `collect(Collectors.groupingBy(...))`, `reduce`, `count`, `findFirst`, `anyMatch`)—which consumes the stream once and produces the final result.\n\n- **Lambdas & Method References:** Replace verbose `x -> x.toUpperCase()` with `String::toUpperCase`, `System.out::println`, or `Order::total` when the lambda simply forwards directly to a method.\n- **`Collectors` Aggregations:** `Collectors.groupingBy(Order::status)` partitions items into a `Map<Status, List<Order>>`; downstream collectors like `Collectors.summingDouble(...)` or `Collectors.counting()` compute aggregates per group in one pass.\n- **`Optional<T>` Null-Safety:** Return `Optional<User>` instead of `null` from lookup methods, then compose safely with `.map(...)`, `.orElse(...)`, or `.orElseThrow(...)`—never blindly call `.get()` without checking!\n\n### Key Comparison / Rules\n- **`.toList()` (Java 16+) vs `Collectors.toList()`:** `stream.toList()` is shorter and returns an **unmodifiable** list; use `Collectors.toCollection(ArrayList::new)` if you explicitly need a mutable list.\n- **Pure Stateless Lambdas:** Lambdas inside `map`/`filter` must *never* mutate external shared variables (especially dangerous if `.parallel()` is ever enabled).\n- **`Optional` Rules:** Use `Optional<T>` strictly as a method **return type**—never as a class field or method parameter.\n\n### Common Mistakes & Fixes\n- **Reusing a Consumed Stream:** Calling `s.count()` and then `s.toList()` on the same `Stream` variable throws `IllegalStateException: stream has already been operated upon or closed`. Fix: Call `.stream()` anew from the collection.\n- **Calling `optional.get()` Blindly:** Throws `NoSuchElementException` just like an NPE! Fix: Use `opt.orElse(defaultVal)`, `opt.orElseGet(supplier)`, or `opt.orElseThrow(...)`.\n- **Overusing `.parallelStream()` on Small Lists or Blocking I/O:** Parallel streams share the global `ForkJoinPool.commonPool()` and can starve web threads! Keep streams sequential unless benchmarking huge pure-CPU workloads.",
      concepts: [
        { term: "Lazy Stream Pipelines", detail: "Intermediate operations like `.filter()` and `.map()` build a declarative pipeline without touching elements until a terminal operation (`toList`, `count`, `findFirst`) runs. This enables short-circuiting—stopping as soon as `findFirst()` or `anyMatch()` succeeds." },
        { term: "Lambda & Method References", detail: "A lambda (`u -> u.isActive()`) implements a `@FunctionalInterface` concisely, while a method reference (`User::isActive`) removes even the parameter variable. Method references work for static methods, instance methods, and constructors (`ArrayList::new`)." },
        { term: "map vs flatMap", detail: "`map` transforms each element 1-to-1 (`Stream<Order>` -> `Stream<Customer>`), whereas `flatMap` flattens 1-to-many nested streams (`Stream<Order>` -> `Stream<LineItem>`). Whenever a mapping function returns a `List` or `Stream`, `flatMap` avoids `Stream<List<T>>`." },
        { term: "Collectors.groupingBy", detail: "`Collectors.groupingBy(classifier)` groups stream elements into a `Map<K, List<T>>` cleanly in one pass. Combining it with downstream collectors like `Collectors.counting()` or `Collectors.summingDouble()` builds rich analytics reports." },
        { term: "Java 16+ Stream.toList()", detail: "Calling `.toList()` terminates a stream directly into an unmodifiable `List` without importing `Collectors`. If callers need to mutate the resulting list afterward, use `Collectors.toCollection(ArrayList::new)`." },
        { term: "Optional<T> Null-Safe Return", detail: "`Optional<T>` forces callers to acknowledge that a search or lookup may yield no value instead of returning bare `null`. Composing `.filter()`, `.map()`, `.orElse()`, and `.orElseThrow()` keeps missing-value paths clean and readable." },
      ],
      syntaxBlocks: [
        `// 1. filter, map, sorted, method reference, and Java 16+ .toList()
import java.util.*;

record Tx(String id, String category, double amount) {}

public class StreamPipeline {
    public static void main(String[] args) {
        List<Tx> txs = List.of(
            new Tx("T1", "CLOUD", 120.0),
            new Tx("T2", "FOOD", 18.0),
            new Tx("T3", "CLOUD", 340.0)
        );

        List<String> highCloudIds = txs.stream()
            .filter(t -> "CLOUD".equals(t.category()) && t.amount() > 100)
            .sorted(Comparator.comparingDouble(Tx::amount).reversed())
            .map(Tx::id)
            .toList();
        System.out.println(highCloudIds); // [T3, T1]
    }
}`,
        `// 2. Collectors.groupingBy with downstream summingDouble
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class GroupingDemo {
    public static Map<String, Double> spendByCategory(List<Tx> txs) {
        return txs.stream().collect(Collectors.groupingBy(
            Tx::category,
            Collectors.summingDouble(Tx::amount)
        ));
    }
}`,
        `// 3. Optional<T> return & safe composition (never raw .get()!)
import java.util.List;
import java.util.Optional;

public class OptionalDemo {
    static Optional<Tx> findById(List<Tx> txs, String id) {
        return txs.stream().filter(t -> t.id().equals(id)).findFirst();
    }

    public static void main(String[] args) {
        List<Tx> txs = List.of(new Tx("T1", "CLOUD", 120.0));
        double amt = findById(txs, "T99")
            .map(Tx::amount)
            .orElse(0.0);
        System.out.println("Amount: " + amt);
    }
}`,
      ],
      examples:
        "Example 1 — Flattening Nested Lists with flatMap:\nList<List<String>> teams = List.of(List.of(\"Asha\", \"Ravi\"), List.of(\"Meera\"));\nList<String> everyone = teams.stream().flatMap(List::stream).toList();\nSystem.out.println(everyone);\n// Output: [Asha, Ravi, Meera]\n\nExample 2 — Grouping & Counting in One Pass:\nList<String> logs = List.of(\"INFO\", \"ERROR\", \"INFO\", \"WARN\", \"ERROR\");\nMap<String, Long> summary = logs.stream()\n    .collect(Collectors.groupingBy(s -> s, Collectors.counting()));\nSystem.out.println(summary);\n// Output: {WARN=1, ERROR=2, INFO=2}\n\nExample 3 — Optional orElseThrow:\nString id = Optional.of(\"ORD-5\").orElseThrow(() -> new IllegalStateException(\"Missing\"));\nSystem.out.println(id);\n// Output: ORD-5",
      practicalDemo:
        "1. Given a list of `Employee(name, dept, salary)` records, use `.stream()` + `.filter()` + `.sorted(Comparator.comparingDouble(...).reversed())` + `.map(Employee::name)` + `.toList()` to find the top earners.\n2. Compute average salary per department using `Collectors.groupingBy(Employee::dept, Collectors.averagingDouble(Employee::salary))`.\n3. Write `Optional<Employee> findTopPaid(List<Employee> list)` and consume it safely using `.map(...).orElse(\"None\")`.\n4. Flatten a `List<List<Integer>>` into a sorted distinct `List<Integer>` using `.flatMap(List::stream).distinct().sorted().toList()`.",
      realWorldUseCases:
        "Spring Data repositories return `Optional<T>` from `findById()`, microservice aggregation endpoints transform database entities into response DTOs using `.stream().map(...).toList()`, and analytics modules aggregate metrics via `Collectors.groupingBy`.",
      summary:
        "Streams and method references express collection transformations declaratively, `Collectors.groupingBy` handles multi-dimensional aggregation, and `Optional<T>` makes missing return values explicit and null-safe.",
    },
    "Advanced Java": {
      introduction:
        "Enterprise Java excels under high concurrency and strict automated quality gates. Rather than manually spawning raw `new Thread(...)` objects—which consume roughly 1 MB of native stack memory each and lack bounded lifecycle control—production Java schedules work onto bounded **`ExecutorService` thread pools** (auto-closed cleanly via Java 19+ `try-with-resources`), composes non-blocking asynchronous fan-outs with **`CompletableFuture`**, and leverages **Java 21 Virtual Threads** (`Executors.newVirtualThreadPerTaskExecutor()`) to scale I/O-bound workloads effortlessly.\n\nEqually essential in professional Java engineering is lock-free thread safety (`AtomicInteger`, `ConcurrentHashMap`) paired with automated verification via **JUnit 5** (`@Test`, `assertThrows`), ensuring concurrent and domain-critical logic stays regression-free across continuous deployments.",
      explanation:
        "### How It Works\n- **`ExecutorService` Thread Pools:** Create bounded pools via `Executors.newFixedThreadPool(n)` and submit `Callable<T>` tasks returning a `Future<T>`. Since Java 19+, `ExecutorService` implements `AutoCloseable`, letting `try (var pool = Executors.newFixedThreadPool(4))` await task completion and shut down cleanly!\n- **`CompletableFuture<T>` Pipelines:** Chains non-blocking async stages (`supplyAsync` -> `thenApply` -> `thenCombine` -> `exceptionally`) without blocking caller threads on `.get()` prematurely.\n- **Java 21 Virtual Threads:** Traditional platform threads map 1:1 to OS kernel threads. Virtual threads (`Thread.ofVirtual().start(...)` or `Executors.newVirtualThreadPerTaskExecutor()`) are ultra-lightweight JVM-managed threads that park cheaply during blocking network/DB calls—delivering massive concurrency with simple synchronous code!\n- **JUnit 5 (`@Test`, `@ParameterizedTest`, `assertThrows`):** Verifies edge cases, invariants, and exception contracts automatically during `mvn test` / `./gradlew test`.\n\n### Key Comparison / Rules\n- **Thread Pools vs Raw `new Thread()`:** Never spawn unbounded `new Thread()` per request in a server; always bound concurrency via `ExecutorService` or use Java 21 Virtual Threads for I/O.\n- **Platform Thread Pool vs Virtual Threads:** Use fixed platform thread pools for **CPU-bound** math/compression (sized near CPU cores); use **Virtual Threads** for **I/O-bound** HTTP, JDBC, and file tasks.\n- **Thread Safety Under Concurrency:** Share immutable objects (`record`), `ConcurrentHashMap`, or `AtomicInteger` across threads—never unsynchronized `HashMap` or plain `count++`.\n\n### Common Mistakes & Fixes\n- **Forgetting `executor.shutdown()`:** Non-daemon pool threads keep the JVM process alive forever after `main()` finishes! Fix: Use `try (var exec = Executors.newFixedThreadPool(4))` (Java 19+) or `shutdown()` in `finally`.\n- **Race Condition on `count++`:** `count++` is read-modify-write, not atomic! Fix: Use `AtomicInteger.incrementAndGet()`.\n- **Swallowing Exceptions Inside `CompletableFuture`:** Unhandled async failures hide inside `Future` until `.join()` or `.exceptionally(...)` is attached.",
      concepts: [
        { term: "ExecutorService & AutoCloseable", detail: "`ExecutorService` decouples task submission (`submit`, `invokeAll`) from thread creation and scheduling. In Java 19+, wrapping an `ExecutorService` in `try-with-resources` automatically initiates graceful shutdown and awaits running tasks." },
        { term: "CompletableFuture Composition", detail: "`CompletableFuture<T>` models an asynchronous computation stage that triggers callbacks (`thenApply`, `thenCompose`, `thenCombine`) upon completion. It lets services fan out parallel API calls and recover cleanly with `.exceptionally()`." },
        { term: "Java 21 Virtual Threads", detail: "Virtual threads are lightweight JVM-scheduled threads (Project Loom) requiring kilobytes instead of megabytes of memory. When a virtual thread blocks on socket or database I/O, the JVM unmounts it from its carrier OS thread so another virtual thread runs immediately." },
        { term: "AtomicInteger & ConcurrentHashMap", detail: "`AtomicInteger` uses lock-free CPU Compare-And-Swap (CAS) instructions for thread-safe counters, avoiding `synchronized` contention. `ConcurrentHashMap` allows safe concurrent reads and partitioned writes without locking the whole map." },
        { term: "Callable<T> vs Runnable", detail: "`Runnable.run()` returns `void` and cannot throw checked exceptions, whereas `Callable<T>.call()` returns a typed result `T` and may throw checked exceptions. Submitting `Callable` to an executor yields a `Future<T>` handle." },
        { term: "JUnit 5 Testing Patterns", detail: "JUnit 5 provides `@Test`, `@BeforeEach`, `@ParameterizedTest`, and `Assertions.assertThrows(...)` to validate both normal outputs and expected error paths. Running `mvn test` in CI guarantees every commit passes automated verification." },
      ],
      syntaxBlocks: [
        `// 1. Bounded ExecutorService with Java 19+ try-with-resources & AtomicInteger
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class PoolDemo {
    public static void main(String[] args) throws Exception {
        AtomicInteger processed = new AtomicInteger(0);
        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
            Future<String> res = pool.submit(() -> {
                int n = processed.incrementAndGet();
                return "Task #" + n + " on " + Thread.currentThread().getName();
            });
            System.out.println(res.get());
        } // Automatically calls shutdown() and awaits termination!
    }
}`,
        `// 2. CompletableFuture fan-out & Java 21 Virtual Threads
import java.util.concurrent.*;

public class AsyncDemo {
    public static void main(String[] args) {
        try (var vExec = Executors.newVirtualThreadPerTaskExecutor()) {
            var userFut = CompletableFuture.supplyAsync(() -> "Asha", vExec);
            var roleFut = CompletableFuture.supplyAsync(() -> "ADMIN", vExec);

            String combined = userFut
                .thenCombine(roleFut, (u, r) -> u + " [" + r + "]")
                .exceptionally(ex -> "Fallback: " + ex.getMessage())
                .join();
            System.out.println(combined);
        }
    }
}`,
        `// 3. JUnit 5 test class structure (src/test/java/.../CalculatorTest.java)
// import org.junit.jupiter.api.Test;
// import static org.junit.jupiter.api.Assertions.*;
//
// class BankRulesTest {
//     @Test
//     void rejectsNegativeDeposit() {
//         assertThrows(IllegalArgumentException.class, () -> {
//             if (-10 <= 0) throw new IllegalArgumentException("Must be > 0");
//         });
//     }
// }`,
      ],
      examples:
        "Example 1 — Thread-Safe Concurrent Counter:\nAtomicInteger hits = new AtomicInteger(0);\ntry (var pool = Executors.newFixedThreadPool(4)) {\n    for (int i = 0; i < 1000; i++) pool.submit(hits::incrementAndGet);\n}\nSystem.out.println(\"Exact count: \" + hits.get());\n// Output: Exact count: 1000\n\nExample 2 — CompletableFuture Recovery with exceptionally:\nString out = CompletableFuture.<String>supplyAsync(() -> {\n    throw new IllegalStateException(\"Timeout\");\n}).exceptionally(err -> \"Cached fallback\").join();\nSystem.out.println(out);\n// Output: Cached fallback\n\nExample 3 — Launching 10,000 Virtual Threads (Java 21):\ntry (var vt = Executors.newVirtualThreadPerTaskExecutor()) {\n    for (int i = 0; i < 10_000; i++) vt.submit(() -> 1 + 1);\n}\n// Output: Completes in milliseconds with minimal RAM overhead",
      practicalDemo:
        "1. Create a `try (var pool = Executors.newFixedThreadPool(4))` block submitting 20 tasks that increment an `AtomicInteger` and verify the final total is `20`.\n2. Compose two `CompletableFuture.supplyAsync` calls using `.thenCombine(...)` and `.exceptionally(...)`.\n3. On JDK 21+, launch tasks with `Executors.newVirtualThreadPerTaskExecutor()` and print `Thread.currentThread().isVirtual()`.\n4. Write a JUnit 5 test class verifying both valid outcomes (`assertEquals`) and expected exceptions (`assertThrows`).",
      realWorldUseCases:
        "High-concurrency Spring Boot 3.2+ and Helidon services enable Java 21 Virtual Threads (`spring.threads.virtual.enabled=true`) to serve tens of thousands of simultaneous database/HTTP requests, while orchestration layers aggregate parallel microservice calls via `CompletableFuture`.",
      summary:
        "Use `ExecutorService` inside `try-with-resources` instead of raw `Thread`s, compose non-blocking workflows with `CompletableFuture`, adopt Java 21 Virtual Threads for I/O concurrency, and protect critical paths with JUnit 5 tests.",
    },
    "Mini Project: Banking Management System": {
      introduction:
        "This capstone unites the full Java 17/21 curriculum into an enterprise-style **Banking Management System**: an `abstract` `BankAccount` hierarchy (`SavingsAccount` enforcing minimum reserves and `CheckingAccount` supporting bounded overdrafts), an $O(1)$ `HashMap<String, BankAccount>` ledger, custom domain exceptions, exact `BigDecimal` currency arithmetic, and **atomic inter-account transfers** backed by immutable Java 17 `Transaction` records.\n\nBy designing `BankService.transfer()` to validate accounts, reject self-transfers, and execute source withdrawal *before* crediting the destination, you preserve conservation of money even when business rules fail—practicing the exact defensive domain modeling, `Optional` lookup patterns, and invariant testing used in production financial ledgers.",
      explanation:
        "### How It Works\nThe system is structured around four collaborating components:\n\n- **Immutable Audit Record (`Transaction`):** A Java 17 `record Transaction(String id, String fromId, String toId, BigDecimal amount, Instant timestamp)` captures every movement cleanly.\n- **Custom Exceptions (`BankException`, `AccountNotFoundException`, `InsufficientFundsException`):** Extend `RuntimeException` so invalid transfers fail loudly with clear diagnostic context.\n- **Account Hierarchy (`abstract class BankAccount`):** Encapsulates `private final String accountId`, `private final String owner`, and `protected BigDecimal balance`, exposing validated `deposit`, abstract `withdraw` (enforcing minimum balance on `SavingsAccount` vs overdraft limit on `CheckingAccount`), and `getBalance`.\n- **Bank Ledger Service (`BankService`):** Stores accounts in `Map<String, BankAccount>` (`HashMap`) and history in `List<Transaction>`. `transfer(fromId, toId, amount)` validates `fromId != toId`, positive amount, withdraws from source *before* crediting destination (preserving conservation of money if `withdraw` throws!), and logs an immutable `Transaction`.\n\n### Key Comparison / Rules\n- **Exact `BigDecimal` Money:** Never represent balances as `double`; always use `BigDecimal` compared via `.compareTo(BigDecimal.ZERO) > 0` (never `.equals()`, which treats `10.0` != `10.00`!).\n- **Atomicity in `transfer()`:** Perform all checks and `from.withdraw(amount)` *before* `to.deposit(amount)`. If `withdraw` throws `InsufficientFundsException`, `to` is untouched!\n- **Deadlock Prevention (Concurrent Extension):** In multi-threaded transfers, lock accounts in deterministic `accountId` order to prevent AB-BA deadlocks.\n\n### Common Mistakes & Fixes\n- **Comparing `BigDecimal` with `.equals()`:** `new BigDecimal(\"0.00\").equals(BigDecimal.ZERO)` is `false`! Fix: Always use `amt.compareTo(BigDecimal.ZERO) <= 0`.\n- **Transferring to Self (`fromId.equals(toId)`):** Can create duplicate audit rows or subtle locking bugs. Fix: Guard `if (fromId.equals(toId)) throw new IllegalArgumentException(...)`.\n- **Exposing Mutable Ledger Collections:** Returning `return accounts;` lets callers delete accounts bypassing validation. Fix: Expose `Optional<BankAccount> findAccount(String id)` and `List.copyOf(transactions)`.",
      concepts: [
        { term: "Abstract Account Hierarchy", detail: "`BankAccount` centralizes common ID, owner, and positive-deposit invariants while delegating `withdraw(BigDecimal)` rules polymorphically to `SavingsAccount` and `CheckingAccount`. This keeps ledger code clean and extensible for new account types." },
        { term: "BigDecimal Ledger Precision", detail: "All balances and transfer amounts use `BigDecimal` with `.compareTo(...)` for numeric ordering so rounding drift never creates or destroys pennies. Input validation rejects zero or negative amounts up front." },
        { term: "HashMap O(1) Account Ledger", detail: "Indexing accounts in `Map<String, BankAccount>` provides $O(1)$ lookup by account ID during deposits, withdrawals, and transfers. Duplicate ID creation is rejected cleanly with `containsKey`." },
        { term: "Atomic Transfer Sequencing", detail: "Executing validation and `from.withdraw(amount)` before `to.deposit(amount)` ensures no funds appear in the destination account if the source withdrawal fails. Conservation of total system balance holds invariant across errors." },
        { term: "Java 17 Transaction Record", detail: "Storing completed movements in an immutable `record Transaction(...)` guarantees the audit trail cannot be tampered with after creation. `List.copyOf(history)` protects the ledger log from external mutation." },
        { term: "Custom Banking Exception Hierarchy", detail: "Dedicated `AccountNotFoundException` and `InsufficientFundsException` subclasses let API controllers and CLI menus handle each failure explicitly. Wrapping errors cleanly prevents silent balance corruption." },
      ],
      syntaxBlocks: [
        `// 1. Custom exceptions, Transaction record, and abstract BankAccount
import java.math.BigDecimal;
import java.time.Instant;

class BankException extends RuntimeException {
    BankException(String msg) { super(msg); }
}
class AccountNotFoundException extends BankException {
    AccountNotFoundException(String id) { super("Account not found: " + id); }
}
class InsufficientFundsException extends BankException {
    InsufficientFundsException(String id) { super("Insufficient funds on " + id); }
}

record Transaction(String fromId, String toId, BigDecimal amount, Instant at) {}

abstract class BankAccount {
    private final String accountId;
    private final String owner;
    protected BigDecimal balance;

    protected BankAccount(String accountId, String owner, BigDecimal initial) {
        if (initial.compareTo(BigDecimal.ZERO) < 0) throw new BankException("Negative initial");
        this.accountId = accountId;
        this.owner = owner;
        this.balance = initial;
    }

    public void deposit(BigDecimal amount) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) throw new BankException("Amount <= 0");
        balance = balance.add(amount);
    }

    public abstract void withdraw(BigDecimal amount);
    public String getAccountId() { return accountId; }
    public BigDecimal getBalance() { return balance; }
}`,
        `// 2. Concrete SavingsAccount & CheckingAccount subclasses
class SavingsAccount extends BankAccount {
    private static final BigDecimal MIN_BALANCE = new BigDecimal("100.00");

    SavingsAccount(String id, String owner, BigDecimal initial) {
        super(id, owner, initial);
    }

    @Override public void withdraw(BigDecimal amount) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) throw new BankException("Amount <= 0");
        if (balance.subtract(amount).compareTo(MIN_BALANCE) < 0) {
            throw new InsufficientFundsException(getAccountId());
        }
        balance = balance.subtract(amount);
    }
}

class CheckingAccount extends BankAccount {
    private final BigDecimal overdraftLimit;

    CheckingAccount(String id, String owner, BigDecimal initial, BigDecimal overdraft) {
        super(id, owner, initial);
        this.overdraftLimit = overdraft;
    }

    @Override public void withdraw(BigDecimal amount) {
        if (amount.compareTo(BigDecimal.ZERO) <= 0) throw new BankException("Amount <= 0");
        if (balance.add(overdraftLimit).compareTo(amount) < 0) {
            throw new InsufficientFundsException(getAccountId());
        }
        balance = balance.subtract(amount);
    }
}`,
        `// 3. BankService ledger with O(1) HashMap & atomic transfer
import java.util.*;

public class BankService {
    private final Map<String, BankAccount> ledger = new HashMap<>();
    private final List<Transaction> history = new ArrayList<>();

    public void openAccount(BankAccount account) {
        if (ledger.containsKey(account.getAccountId())) {
            throw new BankException("Duplicate ID: " + account.getAccountId());
        }
        ledger.put(account.getAccountId(), account);
    }

    public Transaction transfer(String fromId, String toId, BigDecimal amount) {
        if (fromId.equals(toId)) throw new BankException("Self-transfer disallowed");
        BankAccount from = Optional.ofNullable(ledger.get(fromId))
            .orElseThrow(() -> new AccountNotFoundException(fromId));
        BankAccount to = Optional.ofNullable(ledger.get(toId))
            .orElseThrow(() -> new AccountNotFoundException(toId));

        from.withdraw(amount); // Fails fast BEFORE crediting destination
        to.deposit(amount);
        Transaction tx = new Transaction(fromId, toId, amount, Instant.now());
        history.add(tx);
        return tx;
    }

    public List<Transaction> getHistory() { return List.copyOf(history); }
}`,
      ],
      examples:
        "Example 1 — Atomic Transfer Succeeding:\nBankService bank = new BankService();\nbank.openAccount(new SavingsAccount(\"SAV-1\", \"Asha\", new BigDecimal(\"500.00\")));\nbank.openAccount(new CheckingAccount(\"CHK-2\", \"Ravi\", new BigDecimal(\"100.00\"), new BigDecimal(\"200.00\")));\nbank.transfer(\"SAV-1\", \"CHK-2\", new BigDecimal(\"250.00\"));\n// Output: SAV-1=250.00, CHK-2=350.00, 1 Transaction logged\n\nExample 2 — Minimum Balance Guard Leaves Destination Unchanged:\ntry {\n    bank.transfer(\"SAV-1\", \"CHK-2\", new BigDecimal(\"200.00\")); // Would drop below 100.00!\n} catch (InsufficientFundsException ex) {\n    System.out.println(\"Blocked: \" + ex.getMessage());\n}\n// Output: Blocked: Insufficient funds on SAV-1 (CHK-2 stays 350.00!)\n\nExample 3 — Checking Overdraft Allowance:\nBankAccount chk = new CheckingAccount(\"CHK-3\", \"Meera\", new BigDecimal(\"50.00\"), new BigDecimal(\"150.00\"));\nchk.withdraw(new BigDecimal(\"175.00\"));\nSystem.out.println(chk.getBalance());\n// Output: -125.00",
      practicalDemo:
        "1. Assemble `BankException`, `Transaction`, `BankAccount`, `SavingsAccount`, `CheckingAccount`, and `BankService` into a cohesive `com.vinix.bank` package.\n2. Write a `Main` simulation opening 2 accounts, executing a valid transfer, and catching an `InsufficientFundsException` on an over-limit transfer.\n3. Verify total money across all accounts (`stream().map(BankAccount::getBalance).reduce(BigDecimal.ZERO, BigDecimal::add)`) stays conserved before and after both successful and failed transfers.\n4. Add JUnit 5 tests verifying `AccountNotFoundException`, self-transfer rejection, and immutable `getHistory()` protection.",
      realWorldUseCases:
        "Core banking engines, e-wallet ledgers, and payment settlement microservices combine `BigDecimal` precision, polymorphic account rules, atomic withdraw-then-credit orchestration, and append-only immutable transaction records.",
      summary:
        "The Banking Management System unifies Java OOP inheritance, `HashMap` indexing, `BigDecimal` accuracy, `record` audit logs, `Optional`, and custom exceptions into an atomic, invariant-safe financial ledger.",
    },
  },
};
