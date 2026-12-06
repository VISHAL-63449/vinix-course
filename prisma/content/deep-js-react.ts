import type { RichTopicContent } from "./web-frontend";

export const DEEP_JS_REACT: Record<string, Record<string, RichTopicContent>> = {
  "JavaScript": {
    "Introduction": {
      introduction:
        "JavaScript is the standardized programming language of the web browser and modern full-stack runtimes. Originally created in 1995 to add lightweight form validation and interactivity to static HTML pages, it has evolved under the ECMAScript (ES6+) specification into a multi-paradigm language supporting functional composition, asynchronous concurrency, and modular software architecture.\n\nEvery major browser embeds a dedicated JavaScript engine—such as Google Chrome's V8, Firefox's SpiderMonkey, or Safari's JavaScriptCore—that parses source text into an Abstract Syntax Tree (AST) and compiles hot code paths into native machine instructions using Just-In-Time (JIT) compilation. Learning how scripts load, execute, and communicate with the browser console gives you the mental model required to write fast, bug-free web applications.",
      explanation:
        "### How It Works\nWhen the browser encounters a `<script>` element during HTML parsing, its default behavior is to pause DOM construction, download the script over the network, and execute it immediately before resuming HTML parsing. Modern web engineering avoids render-blocking bottlenecks by placing `<script defer src=\"app.js\"></script>` inside `<head>`. With `defer`, the browser downloads the script in parallel while parsing HTML and guarantees execution in document order right before the `DOMContentLoaded` event fires.\n\nInside the engine (such as V8), JavaScript runs on a single main thread assisted by a Call Stack and Memory Heap:\n- **Parser & AST:** Converts characters into tokens and builds a syntax tree while catching early `SyntaxError` bugs before execution begins.\n- **Ignition Interpreter & TurboFan JIT:** V8 interprets bytecode immediately for fast startup, then profiles frequently executed functions ('hot paths') and compiles them into optimized machine code.\n- **Console Debugging API:** Beyond `console.log()`, engineers use `console.table()` for arrays of objects, `console.warn()` / `console.error()` for severity levels, and `console.time()` / `console.timeEnd()` to measure runtime performance.\n\n### Key Comparison / Rules\n- **Statements vs. Expressions:** An **expression** evaluates to a value (e.g., `2 + 3`, `user.name`, `isValid ? 'Yes' : 'No'`) and can sit on the right side of `=` or inside a template literal. A **statement** performs an action or control flow step (e.g., `if (...) {}`, `for (...) {}`, `let x = 10;`) and cannot be passed as a function argument.\n- **`defer` vs. `async`:** Use `defer` for application scripts that depend on the DOM or each other (preserves order). Use `async` only for independent third-party scripts like analytics that execute the instant download finishes.\n- **Strict Mode (`\"use strict\"`):** Opts into stricter parsing and error handling—preventing accidental global variables and turning silent assignment failures into explicit `TypeError` exceptions (ES Modules enable strict mode automatically).\n\n### Common Mistakes & Fixes\n- **Running DOM queries before HTML exists:** Placing `<script src=\"app.js\"></script>` in `<head>` without `defer` causes `document.querySelector()` to return `null`. Fix by adding the `defer` attribute or using `<script type=\"module\">` (which defers automatically).\n- **Treating statements as expressions:** Writing `const label = if (ok) { 'Pass' }` throws a `SyntaxError`. Fix by using the ternary expression `const label = ok ? 'Pass' : 'Fail'`.\n- **Leaving `console.log(obj)` traps:** Logging mutable objects directly can display later mutated state in DevTools due to lazy object inspection. Fix by logging snapshots via `console.log(structuredClone(obj))` or `JSON.stringify(obj)`.",
      concepts: [
        {
          term: "JavaScript Engine (V8)",
          detail: "A high-performance runtime component built into Chrome and Node.js that parses JavaScript into bytecode and applies Just-In-Time (JIT) compilation to hot functions. It manages the Call Stack for execution frames and the Memory Heap for object allocation and garbage collection.",
        },
        {
          term: "defer Attribute",
          detail: "An HTML script attribute that downloads external JavaScript in parallel with HTML parsing without blocking page rendering. Deferred scripts execute in exact source order after the HTML document is parsed and immediately before DOMContentLoaded.",
        },
        {
          term: "async Attribute",
          detail: "A non-blocking script loading attribute that downloads in the background and pauses HTML parsing as soon as the file arrives to run it immediately. Because execution order is non-deterministic, it should only be used for standalone scripts like analytics trackers.",
        },
        {
          term: "Expressions vs. Statements",
          detail: "Expressions are code units that produce a single value and can be nested inside function calls, array literals, or variable assignments. Statements are complete instructions that control execution flow or declare bindings without themselves evaluating to an assignable value.",
        },
        {
          term: "Console Debugging Suite",
          detail: "The browser DevTools console interface exposes structured diagnostics beyond console.log, including console.table for tabular data and console.group for collapsing noisy logs. Performance timers like console.time and console.error stack traces help isolate latency and runtime faults rapidly.",
        },
        {
          term: "Strict Mode",
          detail: "A restricted JavaScript execution variant activated with \"use strict\" or automatically inside ES Modules that converts silent mistakes into thrown errors. It forbids undeclared global assignments, duplicate parameter names, and unsafe octal syntax.",
        },
      ],
      syntaxBlocks: [
        `<!-- index.html: Non-blocking script loading with defer and ES Modules -->\n<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <title>JS Engine & Loading</title>\n  <!-- Preferred for classic scripts needing full DOM access -->\n  <script defer src="./scripts/app.js"></script>\n  <!-- ES Modules are deferred automatically and run in strict mode -->\n  <script type="module" src="./scripts/main.js"></script>\n</head>\n<body>\n  <h1 id="title">Dashboard</h1>\n</body>\n</html>`,
        `// Console Debugging Toolkit for Production Inspection\n"use strict";\n\nconst learners = [\n  { id: 1, name: "Aarav", score: 94 },\n  { id: 2, name: "Meera", score: 88 }\n];\n\nconsole.group("Cohort Diagnostics");\nconsole.table(learners);\nconsole.warn("Cache expires in 5 minutes");\nconsole.time("LoopBenchmark");\nlet total = 0;\nfor (let i = 0; i < 10000; i++) total += i;\nconsole.timeEnd("LoopBenchmark");\nconsole.groupEnd();`,
        `// Expressions (produce values) vs. Statements (perform actions)\nconst basePrice = 500;\nconst discount = 0.2;\n\n// Expression: evaluates to 400 and can be assigned or interpolated\nconst finalPrice = basePrice * (1 - discount);\nconst receipt = \`Total payable: ₹\${finalPrice}\`;\n\n// Statement: controls execution flow, cannot be assigned to a variable\nif (finalPrice < 450) {\n  console.log("Discount applied:", receipt);\n}`,
      ],
      examples:
        "Example 1 — Inspecting Deferred Execution Order:\n// head: <script defer src=\"first.js\"></script>\n// head: <script defer src=\"second.js\"></script>\nconsole.log(\"first.js ready:\", document.querySelector(\"#title\")?.textContent);\nconsole.log(\"second.js runs after first.js\");\n// Output: first.js ready: Dashboard\n// Output: second.js runs after first.js\n\nExample 2 — Profiling and Tabular Logging:\nconst metrics = [{ route: \"/home\", ms: 12 }, { route: \"/api\", ms: 84 }];\nconsole.table(metrics);\nconsole.assert(metrics[1].ms < 50, \"Slow API route detected:\", metrics[1].route);\n// Output: (table with index, route, ms)\n// Output: Assertion failed: Slow API route detected: /api\n\nExample 3 — Distinguishing Expressions Inside Template Literals:\nconst qty = 3;\nconst unit = 120;\nconst summary = `Order (\${qty} items): \${qty > 2 ? \"Bulk\" : \"Standard\"} = ₹\${qty * unit}`;\nconsole.log(summary);\n// Output: Order (3 items): Bulk = ₹360",
      practicalDemo:
        "1. Create an HTML file with `<h1 id=\"status\">Pending</h1>` and link `app.js` inside `<head>` using `<script defer src=\"app.js\"></script>`.\n2. Inside `app.js`, add `\"use strict\";`, select `#status`, and update its `textContent` to `\"Engine Ready\"`.\n3. Log a 3-item array of student objects using `console.table()` and wrap a 100,000-iteration arithmetic loop in `console.time(\"calc\")` / `console.timeEnd(\"calc\")`.\n4. Temporarily remove `defer` in DevTools or your editor to observe why `document.querySelector(\"#status\")` returns `null` when parsed prematurely, then restore `defer`.",
      realWorldUseCases:
        "Production web applications configure bundlers like Vite or Webpack to emit `<script type=\"module\">` or `<script defer>` tags so Largest Contentful Paint (LCP) is never delayed by script downloads. Engineering teams rely on structured `console` groups, timing benchmarks, and strict mode assertions during local debugging before stripping verbose logs in production builds.",
      summary:
        "JavaScript executes inside browser engines like V8 using a parser, interpreter, and JIT compiler on a single main thread. Always load DOM-dependent scripts with `defer` or `type=\"module\"`, distinguish value-producing expressions from flow-control statements, and leverage structured console methods to diagnose issues quickly.",
    },
    "Variables": {
      introduction:
        "Variables are named memory bindings that hold references to values—numbers, strings, objects, or functions—across the lifetime of a program. Modern JavaScript (ES6+) provides three declaration keywords: `const`, `let`, and the legacy `var`, each enforcing distinct rules for reassignment, scoping, and initialization behavior.\n\nUnderstanding how the JavaScript engine reserves memory during the creation phase before executing a single line of code explains both hoisting and the Temporal Dead Zone (TDZ). Choosing the strictest binding keyword by default eliminates whole classes of accidental mutation, loop closure bugs, and shadowed-variable defects.",
      explanation:
        "### How It Works\nEvery JavaScript execution context runs in two distinct passes: the **Creation (Compilation) Phase** and the **Execution Phase**. During creation, the engine scans the current scope for declarations and registers identifiers in the lexical environment. What happens next depends on the keyword you chose:\n- **`const` (Block-Scoped Constant Binding):** Must be initialized at declaration and cannot be reassigned to a new value (`x = 2` throws a `TypeError`). Crucial nuance: `const` locks the *variable binding*, not the internal contents of an object or array—properties inside a `const` object can still be mutated unless frozen.\n- **`let` (Block-Scoped Mutable Binding):** Scoped to the nearest `{ ... }` block (`if`, `for`, `while`, or standalone block). Can be declared without an initial value (defaults to `undefined`) and reassigned later.\n- **`var` (Function-Scoped Legacy Binding):** Ignores `{ ... }` block boundaries like `if` or `for`, leaking into the enclosing function or global `window` object. Moreover, `var` is initialized to `undefined` during the creation phase, causing subtle silent bugs when read before its line of assignment.\n\n### Key Comparison / Rules\n- **Temporal Dead Zone (TDZ):** Both `let` and `const` are hoisted conceptually (the scope knows the identifier exists), but they remain uninitialized from the start of their enclosing block until execution reaches their declaration line. Reading or assigning them inside the TDZ throws a `ReferenceError: Cannot access '...' before initialization`.\n- **Shadowing & Redeclaration:** `var` allows silent redeclaration in the same scope (`var a = 1; var a = 2;`), whereas `let` and `const` throw an immediate `SyntaxError` on duplicate declarations in the same block.\n- **Default Selection Rule:** Always start with `const` (roughly 90% of bindings). Switch to `let` only when you explicitly need reassignment (e.g., loop counters, accumulators, retry flags). Never use `var` in modern codebases.\n\n### Common Mistakes & Fixes\n- **Using `var` inside `for` loops with async callbacks:** `for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }` logs `3, 3, 3` because one shared function-scoped `i` exists. Fix by using `let i`, which creates a fresh per-iteration binding (`0, 1, 2`).\n- **Confusing `const` with deep immutability:** Expecting `const user = { role: 'guest' }; user.role = 'admin';` to throw an error—it succeeds because only the reference is constant. Fix by using `Object.freeze()` or immutable copy patterns when content immutability is required.\n- **Accessing `let`/`const` before initialization in a block:** Referencing a variable before its `let` line in an inner scope triggers a TDZ `ReferenceError` even if an outer variable shares that name.",
      concepts: [
        {
          term: "const Binding",
          detail: "Creates a block-scoped identifier whose reference cannot be reassigned after initialization. Objects and arrays assigned to a const variable remain internally mutable unless explicitly frozen or cloned.",
        },
        {
          term: "let Binding",
          detail: "Declares a mutable, block-scoped variable confined strictly to its enclosing curly braces. Unlike var, let prevents accidental same-scope redeclaration and creates fresh bindings on every loop iteration.",
        },
        {
          term: "var Legacy Scoping",
          detail: "Declares a function-scoped or globally attached variable that escapes if-blocks and loops. Because var initializes to undefined at creation time, accessing it early returns undefined instead of throwing a helpful error.",
        },
        {
          term: "Block Scope",
          detail: "A lexical boundary formed by any pair of curly braces such as if statements, for loops, or standalone blocks. Variables declared with let and const inside a block are inaccessible from outside that block.",
        },
        {
          term: "Hoisting",
          detail: "The engine behavior during the creation phase where declarations are registered in their enclosing scope before line-by-line execution starts. Function declarations are fully usable early, var defaults to undefined, and let/const remain uninitialized.",
        },
        {
          term: "Temporal Dead Zone (TDZ)",
          detail: "The execution span between entering a block scope and evaluating a let or const declaration statement. Any read or write attempt inside the TDZ throws a ReferenceError to prevent using uninitialized state.",
        },
      ],
      syntaxBlocks: [
        `// const vs let vs var Scope Boundaries\nfunction processOrder(isMember) {\n  const taxRate = 0.18; // Immutable binding\n  let discount = 0;     // Reassignable binding\n\n  if (isMember) {\n    const memberBonus = 50;\n    discount = 100;\n    var leakedFlag = true; // Escapes the if-block!\n    console.log("Bonus inside block:", memberBonus);\n  }\n\n  // console.log(memberBonus); // ReferenceError: block-scoped\n  console.log("Leaked var:", leakedFlag); // true (bad practice)\n  return { taxRate, discount };\n}`,
        `// Temporal Dead Zone (TDZ) & Hoisting Behavior\n{\n  // TDZ starts at the opening brace for 'apiKey'\n  // console.log(apiKey); // ReferenceError: Cannot access 'apiKey' before initialization\n\n  console.log(legacyToken); // undefined (var hoisted & initialized to undefined)\n  var legacyToken = "tok_123";\n\n  const apiKey = "key_live_99"; // TDZ ends here\n  console.log(apiKey); // "key_live_99"\n}`,
        `// const Reference Lock vs Object Mutation\nconst profile = { name: "Kiran", badges: ["JS"] };\n\n// Allowed: mutating internal object/array properties\nprofile.badges.push("React");\n\n// Forbidden: reassigning the binding itself\n// profile = { name: "Other" }; // TypeError: Assignment to constant variable\n\n// Per-iteration block binding in loops\nfor (let step = 1; step <= 3; step++) {\n  setTimeout(() => console.log("Step:", step), 10);\n}`,
      ],
      examples:
        "Example 1 — Fixing the Classic Loop Closure Trap:\nfor (var i = 0; i < 3; i++) { setTimeout(() => console.log(\"var:\", i), 0); }\nfor (let j = 0; j < 3; j++) { setTimeout(() => console.log(\"let:\", j), 0); }\n// Output: var: 3, var: 3, var: 3\n// Output: let: 0, let: 1, let: 2\n\nExample 2 — TDZ Shadowing Trap:\nconst rate = 10;\nfunction calc() {\n  // Inner 'let rate' creates a TDZ from the top of calc()!\n  // console.log(rate); // ReferenceError instead of reading outer 10\n  let rate = 20;\n  return rate;\n}\nconsole.log(calc());\n// Output: 20\n\nExample 3 — Constant Reference with Controlled Updates:\nconst cart = [\"Laptop\"];\ncart.push(\"Mouse\");\nconsole.log(cart);\n// Output: [\"Laptop\", \"Mouse\"]",
      practicalDemo:
        "1. Open a new `.js` file and declare `const APP_NAME = \"VINIX\";` and `let activeUsers = 0;`.\n2. Write an `if (true)` block that declares a `const secret = 42;` inside it and attempt to log `secret` outside the block to observe the `ReferenceError`.\n3. Test the TDZ by logging a `let price = 99;` variable one line before its declaration and read the exact error message in the console.\n4. Run two `for` loops with `setTimeout`: one using `var i` and one using `let j`, confirming why `let` preserves each step index.",
      realWorldUseCases:
        "Modern TypeScript and React codebases enforce `const`-by-default ESLint rules (`prefer-const`, `no-var`) so configuration constants, imported hooks, and state setters can never be accidentally overwritten. Understanding TDZ and block scoping also prevents subtle bugs when refactoring large event handlers or asynchronous loop pipelines.",
      summary:
        "Prefer `const` for all bindings that should not be reassigned, use `let` only for intentional reassignments, and eliminate `var` completely. Both `let` and `const` enforce strict block scoping and guard against premature access via the Temporal Dead Zone.",
    },
    "Data Types": {
      introduction:
        "Every value in JavaScript belongs to one of eight ECMAScript types: seven immutable **primitive** types (`string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, and `null`) and one mutable **reference** type (`object`, which encompasses plain objects, arrays, functions, dates, and maps). Knowing how primitives differ from objects in memory explains why copying a primitive creates an independent value while copying an object variable only duplicates a pointer.\n\nBecause JavaScript is dynamically typed, variables are not locked to one type at compile time—yet values themselves still carry strict runtime types. Mastering `typeof` quirks, truthy/falsy evaluation rules, and explicit type conversion lets you sanitize user inputs and API responses safely without falling prey to implicit coercion.",
      explanation:
        "### How It Works\nPrimitives store their actual data directly on the stack (or as immutable engine values) and are **copied by value**: reassigning a copy never affects the original. Objects live in the Memory Heap and are **copied by reference**: two variables pointing to the same object observe each other's property mutations.\n\nJavaScript's 7 primitives and 1 reference type break down cleanly:\n- **Numeric & Text Primitives:** `number` (64-bit IEEE-754 float covering integers, decimals, `NaN`, and `Infinity`), `bigint` (`9007199254740993n` for arbitrary-precision integers), and `string` (immutable UTF-16 character sequences).\n- **Logical & Empty Primitives:** `boolean` (`true`/`false`), `undefined` (variable declared or property missing with no assigned value), and `null` (intentional absence of any object value).\n- **Unique Identifier & Reference:** `symbol` (guaranteed-unique property key created via `Symbol('id')`) and `object` (key-value collections, `Array`, `Function`, `Date`, `RegExp`).\n\n### Key Comparison / Rules\n- **Famous `typeof` Quirks:** `typeof null` returns `\"object\"` (a historic 1995 bit-tag bug kept for backwards compatibility), `typeof []` returns `\"object\"`, and `typeof (() => {})` returns `\"function\"` (even though functions are callable objects). Always check `value === null` for null, `Array.isArray(value)` for arrays, and `Number.isNaN(value)` for `NaN`.\n- **Truthy vs. Falsy Values:** Exactly **7 values** coerce to `false` in boolean contexts (`if`, `while`, `!`): `false`, `0`, `-0`, `0n`, `\"\"` (empty string), `null`, `undefined`, and `NaN` (plus `document.all` in browsers). Every other value—including `\"0\"`, `\"false\"`, `[]`, and `{}`—is **truthy**!\n- **Explicit Type Conversion:** Prefer explicit constructors/methods (`Number(\"42\")`, `String(100)`, `Boolean(input)`, `Number.parseInt(\"42px\", 10)`) over implicit tricks (`+input`, `!!input`) for clarity and predictability.\n\n### Common Mistakes & Fixes\n- **Using `isNaN(\"hello\")` instead of `Number.isNaN()`:** Global `isNaN(\"hello\")` coerces `\"hello\"` to `NaN` and returns `true`. Fix by calling `Number.isNaN(val)`, which returns `true` only when `val` is actually the numeric `NaN` value.\n- **Assuming empty arrays/objects are falsy:** Writing `if (items)` when `items` is `[]` evaluates to `true`. Fix by explicitly checking `if (items.length > 0)`.\n- **Floating-point precision surprises:** `0.1 + 0.2 === 0.3` evaluates to `false` (`0.30000000000000004`). Fix by computing money in integer cents/paise or formatting final output with `.toFixed(2)`.",
      concepts: [
        {
          term: "7 Primitive Types",
          detail: "JavaScript defines string, number, bigint, boolean, undefined, symbol, and null as atomic, immutable values. Calling methods like \"abc\".toUpperCase() temporarily boxes the primitive without mutating the original string.",
        },
        {
          term: "Reference Types (Objects)",
          detail: "Plain objects, arrays, functions, and built-in classes like Date and Map are stored on the heap and passed by reference. Assigning an object to a second variable shares the underlying memory address rather than cloning its properties.",
        },
        {
          term: "typeof & Array.isArray Quirks",
          detail: "The typeof operator identifies most primitives accurately but famously returns \"object\" for both null and arrays. Reliable runtime type guards pair value === null with Array.isArray(value) and Number.isNaN(value).",
        },
        {
          term: "Truthy & Falsy Coercion",
          detail: "When evaluated in a conditional, only false, 0, -0, 0n, \"\", null, undefined, and NaN evaluate to false. Non-empty strings like \"0\" and empty containers like [] or {} always evaluate to true.",
        },
        {
          term: "null vs. undefined",
          detail: "undefined indicates an uninitialized binding, missing object key, or void function return generated by the engine. null is an explicit developer assignment signaling that a reference is intentionally empty.",
        },
        {
          term: "Explicit Conversion",
          detail: "Explicitly calling Number(), String(), Boolean(), or parseInt(str, 10) makes type transitions self-documenting and predictable. Note that Number(\"\") returns 0, whereas Number(\"abc\") returns NaN.",
        },
      ],
      syntaxBlocks: [
        `// Primitives (Value Copy) vs Objects (Reference Copy)\nlet a = 10;\nlet b = a;\nb = 99; // 'a' remains 10\n\nconst original = { score: 80 };\nconst alias = original;\nalias.score = 95; // Mutates 'original.score' too!\n\nconsole.log({ a, b, originalScore: original.score });`,
        `// Reliable Runtime Type Checking (Handling typeof Quirks)\nfunction inspectType(val) {\n  if (val === null) return "null";\n  if (Array.isArray(val)) return "array";\n  if (Number.isNaN(val)) return "NaN";\n  return typeof val;\n}\n\nconsole.log(inspectType(null));      // "null"\nconsole.log(inspectType([1, 2]));    // "array"\nconsole.log(inspectType(0 / 0));     // "NaN"\nconsole.log(inspectType(42n));       // "bigint"`,
        `// Explicit Conversions & Truthy/Falsy Pitfalls\nconst rawInput = "  42.5 ";\nconst parsed = Number(rawInput.trim()); // 42.5\nconst invalid = Number("42px");         // NaN\nconst intOnly = Number.parseInt("42px", 10); // 42\n\n// Empty containers are TRUTHY!\nconst errors = [];\nconsole.log(Boolean(errors));           // true\nconsole.log(errors.length > 0);         // false (correct check)`,
      ],
      examples:
        "Example 1 — Checking All Falsy vs. Tricky Truthy Values:\nconst samples = [0, \"\", null, undefined, NaN, \"0\", \"false\", [], {}];\nconst results = samples.map(v => Boolean(v));\nconsole.log(results);\n// Output: [false, false, false, false, false, true, true, true, true]\n\nExample 2 — Safe Integer Money Calculation (Avoiding Float Drift):\nconst itemCents = 1999;\nconst taxCents = Math.round(itemCents * 0.18);\nconsole.log(\"Total: ₹\" + ((itemCents + taxCents) / 100).toFixed(2));\n// Output: Total: ₹23.59\n\nExample 3 — Detecting NaN Safely:\nconsole.log(isNaN(\"vinix\"), Number.isNaN(\"vinix\"), Number.isNaN(Number(\"vinix\")));\n// Output: true false true",
      practicalDemo:
        "1. Write an `inspectValue(v)` helper that accurately distinguishes `null`, `array`, `NaN`, `bigint`, `symbol`, and standard `typeof` types.\n2. Test `0.1 + 0.2 === 0.3` in the console, then re-implement the check using integer cents (`10 + 20 === 30`).\n3. Parse form strings `\" 100 \"`, `\"0\"`, `\"\"`, and `\"12px\"` using `Number()`, `Number.parseInt(str, 10)`, and `Boolean()`, logging each result.\n4. Demonstrate reference sharing by mutating an object through a second variable, then observe how primitive reassignment stays isolated.",
      realWorldUseCases:
        "Form validation pipelines convert raw DOM `<input>` strings into numbers or booleans explicitly before sending JSON payloads to backend APIs. Type guards using `Array.isArray()`, `=== null`, and `Number.isNaN()` protect React UIs from crashing when third-party REST APIs return unexpected shapes or missing fields.",
      summary:
        "JavaScript separates 7 immutable primitive types from mutable heap-allocated objects. Guard against `typeof` quirks with `=== null`, `Array.isArray()`, and `Number.isNaN()`, remember that empty arrays and objects are truthy, and always prefer explicit conversions over implicit coercion.",
    },
    "Operators": {
      introduction:
        "Operators are the symbols and keywords that transform, compare, and combine values into expressions. While arithmetic (`+`, `-`, `*`, `/`, `%`, `**`) and assignment operators (`+=`, `=`) behave like traditional programming languages, JavaScript's equality, logical, and safe-navigation operators carry distinctive semantics that directly determine code reliability.\n\nModern ES2020+ JavaScript introduced Optional Chaining (`?.`) and Nullish Coalescing (`??`) specifically to cure decades of defensive boilerplate (`a && a.b && a.b.c`) and falsy-value bugs (`count || 10` overwriting `0`). Mastering these operators makes data-handling logic both concise and resilient.",
      explanation:
        "### How It Works\nOperators evaluate operands according to precedence and short-circuiting rules:\n- **Strict Equality (`===` / `!==`) vs. Loose Equality (`==` / `!=`):** Strict equality checks both value and type with zero coercion (`5 === \"5\"` is `false`). Loose equality runs a complex abstract coercion table (`\"\" == 0` is `true`, `null == undefined` is `true`, `[1] == 1` is `true`), creating notorious edge-case bugs.\n- **Logical Short-Circuiting (`&&` and `||`):** In JavaScript, `&&` and `||` do not merely return booleans—they return the **actual operand value** that decided the expression. `a && b` evaluates `a`; if `a` is falsy it stops and returns `a`, otherwise it returns `b`. `a || b` returns `a` if `a` is truthy, otherwise `b`.\n- **Ternary Operator (`cond ? exprIfTrue : exprIfFalse`):** A concise inline expression alternative to `if/else` when selecting between two values.\n- **Optional Chaining (`?.`) & Nullish Coalescing (`??`):** `obj?.nested?.prop` safely short-circuits to `undefined` if `obj` or `nested` is `null` or `undefined`, avoiding `TypeError: Cannot read properties of undefined`. `left ?? right` falls back to `right` **only** when `left` is `null` or `undefined`—preserving valid falsy values like `0`, `false`, and `\"\"`.\n\n### Key Comparison / Rules\n- **`||` vs. `??`:** Use `||` when *any* falsy value (`\"\"`, `0`, `false`) should trigger the default. Use `??` when `0`, `false`, or `\"\"` are legitimate user values and only missing (`null`/`undefined`) data needs a fallback.\n- **Nullish Assignment (`??=`):** `config.timeout ??= 3000` assigns `3000` only if `config.timeout` is `null` or `undefined`.\n- **Never chain `??` directly with `&&` or `||` without parentheses:** `(a || b) ?? c` is required; mixing them unparenthesized throws a `SyntaxError`.\n\n### Common Mistakes & Fixes\n- **Overwriting `0` with `||`:** `const pageSize = query.limit || 20;` resets `limit = 0` to `20`. Fix with `const pageSize = query.limit ?? 20;`.\n- **Using `==` in conditionals:** `if (input == false)` matches `\"\"` and `0` as well as `false`. Fix by strictly enforcing `===` and `!==` everywhere (with the lone occasional exception `val == null` to test both `null` and `undefined`).\n- **Deeply nested ternaries:** Stacking `a ? b ? c : d : e` hurts readability. Fix by limiting ternaries to one level or extracting a clean helper function with `if/return`.",
      concepts: [
        {
          term: "Strict Equality (===)",
          detail: "Compares two operands without performing implicit type conversion, returning true only when both runtime type and value match. Note that NaN === NaN is false and +0 === -0 is true, while objects compare by memory reference.",
        },
        {
          term: "Logical Short-Circuiting (&& / ||)",
          detail: "Evaluates the left operand first and skips evaluating the right operand whenever the overall outcome is already determined. Because they return the deciding operand rather than a pure boolean, they power guard clauses and fallback expressions.",
        },
        {
          term: "Ternary Conditional (?:)",
          detail: "JavaScript's only three-operand operator, evaluating a condition and returning one of two expressions inline. Unlike an if statement, it produces a value usable directly inside JSX, template strings, and return statements.",
        },
        {
          term: "Optional Chaining (?.)",
          detail: "Safely accesses nested object properties (user?.address?.city), bracket keys (arr?.[0]), or method calls (fn?.()) when an intermediate link may be null or undefined. If the target is nullish, evaluation stops immediately and returns undefined instead of throwing a TypeError.",
        },
        {
          term: "Nullish Coalescing (??)",
          detail: "Returns the right-hand fallback value strictly when the left-hand side is null or undefined. Unlike logical OR (||), it treats 0, false, NaN, and empty strings as valid defined values.",
        },
        {
          term: "Logical Assignment (??=, ||=)",
          detail: "Combines short-circuit checks with assignment so properties are only written when needed. For example, cache.items ??= [] initializes an array only if cache.items is currently null or undefined.",
        },
      ],
      syntaxBlocks: [
        `// Strict === vs Loose == Equality\nconsole.log(0 === false);      // false (different types)\nconsole.log(0 == false);       // true  (coercion hazard)\nconsole.log("5" === 5);        // false\nconsole.log(null === undefined); // false\n\n// Object comparison checks reference, not contents\nconsole.log({ id: 1 } === { id: 1 }); // false`,
        `// Optional Chaining (?.) + Nullish Coalescing (??)\nconst apiResponse = {\n  user: { name: "Diya", settings: { retries: 0, theme: "" } },\n  getRole: null\n};\n\nconst city = apiResponse.user?.address?.city ?? "Remote";\nconst retries = apiResponse.user?.settings?.retries ?? 3; // Preserves 0!\nconst role = apiResponse.getRole?.() ?? "Student";      // Safe optional call\n\nconsole.log({ city, retries, role });`,
        `// Ternary & Short-Circuit Value Selection\nconst isVerified = true;\nconst isAdmin = false;\n\nconst badge = isVerified ? "Verified" : "Unverified";\nconst accessLabel = isVerified && "Full Portal Access"; // "Full Portal Access"\nconst fallbackName = "" || "Anonymous";                 // "Anonymous"\n\n// Logical nullish assignment\nconst options = { timeout: 0 };\noptions.timeout ??= 5000; // Stays 0\noptions.baseUrl ??= "https://api.vinix.edu";`,
      ],
      examples:
        "Example 1 — Preserving Zero Scores with ?? vs ||:\nconst exam = { score: 0, nickname: \"\" };\nconsole.log(\"OR score:\", exam.score || 50, \"| Nullish score:\", exam.score ?? 50);\nconsole.log(\"OR nick:\", exam.nickname || \"Guest\", \"| Nullish nick:\", exam.nickname ?? \"Guest\");\n// Output: OR score: 50 | Nullish score: 0\n// Output: OR nick: Guest | Nullish nick: \n\nExample 2 — Guarding Deep API Payloads with ?.:\nconst payload = { meta: null };\nconst firstTag = payload?.data?.tags?.[0] ?? \"untagged\";\nconsole.log(firstTag);\n// Output: untagged\n\nExample 3 — Short-Circuit Execution & Ternary Pricing:\nconst isPro = true;\nconst price = isPro ? 0 : 499;\nisPro && console.log(\"Pro discount applied, price:\", price);\n// Output: Pro discount applied, price: 0",
      practicalDemo:
        "1. Create a mock `userPayload` object missing its `profile.social.github` chain and safely extract it using `?.` and `?? \"Not Linked\"`.\n2. Set `const retryCount = 0;` and compare `retryCount || 3` against `retryCount ?? 3` in the console.\n3. Write a one-line ternary expression assigning `statusColor` to `\"green\"` when `score >= 60` and `\"red\"` otherwise.\n4. Test `\"\" == 0`, `\"\" === 0`, and `null == undefined` vs `null === undefined` to verify why strict equality prevents silent coercion bugs.",
      realWorldUseCases:
        "Frontend apps rely on `?.` and `??` continuously when reading optional GraphQL or REST fields (`order?.shipping?.trackingCode ?? \"Pending\"`) without triggering runtime crashes. Feature flags and user settings routinely use `??=` to populate default timeouts or pagination limits only when unset.",
      summary:
        "Always default to strict equality (`===` and `!==`) to avoid coercion traps. Combine Optional Chaining (`?.`) with Nullish Coalescing (`??`) to safely traverse optional objects while preserving legitimate `0`, `false`, and `\"\"` values.",
    },
    "Control Statements": {
      introduction:
        "Control statements govern which branches of your program execute based on runtime conditions. Beyond basic `if` and `else`, structuring branching logic cleanly separates maintainable engineering code from fragile 'arrow-code' pyramids buried five levels of indentation deep.\n\nJavaScript supports `if / else if / else` chains, `switch` statements with explicit `break` boundaries, early guard clauses inside functions, and object/Map dispatch tables. Picking the right branching pattern makes business rules obvious at a glance and drastically lowers cyclomatic complexity.",
      explanation:
        "### How It Works\nJavaScript evaluates conditional expressions top-down and executes the first matching branch:\n- **`if / else if / else` Ladders:** Evaluates boolean or truthy/falsy conditions sequentially. Order matters: place the most specific condition first (e.g., `score >= 90` before `score >= 75`), because once a branch matches, all remaining `else if` blocks are skipped.\n- **Early Guard Clauses:** Inside functions, validate error or edge conditions first and `return` (or `throw`) immediately. Keeping the unhappy paths at the top leaves the happy path unindented and linear.\n- **`switch / case` Statements:** Compares a single expression against `case` values using **strict equality (`===`)**. Execution jumps to the matching `case` and continues downward until it hits a `break` or `return`—meaning omitting `break` causes intentional or accidental **fall-through** into subsequent cases.\n- **Pattern Dispatch (Lookup Tables):** Replacing repetitive 8-branch `if/else` or `switch` statements with an object literal or `Map` turns conditional logic into O(1) key lookup (`HANDLERS[action] ?? defaultHandler`).\n\n### Key Comparison / Rules\n- **`if/else` vs. `switch` vs. Lookup Table:** Use `if/else` for range comparisons (`age >= 18 && hasId`) or multi-variable conditions. Use `switch` when matching one variable against several discrete literals or grouping cases with shared logic. Use an object/Map lookup when mapping discrete keys directly to values or handler functions.\n- **Block Scoping inside `switch`:** All `case` clauses share one single `switch` block! Declaring `const msg = ...` in two separate `case` blocks throws a `SyntaxError` unless each case wraps its body in `{ ... }`.\n\n### Common Mistakes & Fixes\n- **Forgetting `break` in `switch`:** Execution silently runs the next `case` body too (fall-through bug). Fix by ending every non-empty case with `break` or `return`.\n- **Deeply nested `if` pyramids:** Nesting `if (user) { if (user.active) { if (user.paid) { ... } } }` makes code hard to read and test. Fix with inverted guard clauses (`if (!user) return; if (!user.active) return;`).\n- **Using `switch` for boolean ranges:** Writing `switch (score)` with `case score >= 90:` fails because `score` (a number) is strictly compared to `true`/`false`. Use `if/else if` for numeric ranges.",
      concepts: [
        {
          term: "if / else if Ladder",
          detail: "A sequential branching structure that tests conditions from top to bottom and executes at most one matching block. Ordering mutually exclusive ranges from tightest to broadest ensures lower thresholds never shadow higher ones.",
        },
        {
          term: "Early Guard Clauses",
          detail: "A defensive structuring pattern that handles invalid inputs, missing permissions, or edge cases at the top of a function using immediate return or throw statements. Eliminating unnecessary else blocks flattens nesting and keeps primary logic clear.",
        },
        {
          term: "switch / case Strict Matching",
          detail: "Matches a discriminant expression against case clauses using strict === equality without type coercion. Without a break or return statement at the end of a clause, execution falls straight through into the next case.",
        },
        {
          term: "Intentional Fall-Through",
          detail: "Stacking multiple empty case labels above a single shared code block so several values trigger identical behavior. Always add a brief comment when relying on fall-through between non-empty cases so reviewers know it is deliberate.",
        },
        {
          term: "Object / Map Pattern Dispatch",
          detail: "A declarative alternative to large switch blocks that maps string or symbol keys directly to result values or callback functions. It decouples branch registration from control flow and scales cleanly when adding new variants.",
        },
        {
          term: "Switch Case Block Scoping",
          detail: "Because a switch statement shares one lexical block across all cases, declaring identically named let or const variables in separate cases causes a SyntaxError. Wrapping individual case bodies in curly braces isolates their local declarations.",
        },
      ],
      syntaxBlocks: [
        `// Early Guard Clauses (Flat, Readable Happy Path)\nfunction publishArticle(user, article) {\n  if (!user) return { ok: false, error: "Authentication required" };\n  if (!user.isEditor) return { ok: false, error: "Insufficient role" };\n  if (!article?.title?.trim()) return { ok: false, error: "Title missing" };\n\n  return { ok: true, status: "PUBLISHED", title: article.title.trim() };\n}`,
        `// switch/case with Grouping & Explicit Block Scopes\nfunction getHttpCategory(status) {\n  switch (status) {\n    case 200:\n    case 201: {\n      const label = "Success";\n      return \`\${status} - \${label}\`;\n    }\n    case 401:\n    case 403:\n      return \`\${status} - Auth Error\`;\n    default:\n      return \`\${status} - Other\`;\n  }\n}`,
        `// Object Pattern Dispatch (Cleaner Alternative to Long Switches)\nconst ROLE_PERMISSIONS = {\n  admin: ["read", "write", "delete"],\n  editor: ["read", "write"],\n  viewer: ["read"]\n};\n\nfunction getPermissions(role) {\n  return ROLE_PERMISSIONS[role] ?? [];\n}`,
      ],
      examples:
        "Example 1 — Grading Ladder Ordered Correctly:\nfunction grade(score) {\n  if (score < 0 || score > 100) return \"Invalid\";\n  if (score >= 90) return \"A\";\n  if (score >= 75) return \"B\";\n  if (score >= 50) return \"C\";\n  return \"F\";\n}\nconsole.log(grade(92), grade(78), grade(40));\n// Output: A B F\n\nExample 2 — Intentional Fall-Through vs Missing Break Bug:\nlet role = \"editor\";\nlet access = \"\";\nswitch (role) {\n  case \"admin\":\n  case \"editor\":\n    access = \"dashboard\";\n    break;\n  default:\n    access = \"home\";\n}\nconsole.log(access);\n// Output: dashboard\n\nExample 3 — Action Dispatch Map for State Transitions:\nconst reducers = {\n  INC: (n) => n + 1,\n  DEC: (n) => n - 1,\n  RESET: () => 0\n};\nconst next = (reducers[\"INC\"] ?? ((n) => n))(5);\nconsole.log(next);\n// Output: 6",
      practicalDemo:
        "1. Refactor a 3-level nested `if (user) { if (user.verified) { if (cart.length) { ... } } }` function into a flat function using 3 early guard clauses.\n2. Write a `switch (command)` handler supporting `\"start\"`, `\"pause\"`, `\"resume\"`, and `default`, wrapping local variables in `{}` inside two cases.\n3. Replace a 5-branch shipping rate `if/else` chain with a `SHIPPING_RATES` lookup object plus `??` fallback.\n4. Test intentionally omitting `break` in one `case` to witness fall-through execution, then restore `break`.",
      realWorldUseCases:
        "Express/Next.js API route handlers use early guard clauses to return `401 Unauthorized` or `400 Bad Request` immediately before executing database queries. React reducers and event routers commonly replace sprawling `switch` blocks with object dispatch tables keyed by action type.",
      summary:
        "Use `if/else if` ladders for range checks, early guard clauses to keep functions flat, `switch` with explicit `break` statements for grouped discrete matches, and object/Map dispatch tables whenever mapping keys cleanly to values or handlers.",
    },
    "Loops": {
      introduction:
        "Loops automate repetitive operations—iterating through datasets, scanning grids, polling retry attempts, and transforming collections without duplicating code. JavaScript supplies classic counter loops (`for`, `while`, `do...while`) alongside modern iterable loops (`for...of`) and property-enumeration loops (`for...in`).\n\nKnowing how each loop behaves with arrays, strings, Maps, Sets, and plain objects prevents subtle off-by-one defects, accidental prototype property enumeration, and infinite loops. Coupled with `break`, `continue`, and loop labels, you gain fine-grained control over iteration efficiency.",
      explanation:
        "### How It Works\nDifferent loop constructs target different iteration models:\n- **`for (init; condition; update)`:** Best when you need explicit index access, reverse traversal (`i = arr.length - 1; i >= 0; i--`), or custom step sizes (`i += 2`).\n- **`while` vs. `do...while`:** `while (cond)` checks the condition *before* running the body (may run 0 times). `do { ... } while (cond)` executes the body at least once before evaluating the condition—ideal for menu prompts or retry-at-least-once loops.\n- **`for...of` (Iterable Values):** Walks any iterable protocol (`Array`, `String`, `Set`, `Map`, `NodeList`) directly yielding each **value** cleanly without index boilerplate, and supports `break`, `continue`, and `async/await`.\n- **`for...in` (Enumerable Property Keys):** Iterates over all enumerable string **keys** of an object—including inherited prototype keys unless guarded with `Object.hasOwn(obj, key)`!\n\n### Key Comparison / Rules\n- **`for...of` vs. `for...in`:** Use `for...of` for arrays, strings, Sets, and `Object.entries(obj)`. Never use `for...in` on arrays because it yields string indices (`\"0\"`, `\"1\"`) plus any custom attached properties in non-guaranteed order.\n- **`break` vs. `continue`:** `break` exits the innermost loop immediately; `continue` skips the rest of the current iteration and jumps to the next step. For breaking out of nested loops, label the outer loop (`outer: for (...)`) and call `break outer;`.\n- **Caching `.length` vs. Dynamic Mutation:** Modifying an array (e.g., `splice` or `push`) while looping forward over its indices causes skipped items or infinite loops; iterate backward or clone first.\n\n### Common Mistakes & Fixes\n- **Infinite `while` loop:** Forgetting to advance the state variable (`count++`) inside `while (count < 5)` freezes the browser tab. Always verify loop progress toward termination.\n- **Off-by-one boundary (`<= arr.length`):** Accessing `arr[arr.length]` yields `undefined`. Use `i < arr.length`.\n- **Using `forEach` when early exit is needed:** `Array.prototype.forEach` ignores `break` and `continue` (`return` only acts like `continue`). Use `for...of` whenever you need `break` or `await`.",
      concepts: [
        {
          term: "Classic for Loop",
          detail: "Combines initialization, continuation condition, and increment step in a single header. Ideal when index positions, step intervals other than one, or reverse iteration are required.",
        },
        {
          term: "while vs. do-while",
          detail: "A while loop tests its guard condition before every pass and skips execution entirely if initially false. A do-while loop guarantees at least one body execution before evaluating whether to repeat.",
        },
        {
          term: "for...of Iteration",
          detail: "Consumes JavaScript's iterable protocol to yield element values directly from arrays, strings, Maps, Sets, and DOM NodeLists. Unlike forEach, it natively supports break, continue, return, and await.",
        },
        {
          term: "for...in Enumeration",
          detail: "Walks enumerable string property names of an object, including inherited keys along the prototype chain. When used on plain objects, pair it with Object.hasOwn() or replace it with Object.keys() and for...of.",
        },
        {
          term: "break, continue & Labels",
          detail: "break terminates the enclosing loop completely, whereas continue bypasses remaining statements in the current cycle to start the next iteration. Naming an outer loop with a label lets nested logic break or continue across two loop layers cleanly.",
        },
        {
          term: "Nested Loops & Complexity",
          detail: "Placing one loop inside another multiplies iteration counts (often O(n * m) or O(n^2)), useful for 2D grids, matrices, or pairwise comparisons. For large datasets, replacing an inner search loop with a Set or Map drops lookup cost to O(1).",
        },
      ],
      syntaxBlocks: [
        `// for, while, and do-while in Practice\nconst scores = [70, 85, 92];\nfor (let i = 0; i < scores.length; i++) {\n  console.log(\`Index \${i}: \${scores[i]}\`);\n}\n\nlet attempts = 0;\nlet connected = false;\ndo {\n  attempts++;\n  connected = attempts === 2; // Simulates connecting on 2nd try\n} while (!connected && attempts < 3);`,
        `// for...of (Arrays/Iterables) vs for...in (Object Keys)\nconst tags = ["js", "react", "node"];\nfor (const tag of tags) {\n  if (tag === "node") break;\n  console.log("Tag:", tag);\n}\n\nconst config = { port: 3000, env: "prod" };\nfor (const key in config) {\n  if (Object.hasOwn(config, key)) {\n    console.log(key, "=>", config[key]);\n  }\n}`,
        `// Nested Loops with Labeled Break\nconst grid = [\n  [10, 20, 30],\n  [40, 99, 60]\n];\n\nsearchGrid: for (let r = 0; r < grid.length; r++) {\n  for (let c = 0; c < grid[r].length; c++) {\n    if (grid[r][c] === 99) {\n      console.log(\`Found 99 at row \${r}, col \${c}\`);\n      break searchGrid;\n    }\n  }\n}`,
      ],
      examples:
        "Example 1 — Skipping Invalid Entries with continue:\nconst inputs = [12, -5, 0, 18, -2];\nlet sum = 0;\nfor (const n of inputs) {\n  if (n <= 0) continue;\n  sum += n;\n}\nconsole.log(\"Positive sum:\", sum);\n// Output: Positive sum: 30\n\nExample 2 — Iterating Map Entries with for...of Destructuring:\nconst stock = new Map([[\"laptop\", 4], [\"mouse\", 0]]);\nfor (const [item, qty] of stock) {\n  console.log(\`\${item}: \${qty > 0 ? qty : \"Out\"}\`);\n}\n// Output: laptop: 4\n// Output: mouse: Out\n\nExample 3 — Generating Multiplication Coordinates with Nested Loops:\nconst pairs = [];\nfor (let i = 1; i <= 2; i++) {\n  for (let j = 1; j <= 2; j++) pairs.push(\`\${i}x\${j}=\${i * j}\`);\n}\nconsole.log(pairs.join(\", \"));\n// Output: 1x1=1, 1x2=2, 2x1=2, 2x2=4",
      practicalDemo:
        "1. Write a `for...of` loop over an array of user names that skips `\"admin\"` using `continue` and stops completely upon encountering `\"STOP\"` using `break`.\n2. Build a `do...while` retry counter that simulates a failing check twice before succeeding on attempt 3.\n3. Iterate over a 3x3 numeric matrix using nested `for` loops to locate the first negative value and exit both loops with a labeled `break`.\n4. Compare iterating an array with `for...in` vs `for...of` to verify why `for...in` produces string keys (`\"0\"`, `\"1\"`) instead of values.",
      realWorldUseCases:
        "Backend batch workers and paginated API fetchers use `while (nextCursor)` loops with `break` on empty pages or rate-limit thresholds. Game boards, spreadsheet calculators, and CSV/table exporters rely on nested loops over 2D arrays and `for...of` traversal over `NodeList` collections.",
      summary:
        "Choose `for...of` as your default iterable loop, reserve classic `for` for index math, use `do...while` when at least one execution is required, and avoid `for...in` on arrays. Combine `continue`, `break`, and loop labels to exit early and prevent wasted computation.",
    },
    "Functions": {
      introduction:
        "Functions are first-class citizens in JavaScript: they can be stored in variables, passed as arguments to other functions, returned as factory outputs, and attached to objects as methods. Mastering functions unlocks clean code reuse, functional composition, and asynchronous event callbacks.\n\nJavaScript provides multiple ways to author functions—declarations, expressions, and arrow functions—alongside ergonomic ES6 parameter features such as default values and rest parameters. Knowing how hoisting, `this` binding, and parameter signatures differ across these forms prevents classic bugs in callbacks and React event handlers.",
      explanation:
        "### How It Works\nEvery function defines a reusable unit of computation with zero or more parameters and an optional `return` value (returning `undefined` by default if omitted):\n- **Function Declarations (`function add(a, b) {}`):** Hoisted *completely* with their body during the creation phase, meaning you can call them above the line where they appear in the same scope.\n- **Function Expressions (`const add = function(a, b) {};`):** Assigned to a variable; only the variable follows `const`/`let` TDZ rules, so calling before the assignment throws a `ReferenceError`.\n- **Arrow Functions (`const add = (a, b) => a + b;`):** Concise ES6 syntax supporting implicit single-expression returns (wrap returned object literals in parentheses `() => ({ ok: true })`). Crucially, arrow functions **do not** create their own `this` or `arguments` binding—they lexically inherit `this` from the surrounding scope.\n- **Default & Rest Parameters:** Default parameters (`(rate = 0.18)`) apply only when the argument is omitted or `undefined` (not `null` or `0`). Rest parameters (`(...nums)`) gather all remaining positional arguments into a real `Array`.\n\n### Key Comparison / Rules\n- **Callbacks & Higher-Order Functions:** Passing `fn` (a reference) vs. `fn()` (an immediate invocation) is critical when registering callbacks (`btn.addEventListener('click', handleClick)` or `nums.map(n => n * 2)`).\n- **Parameters vs. Arguments:** *Parameters* are the named placeholders in the function signature (`function greet(name)`), while *arguments* are the concrete values supplied at the call site (`greet('Sara')`).\n- **Arrow vs. Regular Methods:** Never define object prototype methods or constructor functions as arrows if they rely on dynamic `this`; use arrow functions for inline callbacks where preserving outer `this` is desired.\n\n### Common Mistakes & Fixes\n- **Returning an object implicitly without parentheses:** `const makeUser = (name) => { name };` parses `{` as a function body block and returns `undefined`! Fix with `const makeUser = (name) => ({ name });`.\n- **Using `rest` before other parameters:** `function f(...args, last)` throws a `SyntaxError`; the rest parameter must always be the final parameter.\n- **Passing `fn()` instead of `fn` as a callback:** Writing `setTimeout(logDone(), 1000)` runs `logDone` immediately instead of after 1 second. Pass `logDone` or wrap in `() => logDone(arg)`.",
      concepts: [
        {
          term: "Function Declaration",
          detail: "A named standalone function statement that is hoisted in full to the top of its enclosing function or module scope. It can be invoked safely before its textual definition and carries its own dynamic this binding.",
        },
        {
          term: "Function Expression",
          detail: "Defines a function inside an assignment or expression context, typically bound to a const variable. Because it respects Temporal Dead Zone rules, it enforces clean top-down declaration order before invocation.",
        },
        {
          term: "Arrow Function",
          detail: "A compact ES6 function syntax featuring optional implicit returns for single expressions and lexical inheritance of the enclosing this context. Arrow functions cannot be called with new as constructors and lack their own arguments object.",
        },
        {
          term: "Default Parameters",
          detail: "Allows parameters to specify fallback expressions evaluated dynamically only when the caller passes undefined or omits the argument. Later default parameters can even reference earlier parameters in the same signature.",
        },
        {
          term: "Rest Parameters (...args)",
          detail: "Collects an indefinite number of trailing arguments into a standard JavaScript Array instance inside the function body. It replaces the legacy array-like arguments object and works cleanly inside arrow functions.",
        },
        {
          term: "Callbacks",
          detail: "Functions passed as arguments into another function so the receiver can invoke them later—synchronously during array iteration or asynchronously after timers, clicks, or network replies. Callbacks treat functions as portable units of behavior.",
        },
      ],
      syntaxBlocks: [
        `// Declaration (hoisted) vs Expression vs Arrow Function\nconsole.log(square(4)); // 16 (works due to declaration hoisting)\n\nfunction square(n) {\n  return n * n;\n}\n\nconst cube = function (n) {\n  return n ** 3;\n};\n\n// Implicit object return requires wrapping in parentheses\nconst createPoint = (x, y) => ({ x, y });`,
        `// Default Parameters & Rest Parameters\nfunction formatReceipt(currency = "INR", ...amounts) {\n  const total = amounts.reduce((sum, amt) => sum + amt, 0);\n  return \`\${currency} \${total.toFixed(2)}\`;\n}\n\nconsole.log(formatReceipt(undefined, 120, 80.5)); // "INR 200.50"\nconsole.log(formatReceipt("USD", 15, 25));         // "USD 40.00"`,
        `// Callbacks & Higher-Order Function Composition\nfunction withTiming(label, taskFn) {\n  console.time(label);\n  const result = taskFn();\n  console.timeEnd(label);\n  return result;\n}\n\nconst output = withTiming("SumJob", () => [1, 2, 3, 4].reduce((a, b) => a + b, 0));\nconsole.log("Result:", output);`,
      ],
      examples:
        "Example 1 — Implicit Object Return Bug vs Fix:\nconst broken = (id) => { id };\nconst fixed = (id) => ({ id });\nconsole.log(broken(7), fixed(7));\n// Output: undefined { id: 7 }\n\nExample 2 — Default Parameter Preserving Zero vs Empty:\nfunction paginate(page = 1, size = 20) {\n  return { page, size };\n}\nconsole.log(paginate(undefined, 0), paginate(3));\n// Output: { page: 1, size: 0 } { page: 3, size: 20 }\n\nExample 3 — Custom Callback Runner:\nfunction runTwice(value, transform) {\n  return transform(transform(value));\n}\nconsole.log(runTwice(3, (x) => x * 2));\n// Output: 12",
      practicalDemo:
        "1. Author three functions performing greeting formatting: one declaration, one expression, and one arrow function returning `{ message, length }`.\n2. Write `calculateTotal(taxRate = 0.18, ...prices)` using both default and rest parameters, and verify `undefined` triggers the default `0.18`.\n3. Implement a `retry(attempts, callback)` helper that invokes `callback()` until it returns truthy or attempts run out.\n4. Verify hoisting by calling the declaration before its definition line, and confirm calling the `const` arrow function early throws a `ReferenceError`.",
      realWorldUseCases:
        "Event-driven architectures, Express middleware chains, array transformation callbacks, and React functional components rely completely on functions and closures. Default and rest parameters power reusable utility SDKs (like `logEvent(level = 'info', ...tags)`) without brittle `arguments` parsing.",
      summary:
        "Functions are portable values supporting declarations, expressions, and lexically bound arrow functions. Leverage default parameters for safe fallbacks, rest parameters (`...args`) for variadic inputs, and callbacks to decouple control flow from specific actions.",
    },
    "Scope, Closures and Hoisting": {
      introduction:
        "Lexical scope, the scope chain, closures, and hoisting form the core execution model of JavaScript. Whenever a function executes, it resolves variable names not by where it was *called*, but by where it was *written* in your source file—a rule known as lexical (static) scoping.\n\nA **closure** arises automatically whenever an inner function remembers and continues to access variables from its outer lexical scope even after that outer function has finished returning. Closures power private state encapsulation, factory functions, memoization caches, debounce utilities, and React Hooks under the hood.",
      explanation:
        "### How It Works\nJavaScript structures execution environments in nested layers:\n- **Three Scope Levels:**\n  1. **Global Scope:** Top-level bindings visible across non-module scripts (in ES Modules, top-level variables stay scoped to that single file).\n  2. **Function Scope:** Parameters and `var`/`let`/`const` bindings created inside a function body.\n  3. **Block Scope:** `let` and `const` bindings confined to `{ ... }` blocks.\n- **The Scope Chain:** When code reads `count`, the engine checks the innermost local scope first. If absent, it walks outward through parent lexical scopes one by one until reaching global scope—or throws a `ReferenceError` if nowhere found.\n- **Hoisting Summary:** During the creation phase, `function` declarations hoist completely (usable before their line), `var` hoists initialized to `undefined`, and `let`/`const`/`class` enter the Temporal Dead Zone.\n- **Closures & Private State:** Normally, when a function returns, its local variables are garbage-collected. However, if that function returns an inner function (or registers a callback) referencing an outer variable, the engine keeps that lexical environment alive on the heap so the inner function retains live read/write access to it.\n\n### Key Comparison / Rules\n- **Factory Functions vs. Classes:** A factory function returns an object of methods closing over private local variables (e.g., `let balance = 0`). Unlike class fields without `#`, closed-over variables cannot be reached or tampered with from outside (`account.balance` is `undefined`).\n- **Shared vs. Independent Closures:** Each invocation of the outer factory creates a *brand-new* lexical environment. Two counters (`const c1 = makeCounter(); const c2 = makeCounter();`) maintain totally independent `count` variables.\n\n### Common Mistakes & Fixes\n- **Unintentional Memory Retention:** Closing over a huge 50MB array inside a long-lived event listener prevents garbage collection of that array even if only one ID is needed. Fix by extracting the small scalar ID before creating the closure.\n- **Stale Closure Values in Timers/UI:** Reading a primitive value copied at closure creation instead of reading the live closed-over reference (or functional updater). Ensure closures mutate or query the current closed-over binding.\n- **Calling a function expression before initialization:** Expecting `const fn = () => {}` to hoist like `function fn() {}` triggers a TDZ `ReferenceError`.",
      concepts: [
        {
          term: "Lexical Scope",
          detail: "Determines variable visibility strictly from the physical nesting of functions and blocks in source code at author time, not from the runtime call stack. An inner function always has visibility into variables declared in its enclosing outer functions.",
        },
        {
          term: "Scope Chain",
          detail: "The linked chain of outer lexical environments that the engine traverses upward whenever an identifier is missing from the current scope. Lookup stops at the first matching binding, allowing inner variables to shadow outer ones of the same name.",
        },
        {
          term: "Closure",
          detail: "The combination of a function bundled together with references to its surrounding lexical environment. It allows an inner function to read and update outer local variables long after the outer function call has exited the call stack.",
        },
        {
          term: "Private State Encapsulation",
          detail: "Using closures to hide mutable variables inside an outer function while exposing only controlled public methods to interact with them. External callers cannot bypass validation rules because no direct reference to the private variable escapes.",
        },
        {
          term: "Factory Function",
          detail: "Any regular function that constructs and returns a customized object or specialized function without requiring the new keyword or class inheritance. Pairing factory functions with closures yields clean, self-contained modules with zero this-binding pitfalls.",
        },
        {
          term: "Hoisting Mechanics",
          detail: "Pre-execution registration of declarations in memory before line-by-line evaluation starts. While function declarations are callable anywhere in their scope, function expressions and classes remain trapped in the TDZ until their assignment executes.",
        },
      ],
      syntaxBlocks: [
        `// Scope Chain Resolution & Shadowing\nconst tier = "global";\n\nfunction outer(multiplier) {\n  const base = 10;\n  return function inner(val) {\n    const tier = "local"; // Shadows global 'tier'\n    return \`[\${tier}] \${(val + base) * multiplier}\`;\n  };\n}\n\nconst compute = outer(3);\nconsole.log(compute(5)); // "[local] 45"`,
        `// Closure-Powered Bank Account Factory (True Private State)\nfunction createWallet(initialBalance = 0) {\n  let balance = initialBalance; // Truly private: unreachable externally\n\n  return {\n    deposit(amount) {\n      if (amount <= 0) throw new Error("Amount must be positive");\n      balance += amount;\n      return balance;\n    },\n    getBalance() {\n      return balance;\n    }\n  };\n}\n\nconst myWallet = createWallet(100);\nconsole.log(myWallet.deposit(50));  // 150\nconsole.log(myWallet.balance);      // undefined (encapsulated!)`,
        `// Specialized Function Factory (Memoized Multiplier / Prefix Logger)\nfunction createLogger(prefix) {\n  let count = 0;\n  return (message) => {\n    count += 1;\n    console.log(\`[\${prefix} #\${count}] \${message}\`);\n  };\n}\n\nconst authLog = createLogger("AUTH");\nauthLog("User signed in");  // [AUTH #1] User signed in\nauthLog("Token refreshed"); // [AUTH #2] Token refreshed`,
      ],
      examples:
        "Example 1 — Independent Closure Instances:\nfunction makeCounter(start = 0) {\n  let n = start;\n  return () => ++n;\n}\nconst a = makeCounter(0);\nconst b = makeCounter(100);\nconsole.log(a(), a(), b());\n// Output: 1 2 101\n\nExample 2 — Once-Only Initialization Closure:\nfunction once(fn) {\n  let called = false;\n  return (...args) => {\n    if (called) return undefined;\n    called = true;\n    return fn(...args);\n  };\n}\nconst initDB = once(() => \"Connected\");\nconsole.log(initDB(), initDB());\n// Output: Connected undefined\n\nExample 3 — Lexical Scope Proof (Call Site Does Not Override Author Site):\nconst msg = \"outer\";\nfunction show() { console.log(msg); }\nfunction run() { const msg = \"inner\"; show(); }\nrun();\n// Output: outer",
      practicalDemo:
        "1. Implement `createCounter(step = 1)` returning `{ increment(), decrement(), value() }` backed by a private closed-over `let count = 0`.\n2. Create two counters (`c1` with step 1, `c2` with step 5) and confirm mutating `c1` leaves `c2` completely untouched.\n3. Write a `createRateLimiter(maxCalls)` closure that permits the first `maxCalls` invocations and returns `\"Rate limit exceeded\"` afterward.\n4. Prove lexical scoping by defining a function at module level that logs `const x = \"top\"` and calling it inside another function declaring `const x = \"nested\"`.",
      realWorldUseCases:
        "Closures underpin module encapsulation in bundlers, React Hook state cells, Express middleware factories (`requireRole('admin')`), and memoization/debounce helpers. Factory functions replace fragile `class` hierarchies in many TypeScript services because private closed-over variables require zero `this` binding management.",
      summary:
        "JavaScript resolves identifiers along a static lexical scope chain determined by code structure. Closures preserve outer function variables for inner functions after the outer call returns, enabling private state, independent instances, and clean factory functions.",
    },
    "Arrays": {
      introduction:
        "Arrays are ordered, zero-indexed collections capable of storing mixed primitives, objects, or nested arrays inside a single dynamic list. Unlike fixed-length arrays in C or Java, JavaScript arrays resize automatically and expose rich built-in methods for adding, removing, slicing, and combining elements.\n\nIn modern UI frameworks like React, distinguishing **mutating** array methods (`push`, `pop`, `splice`, `sort`, `reverse`) from **immutable** operations (`slice`, `concat`, spread `[...]`, `toSorted`, `toSpliced`) is non-negotiable. Mutating state arrays in place skips reference-equality checks and triggers subtle rendering bugs, whereas immutable transforms keep data flow predictable.",
      explanation:
        "### How It Works\nAn array tracks elements by numeric index starting at `0` up to `arr.length - 1`, with modern ES2022 `.at(index)` also supporting negative indexing (`arr.at(-1)` reads the last item cleanly).\n- **Mutating Methods (Modify Original Array):**\n  - `push(...items)` / `pop()`: Add or remove from the **end** in O(1) time.\n  - `unshift(...items)` / `shift()`: Add or remove from the **start** in O(n) time (must shift every remaining index).\n  - `splice(start, deleteCount, ...insert)`: Modifies the array in place by deleting/inserting items at any index.\n- **Non-Mutating (Immutable) Methods:**\n  - `slice(start, end)`: Extracts a shallow copy from `start` up to (excluding) `end` without touching the source.\n  - `concat(...items)` and Spread `[...a, ...b]`: Combine arrays into a brand-new array reference.\n  - ES2023 `toSpliced()`, `toReversed()`, `toSorted()`, `with(index, value)`: Safe non-mutating counterparts to classic mutators.\n\n### Key Comparison / Rules\n- **Spread (`[...]`) & Rest Destructuring:** `const [first, second, ...rest] = items;` unpacks positional values cleanly, supports default values (`const [a = 0] = []`), and skips elements (`const [, second] = pair`).\n- **Shallow Copy Warning:** `[...users]` creates a new outer array, so adding or removing items won't affect the original array—*however*, nested objects inside still share references unless individually cloned.\n- **Deleting Elements:** Never use `delete arr[1]`, as it leaves an empty `<1 empty item>` sparse hole while keeping `arr.length` unchanged! Use `splice` (mutable) or `filter` (immutable).\n\n### Common Mistakes & Fixes\n- **Assigning `const copy = original;` instead of cloning:** Calling `copy.push(4)` mutates `original` too. Fix with `const copy = [...original]`.\n- **Confusing `slice` and `splice`:** `slice` is safe/non-mutating and takes `(start, endIndex)`; `splice` mutates in place and takes `(start, deleteCount)`.\n- **Setting `arr[100] = 'x'` on a 2-item array:** Creates 98 empty sparse slots. Keep arrays dense using `.push()` or `[...arr, item]`.",
      concepts: [
        {
          term: "Zero-Based Indexing & .at()",
          detail: "Array elements occupy integer slots starting at 0 up to length - 1. The ES2022 .at() method simplifies tail lookups by allowing negative offsets like arr.at(-1) without calculating arr[arr.length - 1].",
        },
        {
          term: "Mutating Methods (push/pop/splice)",
          detail: "Operations that directly alter the underlying array reference and its length in memory. While push and pop are fast stack operations at the tail, splice enables arbitrary mid-array insertions and deletions in place.",
        },
        {
          term: "Immutable Operations (slice/concat/spread)",
          detail: "Techniques that return a brand-new array instance while leaving the source array completely untouched. Immutable updates preserve reference-change detection in React state and simplify undo/redo history.",
        },
        {
          term: "Array Spread (...arr)",
          detail: "Expands an iterable's elements inline inside a new array literal or function call. It replaces verbose concat() and apply() patterns for cloning, prepending, appending, and merging arrays.",
        },
        {
          term: "Array Destructuring",
          detail: "Unpacks array elements by position directly into named local bindings in a single concise statement. It supports default fallback values, skipping unwanted slots with commas, and collecting trailing elements via a ...rest binding.",
        },
        {
          term: "Shallow vs. Sparse Arrays",
          detail: "Cloning an array with spread or slice produces a shallow copy where nested object references remain shared. Deleting an index with the delete operator creates a sparse hole instead of shrinking the array, so always prefer filter or splice.",
        },
      ],
      syntaxBlocks: [
        `// Indexing, .at(), and Mutating vs Immutable Operations\nconst queue = ["Task A", "Task B", "Task C"];\nconsole.log(queue[0], queue.at(-1)); // "Task A", "Task C"\n\n// Mutating in place\nqueue.push("Task D");         // ["Task A", "Task B", "Task C", "Task D"]\nqueue.splice(1, 1, "Urgent"); // Replaces index 1 -> ["Task A", "Urgent", "Task C", "Task D"]\n\n// Non-mutating slice & spread\nconst middleTwo = queue.slice(1, 3); // ["Urgent", "Task C"] (queue unchanged)\nconst extended = ["Start", ...queue, "End"];`,
        `// Array Destructuring, Swapping & Rest Collection\nconst rgb = [255, 128];\nconst [red, green, blue = 0] = rgb; // Default 0 applied for missing index 2\n\n// Swap two variables without a temporary variable\nlet left = "first", right = "second";\n[left, right] = [right, left];\n\nconst [winner, ...runnersUp] = ["Ananya", "Vikram", "Rohan"];\nconsole.log({ red, blue, left, winner, runnersUp });`,
        `// Immutable Insert, Remove, and Update Patterns (React-Ready)\nconst items = ["HTML", "CSS", "Vue"];\n\n// Replace index 2 immutably\nconst updated = [...items.slice(0, 2), "React"]; // ["HTML", "CSS", "React"]\n// Or ES2023: items.with(2, "React")\n\n// Remove index 1 immutably\nconst withoutCss = items.filter((_, idx) => idx !== 1); // ["HTML", "Vue"]`,
      ],
      examples:
        "Example 1 — Slice vs Splice Comparison:\nconst base = [10, 20, 30, 40];\nconst sliced = base.slice(1, 3);\nconsole.log(\"sliced:\", sliced, \"base after slice:\", base);\nconst spliced = base.splice(1, 2);\nconsole.log(\"spliced:\", spliced, \"base after splice:\", base);\n// Output: sliced: [20, 30] base after slice: [10, 20, 30, 40]\n// Output: spliced: [20, 30] base after splice: [10, 40]\n\nExample 2 — Destructuring Function Return Tuples:\nfunction getBounds(nums) { return [Math.min(...nums), Math.max(...nums)]; }\nconst [minVal, maxVal] = getBounds([42, 7, 99, 18]);\nconsole.log(minVal, maxVal);\n// Output: 7 99\n\nExample 3 — Deduplicating and Merging Arrays with Set + Spread:\nconst a = [\"js\", \"ts\"];\nconst b = [\"ts\", \"react\"];\nconst mergedUnique = [...new Set([...a, ...b])];\nconsole.log(mergedUnique);\n// Output: [\"js\", \"ts\", \"react\"]",
      practicalDemo:
        "1. Create `const playlist = [\"Intro\", \"Hooks\", \"Routing\", \"Testing\"];` and read both the first and last track using `[0]` and `.at(-1)`.\n2. Extract the middle two tracks into `preview` using `.slice(1, 3)` and verify `playlist` stays length 4.\n3. Immutably insert `\"State\"` after `\"Hooks\"` using spread + `.slice()`, then immutably remove `\"Intro\"`.\n4. Use destructuring `[head, ...tail]` to split `playlist` into its first track and remaining array.",
      realWorldUseCases:
        "React state setters rely on spread `[...todos, newTodo]` and `.slice()` to produce fresh array references for re-rendering without mutating previous state snapshots. Data parsing utilities use array destructuring (`const [header, ...rows] = csvLines`) to separate column headers from data rows in one readable line.",
      summary:
        "Use `slice`, `concat`, and spread (`[...]`) to transform arrays immutably, reserving `push`, `pop`, and `splice` strictly for local mutable buffers. Pair `.at(-1)` and array destructuring with rest (`...rest`) to write expressive, index-safe collection code.",
    },
    "Array Higher-Order Methods": {
      introduction:
        "Array higher-order methods replace error-prone manual `for` loops with declarative data pipelines. By accepting a callback function that describes *what* transformation, predicate, or aggregation you want for each element, methods like `map`, `filter`, `find`, `some`, `every`, and `reduce` make data processing concise, readable, and composable.\n\nCrucially, these methods return new values or arrays without mutating the source array—with one historic exception (`Array.prototype.sort` mutates in place!). Knowing how to chain pipelines cleanly and use non-mutating sorting (`[...arr].sort()` or `arr.toSorted()`) separates clean functional JavaScript from hidden state mutation bugs.",
      explanation:
        "### How It Works\nEach higher-order method iterates over an array and invokes your callback `(item, index, array) => ...`:\n- **Transforming — `map(fn)`:** Returns a **new array of the exact same length**, replacing each item with `fn(item)`.\n- **Filtering — `filter(predicate)`:** Returns a **new array (same or shorter length)** containing only items where `predicate(item)` returns truthy.\n- **Searching — `find(predicate)` & `findIndex(predicate)`:** Short-circuits and returns the **first matching element** (or `undefined` if none found), avoiding scanning the rest of the array.\n- **Boolean Testing — `some(predicate)` & `every(predicate)`:** Short-circuit boolean checks. `some` returns `true` if *at least one* item passes; `every` returns `true` only if *all* items pass (vacuously `true` on `[]`).\n- **Aggregating — `reduce((acc, item) => nextAcc, initialValue)`:** Folds an array down into any single output—a numeric sum, an average, a grouped object dictionary, or a flattened structure.\n\n### Key Comparison / Rules\n- **Non-Mutating Sort Pipelines:** Calling `arr.sort((a, b) => a - b)` mutates `arr` in place—and calling `.sort()` with no comparator sorts **alphabetically by UTF-16 code units** (`[10, 2, 1].sort()` gives `[1, 10, 2]`!). Always clone first (`[...arr].sort((a, b) => a - b)`) or use ES2023 `arr.toSorted((a, b) => a - b)`.\n- **Always pass `initialValue` to `reduce`:** Calling `[].reduce((a, b) => a + b)` without an initial value throws a `TypeError` on empty arrays. Passing `0` or `{}` guarantees safety and predictable return types.\n- **Don't use `map` for side effects:** If you aren't using the returned array, use `forEach` or `for...of` instead of `map`.\n\n### Common Mistakes & Fixes\n- **Forgetting `return` inside `{}` arrow callbacks:** `users.map(u => { u.name })` returns `[undefined, undefined]`. Fix with implicit return `u => u.name` or explicit `return`.\n- **Sorting numbers without a numeric comparator:** `[20, 3, 100].sort()` yields `[100, 20, 3]`. Fix with `(a, b) => a - b` (ascending) or `(a, b) => b - a` (descending).\n- **Chaining `filter` + `map` + `sort` directly on React props/state without cloning before `sort`:** Always copy before sorting (`[...list].sort(...)`), or filter first (`list.filter(...).sort(...)` since `filter` already returns a fresh array!).",
      concepts: [
        {
          term: "map() Projection",
          detail: "Creates a new 1-to-1 transformed array by applying a mapper callback to every item in the original list. It never alters the length of the array or mutates the original collection unless objects inside are mutated directly.",
        },
        {
          term: "filter() Predicate",
          detail: "Builds a subset array containing every element for which the callback returns a truthy boolean result. Because filter always allocates a new array, it also serves as a clean start to sorting or mapping pipelines.",
        },
        {
          term: "find() vs. some() / every()",
          detail: "find returns the first actual matching element (or undefined), whereas some and every return booleans indicating partial or universal predicate satisfaction. All three short-circuit immediately as soon as the final answer is determined.",
        },
        {
          term: "reduce() Accumulator",
          detail: "Iteratively folds an array into a single consolidated value—such as a numeric total, histogram, or lookup dictionary—by threading an accumulator across every step. Supplying an explicit initial value prevents crashes on empty arrays.",
        },
        {
          term: "Non-Mutating Sort Pipelines",
          detail: "Unlike map and filter, Array.prototype.sort mutates the target array in place and defaults to lexicographical string order. Safe pipelines copy via spread ([...arr].sort(...)) or call toSorted() with an explicit numeric or localeCompare comparator.",
        },
        {
          term: "Declarative Chaining",
          detail: "Composing filter, sort, and map sequentially expresses multi-step data queries cleanly without intermediate temporary arrays. For massive datasets, combining steps inside one reduce or loop avoids extra intermediate passes.",
        },
      ],
      syntaxBlocks: [
        `// map, filter, find, some, every on Structured Data\nconst students = [\n  { id: 1, name: "Ananya", score: 92, active: true },\n  { id: 2, name: "Rohan", score: 45, active: false },\n  { id: 3, name: "Meera", score: 84, active: true }\n];\n\nconst activeNames = students.filter(s => s.active).map(s => s.name);\nconst topStudent = students.find(s => s.score >= 90);\nconst hasFailing = students.some(s => s.score < 50);     // true\nconst allPassed = students.every(s => s.score >= 50);    // false`,
        `// reduce() for Totals and Grouping Dictionaries\nconst orders = [\n  { dept: "Web", amount: 1200 },\n  { dept: "AI", amount: 2500 },\n  { dept: "Web", amount: 800 }\n];\n\nconst revenueByDept = orders.reduce((acc, order) => {\n  acc[order.dept] = (acc[order.dept] ?? 0) + order.amount;\n  return acc;\n}, {});\n// { Web: 2000, AI: 2500 }`,
        `// Non-Mutating Sort + Filter + Map Pipeline\nconst rawScores = [100, 25, 88, 9, 72];\n\n// Safe: spread clones before sorting numerically\nconst topThree = [...rawScores]\n  .filter(n => n >= 50)\n  .sort((a, b) => b - a)\n  .slice(0, 3);\n\nconsole.log({ rawScores, topThree }); // rawScores remains untouched`,
      ],
      examples:
        "Example 1 — Numeric vs Default Lexicographical Sort:\nconst nums = [10, 2, 30, 5];\nconsole.log(\"Default bug:\", [...nums].sort());\nconsole.log(\"Numeric asc:\", [...nums].sort((a, b) => a - b));\n// Output: Default bug: [10, 2, 30, 5]\n// Output: Numeric asc: [2, 5, 10, 30]\n\nExample 2 — Counting Occurrences with reduce():\nconst votes = [\"React\", \"Vue\", \"React\", \"Svelte\", \"React\"];\nconst tally = votes.reduce((map, v) => ({ ...map, [v]: (map[v] ?? 0) + 1 }), {});\nconsole.log(tally);\n// Output: { React: 3, Vue: 1, Svelte: 1 }\n\nExample 3 — Pipeline Producing Formatted Leaderboard:\nconst board = [{ name: \"Zara\", pts: 40 }, { name: \"Avi\", pts: 95 }, { name: \"Kabir\", pts: 75 }]\n  .filter(p => p.pts >= 50)\n  .sort((a, b) => b.pts - a.pts)\n  .map((p, i) => \`#\${i + 1} \${p.name} (\${p.pts})\`);\nconsole.log(board);\n// Output: [\"#1 Avi (95)\", \"#2 Kabir (75)\"]",
      practicalDemo:
        "1. Start with a 5-item `products` array (`{ name, price, inStock }`) and use `.filter()` + `.map()` to extract formatted names of in-stock items.\n2. Use `.find()` to retrieve the first item priced under 500, and `.some()` / `.every()` to validate stock availability.\n3. Compute the total inventory value using `.reduce((sum, p) => sum + p.price, 0)`.\n4. Sort products by price descending without mutating the original array (`[...products].sort((a, b) => b.price - a.price)`), confirming `products[0]` stays unchanged.",
      realWorldUseCases:
        "E-commerce storefronts chain `filter`, `sort`, and `map` to apply live category/price filters and render product grids cleanly in React. Analytics dashboards rely heavily on `reduce` to aggregate raw transaction arrays into per-month totals, averages, and chart series.",
      summary:
        "Use `map` for 1-to-1 transforms, `filter` for subsets, `find` for first matches, `some`/`every` for boolean checks, and `reduce` with an explicit initial value for aggregations. Always supply a comparator to `sort` and copy the array first so pipelines stay pure and non-mutating.",
    },
    "Objects": {
      introduction:
        "Objects are unordered key-value dictionaries that model real-world entities—users, API responses, configuration records, and component props. Mastering object property access, method invocation (`this`), static inspection helpers (`Object.keys`, `Object.values`, `Object.entries`), and cloning mechanics is fundamental to working with JSON and application state.\n\nBecause objects are passed by reference and frequently contain nested sub-objects or arrays, naive copying with `{ ...obj }` or `Object.assign()` only performs a **shallow copy**. Understanding when shallow cloning suffices versus when `structuredClone()` is required prevents subtle shared-reference bugs across your codebase.",
      explanation:
        "### How It Works\nAn object maps string or `Symbol` keys to any JavaScript value:\n- **Dot vs. Bracket Notation:** Use dot notation (`user.email`) when the property name is a fixed, valid identifier. Use bracket notation (`user[dynamicKey]` or `user['first-name']`) whenever the key comes from a variable, contains spaces/hyphens, or starts with a digit.\n- **Object Methods & `this`:** When a regular function stored on an object is called via dot syntax (`counter.inc()`), `this` binds dynamically to the object left of the dot (`counter`). Detaching that method (`const fn = counter.inc; fn();`) loses `this` (becomes `undefined` in strict mode).\n- **Object Inspection Helpers:** `Object.keys(obj)` returns an array of own enumerable keys; `Object.values(obj)` returns values; `Object.entries(obj)` returns `[key, value]` pairs—allowing array methods like `.map()` and `.filter()` via `Object.fromEntries(...)`.\n\n### Key Comparison / Rules\n- **Shallow Copy (`{ ...obj }`) vs. Deep Copy (`structuredClone(obj)`):**\n  - Spread `{ ...user, role: 'admin' }` creates a new top-level object, ideal for flat updates. However, `user.address` inside it still points to the *same nested object* in memory!\n  - `structuredClone(obj)` performs a true native deep clone across nested objects, arrays, Dates, Maps, and Sets (though it cannot clone functions or DOM nodes).\n  - Legacy `JSON.parse(JSON.stringify(obj))` drops `undefined` keys, functions, `Set`/`Map`, and turns `Date` objects into strings.\n- **Destructuring & Shorthand:** `{ name, role = 'user' } = account` extracts fields cleanly with defaults, and `{ name, role }` builds objects using variable names as keys.\n\n### Common Mistakes & Fixes\n- **Using `obj.key` when `key` is a variable:** `const field = 'email'; user.field` looks for literal `'field'`, returning `undefined`. Fix with `user[field]`.\n- **Mutating nested state after shallow spread:** `const copy = { ...state }; copy.filters.sort = 'asc';` mutates `state.filters` too! Fix by spreading the nested layer `{ ...state, filters: { ...state.filters, sort: 'asc' } }` or using `structuredClone`.\n- **Using arrow functions for object methods that read `this`:** `const bot = { name: 'V', hi: () => this.name }` reads outer/global `this`, not `bot`. Use concise method syntax `hi() { return this.name; }`.",
      concepts: [
        {
          term: "Dot vs. Bracket Notation",
          detail: "Dot notation offers clean static property lookup for valid identifier names, whereas bracket notation evaluates any string or computed expression dynamically. Bracket syntax is mandatory when property names are stored in variables or contain hyphens and spaces.",
        },
        {
          term: "Dynamic this Binding in Methods",
          detail: "Regular functions invoked as object methods receive a this reference pointing to the receiver object before the dot. Assigning a method to a standalone variable strips that receiver unless preserved with .bind() or wrapped in an arrow callback.",
        },
        {
          term: "Object.keys / values / entries",
          detail: "Static Object methods that convert an object's own enumerable properties into standard arrays for iteration and transformation. Pairing Object.entries() with Object.fromEntries() unlocks full filter and map pipelines on dictionaries.",
        },
        {
          term: "Object Destructuring & Rest",
          detail: "Unpacks specific properties into local variables in one line, supporting aliases (name: userName), default values, and nested patterns. A trailing ...rest property gathers all unextracted keys into a new object.",
        },
        {
          term: "Shallow Copy ({ ...obj })",
          detail: "Duplicates top-level own enumerable properties into a brand-new object reference. Any nested objects or arrays remain shared by reference between the original and the copy.",
        },
        {
          term: "Deep Copy (structuredClone)",
          detail: "Recursively duplicates an object and every nested sub-object, array, Map, Set, and Date into completely independent memory. It handles circular references safely without losing Dates or undefined-valued slots, though functions are not cloneable.",
        },
      ],
      syntaxBlocks: [
        `// Dot vs Bracket Notation, Shorthand & Computed Keys\nconst fieldName = "department";\nconst deptValue = "Engineering";\n\nconst employee = {\n  id: 101,\n  name: "Neha",\n  [fieldName]: deptValue, // Computed property name\n  greet() {\n    return \`Hi, I am \${this.name} from \${this.department}\`;\n  }\n};\n\nconsole.log(employee.name, employee[fieldName], employee.greet());`,
        `// Object.entries() + Object.fromEntries() Transformation\nconst prices = { html: 499, css: 499, react: 1299 };\n\nconst discounted = Object.fromEntries(\n  Object.entries(prices)\n    .filter(([, price]) => price > 500)\n    .map(([course, price]) => [course, Math.round(price * 0.8)])\n);\nconsole.log(discounted); // { react: 1039 }`,
        `// Shallow Copy Hazard vs Deep Copy (structuredClone)\nconst original = { user: "Asha", prefs: { theme: "dark" } };\nconst shallow = { ...original };\nshallow.prefs.theme = "light"; // Mutates original.prefs.theme too!\n\nconst safeDeep = structuredClone(original);\nsafeDeep.prefs.theme = "solarized"; // Original stays "light"`,
      ],
      examples:
        "Example 1 — Destructuring with Renaming, Defaults & Rest:\nconst config = { host: \"localhost\", port: 8080, debug: true };\nconst { host, timeout = 3000, ...extra } = config;\nconsole.log(host, timeout, extra);\n// Output: localhost 3000 { port: 8080, debug: true }\n\nExample 2 — Summing Values via Object.values():\nconst scores = { quiz1: 18, quiz2: 20, final: 45 };\nconst total = Object.values(scores).reduce((a, b) => a + b, 0);\nconsole.log(\"Total:\", total);\n// Output: Total: 83\n\nExample 3 — Safe Nested Immutable Update:\nconst state = { user: { name: \"Dev\", active: false }, count: 1 };\nconst nextState = { ...state, user: { ...state.user, active: true } };\nconsole.log(state.user.active, nextState.user.active);\n// Output: false true",
      practicalDemo:
        "1. Build a `course` object with `title`, `price`, a computed `[key]` property, and a `summary()` method referencing `this`.\n2. Use `Object.entries(course)` to print every key-value pair cleanly, excluding functions via `.filter()`.\n3. Demonstrate shallow-copy sharing by cloning a nested object with `{ ...obj }`, mutating an inner array, and verifying the original changed.\n4. Repeat step 3 using `structuredClone(obj)` and verify the original nested array stays isolated.",
      realWorldUseCases:
        "Redux/React state updates use shallow spread on touched nested branches while preserving untouched sibling references for fast UI diffing. API payload sanitizers combine `Object.entries()` with `Object.fromEntries()` to strip `null`/empty fields before sending `PATCH` requests.",
      summary:
        "Access static keys with dot notation and dynamic keys with brackets, use `Object.keys`/`values`/`entries` to process dictionaries with array methods, and use regular method syntax for `this`. Choose shallow spread for flat updates and `structuredClone()` whenever nested data needs complete isolation.",
    },
    "Strings, Dates and Math": {
      introduction:
        "Real-world JavaScript applications spend significant time normalizing user-entered text, formatting locale-aware dates and currencies, and performing deterministic rounding or range calculations. JavaScript provides rich standard library primitives on `String.prototype`, `Date`, `Intl`, and the `Math` namespace so you rarely need heavy external libraries for everyday formatting.\n\nBecause strings in JavaScript are completely immutable, every string method returns a brand-new string. Meanwhile, `Date` and `Intl.DateTimeFormat` / `Intl.NumberFormat` handle timezone offsets and regional conventions cleanly—preventing manual string-concatenation date bugs and currency symbol errors.",
      explanation:
        "### How It Works\nLet's examine the three core utility APIs:\n- **String Methods & Template Literals:** Backtick template literals (`` `Hello \${name}` ``) support multi-line text and embedded expressions. Key immutable methods include `trim()` (removes outer whitespace), `toLowerCase()` / `toUpperCase()`, `includes()` / `startsWith()` / `endsWith()`, `split(sep)` (string → array), `slice(start, end)`, and `replaceAll(search, replacement)`.\n- **Dates & `Intl` Formatting:** `new Date()` captures the current timestamp in UTC milliseconds (`Date.now()`). Instead of manually assembling `getMonth() + 1` (remember months are 0-indexed: `0` = January!), pass `Date` instances into `new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(date)` and currencies into `new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`.\n- **Math Helpers:** `Math.floor()` rounds down toward `-Infinity`, `Math.ceil()` rounds up, `Math.round()` rounds to nearest integer, `Math.trunc()` strips decimals, `Math.max(...arr)` / `Math.min(...arr)` find extremes, and `Math.random()` returns `[0, 1)`.\n\n### Key Comparison / Rules\n- **`replace()` vs. `replaceAll()`:** `\"a-b-c\".replace(\"-\", \"_\")` only replaces the **first** match (`\"a_b-c\"`). Use `replaceAll(\"-\", \"_\")` for all literal occurrences.\n- **`Date` 0-Indexed Months & ISO Strings:** `new Date(2026, 0, 15)` is **January** 15, whereas ISO strings like `\"2026-01-15\"` use 1-indexed months. Store/transmit dates in ISO-8601 (`date.toISOString()`) and format via `Intl` strictly at the UI layer.\n- **Bounded Random Integer Formula:** `Math.floor(Math.random() * (max - min + 1)) + min` produces an inclusive integer in `[min, max]`.\n\n### Common Mistakes & Fixes\n- **Ignoring string immutability:** Calling `str.trim();` without assigning `str = str.trim();` leaves `str` unchanged.\n- **Calling `Math.max([1, 5, 3])` directly:** Returns `NaN` because `Math.max` expects separate arguments, not an array. Fix with spread: `Math.max(...[1, 5, 3])`.\n- **Building currency or dates with manual string math:** Breaks in daylight saving transitions and international locales. Always delegate formatting to `Intl.NumberFormat` and `Intl.DateTimeFormat`.",
      concepts: [
        {
          term: "Template Literals",
          detail: "Backtick-delimited strings supporting native multi-line formatting and inline expression interpolation via ${...}. They eliminate awkward plus-operator concatenation and nested quote escaping in HTML or log generation.",
        },
        {
          term: "Immutable String Methods",
          detail: "All methods on String.prototype—such as trim, split, slice, toLowerCase, and replaceAll—return new strings without modifying the original value. Forgetting to capture the return value is a common no-op bug.",
        },
        {
          term: "Date & ISO-8601 Timestamps",
          detail: "The Date object wraps an epoch millisecond timestamp suitable for arithmetic comparisons and serialization via toISOString(). Watch out for zero-indexed months (0 = January) when passing numeric arguments to the Date constructor.",
        },
        {
          term: "Intl Formatting APIs",
          detail: "Built-in ECMAScript internationalization formatters (Intl.DateTimeFormat, Intl.NumberFormat, Intl.RelativeTimeFormat) format dates, percentages, and currencies according to user locale rules without third-party dependencies.",
        },
        {
          term: "Math Rounding Helpers",
          detail: "Math.floor, Math.ceil, Math.round, and Math.trunc convert floating-point numbers to integers under distinct rounding rules. Note that Math.floor(-4.2) yields -5 whereas Math.trunc(-4.2) yields -4.",
        },
        {
          term: "Math.random() Scaling",
          detail: "Generates a pseudo-random floating-point number strictly greater than or equal to 0 and less than 1. Scaling with Math.floor(Math.random() * (max - min + 1)) + min produces unbiased inclusive integers (though security tokens require crypto.randomUUID()).",
        },
      ],
      syntaxBlocks: [
        `// String Normalization, Splitting & replaceAll\nconst rawEmail = "  Vishal.Dev+work@GMAIL.com  ";\nconst cleanEmail = rawEmail.trim().toLowerCase();\nconst slug = "Learn JavaScript & React".toLowerCase().replaceAll(" ", "-");\nconst [userPart, domain] = cleanEmail.split("@");\n\nconsole.log({ cleanEmail, slug, isGmail: domain === "gmail.com" });`,
        `// Locale-Aware Date & Currency Formatting with Intl\nconst now = new Date();\nconst iso = now.toISOString();\n\nconst dateFmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(now);\nconst priceFmt = new Intl.NumberFormat("en-IN", {\n  style: "currency",\n  currency: "INR"\n}).format(14999.5);\n\nconsole.log({ iso, dateFmt, priceFmt });`,
        `// Math Rounding, Extremes & Bounded Random Integer\nconst marks = [78.4, 91.7, 64.5];\nconst highest = Math.max(...marks);\nconst roundedAvg = Math.round(marks.reduce((a, b) => a + b, 0) / marks.length);\n\nconst randomBetween = (min, max) =>\n  Math.floor(Math.random() * (max - min + 1)) + min;\n\nconsole.log({ highest, roundedAvg, diceRoll: randomBetween(1, 6) });`,
      ],
      examples:
        "Example 1 — Cleaning CSV Input & Building Search Slugs:\nconst row = \"  React Hooks | Frontend | 2026  \";\nconst parts = row.trim().split(\"|\").map(s => s.trim());\nconsole.log(parts);\n// Output: [\"React Hooks\", \"Frontend\", \"2026\"]\n\nExample 2 — Comparing floor vs trunc on Negatives:\nconsole.log(Math.floor(-3.2), Math.trunc(-3.2), Math.ceil(-3.2));\n// Output: -4 -3 -3\n\nExample 3 — Computing Days Between Two ISO Dates:\nconst start = new Date(\"2026-01-01\");\nconst end = new Date(\"2026-01-11\");\nconst diffDays = (end - start) / (1000 * 60 * 60 * 24);\nconsole.log(diffDays + \" days\");\n// Output: 10 days",
      practicalDemo:
        "1. Write a `normalizeTag(str)` function that trims whitespace, lowercases text, and replaces spaces with hyphens via `replaceAll`.\n2. Format `49999` in both `INR` (`en-IN`) and `USD` (`en-US`) using `Intl.NumberFormat`.\n3. Compute `daysUntil(futureIsoDate)` by subtracting `Date.now()` from `Date.parse(futureIsoDate)` and rounding with `Math.ceil`.\n4. Generate 5 random dice rolls between `1` and `6` using `Math.floor(Math.random() * 6) + 1`.",
      realWorldUseCases:
        "Search bars normalize queries with `.trim().toLowerCase()` and highlight matches with `.includes()`, while CMS platforms generate URL slugs via `.replaceAll()`. Billing portals and SaaS dashboards use `Intl.NumberFormat` and `Intl.DateTimeFormat` so invoices render accurately in every user's regional format.",
      summary:
        "Remember that strings are immutable—always assign the returned result of `trim`, `replaceAll`, and `split`. Store dates as ISO strings or timestamps, render dates and currencies through `Intl`, and spread arrays into `Math.max`/`Math.min` while bounding `Math.random()` cleanly.",
    },
    "DOM": {
      introduction:
        "The Document Object Model (DOM) is the live, tree-structured object representation that the browser builds from your HTML document. Through the global `document` object, JavaScript can query elements, read or update text, toggle CSS classes, adjust attributes, and construct brand-new nodes dynamically at runtime.\n\nManipulating the DOM safely and efficiently requires understanding two critical principles: defending against Cross-Site Scripting (XSS) by separating `textContent` from `innerHTML`, and minimizing expensive layout reflows by batching DOM insertions with `createElement` and `DocumentFragment`.",
      explanation:
        "### How It Works\nEvery HTML tag becomes an `Element` node inside the `document` tree, exposing standardized CSS-selector queries and mutation APIs:\n- **Modern Query Selectors:** `document.querySelector(cssSelector)` returns the **first** matching element (or `null` if absent), while `document.querySelectorAll(cssSelector)` returns a static `NodeList` supporting `.forEach()` and `for...of`. Both work on any parent element (`card.querySelector('.title')`) to scope searches locally.\n- **`textContent` vs. `innerHTML` (XSS Safety):** Setting `el.textContent = userInput` treats the string purely as plain text, automatically escaping `<script>` or `<img>` tags so attackers cannot inject executable JavaScript. Setting `el.innerHTML = userInput` parses HTML markup directly—never feed untrusted user or database text into `innerHTML`!\n- **Styling via `classList`:** Instead of mutating `el.style.color` inline, toggle semantic CSS classes with `el.classList.add()`, `.remove()`, `.toggle('active', condition)`, and `.contains()`.\n- **Creating Nodes with `createElement()`:** `const li = document.createElement('li')` constructs detached DOM nodes in memory; configure attributes (`li.dataset.id = '42'`), set `textContent`, and insert via `parent.append(li)` or batch multiple items inside `document.createDocumentFragment()`.\n\n### Key Comparison / Rules\n- **`textContent` vs. `innerText` vs. `innerHTML`:** `textContent` is fast and reads all raw text without triggering layout computation; `innerText` triggers a synchronous CSS layout reflow to compute visible text; `innerHTML` parses HTML and poses XSS risk on untrusted input.\n- **`querySelectorAll` vs. `getElementsByClassName`:** `querySelectorAll` returns a **static** snapshot `NodeList`; `getElementsByClassName` returns a **live** `HTMLCollection` that shifts beneath your feet if you remove elements during iteration.\n- **Batch Insertions:** Calling `ul.appendChild()` 500 times in a loop forces repeated style/DOM updates; build children inside a `DocumentFragment` and append once (`ul.append(fragment)`).\n\n### Common Mistakes & Fixes\n- **XSS Vulnerability via `innerHTML`:** Writing `commentEl.innerHTML = commentText` lets malicious users execute `<img src=x onerror=stealCookies()>`. Fix by always using `commentEl.textContent = commentText`.\n- **Calling methods on a `null` query result:** `document.querySelector('#missing').classList.add('open')` crashes with `TypeError`. Fix with an early guard or optional chaining (`el?.classList.add('open')`).\n- **Forgetting `el.classList.toggle(cls, force)` second parameter:** Passing a boolean as the second argument guarantees exact state (`btn.classList.toggle('is-open', isOpen)`) instead of flipping out of sync.",
      concepts: [
        {
          term: "querySelector & querySelectorAll",
          detail: "CSS-selector-based DOM lookup methods available on document and individual Element nodes. querySelector returns the first matching Element or null, whereas querySelectorAll returns a static NodeList snapshot of all matches.",
        },
        {
          term: "textContent vs. innerHTML",
          detail: "textContent inserts or reads raw characters without HTML parsing, neutralizing Cross-Site Scripting (XSS) payloads automatically. innerHTML invokes the HTML parser and must be reserved strictly for trusted static templates or sanitized markup.",
        },
        {
          term: "classList API",
          detail: "A DOMTokenList interface offering clean add, remove, replace, contains, and toggle methods for CSS classes without overwriting unrelated classes on className. Its two-argument form classList.toggle(name, bool) synchronizes visual classes deterministically with boolean state.",
        },
        {
          term: "createElement & append",
          detail: "Programmatic node construction using document.createElement(tag) builds safe elements in memory before attaching them to the visible tree. Modern parent.append(...nodes) accepts multiple Element instances and plain text strings simultaneously.",
        },
        {
          term: "DocumentFragment Batching",
          detail: "A lightweight, off-screen DOM container that holds multiple newly created elements prior to a single insertion into the live document. Appending a fragment transfers all its children in one paint/reflow pass rather than thrashing layout per item.",
        },
        {
          term: "data-* Attributes & dataset",
          detail: "Custom HTML attributes prefixed with data- (such as data-user-id=\"42\") embed metadata directly on DOM nodes cleanly. JavaScript reads and updates them as camelCase properties via element.dataset.userId.",
        },
      ],
      syntaxBlocks: [
        `// Safe DOM Querying, textContent (XSS-Safe) & classList\nconst statusBanner = document.querySelector("#status-banner");\nconst userMessage = "<img src=x onerror=alert('XSS')> Hello!";\n\nif (statusBanner) {\n  // SAFE: renders literal characters, never executes HTML/JS\n  statusBanner.textContent = userMessage;\n  statusBanner.classList.add("banner--visible");\n  statusBanner.classList.toggle("banner--alert", true);\n}`,
        `// Building Safe DOM Trees with createElement & DocumentFragment\nconst listEl = document.querySelector("#student-list");\nconst students = [{ id: 1, name: "Aarav" }, { id: 2, name: "Priya" }];\n\nconst fragment = document.createDocumentFragment();\nfor (const student of students) {\n  const li = document.createElement("li");\n  li.className = "student-row";\n  li.dataset.studentId = String(student.id);\n  li.textContent = student.name;\n  fragment.append(li);\n}\nlistEl?.replaceChildren(fragment);`,
        `// Scoped Component Queries & Attributes\nconst card = document.querySelector("[data-card-id='101']");\nconst titleEl = card?.querySelector(".card-title");\nconst actionBtn = card?.querySelector("button");\n\nif (titleEl && actionBtn) {\n  titleEl.textContent = "Updated Module";\n  actionBtn.setAttribute("aria-pressed", "true");\n  actionBtn.disabled = false;\n}`,
      ],
      examples:
        "Example 1 — Preventing XSS Injection with textContent:\nconst el = document.createElement(\"p\");\nel.textContent = \"<script>alert('hack')</script>Safe\";\nconsole.log(el.innerHTML);\n// Output: &lt;script&gt;alert('hack')&lt;/script&gt;Safe\n\nExample 2 — Toggling Modal Visibility via classList:\nfunction setModalOpen(modalEl, isOpen) {\n  modalEl.classList.toggle(\"hidden\", !isOpen);\n  modalEl.setAttribute(\"aria-hidden\", String(!isOpen));\n}\n// Calling setModalOpen(modal, true) removes 'hidden' and sets aria-hidden=\"false\"\n\nExample 3 — Reading Custom data-* Attributes:\n// <button data-course-id=\"react-101\" data-tier=\"pro\">Enroll</button>\n// const { courseId, tier } = btn.dataset;\n// Output: courseId = \"react-101\", tier = \"pro\"",
      practicalDemo:
        "1. Create an HTML page with an `<input id=\"note-input\">`, `<button id=\"add-btn\">`, and `<ul id=\"notes\">`.\n2. Use `document.querySelector` to grab all three nodes and attach `textContent` (not `innerHTML`) when creating each `<li>` via `document.createElement(\"li\")`.\n3. Test typing `<b>Bold?</b> <img src=x onerror=alert(1)>` into the input and confirm it renders safely as literal text without executing.\n4. Render a batch of 20 items using `document.createDocumentFragment()` and `ul.append(fragment)`, toggling an `.is-highlighted` class via `classList.toggle()`.",
      realWorldUseCases:
        "Even though frameworks like React abstract direct DOM calls, understanding `querySelector`, `DocumentFragment`, and `textContent` XSS defense is essential when integrating third-party charts (D3/Chart.js), building lightweight browser extensions, or auditing security vulnerabilities in vanilla widgets.",
      summary:
        "Query elements with `querySelector`/`querySelectorAll`, style them cleanly via `classList`, construct dynamic nodes with `createElement` + `DocumentFragment`, and always use `textContent` for untrusted strings so XSS payloads are neutralized automatically.",
    },
    "Events and Delegation": {
      introduction:
        "Interactive web applications respond to user actions—clicks, form submissions, keystrokes, and pointer movements—through the browser's Event model. Using `addEventListener`, JavaScript decouples behavior from HTML markup and allows multiple independent handlers to subscribe cleanly to the same element.\n\nAs interfaces grow to render dozens or hundreds of dynamic list rows, attaching individual listeners to every button wastes memory and breaks whenever new items are added later. **Event Delegation** solves both problems by exploiting **event bubbling**: a single listener placed on a stable parent container inspects `event.target.closest(...)` to handle actions for current and future child elements alike.",
      explanation:
        "### How It Works\nWhen a user clicks a `<button>` nested inside `<li>` inside `<ul>`, the browser dispatches the event in three phases:\n1. **Capturing Phase:** Travels top-down from `window` → `document` → `<ul>` → `<li>` toward the target (listeners fire here only if `{ capture: true }` is passed).\n2. **Target Phase:** Arrives at the actual clicked node (`event.target`).\n3. **Bubbling Phase:** Travels back upward from `<button>` → `<li>` → `<ul>` → `document` → `window` (the default phase for `addEventListener`).\n\nKey event controls include:\n- **`event.target` vs. `event.currentTarget`:** `event.target` is the exact deepest node clicked (e.g., an `<svg>` icon *inside* a delete button); `event.currentTarget` is the element to which the listener is attached.\n- **`event.preventDefault()`:** Cancels the browser's default action (such as reloading the page on `<form>` `submit` or following `<a href>`).\n- **`event.stopPropagation()`:** Halts further bubbling/capturing up or down the DOM tree (use sparingly—it can break analytics or global dropdown-close handlers).\n\n### Key Comparison / Rules\n- **Direct Listeners vs. Event Delegation:** Direct listeners on 500 table rows allocate 500 closures and miss dynamically added rows. One delegated listener on `<tbody>` using `const btn = e.target.closest('[data-action]')` handles all 500+ rows—and any future rows—with O(1) memory.\n- **Always use `.closest(selector)` in delegation:** Clicking an icon or `<span>` inside `<button class=\"delete-btn\">` makes `e.target` the `<span>`, not the `<button>`. `e.target.closest('.delete-btn')` climbs upward safely to find the button (returning `null` if clicked elsewhere).\n- **Clean Listener Removal:** Passing `{ signal: abortController.signal }` to `addEventListener` lets you tear down multiple listeners cleanly with `controller.abort()`.\n\n### Common Mistakes & Fixes\n- **Forgetting `e.preventDefault()` in `submit` handlers:** Clicking submit reloads the entire page and wipes in-memory state. Call `e.preventDefault()` on line 1 of every SPA form handler.\n- **Checking `e.target.matches('.btn')` without `.closest()`:** Fails whenever the user clicks a nested icon or text wrapper inside `.btn`. Fix with `const btn = e.target.closest('.btn'); if (!btn || !container.contains(btn)) return;`.\n- **Overusing `e.stopPropagation()`:** Prevents outside-click listeners from closing open menus when clicking inside another widget.",
      concepts: [
        {
          term: "addEventListener & Options",
          detail: "Registers an event callback on a DOM target without overwriting existing handlers like inline onclick properties do. Its third options object supports { once: true } for auto-removal, { capture: true } for top-down interception, and { signal } for AbortController cleanup.",
        },
        {
          term: "Capturing vs. Bubbling Phases",
          detail: "Events propagate down from window to the target during capturing and climb back up to window during bubbling. Most application handlers run during the default bubbling phase, enabling parent containers to observe child interactions.",
        },
        {
          term: "event.target vs. currentTarget",
          detail: "event.target points to the innermost element that originated the interaction, whereas event.currentTarget always points to the element currently running the listener. Distinguishing the two is critical when buttons contain nested spans or icons.",
        },
        {
          term: "event.preventDefault()",
          detail: "Suppresses native browser behavior associated with an event, such as full-page reloads on form submission or navigation on anchor clicks. It does not stop the event from bubbling unless stopPropagation is also called.",
        },
        {
          term: "Parent Event Delegation",
          detail: "Attaches a single listener to a persistent ancestor container to handle interactions across many dynamic child elements. By reading metadata from data-* attributes, one handler serves hundreds of items cleanly without re-binding after DOM updates.",
        },
        {
          term: "Element.closest() Guarding",
          detail: "Traverses upward from event.target through ancestors (including itself) to return the nearest element matching a CSS selector. Pairing e.target.closest(selector) with a container.contains(match) check makes delegated clicks rock-solid even with nested icons.",
        },
      ],
      syntaxBlocks: [
        `// Form Submission with preventDefault() & Keyboard Handling\nconst form = document.querySelector("#search-form");\n\nform?.addEventListener("submit", (event) => {\n  event.preventDefault(); // Stops native GET/POST page reload\n  const data = new FormData(event.currentTarget);\n  console.log("Searching for:", data.get("query"));\n});\n\ndocument.addEventListener("keydown", (event) => {\n  if (event.key === "Escape") console.log("Close active modal");\n});`,
        `// Parent Event Delegation with closest() & data-* Actions\nconst taskList = document.querySelector("#task-list");\n\ntaskList?.addEventListener("click", (event) => {\n  const actionBtn = event.target.closest("[data-action]");\n  if (!actionBtn || !taskList.contains(actionBtn)) return;\n\n  const row = actionBtn.closest("[data-task-id]");\n  const taskId = row?.dataset.taskId;\n  const action = actionBtn.dataset.action;\n\n  if (action === "toggle") console.log("Toggle task:", taskId);\n  if (action === "delete") row?.remove();\n});`,
        `// Capturing vs Bubbling & AbortController Cleanup\nconst controller = new AbortController();\nconst outer = document.querySelector("#outer");\n\nouter?.addEventListener(\n  "click",\n  () => console.log("1. Capturing phase (top-down)"),\n  { capture: true, signal: controller.signal }\n);\nouter?.addEventListener(\n  "click",\n  () => console.log("2. Bubbling phase (bottom-up)"),\n  { signal: controller.signal }\n);\n// Later: controller.abort(); removes both listeners cleanly`,
      ],
      examples:
        "Example 1 — Delegating Clicks Inside Nested Button Icons:\n// <ul id=\"menu\"><li><button data-id=\"7\"><span>Delete</span></button></li></ul>\n// Clicking <span> sets e.target = <span>, but e.target.closest('button') finds <button>\nfunction handleMenuClick(e) {\n  const btn = e.target.closest(\"button[data-id]\");\n  if (!btn) return;\n  console.log(\"Clicked item:\", btn.dataset.id);\n}\n// Output (when span clicked): Clicked item: 7\n\nExample 2 — Stopping Propagation Only for Nested Card Actions:\n// Clicking 'Favorite' inside a clickable card shouldn't open the card detail page\nfunction onFavClick(e) {\n  e.stopPropagation();\n  console.log(\"Toggled favorite only\");\n}\n// Output: Toggled favorite only\n\nExample 3 — One-Time Initialization Listener:\n// btn.addEventListener(\"click\", () => console.log(\"Initialized once\"), { once: true });\n// Output (1st click): Initialized once | (2nd click): (nothing logged)",
      practicalDemo:
        "1. Create a `<ul id=\"board\">` containing 3 `<li>` items, each with a `<button data-action=\"delete\"><span>Remove</span></button>`.\n2. Attach **one** `click` listener on `#board` using `e.target.closest(\"[data-action='delete']\")` to delete the parent `<li>` even when clicking the inner `<span>`.\n3. Add a button that dynamically appends a 4th `<li>` and verify deletion works immediately without attaching any new listener.\n4. Wire a `<form>` listener calling `event.preventDefault()` and reading the input via `new FormData(event.currentTarget)`.",
      realWorldUseCases:
        "Data tables, Kanban boards, chat message feeds, and interactive calendars delegate click, contextmenu, and focus events to container elements so rendering thousands of rows stays instantaneous. Even React itself implements synthetic event delegation at the root container rather than attaching thousands of native DOM listeners.",
      summary:
        "Register handlers with `addEventListener`, cancel default browser navigation or reloads using `preventDefault()`, and leverage bubbling with `event.target.closest()` on parent containers to handle unlimited dynamic child elements cleanly.",
    },
    "Web Storage and JSON": {
      introduction:
        "Browser applications often need to persist user preferences, draft form entries, theme selections, or offline task lists across page reloads without round-tripping to a backend database on every keystroke. The Web Storage API (`localStorage` and `sessionStorage`) provides synchronous key-value string storage scoped securely by origin (protocol + domain + port).\n\nBecause Web Storage only stores **strings**, JavaScript pairs it with `JSON.stringify()` and `JSON.parse()` to serialize and restore structured objects and arrays. Writing defensive `try/catch` wrappers around both parsing and storage writes protects your app from corrupted storage strings, disabled private-browsing storage, and quota limits.",
      explanation:
        "### How It Works\nJSON (JavaScript Object Notation) is a lightweight, language-independent text format requiring **double-quoted** keys and values—supporting objects, arrays, strings, numbers, booleans, and `null` (never `undefined`, functions, comments, or trailing commas).\n- **`JSON.stringify(value, replacer?, space?)`:** Converts in-memory JS data into a JSON string (`JSON.stringify(data, null, 2)` pretty-prints with 2-space indentation). Properties holding `undefined` or functions are omitted from objects and turned into `null` inside arrays.\n- **`JSON.parse(text)`:** Parses valid JSON text back into live JavaScript objects/arrays—throwing a `SyntaxError` immediately if the string is malformed.\n- **`localStorage` vs. `sessionStorage`:**\n  - **`localStorage`:** Persists indefinitely across browser restarts and shared tabs of the same origin until explicitly cleared (`removeItem` / `clear`).\n  - **`sessionStorage`:** Isolated to a single browser tab/session—survives page refreshes (`F5`), but wipes automatically when that tab closes.\n\n### Key Comparison / Rules\n- **Storage Capacity & Security:** Both offer roughly 5–10 MB per origin and are **synchronously accessible to any JavaScript running on the page**. Consequently, **never store sensitive secrets, passwords, or raw authentication tokens in `localStorage`** if your app is exposed to XSS; prefer `HttpOnly` cookies for auth.\n- **Cross-Tab Sync:** Writing to `localStorage` fires a `window` `'storage'` event in *other* open tabs of the same origin, allowing instant multi-tab logout or theme synchronization.\n- **Safe Read/Write Pattern:** Always wrap `JSON.parse` in `try/catch` returning a safe fallback (`[]` or `{}`), and wrap `setItem` in `try/catch` to handle `QuotaExceededError` or restricted iframe contexts.\n\n### Common Mistakes & Fixes\n- **Storing an object directly without `JSON.stringify`:** `localStorage.setItem('user', { name: 'A' })` stores the literal broken string `\"[object Object]\"`, crashing `JSON.parse` later! Fix by always calling `JSON.stringify(value)`.\n- **Calling `JSON.parse(localStorage.getItem('k'))` directly without null/try-catch guards:** If `'k'` doesn't exist yet, `getItem` returns `null`, and if corrupt data was saved manually, `JSON.parse` throws an uncaught `SyntaxError` that crashes app startup.\n- **Expecting `Date` instances to revive automatically:** `JSON.parse` restores dates as ISO strings; wrap timestamps with `new Date(obj.createdAt)` or use a `reviver` function.",
      concepts: [
        {
          term: "JSON.stringify Serialization",
          detail: "Converts JavaScript values into strict UTF-8 JSON text suitable for network payloads and Web Storage. It automatically drops undefined object properties and functions, and respects custom toJSON() methods such as on Date objects.",
        },
        {
          term: "JSON.parse Deserialization",
          detail: "Reconstructs live JavaScript objects, arrays, and primitives from a valid JSON-formatted string. Because any trailing comma, single quote, or truncated text triggers a SyntaxError, parsing untrusted or persisted strings always belongs inside a try/catch block.",
        },
        {
          term: "localStorage Persistence",
          detail: "Origin-scoped synchronous key-value storage that survives browser restarts and shares data across all tabs on the same origin. Ideal for non-sensitive UI state like theme mode, sidebar collapse flags, and offline draft caches.",
        },
        {
          term: "sessionStorage Isolation",
          detail: "Tab-scoped key-value storage that persists across reloads within one tab but is automatically erased once the tab closes. Perfect for temporary multi-step checkout wizards or one-session filter state that shouldn't leak into newly opened tabs.",
        },
        {
          term: "Safe Try/Catch Storage Wrapper",
          detail: "A reusable helper encapsulating null checks, JSON.parse error recovery, and QuotaExceededError protection during writes. Returning a default fallback on parse failure guarantees corrupted local storage never bricks application boot.",
        },
        {
          term: "Origin Scope & XSS Caution",
          detail: "Web Storage isolates data strictly by protocol, host, and port, blocking external domains from reading keys. However, because any inline script on the same origin can read localStorage, sensitive credentials belong in HttpOnly cookies rather than Web Storage.",
        },
      ],
      syntaxBlocks: [
        `// Safe Storage Helper Module (Handles Null, Corrupt JSON & Quota Errors)\nexport function readStorage(key, fallback) {\n  try {\n    const raw = localStorage.getItem(key);\n    if (raw === null) return fallback;\n    return JSON.parse(raw);\n  } catch (err) {\n    console.warn(\`Failed to parse storage key "\${key}":\`, err);\n    return fallback;\n  }\n}\n\nexport function writeStorage(key, value) {\n  try {\n    localStorage.setItem(key, JSON.stringify(value));\n    return true;\n  } catch (err) {\n    console.error("Storage write failed (quota/privacy mode):", err);\n    return false;\n  }\n}`,
        `// localStorage vs sessionStorage Lifecycle\n// Persists across browser close/reopen\nlocalStorage.setItem("theme", JSON.stringify({ mode: "dark", fontSize: 16 }));\n\n// Persists across page refresh, cleared when tab closes\nsessionStorage.setItem("wizardStep", "2");\nsessionStorage.removeItem("wizardStep");`,
        `// JSON Serialization Nuances & Cross-Tab Storage Sync\nconst record = {\n  id: 42,\n  createdAt: new Date(),\n  skipMe: undefined,\n  fn: () => {}\n};\nconst json = JSON.stringify(record, null, 2); // Drops skipMe and fn; Date becomes ISO string\n\nwindow.addEventListener("storage", (e) => {\n  if (e.key === "theme") console.log("Theme updated in another tab:", e.newValue);\n});`,
      ],
      examples:
        "Example 1 — Recovering Gracefully from Corrupt LocalStorage:\nfunction safeParse(str, fallback) {\n  try { return str ? JSON.parse(str) : fallback; }\n  catch { return fallback; }\n}\nconsole.log(safeParse(\"{bad json\", []), safeParse(\"[1,2]\", []));\n// Output: [] [1, 2]\n\nExample 2 — What JSON.stringify Keeps vs Drops:\nconst sample = { a: 1, b: undefined, c: null, d: () => 5 };\nconsole.log(JSON.stringify(sample));\n// Output: {\"a\":1,\"c\":null}\n\nExample 3 — Updating a Persisted Preferences Object:\nconst prefs = { theme: \"light\", compact: false };\nconst updated = { ...prefs, theme: \"dark\" };\nconsole.log(JSON.stringify(updated));\n// Output: {\"theme\":\"dark\",\"compact\":false}",
      practicalDemo:
        "1. Implement `readStorage(key, fallback)` and `writeStorage(key, value)` using `try/catch` around `JSON.parse` and `JSON.stringify`.\n2. Save a settings object `{ theme: \"dark\", itemsPerPage: 25 }` to `localStorage`, reload the page, and read it back cleanly.\n3. In DevTools Application → Local Storage, intentionally corrupt the value to `\"{broken\"` and refresh to confirm `readStorage` recovers to the fallback without throwing.\n4. Save a temporary step counter to `sessionStorage`, refresh the tab (still present), then open a duplicate tab to confirm `sessionStorage` is isolated per tab.",
      realWorldUseCases:
        "Web apps use `localStorage` to persist dark/light themes instantaneously before React renders (preventing white flashes), preserve shopping cart items for guest users, and cache unsaved blog drafts. `sessionStorage` stores transient OAuth PKCE verifiers or multi-step onboarding progress scoped cleanly to a single browser tab.",
      summary:
        "Always serialize objects with `JSON.stringify` before writing to `localStorage` or `sessionStorage`, and wrap `JSON.parse` and `setItem` in `try/catch` helpers with safe fallbacks. Choose `localStorage` for cross-session preferences, `sessionStorage` for single-tab flows, and never store sensitive secrets in Web Storage.",
    },
    "Promises and Async Await": {
      introduction:
        "Network requests, file reads, and timers cannot block JavaScript's single main thread without freezing the entire user interface. A **Promise** is an object representing the eventual completion or failure of an asynchronous operation, replacing deeply nested callback pyramids ('callback hell') with composable chains and clean `async/await` syntax.\n\nIn production apps, mastering asynchronous JavaScript goes far beyond putting `await` before `fetch()`. Knowing that `fetch()` **does not reject on HTTP 404/500 errors**, catching failures properly with `try/catch`, and running independent requests concurrently with `Promise.all()` prevents silent failures and sluggish sequential waterfalls.",
      explanation:
        "### How It Works\nA `Promise` transitions strictly once through three states: **`pending`** (in progress), **`fulfilled`** (resolved with a value), or **`rejected`** (failed with an error reason)—once settled (`fulfilled` or `rejected`), its outcome is immutable.\n- **Consuming Promises:** `.then(onFulfilled)` handles success, `.catch(onRejected)` handles errors anywhere upstream, and `.finally(cleanup)` runs regardless of outcome (ideal for hiding loading spinners).\n- **`async / await`:** Marking a function `async` makes it automatically return a `Promise`. Inside it, `await expr` pauses execution of that function (without blocking the main thread!) until the Promise settles, letting you write linear `try / catch / finally` blocks.\n- **`fetch()` + `res.ok` Checks:** `fetch(url)` only rejects on network disconnection or CORS/abort failures—an HTTP `404 Not Found` or `500 Internal Server Error` still *resolves* with `res.ok === false`! Always check `if (!res.ok) throw new Error(...)` before calling `await res.json()`.\n- **Concurrency Combinators:**\n  - `Promise.all([p1, p2])`: Runs promises in parallel and fulfills with all results—or rejects immediately if *any* rejects (fail-fast).\n  - `Promise.allSettled([p1, p2])`: Waits for every promise and returns `{ status: 'fulfilled' | 'rejected', value | reason }` for each.\n  - `Promise.race([p1, p2])`: Settles with the very first promise to finish (great for request timeouts).\n\n### Key Comparison / Rules\n- **Sequential `await` vs. Parallel `Promise.all`:** Writing `const a = await fetchA(); const b = await fetchB();` forces `fetchB` to wait for `fetchA` (total time = A + B). Launching both first via `const [a, b] = await Promise.all([fetchA(), fetchB()])` cuts latency to `max(A, B)`.\n- **Always pass `AbortSignal` or timeouts for hanging requests:** `fetch(url, { signal: AbortSignal.timeout(5000) })` aborts stalled calls cleanly.\n\n### Common Mistakes & Fixes\n- **Forgetting `if (!res.ok)` after `fetch()`:** Calling `res.json()` on a 500 HTML error page throws a confusing `SyntaxError: Unexpected token '<'` instead of a clear HTTP error.\n- **Missing `await` before `res.json()` or async calls:** Assigning `const data = res.json();` gives you a pending Promise, not the parsed JSON.\n- **Using `array.forEach(async (item) => ...)`:** `forEach` ignores returned promises and finishes immediately! Fix with `await Promise.all(items.map(async (item) => ...))` for parallel execution or `for...of` for sequential execution.",
      concepts: [
        {
          term: "Promise Lifecycle States",
          detail: "Every Promise starts in a pending state and settles permanently into either fulfilled (with a resolved value) or rejected (with an Error reason). Once settled, subsequent resolve or reject calls are ignored, guaranteeing predictable single-shot execution.",
        },
        {
          term: "async / await Syntax",
          detail: "Syntactic sugar built directly atop Promises that lets asynchronous code read sequentially inside standard try/catch/finally blocks. An async function always wraps its return value inside a Promise and suspends only its own execution at each await expression.",
        },
        {
          term: "fetch() + res.ok Validation",
          detail: "The standard browser HTTP client returns a Response Promise that rejects only on network/abort errors, not on HTTP 4xx or 5xx status codes. Production callers must inspect response.ok (status 200-299) and throw an explicit Error before parsing the body.",
        },
        {
          term: "Promise.all (Parallel Fail-Fast)",
          detail: "Accepts an iterable of Promises and runs them concurrently, resolving to an ordered array of results once every task succeeds. If any single Promise rejects, Promise.all rejects immediately without waiting for slower siblings.",
        },
        {
          term: "Promise.allSettled & Promise.race",
          detail: "Promise.allSettled waits for every task to finish and reports individual fulfilled or rejected outcomes, ideal for batch dashboards where partial success is acceptable. Promise.race resolves or rejects with whichever Promise settles first, commonly used to enforce timeouts.",
        },
        {
          term: "AbortController Cancellation",
          detail: "Provides an AbortSignal token passed into fetch(url, { signal }) so in-flight HTTP requests can be cancelled when a user navigates away or types a newer search query. Cancelling stale requests prevents out-of-order race conditions and wasted bandwidth.",
        },
      ],
      syntaxBlocks: [
        `// Production fetch() Helper with res.ok Check & try/catch/finally\nasync function fetchJson(url, options = {}) {\n  const res = await fetch(url, {\n    ...options,\n    headers: { "Content-Type": "application/json", ...options.headers }\n  });\n\n  if (!res.ok) {\n    throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);\n  }\n  return res.json();\n}\n\nasync function loadProfile(userId) {\n  try {\n    const user = await fetchJson(\`/api/users/\${userId}\`);\n    console.log("Loaded:", user.name);\n  } catch (err) {\n    console.error("Request failed:", err.message);\n  } finally {\n    console.log("Hide loading spinner");\n  }\n}`,
        `// Concurrent Requests with Promise.all vs Promise.allSettled\nasync function loadDashboard(userId) {\n  // Parallel execution (much faster than sequential awaits!)\n  const [profile, courses] = await Promise.all([\n    fetchJson(\`/api/users/\${userId}\`),\n    fetchJson(\`/api/users/\${userId}/courses\`)\n  ]);\n  return { profile, courses };\n}\n\nasync function loadOptionalWidgets(urls) {\n  const outcomes = await Promise.allSettled(urls.map(u => fetchJson(u)));\n  return outcomes\n    .filter(r => r.status === "fulfilled")\n    .map(r => r.value);\n}`,
        `// Creating a Custom Promise & Timeout Wrapper\nconst delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\n\nasync function fetchWithTimeout(url, ms = 4000) {\n  const controller = new AbortController();\n  const timer = setTimeout(() => controller.abort(), ms);\n  try {\n    return await fetchJson(url, { signal: controller.signal });\n  } finally {\n    clearTimeout(timer);\n  }\n}`,
      ],
      examples:
        "Example 1 — Sequential Waterfall vs Parallel Promise.all:\nconst wait = (ms, val) => new Promise(r => setTimeout(() => r(val), ms));\nasync function runParallel() {\n  const [a, b] = await Promise.all([wait(50, \"Users\"), wait(50, \"Posts\")]);\n  console.log(a, b); // Completes in ~50ms total instead of ~100ms\n}\nrunParallel();\n// Output: Users Posts\n\nExample 2 — Catching HTTP 404 Explicitly:\nasync function checkOk(fakeRes) {\n  if (!fakeRes.ok) throw new Error(\"Status \" + fakeRes.status);\n  return \"Success\";\n}\ncheckOk({ ok: false, status: 404 }).catch(e => console.log(\"Caught:\", e.message));\n// Output: Caught: Status 404\n\nExample 3 — Partial Resilience with Promise.allSettled:\nPromise.allSettled([Promise.resolve(10), Promise.reject(new Error(\"Down\"))])\n  .then(res => console.log(res.map(r => r.status)));\n// Output: [\"fulfilled\", \"rejected\"]",
      practicalDemo:
        "1. Write an `async function getPost(id)` that fetches `https://jsonplaceholder.typicode.com/posts/${id}`, verifies `if (!res.ok) throw ...`, and logs the parsed JSON inside `try/catch/finally`.\n2. Test calling `getPost(999999)` to verify your `res.ok` check throws a clear HTTP 404 error instead of failing silently.\n3. Fetch posts `1`, `2`, and `3` concurrently via `Promise.all` and compare execution duration using `console.time` against 3 sequential `await` calls.\n4. Wrap one rejecting promise alongside two resolving promises inside `Promise.allSettled` and filter out only fulfilled values.",
      realWorldUseCases:
        "Full-stack React dashboards load user profile, notifications, and analytics endpoints simultaneously using `Promise.all` during page boot, while batch webhook or telemetry jobs use `Promise.allSettled` so one failing microservice never blocks sibling widgets from rendering.",
      summary:
        "Promises transition once from `pending` to `fulfilled` or `rejected`, and `async/await` lets you handle them cleanly with `try/catch/finally`. Always verify `res.ok` on `fetch()` responses, run independent requests concurrently with `Promise.all()`, and use `AbortController` to cancel stale or timed-out calls.",
    },
    "Advanced JavaScript": {
      introduction:
        "Once you master syntax and asynchronous `fetch()` flows, senior JavaScript engineering focuses on execution scheduling, UI responsiveness, and clean modular architecture. Understanding the **Event Loop**—how the Call Stack interacts with the **Microtask Queue** (Promises) and **Macrotask Queue** (`setTimeout`, DOM events)—explains exact asynchronous execution order and why heavy synchronous code freezes animations.\n\nAlongside Event Loop mastery, production frontends depend on **Debounce** and **Throttle** utilities to tame high-frequency events (typing, scrolling, window resizing), and **ES Modules (`export`/`import`)** to organize code into tree-shakeable, dependency-explicit files.",
      explanation:
        "### How It Works\nJavaScript runs one frame at a time on a single Call Stack, yet handles non-blocking I/O via the **Event Loop**:\n1. **Call Stack:** Executes synchronous frames first until completely empty.\n2. **Microtask Queue (High Priority):** Promise `.then/.catch/.finally` callbacks and `queueMicrotask()` callbacks sit here. Every time the Call Stack clears, the Event Loop drains the **entire Microtask Queue** (including newly queued microtasks!) before painting the screen or running a single macrotask.\n3. **Macrotask (Task) Queue:** `setTimeout`, `setInterval`, and I/O/UI events execute one task per Event Loop turn, yielding back to microtasks and browser rendering between turns.\n\nBeyond scheduling, two rate-limiting patterns protect performance:\n- **Debounce:** Delays invoking a function until *after* `delay` milliseconds have elapsed since the last trigger (e.g., search autocomplete waiting 300ms after the user stops typing).\n- **Throttle:** Guarantees a function executes *at most once* every `interval` milliseconds during continuous activity (e.g., scroll progress indicator or window resize).\n- **ES Modules (`export` / `import`):** Enable static `import { fn } from './utils.js'` (named exports) and `import Main from './Main.js'` (default exports). Module dependencies are statically analyzable for bundler tree-shaking and execute in strict mode once per module graph.\n\n### Key Comparison / Rules\n- **Debounce vs. Throttle:** Use **debounce** when you only care about the *final* settled input (live search API calls, auto-save drafts). Use **throttle** when you want smooth *periodic* updates during continuous streams (infinite scroll check, mouse drag telemetry).\n- **Named Exports vs. Default Exports:** Prefer **named exports** (`export function formatPrice...`) for utilities and multi-export files so IDEs auto-import exact names and bundlers tree-shake unused exports easily.\n\n### Common Mistakes & Fixes\n- **Starving the browser render loop with recursive microtasks:** Scheduling microtasks infinitely prevents macrotasks and UI repaints from ever running.\n- **Re-creating `debounce(fn, 300)` inside an event handler or React render:** Creates a brand-new timer closure on every keystroke so debouncing never cancels the previous timer! Create the debounced function *once* outside the handler (or memoize it).\n- **Omitting `.js` extension in native browser ES Modules:** Browser ESM requires explicit relative paths (`./math.js`), whereas bundlers like Vite resolve extensionless imports (`./math`).",
      concepts: [
        {
          term: "Event Loop & Call Stack",
          detail: "The runtime coordination mechanism that continuously monitors the synchronous Call Stack and dispatches queued asynchronous callbacks once the stack empties. Because JavaScript is single-threaded, long synchronous loops block both microtasks and browser frame repaints.",
        },
        {
          term: "Microtasks vs. Macrotasks",
          detail: "Promise continuations and queueMicrotask callbacks populate the high-priority Microtask Queue, which drains completely after every synchronous task before the next repaint. Macrotasks such as setTimeout and DOM events run one at a time across separate Event Loop ticks.",
        },
        {
          term: "Debounce Pattern",
          detail: "A closure-based wrapper that cancels pending timers on every rapid trigger and invokes the wrapped callback only after a quiet pause of N milliseconds. It dramatically cuts redundant network requests in search-as-you-type inputs and resize recalculations.",
        },
        {
          term: "Throttle Pattern",
          detail: "A rate-limiting wrapper that allows a function to fire immediately (or on a regular cadence) at most once per configured millisecond window regardless of trigger burst frequency. Essential for scroll listeners, pointer tracking, and double-click submission guards.",
        },
        {
          term: "ES Modules (export / import)",
          detail: "Standardized ECMAScript module syntax providing lexical file isolation, strict mode by default, and static dependency graphs. Static imports enable modern bundlers like Vite to eliminate dead code automatically via tree shaking.",
        },
        {
          term: "Named vs. Default Exports",
          detail: "Named exports bind explicit identifiers that callers import inside curly braces and rename safely via aliases, promoting consistent naming across large codebases. A module may also declare at most one default export, typically reserved for primary page components or top-level entrypoints.",
        },
      ],
      syntaxBlocks: [
        `// Event Loop Execution Order: Sync -> Microtasks -> Macrotasks\nconsole.log("1. Sync start");\n\nsetTimeout(() => console.log("4. Macrotask (setTimeout 0ms)"), 0);\n\nPromise.resolve()\n  .then(() => console.log("2. Microtask 1"))\n  .then(() => console.log("3. Microtask 2"));\n\nconsole.log("1b. Sync end");\n// Exact output order: 1. Sync start -> 1b. Sync end -> 2. Microtask 1 -> 3. Microtask 2 -> 4. Macrotask`,
        `// Production Debounce & Throttle Implementations (Closures)\nexport function debounce(fn, delay = 300) {\n  let timerId;\n  return (...args) => {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => fn(...args), delay);\n  };\n}\n\nexport function throttle(fn, interval = 200) {\n  let lastTime = 0;\n  return (...args) => {\n    const now = Date.now();\n    if (now - lastTime >= interval) {\n      lastTime = now;\n      fn(...args);\n    }\n  };\n}`,
        `// ES Modules: Named & Default Exports + Aliased Imports\n// --- mathUtils.js ---\nexport const TAX_RATE = 0.18;\nexport function addTax(amount) { return amount * (1 + TAX_RATE); }\nexport default function formatINR(n) { return \`₹\${n.toFixed(2)}\`; }\n\n// --- checkout.js ---\n// import formatINR, { TAX_RATE, addTax as computeGross } from "./mathUtils.js";`,
      ],
      examples:
        "Example 1 — Predicting Exact Event Loop Output:\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nPromise.resolve().then(() => console.log(\"C\"));\nconsole.log(\"D\");\n// Output: A, D, C, B\n\nExample 2 — Debouncing Search Input Queries:\n// const search = debounce((q) => console.log(\"Fetch:\", q), 300);\n// Calling search(\"r\"), search(\"re\"), search(\"react\") within 50ms runs Fetch ONLY once:\n// Output (after 300ms): Fetch: react\n\nExample 3 — Throttling Scroll Handler:\n// const onScroll = throttle(() => console.log(\"Scroll Y:\", window.scrollY), 250);\n// Output: Logs at most 4 times per second even during continuous 60fps scrolling",
      practicalDemo:
        "1. Predict the exact output order of a snippet mixing 2 `console.log` statements, 2 `setTimeout(..., 0)`, and 2 `Promise.resolve().then(...)`, then run it to verify.\n2. Implement `debounce(fn, 400)` and wire it to an `<input>` `input` event so API logs fire only after typing stops.\n3. Implement `throttle(fn, 500)` and wire it to `window` `mousemove` or `scroll`, comparing raw event counts against throttled execution counts.\n4. Split `debounce` and `throttle` into `utils/timing.js` using named `export`s and import them into `main.js` via `<script type=\"module\">`.",
      realWorldUseCases:
        "Typeahead search bars (Google, Amazon, GitHub) use debouncing so typing a 10-letter query triggers 1 API request instead of 10, saving server load and eliminating race conditions. Infinite-scroll feeds and analytics trackers use throttling to sample viewport position cleanly without dropping frames.",
      summary:
        "The Event Loop always clears synchronous code first, drains the entire Microtask Queue (Promises) next, and executes one Macrotask (`setTimeout`/UI event) per turn. Use closure-based `debounce` for settled inputs, `throttle` for continuous streams, and ES Modules (`export`/`import`) for clean, tree-shakeable architecture.",
    },
    "Mini Project: Interactive To-Do Application": {
      introduction:
        "This capstone JavaScript project integrates state management, immutable array updates, DOM rendering, event delegation, and `localStorage` persistence into a responsive To-Do application. Instead of scattering DOM mutations ad hoc across click handlers, you will follow a **Single Source of Truth** architecture: every user action updates an in-memory `state` object, persists to `localStorage`, and invokes one pure `render()` function.\n\nBy combining `createElement` + `textContent` for XSS-safe rendering, parent event delegation for dynamically added rows, and derived filter counts (`All`, `Active`, `Completed`), this architecture mirrors the mental model used directly inside modern React applications.",
      explanation:
        "### How It Works\nOur application separates **State**, **Persistence**, **Actions**, and **Rendering** into four clear layers:\n- **State Shape (Single Source of Truth):** `{ tasks: [{ id, title, completed, createdAt }], filter: 'all' | 'active' | 'completed' }`. Derived stats (like `remainingCount`) are computed during `render()`, never stored separately!\n- **Safe Persistence:** On boot, `loadTasks()` reads and validates JSON from `localStorage` inside `try/catch`. Every state transition calls `saveTasks(state.tasks)` immediately afterward.\n- **XSS-Safe DOM Rendering (`render()`):** Filters `state.tasks` based on `state.filter`, builds each `<li>` with `document.createElement` and `span.textContent = task.title` (zero `innerHTML` on user text!), batches rows inside a `DocumentFragment`, and swaps them cleanly with `listEl.replaceChildren(fragment)`.\n- **Parent Event Delegation:** A single `click` listener on `#todo-list` inspects `e.target.closest('[data-action]')` to route `toggle` and `delete` actions using `li.dataset.id`, while a single listener on `#filter-bar` switches `state.filter`.\n\n### Key Comparison / Rules\n- **State-Driven Rendering vs. Direct DOM Patching:** Directly deleting an `<li>` without updating `state.tasks` causes deleted tasks to reappear on reload or filter switch. Always mutate/replace `state.tasks` first, persist, and re-render.\n- **Unique IDs via `crypto.randomUUID()`:** Generating IDs with `crypto.randomUUID()` avoids duplicate-key collisions if two tasks are added within the same millisecond (unlike `Date.now()`).\n\n### Common Mistakes & Fixes\n- **Allowing blank or whitespace-only tasks:** Always validate `const title = input.value.trim(); if (!title) return;` inside the `submit` handler.\n- **Using `innerHTML` to build task rows:** Typing `<img src=x onerror=alert(1)>` as a task would execute arbitrary JS. Use `createElement` + `textContent`.\n- **Attaching click listeners inside `render()`:** Re-attaching listeners on every render leaks memory and triggers duplicate deletes; attach delegated listeners **once** on the parent `<ul>` at startup.",
      concepts: [
        {
          term: "Single Source of Truth",
          detail: "Storing application data in one canonical JavaScript state structure rather than reading truth back out of DOM text or classes. Every UI update flows one way from state changes into persistence and rendering.",
        },
        {
          term: "Derived UI Metrics",
          detail: "Computing filtered lists and remaining-task counts dynamically inside render() from the master tasks array. Avoiding duplicate count variables prevents counter desynchronization bugs after edits or deletions.",
        },
        {
          term: "XSS-Safe Template Construction",
          detail: "Assembling dynamic task rows exclusively through document.createElement and textContent rather than string-interpolated innerHTML. User-typed angle brackets or script tags render harmlessly as literal text.",
        },
        {
          term: "Delegated Action Routing",
          detail: "Using one click handler on the parent task container paired with e.target.closest('[data-action]') and data-id attributes. Adding 100 tasks creates zero extra event listeners and preserves toggle/delete behavior across re-renders.",
        },
        {
          term: "Resilient Storage Hydration",
          detail: "Validating parsed JSON from localStorage with Array.isArray() inside a try/catch block during initial app boot. Corrupted browser storage gracefully resets to an empty array rather than crashing startup.",
        },
        {
          term: "Immutable State Transitions",
          detail: "Updating tasks via spread, map, and filter instead of mutating arrays in place. Clean transitions prepare you seamlessly for React's useState and useReducer patterns.",
        },
      ],
      syntaxBlocks: [
        `// State, Safe Storage & Pure State Actions (todoState.js)\nconst STORAGE_KEY = "vinix_todos_v1";\n\nexport function loadTasks() {\n  try {\n    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");\n    return Array.isArray(parsed) ? parsed : [];\n  } catch {\n    return [];\n  }\n}\n\nexport function saveTasks(tasks) {\n  try {\n    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));\n  } catch (e) {\n    console.error("Failed to save tasks:", e);\n  }\n}`,
        `// Pure Render Pipeline with DocumentFragment & XSS-Safe textContent\nexport function renderTodos(listEl, countEl, tasks, filter) {\n  const visible = tasks.filter((t) => {\n    if (filter === "active") return !t.completed;\n    if (filter === "completed") return t.completed;\n    return true;\n  });\n\n  const fragment = document.createDocumentFragment();\n  for (const task of visible) {\n    const li = document.createElement("li");\n    li.dataset.id = task.id;\n    li.className = task.completed ? "todo-item is-done" : "todo-item";\n\n    const toggleBtn = document.createElement("button");\n    toggleBtn.dataset.action = "toggle";\n    toggleBtn.textContent = task.completed ? "✓" : "○";\n\n    const span = document.createElement("span");\n    span.textContent = task.title; // XSS-safe\n\n    const delBtn = document.createElement("button");\n    delBtn.dataset.action = "delete";\n    delBtn.textContent = "Delete";\n\n    li.append(toggleBtn, span, delBtn);\n    fragment.append(li);\n  }\n  listEl.replaceChildren(fragment);\n  const activeCount = tasks.filter(t => !t.completed).length;\n  countEl.textContent = \`\${activeCount} item(s) left\`;\n}`,
        `// Controller Wiring: Form Submit + Parent Event Delegation\nlet state = { tasks: loadTasks(), filter: "all" };\n\nfunction commit(nextTasks, nextFilter = state.filter) {\n  state = { tasks: nextTasks, filter: nextFilter };\n  saveTasks(state.tasks);\n  renderTodos(listEl, countEl, state.tasks, state.filter);\n}\n\ntodoListEl.addEventListener("click", (e) => {\n  const btn = e.target.closest("[data-action]");\n  const id = btn?.closest("[data-id]")?.dataset.id;\n  if (!btn || !id) return;\n\n  if (btn.dataset.action === "toggle") {\n    commit(state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));\n  } else if (btn.dataset.action === "delete") {\n    commit(state.tasks.filter(t => t.id !== id));\n  }\n});`,
      ],
      examples:
        "Example 1 — Adding a Validated Task Immutably:\nfunction addTask(tasks, rawTitle) {\n  const title = rawTitle.trim();\n  if (!title) return tasks;\n  return [...tasks, { id: \"t1\", title, completed: false }];\n}\nconsole.log(addTask([], \"  Master JS Closures  \"));\n// Output: [{ id: \"t1\", title: \"Master JS Closures\", completed: false }]\n\nExample 2 — Derived Filter & Counter Calculation:\nconst tasks = [{ id: \"1\", completed: true }, { id: \"2\", completed: false }];\nconst active = tasks.filter(t => !t.completed);\nconsole.log(\"Active count:\", active.length);\n// Output: Active count: 1\n\nExample 3 — Clearing Completed Tasks in One Filter:\nconst remaining = tasks.filter(t => !t.completed);\nconsole.log(remaining);\n// Output: [{ id: \"2\", completed: false }]",
      practicalDemo:
        "1. Create `index.html` with a `<form id=\"todo-form\">`, `<input id=\"todo-input\">`, filter buttons (`all`, `active`, `completed`), `<span id=\"todo-count\">`, and `<ul id=\"todo-list\">`.\n2. Wire ES Modules (`main.js`) with `loadTasks()`, `saveTasks()`, `commit()`, and `renderTodos()` using `createElement` and `textContent`.\n3. Add 3 tasks, toggle 1 complete, switch between `Active` and `Completed` filters, and delete 1 task via parent event delegation.\n4. Refresh the browser tab and verify all tasks and completion states hydrate cleanly from `localStorage`.",
      realWorldUseCases:
        "This exact unidirectional flow (`Action -> Immutable State Update -> Persistence -> Pure Render`) is the architectural foundation behind React, Redux, and modern interactive widgets like shopping carts, issue trackers, and bookmark managers.",
      summary:
        "A production-grade vanilla To-Do app stores all data in one central state object, updates immutably, persists safely to `localStorage`, renders via `DocumentFragment` and `textContent` for XSS safety, and routes clicks through a single delegated parent listener.",
    },
  },
  "React.js": {
    "Introduction": {
      introduction:
        "React is a declarative JavaScript library for building composable, state-driven user interfaces. Instead of imperatively instructing the browser step-by-step on which DOM nodes to locate, mutate, create, or destroy after every click, you describe *what* the UI should look like for any given state snapshot—and React automatically synchronizes the real DOM to match.\n\nCreated at Facebook (Meta) to tame complex, fast-changing feeds and dashboards, React models an application as a tree of self-contained components connected by strict one-way data flow. Whenever state updates, React runs reconciliation against its lightweight Virtual DOM representation and commits only the minimal required changes to the live browser DOM.",
      explanation:
        "### How It Works\nReact separates UI construction into three predictable phases—**Trigger**, **Render**, and **Commit**:\n- **Declarative vs. Imperative UI:** In imperative vanilla DOM code, adding a notification requires manually querying the badge, updating text, toggling classes, and remembering to reset everything when cleared. In declarative React, your component returns `<Badge count={unread} />`, and React guarantees the rendered DOM always reflects `unread`.\n- **Virtual DOM & Reconciliation:** When a component re-renders, it returns a lightweight JavaScript object tree (React Elements). React diffs the newly produced tree against the previous Fiber tree—matching element types and `key` attributes—and batches only changed attributes or text nodes onto the real DOM.\n- **One-Way Data Flow:** Data flows strictly downward from parent components to child components via `props`, while user actions flow upward via callback functions passed down as props. Because children cannot silently mutate parent state, debugging state changes stays deterministic.\n\n### Key Comparison / Rules\n- **Trigger → Render → Commit Cycle:** Calling a state setter triggers a re-render; React executes your component functions purely in memory (the Render phase); then React applies minimal DOM mutations (the Commit phase) before the browser paints.\n- **UI = f(state):** Treat every React screen as a pure mathematical projection of current `props` and `state` rather than a sequence of manual DOM patches.\n- **Library vs. Framework:** React itself focuses strictly on the UI layer (`react` + `react-dom`); routing, server caching, and SSR are layered cleanly via tools like React Router, TanStack Query, or Next.js.\n\n### Common Mistakes & Fixes\n- **Mixing `document.querySelector` mutations inside React components:** Manually adding classes or removing `<li>` nodes directly breaks React's Fiber tree expectations. Always express visual changes through React state (`isOpen`, `items`).\n- **Assuming re-rendering destroys the entire DOM:** Re-rendering simply means React calls your component function again to diff Virtual DOM elements; untouched DOM inputs keep their focus and text.\n- **Trying to push data directly between sibling components:** Siblings cannot read each other's local state directly. Lift shared state up to their nearest common parent and pass props down.",
      concepts: [
        {
          term: "Declarative UI Paradigm",
          detail: "Describing the exact target UI structure for every state rather than writing step-by-step DOM mutation sequences. Eliminates out-of-sync screens because React derives the rendered interface directly from current state.",
        },
        {
          term: "Virtual DOM & Fiber Tree",
          detail: "An in-memory lightweight representation of the UI tree maintained by React to compare snapshots between renders. Fiber allows React to schedule, pause, and batch UI updates without unnecessarily touching slow real DOM nodes.",
        },
        {
          term: "Reconciliation Diffing",
          detail: "The heuristic algorithm React runs during render to determine the minimal set of DOM insertions, updates, and removals. When an element keeps the same tag or component type at the same position, React preserves its underlying DOM node and updates only changed attributes.",
        },
        {
          term: "One-Way Data Flow",
          detail: "Unidirectional architecture where state and props pass strictly top-down from ancestors to descendants. Child components communicate changes back upward solely by invoking callback functions provided by parents.",
        },
        {
          term: "Trigger, Render & Commit Phases",
          detail: "React's three-stage update lifecycle starting with a state trigger, followed by pure component re-execution (render), and ending with minimal real-DOM patching (commit). Keeping render pure allows React to safely re-run components without side effects.",
        },
        {
          term: "Component-Driven Architecture",
          detail: "Decomposing complex pages into small, reusable, independently testable UI units such as Navbar, SearchBar, and DataCard. Each unit encapsulates its own layout, local interaction state, and styling.",
        },
      ],
      syntaxBlocks: [
        `// Declarative React UI vs Imperative Vanilla DOM\nimport { useState } from "react";\n\nexport function LikeButton() {\n  const [liked, setLiked] = useState(false);\n  const [count, setCount] = useState(12);\n\n  function handleToggle() {\n    setLiked(prev => !prev);\n    setCount(prev => (liked ? prev - 1 : prev + 1));\n  }\n\n  // UI is strictly a function of (liked, count) state\n  return (\n    <button type="button" onClick={handleToggle} aria-pressed={liked}>\n      {liked ? "Liked" : "Like"} ({count})\n    </button>\n  );\n}`,
        `// One-Way Data Flow: Parent Owns State, Child Receives Props & Callback\nfunction StatusBadge({ online }) {\n  return <span>{online ? "Online" : "Offline"}</span>;\n}\n\nexport function ProfilePanel() {\n  const [isOnline, setIsOnline] = useState(true);\n  return (\n    <section>\n      <StatusBadge online={isOnline} />\n      <button onClick={() => setIsOnline(prev => !prev)}>Toggle Status</button>\n    </section>\n  );\n}`,
        `// React Entry Point Mounting the Virtual DOM Root\nimport { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport App from "./App";\n\nconst rootElement = document.getElementById("root");\ncreateRoot(rootElement).render(\n  <StrictMode>\n    <App />\n  </StrictMode>\n);`,
      ],
      examples:
        "Example 1 — UI as a Pure Function of State:\n// When status = \"loading\", renders Spinner; when status = \"ready\", renders Content\nfunction View({ status }) {\n  return status === \"loading\" ? <p>Loading...</p> : <p>Dashboard Ready</p>;\n}\n// Output (<View status=\"loading\" />): <p>Loading...</p>\n\nExample 2 — Minimal DOM Commit During Re-render:\n// Updating `count` from 1 to 2 inside <div><h1>Title</h1><p>Count: {count}</p></div>\n// Output: React leaves <h1>Title</h1> untouched and updates ONLY the text node inside <p>\n\nExample 3 — Unidirectional Flow From Parent to Child:\n// Parent passes `user={{ name: \"Asha\" }}` down; Child renders `{user.name}` read-only\n// Output: Child cannot overwrite parent's `user` object directly",
      practicalDemo:
        "1. Compare a 15-line vanilla JS counter that manually queries `#count` and `#btn` with a declarative React `<Counter />` using `useState`.\n2. Open React DevTools Components tab (or Chrome DevTools Elements panel) and click an increment button while watching which DOM node flashes—confirming only the changed text node updates.\n3. Split `<StatusText isActive={active} />` into a child component to observe one-way downward prop flow.\n4. Add a second sibling `<ResetButton onReset={() => setActive(false)} />` to observe upward event callback flow.",
      realWorldUseCases:
        "React powers interactive SaaS dashboards (Linear, Notion, Figma UI panels), e-commerce storefronts, and real-time analytics consoles where dozens of interdependent panels must stay synchronized with server and user state without manual DOM bookkeeping.",
      summary:
        "React replaces error-prone imperative DOM patching with declarative UI functions driven by state. By reconciling a lightweight Virtual DOM and enforcing strict top-down data flow, React updates only the exact DOM nodes that changed while keeping component trees modular and predictable.",
    },
    "Environment Setup": {
      introduction:
        "A modern React workflow relies on fast local bundling, instant Hot Module Replacement (HMR), strict compile-time diagnostics, and clean separation of development versus production environment variables. Today, **Vite** (`npm create vite@latest`) is the industry-standard build tool for client-side React SPAs—starting in milliseconds using native browser ES Modules in development and bundling via Rollup for optimized production assets.\n\nUnderstanding the scaffolded folder layout (`index.html`, `src/main.jsx`, `src/App.jsx`, `vite.config.js`), the purpose of `<StrictMode>`, and how Vite handles `VITE_*` environment variables keeps configuration bugs from derailing your project before you write your first feature.",
      explanation:
        "### How It Works\nRunning `npm create vite@latest my-app -- --template react` scaffolds a lean, zero-bloat workspace:\n- **`index.html` (Project Root):** Serves as the single HTML entry shell containing `<div id=\"root\"></div>` and `<script type=\"module\" src=\"/src/main.jsx\"></script>`.\n- **`src/main.jsx`:** Imports `createRoot` from `react-dom/client`, wraps `<App />` inside `<StrictMode>`, and mounts into `#root`.\n- **`src/` Source Directory:** Houses `components/`, `pages/`, `hooks/`, `services/`, and `assets/` cleanly modularized via ES Modules.\n- **`<StrictMode>`:** A development-only wrapper (stripped completely in `npm run build`) that intentionally double-invokes component bodies, state updaters, and `useEffect` setup/cleanup once on mount to expose impure renders, missing cleanups, and deprecated APIs immediately.\n- **Environment Variables (`VITE_*`):** Vite reads `.env`, `.env.local`, and `.env.production`, exposing **only** keys prefixed with `VITE_` onto `import.meta.env.VITE_...` so private backend secrets (like `DATABASE_URL`) never leak into client JavaScript bundles.\n\n### Key Comparison / Rules\n- **Vite vs. Legacy Create React App (CRA):** CRA is deprecated and slow on large projects because it bundles everything via Webpack before booting dev mode. Vite serves unbundled native ESM on demand for near-instant startup.\n- **`import.meta.env` vs. `process.env`:** Browser bundles built with Vite use `import.meta.env.VITE_API_URL` (plus built-ins `import.meta.env.DEV`, `.PROD`, `.MODE`); referencing `process.env` directly throws `ReferenceError: process is not defined`.\n- **Security Rule:** Anything prefixed with `VITE_` is embedded verbatim into public client JS readable in browser DevTools—never put private API keys or database passwords in `VITE_*` variables.\n\n### Common Mistakes & Fixes\n- **Double `console.log` or double `fetch` in development confusion:** Caused by `<StrictMode>` intentionally running effects twice in dev to test cleanup symmetry. Never delete `<StrictMode>` to 'fix' duplicate fetches—implement proper `AbortController` cleanup in `useEffect`!\n- **Forgetting the `VITE_` prefix in `.env`:** Defining `API_URL=https://...` makes `import.meta.env.API_URL` evaluate to `undefined`. Rename to `VITE_API_URL` and restart the dev server.\n- **Putting `.env.local` in Git:** Always ensure `.env.local` is listed in `.gitignore` so personal environment overrides stay local.",
      concepts: [
        {
          term: "Vite Dev Server & HMR",
          detail: "A modern build tool using native ES Modules in development for sub-second startup and Hot Module Replacement that updates edited components while preserving local React state. For production, Vite outputs minified, code-split bundles via Rollup.",
        },
        {
          term: "createRoot Entrypoint",
          detail: "The React 18+ client mounting API imported from react-dom/client that attaches a concurrent-capable React root to a host DOM container. Calling root.render(<App />) kicks off initial reconciliation inside #root.",
        },
        {
          term: "React StrictMode",
          detail: "A zero-overhead development diagnostic wrapper that double-renders pure functions and re-runs effect setup/cleanup cycles to surface impure logic and memory leaks early. It performs no double invocations in production builds.",
        },
        {
          term: "VITE_* Environment Variables",
          detail: "Compile-time configuration values exposed exclusively through import.meta.env when prefixed with VITE_. Requiring an explicit prefix prevents accidental bundling of sensitive server credentials into client-side JavaScript.",
        },
        {
          term: "Static vs. Public Assets",
          detail: "Files placed in src/assets/ and imported via JS receive content-hashed filenames and bundler optimization, whereas files in public/ are copied verbatim to root paths like /favicon.svg. Importing assets in JS guarantees broken path errors are caught at build time.",
        },
        {
          term: "Production Build & Preview",
          detail: "Running npm run build compiles JSX, strips development warnings, tree-shakes unused modules, and outputs optimized assets to dist/. Running npm run preview serves that production build locally to verify routing and environment parity before deployment.",
        },
      ],
      syntaxBlocks: [
        `# Terminal: Scaffolding a Modern React Project with Vite\nnpm create vite@latest student-portal -- --template react\ncd student-portal\nnpm install\nnpm run dev`,
        `// vite.config.js & .env.local Configuration\n// --- .env.local ---\n// VITE_API_BASE_URL=http://localhost:4000/api\n// SECRET_DB_KEY=never_exposed_to_browser\n\n// --- src/config/env.js ---\nexport const API_BASE_URL =\n  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api";\n\nexport const IS_DEV = import.meta.env.DEV;`,
        `// src/main.jsx — Standard Root Mounting with StrictMode\nimport { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport "./index.css";\nimport App from "./App.jsx";\n\ncreateRoot(document.getElementById("root")).render(\n  <StrictMode>\n    <App />\n  </StrictMode>\n);`,
      ],
      examples:
        "Example 1 — Reading Typed Env Config Safely:\nconst apiUrl = import.meta.env.VITE_API_BASE_URL ?? \"/api\";\nconsole.log(\"Mode:\", import.meta.env.MODE, \"Endpoint:\", apiUrl);\n// Output (dev): Mode: development Endpoint: http://localhost:4000/api\n\nExample 2 — Observing StrictMode Double-Run Only in Dev:\n// Inside App: console.log(\"Render pass\");\n// Output (npm run dev): Render pass (twice in console)\n// Output (npm run build && npm run preview): Render pass (once in console)\n\nExample 3 — Recommended src/ Folder Layout:\n// src/components/Button.jsx | src/pages/Dashboard.jsx | src/hooks/useAuth.js | src/services/api.js\n// Output: Clean separation of UI components, route pages, custom hooks, and fetch clients",
      practicalDemo:
        "1. Scaffold a fresh React + Vite project using `npm create vite@latest demo-app -- --template react` and start it with `npm run dev`.\n2. Create a `.env.local` file containing `VITE_APP_TITLE=\"VINIX Portal\"` and `PRIVATE_TOKEN=\"hidden\"`, then log `import.meta.env` in `App.jsx` to confirm only `VITE_APP_TITLE` appears.\n3. Edit text inside `App.jsx` while keeping a counter state incremented to watch Vite HMR preserve live component state.\n4. Run `npm run build` and `npm run preview` to inspect the production output inside `dist/`.",
      realWorldUseCases:
        "Engineering teams pair Vite with `.env.staging` and `.env.production` files so CI/CD pipelines inject distinct API gateways, analytics IDs, and feature flags per deployment stage without editing source code.",
      summary:
        "Vite provides instant ESM development startup, HMR, and Rollup production bundling for React applications. Keep `<StrictMode>` enabled to catch impure components and leaky effects early, and prefix client-safe configuration keys with `VITE_` via `import.meta.env`.",
    },
    "JSX": {
      introduction:
        "JSX (JavaScript XML) is a syntax extension that lets you write declarative HTML-like markup directly inside JavaScript modules. Rather than forcing HTML templates into separate `.html` files disconnected from component logic, JSX co-locates rendering markup and interaction behavior inside a single readable component function.\n\nUnder the hood, Vite and Babel compile every JSX tag into standard `React.createElement` / `jsx()` function calls producing plain JavaScript element objects. Because JSX is ultimately JavaScript—not raw HTML—it enforces JavaScript naming (`className`, `htmlFor`), single-root returns via Fragments (`<>...</>`), curly-brace expressions (`{...}`), and camelCased inline style objects.",
      explanation:
        "### How It Works\nDuring build compilation, `<button className=\"primary\">Save</button>` compiles into `jsx(\"button\", { className: \"primary\", children: \"Save\" })`. That design dictates four strict JSX rules:\n- **Single Root Element / Fragments (`<>...</>`):** A component must return one root expression. Wrap adjacent siblings in a Fragment `<>...</>` (or `<Fragment key={id}>...</Fragment>` inside lists) so no redundant wrapper `<div>` pollutes CSS flex/grid layouts.\n- **Expression Braces `{}`:** Inside JSX children or attribute values, `{...}` escapes back into JavaScript **expressions** (`{user.name}`, `{items.length}`, `{isReady ? 'Go' : 'Wait'}`). Statements (`if`, `for`, `switch`) cannot go inside `{}`.\n- **`className` and `htmlFor`:** Because `class` and `for` are reserved JavaScript keywords, JSX maps HTML attributes to DOM property names: `className`, `htmlFor`, `tabIndex`, `readOnly`, `onClick`.\n- **Inline Style Objects (`style={{ ... }}`):** The outer `{}` enters JS mode and the inner `{}` creates a JS object with camelCased CSS properties (`{{ backgroundColor: '#0f172a', marginTop: 12 }}`—React appends `px` automatically to unitless numeric length properties like `marginTop: 12`).\n\n### Key Comparison / Rules\n- **Self-Closing Tags Mandatory:** Every void element (`<img />`, `<input />`, `<br />`, `<hr />`) **must** end with `/>` in JSX; leaving `<br>` unclosed fails compilation.\n- **Automatic XSS Escaping:** Text interpolated inside `{userInput}` is escaped automatically by React before hitting the DOM—preventing script injection without manual sanitization.\n- **Boolean Attributes:** Writing `<button disabled>` is shorthand for `<button disabled={true}>`.\n\n### Common Mistakes & Fixes\n- **Putting `if` statements inside JSX `{}`:** Writing `<div>{if (ok) { return 'Yes' }}</div>` throws a syntax error. Fix with a ternary (`{ok ? 'Yes' : 'No'}`) or prepare a variable above `return`.\n- **Passing CSS string to `style`:** Writing `<div style=\"color: red\">` throws a runtime React error! Fix with double braces `<div style={{ color: 'red' }}>`.\n- **Rendering a raw JS object inside JSX:** `{user}` crashes with `Objects are not valid as a React child`. Render scalar fields like `{user.name}` or `{JSON.stringify(user)}`.",
      concepts: [
        {
          term: "JSX Compilation (jsx runtime)",
          detail: "Transforms XML-like tags at build time into pure JavaScript function calls returning lightweight Virtual DOM element descriptors. This allows full JavaScript tooling, TypeScript checking, and composition right inside markup.",
        },
        {
          term: "Curly-Brace Expressions {}",
          detail: "Switches from JSX markup context into JavaScript expression evaluation for dynamic text, computed attributes, and inline conditionals. Only value-producing expressions—never control-flow statements like if or for—are permitted inside braces.",
        },
        {
          term: "DOM-Named Attributes (className / htmlFor)",
          detail: "JSX attributes follow JavaScript DOM property camelCase conventions to avoid collisions with reserved keywords like class and for. Custom data-* and aria-* attributes remain hyphenated just like standard HTML.",
        },
        {
          term: "React Fragments (<>...</>)",
          detail: "Invisible grouping wrappers that satisfy React's single-root return requirement without emitting extra DOM elements. When rendering keyed fragments inside .map(), use the explicit <Fragment key={...}> syntax.",
        },
        {
          term: "Inline Style Objects",
          detail: "Accepts a JavaScript object literal with camelCased CSS keys (fontSize, zIndex) inside double curly braces. Numeric values for dimensional properties automatically receive pixel units unless unitless by CSS specification (such as opacity or lineHeight).",
        },
        {
          term: "Automatic JSX Escaping",
          detail: "React escapes all dynamic values embedded via {value} as text nodes before DOM insertion. This neutralizes Cross-Site Scripting payloads by default unless a developer explicitly opts into dangerouslySetInnerHTML.",
        },
      ],
      syntaxBlocks: [
        `// JSX Expressions, className, htmlFor & Self-Closing Tags\nexport function SearchField({ label, query, onQueryChange }) {\n  const inputId = "course-search";\n  const isActive = query.trim().length > 0;\n\n  return (\n    <>\n      <label htmlFor={inputId} className="field-label">\n        {label.toUpperCase()}\n      </label>\n      <input\n        id={inputId}\n        type="search"\n        className={isActive ? "input input--active" : "input"}\n        value={query}\n        onChange={(e) => onQueryChange(e.target.value)}\n      />\n    </>\n  );\n}`,
        `// Inline Style Objects (Double Curly Braces & Dynamic Tokens)\nexport function ProgressBar({ percent }) {\n  const clamped = Math.min(100, Math.max(0, percent));\n  return (\n    <div style={{ width: "100%", backgroundColor: "#e2e8f0", borderRadius: 8 }}>\n      <div\n        style={{\n          width: \`\${clamped}%\`,\n          height: 10,\n          backgroundColor: clamped === 100 ? "#16a34a" : "#2563eb",\n          borderRadius: 8,\n        }}\n      />\n    </div>\n  );\n}`,
        `// Keyed Fragment Inside Lists (No Extra Wrapper <tr> or <div>)\nimport { Fragment } from "react";\n\nexport function DefinitionList({ terms }) {\n  return (\n    <dl>\n      {terms.map((item) => (\n        <Fragment key={item.id}>\n          <dt>{item.term}</dt>\n          <dd>{item.meaning}</dd>\n        </Fragment>\n      ))}\n    </dl>\n  );\n}`,
      ],
      examples:
        "Example 1 — Valid vs Invalid JSX Expressions:\nconst score = 88;\n// Valid: <p>Grade: {score >= 80 ? \"A\" : \"B\"}</p>\n// Invalid: <p>{if (score >= 80) \"A\"}</p> -> SyntaxError\n// Output: <p>Grade: A</p>\n\nExample 2 — Fragment Preserving CSS Grid Layout:\n// Returning <><Card /><Card /></> lets parent CSS Grid place both cards directly as grid items\n// Output: Zero extra wrapper <div> inside the DOM\n\nExample 3 — Dynamic Inline Style Calculation:\nconst box = <div style={{ padding: 16, opacity: 0.9 }}>Note</div>;\n// Output: Renders <div style=\"padding: 16px; opacity: 0.9;\">Note</div>",
      practicalDemo:
        "1. Create a `<ProfileCard />` returning a Fragment `<>...</>` containing an `<img />`, `<label htmlFor=\"bio\">`, and `<textarea id=\"bio\" />`.\n2. Style a status indicator dynamically using `style={{ backgroundColor: isOnline ? '#22c55e' : '#94a3b8', width: 12, height: 12, borderRadius: '50%' }}`.\n3. Render a string containing `<script>alert(1)</script>` via `{bio}` and inspect Elements in DevTools to verify React escapes it safely.\n4. Refactor a multi-element return wrapped in a dummy `<div>` into `<>...</>` and inspect the cleaner DOM hierarchy.",
      realWorldUseCases:
        "Every React component renders through JSX, combining SVG icons, accessible `aria-*` and `htmlFor` form bindings, and dynamic Tailwind `className` expressions alongside inline CSS custom-property styles (`style={{ '--progress': pct }}`) in design systems.",
      summary:
        "JSX compiles HTML-like syntax into JavaScript element calls. Always return a single root or Fragment (`<>...</>`), embed JavaScript expressions inside `{}`, use `className` and `htmlFor`, close all void tags with `/>`, and pass style objects inside double braces `{{ }}`.",
    },
    "Components": {
      introduction:
        "Components are the modular building blocks of every React user interface—plain JavaScript functions that accept inputs (`props`) and return JSX describing a slice of the screen. Thinking in components turns monolithic 800-line pages into small, focused, reusable pieces such as `<Navbar />`, `<CourseCard />`, and `<Modal />`.\n\nTo keep React's Fiber reconciliation fast and bug-free, components must follow two structural contracts: names must start with an **uppercase PascalCase letter**, and render functions must remain **pure** (same inputs yield identical JSX with zero external side effects). Mastering composition via the special `{children}` prop eliminates rigid configuration props and unlocks flexible layouts.",
      explanation:
        "### How It Works\nReact distinguishes custom components from built-in HTML tags solely by casing:\n- **PascalCase Naming Rule:** `<Button />` tells React to invoke your `Button` function component; `<button />` compiles to the literal DOM string `\"button\"`. Naming a component `function navbar()` causes `<navbar />` to render an unrecognized custom HTML tag instead of executing your function!\n- **Pure Component Functions:** During rendering, a component should only compute values from its `props`, `state`, and `context`. It must **never** mutate pre-existing objects/arrays, modify global variables, or fire `fetch()` / `localStorage.setItem()` directly in the render body.\n- **Splitting UI Cleanly:** Extract a new component when a block is reused across pages, manages its own independent state/loading lifecycle, or exceeds ~60–80 lines of mixed concerns.\n- **Composition via `{children}`:** Any JSX nested between `<Card> ... </Card>` is passed automatically as `props.children`. Container components (`<Layout>`, `<Modal>`, `<Card>`) wrap arbitrary content cleanly without knowing what sits inside them.\n\n### Key Comparison / Rules\n- **Never Define a Component Inside Another Component:** Defining `function InnerRow() {}` inside `function Table()` creates a brand-new function reference on *every* render of `Table`, forcing React to unmount and remount `InnerRow` (destroying input focus and state!) on every keystroke. Always declare components at top module scope.\n- **Composition (`{children}` / slot props) vs. Inheritance:** React never uses `class Child extends BaseCard`; instead, compose specialized cards (`<AlertCard>` wrapping `<Card>`) via `{children}` and named JSX props like `header={<Title />}`.\n\n### Common Mistakes & Fixes\n- **Lowercase component name (`function userCard()`):** React treats `<userCard />` as an HTML element and ignores your JS function. Always capitalize (`function UserCard()`).\n- **Mutating props or external arrays during render:** Writing `items.push('Summary')` inside render adds duplicates under `<StrictMode>` double-invocation. Use `[...items, 'Summary']` instead.\n- **Nesting component definitions inside parent render bodies:** Destroys child DOM state on every parent re-render. Move child component definitions to top level or separate files.",
      concepts: [
        {
          term: "PascalCase Naming Convention",
          detail: "React uses the first character of a JSX tag to differentiate native HTML elements (lowercase) from JavaScript component functions (uppercase). Without PascalCase, JSX treats custom tags as unknown DOM elements and never executes the component.",
        },
        {
          term: "Pure Render Functions",
          detail: "Components must act like deterministic pure functions during rendering: given identical props and state, they return identical JSX without altering external state or triggering network requests. Purity enables StrictMode checks, concurrent rendering, and predictable debugging.",
        },
        {
          term: "Top-Level Component Declaration",
          detail: "Components must always be declared at module scope rather than nested inside another component's function body. Nested definitions allocate fresh component identities each render, forcing React to wipe and remount child DOM nodes repeatedly.",
        },
        {
          term: "Composition with {children}",
          detail: "React's primary reuse pattern where JSX placed between opening and closing tags is injected into the wrapper component's children prop. This allows shells like Modal, Card, and SidebarLayout to wrap arbitrary layouts without tight coupling.",
        },
        {
          term: "Slot Props (Named JSX Props)",
          detail: "Passing pre-rendered JSX elements into explicit named props such as icon={<BellIcon />} or footer={<ActionBar />}. Slot props give container components multiple customizable regions while keeping parent ownership clear.",
        },
        {
          term: "Single-Responsibility Splitting",
          detail: "Decomposing screens into focused components each responsible for one cohesive visual unit or state slice. Well-scoped components minimize wasted re-renders and make unit testing straightforward.",
        },
      ],
      syntaxBlocks: [
        `// Composition via {children} and Named Slot Props (Card.jsx)\nexport function Card({ title, actions, children }) {\n  return (\n    <section className="card">\n      <header className="card-header">\n        <h3>{title}</h3>\n        {actions && <div className="card-actions">{actions}</div>}\n      </header>\n      <div className="card-body">{children}</div>\n    </section>\n  );\n}\n\n// Usage: arbitrary nested JSX flows into {children}\nexport function CourseOverview() {\n  return (\n    <Card title="React Fundamentals" actions={<button>Enroll</button>}>\n      <p>Master declarative components, hooks, and state architecture.</p>\n    </Card>\n  );\n}`,
        `// Pure Component vs Impure Anti-Pattern\n// BAD: Mutates external variable during render (breaks under StrictMode!)\nlet renderCount = 0;\nfunction BrokenBadge({ label }) {\n  renderCount++; // Side effect during render!\n  return <span>{label} #{renderCount}</span>;\n}\n\n// GOOD: Pure computation strictly from props\nexport function CleanBadge({ label, version }) {\n  return <span className="badge">{label} v{version}</span>;\n}`,
        `// Module-Level Components (NEVER Nest Component Definitions)\nfunction Avatar({ src, alt }) {\n  return <img src={src} alt={alt} width={40} height={40} />;\n}\n\nexport function AuthorRow({ author }) {\n  // Correct: Avatar is defined outside AuthorRow at module top level\n  return (\n    <div className="author-row">\n      <Avatar src={author.photo} alt={author.name} />\n      <span>{author.name}</span>\n    </div>\n  );\n}`,
      ],
      examples:
        "Example 1 — Composing a Reusable Page Shell with {children}:\nfunction PageShell({ children }) { return <main className=\"max-w-4xl mx-auto p-6\">{children}</main>; }\n// Usage: <PageShell><h1>Dashboard</h1><p>Welcome</p></PageShell>\n// Output: <main class=\"max-w-4xl mx-auto p-6\"><h1>Dashboard</h1><p>Welcome</p></main>\n\nExample 2 — Why Nested Component Definitions Lose Input Focus:\n// If `function InputBox() { return <input />; }` sits inside `Parent()`,\n// typing 1 letter re-runs Parent, re-creates InputBox identity, unmounts <input>, and drops cursor focus!\n// Fix: Define InputBox at top module scope.\n\nExample 3 — Slot Prop Customization:\n// <Alert variant=\"warning\" icon={<WarnIcon />}>Session expires in 2m</Alert>\n// Output: Alert renders WarnIcon in its icon slot and text in {children}",
      practicalDemo:
        "1. Create a reusable `<Panel title footerActions>{children}</Panel>` component that renders a styled header, body slot, and optional footer slot.\n2. Compose two different screens using `<Panel>`—one holding a user profile summary and another holding a settings checklist.\n3. Deliberately define a child `<NameInput />` *inside* `App()` and type into it to witness focus loss on parent state updates, then move `<NameInput />` outside `App()` to fix it.\n4. Audit your components to ensure every name uses PascalCase and zero external variables are mutated inside render.",
      realWorldUseCases:
        "UI component libraries like Radix UI, shadcn/ui, and Material UI rely entirely on `{children}` and slot composition (`<Dialog><DialogTrigger /><DialogContent /></Dialog>`) so product teams can customize layouts deeply without forking library code.",
      summary:
        "Author React components as PascalCase, top-level, pure functions that map inputs directly to JSX without render-time side effects. Prefer composition with `{children}` and named slot props to build flexible, reusable container shells.",
    },
    "Props": {
      introduction:
        "Props (short for properties) are the read-only configuration arguments passed from a parent component into a child component—mirroring how arguments flow into JavaScript functions. Whether passing strings, numbers, arrays, objects, or event handler callbacks, props enforce React's clean unidirectional data boundary.\n\nWriting ergonomic component APIs depends on destructuring props cleanly with sensible defaults, keeping props strictly immutable inside children, communicating upward through callback props, and knowing both the convenience and hazards of prop spreading (`{...rest}`).",
      explanation:
        "### How It Works\nEvery JSX attribute passed to `<UserBadge name=\"Riya\" role=\"Mentor\" isActive />` is bundled by React into a single plain object (`props = { name: 'Riya', role: 'Mentor', isActive: true }`) passed as the first parameter to `UserBadge(props)`:\n- **Read-Only Immutability:** A component must **never** reassign or mutate its received props (`props.role = 'Admin'` or `props.items.push(x)`). In development, React freezes the `props` object so direct mutation throws an immediate `TypeError`.\n- **Destructuring with Default Values:** Unpack props right in the parameter list (`function Button({ variant = 'primary', size = 'md', children })`) so defaults are self-documenting and apply automatically when omitted or `undefined`.\n- **Callback Props (Child → Parent):** To let a child notify its parent (e.g., deleting a row or changing a filter), the parent passes a callback function down (`<SearchInput onSearch={setQuery} />`), and the child invokes `onSearch(nextValue)` when triggered.\n- **Prop Spreading (`{...rest}`):** Useful in thin wrapper primitives like `<Input className={...} {...rest} />` to forward native HTML attributes (`placeholder`, `disabled`, `aria-label`, `type`) without manually listing 20 attributes.\n\n### Key Comparison / Rules\n- **Destructuring Defaults vs. `defaultProps`:** Modern React function components exclusively use ES6 parameter defaults (`{ size = 'md' }`); legacy `Component.defaultProps` is deprecated for function components.\n- **Explicit Props vs. Blind `{...props}` Spreading:** Spreading unknown objects (`<UserCard {...apiData} />`) leaks unwanted internal fields onto DOM elements (`Warning: React does not recognize the 'internalId' prop on a DOM element`) and obscures component contracts. Spread only `...rest` collected after destructuring known props.\n\n### Common Mistakes & Fixes\n- **Mutating an array/object prop inside a child:** Calling `props.users.sort(...)` inside a child silently mutates the parent's state array! Fix by cloning first (`[...users].sort(...)`).\n- **Passing `onClick={onDelete(id)}` instead of `onClick={() => onDelete(id)}`:** Invokes `onDelete` immediately during render! Wrap parameterized callbacks in an arrow function.\n- **String vs. Number/Boolean literals:** `<Counter step=\"2\" />` passes the string `\"2\"` (`\"2\" + 1 === \"21\"`); wrap numbers, booleans, and objects in curly braces `<Counter step={2} />`.",
      concepts: [
        {
          term: "Read-Only Props Contract",
          detail: "Props represent immutable snapshots handed from parent to child for the current render pass. Attempting to reassign properties on props throws a TypeError in StrictMode and violates React's predictable top-down data flow.",
        },
        {
          term: "Parameter Destructuring & Defaults",
          detail: "Unpacking prop fields directly in the function signature ({ label, variant = 'solid' }) replaces repetitive props.field prefixes. Default values trigger cleanly whenever a prop is omitted or explicitly passed as undefined.",
        },
        {
          term: "Callback Props (Child-to-Parent)",
          detail: "Functions passed downward as props (typically named onSelect, onDelete, or onChange) enabling child components to report user actions upward. The parent retains full ownership of state mutations inside the callback.",
        },
        {
          term: "Controlled Prop Spreading (...rest)",
          detail: "Using rest syntax ({ label, ...inputProps }) to separate custom component props from standard DOM attributes forwarded onto an underlying <input> or <button>. Keeps wrapper components concise while preserving full HTML accessibility attributes.",
        },
        {
          term: "JSX Attribute Typing ({} vs Quotes)",
          detail: "String literals may use quotes (title=\"Hello\"), whereas numbers, booleans, arrays, functions, and objects must be wrapped inside curly braces (count={5}, disabled={false}). Passing numbers in quotes causes string-concatenation bugs.",
        },
        {
          term: "Prop Drilling Awareness",
          detail: "The pattern of threading props through intermediate components that do not directly consume them. Acceptable across 1-2 layers, while deeper trees benefit from component composition ({children}) or React Context.",
        },
      ],
      syntaxBlocks: [
        `// Destructuring with Defaults + Callback Prop (Child to Parent)\nexport function CourseCard({ title, level = "Beginner", isEnrolled = false, onToggleEnroll }) {\n  return (\n    <article className="course-card">\n      <h4>{title}</h4>\n      <span>Level: {level}</span>\n      <button type="button" onClick={() => onToggleEnroll(title)}>\n        {isEnrolled ? "Enrolled ✓" : "Enroll Now"}\n      </button>\n    </article>\n  );\n}`,
        `// Thin Wrapper Component with Safe {...rest} Attribute Forwarding\nexport function PrimaryButton({ variant = "primary", className = "", children, ...rest }) {\n  return (\n    <button\n      type="button"\n      className={\`btn btn--\${variant} \${className}\`.trim()}\n      {...rest}\n    >\n      {children}\n    </button>\n  );\n}\n\n// Usage: disabled & aria-label forward directly to the native <button>\n// <PrimaryButton disabled={isSaving} aria-label="Save changes">Save</PrimaryButton>`,
        `// Safe Non-Mutating Sort on an Array Prop\nexport function SortedLeaderboard({ players = [] }) {\n  // NEVER call players.sort() directly—that mutates the parent's prop array!\n  const ranked = [...players].sort((a, b) => b.score - a.score);\n  return (\n    <ol>\n      {ranked.map(p => <li key={p.id}>{p.name}: {p.score}</li>)}\n    </ol>\n  );\n}`,
      ],
      examples:
        "Example 1 — String vs Numeric Prop Bug:\n// <Multiplier factor=\"3\" value=\"5\" /> -> \"3\" * \"5\" or \"5\" + 1 = \"51\"!\n// <Multiplier factor={3} value={5} /> -> 3 * 5 = 15\n// Output: Always use {} for numbers, booleans, and objects\n\nExample 2 — Child Reporting Selected Item ID Upward:\n// Parent: <ItemRow item={row} onRemove={(id) => setRows(r => r.filter(x => x.id !== id))} />\n// Child: <button onClick={() => onRemove(item.id)}>Delete</button>\n// Output: Parent removes matching item immutably\n\nExample 3 — Default Values Overriding Undefined Only:\n// function Tag({ color = \"blue\" }) { return <span>{color}</span>; }\n// <Tag /> -> \"blue\" | <Tag color={undefined} /> -> \"blue\" | <Tag color={null} /> -> null",
      practicalDemo:
        "1. Build an `<AlertBanner variant=\"info\" title=\"Notice\" onDismiss={...} />` component using destructuring defaults and an optional `onDismiss` callback prop.\n2. Create a `<TextInput label error ...rest />` wrapper forwarding native `<input>` props (`placeholder`, `maxLength`, `required`) via `{...rest}`.\n3. Pass an array prop `scores={[10, 40, 25]}` to a child `<TopScores />` component and render them sorted descending using `[...scores].sort(...)` without mutating the parent state.\n4. Verify passing `disabled={true}` via `{...rest}` disables the native `<button>` in the browser.",
      realWorldUseCases:
        "Design-system primitives (`<Button>`, `<Input>`, `<Select>`) combine destructured styling props (`variant`, `size`) with `{...rest}` forwarding so developers retain full native accessibility (`aria-*`, `data-testid`, `disabled`) and event attributes.",
      summary:
        "Props are strictly read-only inputs flowing from parent to child. Destructure them with ES6 defaults, notify parents via callback props, never mutate array/object props in place, and reserve `{...rest}` spreading for clean wrapper primitives.",
    },
    "Conditional Rendering and Lists": {
      introduction:
        "Real interfaces constantly adapt to dynamic state—displaying loading skeletons before data arrives, hiding admin controls from guests, showing empty-state prompts when search finds zero hits, and rendering dynamic tables or feeds from arrays. React achieves all of this using standard JavaScript conditionals (`if`, ternary `?:`, logical `&&`) and `Array.prototype.map()` rather than custom template directives like `v-if` or `*ngFor`.\n\nHowever, two notorious React pitfalls catch nearly every learner: rendering an unwanted literal `0` via `{count && <Badge />}` and using array indices as `key` props on reorderable or filterable lists. Understanding both keeps UI output spotless and prevents corrupted component state.",
      explanation:
        "### How It Works\nReact treats `false`, `null`, `undefined`, and `true` in JSX children as **empty** (renders nothing)—**but renders the number `0` and `NaN` visibly on screen!**\n- **Ternary (`cond ? <A /> : <B />`) & Early Returns:** Ideal for either/or UI branches (e.g., loading spinner vs. content, or early `if (!user) return <LoginPrompt />;`).\n- **Logical Guard (`Boolean(cond) && <A />`):** Safe for show/hide blocks **only** when the left-hand side is strictly boolean (`items.length > 0 && <List />`, never `items.length && <List />`).\n- **Rendering Lists with `.map()` & Stable `key`:** Transform data arrays into JSX elements with `items.map(item => <Row key={item.id} item={item} />)`. React uses the `key` string/number among siblings to track which exact item was inserted, moved, updated, or deleted across renders.\n\n### Key Comparison / Rules\n- **Avoid `0 && <Component />`:** When `items` is empty (`[]`), `items.length && <List />` evaluates to `0`, and React renders a stray `0` in the DOM! Always write `items.length > 0 && <List />` or use a ternary `items.length > 0 ? <List /> : <EmptyState />`.\n- **Why `key={index}` Breaks Dynamic Lists:** If you delete item `0` or prepend a new item, every item's array index shifts (`1 -> 0`, `2 -> 1`). React matches by `key`—thinking item `0` was merely edited rather than removed—causing checkboxes, uncontrolled inputs, and animations to stick to the wrong rows!\n- **Key Placement Rule:** Put `key` on the **outermost JSX element returned inside `.map()`** (e.g., `<li key={item.id}>` or `<UserCard key={user.id} />`), not inside the child component's own markup.\n\n### Common Mistakes & Fixes\n- **Using `Math.random()` or `Date.now()` as `key` during render:** Generates brand-new keys on every re-render, forcing React to destroy and recreate every DOM node from scratch on each keystroke! Always use stable database/record IDs (`item.id`).\n- **Forgetting `return` inside `.map(item => { ... })`:** Renders nothing silently. Use implicit parens `items.map(item => (<li key={item.id}>{item.name}</li>))`.\n- **Duplicate keys among siblings:** Triggers React's console warning and dropped updates; keys only need to be unique among siblings in the same list, not globally across the entire app.",
      concepts: [
        {
          term: "Zero-Leak Logical Guard",
          detail: "React ignores booleans, null, and undefined in JSX, yet renders the number 0 directly as text. Converting numeric length checks into explicit booleans (items.length > 0 && ...) eliminates accidental stray zeroes on empty lists.",
        },
        {
          term: "Ternary & Early-Return Branching",
          detail: "Using ternary expressions inside JSX for inline A/B states and early if-return guards at the top of components for loading or error views. Early returns keep primary happy-path JSX flat and easy to scan.",
        },
        {
          term: "Array .map() Projection",
          detail: "Transforms an array of data records into an array of React elements inside JSX braces. Paired with .filter() beforehand, it powers live search, category tabs, and permission-filtered menus cleanly.",
        },
        {
          term: "Stable Key Identity",
          detail: "A unique string or number prop assigned to each sibling generated in a list so React's reconciler matches DOM nodes and local state to the right data item across inserts, sorts, and deletions. Stable IDs from backend records or crypto.randomUUID() at creation time prevent state mix-ups.",
        },
        {
          term: "Index-as-Key Hazard",
          detail: "Using the .map((x, idx) => ...) index as a key works safely only for static, never-reordered, never-filtered lists with no internal state. Whenever items can be prepended, sorted, or deleted, index keys misalign component state and input values.",
        },
        {
          term: "Empty State Fallbacks",
          detail: "Dedicated feedback UI rendered via a ternary when a filtered or loaded array has length zero. Graceful empty states communicate why nothing appears and offer a clear recovery action such as clearing search filters.",
        },
      ],
      syntaxBlocks: [
        `// Conditional Guards: Avoiding the "0 &&" Trap\nexport function NotificationBell({ unreadCount, notifications }) {\n  return (\n    <div>\n      {/* SAFE: boolean comparison never leaks a literal '0' */}\n      {unreadCount > 0 && <span className="badge">{unreadCount}</span>}\n\n      {/* Clean ternary for data vs empty state */}\n      {notifications.length > 0 ? (\n        <ul>\n          {notifications.map((n) => (\n            <li key={n.id}>{n.text}</li>\n          ))}\n        </ul>\n      ) : (\n        <p className="muted">You are all caught up!</p>\n      )}\n    </div>\n  );\n}`,
        `// Early Return Pattern for Guarded Views\nexport function CourseList({ isLoading, error, courses }) {\n  if (isLoading) return <p>Loading courses...</p>;\n  if (error) return <p role="alert">Error: {error}</p>;\n  if (courses.length === 0) return <p>No courses match your search.</p>;\n\n  return (\n    <div className="grid">\n      {courses.map((course) => (\n        <article key={course.id}>\n          <h3>{course.title}</h3>\n          <p>{course.duration}</p>\n        </article>\n      ))}\n    </div>\n  );\n}`,
        `// Keyed Fragment Inside Grouped Tables (Key Goes on Outermost Returned Node)\nimport { Fragment } from "react";\n\nexport function GroupedRows({ sections }) {\n  return sections.map((sec) => (\n    <Fragment key={sec.id}>\n      <tr className="section-header"><th colSpan={2}>{sec.heading}</th></tr>\n      {sec.rows.map((row) => (\n        <tr key={row.id}><td>{row.name}</td><td>{row.value}</td></tr>\n      ))}\n    </Fragment>\n  ));\n}`,
      ],
      examples:
        "Example 1 — Fixing the Accidental 0 Bug:\nconst items = [];\n// Buggy: {items.length && <p>Has items</p>} -> renders \"0\" on screen!\n// Fixed: {items.length > 0 && <p>Has items</p>} -> renders nothing\n// Output: Empty DOM node instead of stray \"0\"\n\nExample 2 — Why Index Keys Corrupt Uncontrolled Input State:\n// List: [{ id: \"a\", label: \"First\" }, { id: \"b\", label: \"Second\" }]\n// User checks box next to \"First\" (key=0), then deletes \"First\".\n// With key={index}, \"Second\" becomes key=0 and inherits the checked DOM box!\n// Output (with key={item.id}): Checked box disappears cleanly with \"First\"\n\nExample 3 — Filtering Before Mapping:\nconst activeUsers = users.filter(u => u.active).map(u => <li key={u.id}>{u.name}</li>);\n// Output: Renders only active users with stable user IDs",
      practicalDemo:
        "1. Render `{count && <span>items</span>}` with `count = 0` to observe the stray `0` bug, then fix it using `count > 0 && ...`.\n2. Build a 3-row list where each row contains a `<input type=\"checkbox\" />` + label and a Delete button.\n3. Temporarily use `key={index}`, check row 1, delete row 1, and observe row 2 wrongly inheriting the checked checkbox—then switch to `key={item.id}` to fix it.\n4. Add an empty-state message rendered via a ternary when all rows are deleted.",
      realWorldUseCases:
        "Activity feeds, sortable data tables, Kanban columns, and chat threads rely on stable database IDs as `key` props so React preserves scroll positions, media playback, and inline edit states smoothly when real-time WebSocket messages prepend new items.",
      summary:
        "Protect logical `&&` guards from rendering `0` by converting checks into strict booleans (`count > 0`), use early returns or ternaries for clear state branches, and always attach stable unique `id` keys (never array indices or `Math.random()`) on the outermost element inside `.map()`.",
    },
    "State": {
      introduction:
        "While props pass read-only inputs into a component, **state** represents the dynamic, mutable memory owned by a component across re-renders—input text, open/closed modals, selected tabs, and fetched records. Calling `useState(initialValue)` tells React to preserve a value between renders and schedule a UI re-render whenever the setter function updates it.\n\nCrucially, React state behaves like an **immutable render snapshot**, not a live mutable variable. Understanding why `console.log(count)` immediately after `setCount(count + 1)` still prints the old value, why consecutive updates need functional updaters (`prev => prev + 1`), and how to lift shared state cleanly prevents the majority of beginner React bugs.",
      explanation:
        "### How It Works\n`const [state, setState] = useState(initialValue)` registers a persistent state cell on the component's Fiber node:\n- **State as a Snapshot:** Within a single render or event handler, `state` is a frozen `const` snapshot for that render! Calling `setCount(count + 1)` schedules the *next* render with the new value—it does **not** mutate `count` inside the currently running handler.\n- **Functional Updaters (`prev => next`):** Because React batches multiple updates inside event handlers, calling `setCount(count + 1)` three times reads the same stale `count` snapshot and only increments by `1`. Passing an updater function `setCount(prev => prev + 1)` queues transitions against the latest pending value so three calls add `3`.\n- **Immutable Arrays & Objects:** React checks state changes using `Object.is(prevState, nextState)`. Mutating an array (`items.push(x); setItems(items);`) keeps the **exact same memory reference**, so React bails out and skips re-rendering! Always produce fresh copies (`[...items, x]`, `items.filter(...)`, `{ ...user, name }`).\n- **Lifting State Up:** When two sibling components must reflect or edit the same data (e.g., `<SearchBar>` and `<ResultsTable>`), move `useState` up to their nearest common parent and pass the state value and setter/handler down as props.\n\n### Key Comparison / Rules\n- **Lazy Initializer (`useState(() => expensiveFn())`):** Passing a function reference instead of calling `expensiveFn()` executes the initializer **only once on mount**, rather than recomputing (e.g., parsing `localStorage`) on every re-render.\n- **Avoid Redundant / Derived State:** Never store values in `useState` that can be computed directly from existing state or props (like `fullName` from `firstName + lastName` or `filteredItems` from `items` + `query`). Compute derived values inline during render.\n\n### Common Mistakes & Fixes\n- **Mutating state arrays/objects directly:** `user.age = 25; setUser(user);` does not trigger a re-render. Fix with `setUser(prev => ({ ...prev, age: 25 }))`.\n- **Expecting new state on the very next line after `setState`:** `setName('A'); console.log(name);` prints the *previous* render's `name`. Use the local variable `nextName` directly if needed before the next render.\n- **Storing derived totals in extra `useState`:** Syncing `items` and `totalCount` in two setters inevitably drifts out of sync. Compute `const totalCount = items.length;` directly during render.",
      concepts: [
        {
          term: "useState Snapshot Model",
          detail: "State values remain constant throughout the entire execution of the render and event handlers created in that render. Calling a state setter requests a future re-render with updated state rather than overwriting the current local variable immediately.",
        },
        {
          term: "Functional Updater (prev => ...)",
          detail: "Passing a transformation callback to setState so React supplies the freshest queued state value rather than the render closure's snapshot. Mandatory whenever computing next state from previous state inside batched calls, timers, or async handlers.",
        },
        {
          term: "Immutable Object & Array Updates",
          detail: "React compares state references with Object.is() to detect changes efficiently. Replacing objects via spread ({ ...obj, key: val }) and arrays via map, filter, or spread ensures new references trigger accurate re-renders.",
        },
        {
          term: "Lazy State Initialization",
          detail: "Passing a zero-argument initializer function like useState(() => JSON.parse(...)) so expensive setup runs strictly on initial mount. Passing a direct function call instead would re-execute the calculation needlessly on every single re-render.",
        },
        {
          term: "Lifting State Up",
          detail: "Relocating shared state from child components into their closest common parent so multiple siblings stay synchronized from one source of truth. The parent passes current values and update callbacks down via props.",
        },
        {
          term: "Derived State Discipline",
          detail: "Computing secondary values like filtered lists, counts, and averages on the fly during render instead of mirroring them in separate useState hooks. Eliminates synchronization bugs and removes extra render passes.",
        },
      ],
      syntaxBlocks: [
        `// State Snapshot vs Functional Updater & Lazy Initialization\nimport { useState } from "react";\n\nexport function ScoreTracker() {\n  // Lazy initializer runs ONLY on mount\n  const [score, setScore] = useState(() => Number(localStorage.getItem("score") ?? 0));\n\n  function addThreePoints() {\n    // Functional updaters queue cleanly: 0 -> 1 -> 2 -> 3\n    setScore((prev) => prev + 1);\n    setScore((prev) => prev + 1);\n    setScore((prev) => prev + 1);\n  }\n\n  return <button onClick={addThreePoints}>Score: {score} (+3)</button>;\n}`,
        `// Immutable Nested Object & Array State Transitions\nconst [profile, setProfile] = useState({\n  name: "Karthik",\n  skills: ["HTML", "CSS"],\n  prefs: { darkMode: false }\n});\n\nfunction toggleDarkMode() {\n  setProfile((prev) => ({\n    ...prev,\n    prefs: { ...prev.prefs, darkMode: !prev.prefs.darkMode }\n  }));\n}\n\nfunction addSkill(skill) {\n  setProfile((prev) => ({\n    ...prev,\n    skills: [...prev.skills, skill]\n  }));\n}`,
        `// Lifting State Up to Synchronize Siblings\nexport function CatalogPage() {\n  const [query, setQuery] = useState("");\n  const courses = ["HTML5", "CSS Grid", "JavaScript", "React.js"];\n  // Derived state: computed directly during render!\n  const matches = courses.filter(c => c.toLowerCase().includes(query.toLowerCase()));\n\n  return (\n    <div>\n      <SearchInput value={query} onChange={setQuery} />\n      <CourseResults items={matches} />\n    </div>\n  );\n}`,
      ],
      examples:
        "Example 1 — Snapshot Trap vs Functional Updater:\n// count = 0\n// Calling setCount(count + 1); setCount(count + 1); -> schedules 0+1 twice -> next render count = 1\n// Calling setCount(c => c + 1); setCount(c => c + 1); -> queues 0->1->2 -> next render count = 2\n// Output: Functional updater yields 2\n\nExample 2 — Immutable Item Update Inside State Array:\nsetTodos(prev => prev.map(t => t.id === targetId ? { ...t, done: !t.done } : t));\n// Output: Toggles only target todo while preserving all other object references\n\nExample 3 — Eliminating Redundant Derived State:\nconst [items, setItems] = useState([{ price: 100 }, { price: 250 }]);\nconst total = items.reduce((sum, x) => sum + x.price, 0); // No extra useState!\n// Output: total = 350",
      practicalDemo:
        "1. Build a counter button calling `setCount(count + 1)` twice vs `setCount(c => c + 1)` twice and compare the increment on click.\n2. Create a `user` state object with nested `address: { city: 'Chennai' }` and update `city` immutably without losing `user.name`.\n3. Initialize a state array using a lazy initializer `useState(() => ...)` with a `console.log` inside to verify it runs only once across multiple re-renders.\n4. Lift a `selectedCategory` state into a parent component shared by `<CategoryTabs>` and `<ProductGrid>`.",
      realWorldUseCases:
        "Multi-panel dashboards, shopping carts, and collaborative editors store canonical data in minimal lifted state objects while deriving badges, subtotal prices, and filtered rows dynamically during render so totals can never drift from line items.",
      summary:
        "Treat `useState` values as immutable snapshots per render, use `prev => ...` updaters when computing from prior state, clone arrays and nested objects on updates, lift shared state to common ancestors, and derive totals or filtered lists inline during render.",
    },
    "Events": {
      introduction:
        "React handles user interactions—clicks, typing, focus, drag-and-drop, and keyboard shortcuts—using camelCased event props (`onClick`, `onChange`, `onSubmit`, `onKeyDown`). Instead of calling `addEventListener` manually across dozens of nodes, you attach handlers declaratively right inside JSX.\n\nBehind the scenes, React wraps native browser DOM events in a cross-browser `SyntheticEvent` object and delegates listeners efficiently at your application's root container. Passing handler *references* rather than accidental immediate calls, isolating nested click zones with `e.stopPropagation()`, and handling keyboard accessibility cleanly keep interactions snappy and bug-free.",
      explanation:
        "### How It Works\nReact normalizes browser events into a predictable interface:\n- **Handler References vs. Immediate Calls:** Passing `onClick={handleSave}` hands React a function reference to call later when clicked. Writing `onClick={handleSave()}` executes `handleSave` **immediately during render** (often triggering an infinite re-render loop if `handleSave` calls `setState`!). When you need to pass arguments like an item ID, wrap it in an arrow function: `onClick={() => handleDelete(item.id)}`.\n- **SyntheticEvent (`e`):** React passes a normalized `SyntheticEvent` supporting standard methods (`e.preventDefault()`, `e.stopPropagation()`) and reliable properties (`e.target`, `e.currentTarget`, `e.key`).\n- **`e.stopPropagation()` for Nested Interactive Targets:** When a `<button>` (like 'Favorite') sits inside a clickable `<div onClick={openDetail}>` card, clicking the button bubbles up and triggers `openDetail` too unless the button calls `e.stopPropagation()`.\n- **Keyboard Handlers (`onKeyDown`):** Essential for accessibility and power-user shortcuts—handling `e.key === 'Enter'` to submit, `e.key === 'Escape'` to close modals, or `ArrowUp`/`ArrowDown` in custom dropdowns.\n\n### Key Comparison / Rules\n- **Naming Convention:** Parent callback props customarily start with `on` (`onSelect`, `onClose`), while concrete handler functions inside components start with `handle` (`handleSelect`, `handleClose`).\n- **`onChange` in React vs. Native DOM:** In React, `<input onChange={...} />` fires **immediately on every keystroke** (like native `input`), not only on blur!\n- **Capturing Phase in React:** Append `Capture` to any event prop (`onClickCapture`) when a parent needs to intercept an event top-down before children see it.\n\n### Common Mistakes & Fixes\n- **Infinite Render Loop (`onClick={setCount(count + 1)}`):** Calls `setCount` synchronously during render, triggering another render endlessly until React crashes (`Too many re-renders`). Always pass a function: `onClick={() => setCount(c => c + 1)}`.\n- **Using deprecated `e.keyCode`:** Numeric keyCodes are hard to read and deprecated. Always inspect `e.key` (`\"Escape\"`, `\"Enter\"`, `\" \"`) or `e.ctrlKey`/`e.metaKey`.\n- **Using clickable `<div onClick={...}>` without keyboard support:** Screen readers and Tab-key users cannot activate a plain `<div>`. Always use semantic `<button type=\"button\">` elements for click actions.",
      concepts: [
        {
          term: "Handler References vs. Invocations",
          detail: "Event props expect a callable function reference rather than the return value of an executed call. Wrapping parameterized handlers inside () => handler(id) defers execution until the user actually interacts.",
        },
        {
          term: "React SyntheticEvent",
          detail: "A cross-browser wrapper around native DOM events providing consistent properties (target, currentTarget, key) and methods (preventDefault, stopPropagation) across Chrome, Firefox, and Safari. React attaches delegated listeners at the root rather than on every element.",
        },
        {
          term: "Propagation Control (e.stopPropagation)",
          detail: "Prevents child UI interactions—such as clicking a delete icon inside a clickable table row—from bubbling upward and firing ancestor click handlers. Unlike preventDefault, it affects tree bubbling without altering default browser behavior.",
        },
        {
          term: "Keyboard Accessibility Handlers",
          detail: "Using onKeyDown with e.key checks ('Enter', 'Escape', 'ArrowDown') to enable full keyboard navigation across modals, comboboxes, and shortcuts. Pairing semantic <button> elements with Escape/Enter handlers meets WCAG accessibility standards.",
        },
        {
          term: "React onChange Semantics",
          detail: "Unlike native HTML onchange which fires only after losing focus, React's onChange fires synchronously on every keystroke, paste, or selection change. This immediate stream powers controlled inputs and live validation.",
        },
        {
          term: "Capture-Phase Event Props",
          detail: "Suffixing any React event prop with Capture (such as onClickCapture) registers the handler during the top-down capturing phase prior to target execution. Useful for global analytics instrumentation or intercepting clicks before child components stop propagation.",
        },
      ],
      syntaxBlocks: [
        `// Correct Handler References vs Parameterized Arrow Wrappers\nexport function ActionToolbar({ itemId, onRefresh, onDelete }) {\n  function handleRefresh() {\n    console.log("Refreshing...");\n    onRefresh();\n  }\n\n  return (\n    <div>\n      {/* Pass function reference directly */}\n      <button type="button" onClick={handleRefresh}>Refresh</button>\n\n      {/* Wrap parameterized call in an arrow function */}\n      <button type="button" onClick={() => onDelete(itemId)}>Delete</button>\n    </div>\n  );\n}`,
        `// Stopping Bubbling Inside Nested Interactive Cards\nexport function ProjectCard({ project, onOpen, onTogglePin }) {\n  return (\n    <article className="card" onClick={() => onOpen(project.id)}>\n      <h3>{project.title}</h3>\n      <button\n        type="button"\n        onClick={(e) => {\n          e.stopPropagation(); // Prevents triggering card's onOpen!\n          onTogglePin(project.id);\n        }}\n      >\n        {project.pinned ? "Unpin" : "Pin"}\n      </button>\n    </article>\n  );\n}`,
        `// Keyboard Shortcuts (Enter, Escape, Cmd/Ctrl+K)\nexport function CommandInput({ onSubmit, onClose }) {\n  function handleKeyDown(e) {\n    if (e.key === "Escape") {\n      onClose();\n    } else if (e.key === "Enter" && !e.shiftKey) {\n      e.preventDefault();\n      onSubmit();\n    }\n  }\n\n  return <input type="text" placeholder="Type command..." onKeyDown={handleKeyDown} />;\n}`,
      ],
      examples:
        "Example 1 — Fixing the Infinite Re-render Bug:\n// Buggy: <button onClick={setOpen(true)}>Open</button> -> crashes immediately!\n// Fixed: <button onClick={() => setOpen(true)}>Open</button>\n// Output: Opens modal cleanly only when clicked\n\nExample 2 — Isolating Nested Delete Button Inside Clickable Row:\n// Clicking row opens detail drawer; clicking Delete calls e.stopPropagation() then onDelete(id)\n// Output: Row deletes without opening the detail drawer\n\nExample 3 — Reading Modifier Keys on KeyDown:\nfunction onKey(e) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === \"s\") e.preventDefault(); }\n// Output: Intercepts Ctrl+S / Cmd+S to trigger custom React save instead of browser Save Page dialog",
      practicalDemo:
        "1. Build a `<TaskCard>` where clicking the card selects it, and a nested `<button>` inside toggles `starred` using `e.stopPropagation()` so clicking the star does not select the card.\n2. Wire an `onKeyDown` listener inside a quick-add `<input>` that submits on `\"Enter\"` and clears the input on `\"Escape\"`.\n3. Verify that passing `onClick={handleLog}` logs only on click, whereas `onClick={() => handleLog(id)}` passes arguments safely.\n4. Inspect `e.target` vs `e.currentTarget` when clicking a `<span>` nested inside a `<button>`.",
      realWorldUseCases:
        "Rich SaaS interfaces (Gmail, Notion, GitHub Issues) rely on `e.stopPropagation()` on row action menus and `onKeyDown` handlers for keyboard-first navigation (`j`/`k`, `Esc` to close drawers, `Cmd+K` command palettes).",
      summary:
        "Always pass function references—never immediate function calls—to React event props like `onClick` and `onChange`. Use `e.preventDefault()` to suppress native actions, `e.stopPropagation()` to isolate nested interactive buttons, and `onKeyDown` with `e.key` for accessible keyboard support.",
    },
    "Controlled Forms and Validation": {
      introduction:
        "Forms are the primary bridge between user intent and application data—handling authentication, checkout addresses, search filters, and admin CRUD editors. In React's **controlled component** pattern, React state serves as the single source of truth for every `<input>`, `<select>`, and `<textarea>` via `value={...}` paired with `onChange={...}`.\n\nBecause React owns the current input value at every keystroke, controlled forms enable instant inline validation messages, smart submit-disabled states, unified multi-field change handlers (`[e.target.name]`), and effortless programmatic resets after submission.",
      explanation:
        "### How It Works\nA controlled form connects DOM form elements directly to component state:\n- **Controlled Input Contract:** Supplying `value={email}` and `onChange={(e) => setEmail(e.target.value)}` ensures the DOM input always displays React's state (never use `defaultValue` alongside `value`). For checkboxes, bind `checked={isAgreed}` and read `e.target.checked`!\n- **Multi-Field Single Handler:** Instead of creating 6 separate `useState` hooks for a 6-field signup form, keep one `form` state object (`{ name: '', email: '', role: 'student' }`) and use computed property names: `setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))`.\n- **Validation & `touched` Feedback:** Validate field rules with a pure `validate(form)` function returning an `errors` object (`{ email: 'Enter a valid email' }`). Track `touched` fields (`onBlur`) or `submitted` state so users aren't scolded with red errors before finishing typing their first character.\n- **Submit Handling & Disabled State:** Always call `e.preventDefault()` inside `<form onSubmit={handleSubmit}>`, disable the submit button during pending async requests (`disabled={isSubmitting || !isValid}`), and reset state cleanly on success.\n\n### Key Comparison / Rules\n- **Controlled vs. Uncontrolled (`FormData` / `useRef`):** Controlled inputs shine when you need live character counters, masked formatting, conditional fields, or instant validation. Uncontrolled inputs with `new FormData(e.currentTarget)` work nicely for simple static forms with submit-only validation.\n- **Never switch an input from `undefined` to a string:** Always initialize string state as `\"\"` (never `useState()` with `undefined`), or React warns: *\"A component is changing an uncontrolled input to be controlled.\"*\n\n### Common Mistakes & Fixes\n- **Using `e.target.value` on checkboxes:** `checkbox.value` defaults to `\"on\"` even when unchecked! Always read `e.target.checked` for `type=\"checkbox\"`.\n- **Putting `onClick` on the Submit button instead of `onSubmit` on `<form>`:** Misses `Enter` key submission inside text inputs! Always attach `onSubmit={handleSubmit}` on `<form>` with `<button type=\"submit\">`.\n- **Showing validation errors before the user interacts:** Track `touched` (`onBlur`) or `hasSubmitted` before displaying field errors.",
      concepts: [
        {
          term: "Controlled Input Component",
          detail: "A form element whose displayed value or checked state is driven explicitly by React state via value/checked props and updated synchronously via onChange. React remains the single source of truth rather than letting the DOM hold independent input state.",
        },
        {
          term: "Multi-Field Computed Handler",
          detail: "A unified change handler using computed object keys ([e.target.name]: value) to manage arbitrary form fields inside one state object. Matching each input's name attribute to its state property eliminates repetitive per-field boilerplate.",
        },
        {
          term: "Pure Validation Function",
          detail: "A stateless helper validate(values) that inspects current form fields and returns a dictionary mapping invalid field names to clear error messages. Computing validity directly from state keeps submit buttons and inline alerts automatically synchronized.",
        },
        {
          term: "Touched / Blur Error UX",
          detail: "Tracking which fields a user has visited (via onBlur) or whether the form has been submitted before surfacing validation errors. Prevents jarring premature error banners while the user is still typing their first entry.",
        },
        {
          term: "Submit Disabled & Pending Guards",
          detail: "Disabling the submit button while validation fails or while an async submission is in flight (isSubmitting). Combined with aria-invalid and descriptive status text, it prevents duplicate API writes and clarifies why submission is blocked.",
        },
        {
          term: "Checkbox & Select Binding",
          detail: "Checkboxes bind to the boolean checked prop and read e.target.checked, whereas <select> elements bind value directly on the <select> tag rather than setting selected on <option> children. Initializing every field to non-undefined defaults avoids React controlled-mode warnings.",
        },
      ],
      syntaxBlocks: [
        `// Complete Controlled Form with Multi-Field State & Inline Validation\nimport { useState } from "react";\n\nfunction validateForm(values) {\n  const errs = {};\n  if (values.name.trim().length < 2) errs.name = "Name must be at least 2 characters.";\n  if (!values.email.includes("@")) errs.email = "Enter a valid email address.";\n  if (!values.agreed) errs.agreed = "You must accept terms to continue.";\n  return errs;\n}\n\nexport function SignupForm({ onSuccess }) {\n  const [values, setValues] = useState({ name: "", email: "", role: "student", agreed: false });\n  const [touched, setTouched] = useState({});\n  const [submitted, setSubmitted] = useState(false);\n\n  const errors = validateForm(values);\n  const isValid = Object.keys(errors).length === 0;\n\n  function handleChange(e) {\n    const { name, type, value, checked } = e.target;\n    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));\n  }`,
        `// Validation Display, Blur Tracking & Submit Handler (Continued)\n  function handleBlur(e) {\n    setTouched((prev) => ({ ...prev, [e.target.name]: true }));\n  }\n\n  function handleSubmit(e) {\n    e.preventDefault();\n    setSubmitted(true);\n    if (!isValid) return;\n    onSuccess(values);\n    setValues({ name: "", email: "", role: "student", agreed: false });\n    setTouched({});\n    setSubmitted(false);\n  }\n\n  const showErr = (field) => (submitted || touched[field]) && errors[field];`,
        `// Accessible JSX Markup with Inline Errors & Disabled Submit State\n  return (\n    <form onSubmit={handleSubmit} noValidate>\n      <label htmlFor="name">Full Name</label>\n      <input id="name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} aria-invalid={Boolean(showErr("name"))} />\n      {showErr("name") && <p role="alert" className="error">{errors.name}</p>}\n\n      <label htmlFor="email">Email</label>\n      <input id="email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} />\n      {showErr("email") && <p role="alert" className="error">{errors.email}</p>}\n\n      <label><input type="checkbox" name="agreed" checked={values.agreed} onChange={handleChange} /> Accept Terms</label>\n      {showErr("agreed") && <p role="alert" className="error">{errors.agreed}</p>}\n\n      <button type="submit" disabled={submitted && !isValid}>Create Account</button>\n    </form>\n  );\n}`,
      ],
      examples:
        "Example 1 — Handling Checkboxes and Text Inputs in One Handler:\nconst { name, type, value, checked } = e.target;\nsetForm(prev => ({ ...prev, [name]: type === \"checkbox\" ? checked : value }));\n// Output: Sets boolean for checkboxes and string for text/select inputs\n\nExample 2 — Avoiding Controlled/Uncontrolled Warning:\n// Buggy: const [title, setTitle] = useState(); -> starts undefined!\n// Fixed: const [title, setTitle] = useState(\"\"); -> always controlled string\n// Output: Zero React console warnings\n\nExample 3 — Preventing Double Submit During API Save:\n// <button type=\"submit\" disabled={isSaving}>{isSaving ? \"Saving...\" : \"Save\"}</button>\n// Output: Button locks immediately on first submit until request finishes",
      practicalDemo:
        "1. Build a 3-field controlled registration form (`username`, `email`, `acceptTerms`) driven by one `useState` object and one `handleChange` function.\n2. Implement `validate(values)` returning field-specific messages and display inline `<p role=\"alert\">` errors only after a field is blurred (`touched`) or form submission is attempted.\n3. Disable the submit button while `isSubmitting` is true or validation fails after submit, and prevent page reload with `e.preventDefault()`.\n4. Clear all inputs and `touched` state cleanly upon successful submission.",
      realWorldUseCases:
        "Enterprise onboarding wizards, checkout billing forms, and admin settings panels combine controlled state with pure schema validators (like Zod or custom validators) to give instant feedback, accessible `aria-invalid` cues, and reliable form resets.",
      summary:
        "Controlled forms keep `value` and `checked` synchronized with React state on every change. Pair a computed `[e.target.name]` handler with a pure `validate()` helper, `touched` blur tracking, `e.preventDefault()` on `onSubmit`, and disabled button states during errors or pending requests.",
    },
    "Hooks": {
      introduction:
        "React Hooks (`useState`, `useEffect`, `useRef`, `useContext`) allow function components to tap directly into React's state and lifecycle synchronization engine without legacy ES6 class boilerplate. While `useState` stores reactive data, `useEffect` serves a specific architectural job: **synchronizing your component with external systems**—network requests, browser timers, WebSocket subscriptions, or third-party DOM widgets.\n\nWriting leak-free hooks depends on honoring the two **Rules of Hooks** and understanding `useEffect` dependency arrays plus cleanup functions. Misusing `useEffect` for derived calculations or omitting `AbortController` and `clearInterval` cleanup creates stale race conditions and runaway memory leaks.",
      explanation:
        "### How It Works\nReact identifies hooks by **call order** inside a component's Fiber linked list—not by variable name—which dictates strict invocation rules:\n- **The Two Rules of Hooks:**\n  1. **Call Hooks only at the top level:** Never call `useState` or `useEffect` inside `if` conditions, `for` loops, nested functions, or after an early `return`—otherwise call indices shift between renders and corrupt state.\n  2. **Call Hooks only inside React components or custom `use*` hooks:** Never call them inside ordinary helper functions.\n- **`useEffect(setup, deps)` Dependency Array:**\n  - **Omitted (`useEffect(fn)`):** Runs after *every single render* (rarely needed).\n  - **Empty (`[]`):** Runs once on mount (plus dev StrictMode verification) and cleans up on unmount.\n  - **Populated (`[userId, query]`):** Re-runs whenever any dependency changes according to `Object.is`. Every reactive prop, state, or component function read inside the effect belongs in `deps`.\n- **Cleanup Functions (`return () => ...`):** React runs the returned cleanup function **before every re-run of the effect** and once on final component unmount. Always cancel timers (`clearInterval`), remove `window` listeners, and call `controller.abort()` on in-flight `fetch()` calls.\n\n### Key Comparison / Rules\n- **When NOT to use `useEffect`:** You do **not** need `useEffect` to filter lists, format display strings, or respond to a button click! Compute derived data inline during render, and run click side effects inside event handlers.\n- **Handling Race Conditions in Async Effects:** An `effect` callback itself cannot be marked `async` (because async functions return a Promise, not a cleanup function!). Define an inner `async function load()` inside `useEffect`, pass an `AbortController` signal, and ignore `AbortError` in cleanup.\n\n### Common Mistakes & Fixes\n- **Calling a Hook after an early `if (!isOpen) return null;`:** Crashes with `Rendered fewer hooks than expected`. Always place all Hooks above any early `return` statements.\n- **Missing dependency infinite loop (`useEffect(() => setItems([...items, 1]), [items])`):** Updating `items` triggers `items` change endlessly! Use functional updaters (`setItems(prev => ...)`) or remove unnecessary effects.\n- **Ignoring cleanup on `setInterval` or `fetch`:** Leaving timers or stale fetches active after fast tab switches overwrites newer state and leaks memory.",
      concepts: [
        {
          term: "Rules of Hooks (Call Order)",
          detail: "React tracks hook cells strictly by execution sequence across renders rather than by identifier name. Calling hooks exclusively at the top level of function components or custom hooks—never inside conditions, loops, or after early returns—keeps hook slots aligned.",
        },
        {
          term: "useEffect External Synchronization",
          detail: "Runs side effects after React commits DOM updates, allowing components to connect with browser APIs, WebSockets, document titles, or remote endpoints. It is meant for external system synchronization, not for deriving data or handling direct user clicks.",
        },
        {
          term: "Dependency Array Semantics",
          detail: "A list of reactive values passed as the second argument to useEffect that tells React when to tear down and re-run the effect. Omitting reactive dependencies causes stale closure bugs where effects read outdated props or state.",
        },
        {
          term: "Cleanup Function Symmetry",
          detail: "The teardown function returned from useEffect that executes before the effect re-runs with new dependencies and when the component unmounts. Proper cleanup clears intervals, unregisters global listeners, and prevents zombie updates on unmounted views.",
        },
        {
          term: "AbortController Async Guard",
          detail: "Passing a fresh AbortController signal into fetch inside useEffect and calling controller.abort() inside cleanup. If the user types or switches tabs rapidly, slow earlier network responses are cancelled so they never overwrite newer results.",
        },
        {
          term: "eslint-plugin-react-hooks",
          detail: "The official linter rules (rules-of-hooks and exhaustive-deps) bundled in modern Vite/React templates that catch conditional hook calls and missing dependencies statically. Fixing exhaustive-deps warnings rather than suppressing them prevents subtle stale-closure defects.",
        },
      ],
      syntaxBlocks: [
        `// Safe Async Fetch inside useEffect with AbortController Cleanup\nimport { useEffect, useState } from "react";\n\nexport function UserProfile({ userId }) {\n  const [user, setUser] = useState(null);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    async function fetchUser() {\n      try {\n        setError(null);\n        const res = await fetch(\`/api/users/\${userId}\`, { signal: controller.signal });\n        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n        setUser(await res.json());\n      } catch (err) {\n        if (err.name !== "AbortError") setError(err.message);\n      }\n    }\n    fetchUser();\n    return () => controller.abort(); // Cancels stale request if userId changes or unmounts\n  }, [userId]);\n\n  if (error) return <p role="alert">{error}</p>;\n  return <p>{user ? user.name : "Loading..."}</p>;\n}`,
        `// Timer & Global Event Listener Cleanup in useEffect\nexport function LiveClockAndEscape({ onClose }) {\n  const [now, setNow] = useState(() => new Date().toLocaleTimeString());\n\n  useEffect(() => {\n    const timerId = setInterval(() => setNow(new Date().toLocaleTimeString()), 1000);\n    const onKey = (e) => { if (e.key === "Escape") onClose(); };\n    window.addEventListener("keydown", onKey);\n\n    return () => {\n      clearInterval(timerId);\n      window.removeEventListener("keydown", onKey);\n    };\n  }, [onClose]);\n\n  return <time>{now}</time>;\n}`,
        `// Rule of Hooks Violation vs Correct Placement\nexport function Modal({ isOpen, title }) {\n  // GOOD: Hooks always declared unconditionally at the top\n  const [notes, setNotes] = useState("");\n\n  useEffect(() => {\n    if (!isOpen) return;\n    document.title = title;\n  }, [isOpen, title]);\n\n  // Early return happens AFTER all hooks!\n  if (!isOpen) return null;\n  return <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />;\n}`,
      ],
      examples:
        "Example 1 — Eliminating an Unnecessary useEffect:\n// Bad: const [fullName, setFullName] = useState(\"\"); useEffect(() => setFullName(first + \" \" + last), [first, last]);\n// Good: const fullName = `${first} ${last}`; (computed directly during render!)\n// Output: Zero extra render cycle and zero stale state\n\nExample 2 — Cleanup Timing Order on Dependency Change:\n// Render 1 (id=1) -> runs setup(1).\n// Render 2 (id=2) -> runs cleanup(1) FIRST, then runs setup(2).\n// Unmount -> runs cleanup(2).\n// Output: Strict setup/teardown symmetry verified by StrictMode\n\nExample 3 — Why useEffect Callback Cannot Be Async:\n// useEffect(async () => { ... }) returns a Promise instead of a cleanup function!\n// Output: Define `async function run()` inside the sync effect callback and invoke `run()`",
      practicalDemo:
        "1. Write a `<PostViewer postId={id} />` using `useEffect` + `fetch` + `AbortController` and rapidly toggle `id` between `1`, `2`, and `3` while inspecting the Network tab to see earlier requests marked `(canceled)`.\n2. Create a `<Stopwatch />` component with `setInterval` inside `useEffect`, returning `() => clearInterval(id)` and verifying zero timer leaks on unmount.\n3. Intentionally place a `useState` hook below `if (!visible) return null;` to observe React's hook-order crash, then move it above the early return.\n4. Replace a redundant `useEffect`-synced `filteredCount` state with an inline derived variable.",
      realWorldUseCases:
        "Real-time chat widgets subscribe to WebSockets on mount and close sockets cleanly on unmount; typeahead search boxes cancel obsolete `fetch()` requests with `AbortController` so sluggish responses from earlier keystrokes never overwrite fresh results.",
      summary:
        "Call React Hooks strictly at the top level before any conditional returns, and reserve `useEffect` for synchronizing with external systems rather than deriving UI state. Always declare complete dependency arrays and return symmetric cleanup functions for timers, listeners, and `AbortController` requests.",
    },
    "useRef, useMemo and Custom Hooks": {
      introduction:
        "Beyond `useState` and `useEffect`, intermediate React engineering hinges on three specialized hooks: `useRef`, `useMemo`, and custom `use*` hooks. `useRef` provides a mutable `.current` box that persists across renders *without* triggering re-renders—powering both imperative DOM node access (`inputRef.current.focus()`) and non-visual values like timer IDs or previous snapshots.\n\nMeanwhile, `useMemo` caches expensive derived computations between renders when inputs haven't changed, and **Custom Hooks** (`useLocalStorage`, `useDebounce`) let you extract stateful logic and effects out of UI components into clean, reusable, independently testable functions.",
      explanation:
        "### How It Works\nEach hook solves a distinct architectural need:\n- **`useRef(initialValue)` (Two Distinct Jobs):**\n  1. **DOM Refs:** Passing `ref={inputRef}` onto a JSX element binds `inputRef.current` to the actual DOM node after commit—essential for `.focus()`, `.scrollIntoView()`, text selection, or initializing media/canvas APIs.\n  2. **Persistent Mutable Box:** Storing mutable values (`timerRef.current`, `prevIdRef.current`, `renderCount.current`) across re-renders without scheduling a UI re-render when changed.\n- **`useMemo(() => compute(a, b), [a, b])`:** Memoizes the return value of a pure calculation, only re-running `compute` when `a` or `b` changes (`Object.is`). Ideal for filtering/sorting thousands of rows or keeping object/array references stable for memoized children.\n- **Custom Hooks (`useXxx`):** Plain JavaScript functions whose names start with `use` and call built-in hooks internally. Each component calling a custom hook receives **completely isolated** state and effect cells—custom hooks share stateful *logic*, not shared global state!\n\n### Key Comparison / Rules\n- **`useRef` vs. `useState`:** Use `useState` for anything displayed in JSX; updating `ref.current` does **not** re-render the screen! Never read or write `ref.current` during render (except lazy one-time initialization)—read/write refs inside event handlers or `useEffect`.\n- **When to Reach for `useMemo`:** Don't wrap trivial math (`a + b`) or 10-item `.map()` calls in `useMemo`—memoization itself has memory and dependency-comparison cost. Use `useMemo` for genuinely expensive derivations (large dataset sorting/grouping, heavy parsing) or stabilizing reference identity passed into `React.memo` children.\n\n### Common Mistakes & Fixes\n- **Reading `inputRef.current` directly during render:** `inputRef.current` is `null` during initial render before React commits the DOM node! Access `.current` inside `useEffect` or event handlers.\n- **Sharing state expectations on Custom Hooks:** Expecting two components calling `useCounter()` to share one number—they get independent copies! (Use Context or an external store for shared global state.)\n- **Mutating the array inside `useMemo(() => list.sort(...), [list])`:** Still mutates `list` in place! Clone inside `useMemo`: `[...list].sort(...)`.",
      concepts: [
        {
          term: "useRef DOM Element Access",
          detail: "Attaching a ref object created with useRef(null) to a JSX element's ref prop so React populates ref.current with the live DOM element after commit. Enables imperative operations like focusing an input, scrolling a chat pane to bottom, or measuring bounding rectangles.",
        },
        {
          term: "useRef Mutable Persistence",
          detail: "Storing mutable bookkeeping values—such as setInterval IDs, WebSocket handles, or previous prop snapshots—across component re-renders without triggering new render cycles. Changing ref.current happens synchronously rather than waiting for a render snapshot.",
        },
        {
          term: "useMemo Derived Caching",
          detail: "Caches the result of an expensive pure computation between renders and recalculates only when listed dependencies change. Also preserves object or array reference stability so downstream memoized children skip redundant renders.",
        },
        {
          term: "Custom Hook Composition",
          detail: "Extracting reusable combinations of useState, useEffect, and useRef into standalone functions prefixed with use (such as useLocalStorage or useDebounce). Keeps components focused on presentation while isolating cross-cutting browser integration logic.",
        },
        {
          term: "Isolated Per-Call State",
          detail: "Calling the same custom hook in multiple components or multiple times inside one component allocates separate state cells for each call site. Custom hooks share reusable stateful recipes rather than singleton global memory.",
        },
        {
          term: "useDebounce & useLocalStorage Recipes",
          detail: "Canonical custom hook utilities that encapsulate timer cleanup (useDebounce) or JSON serialization and try/catch guards (useLocalStorage) behind simple value/setter APIs. Replacing duplicated effect boilerplate with tested custom hooks dramatically cuts UI bugs.",
        },
      ],
      syntaxBlocks: [
        `// useRef for Auto-Focusing an Input & Tracking Timer IDs\nimport { useEffect, useRef, useState } from "react";\n\nexport function QuickSearch() {\n  const inputRef = useRef(null);\n  const lastQueryRef = useRef("");\n  const [query, setQuery] = useState("");\n\n  useEffect(() => {\n    inputRef.current?.focus(); // Safe: runs after DOM commit\n  }, []);\n\n  function handleSearch(e) {\n    e.preventDefault();\n    if (query === lastQueryRef.current) return;\n    lastQueryRef.current = query;\n    console.log("Executed new search:", query);\n  }\n\n  return (\n    <form onSubmit={handleSearch}>\n      <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} />\n      <button type="submit">Go</button>\n    </form>\n  );\n}`,
        `// Reusable Custom Hook: useLocalStorage (with Safe JSON Parse)\nimport { useEffect, useState } from "react";\n\nexport function useLocalStorage(key, initialValue) {\n  const [value, setValue] = useState(() => {\n    try {\n      const raw = localStorage.getItem(key);\n      return raw !== null ? JSON.parse(raw) : initialValue;\n    } catch {\n      return initialValue;\n    }\n  });\n\n  useEffect(() => {\n    try {\n      localStorage.setItem(key, JSON.stringify(value));\n    } catch (err) {\n      console.error("Failed persisting key:", key, err);\n    }\n  }, [key, value]);\n\n  return [value, setValue];\n}`,
        `// Reusable useDebounce + useMemo for Heavy Filtering\nimport { useEffect, useMemo, useState } from "react";\n\nexport function useDebounce(value, delay = 300) {\n  const [debounced, setDebounced] = useState(value);\n  useEffect(() => {\n    const id = setTimeout(() => setDebounced(value), delay);\n    return () => clearTimeout(id);\n  }, [value, delay]);\n  return debounced;\n}\n\nexport function FilteredCatalog({ items, query }) {\n  const debouncedQuery = useDebounce(query, 250);\n  const filtered = useMemo(() => {\n    const q = debouncedQuery.trim().toLowerCase();\n    return items.filter(item => item.name.toLowerCase().includes(q));\n  }, [items, debouncedQuery]);\n\n  return <p>Matches: {filtered.length}</p>;\n}`,
      ],
      examples:
        "Example 1 — Measuring Scroll Height with a DOM Ref:\n// const boxRef = useRef(null);\n// In click handler: boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: \"smooth\" });\n// Output: Smoothly scrolls chat container to latest message\n\nExample 2 — Dropping Redundant Renders with useDebounce:\n// User types \"r\", \"re\", \"rea\", \"reac\", \"react\" quickly\n// debouncedQuery updates only ONCE 300ms after \"react\" instead of firing 5 API queries!\n// Output: 1 debounced value update\n\nExample 3 — Two Components Using useLocalStorage Independently:\n// Sidebar calls useLocalStorage(\"sidebarOpen\", true); ThemeBtn calls useLocalStorage(\"theme\", \"dark\");\n// Output: Each maintains its own isolated React state synced to its own storage key",
      practicalDemo:
        "1. Implement `useLocalStorage(key, initial)` and replace manual `useState` + `localStorage` code in a settings toggle component.\n2. Implement `useDebounce(value, 350)` and wire it to a search box so an effect logs `\"Searching API for: ...\"` only after typing pauses.\n3. Add a `useRef(null)` onto an `<input>` inside a toggled drawer so opening the drawer automatically focuses the input.\n4. Wrap a 5,000-row filter + numeric sort calculation inside `useMemo` and log inside the memo callback to verify unrelated state updates (like toggling a checkbox) skip recalculation.",
      realWorldUseCases:
        "Production React apps standardize browser integrations into shared hook libraries (`useDebounce`, `useLocalStorage`, `useMediaQuery`, `useOnClickOutside`), while data grids use `useMemo` to filter and sort thousands of rows smoothly at 60fps.",
      summary:
        "Use `useRef` for imperative DOM access and mutable non-rendering values, `useMemo` to cache genuinely costly derived calculations or stabilize object references, and custom `use*` hooks like `useLocalStorage` and `useDebounce` to package stateful browser logic cleanly across components.",
    },
    "Styling Patterns in React": {
      introduction:
        "Styling a scalable React application means balancing developer velocity, CSS isolation (avoiding global class name collisions across 50+ components), and dynamic state-driven styling (active tabs, error borders, and light/dark themes). Modern React teams primarily choose between **Tailwind CSS utility classes** and **CSS Modules (`*.module.css`)**, often pairing both with semantic CSS variables.\n\nWriting clean dynamic styles in React requires handling conditional `className` composition gracefully without producing `\"btn undefined false\"` DOM strings, plus implementing flicker-free dark mode using Tailwind's `dark:` variant or `data-theme` CSS custom properties.",
      explanation:
        "### How It Works\nLet's compare the two dominant production React styling approaches:\n- **Tailwind CSS Utility Classes:** Compose designs directly in JSX (`className=\"flex items-center gap-3 rounded-lg bg-slate-900 px-4 py-2 text-white\"`) using design-token utility classes. Tailwind's JIT compiler scans source files and emits **only** the CSS utilities you actually used—keeping production CSS tiny (~10KB gzipped) with zero global cascade surprises.\n- **CSS Modules (`Button.module.css`):** Standard CSS files where importing `import styles from './Button.module.css'` automatically scopes every class locally (`styles.primary` compiles to `Button_primary__x7f9a`), preventing `.card` or `.title` collisions across teams.\n- **Dynamic Conditional Classes:** Build a tiny helper (like `clsx` or `cn(...classes)`)—`['btn', isActive && 'btn--active', disabled && 'opacity-50'].filter(Boolean).join(' ')`—or map variants via an object lookup (`VARIANT_CLASSES[variant]`).\n- **Dark Mode Strategies:**\n  - **CSS Custom Properties (`data-theme=\"dark\"`):** Define `--bg`, `--surface`, and `--text` on `:root` and override them under `[data-theme=\"dark\"]` so switching themes requires toggling one attribute on `document.documentElement`.\n  - **Tailwind `dark:` Variant:** Prefix classes with `dark:bg-slate-900 dark:text-slate-100` controlled via the `.dark` class on `<html>`.\n\n### Key Comparison / Rules\n- **Never construct partial Tailwind class names dynamically:** Writing `` `bg-\${color}-500` `` breaks Tailwind's static scanner—the utility won't appear in the final CSS bundle! Always write **complete** class strings in lookup objects (`{ blue: 'bg-blue-500', red: 'bg-red-500' }`).\n- **Reserve Inline `style={{}}` for Truly Dynamic Runtime Numbers:** Use classes for layout, colors, and states (`:hover`, `:focus-visible`), and reserve `style={{ width: `${pct}%` }}` for continuous coordinates or progress values.\n\n### Common Mistakes & Fixes\n- **Interpolating booleans straight into template class strings:** `` `card \${isSelected && 'active'}` `` produces `\"card false\"` when unselected! Fix with `.filter(Boolean).join(' ')` or a ternary `isSelected ? 'active' : ''`.\n- **Importing plain `.css` files thinking they are scoped:** `import './Card.css'` applies globally across the entire app; rename to `Card.module.css` for automatic local scoping.\n- **Using `hover:` styling only without `focus-visible:`:** Hurts keyboard accessibility; mirror interactive hover states with `focus-visible:ring-2`.",
      concepts: [
        {
          term: "Tailwind Utility-First Styling",
          detail: "Composing component visuals directly in JSX using single-purpose utility tokens scanned at build time by Tailwind's JIT compiler. Eliminates dead CSS, naming fatigue, and unintended cascade overrides across large component trees.",
        },
        {
          term: "CSS Modules (*.module.css)",
          detail: "Component-scoped stylesheets whose class names are hashed at build time into globally unique identifiers accessed via imported style objects. Ideal when authoring complex keyframe animations, grid areas, or pseudo-element rules cleanly in CSS.",
        },
        {
          term: "Dynamic Class Composition",
          detail: "Safely joining base, variant, and boolean conditional classes using filter(Boolean).join(' ') or utilities like clsx/cn. Using static variant lookup maps guarantees Tailwind's build scanner preserves every generated utility class.",
        },
        {
          term: "Static Scanning Constraint",
          detail: "Tailwind detects utility classes by scanning source files statically for unbroken literal tokens rather than executing JavaScript. Concatenating partial fragments like `text-${size}` prevents the compiler from emitting the corresponding CSS rule.",
        },
        {
          term: "CSS Custom Properties & Dark Mode",
          detail: "Defining semantic design tokens (--surface-bg, --text-primary) on :root and toggling a .dark class or data-theme attribute on <html>. Pairs seamlessly with Tailwind's dark: variant and localStorage persistence for zero-flicker theme switching.",
        },
        {
          term: "Inline Style Boundary",
          detail: "Inline style objects cannot express media queries, :hover/:focus states, or keyframe animations cleanly. Restrict inline style={{}} to continuous runtime measurements such as progress bar widths, drag coordinates, or dynamic CSS variable injection.",
        },
      ],
      syntaxBlocks: [
        `// Tailwind Variant Lookup Map & Safe Conditional Class Joining\nconst BADGE_VARIANTS = {\n  success: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",\n  warning: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",\n  error: "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300",\n};\n\nexport function StatusBadge({ variant = "success", pill = true, children }) {\n  const classes = [\n    "inline-flex items-center px-2.5 py-0.5 text-xs font-semibold",\n    pill ? "rounded-full" : "rounded-md",\n    BADGE_VARIANTS[variant],\n  ]\n    .filter(Boolean)\n    .join(" ");\n\n  return <span className={classes}>{children}</span>;\n}`,
        `// CSS Modules: Scoped Styles Without Global Collisions\n// --- AlertCard.module.css ---\n// .card { border: 1px solid var(--border); padding: 1rem; border-radius: 0.75rem; }\n// .urgent { border-color: #e11d48; background: #fff1f2; }\n\nimport styles from "./AlertCard.module.css";\n\nexport function AlertCard({ urgent, title, children }) {\n  return (\n    <div className={[styles.card, urgent && styles.urgent].filter(Boolean).join(" ")}>\n      <h4>{title}</h4>\n      {children}\n    </div>\n  );\n}`,
        `// Dark Mode Toggle Syncing <html> Class + localStorage\nimport { useEffect, useState } from "react";\n\nexport function ThemeToggle() {\n  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");\n\n  useEffect(() => {\n    document.documentElement.classList.toggle("dark", dark);\n    localStorage.setItem("theme", dark ? "dark" : "light");\n  }, [dark]);\n\n  return (\n    <button type="button" onClick={() => setDark(d => !d)}>\n      {dark ? "Switch to Light" : "Switch to Dark"}\n    </button>\n  );\n}`,
      ],
      examples:
        "Example 1 — Fixing the Tailwind Dynamic Fragment Bug:\n// Broken: className={`bg-${color}-600`} -> Tailwind strips bg-indigo-600 in prod!\n// Fixed: const BG = { indigo: \"bg-indigo-600\", teal: \"bg-teal-600\" }; className={BG[color]}\n// Output: Always included in production CSS bundle\n\nExample 2 — Eliminating 'false' in className Strings:\nconst cls = [\"tab\", isActive && \"tab-active\", false && \"disabled\"].filter(Boolean).join(\" \");\nconsole.log(cls);\n// Output: \"tab tab-active\" (no stray \"false\" token!)\n\nExample 3 — Hybrid CSS Variable + Tailwind Progress Width:\n// <div className=\"h-2 rounded bg-blue-600 transition-all\" style={{ width: `${pct}%` }} />\n// Output: Combines static Tailwind tokens with continuous runtime width",
      practicalDemo:
        "1. Create a `<Button variant size disabled />` component using a static `VARIANT_CLASSES` lookup object and `.filter(Boolean).join(\" \")`.\n2. Create a companion `Modal.module.css` + `Modal.jsx` and inspect the hashed class name (e.g., `_overlay_...`) in Chrome DevTools Elements.\n3. Implement `<ThemeToggle />` toggling `.dark` on `document.documentElement` and persisting `\"dark\"`/`\"light\"` in `localStorage`.\n4. Style a progress meter combining Tailwind layout classes with `style={{ width: `${progress}%` }}`.",
      realWorldUseCases:
        "Design systems like shadcn/ui pair Tailwind utility classes with `clsx`/`tailwind-merge` and semantic CSS custom properties (`--background`, `--primary`) so multi-tenant SaaS products can switch light/dark themes or brand palettes instantaneously.",
      summary:
        "Choose Tailwind CSS or CSS Modules for predictable, collision-free component styling. Compose dynamic classes cleanly via `.filter(Boolean).join(\" \")` and static variant dictionaries (never partial Tailwind string interpolation), and drive dark mode via root `.dark` classes or CSS variables.",
    },
    "Routing": {
      introduction:
        "Single-Page Applications (SPAs) feel instantaneous because navigating between `/`, `/courses/react`, and `/dashboard` swaps React view trees right inside the browser—avoiding full HTML page reloads, flickering white screens, and discarded client state. **React Router** (`react-router-dom`) keeps the browser URL bar, Back/Forward history stack, and rendered React components cleanly synchronized via the HTML5 History API.\n\nProduction SPA routing covers five core primitives: wrapping the app in `<BrowserRouter>`, mapping paths in `<Routes>`/`<Route>`, reading dynamic URL segments via `useParams()`, building accessible navigation with `<Link>` and `<NavLink>`, and gating private views inside `<ProtectedRoute>` wrappers.",
      explanation:
        "### How It Works\nReact Router intercepts client-side navigation and matches the current `window.location.pathname` against declarative route patterns:\n- **`<BrowserRouter>`, `<Routes>`, and `<Route>`:** `<BrowserRouter>` listens to browser history changes; `<Routes>` inspects child `<Route path=\"...\" element={<Page />} />` definitions and renders the best match (including `<Route path=\"*\" element={<NotFound />} />` as a catch-all 404).\n- **Dynamic Params (`useParams`):** Routes like `<Route path=\"/students/:studentId\" element={<StudentDetail />} />` extract URL segments cleanly (`const { studentId } = useParams()`), triggering re-renders automatically when switching from `/students/1` to `/students/2`.\n- **`<Link>` vs. `<NavLink>` vs. `useNavigate()`:** Never use raw `<a href=\"/about\">` for internal routes—that forces a full browser page reload! Use `<Link to=\"/about\">` for declarative links, `<NavLink>` for navbars (automatically supplies `{ isActive }` to style the active tab), and `navigate('/login', { replace: true })` inside event handlers after login/submit.\n- **`<ProtectedRoute>` Auth Guard:** A wrapper component checking `user`/`isAuthenticated` from auth context: if unauthenticated, it renders `<Navigate to=\"/login\" replace state={{ from: location }} />`; otherwise it renders `<Outlet />` (nested child routes) or `{children}`.\n\n### Key Comparison / Rules\n- **`<Navigate replace />` vs. `navigate()`:** Use `replace` on redirects (like unauthenticated guards or post-login redirects) so pressing browser Back doesn't bounce the user back into an infinite redirect loop.\n- **Nested Layouts with `<Outlet />`:** Wrap shared headers/sidebars in a parent `<Route element={<DashboardLayout />}>` rendering `<Outlet />` so sidebars stay mounted without flickering when switching sub-pages.\n\n### Common Mistakes & Fixes\n- **Using `<a href=\"/courses\">` instead of `<Link to=\"/courses\">`:** Destroys all in-memory React state and re-downloads scripts on every click. Always use `<Link>`/`<NavLink>` for internal paths.\n- **Forgetting SPA fallback rewrite on production hosting (`404` on refresh):** Deep-linking directly to `/students/42` hits the static file server; configure Nginx/Vercel/Netlify to serve `index.html` for unknown paths.\n- **Missing `useEffect` reset when `:id` param changes:** Because React reuses the same `<StudentDetail />` instance across `/students/1` -> `/students/2`, ensure `studentId` is in your `useEffect` dependency array.",
      concepts: [
        {
          term: "BrowserRouter & History API",
          detail: "Provides routing context backed by the browser's native pushState and popstate History API. It updates the address bar cleanly without triggering full server HTML page reloads.",
        },
        {
          term: "Routes, Route & Catch-All (*)",
          detail: "Routes evaluates child Route declarations using ranked specificity matching rather than raw declaration order. Adding a fallback Route with path=\"*\" displays a friendly 404 page whenever users visit invalid URLs.",
        },
        {
          term: "Dynamic Parameters (useParams)",
          detail: "Captures named URL segments declared with a colon prefix (such as :courseId) as string properties on the returned params object. Changing URL segments re-renders the matched component with the updated parameter automatically.",
        },
        {
          term: "Link vs. NavLink",
          detail: "Link renders an accessible anchor tag that intercepts clicks for instant client-side transitions. NavLink extends Link by exposing an isActive boolean inside className or style callbacks so active navigation tabs highlight effortlessly.",
        },
        {
          term: "Programmatic Navigation (useNavigate)",
          detail: "Returns an imperative navigate(to, options) function used inside async submit callbacks, logout handlers, or delete confirmations. Passing { replace: true } overwrites the current history entry instead of pushing a stale redirect page.",
        },
        {
          term: "ProtectedRoute & Outlet",
          detail: "An authorization guard component that checks session state before rendering nested child routes via Outlet. Unauthenticated visitors are redirected declaratively with <Navigate to=\"/login\" replace /> while preserving their intended destination.",
        },
      ],
      syntaxBlocks: [
        `// App.jsx — Routes, Dynamic Params, Nested Layout & ProtectedRoute\nimport { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";\n\nfunction ProtectedRoute({ isAuthenticated }) {\n  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;\n}\n\nexport default function App({ isAuthenticated }) {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path="/" element={<HomePage />} />\n        <Route path="/login" element={<LoginPage />} />\n        <Route path="/courses/:courseId" element={<CourseDetail />} />\n        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>\n          <Route path="/dashboard" element={<Dashboard />} />\n          <Route path="/settings" element={<Settings />} />\n        </Route>\n        <Route path="*" element={<NotFoundPage />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}`,
        `// NavLink Active Styling & Programmatic useNavigate()\nimport { NavLink, useNavigate } from "react-router-dom";\n\nexport function Navbar({ onLogout }) {\n  const navigate = useNavigate();\n\n  function handleLogout() {\n    onLogout();\n    navigate("/login", { replace: true });\n  }\n\n  return (\n    <nav className="flex gap-4">\n      <NavLink\n        to="/dashboard"\n        className={({ isActive }) => (isActive ? "font-bold text-blue-600" : "text-slate-600")}\n      >\n        Dashboard\n      </NavLink>\n      <button type="button" onClick={handleLogout}>Sign Out</button>\n    </nav>\n  );\n}`,
        `// Reading Dynamic Route Segments with useParams() & Query Params\nimport { useParams, useSearchParams } from "react-router-dom";\n\nexport function CourseDetail() {\n  const { courseId } = useParams();\n  const [searchParams, setSearchParams] = useSearchParams();\n  const tab = searchParams.get("tab") ?? "overview";\n\n  return (\n    <section>\n      <h1>Course: {courseId}</h1>\n      <button onClick={() => setSearchParams({ tab: "syllabus" })}>Syllabus ({tab})</button>\n    </section>\n  );\n}`,
      ],
      examples:
        "Example 1 — Preserving Original Destination on Login Redirect:\n// Inside ProtectedRoute: <Navigate to=\"/login\" replace state={{ from: location }} />\n// Inside LoginPage after auth: const from = location.state?.from?.pathname ?? \"/dashboard\"; navigate(from, { replace: true });\n// Output: Returns user right back to the deep link they originally clicked!\n\nExample 2 — NavLink Active Class Callback:\n// <NavLink to=\"/courses\" className={({ isActive }) => isActive ? \"nav-active\" : \"nav-idle\"}>Courses</NavLink>\n// Output (on /courses): Renders class=\"nav-active\"\n\nExample 3 — Dynamic Param Extraction:\n// Route: /students/:id | URL: /students/409\n// const { id } = useParams(); -> id === \"409\" (always a string!)",
      practicalDemo:
        "1. Install `react-router-dom` and configure `<BrowserRouter>` with routes for `/`, `/courses`, `/courses/:slug`, `/dashboard`, and `*` (404).\n2. Build a top `<Navbar>` using `<NavLink>` that highlights the active link in bold blue without refreshing the browser.\n3. Wrap `/dashboard` inside `<ProtectedRoute isAuthenticated={isAuth} />` with a mock Login toggle button.\n4. Inside `/courses/:slug`, read `slug` via `useParams()` and switch sub-tabs via `useSearchParams()` (`?tab=syllabus`).",
      realWorldUseCases:
        "Multi-view SaaS portals, learning management systems, and e-commerce sites rely on nested `<Outlet />` layouts, URL search parameters for shareable filter links (`/catalog?category=react&sort=popular`), and `<ProtectedRoute>` guards for role-based admin panels.",
      summary:
        "React Router enables instant multi-page SPA navigation without full browser reloads. Structure routes with `<BrowserRouter>`, `<Routes>`, and `<Outlet />`, link declaratively with `<Link>`/`<NavLink>`, extract dynamic parameters with `useParams()`, and guard private views using `<ProtectedRoute>` with `replace` redirects.",
    },
    "API Integration": {
      introduction:
        "Virtually every production React app acts as a live client communicating with REST or GraphQL backends to load user records, submit mutations, and synchronize persistent state. Reliable API integration requires far more than tossing `fetch()` into a component—it demands modeling explicit **Loading, Error, and Success** UI states, forwarding session cookies (`credentials: 'include'`), executing safe `POST`/`PATCH`/`DELETE` mutations, and handling transient network failures with retry strategies.\n\nCentralizing HTTP boilerplate into a clean `apiClient` wrapper guarantees consistent `res.ok` checks, JSON error message extraction, timeout/abort handling, and uniform credential policies across every feature.",
      explanation:
        "### How It Works\nModel every network operation with a clear finite state shape rather than loose ambiguous booleans:\n- **Loading / Error / Success State Machine:** Track `{ status: 'idle' | 'loading' | 'success' | 'error', data, error }` (or explicit `isLoading`, `error`, `data`). Showing a loading indicator immediately, catching non-2xx HTTP statuses (`if (!res.ok)`), and displaying actionable error alerts keeps users informed instead of staring at blank screens.\n- **Authenticated Cookie Requests (`credentials: 'include'`):** When calling an API on another subdomain/port with `HttpOnly` session cookies, `fetch()` **omits cookies by default** (`same-origin`). Passing `credentials: 'include'` attaches cookies on cross-origin requests (paired with backend `Access-Control-Allow-Credentials: true` and an explicit origin, never `*`).\n- **`POST` Mutations & Optimistic vs. Confirmed Updates:** Send JSON payloads with `method: 'POST'`, `headers: { 'Content-Type': 'application/json' }`, and `body: JSON.stringify(payload)`. Disable submit controls while `isSubmitting` is true, and append/replace the server-returned record in state upon confirmation.\n- **Retry Patterns:** For idempotent `GET` requests failing with transient `502`/`503`/network errors (never blind-retry `400`/`401`/`403` client errors!), implement bounded exponential backoff retries (e.g., 2 retries at 300ms, 600ms) or surface a manual **Retry** button.\n\n### Key Comparison / Rules\n- **Manual `useEffect` + `fetch` vs. Server-State Libraries (TanStack Query / SWR):** Building custom `fetch` hooks teaches core mechanics (`AbortController`, `res.ok`, retry), while large production apps often adopt TanStack Query for automatic background caching, deduplication, and mutation invalidation.\n- **Always extract server error messages:** Parse `const errBody = await res.json().catch(() => ({}))` on `!res.ok` so users see meaningful messages like `\"Email already registered\"` instead of generic `\"500\"`.\n\n### Common Mistakes & Fixes\n- **Forgetting `Content-Type: application/json` on `POST`:** Express/FastAPI won't parse `req.body` as JSON without that header.\n- **Retrying `401 Unauthorized` or `400 Bad Request` in a loop:** Client validation/auth errors won't magically fix themselves on retry; retry only network errors or `5xx` statuses (or let the user click Retry).\n- **Leaking memory or causing race warnings on unmounted components:** Always pass an `AbortController` `signal` from `useEffect` cleanup into `fetch`.",
      concepts: [
        {
          term: "Loading / Error / Success States",
          detail: "Representing every asynchronous fetch lifecycle with mutually exclusive UI states so users always see immediate feedback—skeletons while loading, clear alerts on failure, and rendered data on success. Prevents flashing empty-state messages before the first response arrives.",
        },
        {
          term: "credentials: 'include' Policy",
          detail: "A fetch option instructing the browser to include HttpOnly session cookies and authorization headers on cross-origin API calls. Requires matching server CORS headers allowing credentials and specifying the exact frontend origin.",
        },
        {
          term: "POST / PATCH JSON Mutations",
          detail: "Write requests configured with an HTTP method, Content-Type: application/json header, and JSON.stringify body. Always guard mutations with an isSubmitting lock so slow connections cannot trigger duplicate form submissions.",
        },
        {
          term: "Centralized apiClient Wrapper",
          detail: "A dedicated service module encapsulating base URL resolution, credentials defaults, res.ok validation, and backend error-message parsing. Eliminates duplicated fetch boilerplate and enforces uniform error handling across all features.",
        },
        {
          term: "Bounded Retry & Exponential Backoff",
          detail: "Automatically re-attempting transient network or 5xx server failures a small fixed number of times with increasing delays (such as 300ms then 600ms). Client errors like 400 or 404 fail fast without pointless retries, paired with a manual Retry button.",
        },
        {
          term: "Request Cancellation (AbortSignal)",
          detail: "Forwarding an AbortController signal into apiClient calls so navigation or query changes abort obsolete in-flight requests cleanly. Distinguishing AbortError from real failures ensures cancelled requests never flash false error banners.",
        },
      ],
      syntaxBlocks: [
        `// Centralized apiClient.js with credentials: "include" & Error Extraction\nconst BASE_URL = import.meta.env.VITE_API_URL ?? "";\n\nexport async function apiRequest(path, options = {}) {\n  const res = await fetch(\`\${BASE_URL}\${path}\`, {\n    credentials: "include",\n    ...options,\n    headers: {\n      "Content-Type": "application/json",\n      ...options.headers,\n    },\n  });\n\n  const payload = await res.json().catch(() => null);\n  if (!res.ok) {\n    const err = new Error(payload?.message ?? \`Request failed (\${res.status})\`);\n    err.status = res.status;\n    throw err;\n  }\n  return payload;\n}`,
        `// Bounded GET Retry Helper (Skips 4xx Client Errors & Aborts)\nexport async function fetchWithRetry(path, { signal, retries = 2, delayMs = 300 } = {}) {\n  for (let attempt = 0; attempt <= retries; attempt++) {\n    try {\n      return await apiRequest(path, { signal });\n    } catch (err) {\n      const isClientErr = err.status >= 400 && err.status < 500;\n      if (err.name === "AbortError" || isClientErr || attempt === retries) throw err;\n      await new Promise((r) => setTimeout(r, delayMs * (attempt + 1)));\n    }\n  }\n}`,
        `// Component Managing Loading, Error, Success + POST Mutation\nimport { useEffect, useState } from "react";\n\nexport function NotesFeed() {\n  const [notes, setNotes] = useState([]);\n  const [status, setStatus] = useState("loading");\n  const [error, setError] = useState("");\n  const [reloadKey, setReloadKey] = useState(0);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    setStatus("loading");\n    fetchWithRetry("/api/notes", { signal: controller.signal })\n      .then((data) => { setNotes(data); setStatus("success"); })\n      .catch((err) => {\n        if (err.name !== "AbortError") { setError(err.message); setStatus("error"); }\n      });\n    return () => controller.abort();\n  }, [reloadKey]);\n\n  async function addNote(text) {\n    const created = await apiRequest("/api/notes", { method: "POST", body: JSON.stringify({ text }) });\n    setNotes((prev) => [created, ...prev]);\n  }\n\n  if (status === "loading") return <p>Loading notes...</p>;\n  if (status === "error") return <button onClick={() => setReloadKey(k => k + 1)}>Retry ({error})</button>;\n  return <button onClick={() => addNote("New note")}>Notes ({notes.length})</button>;\n}`,
      ],
      examples:
        "Example 1 — Cookie Auth Across Ports (Vite :5173 -> Express :4000):\n// fetch(\"http://localhost:4000/api/me\", { credentials: \"include\" })\n// Output: Browser attaches HttpOnly session cookie automatically\n\nExample 2 — Parsing Meaningful Server Validation Error:\n// Server responds 400 with { \"message\": \"Course code already exists\" }\n// apiRequest throws Error(\"Course code already exists\") instead of generic \"400\"\n// Output: UI displays \"Course code already exists\" directly in alert banner\n\nExample 3 — Manual Retry Trigger via Counter Key:\n// Incrementing `setReloadKey(k => k + 1)` re-runs the useEffect fetch cleanly\n// Output: Transitions UI back to \"loading\" and retries endpoint",
      practicalDemo:
        "1. Write an `apiRequest(path, options)` helper setting `credentials: 'include'`, `Content-Type: application/json`, and `res.ok` error parsing.\n2. Build a `<UsersDirectory />` component handling `loading`, `error` (with a **Retry** button), and `success` states.\n3. Add a `POST` form that disables its submit button while `isSaving` is true and prepends the newly created item returned by the API.\n4. Simulate an offline/500 failure in DevTools Network tab to verify bounded `fetchWithRetry` retries twice before surfacing the manual Retry UI.",
      realWorldUseCases:
        "Authenticated SaaS dashboards send `credentials: 'include'` on every `apiRequest` to share secure `HttpOnly` JWT/session cookies with backend APIs, while checkout and booking mutations disable buttons and inspect HTTP status codes rigorously to prevent double charges.",
      summary:
        "Model every API call with explicit loading, error, and success states inside a centralized `apiRequest` helper. Set `credentials: 'include'` for cookie authentication, verify `res.ok` before parsing responses, protect `POST` mutations from double submits, and retry only transient failures with bounded backoff or manual retry triggers.",
    },
    "State Management": {
      introduction:
        "As React applications scale to nested layouts, navbars, modals, and multi-tab workspaces, threading user session data, theme tokens, or shopping cart items down five layers of intermediate components (**prop drilling**) clutters codebases and creates brittle refactoring friction.\n\nReact solves tree-wide shared state natively via the **Context API (`createContext` / `useContext`)** paired with **`useReducer`** for structured multi-action transitions. Mastering Context + custom provider hooks (`useAuth()`) alongside knowing when to avoid Context bloat keeps global state modular, readable, and fast.",
      explanation:
        "### How It Works\nReact's built-in state management architecture separates **data distribution** from **state transition logic**:\n- **Context API (`createContext` + `Provider` + `useContext`):** `const AuthContext = createContext(null)` creates a shared channel. Wrapping a subtree in `<AuthContext.Provider value={...}>` lets any descendant at any depth call `useContext(AuthContext)` directly—skipping all middleman components.\n- **Safe Custom Hook Guard:** Wrap `useContext(AuthContext)` inside `export function useAuth()` that throws a clear developer error if called outside `<AuthProvider>` (`if (!ctx) throw new Error('useAuth must be used inside AuthProvider')`).\n- **`useReducer(reducer, initialState)`:** Ideal when state transitions involve multiple related fields or named actions (`ADD_ITEM`, `REMOVE_ITEM`, `UPDATE_QTY`, `CLEAR`). A pure `(state, action) => nextState` reducer centralizes all transition rules outside JSX and is trivial to unit-test.\n- **Avoiding Prop Drilling (Composition First!):** Before reaching for Context, check if **component composition (`{children}`)** already eliminates prop drilling! Passing `<Navbar userMenu={<UserMenu user={user} />} />` keeps `<Navbar>` unaware of `user` entirely.\n\n### Key Comparison / Rules\n- **Context Re-render Scope:** Every consumer calling `useContext(MyContext)` re-renders whenever the Provider's `value` reference changes! **Split fast-changing state** (like search input typing) from **slow-changing state** (auth user, theme), or split `StateContext` and `DispatchContext` so dispatch-only buttons don't re-render when state changes.\n- **Context vs. External Stores (Zustand / Redux Toolkit):** React Context + `useReducer` handles auth, theme, toasts, and cart/wizard state cleanly. When apps manage high-frequency real-time slices (like canvas coordinates or 50 interacting dashboard stores), dedicated atomic stores like Zustand prevent broad context re-renders.\n\n### Common Mistakes & Fixes\n- **Passing a fresh inline object `value={{ user, login }}` without `useMemo` in a frequently re-rendering root:** Causes every consumer in the tree to re-render even when `user` didn't change. Memoize `value` with `useMemo(() => ({ user, login, logout }), [user])` (or stabilize callbacks with `useCallback`).\n- **Mutating `state` inside a `useReducer` case:** Writing `state.items.push(action.item); return state;` fails to trigger updates. Always return fresh copies (`return { ...state, items: [...state.items, action.item] }`).\n- **Putting *everything* in one giant `AppContext`:** Couples unrelated components; keep contexts focused (`AuthContext`, `ThemeContext`, `CartContext`).",
      concepts: [
        {
          term: "Prop Drilling",
          detail: "Passing props manually through multiple intermediate components that neither read nor modify them simply to reach a deeply nested leaf component. While acceptable for 1-2 levels, deep drilling makes component signatures noisy and fragile.",
        },
        {
          term: "Composition Before Context",
          detail: "Passing pre-rendered JSX children or slot props downward so layout shells never need to know about nested component data. Often eliminates prop drilling cleanly without introducing any global Context provider.",
        },
        {
          term: "createContext & Provider",
          detail: "Creates a React Context channel and broadcasts a value object to every descendant wrapped inside <Context.Provider>. Any consumer inside that subtree subscribes automatically to updates whenever the provider's value reference changes.",
        },
        {
          term: "Custom Context Hook Guard",
          detail: "Exporting a wrapper hook such as useAuth() that validates the context value is non-null before returning it. Guarantees missing-provider mistakes fail immediately with an explicit, actionable error message instead of null-dereference crashes.",
        },
        {
          term: "useReducer State Machine",
          detail: "Manages complex state transitions through a pure (state, action) => nextState reducer function triggered via dispatch({ type, payload }). Centralizes business logic outside UI handlers and keeps the dispatch function identity stable forever.",
        },
        {
          term: "Context Splitting & Value Memoization",
          detail: "Separating unrelated contexts (Auth vs Cart) and memoizing provider value objects with useMemo to prevent cascading re-renders across unaffected subtrees. Splitting StateContext from DispatchContext prevents write-only controls from re-rendering on state changes.",
        },
      ],
      syntaxBlocks: [
        `// AuthContext.jsx — Memoized Provider Value + Safe Custom Hook Guard\nimport { createContext, useCallback, useContext, useMemo, useState } from "react";\n\nconst AuthContext = createContext(null);\n\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n  const login = useCallback((userData) => setUser(userData), []);\n  const logout = useCallback(() => setUser(null), []);\n\n  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);\n  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;\n}\n\nexport function useAuth() {\n  const ctx = useContext(AuthContext);\n  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");\n  return ctx;\n}`,
        `// useReducer for Multi-Action Cart State Machine\nimport { useReducer } from "react";\n\nfunction cartReducer(state, action) {\n  switch (action.type) {\n    case "ADD":\n      return [...state, { ...action.item, qty: 1 }];\n    case "REMOVE":\n      return state.filter((x) => x.id !== action.id);\n    case "CLEAR":\n      return [];\n    default:\n      throw new Error(\`Unknown action: \${action.type}\`);\n  }\n}\n\nexport function useCartState() {\n  return useReducer(cartReducer, []);\n}`,
        `// Split State & Dispatch Contexts (Dispatch-Only Buttons Never Re-render!)\nimport { createContext, useContext } from "react";\n\nconst CartStateContext = createContext(null);\nconst CartDispatchContext = createContext(null);\n\nexport function CartProvider({ children }) {\n  const [cart, dispatch] = useCartState();\n  return (\n    <CartStateContext.Provider value={cart}>\n      <CartDispatchContext.Provider value={dispatch}>{children}</CartDispatchContext.Provider>\n    </CartStateContext.Provider>\n  );\n}\n\nexport const useCart = () => useContext(CartStateContext);\nexport const useCartDispatch = () => useContext(CartDispatchContext);`,
      ],
      examples:
        "Example 1 — Eliminating 3 Levels of Prop Drilling via Composition:\n// Instead of <Page user={u} /> -> <Header user={u} /> -> <Avatar user={u} />\n// Render: <Page header={<Header avatar={<Avatar user={u} />} />} />\n// Output: Header never touches `user` prop!\n\nExample 2 — Dispatching Structured Reducer Actions:\n// dispatch({ type: \"ADD\", item: { id: 9, title: \"React Pro\" } });\n// Output: Pure cartReducer returns a new array containing the added item\n\nExample 3 — Catching Missing Provider Early:\n// Calling useAuth() outside <AuthProvider> throws:\n// Output: Error: useAuth must be used inside <AuthProvider>",
      practicalDemo:
        "1. Create `ToastContext.jsx` combining `useReducer` (`ADD_TOAST`, `DISMISS_TOAST`) with `ToastProvider` and a guarded `useToast()` hook.\n2. Wrap your app root in `<ToastProvider>` and trigger a toast notification from a deeply nested form component without passing props down.\n3. Verify that calling `useToast()` outside `<ToastProvider>` throws your clear guard error.\n4. Refactor one prop-drilled layout shell using `{children}` composition instead of Context to compare both approaches.",
      realWorldUseCases:
        "Production apps combine `AuthContext` (current session & permissions), `ThemeContext`, and `ToastContext` with `useReducer` workflows for multi-step checkout carts, onboarding wizards, and undoable document editors.",
      summary:
        "Solve shallow prop drilling with `{children}` composition first, then use focused React Contexts (`createContext`/`useContext`) guarded by custom hooks (`useAuth()`) for cross-tree state. Pair Context with `useReducer` for multi-action transitions, and memoize or split provider contexts to avoid needless subtree re-renders.",
    },
    "Error Boundaries and Loading States": {
      introduction:
        "Networks drop packets, third-party payloads omit expected fields, and lazy bundles fail to download. Without defensive boundaries, a single uncaught JavaScript error inside one small sidebar widget crashes the **entire** React component tree into a blank white screen—and missing loading/empty states leave users guessing whether the app froze.\n\nProduction React interfaces pair **Error Boundaries** (catching unexpected render and lifecycle exceptions with graceful recovery UI) with **Skeleton Loaders** and **Empty States** so every possible viewport state—loading, empty, corrupted, or ready—remains helpful and calm.",
      explanation:
        "### How It Works\nReact treats runtime UI exceptions and async data states as distinct resilience layers:\n- **Error Boundaries (Render-Time Crash Shields):** An Error Boundary is a React Class component (or lightweight wrapper like `react-error-boundary`) implementing `static getDerivedStateFromError(error)` and `componentDidCatch(error, info)`. When any descendant throws during **rendering**, **lifecycle**, or **constructor**, the nearest Error Boundary catches it and renders a clean fallback card with a **Try Again** reset button instead of unmounting the whole page.\n- **Important Scope Limitation:** Error Boundaries catch **render-phase** errors—they do **not** catch errors inside async `fetch` callbacks, `setTimeout`, or `onClick` handlers! Handle those via `try/catch` + `error` state (or `useErrorBoundary().showBoundary(err)`).\n- **Skeleton Loaders vs. Jarring Spinners:** Skeleton placeholders mimic the exact height and layout geometry of upcoming cards/rows (`animate-pulse`), preventing jarring **Cumulative Layout Shift (CLS)** when real content arrives.\n- **Informative Empty States:** Distinguish *zero items exist* (`\"No students enrolled yet — Add your first student\"`) from *zero search matches* (`\"No results for 'xyz' — Clear filter\"`).\n\n### Key Comparison / Rules\n- **Granular Boundaries vs. Single Root Boundary:** Wrapping individual dashboard widgets (Chart, Feed, Sidebar) in separate Error Boundaries ensures a broken Chart widget displays a local retry card while the rest of the dashboard stays usable.\n- **Resetting an Error Boundary:** Provide an `onReset` callback (or pass `resetKeys={[activeTab]}`) so clicking **Retry** clears the boundary's `hasError` state and re-mounts fresh child state.\n\n### Common Mistakes & Fixes\n- **Expecting `try/catch` around `<Child />` in JSX to catch child render errors:** `try { return <Child />; } catch {}` does **not** work because `<Child />` only creates a React element object; React invokes `Child()` later during reconciliation! Only an Error Boundary catches child render crashes.\n- **Expecting an Error Boundary to catch `onClick` errors:** Wrap async/click handlers in `try/catch` and store the error in `useState`.\n- **Rendering blank white space during `isLoading`:** Always render sized skeleton blocks or `aria-busy=\"true\"` status indicators.",
      concepts: [
        {
          term: "Error Boundary Component",
          detail: "A specialized boundary component implementing getDerivedStateFromError and componentDidCatch to intercept JavaScript exceptions thrown by descendant components during rendering. It isolates failures to a localized fallback card rather than letting the entire application crash to a blank screen.",
        },
        {
          term: "Render Errors vs. Event/Async Errors",
          detail: "Error Boundaries capture exceptions thrown synchronously during component render, constructors, and useEffect commit cycles, but cannot intercept asynchronous fetch rejections or event handler exceptions. Event and network errors must be caught locally with try/catch and surfaced via error state.",
        },
        {
          term: "Recovery & Reset Keys",
          detail: "Allowing users to recover from transient failures by clicking a Try Again button that resets boundary error state, or automatically clearing errors when navigation parameters (resetKeys) change. Prevents users from getting permanently stuck on a fallback screen.",
        },
        {
          term: "Skeleton Loading Placeholders",
          detail: "Neutral, layout-matched placeholder shapes displayed while data is fetching so page geometry settles immediately without Cumulative Layout Shift (CLS). Pairing skeletons with aria-busy=\"true\" improves perceived speed and screen-reader feedback.",
        },
        {
          term: "Contextual Empty States",
          detail: "Distinct UI states differentiating an unpopulated dataset (onboarding prompt + primary CTA) from an overly restrictive search filter (clear-filters action). Eliminates user confusion between broken fetches and valid zero-result queries.",
        },
        {
          term: "Granular Fault Isolation",
          detail: "Placing independent Error Boundaries around discrete dashboard widgets alongside a top-level fallback boundary. If an optional analytics chart throws on malformed data, core navigation and sibling panels remain fully functional.",
        },
      ],
      syntaxBlocks: [
        `// Reusable Class-Based ErrorBoundary with Recovery Reset\nimport { Component } from "react";\n\nexport class ErrorBoundary extends Component {\n  constructor(props) {\n    super(props);\n    this.state = { hasError: false, error: null };\n  }\n\n  static getDerivedStateFromError(error) {\n    return { hasError: true, error };\n  }\n\n  componentDidCatch(error, info) {\n    console.error("Boundary caught:", error, info.componentStack);\n  }\n\n  handleReset = () => {\n    this.setState({ hasError: false, error: null });\n    this.props.onReset?.();\n  };\n\n  render() {\n    if (this.state.hasError) {\n      return (\n        <div role="alert" className="rounded border border-rose-300 bg-rose-50 p-4">\n          <h3>Something went wrong loading this section.</h3>\n          <p>{this.state.error?.message}</p>\n          <button type="button" onClick={this.handleReset}>Try Again</button>\n        </div>\n      );\n    }\n    return this.props.children;\n  }\n}`,
        `// Layout-Matched Skeleton Loader Component\nexport function CardListSkeleton({ count = 3 }) {\n  return (\n    <div aria-busy="true" aria-label="Loading content" className="space-y-3">\n      {Array.from({ length: count }).map((_, idx) => (\n        <div key={idx} className="animate-pulse rounded-lg border p-4">\n          <div className="mb-2 h-4 w-1/3 rounded bg-slate-200" />\n          <div className="h-3 w-2/3 rounded bg-slate-200" />\n        </div>\n      ))}\n    </div>\n  );\n}`,
        `// Complete Resilience Shell: ErrorBoundary + Loading + Empty + Data\nexport function WidgetPanel({ isLoading, items, query, onClearQuery, children }) {\n  if (isLoading) return <CardListSkeleton count={4} />;\n  if (items.length === 0) {\n    return (\n      <div className="rounded border border-dashed p-6 text-center">\n        <p>{query ? \`No matches for "\${query}".\` : "No items added yet."}</p>\n        {query && <button type="button" onClick={onClearQuery}>Clear Search</button>}\n      </div>\n    );\n  }\n  return <ErrorBoundary>{children}</ErrorBoundary>;\n}`,
      ],
      examples:
        "Example 1 — Why try/catch Around JSX Fails:\n// try { return <BrokenWidget />; } catch (e) { ... } -> NEVER catches BrokenWidget's render throw!\n// Fixed: <ErrorBoundary><BrokenWidget /></ErrorBoundary>\n// Output: ErrorBoundary catches the throw during reconciliation and shows \"Try Again\"\n\nExample 2 — Isolating One Crashing Widget on a Dashboard:\n// <Dashboard><ErrorBoundary><SalesChart /></ErrorBoundary><ErrorBoundary><RecentOrders /></ErrorBoundary></Dashboard>\n// Output: If SalesChart crashes on null data, RecentOrders still works normally\n\nExample 3 — Distinguishing Search Empty vs Truly Empty:\n// items = [], query = \"react\" -> \"No matches for 'react' [Clear Search]\"\n// items = [], query = \"\" -> \"No students yet [Add First Student]\"\n// Output: Context-aware action reduces user confusion",
      practicalDemo:
        "1. Implement the `ErrorBoundary` class component with `getDerivedStateFromError`, `componentDidCatch`, and a `Try Again` button.\n2. Create a `<BuggyWidget shouldCrash={crash} />` that throws `new Error(\"Corrupt metric\")` during render when `crash` is true, and wrap it inside `<ErrorBoundary onReset={() => setCrash(false)}>`.\n3. Confirm that clicking `Crash` isolates the fallback strictly to the widget while sibling UI buttons continue working, and clicking `Try Again` restores it cleanly.\n4. Add a `<CardListSkeleton count={3} />` and contextual empty-state card to a simulated 1.2s data fetch.",
      realWorldUseCases:
        "Production platforms like Vercel, Notion, and GitHub wrap route panels and third-party embed widgets in localized Error Boundaries reporting to Sentry (`componentDidCatch`) while rendering geometry-matched skeletons to keep Core Web Vitals (CLS) near zero.",
      summary:
        "Wrap vulnerable subtrees in granular Error Boundaries with reset recovery so localized render crashes never take down the whole page. Pair boundaries with `try/catch` in async handlers, geometry-matched skeleton loaders during fetches, and clear contextual empty states.",
    },
    "Performance Optimization": {
      introduction:
        "React's Virtual DOM reconciliation is already fast out of the box, meaning premature optimization often adds complexity without measurable gains. When real bottlenecks emerge—typing lag in massive tables, sluggish tab transitions, or bloated initial JavaScript bundles—targeted optimization relies on two pillars: **cutting unnecessary re-render work** (`React.memo`, `useCallback`, derived-state discipline) and **shrinking initial bundle downloads** via **Code Splitting (`React.lazy` + `Suspense`)**.\n\nAlways **measure first** using the React DevTools Profiler flamegraph before memoizing: identifying which component actually takes 30ms to render—or whether simply moving state down into a smaller child eliminates the parent re-render entirely—produces dramatic speedups with minimal code.",
      explanation:
        "### How It Works\nOptimization techniques target either **render frequency** or **bundle payload**:\n- **Structural Optimization First (Move State Down):** Before reaching for `React.memo`, notice that if a blinking clock or search box state lives in a tiny `<SearchBox />` child instead of the root `<App />`, typing only re-renders `<SearchBox />`—zero memoization needed!\n- **`React.memo(Component)`:** Wraps a component so React skips re-rendering it when its parent re-renders **if all props are shallowly equal (`Object.is`)**. Note: if the parent passes a newly created `{}` object or inline `() => {}` function prop on every render, `React.memo` still re-renders because references changed!\n- **`useCallback(fn, deps)`:** Memoizes a function reference across renders so callbacks passed to `React.memo` children (or listed inside `useEffect` dependency arrays) keep the exact same identity.\n- **Code Splitting (`React.lazy` + `<Suspense>`):** Splits heavy routes or rare modals (like a PDF exporter or Admin Analytics chart) into separate async JS chunks: `const AdminPanel = lazy(() => import('./AdminPanel'))`. Wrapped in `<Suspense fallback={<Spinner />}>`, the browser downloads `AdminPanel` *only* when the user actually navigates there.\n\n### Key Comparison / Rules\n- **`useCallback` vs. `useMemo`:** `useCallback(fn, deps)` caches the **function itself** (identical to `useMemo(() => fn, deps)`), whereas `useMemo(() => compute(), deps)` caches the **computed return value**.\n- **Derived State Discipline:** Storing redundant synced state in `useEffect` forces **two** full render passes on every change (initial render + post-effect `setState` render). Computing derived data inline runs in **one** pass.\n\n### Common Mistakes & Fixes\n- **Wrapping everything in `React.memo` + `useCallback` blindly:** Costs memory and prop-comparison overhead on fast lightweight components, and breaks silently whenever a single inline prop (`style={{ color: 'red' }}`) or `children` JSX is passed.\n- **Using `useCallback` without `React.memo` on the child:** Caches the function for zero benefit—when the parent re-renders, an unmemoized child always re-renders regardless of identical props.\n- **Lazy-loading tiny components or above-the-fold UI:** Splitting a 1KB button adds an extra HTTP waterfall delay; reserve `React.lazy` for route-level pages and heavy third-party libraries (charts, rich-text editors).",
      concepts: [
        {
          term: "React DevTools Profiler",
          detail: "A performance recording tool that measures exact render durations, highlights which components re-rendered, and explains why (state change, parent render, or context update). Profiling prevents wasted effort optimizing fast components while missing true bottlenecks.",
        },
        {
          term: "State Colocation (Move State Down)",
          detail: "Keeping local interactive state—like hover flags, modal open states, or input drafts—inside the smallest leaf component that owns it rather than at the page root. Naturally isolates re-renders without needing memoization boilerplate.",
        },
        {
          term: "React.memo Shallow Comparison",
          detail: "A higher-order wrapper that skips re-rendering a pure component whenever its previous and next props pass shallow Object.is equality. Effective for expensive list rows or charts whose parent re-renders frequently for unrelated reasons.",
        },
        {
          term: "useCallback Reference Stability",
          detail: "Preserves the identical function reference between renders until listed dependencies change. Primarily used to keep callback props stable for React.memo children or to satisfy useEffect dependency arrays safely.",
        },
        {
          term: "Code Splitting (React.lazy & Suspense)",
          detail: "Dynamically imports route pages or heavy modules on demand using ES dynamic import() paired with a <Suspense fallback={...}> boundary. Dramatically shrinks initial JavaScript bundle size and improves Time to Interactive (TTI).",
        },
        {
          term: "Single-Pass Derived State",
          detail: "Computing totals, filtered views, and sorted rankings directly inside render (optionally cached with useMemo) instead of syncing secondary state inside useEffect. Eliminates extra double-render cascades and guarantees zero state drift.",
        },
      ],
      syntaxBlocks: [
        `// React.memo + useCallback Working Together for Expensive Rows\nimport { memo, useCallback, useState } from "react";\n\nconst HeavyRow = memo(function HeavyRow({ item, onSelect }) {\n  console.log("Rendered HeavyRow:", item.id);\n  return <li onClick={() => onSelect(item.id)}>{item.label}</li>;\n});\n\nexport function SelectableList({ items }) {\n  const [selectedId, setSelectedId] = useState(null);\n  const [note, setNote] = useState(""); // Typing here won't re-render HeavyRows!\n\n  const handleSelect = useCallback((id) => {\n    setSelectedId(id);\n  }, []);\n\n  return (\n    <div>\n      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Filter note..." />\n      <p>Selected: {selectedId}</p>\n      <ul>{items.map((item) => <HeavyRow key={item.id} item={item} onSelect={handleSelect} />)}</ul>\n    </div>\n  );\n}`,
        `// Route-Level Code Splitting with React.lazy & Suspense\nimport { lazy, Suspense } from "react";\nimport { Routes, Route } from "react-router-dom";\n\n// Heavy analytics bundle (~300KB chart library) loaded ONLY when visited\nconst AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));\n\nexport function AppRoutes() {\n  return (\n    <Suspense fallback={<div className="p-6">Loading view...</div>}>\n      <Routes>\n        <Route path="/" element={<HomePage />} />\n        <Route path="/analytics" element={<AnalyticsPage />} />\n      </Routes>\n    </Suspense>\n  );\n}`,
        `// Structural Optimization: Moving Fast-Changing State Down\n// BAD: Putting <input> clock/draft state in App re-renders HeavyChart on every tick\n// GOOD: Isolate fast state inside <LiveClock /> so HeavyChart never re-renders!\nfunction LiveClock() {\n  const [time, setTime] = useState(() => new Date().toLocaleTimeString());\n  return <button onClick={() => setTime(new Date().toLocaleTimeString())}>{time}</button>;\n}\n\nexport function CleanDashboard({ data }) {\n  return (\n    <section>\n      <LiveClock />\n      <HeavyChart data={data} />\n    </section>\n  );\n}`,
      ],
      examples:
        "Example 1 — Why useCallback Without React.memo Does Nothing:\n// Child is plain `function Row({ onClick }) {}` (not wrapped in memo)\n// Even with `useCallback`, whenever Parent re-renders, React STILL re-renders Row!\n// Output: Pair useCallback specifically with memo(Row) or useEffect deps\n\nExample 2 — Breaking React.memo Accidentally with Inline Object Props:\n// <HeavyChart options={{ theme: \"dark\" }} /> creates a new object reference every render!\n// Fix: Define static `const CHART_OPTS = { theme: \"dark\" };` outside component or via useMemo\n// Output: HeavyChart skips redundant re-renders\n\nExample 3 — Cutting Initial Bundle via React.lazy:\n// Initial main.js drops from 650KB -> 180KB; AnalyticsPage chunk downloads only on /analytics visit\n// Output: Faster First Load & Time to Interactive",
      practicalDemo:
        "1. Build a parent component containing a text input and a 500-item `<HeavyList items={items} onPick={handlePick} />`, logging inside `HeavyList` to observe it re-rendering on every keystroke.\n2. Wrap `HeavyList` in `React.memo` and wrap `handlePick` in `useCallback`—verify typing in the parent input now logs zero `HeavyList` re-renders.\n3. Add a heavy `AnalyticsPage` component imported via `React.lazy(() => import('./AnalyticsPage'))` inside `<Suspense fallback={<p>Loading chunk...</p>}>` and inspect Network DevTools to see the separate chunk download on route click.\n4. Move a toggling timer state into its own isolated `<TimerBadge />` child to observe structural render isolation without `memo`.",
      realWorldUseCases:
        "Large SaaS workbenches (Figma sidebars, Notion document trees, financial trading terminals) split heavy route editors and charting libraries with `React.lazy` while isolating high-frequency input/drag state into leaf components paired with `React.memo` rows.",
      summary:
        "Measure bottlenecks with the React DevTools Profiler before optimizing. Start with structural fixes—state colocation and single-pass derived state—then apply `React.memo` + `useCallback`/`useMemo` to genuinely expensive subtrees, and split heavy routes with `React.lazy` and `<Suspense>`.",
    },
    "Mini Project: Student Management Dashboard": {
      introduction:
        "This React capstone brings together everything you mastered—JSX, modular components, read-only props, controlled forms with inline validation, immutable array CRUD (`add`, `delete`, `toggle`), live search filtering, derived KPI metrics, and clean tab navigation—into a cohesive **Student Management Dashboard**.\n\nArchitecturally, the dashboard enforces strict **Derived State Discipline**: the single source of truth is `students` (optionally persisted via `useLocalStorage`), `searchQuery`, and `activeTab`. Summary KPI cards (`Total Students`, `Cohort Average`, `Pass Rate`, `Top Score`) and filtered table rows compute directly during render with `useMemo` or pure inline expressions—making state drift impossible.",
      explanation:
        "### How It Works\nWe structure the dashboard into four focused, composable pieces:\n1. **Dashboard State & Persistence:** `students` (`[{ id, name, track, score }]`) managed with `useState` (or `useLocalStorage`), `query` for live case-insensitive search, `trackFilter` (`All`, `React.js`, `JavaScript`, `Backend`), and `activeTab` (`overview`, `directory`, `add`).\n2. **Derived KPI Cards (`<KpiRow />`):** Computes `totalCount`, `avgScore` (`Math.round(sum / len)`), `passCount` (`score >= 60`), and `topPerformer` straight from `students`—guarding against division-by-zero when `students.length === 0`!\n3. **Controlled Add Student Form (`<AddStudentForm />`):** Validates non-empty student name (`>= 2` chars) and numeric score strictly in `0..100`, calls `onAddStudent({ id: crypto.randomUUID(), name, track, score })` upward, and resets cleanly.\n4. **Searchable Student Table (`<StudentTable />`):** Combines `query` and `trackFilter` to filter `students` without mutating the master array, renders accessible empty states with a **Clear Filters** action, and supports immutable row deletion.\n\n### Key Comparison / Rules\n- **Single Source of Truth vs. Synced KPI State:** Never store `averageScore` or `filteredStudents` in separate `useState` variables—deleting a student would force manual recalculation everywhere. Derive them cleanly during render.\n- **Tab Navigation State:** Switching between `Directory` and `Analytics` tabs via `activeTab` state keeps shared `students` data live across views (or wire React Router `<NavLink>` routes if bookmarkable URLs are desired).\n\n### Common Mistakes & Fixes\n- **Dividing by `students.length` when empty:** Produces `NaN%` on the KPI card after deleting the last student! Guard with `students.length ? Math.round(total / students.length) : 0`.\n- **Forgetting `Number(score)` conversion from `<input type=\"number\">`:** DOM input values are always strings (`\"90\" + \"80\" = \"9080\"` in `reduce`!). Always coerce and validate `const numScore = Number(score)` before saving.\n- **Using array index as `key` in `<StudentTable />`:** Deleting a middle student with index keys scrambles row states; always use stable `key={student.id}`.",
      concepts: [
        {
          term: "Derived KPI Aggregation",
          detail: "Calculating total enrollment, average percentage, pass counts, and top scores directly from the canonical students array during render. Guarding empty arrays (students.length ? ... : 0) prevents NaN metrics when all rows are deleted or filtered out.",
        },
        {
          term: "Non-Mutating Search & Track Filtering",
          detail: "Applying .filter() pipelines combining normalized query text and track dropdown selection to produce visible rows without altering the underlying students state. Clearing filters immediately restores the full roster intact.",
        },
        {
          term: "Component Responsibility Decomposition",
          detail: "Separating presentation and state callbacks across <KpiCards />, <AddStudentForm />, <FilterBar />, and <StudentTable />. Each child stays focused, readable, and easy to extend with sorting or edit modals.",
        },
        {
          term: "Validated CRUD State Transitions",
          detail: "Enforcing clean string trimming, numeric range clamping (0-100), and unique crypto.randomUUID() IDs inside controlled submission before appending immutably. Deletions use prev.filter(s => s.id !== id) to preserve reference updates.",
        },
        {
          term: "Tab View Switching",
          detail: "Controlling visible dashboard panels (Overview, Student Directory, Add Student) through a shared activeTab state and accessible role=\"tab\" buttons. Keeps user context seamless without losing unsaved filters across sub-views.",
        },
        {
          term: "Zero-NaN Numeric Coercion",
          detail: "Explicitly converting string values read from HTML inputs via Number() and checking Number.isFinite() prior to storing numeric scores. Prevents string concatenation bugs inside reduce() average formulas.",
        },
      ],
      syntaxBlocks: [
        `// StudentDashboard.jsx — State, Derived KPIs & CRUD Handlers\nimport { useMemo, useState } from "react";\n\nconst INITIAL_STUDENTS = [\n  { id: "s1", name: "Ananya Sharma", track: "React.js", score: 92 },\n  { id: "s2", name: "Vikram Patel", track: "JavaScript", score: 78 },\n  { id: "s3", name: "Meera Nair", track: "React.js", score: 54 },\n];\n\nexport default function StudentDashboard() {\n  const [students, setStudents] = useState(INITIAL_STUDENTS);\n  const [query, setQuery] = useState("");\n  const [track, setTrack] = useState("All");\n  const [activeTab, setActiveTab] = useState("directory");\n\n  const stats = useMemo(() => {\n    const count = students.length;\n    const sum = students.reduce((acc, s) => acc + s.score, 0);\n    const passed = students.filter((s) => s.score >= 60).length;\n    return { count, avg: count ? Math.round(sum / count) : 0, passed };\n  }, [students]);\n\n  const filtered = useMemo(() => {\n    const q = query.trim().toLowerCase();\n    return students.filter((s) => {\n      const matchTrack = track === "All" || s.track === track;\n      const matchText = !q || s.name.toLowerCase().includes(q);\n      return matchTrack && matchText;\n    });\n  }, [students, query, track]);`,
        `// Controlled Add Form with Range Validation & Tabbed Rendering (Continued)\n  const [form, setForm] = useState({ name: "", track: "React.js", score: "" });\n  const [formError, setFormError] = useState("");\n\n  function handleAdd(e) {\n    e.preventDefault();\n    const cleanName = form.name.trim();\n    const numScore = Number(form.score);\n    if (cleanName.length < 2) return setFormError("Name must be at least 2 characters.");\n    if (!Number.isFinite(numScore) || numScore < 0 || numScore > 100) {\n      return setFormError("Score must be between 0 and 100.");\n    }\n    setStudents((prev) => [\n      { id: crypto.randomUUID(), name: cleanName, track: form.track, score: numScore },\n      ...prev,\n    ]);\n    setForm({ name: "", track: "React.js", score: "" });\n    setFormError("");\n    setActiveTab("directory");\n  }\n\n  function handleDelete(id) {\n    setStudents((prev) => prev.filter((s) => s.id !== id));\n  }`,
        `// Dashboard JSX: KPI Cards, Tab Navigation, Search & Student Rows\n  return (\n    <main className="mx-auto max-w-4xl space-y-6 p-6">\n      <section className="grid grid-cols-3 gap-4">\n        <div className="rounded border p-4"><p>Total</p><strong>{stats.count}</strong></div>\n        <div className="rounded border p-4"><p>Average</p><strong>{stats.avg}%</strong></div>\n        <div className="rounded border p-4"><p>Passed (60+)</p><strong>{stats.passed}</strong></div>\n      </section>\n\n      <nav role="tablist" className="flex gap-2">\n        <button role="tab" aria-selected={activeTab === "directory"} onClick={() => setActiveTab("directory")}>Directory</button>\n        <button role="tab" aria-selected={activeTab === "add"} onClick={() => setActiveTab("add")}>+ Add Student</button>\n      </nav>\n\n      {activeTab === "add" ? (\n        <form onSubmit={handleAdd} className="space-y-3">\n          <input placeholder="Student name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />\n          <input type="number" placeholder="Score (0-100)" value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} />\n          {formError && <p role="alert" className="text-rose-600">{formError}</p>}\n          <button type="submit">Save Student</button>\n        </form>\n      ) : (\n        <section className="space-y-3">\n          <input placeholder="Search students..." value={query} onChange={(e) => setQuery(e.target.value)} />\n          <select value={track} onChange={(e) => setTrack(e.target.value)}>\n            <option value="All">All Tracks</option><option value="React.js">React.js</option><option value="JavaScript">JavaScript</option>\n          </select>\n          {filtered.length === 0 ? (\n            <p>No matching students. <button onClick={() => { setQuery(""); setTrack("All"); }}>Reset Filters</button></p>\n          ) : (\n            <ul>{filtered.map((s) => <li key={s.id}>{s.name} ({s.track}) — {s.score}% <button onClick={() => handleDelete(s.id)}>Delete</button></li>)}</ul>\n          )}\n        </section>\n      )}\n    </main>\n  );\n}`,
      ],
      examples:
        "Example 1 — Zero-NaN KPI Average When Roster Is Empty:\nconst students = [];\nconst avg = students.length ? Math.round(students.reduce((a, s) => a + s.score, 0) / students.length) : 0;\nconsole.log(\"Average:\", avg + \"%\");\n// Output: Average: 0%\n\nExample 2 — Combined Text + Track Filter Pipeline:\n// query = \"an\", track = \"React.js\"\n// Matches \"Ananya Sharma\" (React.js), excludes \"Vikram Patel\" (JavaScript)\n// Output: 1 matching student without mutating `students` state\n\nExample 3 — Numeric Score Validation Preventing String Concatenation:\n// Number(\"95\") === 95 (added mathematically in reduce, not \"0\" + \"95\" = \"095\")\n// Output: Accurate cohort average percentage",
      practicalDemo:
        "1. Scaffold `<StudentDashboard />` with initial seed records, live search input, track dropdown filter, and `Directory` / `+ Add Student` tab buttons.\n2. Split `<KpiCards stats={stats} />`, `<AddStudentForm onAdd={handleAdd} />`, and `<StudentTable rows={filtered} onDelete={handleDelete} />` into clean subcomponents.\n3. Test adding a student with an invalid score (`120`) to confirm inline validation blocks submission, then add a valid student (`88`) and verify the KPI Average card updates immediately.\n4. Delete every student to confirm KPI cards show `0` / `0%` (never `NaN%`) and a helpful empty state appears, then persist the roster using your custom `useLocalStorage` hook.",
      realWorldUseCases:
        "This exact architecture—derived KPI summary cards, multi-criteria filtering, validated modal/tab forms, and immutable table CRUD—powers real-world LMS instructor portals, HR employee directories, CRM lead pipelines, and SaaS admin consoles.",
      summary:
        "A clean React dashboard keeps raw records in one canonical state array, computes KPI summaries and filtered rows purely during render, enforces numeric and text validation inside controlled forms, and composes modular subcomponents cleanly across tabs.",
    },
  },
};
