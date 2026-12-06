import type { RichTopicContent } from "./web-frontend";
import type { CourseCurriculumSpec } from "../curriculum-data";

export const EXPAND_JS_MODULES: CourseCurriculumSpec["modules"] = [
  {
    title: "Module 1: JavaScript Foundations, Types, Operators & Control",
    description:
      "Runtime execution, var/let/const, primitive vs reference types, strict operators, conditionals, loops, coercion, destructuring, spread/rest, and DevTools debugging.",
    topics: [
      { title: "Introduction", subtopics: "JS Engine (V8), script defer, Console Debugging, Statements vs Expressions" },
      { title: "Variables", subtopics: "const vs let vs var, Block Scope, Hoisting, Temporal Dead Zone (TDZ)" },
      { title: "Data Types", subtopics: "7 Primitives vs Objects, typeof Quirks, Truthy/Falsy, Explicit Type Conversion" },
      { title: "Operators", subtopics: "Strict === vs ==, Short-Circuit &&/||, Ternary ?:, Optional Chaining ?., Nullish ??" },
      { title: "Control Statements", subtopics: "if/else if ladders, Early Guard Clauses, switch/case break, Pattern Dispatch" },
      { title: "Loops", subtopics: "for, while, do-while, for...of vs for...in, break, continue, Nested Loops" },
      {
        title: "Type Coercion and Strict Mode",
        subtopics: "Implicit vs Explicit Coercion, Abstract Equality Traps, Number/Boolean/String Casting, 'use strict' Safety",
      },
      {
        title: "Template Literals and Destructuring",
        subtopics: "Multi-line Interpolation, Tagged Templates, Object & Array Destructuring, Default Values & Renaming",
      },
      {
        title: "Spread, Rest and Optional Chaining",
        subtopics: "Shallow Object/Array Cloning, Rest Parameters, Optional Method/Index Calls (?.), Nullish Coalescing (??)",
      },
      {
        title: "Debugging with Chrome DevTools",
        subtopics: "Source Breakpoints, Watch Expressions, Call Stack Stepping, Conditional & DOM Mutation Breakpoints",
      },
    ],
  },
  {
    title: "Module 2: Functions, Closures, Data Structures & Built-ins",
    description:
      "Functions, arrow syntax, lexical closures, array methods, functional pipelines, object modeling, String/Date/Math helpers, this binding, classes, Map/Set, and ES Modules.",
    topics: [
      { title: "Functions", subtopics: "Declarations vs Expressions, Arrow Functions, Default & Rest Parameters, Callbacks" },
      { title: "Scope, Closures and Hoisting", subtopics: "Global/Function/Block Scope, Scope Chain, Private State Closures, Factory Functions" },
      { title: "Arrays", subtopics: "Indexing, Mutating push/pop/splice vs Immutable slice/concat, Spread & Destructuring" },
      { title: "Array Higher-Order Methods", subtopics: "map, filter, find, some, every, reduce, Non-Mutating Sort Pipelines" },
      { title: "Objects", subtopics: "Dot vs Bracket Notation, Methods & this, Object.keys/values/entries, Deep vs Shallow Copy" },
      { title: "Strings, Dates and Math", subtopics: "Template Literals, trim/split/replaceAll/includes, Date/Intl Formatting, Math Helpers" },
      {
        title: "this Keyword, call, apply and bind",
        subtopics: "Call-Site Binding Rules, Implicit vs Explicit Binding, Arrow Lexical this, Partial Application via bind",
      },
      {
        title: "Prototypes and ES6 Classes",
        subtopics: "Prototype Chain Lookup, Object.create, class/extends/super, Private #Fields, Getters/Setters & Static Methods",
      },
      {
        title: "Map, Set, WeakMap and Symbols",
        subtopics: "O(1) Key-Value Map, Unique Value Set, Garbage-Collected WeakMap Caches, Unique Symbol Keys",
      },
      {
        title: "ES Modules (import and export)",
        subtopics: "Named vs Default Exports, Namespace & Alias Imports, Dynamic import() Code Splitting, Circular Dependency Hygiene",
      },
    ],
  },
  {
    title: "Module 3: DOM Engineering, Async JS, ES Modules & Capstone",
    description:
      "XSS-safe DOM manipulation, event delegation, JSON/localStorage, Promises/async-await, Event Loop microtasks, Fetch error handling, AbortController/debounce/throttle, RegExp security, and To-Do App project.",
    topics: [
      { title: "DOM", subtopics: "querySelector, textContent vs innerHTML (XSS Safety), classList, createElement" },
      { title: "Events and Delegation", subtopics: "addEventListener, preventDefault, Bubbling vs Capturing, Parent Event Delegation" },
      { title: "Web Storage and JSON", subtopics: "JSON.stringify & JSON.parse, localStorage vs sessionStorage, Safe Try/Catch Parsing" },
      { title: "Promises and Async Await", subtopics: "Promise States, fetch() + res.ok Checks, async/await Try/Catch, Promise.all" },
      { title: "Advanced JavaScript", subtopics: "Event Loop Microtasks vs Macrotasks, Debounce/Throttle, ES Modules export/import" },
      {
        title: "Event Loop, Microtasks and Call Stack",
        subtopics: "Execution Stack Frames, Web APIs, Microtask Queue Priority (Promise.then/queueMicrotask), Macrotask Starvation",
      },
      {
        title: "Fetch API and HTTP Error Handling",
        subtopics: "res.ok Status Checks, Content-Type Guards, Typed ApiError Wrappers, Timeout & Exponential Backoff Retries",
      },
      {
        title: "AbortController, Debouncing and Throttling",
        subtopics: "Canceling Stale Fetch Requests, Search Input Debounce, Scroll/Resize Throttle, Memory-Safe Cleanup",
      },
      {
        title: "Regular Expressions and Form Security",
        subtopics: "Character Classes, Named Capture Groups, ReDoS Catastrophic Backtracking Avoidance, Server-Side Trust Boundaries",
      },
      { title: "Mini Project: Interactive To-Do Application", subtopics: "State-Driven Task List, localStorage Persistence, Filters & Event Delegation" },
    ],
  },
];

export const EXPAND_REACT_MODULES: CourseCurriculumSpec["modules"] = [
  {
    title: "Module 1: React Architecture, JSX, Components & Props",
    description:
      "Declarative rendering, Vite setup, JSX syntax rules, composable components, props & callbacks, list/conditional UI, reconciliation/Virtual DOM, and composition slots.",
    topics: [
      { title: "Introduction", subtopics: "Declarative vs Imperative UI, Virtual DOM Reconciliation, One-Way Data Flow" },
      { title: "Environment Setup", subtopics: "Vite Scaffolding, Project Structure, StrictMode, Environment Variables VITE_*" },
      { title: "JSX", subtopics: "Expression Braces {}, className/htmlFor, Fragments <>, Inline Style Objects" },
      { title: "Components", subtopics: "PascalCase Rules, Pure Functions, Splitting UI, Composition via {children}" },
      { title: "Props", subtopics: "Read-Only Props, Destructuring Defaults, Callback Props (Child to Parent), Spreading" },
      { title: "Conditional Rendering and Lists", subtopics: "Ternary & Logical Guards (Avoid 0 &&), Array .map(), Stable key Requirements" },
      {
        title: "React Reconciliation and Virtual DOM",
        subtopics: "Fiber Tree Diffing, Element Type Matching, Key Stability & State Preservation, Batching & Commit Phase",
      },
      {
        title: "Composition, Children Prop and Slots",
        subtopics: "Containment via children, Named Slot Props, Avoiding Prop Drilling, Compound Component Patterns",
      },
    ],
  },
  {
    title: "Module 2: State, Events, Controlled Forms & React Hooks",
    description:
      "useState immutability, functional updates, synthetic events, form validation, useEffect lifecycle & cleanup, custom hooks, styling patterns, and useReducer state machines.",
    topics: [
      { title: "State", subtopics: "useState Snapshot, Functional Updaters (prev => ...), Immutable Arrays/Objects, Lifting State" },
      { title: "Events", subtopics: "Handler References vs Calls, SyntheticEvent, e.stopPropagation, Keyboard Handlers" },
      { title: "Controlled Forms and Validation", subtopics: "Controlled Inputs, Multi-Field Handlers, Inline Error Messages, Submit Disabled States" },
      { title: "Hooks", subtopics: "Rules of Hooks, useEffect Dependency Array, Timers & AbortController Cleanup" },
      { title: "useRef, useMemo and Custom Hooks", subtopics: "DOM Refs & Persistent Values, Derived Data, Reusable useLocalStorage/useDebounce Hooks" },
      { title: "Styling Patterns in React", subtopics: "Tailwind Utility Classes, CSS Modules, Dynamic Conditional Classes, Dark Mode" },
      {
        title: "useEffect Lifecycle and Cleanup",
        subtopics: "Mount/Update/Unmount Synchronization, Stale Closure Guards, AbortController & Event Listener Teardown",
      },
      {
        title: "useReducer for Complex State",
        subtopics: "Pure Reducer Functions, Discriminated Action Payloads, Finite State Transitions, Co-Located Dispatchers",
      },
    ],
  },
  {
    title: "Module 3: Routing, APIs, Global Context, Speed & Dashboard",
    description:
      "React Router SPA navigation, fetch/Axios integration, Context + useReducer, error boundaries, render performance, custom store patterns, React 19 Suspense/lazy loading, and Student Dashboard.",
    topics: [
      { title: "Routing", subtopics: "BrowserRouter, Routes/Route, Dynamic useParams, Link/NavLink, ProtectedRoute Auth" },
      { title: "API Integration", subtopics: "Loading/Error/Success States, credentials: include, POST Mutations, Retry Patterns" },
      { title: "State Management", subtopics: "Context API (createContext/useContext), useReducer Actions, Avoiding Prop Drilling" },
      { title: "Error Boundaries and Loading States", subtopics: "Graceful Skeleton Loaders, Empty States, Fallback Error UI & Recovery" },
      { title: "Performance Optimization", subtopics: "React.memo, useCallback, Code Splitting React.lazy/Suspense, Derived State Discipline" },
      {
        title: "Context API and Custom Store Patterns",
        subtopics: "Split State/Dispatch Contexts, Memoized Provider Values, Custom Hook Selectors, External Store Subscriptions",
      },
      {
        title: "React 19 Patterns, Suspense and Lazy Loading",
        subtopics: "React.lazy Route Splitting, Suspense Boundaries, useTransition Non-Blocking UI, React 19 useActionState & use()",
      },
      { title: "Mini Project: Student Management Dashboard", subtopics: "Search Filter, Add/Delete CRUD, Derived Avg KPI Cards & Tab Navigation" },
    ],
  },
];

export const EXPAND_NODE_MODULES: CourseCurriculumSpec["modules"] = [
  {
    title: "Module 1: Node Runtime, Modules, Core APIs & Streams",
    description:
      "Non-blocking V8/libuv model, LTS/env setup, CommonJS vs ESM, OS/path/crypto modules, fs/promises, low-RAM Buffers/Streams, core path/OS/URL utilities, and stream piping/backpressure.",
    topics: [
      { title: "Introduction", subtopics: "V8 Engine + libuv Non-Blocking I/O, Process Globals, Ideal vs CPU-Heavy Workloads" },
      { title: "Environment Setup", subtopics: "Node LTS & nvm, package.json Scripts, node --watch & --env-file, .gitignore Rules" },
      { title: "Modules", subtopics: "CommonJS require/module.exports vs ESM import/export, Named Exports, Module Caching" },
      { title: "Core Modules", subtopics: "node:path OS Safety, node:os Metrics, node:url Parsing, node:crypto Secure Tokens" },
      { title: "File System", subtopics: "fs/promises Non-Blocking I/O, Recursive mkdir, Avoiding *Sync Loops in Servers" },
      { title: "Buffers and Streams", subtopics: "Binary Buffer Allocation, Readable/Writable Streams, pipeline() Backpressure Safety" },
      {
        title: "Path, OS and URL Core Utilities",
        subtopics: "path.resolve Traversal Defense, import.meta.dirname, os.cpus/freemem Telemetry, WHATWG URL & URLSearchParams",
      },
      {
        title: "Stream Piping and Backpressure",
        subtopics: "HighWaterMark Buffers, drain Event Flow Control, stream/promises pipeline(), Transform Compression & CSV Parsing",
      },
    ],
  },
  {
    title: "Module 2: Event Loop, Async Patterns, Events, HTTP & npm",
    description:
      "Promises & concurrent Promise.all, Event Loop queues & timers, EventEmitter pub/sub, native node:http servers, npm versioning, logging, HTTP routing/JSON body parsing, and crypto hashing/HMAC/tokens.",
    topics: [
      { title: "Asynchronous Programming", subtopics: "Callbacks to Promises, async/await Try/Catch, Promise.all vs Promise.allSettled" },
      { title: "Event Loop Deep Dive", subtopics: "Timers, Poll I/O, check (setImmediate), nextTick/Microtask Queues & Starvation Defense" },
      { title: "Events", subtopics: "EventEmitter .on/.once/.emit, Decoupled Domain Side Effects, Mandatory error Handler" },
      { title: "HTTP Server", subtopics: "http.createServer, Request Method/URL Routing, JSON Chunk Streaming & Status Codes" },
      { title: "npm Packages", subtopics: "Semver (^ vs ~), dependencies vs devDependencies, npm ci, npm audit Security Scans" },
      { title: "Environment Configuration and Logging", subtopics: "Boot-Time Env Validation, Structured JSON Logs, Graceful SIGTERM Handling" },
      {
        title: "HTTP Routing, Headers and JSON Bodies",
        subtopics: "Method + Path Dispatch, Byte-Limited Body Collectors, Content-Type Negotiation, CORS & Security Headers",
      },
      {
        title: "Crypto Hashing, HMAC and Tokens",
        subtopics: "SHA-256 Digests, scryptSalted Password Hashing, HMAC Webhook Signatures, timingSafeEqual & randomBytes",
      },
    ],
  },
  {
    title: "Module 3: Databases, Auth, Concurrency, Testing & REST Project",
    description:
      "SQL injection-safe pooled DBs, bcrypt + HttpOnly JWT auth, Worker Threads scaling, Node validation/security, automated testing, clustering/PM2 signals, health checks/graceful shutdown, and REST API.",
    topics: [
      { title: "Database Integration", subtopics: "Parameterized SQL Queries, Shared Connection Pools, Prisma ORM & P2002 Conflicts" },
      { title: "Authentication", subtopics: "bcrypt Password Hashing, Signed JWT Payloads, HttpOnly Cookies & Auth Guards" },
      { title: "Child Processes and Worker Threads", subtopics: "Offloading Heavy CPU Tasks to worker_threads, execFile Safety vs Shell Injection" },
      { title: "API Security and Validation", subtopics: "Path Traversal Guards, Safe Input Parsing, Secret Hygiene & Timing-Safe Compares" },
      { title: "Testing and Debugging Node Apps", subtopics: "Built-in node:test Runner & assert, Inspecting Leaks & Breakpoint Debugging" },
      {
        title: "Clustering and Process Signals (PM2)",
        subtopics: "node:cluster Multi-Core Forking, Zero-Downtime Worker Reloads, PM2 ecosystem.config.cjs & Signal Handling",
      },
      {
        title: "Production Health Checks and Graceful Shutdown",
        subtopics: "/healthz vs /readyz Probes, server.close() Connection Draining, DB Pool Cleanup & Bounded Shutdown Timeouts",
      },
      { title: "Mini Project: REST API for Student Management", subtopics: "Modular ESM Server, Full CRUD Routes, 409 Email Conflict & Async Persistence" },
    ],
  },
];

export const EXPAND_JS_REACT_NODE_CONTENT: Record<string, Record<string, RichTopicContent>> = {
  "JavaScript": {
    "Type Coercion and Strict Mode": {
      introduction:
        "JavaScript is a dynamically typed language that frequently converts values from one type to another behind the scenes whenever operators receive mismatched operands. While implicit coercion can appear convenient in quick scripts—such as concatenating numbers into strings—relying on loose equality (`==`) or implicit numeric conversion creates subtle production defects like `\"0\" == false` evaluating to `true` or `[] + {}` yielding `\"[object Object]\"`.\n\nStrict Mode (`\"use strict\"`), standardized in ECMAScript 5 and enabled automatically inside ES Modules and `class` bodies, tightens the engine's runtime semantics. Rather than silently creating global variables on typos or ignoring writes to read-only properties, Strict Mode fails loudly with explicit `ReferenceError` and `TypeError` exceptions so bugs surface immediately during development.",
      explanation:
        "### How It Works\nJavaScript performs coercion through three internal abstract operations: `ToString`, `ToNumber`, and `ToBoolean`. Knowing which operator triggers which conversion removes all guesswork:\n- **String Concatenation vs Arithmetic (`+` vs `-`, `*`, `/`):** If *either* operand of `+` is a string, JavaScript converts the other operand to a string (`\"5\" + 2 === \"52\"`). Arithmetic operators `-`, `*`, `/`, and `%` always invoke `ToNumber`, converting `\"5\" - 2` to `3` and `\"abc\" * 2` to `NaN`.\n- **Loose Equality (`==`) vs Strict Equality (`===`):** `==` follows a complex 12-step coercion table (for example, `null == undefined` is `true`, `\"\" == 0` is `true`, `[1] == 1` is `true`). `===` checks both type and value with zero coercion (except `NaN !== NaN` and `+0 === -0`; use `Object.is(a, b)` when exact bit-level identity matters).\n- **Strict Mode (`\"use strict\"`):** Placed as the first statement of a script or function, Strict Mode forbids undeclared variable assignments, duplicate function parameters, deleting non-configurable properties, and implicit binding of `this` to the global `window` object.\n\n### Key Comparison / Rules\n- **Explicit Casting Functions:** Always convert inputs explicitly with `Number(raw)`, `Number.parseInt(raw, 10)`, `String(val)`, and `Boolean(val)` instead of relying on `+raw` or `raw == true`.\n- **`Number(val)` vs `parseInt(val, 10)`:** `Number(\"\")` returns `0` and `Number(\"12px\")` returns `NaN`; `parseInt(\"12px\", 10)` parses leading digits (`12`), whereas `parseInt(\"\", 10)` returns `NaN`. Always pass radix `10` to `parseInt`.\n- **ES Modules Are Strictly Scoped:** Any file loaded with `<script type=\"module\">` or `\"type\": \"module\"` in Node.js runs in Strict Mode automatically without needing `\"use strict\"`.\n\n### Common Mistakes & Fixes\n- **Checking `if (value == null)` unintentionally vs intentionally:** While `val == null` is a recognized idiom to match both `null` and `undefined`, all other comparisons must use `===` and `!==` to avoid matching `0`, `\"\"`, or `false`.\n- **Silent global variable leaks in non-strict scripts:** Writing `total = 100;` without `let`/`const` attaches `total` to `window` in sloppy mode. Fix by enabling ES Modules or adding `\"use strict\";` so the engine throws `ReferenceError: total is not defined`.\n- **Coercing empty input strings to `0`:** Calling `Number(\"\")` or `Number(\"   \")` yields `0`, falsely passing numeric validation for an empty form field. Fix by checking `raw.trim() !== \"\"` before calling `Number(raw)`.",
      concepts: [
        {
          term: "Implicit vs Explicit Coercion",
          detail: "Implicit coercion happens automatically when operators like `+` or `==` convert mismatched operand types. Explicit coercion uses clear conversion calls such as `Number()`, `String()`, and `Boolean()` to declare intent.",
        },
        {
          term: "Strict Equality (===) & Object.is",
          detail: "Strict equality compares values without type conversion, returning `false` whenever types differ. `Object.is()` behaves like `===` except it treats `NaN` as equal to `NaN` and distinguishes `+0` from `-0`.",
        },
        {
          term: "ToNumber Conversion Traps",
          detail: "Converting empty or whitespace-only strings, `null`, or `false` via `Number()` produces `0`, while `undefined` becomes `NaN`. Validating raw input strings with `.trim()` and `Number.isFinite()` prevents silent zero coercion.",
        },
        {
          term: "Strict Mode (\"use strict\")",
          detail: "An opt-in ECMAScript execution mode that converts silent runtime mistakes—like assigning to undeclared identifiers or writing to frozen properties—into thrown exceptions. ES Modules and classes activate it automatically.",
        },
        {
          term: "Global this Protection",
          detail: "In sloppy mode, calling a plain function sets `this` to `globalThis` (`window`), risking accidental global state corruption. In Strict Mode, `this` remains `undefined` inside standalone function calls.",
        },
      ],
      syntaxBlocks: [
        `// Explicit Input Parsing vs Dangerous Implicit Coercion\nfunction parsePositivePrice(rawInput) {\n  if (typeof rawInput !== "string" || rawInput.trim() === "") {\n    return null; // Prevent Number("   ") === 0 bug!\n  }\n  const parsed = Number(rawInput);\n  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;\n}\n\nconsole.log(parsePositivePrice("499.50")); // 499.5\nconsole.log(parsePositivePrice("   "));    // null\nconsole.log(parsePositivePrice("12px"));   // null`,
        `// Strict Mode Catching Silent Bugs Immediately\n"use strict";\n\nconst config = Object.freeze({ timeoutMs: 3000 });\n\nfunction updateConfig() {\n  // config.timeoutMs = 5000; // TypeError in strict mode (silently ignored in sloppy mode!)\n  // undeclaredCount = 1;     // ReferenceError in strict mode (creates window.undeclaredCount otherwise)\n  return this;                // undefined in strict mode (window in sloppy mode)\n}\nconsole.log("Strict this:", updateConfig());`,
        `// Loose == Traps vs Strict === and Object.is\nconsole.log(0 == "");          // true  (coercion trap)\nconsole.log(0 === "");         // false (safe)\nconsole.log("0" == false);     // true  (both coerce to 0)\nconsole.log(null == undefined);// true\nconsole.log(Object.is(NaN, NaN)); // true (=== returns false)`,
      ],
      examples:
        "Example 1 — String + Number vs Numeric Subtraction:\nconsole.log(\"10\" + 5, \"10\" - 5);\n// Output: \"105\" 5\n\nExample 2 — Safe Integer Parsing with Radix 10:\nconsole.log(Number.parseInt(\"08\", 10), Number.parseInt(\"42px\", 10));\n// Output: 8 42\n\nExample 3 — Guarding Against NaN and Empty Strings:\nconst input = \"\";\nconst valid = input.trim().length > 0 && Number.isFinite(Number(input));\nconsole.log(\"Is valid number:\", valid);\n// Output: Is valid number: false",
      practicalDemo:
        "1. Create a script with `\"use strict\";` at line 1 and intentionally assign to an undeclared variable `score = 10;` to observe the `ReferenceError`.\n2. Freeze an object with `Object.freeze({ port: 3000 })`, attempt to mutate `port`, and verify Strict Mode throws a `TypeError`.\n3. Write a `toSafeAmount(raw)` helper that rejects empty whitespace strings, `NaN`, and `Infinity` while parsing valid decimal strings.\n4. Log comparisons between `0 == \"\"`, `\"0\" == false`, `null === undefined`, and `Object.is(NaN, NaN)` in the console.",
      realWorldUseCases:
        "Payment forms, CSV importers, and query-string parsers (`?page=2&limit=`) receive every parameter as a `string`. Teams use explicit `Number.isFinite()` checks and Strict Mode ES Modules so malformed query values never coerce silently into `0` or corrupt global state.",
      summary:
        "Prefer `===` and explicit conversions (`Number()`, `String()`, `Boolean()`) over implicit coercion, always guard empty strings before numeric casting, and rely on Strict Mode (or ES Modules) to turn silent mistakes into immediate runtime errors.",
    },

    "Template Literals and Destructuring": {
      introduction:
        "Clean JavaScript code avoids verbose string concatenation (`'Hello ' + user.first + ' ' + user.last`) and repetitive property lookups (`const name = res.data.user.name; const role = res.data.user.role;`). ES6 introduced **template literals** and **destructuring assignment** to make text formatting and data extraction declarative, readable, and self-documenting.\n\nTemplate literals use backticks (`` ` ``) to support embedded expressions, multi-line strings, and custom tagged template processors used in GraphQL queries, SQL parameterization, and CSS-in-JS. Destructuring mirrors object and array structure on the left side of an assignment or directly in function parameters, supporting defaults, variable renaming, and nested extraction in a single expression.",
      explanation:
        "### How It Works\n- **Template Literals:** Wrapped in backticks, any `${expression}` placeholder evaluates arbitrary JavaScript expressions and converts the result via `String()`. Line breaks inside backticks are preserved verbatim.\n- **Tagged Template Functions:** Placing a function name immediately before a backtick string (`sql\`SELECT * FROM users WHERE id = \${id}\``) invokes that function with an array of static string segments (`strings`) and all interpolated values (`...values`), allowing libraries to sanitize or parameterize user input safely.\n- **Object Destructuring:** Matches keys by property name (`const { id, name: fullName = \"Guest\" } = user`). Renaming (`name: fullName`) and default fallbacks (`= \"Guest\"`) only trigger when the property is strictly `undefined` (not `null`).\n- **Array Destructuring:** Matches elements by position (`const [first, , third = 0] = scores`). Commas skip unwanted indices cleanly, and `[a, b] = [b, a]` swaps two variables in place without a temporary variable.\n\n### Key Comparison / Rules\n- **Parameter Destructuring with Default `{}`:** Writing `function init({ port = 3000 } = {})` prevents a `TypeError` when callers invoke `init()` with no arguments. Without `= {}`, destructuring `undefined` crashes immediately.\n- **Default Values Trigger Only on `undefined`:** If `{ count = 10 }` receives `{ count: null }`, `count` becomes `null` (not `10`). Combine with nullish coalescing (`??`) when `null` should also fall back.\n- **Avoid Over-Nesting Destructuring:** Deeply nested destructuring like `const { a: { b: { c } } } = obj` throws a `TypeError` if any intermediate parent is `null` or `undefined`. Extract safely step-by-step or combine with `?.` and `?? {}`.\n\n### Common Mistakes & Fixes\n- **Returning an object literal from an arrow function without parentheses:** `const make = () => { a: 1 }` treats `{}` as a block, returning `undefined`. Fix by wrapping in parentheses: `const make = () => ({ a: 1 })`.\n- **Assuming tagged templates concatenate automatically:** A tag function receives `(strings, ...values)` and must assemble or parameterize the result itself.\n- **Forgetting `= {}` on optional options objects:** Calling `connect()` on `function connect({ retries = 3 })` throws `Cannot destructure property 'retries' of 'undefined'`. Fix by adding `= {}` after the destructured parameter.",
      concepts: [
        {
          term: "Template Literals (`...${}...`)",
          detail: "Backtick-delimited strings supporting native multi-line text and inline JavaScript expression interpolation. They eliminate fragile `+` concatenation chains and keep HTML, SQL, or log messages legible.",
        },
        {
          term: "Tagged Templates",
          detail: "A function call syntax (`tag\`text \${val}\``) where JavaScript splits static string literals from dynamic values before passing them to the tag function. Security libraries use this to escape HTML or generate parameterized SQL queries.",
        },
        {
          term: "Object Destructuring",
          detail: "Unpacks properties from an object into local bindings by matching key names. Supports inline renaming (`sourceKey: localAlias`), default values for `undefined` keys, and rest collection (`...rest`).",
        },
        {
          term: "Array Destructuring",
          detail: "Assigns array or iterable elements into variables based on index position, allowing clean element skipping with commas and single-line value swapping.",
        },
        {
          term: "Safe Parameter Defaults (`= {}`)",
          detail: "Providing an empty object fallback on a destructured options parameter ensures a function remains callable with zero arguments without throwing a destructuring `TypeError`.",
        },
      ],
      syntaxBlocks: [
        `// Object Destructuring: Renaming, Defaults & Safe Parameter Options\nfunction createApiClient({ baseUrl = "https://api.vinix.edu", timeoutMs: timeout = 5000 } = {}) {\n  return \`Client -> \${baseUrl} (timeout: \${timeout}ms)\`;\n}\n\nconst user = { id: 42, profile: { handle: "ananya_dev" } };\nconst { id, role = "student", profile: { handle } } = user;\nconsole.log(createApiClient(), id, role, handle);`,
        `// Array Destructuring: Skipping, Swapping & Rest Tail\nconst rankings = ["Gold", "Silver", "Bronze", "Participant"];\nconst [winner, , thirdPlace, ...others] = rankings;\n\nlet left = "A";\nlet right = "B";\n[left, right] = [right, left]; // In-place swap\nconsole.log({ winner, thirdPlace, others, left, right });`,
        `// Tagged Template Literal for Safe HTML Escaping\nfunction escapeHtml(strings, ...values) {\n  const sanitize = (v) =>\n    String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");\n  return strings.reduce((acc, str, i) => acc + str + (i < values.length ? sanitize(values[i]) : ""), "");\n}\n\nconst untrusted = "<script>alert(1)</script>";\nconsole.log(escapeHtml\`<p>User: \${untrusted}</p>\`);`,
      ],
      examples:
        "Example 1 — Destructuring API Payloads Cleanly:\nconst response = { status: 200, data: { items: [10, 20], total: 2 } };\nconst { status, data: { items: [firstItem], total } } = response;\nconsole.log(status, firstItem, total);\n// Output: 200 10 2\n\nExample 2 — Multi-line Template Literal Report:\nconst course = \"JavaScript\";\nconst score = 96;\nconst card = `Course: \${course}\\nScore: \${score}% (\${score >= 80 ? \"Pass\" : \"Retry\"})`;\nconsole.log(card);\n// Output: Course: JavaScript\n// Output: Score: 96% (Pass)\n\nExample 3 — Destructuring Entries in for...of Loops:\nconst scores = { math: 91, code: 98 };\nfor (const [subject, marks] of Object.entries(scores)) {\n  console.log(\`\${subject}: \${marks}\`);\n}\n// Output: math: 91\n// Output: code: 98",
      practicalDemo:
        "1. Write a `formatInvoice({ customer = \"Walk-in\", items = [], taxRate = 0.18 } = {})` function using parameter destructuring and a multi-line template literal.\n2. Extract the first two items from an array `const tasks = [\"Read\", \"Code\", \"Test\", \"Deploy\"]` and capture the rest into `remaining`.\n3. Swap two numeric variables `[min, max] = [max, min]` when `min > max` using array destructuring.\n4. Build a minimal `highlight` tagged template that wraps every interpolated value in `[...]` brackets.",
      realWorldUseCases:
        "React components destructure `props` directly in function signatures (`function Card({ title, variant = 'default' })`), Node.js controllers extract fields from `req.body`, and libraries like `lit-html`, `styled-components`, and `Prisma.$queryRaw` rely on tagged templates for safe interpolation.",
      summary:
        "Use template literals for readable string interpolation and tagged sanitization, and apply object/array destructuring with `= {}` parameter defaults to unpack structured payloads cleanly without defensive boilerplate.",
    },

    "Spread, Rest and Optional Chaining": {
      introduction:
        "Modern JavaScript applications treat state as immutable—creating updated copies of objects and arrays rather than mutating existing references in place. The three-dot operator (`...`) serves two complementary roles depending on context: **spread** expands an iterable or object into individual elements or properties, while **rest** gathers remaining arguments or properties into a single array or object.\n\nWorking with real-world JSON payloads from external APIs also means dealing with missing nested objects and intentional `null` or `0` values. **Optional chaining (`?.`)** and **nullish coalescing (`??`)** let you traverse deep structures and apply fallback defaults safely in one crisp expression without mistaking `0`, `false`, or `\"\"` for missing data.",
      explanation:
        "### How It Works\n- **Spread (`...`) in Literals & Calls:** `[...arr1, ...arr2]` concatenates arrays immutably, while `{ ...defaults, ...overrides }` merges object keys left-to-right (later keys win). Inside function calls, `Math.max(...scores)` spreads an array into positional arguments.\n- **Rest (`...`) in Parameters & Destructuring:** `function logAll(level, ...messages)` collects all trailing arguments into a real `Array` (replacing the legacy array-like `arguments` object). In destructuring, `const { password, ...publicUser } = user` cleanly strips sensitive keys into a new object.\n- **Optional Chaining (`?.`):** Short-circuits and returns `undefined` if the left-hand side is `null` or `undefined`. Supports property access (`user?.address?.city`), dynamic bracket keys (`map?.[key]`), array indexing (`items?.[0]`), and optional function calls (`onSave?.()`).\n- **Nullish Coalescing (`??`):** Returns the right-hand fallback *only* when the left-hand side is `null` or `undefined`—preserving valid falsy values like `0`, `false`, and `\"\"`.\n\n### Key Comparison / Rules\n- **Spread Creates a Shallow Copy:** `{ ...user }` copies top-level properties, but nested objects (`user.address`) still share the same heap reference! For true deep cloning of nested data, use `structuredClone(user)`.\n- **`??` vs `||`:** Never use `count || 10` when `0` is a valid count (`0 || 10` evaluates to `10`). Always use `count ?? 10` so `0` is preserved.\n- **Rest Must Be Last:** A rest parameter or rest destructuring element (`...rest`) must always appear as the final item; placing anything after it throws a `SyntaxError`.\n\n### Common Mistakes & Fixes\n- **Mutating nested state after shallow spread:** Writing `const copy = { ...state }; copy.filters.page = 2;` mutates `state.filters.page` as well. Fix by spreading every nested level you modify (`{ ...state, filters: { ...state.filters, page: 2 } }`) or using `structuredClone`.\n- **Overusing `?.` everywhere (masking bugs):** Chaining `?.` on properties that are contractually required hides upstream API errors as silent `undefined`. Reserve `?.` for genuinely optional fields.\n- **Mixing `??` with `&&` or `||` without parentheses:** `a || b ?? c` throws a `SyntaxError` by spec. Fix by adding explicit parentheses: `(a || b) ?? c`.",
      concepts: [
        {
          term: "Spread Syntax (...)",
          detail: "Expands iterable elements into array literals or function arguments, and copies enumerable own properties into new object literals. It enables concise immutable updates and object merging.",
        },
        {
          term: "Rest Parameters & Rest Properties",
          detail: "Collects an indefinite number of trailing function arguments into a true Array or groups unextracted object/array properties during destructuring. It must always be the final parameter or pattern item.",
        },
        {
          term: "Shallow Copy vs structuredClone",
          detail: "Spreading an object or array duplicates only its top-level container while nested references remain shared. Built-in `structuredClone()` creates an independent deep copy including nested objects, arrays, Dates, and Maps.",
        },
        {
          term: "Optional Chaining (?.)",
          detail: "Safely accesses nested properties, array indices, or callbacks, returning `undefined` instead of throwing a `TypeError` when an intermediate reference is `null` or `undefined`.",
        },
        {
          term: "Nullish Coalescing (??)",
          detail: "Evaluates to its right-hand fallback exclusively when the left operand is nullish (`null` or `undefined`), keeping `0`, `\"\"`, and `false` intact unlike logical OR (`||`).",
        },
      ],
      syntaxBlocks: [
        `// Immutable State Update & Stripping Sensitive Fields with Spread/Rest\nconst baseSettings = { theme: "dark", retries: 3, meta: { region: "in" } };\nconst updated = {\n  ...baseSettings,\n  retries: 5,\n  meta: { ...baseSettings.meta, region: "eu" }, // Nested spread avoids shared mutation\n};\n\nconst dbUser = { id: 1, email: "a@vinix.edu", passwordHash: "scrypt$..." };\nconst { passwordHash, ...safeUser } = dbUser;\nconsole.log(updated, safeUser);`,
        `// Rest Parameters for Flexible Variadic Utilities\nfunction sumWithLabel(label, ...numbers) {\n  const total = numbers.reduce((acc, n) => acc + n, 0);\n  return \`\${label}: \${total}\`;\n}\n\nconst scores = [15, 25, 40];\nconsole.log(sumWithLabel("Total Score", ...scores));`,
        `// Optional Chaining (?.) + Nullish Coalescing (??) on Sparse API Data\nfunction getNotificationSummary(payload, onNotify) {\n  const city = payload?.user?.address?.city ?? "Unknown City";\n  const unread = payload?.stats?.unreadCount ?? 0; // Preserves 0!\n  const firstTag = payload?.tags?.[0] ?? "general";\n  onNotify?.({ city, unread, firstTag });\n  return { city, unread, firstTag };\n}\n\nconsole.log(getNotificationSummary({ stats: { unreadCount: 0 } }));`,
      ],
      examples:
        "Example 1 — Preserving Zero with ?? vs ||:\nconst retries = 0;\nconsole.log(\"With ||:\", retries || 3, \"With ??:\", retries ?? 3);\n// Output: With ||: 3 With ??: 0\n\nExample 2 — Safe Optional Function Invocation:\nconst handlers = { onClose: null };\nhandlers.onClose?.(); // Does not throw\nconsole.log(\"Survived optional call\");\n// Output: Survived optional call\n\nExample 3 — Deep Copy vs Shallow Spread:\nconst original = { tags: [\"js\"] };\nconst deep = structuredClone(original);\ndeep.tags.push(\"react\");\nconsole.log(original.tags, deep.tags);\n// Output: [\"js\"] [\"js\", \"react\"]",
      practicalDemo:
        "1. Create a user object with nested `preferences: { notifications: true }` and `token: \"secret\"`; use rest destructuring to produce `publicUser` without `token`.\n2. Update `preferences.notifications` to `false` immutably using nested object spread, then verify the original object remains `true`.\n3. Write a `readMetric(report)` function using `?.` and `??` so missing `report.metrics.latencyMs` returns `0` without crashing.\n4. Test `structuredClone` on a nested object containing a `Date` and array to confirm mutations to the clone never leak back.",
      realWorldUseCases:
        "Every Redux/React state update uses spread syntax to update slices immutably, backend serializers use rest destructuring (`const { password, ...dto } = user`) to sanitize responses, and frontend telemetry dashboards rely on `?.` and `??` to display sparse API payloads without runtime crashes.",
      summary:
        "Use spread (`...`) for shallow immutable updates, rest (`...`) to gather trailing parameters or strip unwanted keys, `structuredClone()` for deep copies, and `?.` paired with `??` to handle optional nested properties while preserving valid `0` and `false` values.",
    },

    "Debugging with Chrome DevTools": {
      introduction:
        "Adding dozens of temporary `console.log()` statements slows down development and frequently leaves noisy debug output in committed code. Chrome DevTools ships a full interactive JavaScript debugger built directly into the **Sources**, **Network**, and **Console** panels—letting you freeze execution at exact lines, inspect live lexical closures, step into async call stacks, and trace DOM mutations as they happen.\n\nMastering interactive breakpoints cuts bug-hunting time from hours to minutes, especially for intermittent race conditions, unexpected `undefined` properties inside loops, or mysterious CSS/DOM changes triggered by third-party scripts.",
      explanation:
        "### How It Works\nWhen you open DevTools (`F12` or `Ctrl+Shift+I` / `Cmd+Option+I`) and switch to the **Sources** tab, you can inspect the exact source-mapped TypeScript or JavaScript files running in the page:\n- **Line & Conditional Breakpoints:** Clicking a line gutter pauses V8 execution right before that statement runs. Right-clicking to add a **Conditional Breakpoint** (e.g., `user.id === 42`) pauses *only* when that expression evaluates to true inside a 1,000-item loop.\n- **Logpoints:** Inject live console output (`'Item:', item.price`) at any line without editing source files or restarting the dev server.\n- **Stepping Controls:** **Resume (`F8`)** continues to the next breakpoint; **Step Over (`F10`)** runs the current line without entering helper functions; **Step Into (`F11`)** dives inside the called function; **Step Out (`Shift+F11`)** finishes the current function and returns to its caller.\n- **DOM & Event Listener Breakpoints:** In the **Elements** panel, right-click any node -> *Break on -> Subtree modifications / Attribute modifications* to catch the exact JS line mutating a DOM element.\n\n### Key Comparison / Rules\n- **Source Maps (`.map`):** Bundlers like Vite generate source maps so DevTools displays your original readable ESM/JSX/TS code instead of minified production lines.\n- **Async Call Stack Tracing:** Enabling *Async* in the Call Stack pane links `setTimeout`, `fetch().then()`, and `await` continuations back to the original click handler that initiated them.\n- **`debugger;` Statement:** Placing `debugger;` in code acts as a programmatic breakpoint—only active while DevTools is open—but must never be committed to production.\n\n### Common Mistakes & Fixes\n- **Debugging minified code without blackboxing `node_modules`:** Stepping into library internals wastes time. Fix by adding `/node_modules/` to DevTools *Settings -> Ignore List* so `Step Into` skips framework internals and stays in your application code.\n- **Forgetting `Pause on caught exceptions` can trap harmless library `try/catch` blocks:** Enable *Pause on uncaught exceptions* first; toggle *caught exceptions* only when an error is being swallowed silently.\n- **Leaving `debugger;` statements in pull requests:** Configure ESLint's `no-debugger` rule so CI rejects accidental `debugger` lines.",
      concepts: [
        {
          term: "Conditional Breakpoints & Logpoints",
          detail: "Conditional breakpoints pause execution only when a custom JavaScript predicate evaluates to truthy, ideal for large loops. Logpoints print expressions directly to the Console without modifying files or pausing execution.",
        },
        {
          term: "Call Stack & Scope Inspector",
          detail: "While paused, the Call Stack shows the exact sequence of active function frames—including async callers—while the Scope pane reveals live Local, Closure, and Global variables at that instant.",
        },
        {
          term: "Stepping Controls (Over / Into / Out)",
          detail: "Step Over (`F10`) executes the current statement as one unit, Step Into (`F11`) enters nested function bodies, and Step Out (`Shift+F11`) exits the current frame back to its caller.",
        },
        {
          term: "DOM & XHR/Fetch Breakpoints",
          detail: "Special DevTools triggers that pause JavaScript the moment a specific DOM subtree mutates or an outgoing `fetch()` URL contains a matching substring, exposing the exact initiator in the Call Stack.",
        },
        {
          term: "Source Maps & Ignore List",
          detail: "Source maps translate compiled/bundled code back to authored source lines in Sources. Adding `node_modules` to the Ignore List prevents stepping into third-party runtime internals.",
        },
      ],
      syntaxBlocks: [
        `// Practice Target: Spot a Subtle Off-by-One or NaN Bug with Watch Expressions\nfunction calculateCartTotal(items, couponDiscount = 0) {\n  let subtotal = 0;\n  for (const item of items) {\n    // Set a Conditional Breakpoint here: !Number.isFinite(item.price)\n    subtotal += item.price * item.qty;\n  }\n  const finalTotal = Math.max(0, subtotal - couponDiscount);\n  return finalTotal;\n}\n\nconst sampleCart = [\n  { name: "Notebook", price: 120, qty: 2 },\n  { name: "Pen", price: undefined, qty: 3 }, // Inspect why subtotal turns NaN!\n];\nconsole.log(calculateCartTotal(sampleCart, 50));`,
        `// Console Power Helpers (Run Directly in DevTools Console)\n// $_ holds the result of the last evaluated expression\n// $0 references the currently selected node in Elements panel\n// copy(obj) copies a serialized JSON object straight to your OS clipboard\n\nconst diagnosticSnapshot = {\n  url: location.href,\n  localStorageKeys: Object.keys(localStorage),\n  memoryMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : "N/A",\n};\nconsole.table(diagnosticSnapshot);`,
      ],
      examples:
        "Example 1 — Catching Silent NaN Propagation with a Conditional Breakpoint:\n// Condition: Number.isNaN(subtotal)\n// Output: DevTools pauses immediately on iteration 2 (Pen, price: undefined) instead of iteration 1!\n\nExample 2 — Inspecting Elements with $0 and monitorEvents:\n// In DevTools Console after selecting a button in Elements:\n// monitorEvents($0, 'click');\n// Output: Logs every click PointerEvent object in real time until unmonitorEvents($0) is called.\n\nExample 3 — Tracing Why a Class Disappeared with DOM Breakpoints:\n// Elements -> Right-click #modal -> Break on -> Attribute modifications\n// Output: Pauses inside toggleModal() with the exact Call Stack frame highlighted.",
      practicalDemo:
        "1. Open an HTML/JS page in Chrome, open DevTools (`F12`), navigate to **Sources**, and place a breakpoint inside a loop over 5 items.\n2. Right-click the breakpoint to convert it into a **Conditional Breakpoint** (`item.price === undefined`) and reload to confirm execution stops only on the bad item.\n3. Inspect the **Scope** and **Call Stack** panes, add `subtotal` to **Watch**, and step through two lines using **Step Over (`F10`)**.\n4. In **Elements**, select a button, switch to **Console**, and run `monitorEvents($0, ['click', 'keydown'])` to observe live event objects.",
      realWorldUseCases:
        "Frontend engineers use XHR/Fetch breakpoints to locate which legacy module fires duplicate API calls, DOM attribute breakpoints to catch layout-shifting scripts, and Logpoints in staging environments where code cannot be rebuilt locally.",
      summary:
        "Replace shotgun `console.log` debugging with Chrome DevTools breakpoints, conditional triggers, Logpoints, Watch expressions, and DOM/Fetch breakpoints to inspect live Scope and async Call Stacks accurately.",
    },

    "this Keyword, call, apply and bind": {
      introduction:
        "Unlike lexical variables that are resolved by where a function is *written*, JavaScript's `this` keyword is dynamically bound (for regular functions) by *how a function is called*. That single design detail explains why extracting `const fn = user.greet; fn()` suddenly loses access to `user`—throwing `Cannot read properties of undefined` inside event listeners, `setTimeout`, and React class callbacks.\n\nUnderstanding the four `this` binding rules alongside `Function.prototype.call`, `apply`, and `bind`, as well as how ES6 arrow functions bypass dynamic `this` altogether via lexical capture, gives you complete control over object methods and callback contexts.",
      explanation:
        "### How It Works\nFor any non-arrow function, JavaScript resolves `this` at invocation time using four strict rules in decreasing priority:\n1. **`new` Binding:** Calling `new User()` creates a fresh object and binds `this` inside `User` to that new instance.\n2. **Explicit Binding (`call`, `apply`, `bind`):** `fn.call(ctx, a, b)` invokes `fn` immediately with `this = ctx` and comma-separated args; `fn.apply(ctx, [a, b])` invokes `fn` with an array of args; `const bound = fn.bind(ctx, a)` returns a *new permanent function* with `this` (and optionally leading args) locked forever.\n3. **Implicit Binding (`obj.method()`):** When called as a property on an object (`timer.start()`), `this` refers to the object immediately before the dot (`timer`).\n4. **Default Binding (`fn()`):** Calling a standalone function sets `this` to `undefined` in Strict Mode (or `globalThis` in sloppy mode).\n\n### Key Comparison / Rules\n- **Arrow Functions (`=>`) Have No Own `this`:** Arrow functions ignore `call`, `apply`, and `bind` for `this`—instead they inherit `this` lexically from their enclosing scope at creation time. Never use an arrow function as an object method or prototype method if you expect `this` to refer to the receiver object!\n- **`call` vs `apply` vs `bind`:** Use `call` / `apply` for immediate one-off invocation (with spread `fn.call(ctx, ...args)` largely replacing `apply` in ES6+); use `bind` when passing a method as a callback (`btn.addEventListener('click', counter.inc.bind(counter))`).\n\n### Common Mistakes & Fixes\n- **Detaching an object method into a callback:** Passing `setTimeout(logger.flush, 1000)` strips `logger` as the receiver, making `this` `undefined`. Fix with `setTimeout(() => logger.flush(), 1000)` or `logger.flush.bind(logger)`.\n- **Using an arrow function for an object method:** `const user = { name: 'Leo', greet: () => console.log(this.name) }` captures outer module/global `this` (`undefined`), not `user`. Fix by using method shorthand `greet() { console.log(this.name); }`.\n- **Expecting `.bind()` to mutate the original function or re-bind twice:** `.bind()` returns a new wrapper and cannot be overridden by a second `.bind()` call.",
      concepts: [
        {
          term: "Call-Site Binding",
          detail: "The runtime principle that a regular function's `this` value is determined by how it is invoked at the call site—not where it was defined in source code.",
        },
        {
          term: "Implicit vs Default Binding",
          detail: "Implicit binding occurs when invoking `obj.method()`, setting `this` to `obj`. Assigning `const fn = obj.method` and calling `fn()` falls back to Default binding (`undefined` in Strict Mode).",
        },
        {
          term: "Explicit Binding (call & apply)",
          detail: "Methods on `Function.prototype` that immediately invoke a function with a specified `this` context. `call` accepts positional arguments (`fn.call(ctx, 1, 2)`), while `apply` accepts an argument array (`fn.apply(ctx, [1, 2])`).",
        },
        {
          term: "Permanent Binding & Partial Application (bind)",
          detail: "Returns a new function whose `this` context is permanently locked to the provided object, optionally pre-filling leading arguments for clean event callbacks and reusable helpers.",
        },
        {
          term: "Lexical this in Arrow Functions",
          detail: "Arrow functions do not create their own `this` binding; they capture the enclosing lexical scope's `this` at creation time, making them ideal inside nested `map()` or timer callbacks inside methods.",
        },
      ],
      syntaxBlocks: [
        `// Implicit Binding Loss & Fixing It with bind / Arrow Wrapper\nclass MetricsTracker {\n  constructor(service) {\n    this.service = service;\n    this.count = 0;\n  }\n  record(step = 1) {\n    this.count += step;\n    return \`\${this.service}: \${this.count}\`;\n  }\n}\n\nconst tracker = new MetricsTracker("auth-api");\nconst detached = tracker.record;\n// detached(); // TypeError in strict mode: cannot read 'count' of undefined\n\nconst boundRecord = tracker.record.bind(tracker);\nconsole.log(boundRecord(2)); // "auth-api: 2"`,
        `// call, apply & Partial Application via bind\nfunction formatLog(level, message) {\n  return \`[\${level}] (\${this.module}) \${message}\`;\n}\n\nconst billingCtx = { module: "BillingService" };\nconsole.log(formatLog.call(billingCtx, "INFO", "Invoice generated"));\nconsole.log(formatLog.apply(billingCtx, ["WARN", "Retry scheduled"]));\n\n// Partial application: locks both 'this' and first argument "ERROR"\nconst billingError = formatLog.bind(billingCtx, "ERROR");\nconsole.log(billingError("Gateway timeout"));`,
        `// Lexical this Inside Arrow Callbacks vs Regular Object Methods\nconst cohort = {\n  name: "Full-Stack 2026",\n  students: ["Riya", "Dev"],\n  printRoster() {\n    // Arrow function captures printRoster's 'this' (cohort) lexically\n    return this.students.map((student) => \`\${student} @ \${this.name}\`);\n  },\n};\nconsole.log(cohort.printRoster());`,
      ],
      examples:
        "Example 1 — Borrowing Array Methods via call:\nconst arrayLike = { 0: \"alpha\", 1: \"beta\", length: 2 };\nconst upper = Array.prototype.map.call(arrayLike, (s) => s.toUpperCase());\nconsole.log(upper);\n// Output: [\"ALPHA\", \"BETA\"]\n\nExample 2 — Arrow Method Trap on Plain Objects:\nconst broken = { id: 7, getId: () => this?.id };\nconst fixed = { id: 7, getId() { return this.id; } };\nconsole.log(broken.getId(), fixed.getId());\n// Output: undefined 7\n\nExample 3 — Pre-Configuring a Tax Helper with bind:\nfunction applyTax(rate, price) { return +(price * (1 + rate)).toFixed(2); }\nconst applyGst18 = applyTax.bind(null, 0.18);\nconsole.log(applyGst18(1000));\n// Output: 1180",
      practicalDemo:
        "1. Create a `stopwatch` object with `seconds: 0` and a `tick()` method that increments `this.seconds` and logs it.\n2. Pass `stopwatch.tick` directly into `setTimeout(stopwatch.tick, 50)` to observe `this` loss (`NaN` / `TypeError`), then fix it with `.bind(stopwatch)`.\n3. Write a standalone `describe(prefix)` function referencing `this.title` and invoke it against two different objects using `.call()` and `.apply()`.\n4. Inside an object method `renderItems()`, call `this.items.forEach(item => ...)` and verify why the arrow callback preserves `this` while a nested `function() {}` would lose it.",
      realWorldUseCases:
        "DOM event handlers, Node.js `EventEmitter` listeners, and legacy class-based services rely on `.bind(this)` or arrow wrappers to retain instance state when methods are passed as callbacks across asynchronous boundaries.",
      summary:
        "Regular functions determine `this` dynamically from their call site (`new` > `call/apply/bind` > `obj.method` > default), while arrow functions inherit `this` lexically from their enclosing scope. Use `.bind()` or arrow wrappers whenever passing object methods as callbacks.",
    },

    "Prototypes and ES6 Classes": {
      introduction:
        "JavaScript's object model is fundamentally **prototype-based**: every object carries an internal `[[Prototype]]` link pointing to another object from which it inherits shared methods and properties. Even ES6 `class`, `extends`, and `super` syntax—introduced to give engineers clean, familiar object-oriented ergonomics—compiles directly down to prototype chains and constructor functions under the hood.\n\nModern ES2022+ classes go far beyond basic constructors by supporting true runtime-enforced **private `#fields`**, **static utility methods**, **getters/setters** for validated property access, and clean inheritance hierarchies via `extends` and `super`.",
      explanation:
        "### How It Works\n- **Prototype Chain Lookup:** When you access `account.withdraw(50)`, the engine checks `account`'s own properties first. If missing, it follows `Object.getPrototypeOf(account)` (`Account.prototype`), then `Object.prototype`, stopping at `null`. Storing methods on the prototype ensures 10,000 instances share *one* function in memory rather than duplicating closures per object.\n- **ES6 `class` Blueprint:** A `class` defines a `constructor()` for per-instance state and prototype methods directly in its body. Calling a class without `new` throws a `TypeError` automatically, and class bodies run strictly in Strict Mode.\n- **Private `#fields` & `#methods` (ES2022):** Prefixing a field with `#` (e.g., `#balance = 0`) makes it genuinely inaccessible outside the class body—attempting `account.#balance` from outside throws a compile/parse `SyntaxError`.\n- **Inheritance (`extends` & `super`):** Subclasses inherit all prototype methods and static members from a parent class. Inside a subclass `constructor()`, `super(...)` *must* be called before referencing `this`.\n\n### Key Comparison / Rules\n- **Prototype Methods vs Instance Arrow Fields:** Prototype methods (`save() {}`) live once on `Class.prototype` (memory-efficient and easy to spy/mock in tests); class arrow fields (`save = () => {}`) create a separate function closure per instance (useful only when passing detached event callbacks).\n- **Composition over Deep Inheritance:** Prefer shallow 1–2 level `extends` hierarchies (like custom `Error` subclasses) and compose shared behaviors via helper functions or dependency injection rather than brittle multi-level trees.\n\n### Common Mistakes & Fixes\n- **Using `this` before `super()` in a subclass constructor:** Throws `ReferenceError: Must call super constructor in derived class before accessing 'this'`. Always invoke `super(...)` first.\n- **Forgetting `hasOwn` / `Object.hasOwn()` in prototype-unsafe lookups:** Plain `{}` inherits `toString` and `constructor` from `Object.prototype`. Use `Object.hasOwn(obj, key)` or `Map` for arbitrary user keys.\n- **Assuming `_balance` underscore convention is private:** `_balance` is still publicly writable; use `#balance` for real encapsulation.",
      concepts: [
        {
          term: "Prototype Chain ([[Prototype]])",
          detail: "The internal delegation link connecting each JavaScript object to its prototype object up to `Object.prototype` and `null`. Property reads walk this chain automatically without duplicating shared methods on every instance.",
        },
        {
          term: "ES6 Class & Constructor",
          detail: "Declarative syntax over JavaScript's prototype system that initializes instance state in `constructor()`, places shared methods on `Class.prototype`, and enforces invocation with `new`.",
        },
        {
          term: "Private Fields (#field)",
          detail: "Hard-encapsulated class properties and methods prefixed with `#` that cannot be read, overwritten, or enumerated outside the declaring class body.",
        },
        {
          term: "Inheritance (extends & super)",
          detail: "Connects a subclass prototype to a parent class prototype (`extends`) and delegates parent initialization or overridden method calls via `super(...)` and `super.method()`.",
        },
        {
          term: "Getters, Setters & Static Members",
          detail: "`get` and `set` intercept property reads/writes for computed values or validation, while `static` attaches factory methods or constants directly onto the class constructor itself.",
        },
      ],
      syntaxBlocks: [
        `// Production ES6+ Class with Private #Field, Getter, Setter & Static Factory\nclass BankAccount {\n  #balance;\n  static currency = "INR";\n\n  constructor(owner, initialBalance = 0) {\n    this.owner = owner;\n    this.#balance = Math.max(0, initialBalance);\n  }\n\n  get balance() {\n    return this.#balance;\n  }\n\n  deposit(amount) {\n    if (!Number.isFinite(amount) || amount <= 0) throw new RangeError("Invalid deposit");\n    this.#balance += amount;\n    return this.#balance;\n  }\n\n  static fromRecord(record) {\n    return new BankAccount(record.owner, record.openingBalance);\n  }\n}`,
        `// Extending Built-in Error for Domain-Specific HTTP Exceptions\nclass HttpError extends Error {\n  constructor(statusCode, message, code = "ERR_HTTP") {\n    super(message); // Must come before any 'this' access\n    this.name = "HttpError";\n    this.statusCode = statusCode;\n    this.code = code;\n  }\n}\n\nconst err = new HttpError(404, "Student record not found", "STUDENT_MISSING");\nconsole.log(err instanceof Error, err instanceof HttpError, err.statusCode);`,
        `// Verifying Prototype Sharing vs Own Properties\nconst acct = BankAccount.fromRecord({ owner: "Meera", openingBalance: 1500 });\nconsole.log(Object.hasOwn(acct, "owner"));   // true (own property)\nconsole.log(Object.hasOwn(acct, "deposit")); // false (lives on BankAccount.prototype)\nconsole.log(Object.getPrototypeOf(acct) === BankAccount.prototype); // true`,
      ],
      examples:
        "Example 1 — Hard Encapsulation with #balance:\nconst acc = new BankAccount(\"Rohan\", 500);\nacc.deposit(250);\nconsole.log(acc.balance);\n// Output: 750 (and acc.#balance is a SyntaxError outside the class)\n\nExample 2 — Subclass Overriding with super.describe():\nclass Vehicle { constructor(brand) { this.brand = brand; } describe() { return this.brand; } }\nclass ElectricCar extends Vehicle {\n  constructor(brand, rangeKm) { super(brand); this.rangeKm = rangeKm; }\n  describe() { return \`\${super.describe()} (\${this.rangeKm}km EV)\`; }\n}\nconsole.log(new ElectricCar(\"Tata\", 450).describe());\n// Output: Tata (450km EV)\n\nExample 3 — Prototype Lookup with Object.create(null) Dictionary:\nconst safeDict = Object.create(null);\nsafeDict[\"toString\"] = \"custom\";\nconsole.log(safeDict.toString, Object.getPrototypeOf(safeDict));\n// Output: custom null",
      practicalDemo:
        "1. Implement a `RateLimiter` class using private `#tokens` and `#maxTokens` fields with a `consume()` method and a `remaining` getter.\n2. Subclass `Error` into `ValidationError` accepting `(field, message)`, calling `super(message)` and setting `this.field = field`.\n3. Add a `static fromJSON(jsonString)` helper that parses JSON and constructs an instance safely.\n4. Inspect `Object.getPrototypeOf(instance)` and `Object.hasOwn(instance, ...)` in the console to verify shared prototype methods.",
      realWorldUseCases:
        "Backend services extend `Error` into typed `AppError`, `AuthError`, and `NotFoundError` classes for centralized error middleware; browser SDKs and Node streams use classes with `#private` internal buffers to prevent callers from corrupting internal state.",
      summary:
        "ES6 classes provide clean syntax over JavaScript's prototype delegation chain. Store shared methods on the prototype, protect invariants with `#private` fields and getters/setters, and always call `super()` before `this` in subclasses.",
    },

    "Map, Set, WeakMap and Symbols": {
      introduction:
        "Plain JavaScript objects (`{}`) and arrays (`[]`) work well for fixed schemas and ordered lists, but they fall short as general-purpose hash tables or unique collections. Plain objects coerce all string keys, inherit prototype keys like `__proto__` and `constructor`, and cannot use object references or numbers as distinct keys. Scanning an array with `.includes()` to check membership also degrades to linear `O(n)` time as datasets grow.\n\nES6 introduced **`Map`**, **`Set`**, **`WeakMap`**, and **`Symbol`** to solve these exact engineering problems: `Map` provides guaranteed `O(1)` lookup with any key type, `Set` enforces uniqueness cleanly, `WeakMap` enables memory-leak-free metadata caching, and `Symbol` creates collision-proof property identifiers.",
      explanation:
        "### How It Works\n- **`Map`:** Stores `[key, value]` pairs in insertion order, accepts *any* key type (objects, functions, numbers, strings) without stringifying them, exposes `.size` directly, and never collides with `Object.prototype` keys.\n- **`Set`:** Stores unique values using `SameValueZero` equality (so `NaN` deduplicates properly). Checking `.has(item)` runs in average `O(1)` time, and ES2025/modern browsers add native set algebra (`setA.intersection(setB)`, `union`, `difference`).\n- **`WeakMap` (and `WeakSet`):** Keys *must* be objects (or non-registered symbols) held **weakly**. When no other code references a key object, the garbage collector reclaims both the key and its associated cached value automatically—preventing memory leaks on DOM nodes or transient request objects.\n- **`Symbol`:** `Symbol('desc')` generates a globally unique primitive token guaranteed never to equal any other symbol or string, ideal for attaching internal metadata or protocol hooks (`Symbol.iterator`) without colliding with user JSON keys.\n\n### Key Comparison / Rules\n- **Plain `{}` vs `Map`:** Use `{}` for static JSON-serializable records (`{ id, name }`); use `Map` for dynamic dictionaries with frequent additions/deletions, non-string keys, or arbitrary untrusted user keys.\n- **`Map` vs `WeakMap`:** `WeakMap` is intentionally **not iterable** (no `.size`, `.keys()`, or `for...of`) because garbage collection timing is non-deterministic.\n- **`JSON.stringify()` Behavior:** `JSON.stringify()` ignores `Symbol` keys and serializes empty `{}` for `Map`/`Set` unless you convert first via `Array.from(set)` or `Object.fromEntries(map)`.\n\n### Common Mistakes & Fixes\n- **Using `map[key] = val` on a `Map` instance:** Bracket syntax attaches a plain object property instead of calling `map.set(key, val)`, leaving `map.size === 0`! Always use `.set()`, `.get()`, `.has()`, and `.delete()`.\n- **Deduplicating arrays of objects with `new Set(users)`:** `Set` compares object references, so two identical `{ id: 1 }` objects are treated as distinct. Fix by keying a `new Map(users.map(u => [u.id, u])).values()`.\n- **Calling `Symbol('id') === Symbol('id')` expecting true:** Every `Symbol()` call returns a unique value (use `Symbol.for('id')` only if cross-realm sharing is explicitly desired).",
      concepts: [
        {
          term: "Map Collection",
          detail: "An ordered key-value hash map supporting arbitrary key types (objects, numbers, functions) with O(1) `.get()`/`.set()`/`.has()`, an explicit `.size` property, and immunity to prototype pollution.",
        },
        {
          term: "Set Collection",
          detail: "An ordered collection of unique values offering O(1) membership checks via `.has()` and effortless primitive deduplication with `[...new Set(arr)]`.",
        },
        {
          term: "WeakMap & Garbage Collection",
          detail: "A key-value store whose object keys are held via weak references, allowing the JS engine to garbage-collect cached entries automatically once the key object goes out of scope.",
        },
        {
          term: "Symbol Primitives",
          detail: "Unique, immutable primitive identifiers used as non-colliding property keys for internal library metadata and built-in language protocols like `Symbol.iterator`.",
        },
        {
          term: "SameValueZero Equality",
          detail: "The comparison algorithm used by `Map` and `Set` that matches `===` while treating `NaN` as equal to itself and `+0` equal to `-0`.",
        },
      ],
      syntaxBlocks: [
        `// Map for Frequency Counting & Safe Dynamic Keys (No Prototype Collisions)\nfunction countWords(words) {\n  const counts = new Map();\n  for (const word of words) {\n    counts.set(word, (counts.get(word) ?? 0) + 1);\n  }\n  return counts;\n}\n\nconst wordStats = countWords(["constructor", "toString", "constructor"]);\nconsole.log(wordStats.get("constructor"), wordStats.size); // 2, 2`,
        `// Set Deduplication + Deduplicating Objects by ID with Map\nconst tags = [...new Set(["js", "node", "js", "react"])];\n\nconst users = [\n  { id: 1, name: "Asha" },\n  { id: 2, name: "Vikram" },\n  { id: 1, name: "Asha (Updated)" },\n];\nconst uniqueUsers = [...new Map(users.map((u) => [u.id, u])).values()];\nconsole.log({ tags, uniqueUsers });`,
        `// WeakMap Cache for Object Metadata & Symbol Internal Tag\nconst COMPUTED_TAG = Symbol("computedAt");\nconst expensiveCache = new WeakMap();\n\nfunction getReportSummary(reportObj) {\n  if (expensiveCache.has(reportObj)) return expensiveCache.get(reportObj);\n  const summary = { total: reportObj.scores.reduce((a, b) => a + b, 0), [COMPUTED_TAG]: Date.now() };\n  expensiveCache.set(reportObj, summary);\n  return summary;\n}`,
      ],
      examples:
        "Example 1 — Serializing a Map to JSON Safely:\nconst roles = new Map([[\"u1\", \"admin\"], [\"u2\", \"student\"]]);\nconst json = JSON.stringify(Object.fromEntries(roles));\nconsole.log(json);\n// Output: {\"u1\":\"admin\",\"u2\":\"student\"}\n\nExample 2 — Fast O(1) Allowlist Checking with Set:\nconst allowedExt = new Set([\".png\", \".jpg\", \".webp\"]);\nconsole.log(allowedExt.has(\".webp\"), allowedExt.has(\".exe\"));\n// Output: true false\n\nExample 3 — Symbol Keys Are Hidden from Object.keys() & JSON.stringify():\nconst secretSym = Symbol(\"traceId\");\nconst payload = { user: \"Kiran\", [secretSym]: \"tr_991\" };\nconsole.log(Object.keys(payload), payload[secretSym]);\n// Output: [\"user\"] \"tr_991\"",
      practicalDemo:
        "1. Build a `groupBy(items, keyFn)` utility returning a `Map` where each key holds an array of matching objects.\n2. Use `new Set()` to filter duplicate email strings from a 6-item array, then convert back to an array with `[...set]`.\n3. Implement a `WeakMap` cache for a `computeMetrics(userObj)` function and verify repeated calls with the same object reference return the cached result.\n4. Attach a `Symbol(\"internalId\")` property to an object and confirm `JSON.stringify(obj)` omits it while `obj[sym]` still retrieves it.",
      realWorldUseCases:
        "Rate limiters store IP request counters in `Map` instances for fast lookups and safe eviction, React/DOM libraries attach per-element internal state in `WeakMap` so unmounted nodes never leak memory, and permission engines use `Set` for O(1) role checks.",
      summary:
        "Choose `Map` for dynamic dictionaries with arbitrary or untrusted keys, `Set` for O(1) unique collections, `WeakMap` for leak-free object-keyed caches, and `Symbol` for collision-proof internal metadata keys.",
    },

    "ES Modules (import and export)": {
      introduction:
        "Scaling an application beyond a single script requires splitting domain logic, UI components, API clients, and configuration into focused, reusable files. **ES Modules (ESM)** are the official, standardized module system across both modern browsers (`<script type=\"module\">`) and Node.js (`\"type\": \"module\"`), replacing ad-hoc script globals and older CommonJS patterns with static dependency graphs.\n\nBecause ESM `import` and `export` declarations are statically analyzable at parse time, bundlers like Vite, Rollup, and esbuild can eliminate unused exports (**tree-shaking**), verify symbol spelling ahead of execution, and split routes into on-demand chunks using **dynamic `import()`**.",
      explanation:
        "### How It Works\n- **Named Exports (`export function`, `export const`):** Allow one module to export multiple symbols. Consumers import them by exact name inside curly braces (`import { formatCurrency, TAX_RATE } from './money.js'`) and can alias collisions with `as` (`formatCurrency as fmtInr`).\n- **Default Export (`export default`):** Exposes one primary value per file. Importers choose any local identifier (`import ApiClient from './api.js'`), though inconsistent naming across files can hinder search/refactoring.\n- **Barrel Re-exports (`export { ... } from '...'`):** Aggregate sub-modules in an `index.js` entrypoint, though overly broad barrels can accidentally pull unused modules into client bundles if not kept tree-shakeable.\n- **Dynamic `import('./heavy.js')`:** Returns a `Promise` resolving to the module namespace object—letting you lazy-load heavy PDF generators, chart libraries, or admin routes only when the user actually clicks a button.\n- **Live Bindings & Module Singletons:** ESM imports are **live read-only views** into the exporting module, and every module evaluates *only once* per runtime (cached across all importers).\n\n### Key Comparison / Rules\n- **Static `import` vs Dynamic `import()`:** Top-level `import` must sit at the top of a file with a string literal path so bundlers can tree-shake dead code; `import(specifier)` works conditionally inside `async` functions.\n- **Named vs Default Exports:** Most production TypeScript and JS teams prefer **named exports** for utilities, hooks, and services because IDE auto-imports, refactoring, and typo detection are deterministic.\n- **Automatic Defer & Strict Mode:** Browser `<script type=\"module\">` scripts execute in Strict Mode, maintain their own isolated module scope (no `window` pollution), and defer execution until HTML parsing finishes.\n\n### Common Mistakes & Fixes\n- **Omitting file extensions in native ESM:** Browsers and Node.js ESM require explicit `.js` extensions on relative imports (`import { add } from './math.js'`), whereas bundlers like Vite resolve extensionless paths. Always follow your runtime's resolution rule.\n- **Circular dependencies (`A` imports `B` imports `A`):** Accessing top-level values from a mutually importing module during initialization can hit TDZ `ReferenceError`s. Fix by extracting shared constants/types into a third `C` module.\n- **Mutating an imported binding (`count = 5`):** ESM imports are read-only bindings and throw a `TypeError`; export a setter function instead.",
      concepts: [
        {
          term: "Named Exports & Aliases",
          detail: "Exports multiple bindings by exact identifier (`export const`, `export function`), enabling strict compile-time name checks, reliable refactoring, and conflict resolution via `as`.",
        },
        {
          term: "Default Exports",
          detail: "Exports a single unnamed or primary value from a module (`export default`), imported without curly braces under any chosen local identifier.",
        },
        {
          term: "Tree-Shaking",
          detail: "A bundler optimization made possible by static `import`/`export` syntax that analyzes which exported functions are never imported and strips dead code from production bundles.",
        },
        {
          term: "Dynamic import()",
          detail: "A Promise-based function call that loads and evaluates a module asynchronously on demand, powering route-level code splitting and conditional feature loading.",
        },
        {
          term: "Module Singleton & Live Bindings",
          detail: "Each ES Module executes once and caches its exports across all importers while exposing live read-only bindings rather than stale value copies.",
        },
      ],
      syntaxBlocks: [
        `// mathUtils.js — Named Exports & Single Default Export\nexport const TAX_RATE = 0.18;\n\nexport function calculateTotal(price, qty = 1) {\n  return +(price * qty * (1 + TAX_RATE)).toFixed(2);\n}\n\nexport default function formatInr(amount) {\n  return \`₹\${amount.toLocaleString("en-IN")}\`;\n}`,
        `// checkout.js — Combining Default, Named, Alias & Namespace Imports\nimport formatInr, { TAX_RATE, calculateTotal as computeTotal } from "./mathUtils.js";\nimport * as MathKit from "./mathUtils.js";\n\nconst total = computeTotal(500, 2);\nconsole.log(formatInr(total), "Tax:", TAX_RATE, MathKit.calculateTotal(100));`,
        `// Dynamic import() for On-Demand Code Splitting\nasync function exportReportPdf(rows) {\n  // Heavy exporter bundle only downloads when user clicks "Export PDF"\n  const { generatePdfBlob } = await import("./pdfExporter.js");\n  return generatePdfBlob(rows);\n}`,
      ],
      examples:
        "Example 1 — Re-exporting from a Focused Index File:\n// validators/index.js\nexport { isValidEmail } from \"./email.js\";\nexport { isStrongPassword } from \"./password.js\";\n// Output: Consumers write `import { isValidEmail, isStrongPassword } from './validators/index.js'`\n\nExample 2 — Module Singleton State Across Two Consumers:\n// counter.js exports `let hits = 0; export const inc = () => ++hits;`\n// File A calls inc() -> 1; File B calls inc() -> 2 (shared single module instance)\n\nExample 3 — Conditional Dynamic Feature Import:\nconst mode = \"chart\";\nif (mode === \"chart\") {\n  import(\"./charts.js\").then(({ renderChart }) => renderChart(\"#canvas\"));\n}",
      practicalDemo:
        "1. Create `currency.js` exporting named `convertUsdToInr(usd)` and `INR_RATE`, plus a default `formatPrice(amount)` helper.\n2. Create `main.js` importing both the default helper and an aliased named export (`convertUsdToInr as toInr`).\n3. Link `main.js` in HTML using `<script type=\"module\" src=\"./main.js\"></script>` (served via a local dev server) and confirm top-level variables stay scoped out of `window`.\n4. Add an `async` button click handler that dynamically imports a `heavyHelper.js` module with `await import('./heavyHelper.js')`.",
      realWorldUseCases:
        "Single-page applications built with Vite and React use static ESM named exports for tree-shakeable icon/utility libraries (`lucide-react`, `date-fns`) and dynamic `import()` for lazy-loading admin dashboards, rich text editors, and charting modules.",
      summary:
        "ES Modules provide static dependency graphs, isolated Strict Mode scopes, live read-only bindings, and tree-shakeable bundles. Favor named exports for clarity and refactoring safety, and use dynamic `import()` to split heavy optional features.",
    },

    "Event Loop, Microtasks and Call Stack": {
      introduction:
        "JavaScript executes your code on a single main thread, yet browsers and Node.js still handle animations, user clicks, timers, and concurrent network responses smoothly without freezing. The architecture making this possible is the **Event Loop**—coordinating the **Call Stack**, browser/runtime **Web APIs**, the **Microtask Queue**, and the **Macrotask (Callback) Queue**.\n\nUnderstanding exact queue priorities explains why `Promise.resolve().then(...)` *always* runs before `setTimeout(..., 0)`, why synchronous `while` loops freeze scrolling and hover states, and how an infinite chain of recursive microtasks can starve UI painting completely.",
      explanation:
        "### How It Works\n1. **Call Stack:** A LIFO (Last-In, First-Out) stack tracking active synchronous function execution frames. While any frame remains on the Call Stack, *nothing else*—no timer, no click handler, no browser paint—can run.\n2. **Web APIs / Host Environment:** Operations like `setTimeout()`, `fetch()`, and DOM event listeners are handed off to the browser's C++ subsystems (or libuv in Node.js), freeing the Call Stack immediately.\n3. **Microtask Queue (`Promise.then`, `await` continuations, `queueMicrotask`, `MutationObserver`):** As soon as the Call Stack becomes empty, the Event Loop drains **every single microtask** in the Microtask Queue (including new microtasks queued while draining!) *before* rendering a frame or picking the next macrotask.\n4. **Macrotask Queue (`setTimeout`, `setInterval`, UI click/scroll events, `MessageChannel`):** After the Microtask Queue is completely empty (and browser rendering runs if a 16.6ms frame is due), the Event Loop pulls **one** macrotask onto the Call Stack and repeats.\n\n### Key Comparison / Rules\n- **Execution Order Formula:** Synchronous Call Stack -> Drain *all* Microtasks -> Render/Paint (if needed) -> *One* Macrotask -> Drain *all* Microtasks -> Repeat.\n- **`setTimeout(fn, 0)` Is Not Immediate:** It specifies a *minimum* delay (clamped to ~4ms for nested timers in browsers) and still waits behind all synchronous code and all queued microtasks.\n- **Yielding Long Tasks:** Splitting heavy CPU loops with `await new Promise(r => setTimeout(r, 0))` (or `scheduler.yield()` in modern Chrome) lets the browser process clicks and paint frames between chunks.\n\n### Common Mistakes & Fixes\n- **Starving the UI with recursive microtasks:** Scheduling `queueMicrotask(loop)` recursively locks the Event Loop before any macrotask or repaint can ever run. Yield to a macrotask (`setTimeout`) for cooperative chunking.\n- **Assuming `await` runs the rest of a function synchronously:** Even `await Promise.resolve(1)` pauses the `async` function and schedules its continuation as a **microtask** after synchronous code below the call finishes.\n- **Blocking the Call Stack with huge `JSON.parse()` or loops:** Offload heavy computation to a **Web Worker** (browser) or **`worker_threads`** (Node.js).",
      concepts: [
        {
          term: "Call Stack",
          detail: "The LIFO stack of currently executing synchronous function frames. JavaScript runs to completion for the active frame before the Event Loop can dispatch any queued callback.",
        },
        {
          term: "Microtask Queue",
          detail: "A high-priority queue holding Promise `.then`/`.catch`/`.finally` callbacks, `await` continuations, and `queueMicrotask()` jobs. The Event Loop empties the entire queue before every render or macrotask.",
        },
        {
          term: "Macrotask (Task) Queue",
          detail: "Holds timer callbacks (`setTimeout`/`setInterval`), user interaction events, and network completion tasks. Only one macrotask executes per Event Loop tick before microtasks are drained again.",
        },
        {
          term: "Render / Paint Step",
          detail: "Between macrotasks (typically targeting 60fps / 16.6ms), the browser runs `requestAnimationFrame`, layout, and paint—provided neither the Call Stack nor infinite microtasks block the thread.",
        },
        {
          term: "queueMicrotask & Yielding",
          detail: "`queueMicrotask(fn)` schedules lightweight work right after the current synchronous turn, whereas `setTimeout(fn, 0)` yields control across a full Event Loop turn so UI events and repaints can run.",
        },
      ],
      syntaxBlocks: [
        `// Classic Interview & Production Ordering Proof: Sync -> Microtasks -> Macrotasks\nconsole.log("1: Sync start");\n\nsetTimeout(() => console.log("5: Macrotask setTimeout"), 0);\n\nPromise.resolve()\n  .then(() => {\n    console.log("3: Microtask 1");\n    queueMicrotask(() => console.log("4: Nested microtask"));\n  });\n\nconsole.log("2: Sync end");`,
        `// Async/Await Suspension Schedules Remaining Lines as a Microtask\nasync function fetchUserStep() {\n  console.log("A: Before await (runs synchronously!)");\n  await Promise.resolve();\n  console.log("C: After await (microtask continuation)");\n}\n\nfetchUserStep();\nconsole.log("B: Caller continues synchronously");`,
        `// Cooperative Chunking: Keeping UI Responsive During Heavy Processing\nasync function processLargeDataset(items, onChunkDone) {\n  const CHUNK_SIZE = 500;\n  for (let i = 0; i < items.length; i += CHUNK_SIZE) {\n    const slice = items.slice(i, i + CHUNK_SIZE);\n    slice.forEach((item) => item.processed = true);\n    onChunkDone?.(Math.min(i + CHUNK_SIZE, items.length), items.length);\n    // Yield to Event Loop so browser can paint progress bar & handle clicks\n    await new Promise((resolve) => setTimeout(resolve, 0));\n  }\n}`,
      ],
      examples:
        "Example 1 — Tracing Exact Console Output:\n// Code: Sync start -> setTimeout(0) -> Promise.then(-> nested queueMicrotask) -> Sync end\n// Output:\n// 1: Sync start\n// 2: Sync end\n// 3: Microtask 1\n// 4: Nested microtask\n// 5: Macrotask setTimeout\n\nExample 2 — Proving await Suspends After First Microtask Turn:\n// Code: fetchUserStep() logs A, awaits resolved promise, caller logs B, continuation logs C\n// Output: A -> B -> C\n\nExample 3 — Observing Frame Budget Drop:\nconst t0 = performance.now();\nsetTimeout(() => console.log(\"Actual delay ms:\", Math.round(performance.now() - t0)), 0);\nfor (let i = 0; i < 5e7; i++) {} // Blocks Call Stack!\n// Output: Actual delay ms: ~45 (timer waited for Call Stack to clear)",
      practicalDemo:
        "1. Write a script mixing `console.log`, `setTimeout(..., 0)`, `Promise.resolve().then(...)`, and `queueMicrotask(...)`, predict the exact order on paper, and run it to verify.\n2. Write an `async` function with `console.log` statements before and after `await Promise.resolve()` and observe how synchronous caller lines run in between.\n3. Open Chrome DevTools **Performance** tab, record a heavy synchronous loop, and observe the red *Long Task (>50ms)* warning.\n4. Refactor the loop into `CHUNK_SIZE` batches yielding with `setTimeout(resolve, 0)` and confirm the Long Task warning disappears.",
      realWorldUseCases:
        "React 18+ batches state updates inside microtasks, Vue flushes DOM updates asynchronously via `Promise.resolve().then()` + `MutationObserver` fallbacks, and browser data-grid libraries yield between row chunks so scrolling stays at 60fps.",
      summary:
        "The Event Loop processes all synchronous frames on the Call Stack, drains the entire Microtask Queue (`Promise.then`, `await`, `queueMicrotask`), allows rendering, and then executes one Macrotask (`setTimeout`, DOM events). Never block the Call Stack or starve the loop with infinite microtasks.",
    },

    "Fetch API and HTTP Error Handling": {
      introduction:
        "The Fetch API (`fetch(url, options)`) is the universal standard for making HTTP requests in modern browsers and Node.js 18+. Yet one of the most common production bugs in frontend applications stems from a subtle design choice: **`fetch()` only rejects its Promise on network failures or aborted requests—never on HTTP 404, 401, 422, or 500 error responses!**\n\nWithout explicit `response.ok` validation, safe JSON parsing on error bodies, and structured timeout/retry strategies, apps silently pass HTML 502 gateway error pages into `response.json()`—crashing with cryptic `Unexpected token '<'` errors instead of displaying actionable user feedback.",
      explanation:
        "### How It Works\n- **Two-Stage Async Lifecycle:** `await fetch(url)` resolves as soon as HTTP **headers** arrive (giving `response.status`, `response.ok`, and `response.headers`). Reading the body (`await response.json()` or `await response.text()`) is a *second* async stream operation.\n- **Checking `response.ok` (`200–299`):** Always check `if (!res.ok)` before assuming success. Parse the error payload safely (check `content-type` or read `.text()` first) and throw a custom `ApiError` carrying `status`, `code`, and `message`.\n- **Sending JSON Payloads:** Pass `method: \"POST\"`, `headers: { \"Content-Type\": \"application/json\" }`, and `body: JSON.stringify(payload)`. Include `credentials: \"include\"` when authenticating with cross-origin `HttpOnly` cookies.\n- **Timeouts & Retries:** `fetch()` has no built-in timeout by default; attach `signal: AbortSignal.timeout(8000)` (or an `AbortController`) so hung servers fail cleanly. Only retry **idempotent** requests (`GET`, `HEAD`) or transient `502/503/429` statuses with exponential backoff + jitter—never auto-retry `POST /payments` without an idempotency key!\n\n### Key Comparison / Rules\n- **204 No Content Trap:** `DELETE` endpoints often return HTTP `204` with an empty body. Calling `res.json()` on a `204` throws `SyntaxError: Unexpected end of JSON input`—guard with `if (res.status === 204) return null;`.\n- **Network Error vs HTTP Error:** Offline/DNS/CORS failures reject `fetch()` directly with a `TypeError`; server errors (`4xx`/`5xx`) resolve normally with `res.ok === false`.\n\n### Common Mistakes & Fixes\n- **Calling `res.json()` blindly on non-JSON 502/404 HTML responses:** Fix by inspecting `res.headers.get(\"content-type\")?.includes(\"application/json\")` or parsing inside `try/catch`.\n- **Reading a response stream twice (`await res.text()` then `await res.json()`):** Response bodies are one-time streams (`TypeError: body stream already read`). Read `.text()` once and `JSON.parse()` if needed.\n- **Retrying `400`/`401`/`404` client errors:** Client validation errors will fail identically every time; fail fast on `4xx` (except `429` rate limits).",
      concepts: [
        {
          term: "response.ok Guard",
          detail: "A boolean property on the `Response` object that is `true` only for HTTP status codes `200–299`. Checking `if (!res.ok)` is mandatory because `fetch()` resolves normally on `404` and `500` responses.",
        },
        {
          term: "Custom ApiError Class",
          detail: "A typed `Error` subclass attaching HTTP `status`, server error `code`, and parsed details so UI components can distinguish `401 Unauthorized` from `422 Validation Error` or `503 Unavailable`.",
        },
        {
          term: "AbortSignal.timeout()",
          detail: "A built-in static factory creating an `AbortSignal` that automatically cancels a hung `fetch()` request after the specified milliseconds, preventing UI spinners from hanging indefinitely.",
        },
        {
          term: "Content-Type & 204 Guards",
          detail: "Defensive checks verifying the `Content-Type` header and skipping body parsing on `204 No Content` responses to avoid `JSON.parse` syntax crashes on empty or HTML proxy responses.",
        },
        {
          term: "Exponential Backoff & Idempotency",
          detail: "Retrying transient network/5xx failures with increasing delays (`base * 2^attempt + jitter`) strictly on safe idempotent operations like `GET` so duplicate mutations are never triggered.",
        },
      ],
      syntaxBlocks: [
        `// Production-Grade Fetch Wrapper with ApiError, Timeout & Content-Type Safety\nexport class ApiError extends Error {\n  constructor(status, message, data = null) {\n    super(message);\n    this.name = "ApiError";\n    this.status = status;\n    this.data = data;\n  }\n}\n\nexport async function apiFetch(url, { timeoutMs = 8000, ...options } = {}) {\n  const res = await fetch(url, {\n    ...options,\n    headers: { "Content-Type": "application/json", ...options.headers },\n    signal: options.signal ?? AbortSignal.timeout(timeoutMs),\n  });\n\n  if (res.status === 204) return null;\n  const isJson = res.headers.get("content-type")?.includes("application/json");\n  const body = isJson ? await res.json().catch(() => null) : await res.text();\n\n  if (!res.ok) {\n    const msg = body?.message || \`Request failed with HTTP \${res.status}\`;\n    throw new ApiError(res.status, msg, body);\n  }\n  return body;\n}`,
        `// Exponential Backoff Retry Strictly for Transient GET Failures\nasync function fetchWithRetry(url, maxRetries = 2) {\n  for (let attempt = 0; attempt <= maxRetries; attempt++) {\n    try {\n      return await apiFetch(url);\n    } catch (err) {\n      const isTransient = err.name === "TimeoutError" || (err instanceof ApiError && err.status >= 500);\n      if (!isTransient || attempt === maxRetries) throw err;\n      const delay = 300 * 2 ** attempt + Math.random() * 100;\n      await new Promise((r) => setTimeout(r, delay));\n    }\n  }\n}`,
      ],
      examples:
        "Example 1 — Handling 401 vs 422 in UI Code:\ntry {\n  await apiFetch(\"/api/login\", { method: \"POST\", body: JSON.stringify({ email }) });\n} catch (err) {\n  if (err instanceof ApiError && err.status === 422) console.log(\"Fix fields:\", err.data);\n  else if (err instanceof ApiError && err.status === 401) console.log(\"Invalid credentials\");\n}\n// Output: Clean branch handling without crashing on undefined JSON\n\nExample 2 — Safe DELETE 204 Response:\n// Server returns 204 No Content\nconst deleted = await apiFetch(\"/api/tasks/9\", { method: \"DELETE\" });\nconsole.log(deleted);\n// Output: null (no JSON SyntaxError!)\n\nExample 3 — Timeout Failure on Slow Endpoint:\n// Endpoint hangs > 8000ms -> AbortSignal.timeout(8000) throws DOMException: TimeoutError",
      practicalDemo:
        "1. Implement the `ApiError` class and `apiFetch` helper with `res.ok`, `204`, and `content-type` guards.\n2. Test `apiFetch` against a 404 URL (e.g., `/nonexistent-endpoint`) and confirm it rejects with an `ApiError` carrying `status: 404` instead of resolving silently.\n3. Add `AbortSignal.timeout(50)` to a slow endpoint call and catch the `TimeoutError` cleanly.\n4. Wrap a `GET` call in `fetchWithRetry` and verify `400`/`404` errors fail immediately without retrying while `503` errors retry twice.",
      realWorldUseCases:
        "Every single-page application and Node microservice wraps `fetch()` in a centralized API client module that injects auth headers, enforces timeouts, normalizes `4xx`/`5xx` server payloads into `ApiError`, and surfaces friendly recovery banners.",
      summary:
        "Because `fetch()` does not reject on HTTP `4xx`/`5xx` statuses, always check `res.ok`, guard `204` and non-JSON error responses, enforce timeouts with `AbortSignal.timeout()`, and only retry transient idempotent failures.",
    },

    "AbortController, Debouncing and Throttling": {
      introduction:
        "Interactive search boxes, infinite-scroll feeds, and rapid filter clicks can easily flood a backend with redundant API requests and introduce **race conditions**—where an earlier, slower network response arrives *after* a newer query and overwrites fresh UI state with stale results. Solving both problems cleanly requires combining **`AbortController`** for request cancellation with **`debounce`** and **`throttle`** rate-limiting helpers.\n\nThese three primitives form the backbone of responsive, battery-friendly frontend engineering: debouncing delays bursty inputs until typing pauses, throttling caps continuous scroll/resize handlers to fixed intervals, and `AbortController` terminates obsolete network work and cleans up event listeners in one unified signal.",
      explanation:
        "### How It Works\n- **`AbortController` & `AbortSignal`:** Calling `const controller = new AbortController()` exposes `controller.signal`. Pass `{ signal }` to `fetch()`, `addEventListener()`, or custom async tasks. Calling `controller.abort('reason')` immediately cancels pending network I/O (rejecting with `AbortError`) and automatically removes any event listeners registered with that signal.\n- **Debouncing:** Postpones invoking `fn` until `delayMs` milliseconds have elapsed *since the last call*. Every new keystroke clears the previous `setTimeout` and starts a fresh timer—turning 10 rapid keystrokes into 1 search request.\n- **Throttling:** Guarantees `fn` runs *at most once* every `intervalMs` milliseconds during continuous activity (such as `scroll`, `mousemove`, or `resize`), preventing 120 invocations per second from choking layout calculations.\n\n### Key Comparison / Rules\n- **Debounce vs Throttle:** Use **debounce** when you only care about the *final* settled input (search-as-you-type, auto-save drafts, window resize layout recalculation). Use **throttle** when you need *periodic continuous feedback* during ongoing motion (scroll progress bars, analytics heartbeats, drag tracking).\n- **Always Swallow Intentional `AbortError`s:** When canceling a previous search request via `controller.abort()`, check `if (err.name === 'AbortError') return;` so intentional cancellations never display false error banners.\n\n### Common Mistakes & Fixes\n- **Forgetting to cancel in-flight requests on debounce:** Debouncing delays *starting* the fetch, but if a user pauses 300ms for `\"re\"` and then types `\"react\"`, both requests can overlap! Pair debounce with `AbortController` to abort the older `\"re\"` request.\n- **Re-creating `debounce(fn, 300)` inside every render/input event:** Creating a fresh wrapper every keystroke gives each call its own timer and breaks debouncing completely. Create the debounced function *once* outside the handler (or memoize/store in `useRef`).\n- **Ignoring `AbortController` for bulk listener teardown:** Passing `{ signal: controller.signal }` to five `addEventListener` calls lets `controller.abort()` remove all five in one line.",
      concepts: [
        {
          term: "AbortController & AbortSignal",
          detail: "A standard cancellation API whose `.abort()` method signals bound `fetch()` calls to terminate and automatically unregisters any `addEventListener` attached with its `.signal`.",
        },
        {
          term: "Debouncing",
          detail: "A rate-limiting wrapper that resets an internal timer on every call and executes the target function only after activity pauses for the configured wait duration.",
        },
        {
          term: "Throttling",
          detail: "A rate-limiting wrapper that caps execution frequency to at most once per fixed time interval during sustained high-frequency events like scrolling or resizing.",
        },
        {
          term: "Stale Response Race Condition",
          detail: "A concurrency bug where an older slower request resolves after a newer faster request, overwriting current UI state unless aborted or discarded via a request sequence check.",
        },
        {
          term: "AbortError Handling",
          detail: "Intentional aborts reject with `DOMException` (`name === \"AbortError\"`); catching and ignoring `AbortError` prevents aborted requests from triggering user-facing failure alerts.",
        },
      ],
      syntaxBlocks: [
        `// Debounce Helper with Cancel Method + AbortController Search Pattern\nexport function debounce(fn, delayMs = 300) {\n  let timerId = null;\n  const debounced = (...args) => {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => fn(...args), delayMs);\n  };\n  debounced.cancel = () => clearTimeout(timerId);\n  return debounced;\n}\n\nlet activeController = null;\nconst searchCatalog = debounce(async (query) => {\n  activeController?.abort(); // Cancel any slower previous request!\n  activeController = new AbortController();\n  try {\n    const res = await fetch(\`/api/search?q=\${encodeURIComponent(query)}\`, { signal: activeController.signal });\n    const data = await res.json();\n    console.log("Fresh results:", data);\n  } catch (err) {\n    if (err.name !== "AbortError") console.error("Search failed:", err);\n  }\n}, 300);`,
        `// Leading + Trailing Safe Throttle for Scroll/Resize Handlers\nexport function throttle(fn, intervalMs = 150) {\n  let lastRun = 0;\n  let trailingTimer = null;\n  return (...args) => {\n    const now = Date.now();\n    const remaining = intervalMs - (now - lastRun);\n    if (remaining <= 0) {\n      clearTimeout(trailingTimer);\n      trailingTimer = null;\n      lastRun = now;\n      fn(...args);\n    } else if (!trailingTimer) {\n      trailingTimer = setTimeout(() => {\n        lastRun = Date.now();\n        trailingTimer = null;\n        fn(...args);\n      }, remaining);\n    }\n  };\n}`,
        `// Single-Line Multi-Listener Cleanup with AbortController\nconst uiController = new AbortController();\nwindow.addEventListener("resize", throttle(() => console.log("Resized"), 200), { signal: uiController.signal });\nwindow.addEventListener("keydown", (e) => { if (e.key === "Escape") uiController.abort(); }, { signal: uiController.signal });`,
      ],
      examples:
        "Example 1 — Simulating Burst Debounce Calls:\nconst saveDraft = debounce((text) => console.log(\"Saved:\", text), 200);\nsaveDraft(\"H\"); saveDraft(\"He\"); saveDraft(\"Hello\");\n// Output (after 200ms): Saved: Hello (only 1 execution!)\n\nExample 2 — Aborting a Stale Request Manually:\nconst ctrl = new AbortController();\nfetch(\"https://httpbin.org/delay/5\", { signal: ctrl.signal }).catch((e) => console.log(e.name));\nctrl.abort();\n// Output: AbortError\n\nExample 3 — Throttling High-Frequency Calls:\nconst ping = throttle((n) => console.log(\"Tick:\", n), 100);\nping(1); ping(2); ping(3);\n// Output: Tick: 1 immediately, followed by Tick: 3 after 100ms (2 skipped)",
      practicalDemo:
        "1. Implement `debounce(fn, 300)` with a `.cancel()` method and attach it to an `<input type=\"search\">` listener.\n2. Inside the debounced callback, instantiate an `AbortController`, abort any prior active controller, and pass `{ signal }` to `fetch()`.\n3. Verify in Chrome DevTools **Network** tab that typing rapidly cancels obsolete pending requests (status `(canceled)`) and ignores `AbortError` in `catch`.\n4. Implement `throttle(fn, 200)` for a `window.scroll` listener and register it with `{ signal: pageController.signal }` so calling `pageController.abort()` detaches it cleanly.",
      realWorldUseCases:
        "Autocomplete search bars, collaborative document auto-saving, infinite-scroll virtualization, and React `useEffect` data fetchers rely on `AbortController` + debounce/throttle to prevent race conditions, reduce API server load by 80%+, and avoid memory leaks.",
      summary:
        "Debounce bursty user actions until input settles, throttle continuous motion events to fixed intervals, and pair every cancellable `fetch()` or listener group with `AbortController` to eliminate stale response race conditions.",
    },

    "Regular Expressions and Form Security": {
      introduction:
        "Regular Expressions (`RegExp`) provide a compact, expressive pattern language for validating structured formats (slugs, postal codes, phone numbers), extracting named tokens from logs, and sanitizing text. However, poorly written regular expressions are notorious for causing **ReDoS (Regular Expression Denial of Service)**—where nested quantifiers like `(a+)+$` lock up the single-threaded JS engine for seconds on crafted malicious input.\n\nJust as critical in form engineering is understanding **security trust boundaries**: client-side HTML5 attributes and JavaScript regex checks exist purely for immediate user experience, never for security. Every form input must be re-validated on the server, escaped against XSS on output, and stripped of unsafe protocols like `javascript:` before rendering links.",
      explanation:
        "### How It Works\n- **Core RegExp Syntax:** Literal `/pattern/flags` (`i` case-insensitive, `g` global, `u` unicode, `m` multiline). Anchors `^` and `$` enforce full-string matching; character classes `[a-z0-9-]` define allowed sets; quantifiers `+` (1+), `*` (0+), `?` (0-1), `{min,max}` control repetition.\n- **Named Capture Groups & Non-Capturing Groups:** `/(?<year>\\d{4})-(?<month>\\d{2})/` extracts `match.groups.year` clearly, while `(?:...)` groups alternatives without wasting capture memory.\n- **ReDoS Prevention:** Nested ambiguous quantifiers (`(\\w+)+`, `(a|aa)+`) trigger exponential backtracking on non-matching strings. Keep regex patterns linear (no nested `+`/`*` quantifiers, use bounded `{1,64}` lengths) and enforce `input.length <= MAX_LEN` *before* running `.test()`.\n- **Form Security Boundaries:** Never trust client validation (attackers bypass the browser with `curl`). Sanitize links by parsing with `new URL(input)` and allowing only `http:` or `https:` protocols, and render user text via `textContent` rather than `innerHTML`.\n\n### Key Comparison / Rules\n- **Stateful `/g` Trap with `.test()`:** Calling `regex.test(str)` repeatedly on a RegExp with the `/g` flag advances `regex.lastIndex` each call—making alternating calls fail! Omit `/g` on validation regexes (use `/g` only with `matchAll()` or `replaceAll()`).\n- **Prefer Explicit Length Bounds + `URL` Parser:** Use `new URL()` instead of giant regexes for URL validation, and keep email checks simple (`/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/`) backed by verification emails.\n\n### Common Mistakes & Fixes\n- **Missing `^` and `$` anchors:** `/\\d{6}/.test(\"abc123456xyz\")` returns `true`! Always anchor validation patterns with `^...$`.\n- **Rendering unvalidated user URLs into `<a href=\"...\">`:** Allowing `javascript:alert(1)` executes XSS on click. Fix by checking `['http:', 'https:'].includes(new URL(raw).protocol)`.\n- **Catastrophic backtracking on evil regexes:** Replace `^([a-zA-Z0-9]+\\s?)+$` with simple bounded `^[a-zA-Z0-9 ]{1,100}$`.",
      concepts: [
        {
          term: "Anchored Validation Patterns (^...$)",
          detail: "Wrapping a pattern with start (`^`) and end (`$`) anchors ensures the entire input string conforms to the specification rather than merely containing a matching substring.",
        },
        {
          term: "Named Capture Groups (?<name>...)",
          detail: "Assigns readable property keys on `match.groups` when extracting structured fragments like dates, semantic versions, or route parameters.",
        },
        {
          term: "ReDoS (Catastrophic Backtracking)",
          detail: "A CPU exhaustion vulnerability triggered when an ambiguous regex with nested quantifiers evaluates a crafted near-miss string, freezing the single JS Event Loop thread.",
        },
        {
          term: "Stateful Global Flag (/g) Pitfall",
          detail: "RegExp instances carrying the `g` flag mutate `.lastIndex` after `.test()` or `.exec()`, causing consecutive `.test()` calls on different strings to return inconsistent results.",
        },
        {
          term: "Client UX vs Server Trust Boundary",
          detail: "Browser regex checks improve UX with instant inline errors, while real security requires server-side validation, protocol allowlists (`http:`/`https:`), and `textContent` XSS encoding.",
        },
      ],
      syntaxBlocks: [
        `// Safe Linear Regex Validation (Bounded Lengths, Anchored, No /g Flag)\nconst SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+){0,10}$/;\nconst PIN_REGEX = /^[1-9]\\d{5}$/;\n\nfunction validateSlug(raw) {\n  if (typeof raw !== "string" || raw.length > 80) return false; // Length guard blocks ReDoS\n  return SLUG_REGEX.test(raw);\n}\n\nconsole.log(validateSlug("modern-js-2026")); // true\nconsole.log(validateSlug("Bad_Slug!"));      // false\nconsole.log(PIN_REGEX.test("560001"));       // true`,
        `// Named Capture Groups & String.prototype.matchAll\nconst LOG_PATTERN = /\\[(?<level>INFO|WARN|ERROR)\\]\\s+(?<date>\\d{4}-\\d{2}-\\d{2})\\s+-\\s+(?<msg>.+)/g;\nconst logs = "[ERROR] 2026-04-12 - DB pool timeout\\n[INFO] 2026-04-12 - Boot complete";\n\nfor (const match of logs.matchAll(LOG_PATTERN)) {\n  console.log(match.groups);\n}`,
        `// Safe URL Protocol Allowlist (Blocking javascript: XSS Links)\nfunction sanitizeSafeUrl(rawUrl) {\n  try {\n    const parsed = new URL(rawUrl.trim());\n    if (parsed.protocol === "http:" || parsed.protocol === "https:") {\n      return parsed.href;\n    }\n    return null;\n  } catch {\n    return null;\n  }\n}\n\nconsole.log(sanitizeSafeUrl("https://vinix.edu/courses")); // Valid URL\nconsole.log(sanitizeSafeUrl("javascript:alert(1)"));       // null (blocked!)`,
      ],
      examples:
        "Example 1 — Exposing the /g Flag lastIndex Bug:\nconst buggy = /\\d+/g;\nconsole.log(buggy.test(\"123\"), buggy.test(\"123\"));\n// Output: true false (second call started at lastIndex = 3!)\n\nExample 2 — Anchored vs Unanchored Matching:\nconsole.log(/\\d{4}/.test(\"id-2026-ok\"), /^\\d{4}$/.test(\"id-2026-ok\"));\n// Output: true false\n\nExample 3 — Blocking Evil Backtracking with Bounded Pattern:\nconst safeName = /^[A-Za-z ]{2,50}$/;\nconsole.log(safeName.test(\"Ananya Sharma\"), safeName.test(\"A\".repeat(51)));\n// Output: true false (instant O(n) evaluation)",
      practicalDemo:
        "1. Write an anchored, bounded regex `USERNAME_REGEX = /^[a-z][a-z0-9_]{2,19}$/` without the `/g` flag and test edge cases (`\"ab\"`, `\"1user\"`, `\"vinix_dev\"`).\n2. Parse `" + "`\"2026-05-14\"`" + "` using named capture groups `(?<year>...)`, `(?<month>...)`, and `(?<day>...)` and print `match.groups`.\n3. Test a global `/\\w+/g` regex twice against `\"ok\"` to witness the `lastIndex` state bug, then remove `g`.\n4. Build `sanitizeSafeUrl()` using `new URL()` and confirm `javascript:alert(document.cookie)` returns `null`.",
      realWorldUseCases:
        "Form validators check usernames, Indian PIN/IFSC/GST formats, and coupon codes in linear time without ReDoS risk; rich-text editors and Markdown renderers pass user-submitted links through `new URL()` protocol allowlists to stop stored XSS attacks.",
      summary:
        "Always anchor validation regexes with `^...$`, omit `/g` on `.test()` validators, enforce length bounds and linear non-nested patterns to prevent ReDoS, and pair client validation with `new URL()` protocol allowlists and server-side checks.",
    },
  },

  "React.js": {
    "React Reconciliation and Virtual DOM": {
      introduction:
        "React lets developers write UI as a pure function of state (`UI = f(state)`), re-invoking component functions whenever state changes without forcing manual DOM queries or mutation plumbing. What makes that declarative model fast enough for complex dashboards is **Reconciliation**—the diffing algorithm built into React's **Fiber** architecture that compares the previous Virtual DOM tree against the newly returned element tree and commits only the minimal required changes to the real browser DOM.\n\nUnderstanding the exact heuristic rules React uses during reconciliation explains why changing an element's type wipes out child state, why array index `key`s corrupt controlled inputs on reordering, and how React batches multiple state updates into a single commit.",
      explanation:
        "### How It Works\nReact splits rendering into two distinct phases:\n- **Render Phase (Pure & Interruptible):** React calls your component functions, builds lightweight JavaScript element trees (Fiber nodes), and compares the new tree against the current Fiber tree in memory. No visible DOM changes happen yet.\n- **Commit Phase (Synchronous DOM Mutations):** Once diffing finishes, React applies the minimal `appendChild`, `removeChild`, and attribute updates to the browser DOM in one pass, then schedules `useEffect` hooks.\n\nDuring diffing, React relies on two `O(n)` heuristic rules:\n1. **Different Element Type = Tear Down & Remount:** Swapping `<div><Counter /></div>` to `<section><Counter /></section>` (or `<AdminForm />` to `<UserForm />`) destroys the entire subtree, unmounts effects, resets local `useState`, and builds fresh DOM nodes.\n2. **Same Type & Position = Update In Place:** When a component renders in the exact same tree position with the same type, React keeps the underlying DOM node and component state intact, updating only changed props.\n3. **List Reconciliation via `key`:** Inside `.map()`, React matches siblings across renders by `key` rather than array index, allowing items to be inserted, deleted, or reordered without losing per-row state.\n\n### Key Comparison / Rules\n- **Index `key` vs Stable Database ID `key`:** Using `key={index}` breaks whenever items are prepended, filtered, or sorted—React pairs old state/inputs with the wrong item! Always use a unique, stable ID (`key={student.id}`).\n- **Resetting State Intentionally with `key`:** Passing `<ChatThread key={activeUserId} />` tells React it is a distinct component instance, cleanly resetting draft inputs and scroll state when switching users without extra `useEffect` cleanup.\n- **Automatic State Batching:** In React 18/19, calling three `setState` setters inside an event handler, `setTimeout`, or `await` continuation triggers only **one** re-render and commit.\n\n### Common Mistakes & Fixes\n- **Defining a child component inside another component's body:** `function Parent() { function Child() { ... } return <Child />; }` creates a *brand-new* `Child` function identity every render—forcing React to unmount and wipe `<Child />`'s state on every keystroke! Always define components at module top level.\n- **Generating `key={Math.random()}` or `key={crypto.randomUUID()}` inside render:** Destroys and recreates every list DOM node on every single render, killing input focus and animations.",
      concepts: [
        {
          term: "Virtual DOM & React Elements",
          detail: "Lightweight plain JavaScript objects returned by JSX (`{ type, props, key }`) describing what the UI should look like, enabling React to diff trees in memory before touching expensive browser DOM nodes.",
        },
        {
          term: "Fiber Reconciliation",
          detail: "React's internal tree data structure and diffing engine that separates pure render calculation from synchronous DOM commits, enabling priority scheduling and transitions.",
        },
        {
          term: "Element Type & Position Matching",
          detail: "React preserves component state and DOM elements when both component type and tree position match across renders; changing either unmounts the old instance and mounts a fresh one.",
        },
        {
          term: "Key Stability & Intentional Reset",
          detail: "Stable unique `key` props let React track reordered list items accurately, while deliberately changing a `key` on a single component cleanly resets its internal state.",
        },
        {
          term: "Render vs Commit Phase & Batching",
          detail: "React computes diffs purely during the Render Phase, batches multiple state updates into one pass, and mutates the live DOM atomically during the Commit Phase.",
        },
      ],
      syntaxBlocks: [
        `// Intentional State Reset Using key When Switching Selected User\nimport { useState } from "react";\n\nfunction NoteEditor({ student }) {\n  // Resets cleanly whenever key={student.id} changes in parent!\n  const [draft, setDraft] = useState(student.initialNote);\n  return (\n    <div>\n      <h3>Editing note for {student.name}</h3>\n      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />\n    </div>\n  );\n}\n\nexport function RosterPanel({ selectedStudent }) {\n  return <NoteEditor key={selectedStudent.id} student={selectedStudent} />;\n}`,
        `// Anti-Pattern vs Fix: Never Declare Components Inside Components\n// BAD: InnerRow is a new function reference every render -> loses input focus!\n// function BadList({ items }) { const InnerRow = ({ x }) => <input defaultValue={x} />; return ... }\n\n// GOOD: Top-level component preserves identity across renders\nfunction GoodRow({ label }) {\n  const [note, setNote] = useState("");\n  return <label>{label}: <input value={note} onChange={(e) => setNote(e.target.value)} /></label>;\n}\n\nexport function StableList({ items }) {\n  return <ul>{items.map((item) => <li key={item.id}><GoodRow label={item.name} /></li>)}</ul>;\n}`,
      ],
      examples:
        "Example 1 — Index Key Corruption on Prepend:\n// List renders [<Row key={0} name='A' />, <Row key={1} name='B' />] with local checkbox state.\n// Prepending 'Z' shifts A to index 1: React gives Z the old checkbox state of A!\n// Fix: key={item.id} preserves each item's own checkbox state.\n\nExample 2 — Automatic Batching in Async Callbacks:\nasync function handleSave() {\n  await fetch(\"/api/save\", { method: \"POST\" });\n  setSaving(false);\n  setToast(\"Saved!\");\n  // Output: React renders ONCE with saving=false and toast=\"Saved!\" together.\n}\n\nExample 3 — Same Component Type at Same Position Keeps State:\n// {isPro ? <Badge label=\"Pro\" /> : <Badge label=\"Free\" />}\n// Output: Same <Badge /> instance stays mounted; only its `label` prop updates.",
      practicalDemo:
        "1. Render a list of 3 students with an uncontrolled `<input placeholder=\"Notes\" />` inside each row using `key={index}`, type a note in row 0, and prepend a new student at the top to observe the state-shift bug.\n2. Replace `key={index}` with `key={student.id}`, repeat the test, and confirm your typed note stays attached to the original student.\n3. Build a `ProfileForm` component accepting a `user` prop and mount `<ProfileForm key={selectedUserId} user={currentUser} />` to verify switching tabs resets form state automatically.\n4. Temporarily nest a child component declaration inside `App` and watch an `<input>` lose focus on every keystroke, then move it to module top level.",
      realWorldUseCases:
        "Multi-tab document editors, Kanban drag-and-drop boards, and chat apps use `key={conversationId}` to reset draft editors reliably while preserving 60fps list reordering without stale input state.",
      summary:
        "React's Fiber reconciler diffs Virtual DOM elements by type, position, and `key`. Keep component definitions at module top level, use stable unique `key`s for dynamic lists, and leverage `key` changes deliberately to reset subtree state cleanly.",
    },

    "Composition, Children Prop and Slots": {
      introduction:
        "As React applications grow, teams often attempt to reuse layouts by adding dozens of boolean configuration flags (`hasHeader`, `showFooterIcon`, `isCompact`, `headerTitle`, `footerActionText`) onto a single monolithic component—creating rigid, unreadable APIs and deep prop drilling. React solves component reuse far more cleanly through **composition**: passing JSX elements directly through `props.children` and named slot props.\n\nComposition turns wrapper components into flexible shells while keeping parent pages in direct control of leaf data—often eliminating the need for React Context altogether when only 2–3 layout layers sit between state and leaf components.",
      explanation:
        "### How It Works\n- **The `children` Prop (Containment):** Any JSX placed between `<Card>...</Card>` tags is passed automatically as `props.children`. The `Card` renders `{children}` inside its layout frame without knowing or caring what components sit inside.\n- **Named Slot Props:** Because JSX elements are plain JavaScript values, components can accept multiple named regions via props: `<Modal header={<h2>Delete?</h2>} footer={<Button>Confirm</Button>}>{body}</Modal>`.\n- **Eliminating Prop Drilling via Composition:** Instead of passing `user` from `App -> Layout -> Sidebar -> UserBadge`, render `<Layout sidebar={<Sidebar badge={<UserBadge user={user} />} />} />` at the top level. Neither `Layout` nor `Sidebar` needs to know `user` exists!\n- **Compound Components:** Grouping related pieces (`Tabs`, `Tabs.List`, `Tabs.Tab`, `Tabs.Panel`) backed by lightweight internal Context lets consumers compose custom markup orders cleanly.\n\n### Key Comparison / Rules\n- **Composition vs Prop-Heavy Config:** Prefer passing `<Dialog actions={<SaveBtn />} />` over `<Dialog primaryBtnText=\"Save\" onPrimaryClick={...} primaryDisabled={...} />`—consumers gain full control over icons, tooltips, and accessibility attributes.\n- **Render Optimization Bonus:** Components passed via `{children}` are created in the *parent* scope; when a wrapper `ScrollTracker` updates its own scroll state, `{children}` keeps the exact same React element reference and skips unnecessary child re-renders automatically!\n\n### Common Mistakes & Fixes\n- **Cluttering props with `renderHeader` callbacks when static JSX slot props suffice:** Use plain JSX props (`header={<Header />}`) unless the child must pass internal arguments back up (render prop).\n- **Mutating or cloning `children` blindly with `React.cloneElement`:** Avoid `cloneElement` in modern React—it breaks with wrapper fragments and obfuscates data flow. Use composition or a small Context instead.",
      concepts: [
        {
          term: "children Containment Prop",
          detail: "The special React prop populated automatically by whatever JSX sits between a component's opening and closing tags, enabling generic containers like cards, layouts, and panels.",
        },
        {
          term: "Named JSX Slot Props",
          detail: "Passing React elements as explicit props (such as `header`, `sidebar`, or `actions`) to place custom UI into multiple distinct layout zones of a shell component.",
        },
        {
          term: "Inversion of Control (Anti-Prop-Drilling)",
          detail: "Composing leaf components at a high level and passing them down as slots so intermediate layout shells never need to forward unrelated props.",
        },
        {
          term: "Compound Components",
          detail: "A pattern where cooperating components (`Select` + `Select.Option` or `Accordion` + `Accordion.Item`) share implicit state via Context while letting callers control JSX structure.",
        },
        {
          term: "Children Reference Bailout",
          detail: "Because `children` elements are instantiated by the parent component, state changes inside the wrapper component itself do not re-execute the parent's `children` subtree.",
        },
      ],
      syntaxBlocks: [
        `// Named Slots + children Prop for a Clean Reusable Modal Shell\nexport function ModalShell({ isOpen, onClose, titleSlot, footerSlot, children }) {\n  if (!isOpen) return null;\n  return (\n    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4" role="dialog" aria-modal="true">\n      <div className="bg-white rounded-xl max-w-md w-full shadow-xl overflow-hidden">\n        <header className="flex items-center justify-between px-5 py-4 border-b">\n          <div>{titleSlot}</div>\n          <button type="button" onClick={onClose} aria-label="Close modal">✕</button>\n        </header>\n        <main className="p-5">{children}</main>\n        {footerSlot && <footer className="px-5 py-3 bg-slate-50 border-t flex justify-end gap-2">{footerSlot}</footer>}\n      </div>\n    </div>\n  );\n}`,
        `// Eliminating Prop Drilling by Composing Leaf Elements at the Top\nfunction DashboardShell({ sidebarSlot, headerSlot, children }) {\n  return (\n    <div className="grid grid-cols-[240px_1fr] min-h-screen">\n      <aside className="border-r p-4">{sidebarSlot}</aside>\n      <div>\n        <header className="border-b p-4">{headerSlot}</header>\n        <main className="p-6">{children}</main>\n      </div>\n    </div>\n  );\n}\n\nexport function AppPage({ currentUser, onLogout }) {\n  return (\n    <DashboardShell\n      sidebarSlot={<nav>Courses | Grades</nav>}\n      headerSlot={<div>Signed in as <strong>{currentUser.name}</strong> <button onClick={onLogout}>Logout</button></div>}\n    >\n      <h1>Overview</h1>\n    </DashboardShell>\n  );\n}`,
      ],
      examples:
        "Example 1 — Polymorphic Card Wrapper with Optional Badge Slot:\n<MetricCard title=\"Completion\" badge={<span>+12%</span>}>\n  <p className=\"text-3xl font-bold\">94%</p>\n</MetricCard>\n// Output: MetricCard stays decoupled from badge styling or metric typography\n\nExample 2 — Children Bailout Preventing Expensive Re-renders:\nfunction MouseTracker({ children }) {\n  const [x, setX] = useState(0);\n  return <div onMouseMove={(e) => setX(e.clientX)}>X: {x} {children}</div>;\n}\n// Output: Moving mouse re-renders MouseTracker, NOT <ExpensiveChart /> passed as children!\n\nExample 3 — Avoiding Flag Explosion:\n// Replaced 6 props (icon, title, subtitle, ctaText, onCta, ctaVariant) with headerSlot + footerSlot.",
      practicalDemo:
        "1. Build a `PageLayout` component accepting `headerSlot`, `sidebarSlot`, and `children` without accepting any `user` or `theme` props.\n2. Pass a `<UserMenu user={user} />` element directly into `headerSlot` from `App.jsx`, confirming `PageLayout` stays completely decoupled.\n3. Create an `InteractiveHighlight` wrapper with internal hover state wrapping `{children}`, and log renders inside a child component to observe the `children` reference bailout.\n4. Refactor a prop-heavy `<AlertBanner title=... body=... buttonText=... />` into `<AlertBanner actions={...}>...</AlertBanner>`.",
      realWorldUseCases:
        "Design systems like Radix UI, shadcn/ui, and Tailwind UI standardize on slot composition (`DialogHeader`, `CardFooter`, `children`) so teams customize buttons, icons, and accessibility attributes without forking library code.",
      summary:
        "Use `children` and named JSX slot props to compose flexible shells instead of bloating components with configuration flags. Composing leaf elements at the parent level eliminates prop drilling and naturally isolates wrapper state re-renders.",
    },

    "useEffect Lifecycle and Cleanup": {
      introduction:
        "`useEffect` is React's escape hatch for synchronizing a component with **external systems** outside React's control—such as browser timers, WebSocket connections, `window` event listeners, third-party chart libraries, or remote `fetch()` requests. It is *not* a general lifecycle callback for transforming props or handling user button clicks.\n\nBecause React 18/19 `<StrictMode>` mounts, cleans up, and re-mounts every effect once in development, any missing cleanup function surfaces immediately as duplicated listeners, runaway intervals, or race-condition state updates. Mastering dependency arrays, cleanup functions, and `AbortController` teardown makes asynchronous React UI rock solid.",
      explanation:
        "### How It Works\nEvery `useEffect(setup, dependencies)` runs *after* React commits the DOM update:\n- **Dependency Array Semantics:**\n  - `[depA, depB]`: Runs on mount and re-runs whenever `Object.is(prevDep, nextDep)` changes.\n  - `[]` (Empty array): Synchronizes on mount and tears down on unmount.\n  - Omitted array: Runs after *every single render* (rarely needed and risky for loops).\n- **The Cleanup Function:** Returning `() => { ... }` from `useEffect` instructs React to execute that teardown *before* re-running the effect for new dependencies and when the component unmounts.\n- **Preventing Async Race Conditions:** Never pass `async () => {}` directly to `useEffect` (an `async` function returns a `Promise`, not a cleanup function!). Define an inner `async` function (or `.then()` chain) paired with an `AbortController` or a boolean `let ignore = false` flag cleared in cleanup.\n\n### Key Comparison / Rules\n- **When NOT to Use `useEffect`:**\n  1. Computing derived values (`const fullName = first + ' ' + last` -> compute directly during render or via `useMemo`).\n  2. Responding to user clicks/submits -> run logic directly inside the event handler (`onClick`/`onSubmit`).\n- **Honest Dependency Arrays:** Never suppress `react-hooks/exhaustive-deps` with `eslint-disable`; stale closures silently read outdated props/state. Instead, use functional state updates (`setCount(c => c + 1)`), move pure helpers outside the component, or extract custom hooks.\n\n### Common Mistakes & Fixes\n- **Infinite re-render loop:** Creating a new object/array inside render (`const opts = { page }`) and placing `[opts]` in `useEffect` triggers a new reference every render (`useEffect` -> `setState` -> re-render -> new `opts` -> loop). Fix by passing primitives `[page]` in the dependency array.\n- **Calling `setState` from an obsolete fetch response:** Fast tab switches cause tab A's slow fetch to overwrite tab B's view. Fix by passing `controller.signal` to `fetch()` and calling `controller.abort()` in cleanup.\n- **Leaking `setInterval` or `window.addEventListener`:** Always return `() => clearInterval(id)` and `() => window.removeEventListener(...)`.",
      concepts: [
        {
          term: "External System Synchronization",
          detail: "The core purpose of `useEffect`: keeping non-React systems (timers, DOM subscriptions, sockets, fetch requests) synchronized with current props and state after DOM commits.",
        },
        {
          term: "Cleanup Function",
          detail: "An optional teardown function returned from `useEffect` that runs before the next effect execution and on component unmount to cancel requests, clear timers, and detach listeners.",
        },
        {
          term: "Dependency Array (Object.is)",
          detail: "The list of reactive values read inside the effect; React compares each entry using `Object.is()` between renders and skips re-running the effect if all dependencies match.",
        },
        {
          term: "Stale Closure & Async Race Guard",
          detail: "Using `AbortController` or a local `ignore` flag cleared in cleanup prevents outdated async responses or stale captured state from corrupting newer UI renders.",
        },
        {
          term: "Derived State Anti-Pattern",
          detail: "Storing computable values in extra `useState` + `useEffect` causes unnecessary double renders; compute derived values directly during render instead.",
        },
      ],
      syntaxBlocks: [
        `// Race-Condition-Free Data Fetching with AbortController Cleanup\nimport { useEffect, useState } from "react";\n\nexport function CourseDetails({ courseId }) {\n  const [course, setCourse] = useState(null);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    setError(null);\n\n    async function loadCourse() {\n      try {\n        const res = await fetch(\`/api/courses/\${courseId}\`, { signal: controller.signal });\n        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n        setCourse(await res.json());\n      } catch (err) {\n        if (err.name !== "AbortError") setError(err.message);\n      }\n    }\n    loadCourse();\n    return () => controller.abort(); // Cancels stale request on courseId change or unmount!\n  }, [courseId]);\n\n  if (error) return <p role="alert">{error}</p>;\n  return <h2>{course?.title ?? "Loading..."}</h2>;\n}`,
        `// Interval Timer + Keyboard Subscription with Clean Teardown\nexport function LiveClockAndShortcut({ onSave }) {\n  const [now, setNow] = useState(() => new Date().toLocaleTimeString());\n\n  useEffect(() => {\n    const timerId = setInterval(() => setNow(new Date().toLocaleTimeString()), 1000);\n    return () => clearInterval(timerId);\n  }, []);\n\n  useEffect(() => {\n    const handleKey = (e) => {\n      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {\n        e.preventDefault();\n        onSave();\n      }\n    };\n    window.addEventListener("keydown", handleKey);\n    return () => window.removeEventListener("keydown", handleKey);\n  }, [onSave]);\n\n  return <span>{now}</span>;\n}`,
      ],
      examples:
        "Example 1 — StrictMode Verification in Development:\n// Mount -> Setup runs (timer #1) -> Cleanup runs (clears timer #1) -> Setup runs (timer #2)\n// Output: Only 1 active timer exists! Missing cleanup would leave 2 timers running.\n\nExample 2 — Replacing Redundant useEffect with Render Derivation:\n// BAD: useEffect(() => setFiltered(items.filter(...)), [items, query]);\n// GOOD: const filtered = items.filter((item) => item.name.includes(query));\n// Output: Zero extra re-renders and zero out-of-sync state frames.\n\nExample 3 — Avoiding Object Reference Loops:\n// BAD: const queryObj = { page }; useEffect(() => fetchPage(queryObj), [queryObj]);\n// GOOD: useEffect(() => fetchPage({ page }), [page]);",
      practicalDemo:
        "1. Build a `CourseViewer` component taking `courseId`, using `useEffect` + `AbortController` to fetch `/api/courses/${courseId}`.\n2. Rapidly toggle `courseId` between `1` and `2` in `<StrictMode>` and check DevTools Network tab to see aborted in-flight requests.\n3. Add a `setInterval` heartbeat counter with `return () => clearInterval(id)` and verify ticking stays at 1x speed in StrictMode.\n4. Audit an existing component and remove any unnecessary `useEffect` that merely mirrors `props` or computes filtered lists.",
      realWorldUseCases:
        "Live notification WebSocket clients, collaborative presence heartbeats, keyboard shortcut managers, and search result panels depend on `useEffect` cleanup + `AbortController` to eliminate memory leaks and stale-data flickers across route transitions.",
      summary:
        "Reserve `useEffect` strictly for external system synchronization, never for derived values or click handlers. Always keep dependency arrays truthful using primitive values and return a cleanup function that aborts requests, clears timers, and removes listeners.",
    },

    "useReducer for Complex State": {
      introduction:
        "Calling five separate `useState` setters (`setLoading(true)`, `setError(null)`, `setItems([])`, `setPage(1)`, `setFilter(...)`) scattered across multiple event handlers quickly produces **impossible states**—such as `isLoading: true` and `error: 'Failed'` both being true at the same time. **`useReducer`** solves this by centralizing state transitions inside a pure state-machine function `(state, action) => nextState`.\n\nRather than telling React *how* to mutate individual flags from UI handlers, components simply dispatch declarative domain actions (`dispatch({ type: 'FETCH_SUCCESS', payload: data })`). Because reducers are pure JavaScript functions outside JSX, complex multi-step flows, undo/redo stacks, and wizard forms become deterministic, self-documenting, and trivially unit-testable.",
      explanation:
        "### How It Works\n`const [state, dispatch] = useReducer(reducerFn, initialArg, initFn?)`:\n- **Pure Reducer Function:** Accepts `(currentState, action)` and returns a brand-new state object without mutating `currentState`, performing `fetch()` calls, or calling `Date.now()` inside the reducer.\n- **Discriminated Action Objects:** Each action carries a `type` string (e.g., `'ADD_ITEM'`, `'SUBMIT_ERROR'`) and optional `payload`, handled cleanly via a `switch (action.type)` statement with a `default` branch returning `state` (or throwing on unknown dev actions).\n- **Lazy Initialization (`initFn`):** Passing a third function argument `useReducer(reducer, storageKey, loadInitialState)` computes initial state (such as reading `localStorage`) once on mount instead of every render.\n- **Stable `dispatch` Identity:** React guarantees `dispatch` never changes across renders—meaning you can safely omit it from `useEffect` dependencies or pass it into memoized child components without `useCallback`.\n\n### Key Comparison / Rules\n- **`useState` vs `useReducer`:** Use `useState` for 1–3 independent primitive values (toggles, search input text); switch to `useReducer` when multiple fields change together, next state depends intricately on previous state, or you want explicit finite-state transitions (`idle -> loading -> success | error`).\n- **Always Return New References:** Mutating `state.items.push(...)` and returning `state` causes React's `Object.is(prevState, nextState)` check to skip re-rendering!\n\n### Common Mistakes & Fixes\n- **Mutating `state` directly inside a `case` block:** Writing `state.count++; return state;` breaks React rendering and StrictMode double-invocation checks. Always return `{ ...state, count: state.count + 1 }`.\n- **Running side effects (`fetch`, `localStorage.setItem`) inside the reducer:** Reducers may run twice in StrictMode. Trigger side effects in event handlers or `useEffect`, and dispatch results into the reducer.\n- **Forgetting `return` in a `switch` case and falling through:** Always `return { ... }` from every case.",
      concepts: [
        {
          term: "Pure Reducer Function",
          detail: "A deterministic `(state, action) => nextState` function containing zero side effects or in-place mutations, making state transitions predictable and unit-testable outside React.",
        },
        {
          term: "Discriminated Actions & Payloads",
          detail: "Plain event objects `{ type, payload }` describing *what happened* in the domain rather than scattering low-level setter calls across UI components.",
        },
        {
          term: "Preventing Impossible States",
          detail: "Modeling workflows with explicit `status: 'idle' | 'loading' | 'success' | 'error'` states inside one reducer prevents contradictory UI flags from ever coexisting.",
        },
        {
          term: "Stable dispatch Reference",
          detail: "Unlike custom inline callbacks, React preserves the exact `dispatch` function reference for the lifetime of the component, simplifying child props and effect dependencies.",
        },
        {
          term: "Lazy Initializer Function",
          detail: "The optional third parameter to `useReducer` that executes once on initial mount to derive starting state from props or storage cleanly.",
        },
      ],
      syntaxBlocks: [
        `// Finite State Machine Reducer for Async Search / Submission Flows\nconst initialRequestState = { status: "idle", data: [], error: null, query: "" };\n\nfunction searchReducer(state, action) {\n  switch (action.type) {\n    case "FETCH_START":\n      return { ...state, status: "loading", error: null, query: action.payload };\n    case "FETCH_SUCCESS":\n      return { ...state, status: "success", data: action.payload, error: null };\n    case "FETCH_ERROR":\n      return { ...state, status: "error", error: action.payload, data: [] };\n    case "RESET":\n      return initialRequestState;\n    default:\n      return state;\n  }\n}`,
        `// Shopping Cart / Enrollment Reducer with Immutable Updates & Lazy Init\nfunction cartReducer(state, action) {\n  switch (action.type) {\n    case "ADD_COURSE": {\n      const exists = state.items.some((c) => c.id === action.payload.id);\n      if (exists) return state;\n      return { ...state, items: [...state.items, action.payload] };\n    }\n    case "REMOVE_COURSE":\n      return { ...state, items: state.items.filter((c) => c.id !== action.payload) };\n    case "APPLY_COUPON":\n      return { ...state, coupon: action.payload.toUpperCase() };\n    default:\n      return state;\n  }\n}\n\nfunction initCart(key) {\n  try { return { items: JSON.parse(localStorage.getItem(key) ?? "[]"), coupon: "" }; }\n  catch { return { items: [], coupon: "" }; }\n}`,
      ],
      examples:
        "Example 1 — Unit Testing a Reducer with Zero DOM or React Overhead:\nconst next = searchReducer(initialRequestState, { type: \"FETCH_ERROR\", payload: \"Timeout\" });\nconsole.log(next);\n// Output: { status: \"error\", data: [], error: \"Timeout\", query: \"\" }\n\nExample 2 — Dispatching from Async Handler Cleanly:\ndispatch({ type: \"FETCH_START\", payload: \"react\" });\ntry { const rows = await fetchCourses(\"react\"); dispatch({ type: \"FETCH_SUCCESS\", payload: rows }); }\ncatch (e) { dispatch({ type: \"FETCH_ERROR\", payload: e.message }); }\n// Output: Guaranteed single consistent status transition at every step\n\nExample 3 — Lazy Initialization:\nconst [cart, dispatch] = useReducer(cartReducer, \"vinix_cart\", initCart);\n// Output: localStorage is read once on mount, never on subsequent renders",
      practicalDemo:
        "1. Write a `wizardReducer` managing `{ step: 1, form: { name: '', email: '' }, submitted: false, error: null }` with `NEXT_STEP`, `PREV_STEP`, `UPDATE_FIELD`, `SUBMIT_ERROR`, and `SUBMIT_SUCCESS` actions.\n2. Wire `useReducer` into a 2-step registration component and verify `NEXT_STEP` validates required fields before advancing.\n3. Write 3 plain `assert` tests calling `wizardReducer` directly without mounting React.\n4. Add a lazy initializer third argument reading saved draft progress from `sessionStorage`.",
      realWorldUseCases:
        "Multi-step checkout/onboarding wizards, complex data-table filters with pagination + sorting, undo/redo canvas editors, and global Auth/Cart Context stores pair `useReducer` with `useContext` for Redux-grade predictability with zero extra dependencies.",
      summary:
        "Reach for `useReducer` whenever state transitions involve interconnected fields or finite workflows. Keep reducer functions pure and immutable, use discriminated `{ type, payload }` actions, and leverage `dispatch`'s stable identity across child components.",
    },

    "Context API and Custom Store Patterns": {
      introduction:
        "React's Context API (`createContext` + `useContext`) allows deeply nested components to read shared values—such as the authenticated user, active theme, or shopping cart—without manually forwarding props through intermediate layout components. However, a naive single `<AppContext.Provider value={{ user, cart, theme, setTheme }}>` introduces a major performance trap: **every consumer re-renders whenever *any* field inside that provider object changes**.\n\nProduction React applications avoid that trap by combining **split State/Dispatch contexts**, **memoized provider values**, **custom domain hooks** (failing loudly if used outside the provider), and **`useSyncExternalStore`** when high-frequency external stores need fine-grained selector subscriptions.",
      explanation:
        "### How It Works\n- **Context Propagation:** When a `<Context.Provider value={nextVal}>` re-renders with a new `value` (compared via `Object.is`), React bypasses `React.memo` on intermediate components and re-renders every descendant calling `useContext(Context)`.\n- **Splitting State & Dispatch Contexts:** Because `dispatch` from `useReducer` never changes identity, putting `state` in `CartStateContext` and `dispatch` in `CartDispatchContext` allows action-only components (like `<AddToCartButton />`) to trigger updates *without re-rendering* when `cart.items` changes!\n- **Custom Consumer Hook Guard:** Never export raw Context directly. Export a custom hook (`useAuth()`) that calls `useContext(AuthContext)` and throws a clear developer error if `ctx === null` (forgot `<AuthProvider>`).\n- **`useSyncExternalStore(subscribe, getSnapshot)`:** For high-frequency external state (browser online/offline status, WebSocket feeds, or lightweight Zustand-style stores), `useSyncExternalStore` subscribes safely with Concurrent Rendering tearing protection.\n\n### Key Comparison / Rules\n- **Context Is Dependency Injection, Not a High-Speed Reactive Store:** Context excels at low-frequency global values (auth session, locale, theme, modal manager, form wizard). For 60fps cursor coordinates or large rapidly updating tables, use local state, composition, or an external store (`useSyncExternalStore` / Zustand).\n- **Memoize Object Provider Values:** Always wrap inline `{ user, login, logout }` provider values in `useMemo` (with `useCallback` handlers) so parent re-renders don't trigger false consumer updates.\n\n### Common Mistakes & Fixes\n- **Passing a fresh inline object `<Ctx.Provider value={{ user, setUser }}>`:** Creates a new object reference on every parent re-render, forcing all consumers to re-render unnecessarily. Fix with `useMemo(() => ({ user, setUser }), [user])` or split contexts.\n- **One giant `GlobalContext` holding unrelated slices:** Updating a toast notification re-renders the entire navigation bar and data table. Split contexts by domain (`AuthProvider`, `ThemeProvider`, `ToastProvider`).\n- **Silently returning `undefined` when `useContext` is called outside a Provider:** Throw a descriptive error inside your custom hook (`useAuth must be used within AuthProvider`).",
      concepts: [
        {
          term: "Split State & Dispatch Contexts",
          detail: "Separating read-only state into one Context and stable `dispatch` into another so components that only trigger actions never re-render when state changes.",
        },
        {
          term: "Memoized Provider Value",
          detail: "Wrapping the object passed to `Context.Provider value={...}` in `useMemo` so unrelated parent re-renders preserve reference equality and avoid cascading consumer re-renders.",
        },
        {
          term: "Guarded Custom Context Hooks",
          detail: "Encapsulating `useContext` inside a domain hook like `useAuth()` that validates the provider boundary and throws an explicit error when misused.",
        },
        {
          term: "Domain Context Scoped Providers",
          detail: "Co-locating separate Providers (`AuthProvider`, `NotificationProvider`) per concern—or per route subtree—instead of stuffing unrelated state into one global provider.",
        },
        {
          term: "useSyncExternalStore",
          detail: "A built-in React hook for subscribing components to external mutable stores or browser APIs with tear-free concurrent rendering guarantees and selector support.",
        },
      ],
      syntaxBlocks: [
        `// Production Split State/Dispatch Context + Guarded Custom Hooks\nimport { createContext, useContext, useReducer } from "react";\n\nconst AuthStateCtx = createContext(null);\nconst AuthDispatchCtx = createContext(null);\n\nfunction authReducer(state, action) {\n  if (action.type === "LOGIN") return { user: action.payload, status: "authenticated" };\n  if (action.type === "LOGOUT") return { user: null, status: "guest" };\n  return state;\n}\n\nexport function AuthProvider({ children }) {\n  const [state, dispatch] = useReducer(authReducer, { user: null, status: "guest" });\n  return (\n    <AuthStateCtx.Provider value={state}>\n      <AuthDispatchCtx.Provider value={dispatch}>{children}</AuthDispatchCtx.Provider>\n    </AuthStateCtx.Provider>\n  );\n}\n\nexport function useAuthState() {\n  const ctx = useContext(AuthStateCtx);\n  if (!ctx) throw new Error("useAuthState must be used inside <AuthProvider>");\n  return ctx;\n}\nexport function useAuthDispatch() {\n  const ctx = useContext(AuthDispatchCtx);\n  if (!ctx) throw new Error("useAuthDispatch must be used inside <AuthProvider>");\n  return ctx;\n}`,
        `// Lightweight External Store Using useSyncExternalStore (Selector-Ready)\nimport { useSyncExternalStore } from "react";\n\nfunction createStore(initialState) {\n  let state = initialState;\n  const listeners = new Set();\n  return {\n    getState: () => state,\n    setState: (updater) => {\n      state = typeof updater === "function" ? updater(state) : { ...state, ...updater };\n      listeners.forEach((fn) => fn());\n    },\n    subscribe: (listener) => { listeners.add(listener); return () => listeners.delete(listener); },\n  };\n}\n\nexport const uiStore = createStore({ sidebarOpen: true, unread: 0 });\nexport function useUiSelector(selector) {\n  return useSyncExternalStore(uiStore.subscribe, () => selector(uiStore.getState()));\n}`,
      ],
      examples:
        "Example 1 — Action-Only Button That Never Re-Renders on State Changes:\nfunction LogoutButton() {\n  const dispatch = useAuthDispatch();\n  return <button onClick={() => dispatch({ type: \"LOGOUT\" })}>Sign Out</button>;\n}\n// Output: Logs in / updates user -> LogoutButton skips re-render completely!\n\nExample 2 — Subscribing to Browser Network Status with useSyncExternalStore:\nconst isOnline = useSyncExternalStore(\n  (cb) => { window.addEventListener(\"online\", cb); window.addEventListener(\"offline\", cb); return () => { window.removeEventListener(\"online\", cb); window.removeEventListener(\"offline\", cb); }; },\n  () => navigator.onLine\n);\n// Output: Updates live when Wi-Fi disconnects/reconnects\n\nExample 3 — Catching Missing Provider Early:\n// Calling useAuthState() outside <AuthProvider> throws:\n// Error: useAuthState must be used inside <AuthProvider>",
      practicalDemo:
        "1. Create a `ToastContext` separating `ToastStateContext` and `ToastDispatchContext` with `useToasts()` and `useToastActions()` hooks.\n2. Memoize a `{ addToast, dismissToast }` action wrapper via `useMemo` inside `ToastProvider` and mount `<TriggerButton />` consuming only `useToastActions()`.\n3. Add a `console.count('TriggerButton render')` inside `<TriggerButton />` and confirm triggering toasts does NOT re-render the button.\n4. Build a small `useOnlineStatus` hook powered by `useSyncExternalStore` and test toggling Offline mode in Chrome DevTools Network panel.",
      realWorldUseCases:
        "Authentication providers, toast notification queues, theme switchers, and internationalized locale providers use split/memoized Contexts, while state libraries like Zustand, Redux Toolkit, and React Query use `useSyncExternalStore` internally for tear-free selective subscriptions.",
      summary:
        "Use Context for scoped dependency injection, split state from stable dispatch/actions, wrap provider object values in `useMemo`, guard consumers with custom hooks, and reach for `useSyncExternalStore` when you need selector-based external store subscriptions.",
    },

    "React 19 Patterns, Suspense and Lazy Loading": {
      introduction:
        "Shipping an entire multi-page React application—including heavy charting libraries, PDF exporters, and admin dashboards—inside a single upfront JavaScript bundle slows Time to Interactive on mobile networks. Combining **`React.lazy()`** with **`<Suspense>`** splits routes and optional heavy widgets into separate on-demand chunks downloaded only when rendered.\n\nReact 18 and **React 19** take asynchronous UI even further with concurrent **`useTransition`**, **`useActionState`** (formerly `useFormState`), **`useFormStatus`**, **`useOptimistic`**, and the new **`use()`** API—replacing verbose `isLoading` + `error` + `useEffect` form boilerplate with built-in pending states, automatic error boundary integration, and instant optimistic feedback.",
      explanation:
        "### How It Works\n- **Code Splitting (`React.lazy` + `<Suspense>`):** `const AdminPage = lazy(() => import('./pages/AdminPage'))` tells Vite/Rollup to emit a separate chunk. Wrapping `<AdminPage />` in `<Suspense fallback={<PageSkeleton />}>` displays your fallback smoothly while the chunk streams in.\n- **Non-Blocking UI with `useTransition()`:** Wrapping expensive state updates (`startTransition(() => setFilter(next))`) marks them as low-priority transitions, keeping typing inputs responsive (`isPending` shows a subtle spinner) instead of freezing keystrokes.\n- **React 19 Form Actions & `useActionState`:** Passing an `async` action directly to `<form action={formAction}>` or `const [state, formAction, isPending] = useActionState(submitFn, initialState)` automatically tracks `isPending`, handles FormData, and surfaces returned validation errors without manual `useState` flags.\n- **React 19 `use(resource)`:** Unlike traditional hooks, `use(promise)` or `use(Context)` can be called *inside conditionals and loops*, suspending to the nearest `<Suspense>` boundary until the Promise resolves.\n\n### Key Comparison / Rules\n- **`React.lazy` Requires a Default Export (or Adapter):** `lazy(() => import('./Chart'))` expects `export default Chart`. For named exports, re-wrap: `lazy(() => import('./Chart').then(m => ({ default: m.Chart })))`.\n- **Pair `<Suspense>` with an Error Boundary:** If a lazy chunk fails to download on a flaky network, `<Suspense>` alone crashes the tree—wrap routes in an `<ErrorBoundary>` with a Retry button.\n- **Don't Create Promises Inside Render for `use(promise)`:** Pass a stable cached Promise from a parent, router loader, or data library into `use()` so re-renders don't trigger infinite fetch loops.\n\n### Common Mistakes & Fixes\n- **Lazy-loading tiny 2KB components:** Adds extra network waterfall latency for zero bundle savings. Lazy-load *routes*, modals with heavy editors, and large visualization libraries.\n- **Calling `useFormStatus()` in the same component that renders `<form>`:** `useFormStatus()` reads status from a *parent* `<form>`, so place it inside a child `<SubmitButton />` component.\n- **Passing `startTransition` around controlled `<input value={text} />` updates:** Controlled text input values must update synchronously; wrap only the *downstream heavy filtered view* state in `startTransition`.",
      concepts: [
        {
          term: "React.lazy & Dynamic Import",
          detail: "Defers loading a component's JavaScript bundle until the component is actually rendered, reducing initial bundle size and improving First Contentful Paint.",
        },
        {
          term: "Suspense Boundary (<Suspense>)",
          detail: "Declaratively catches pending lazy chunks or suspended async resources in child components and renders a cohesive `fallback` UI until children are ready.",
        },
        {
          term: "useTransition & isPending",
          detail: "Marks heavy state transitions (such as filtering thousands of rows or switching tabs) as interruptible background renders so urgent user typing remains instantaneous.",
        },
        {
          term: "React 19 useActionState & useFormStatus",
          detail: "Built-in React 19 form hooks that manage async submission state, returned validation errors, and automatic pending button states without manual `isSubmitting` boilerplate.",
        },
        {
          term: "React 19 use() & useOptimistic",
          detail: "`use()` reads Promises (integrating with Suspense) or Context conditionally, while `useOptimistic()` displays instant predicted UI updates while an async mutation is in flight.",
        },
      ],
      syntaxBlocks: [
        `// Route Code-Splitting with React.lazy, Suspense & Error Boundary Recovery\nimport { lazy, Suspense } from "react";\nimport { Routes, Route } from "react-router-dom";\n\nconst AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));\nconst SettingsPage = lazy(() =>\n  import("./pages/SettingsPage").then((mod) => ({ default: mod.SettingsPage }))\n);\n\nexport function AppRoutes() {\n  return (\n    <Suspense fallback={<div className="p-6 animate-pulse">Loading module...</div>}>\n      <Routes>\n        <Route path="/analytics" element={<AnalyticsPage />} />\n        <Route path="/settings" element={<SettingsPage />} />\n      </Routes>\n    </Suspense>\n  );\n}`,
        `// React 19 useActionState + Child SubmitButton with useFormStatus\nimport { useActionState } from "react";\nimport { useFormStatus } from "react-dom";\n\nfunction SubmitButton() {\n  const { pending } = useFormStatus(); // Must sit INSIDE a child of <form>!\n  return <button type="submit" disabled={pending}>{pending ? "Saving..." : "Enroll Student"}</button>;\n}\n\nasync function enrollAction(prevState, formData) {\n  const email = String(formData.get("email") ?? "").trim();\n  if (!email.includes("@")) return { error: "Valid email required", ok: false };\n  await new Promise((r) => setTimeout(r, 400));\n  return { error: null, ok: true, savedEmail: email };\n}\n\nexport function EnrollForm() {\n  const [state, formAction] = useActionState(enrollAction, { error: null, ok: false });\n  return (\n    <form action={formAction}>\n      <input name="email" type="email" required />\n      <SubmitButton />\n      {state.error && <p role="alert">{state.error}</p>}\n      {state.ok && <p>Enrolled {state.savedEmail}!</p>}\n    </form>\n  );\n}`,
      ],
      examples:
        "Example 1 — Keeping Search Input Smooth with useTransition:\nconst [query, setQuery] = useState(\"\");\nconst [filter, setFilter] = useState(\"\");\nconst [isPending, startTransition] = useTransition();\nfunction onType(e) {\n  setQuery(e.target.value); // Urgent sync input update\n  startTransition(() => setFilter(e.target.value)); // Non-blocking list filter\n}\n// Output: Input stays 60fps even while filtering 10,000 items\n\nExample 2 — Optimistic Like Counter in React 19:\nconst [optimisticLikes, addOptimisticLike] = useOptimistic(likes, (curr, inc) => curr + inc);\n// Output: UI increments immediately while server POST finishes\n\nExample 3 — Inspecting Vite Code-Split Output:\n// Running `npm run build` outputs separate chunks: dist/assets/AnalyticsPage-abc123.js",
      practicalDemo:
        "1. Convert a heavy dashboard route or chart modal to `React.lazy(() => import(...))` wrapped in `<Suspense fallback={<p>Loading view...</p>}>`.\n2. Run `npm run build` and verify Vite emits a separate chunk file for the lazy module.\n3. Implement an `EnrollForm` using React 19's `useActionState` and a child `<SubmitButton />` using `useFormStatus()` to disable submission automatically while pending.\n4. Add `useTransition` to a heavy list filter so typing remains instant even when rendering 2,000 filtered rows.",
      realWorldUseCases:
        "Large SaaS platforms split billing, admin, and analytics routes with `React.lazy` + `<Suspense>` to keep initial landing bundles under 150KB gzipped, and React 19 `useActionState` + `useOptimistic` power instant comments, likes, and server-validated forms.",
      summary:
        "Split heavy routes and optional features with `React.lazy` and `<Suspense>`, keep UI responsive during heavy updates with `useTransition`, and adopt React 19's `useActionState`, `useFormStatus`, and `useOptimistic` to streamline async forms and mutations.",
    },
  },

  "Node.js": {
    "Path, OS and URL Core Utilities": {
      introduction:
        "Writing portable Node.js backends that run seamlessly on a Windows developer laptop, a macOS workstation, and a Linux production container requires never hardcoding `/` or `\\` path separators, never trusting raw user-supplied filenames, and never parsing URLs with brittle string splits. Node's built-in **`node:path`**, **`node:os`**, and global WHATWG **`URL` / `URLSearchParams`** utilities solve all three reliably with zero third-party packages.\n\nMastering these core modules prevents classic cross-platform file-not-found crashes, protects file-download endpoints from directory traversal attacks (`../../etc/passwd`), and equips health endpoints with live CPU, memory, and uptime diagnostics.",
      explanation:
        "### How It Works\n- **`node:path` (POSIX vs Windows Safe Paths):** `path.join('/var', 'uploads', 'pic.png')` joins segments using the host OS separator, while `path.resolve(baseDir, userPath)` normalizes `.` and `..` segments to an absolute path. In ES Modules, pair `import.meta.dirname` (Node 20.11+) or `path.dirname(fileURLToPath(import.meta.url))` to resolve files relative to the current module.\n- **Path Traversal Defense:** Checking `resolvedPath.startsWith(allowedBase + path.sep)` after `path.resolve()` guarantees a user requesting `../../.env` can never escape the intended upload directory.\n- **`node:os` Telemetry:** Exposes `os.cpus().length` (logical cores for clustering/worker pools), `os.freemem()` / `os.totalmem()`, `os.loadavg()`, `os.tmpdir()`, and `os.EOL`.\n- **WHATWG `URL` & `URLSearchParams`:** Replaces the deprecated `url.parse()` API. `new URL(req.url, 'http://localhost')` safely parses `.pathname`, `.searchParams.get('page')`, and normalizes percent-encoding.\n\n### Key Comparison / Rules\n- **Always Use `node:` Prefix:** Importing `import path from 'node:path'` and `import os from 'node:os'` skips `node_modules` lookup and makes core-module intent unmistakable.\n- **`path.join()` vs `path.resolve()`:** `path.join('a', '/b')` returns `'a/b'`; `path.resolve('a', '/b')` treats `'/b'` as a root path and discards `'a'`! Always verify with `.startsWith()` when resolving untrusted input.\n- **Browser URLs Always Use Forward Slashes:** Never use `path.join()` to construct HTTP URLs or S3 keys on Windows (`\\` breaks URLs); use `path.posix.join()` or `new URL()` instead.\n\n### Common Mistakes & Fixes\n- **Using `resolved.startsWith(baseDir)` without `path.sep`:** If `baseDir` is `/srv/app/files`, a sibling folder `/srv/app/files-secret/key.pem` *passes* `.startsWith('/srv/app/files')`! Fix by checking `resolved.startsWith(baseDir + path.sep)`.\n- **Concatenating query strings manually:** Use `url.searchParams.set('q', userTerm)` so spaces, `&`, and `?` are automatically percent-encoded.\n- **Using `os.cpus().length` blindly inside Docker containers with CPU limits:** Remember container cgroups may cap effective CPUs lower than host `os.cpus().length`; allow overriding worker counts via `process.env.WEB_CONCURRENCY`.",
      concepts: [
        {
          term: "node:path & import.meta.dirname",
          detail: "Provides cross-platform path joining, normalization, extension parsing (`path.extname`), and ESM-native directory resolution (`import.meta.dirname`) without hardcoding OS slashes.",
        },
        {
          term: "Path Traversal Prevention",
          detail: "Validating that `path.resolve(rootDir, userInput)` begins strictly with `rootDir + path.sep` blocks `../` sequences from reading sensitive files outside the designated directory.",
        },
        {
          term: "node:os System Metrics",
          detail: "Exposes host hardware and OS telemetry—CPU core count, free/total RAM, temp directory (`os.tmpdir()`), and line endings (`os.EOL`)—for worker sizing and health monitoring.",
        },
        {
          term: "WHATWG URL & URLSearchParams",
          detail: "The standard, secure URL parser shared with web browsers that safely extracts pathnames, manipulates query parameters, and eliminates legacy `url.parse()` ambiguities.",
        },
        {
          term: "path.posix for Web & Cloud Keys",
          detail: "Forces POSIX forward-slash path rules even on Windows hosts when assembling URL segments, Docker paths, or S3/R2 object keys.",
        },
      ],
      syntaxBlocks: [
        `// Safe File Path Resolution Blocking Directory Traversal Attacks\nimport path from "node:path";\n\nconst UPLOADS_ROOT = path.resolve(import.meta.dirname, "../uploads");\n\nexport function resolveSafeUploadPath(untrustedFilename) {\n  const target = path.resolve(UPLOADS_ROOT, untrustedFilename);\n  if (!target.startsWith(UPLOADS_ROOT + path.sep)) {\n    throw new Error("403 Forbidden: Path traversal attempt blocked");\n  }\n  return target;\n}`,
        `// Parsing Native HTTP Request URLs & Query Params Safely\nexport function parseRequestUrl(req) {\n  const base = \`http://\${req.headers.host || "localhost"}\`;\n  const parsed = new URL(req.url || "/", base);\n  const page = Math.max(1, Number(parsed.searchParams.get("page") ?? 1));\n  const tag = parsed.searchParams.get("tag")?.trim() || null;\n  return { pathname: parsed.pathname, page, tag };\n}`,
        `// Collecting OS Diagnostics & Temp File Paths via node:os\nimport os from "node:os";\n\nexport function getHostTelemetry() {\n  const totalMb = Math.round(os.totalmem() / 1024 / 1024);\n  const freeMb = Math.round(os.freemem() / 1024 / 1024);\n  return {\n    platform: os.platform(),\n    cpuCores: os.cpus().length,\n    memoryUsedPercent: Number((((totalMb - freeMb) / totalMb) * 100).toFixed(1)),\n    tempDir: os.tmpdir(),\n  };\n}`,
      ],
      examples:
        "Example 1 — Blocking Sibling Directory Prefix Bypass:\n// UPLOADS_ROOT = '/app/uploads'\n// target = '/app/uploads-private/secrets.json'\n// target.startsWith(UPLOADS_ROOT + path.sep) -> false! Blocked cleanly.\n\nExample 2 — Safe Outbound API URL Construction:\nconst api = new URL(\"https://api.vinix.edu/v1/students\");\napi.searchParams.set(\"search\", \"A & B\");\napi.searchParams.set(\"limit\", \"20\");\nconsole.log(api.toString());\n// Output: https://api.vinix.edu/v1/students?search=A+%26+B&limit=20\n\nExample 3 — Extracting File Extension & Base Name:\nimport path from \"node:path\";\nconsole.log(path.parse(\"/assets/reports/q1-2026.pdf\"));\n// Output: { root: '/', dir: '/assets/reports', base: 'q1-2026.pdf', ext: '.pdf', name: 'q1-2026' }",
      practicalDemo:
        "1. Write `resolveSafeUploadPath` using `import.meta.dirname` and `path.resolve()`, and test it with `\"avatar.png\"`, `\"../../.env\"`, and `\"../uploads-secret/key.txt\"`.\n2. Build a `buildSearchUrl(base, filters)` helper using `new URL()` and `URLSearchParams` that ignores `null`/`undefined` filter keys.\n3. Print `getHostTelemetry()` using `node:os` and format free/total memory in MB alongside `os.cpus().length`.\n4. Use `path.posix.join(\"courses\", \"node\", \"lesson-07.mp4\")` to construct a forward-slash object storage key on any OS.",
      realWorldUseCases:
        "File download endpoints, static asset servers, and Multer upload pipelines rely on `path.resolve` prefix checks to stop path-traversal CVEs, while Kubernetes health dashboards report `node:os` memory/CPU telemetry alongside `URLSearchParams` pagination.",
      summary:
        "Always import built-ins with the `node:` prefix, normalize and verify filesystem paths against `root + path.sep` to defeat traversal attacks, build and parse URLs with WHATWG `URL`/`URLSearchParams`, and read host capacity via `node:os`.",
    },

    "Stream Piping and Backpressure": {
      introduction:
        "Reading a 2 GB log file or video upload into memory with `fs.promises.readFile()` allocates 2 GB of V8/Buffer RAM per concurrent request—crashing a 512 MB Node.js container almost instantly. **Streams** solve this by processing data chunk-by-chunk (typically 16 KB–64 KB at a time), keeping server RAM flat regardless of file size.\n\nHowever, piping a fast disk `Readable` stream straight into a slow network `Writable` stream without flow control causes **backpressure failure**: unread chunks pile up in memory until the process crashes with `ERR_OUT_OF_MEMORY`. Modern Node.js solves backpressure, error propagation, and descriptor cleanup cleanly using **`stream/promises` `pipeline()`**.",
      explanation:
        "### How It Works\n- **4 Stream Types:** `Readable` (files, `req`, DB cursors), `Writable` (`res`, log files), `Duplex` (TCP sockets), and `Transform` (`zlib.createGzip()`, crypto ciphers, line splitters).\n- **What Backpressure Is:** Every `Writable` stream maintains an internal buffer capped by `highWaterMark` (default 16 KB for object/general streams, 64 KB for `fs.createReadStream`). When `writable.write(chunk)` returns `false`, the consumer is saturated—the producer *must* pause until the `'drain'` event fires.\n- **Why `stream.pipe()` Is Legacy & Unsafe:** `readable.pipe(transform).pipe(writable)` handles backpressure *but does NOT forward errors or destroy upstream streams* if the destination closes early—leaking file descriptors!\n- **`pipeline()` from `node:stream/promises`:** Accepts any chain of streams (`Readable`, `Transform...`, `Writable`), manages backpressure automatically, destroys *all* streams if any stage throws or aborts, and returns a clean `Promise` you can `await`.\n\n### Key Comparison / Rules\n- **`readFile()` vs `createReadStream()` + `pipeline()`:** Use `readFile()` only for small config/JSON files (<1–2 MB); use streams and `pipeline()` for uploads, downloads, CSV/NDJSON exports, and compression.\n- **`for await (const chunk of readable)`:** Async iteration over a `Readable` stream respects backpressure automatically and destroys the stream on `break` or thrown error.\n\n### Common Mistakes & Fixes\n- **Using `.pipe()` in HTTP servers without destroying streams on client disconnect:** If a browser cancels a download mid-stream, `.pipe()` leaks the open file handle. Fix by using `await pipeline(fileStream, res)` (which aborts and closes `fileStream` automatically when `res` closes).\n- **Ignoring the boolean return value of `writable.write(chunk)` in manual loops:** Writing millions of rows in a `for` loop without pausing on `false` + `once(writable, 'drain')` exhausts RAM.\n- **Forgetting `highWaterMark` tuning or `objectMode: true`:** Transform streams emitting parsed JS objects instead of `Buffer`/`string` must pass `{ objectMode: true }`.",
      concepts: [
        {
          term: "Backpressure & highWaterMark",
          detail: "The flow-control mechanism where a slow `Writable` stream signals a fast `Readable` source to pause once its `highWaterMark` internal buffer fills, resuming only on `'drain'`.",
        },
        {
          term: "stream/promises pipeline()",
          detail: "The modern async stream composition utility that enforces backpressure across every stage, propagates errors reliably, and closes all open file descriptors on failure or abort.",
        },
        {
          term: "Transform Streams",
          detail: "A `Duplex` stream that reads input chunks, transforms them (such as Gzip compression, line-by-line parsing, or redacting PII), and pushes output chunks downstream.",
        },
        {
          term: "Async Iteration (for await...of)",
          detail: "Allows reading `Readable` streams (including `http.IncomingMessage` request bodies) with clean `async/await` syntax while preserving automatic backpressure and cleanup.",
        },
        {
          term: "File Descriptor Leak Prevention",
          detail: "Closing underlying OS file handles automatically when downstream HTTP clients abort mid-transfer, avoiding `EMFILE: too many open files` crashes in production.",
        },
      ],
      syntaxBlocks: [
        `// Streaming Gzip File Compression with pipeline() & AbortSignal\nimport { createReadStream, createWriteStream } from "node:fs";\nimport { pipeline } from "node:stream/promises";\nimport { createGzip } from "node:zlib";\n\nexport async function compressLogFile(srcPath, destPath, signal) {\n  await pipeline(\n    createReadStream(srcPath, { highWaterMark: 64 * 1024 }),\n    createGzip(),\n    createWriteStream(destPath),\n    { signal }\n  );\n}`,
        `// Custom Transform Stream + Safe Backpressure Writing\nimport { Transform } from "node:stream";\nimport { pipeline } from "node:stream/promises";\nimport { Readable } from "node:stream";\n\nconst redactEmails = new Transform({\n  transform(chunk, _encoding, callback) {\n    const cleaned = chunk.toString("utf8").replace(/[\\w.-]+@[\\w.-]+/g, "[REDACTED]");\n    callback(null, cleaned);\n  },\n});\n\nasync function demoPipeline() {\n  const source = Readable.from(["User: ananya@vinix.edu logged in\\n", "User: dev@vinix.edu failed\\n"]);\n  await pipeline(source, redactEmails, process.stdout);\n}`,
      ],
      examples:
        "Example 1 — Handling Manual Backpressure in a Generator Loop:\nimport { once } from \"node:events\";\nasync function writeLines(writable, count) {\n  for (let i = 0; i < count; i++) {\n    if (!writable.write(\`line-\${i}\\n\`)) await once(writable, \"drain\");\n  }\n  writable.end();\n}\n// Output: Memory stays flat even when writing 5,000,000 lines!\n\nExample 2 — Streaming Large HTTP Downloads Safely:\n// Inside http.createServer: await pipeline(createReadStream(videoPath), res);\n// Output: Aborting browser tab mid-download triggers pipeline cleanup & closes videoPath.\n\nExample 3 — Counting Bytes via for await...of:\nlet totalBytes = 0;\nfor await (const chunk of req) totalBytes += chunk.length;\n// Output: Inspects incoming payload size chunk-by-chunk without buffering everything first.",
      practicalDemo:
        "1. Generate a 20 MB temporary text file in `os.tmpdir()` using a `for` loop respecting `write() === false` + `once(stream, 'drain')`.\n2. Stream-compress that 20 MB file to `.gz` using `pipeline(createReadStream(...), createGzip(), createWriteStream(...))` and log `process.memoryUsage().rss` before and after.\n3. Insert a custom `Transform` stream into the pipeline that uppercases or redacts sensitive tokens chunk-by-chunk.\n4. Trigger an `AbortController.abort()` mid-pipeline and confirm `pipeline()` rejects cleanly while closing both file handles.",
      realWorldUseCases:
        "Video/PDF streaming endpoints, ETL CSV-to-PostgreSQL bulk importers, real-time log shippers, and HTTP reverse proxies rely on `pipeline()` and `Transform` streams to handle gigabytes of throughput inside 256–512 MB cloud containers.",
      summary:
        "Use streams instead of `readFile()` for large or unbounded data, compose stages exclusively with `stream/promises` `pipeline()` rather than `.pipe()`, and respect `writable.write() === false` (`drain`) to keep memory bounded under load.",
    },

    "HTTP Routing, Headers and JSON Bodies": {
      introduction:
        "Before reaching for Express or Fastify, understanding how Node's native **`node:http`** server parses incoming `IncomingMessage` streams, routes `(method, pathname)` pairs, reads size-bounded JSON bodies, and writes clean `ServerResponse` headers gives you mastery over every framework abstraction built on top of it.\n\nNative HTTP servers expose the raw mechanics of protocol engineering: streaming request chunks safely without exhausting memory on malicious 100 MB payloads, negotiating `Content-Type` headers, emitting standard REST status codes (`200`, `201`, `204`, `400`, `404`, `413`, `415`), and setting essential CORS and HTTP security headers.",
      explanation:
        "### How It Works\n- **Method + Pathname Dispatch:** Every request handler receives `(req, res)`. Parse `new URL(req.url, 'http://localhost')` to separate `pathname` from query parameters cleanly, then match `[req.method, pathname]` (or dynamic ID regexes like `/^\\/api\\/students\\/(\\d+)$/`) inside a `try/catch` boundary.\n- **Byte-Limited JSON Body Reader:** `req` is a `Readable` stream of `Buffer` chunks. Collect chunks up to an explicit `MAX_BYTES` limit (e.g., `1024 * 1024` = 1 MB); if exceeded, destroy the request and reply `413 Payload Too Large`. Concatenate with `Buffer.concat(chunks).toString('utf8')` and parse inside `try/catch` (returning `400 Bad Request` on malformed JSON).\n- **Response Headers & Serialization:** Call `res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'X-Content-Type-Options': 'nosniff' })` and `res.end(JSON.stringify(data))`.\n- **CORS Preflight (`OPTIONS`):** Browsers send `OPTIONS` before cross-origin JSON `POST`/`PUT`/`DELETE` requests; respond `204 No Content` with explicit `Access-Control-Allow-Origin` (never blindly reflect arbitrary origins alongside credentials), `Access-Control-Allow-Methods`, and `Access-Control-Allow-Headers`.\n\n### Key Comparison / Rules\n- **415 Unsupported Media Type vs 400 Bad Request:** Reject non-JSON `POST` bodies when `content-type` lacks `application/json` with `415`; reject unparseable JSON syntax with `400`.\n- **Always End Every Response Path:** Forgetting `res.end()` leaves the client TCP socket hanging until timeout.\n\n### Common Mistakes & Fixes\n- **Concatenating `chunk` strings (`body += chunk`) on multi-byte UTF-8 payloads:** Splitting a 4-byte emoji across two TCP chunks corrupts characters! Always push raw `Buffer`s into an array and decode once with `Buffer.concat(chunks).toString('utf8')`.\n- **Unbounded body collection (`for await (const c of req)` with no size cap):** Exposes your server to instant OOM DoS attacks. Enforce `totalBytes > maxBytes` immediately.\n- **Writing headers after `res.write()` or calling `res.end()` twice:** Check `if (!res.headersSent)` in centralized error handlers.",
      concepts: [
        {
          term: "IncomingMessage Stream",
          detail: "The `Readable` request stream (`req`) carrying `method`, `url`, `headers`, and chunked body bytes that must be decoded with `Buffer.concat` under an explicit size limit.",
        },
        {
          term: "Byte-Bounded Body Parsing (413 Guard)",
          detail: "Tracking cumulative received bytes while reading `req` and aborting with HTTP `413 Payload Too Large` before malicious giant payloads exhaust server memory.",
        },
        {
          term: "Status Codes & Content Negotiation",
          detail: "Returning semantic REST codes (`201` created, `204` no content, `400` malformed JSON, `415` wrong Content-Type) alongside explicit `application/json; charset=utf-8` headers.",
        },
        {
          term: "CORS Preflight (OPTIONS)",
          detail: "Handling browser `OPTIONS` preflight checks with allowlisted origins, permitted methods, and `Access-Control-Allow-Headers` before returning `204`.",
        },
        {
          term: "Security Response Headers",
          detail: "Attaching hardening headers such as `X-Content-Type-Options: nosniff`, `Cache-Control: no-store` for sensitive endpoints, and `Content-Type` declarations on every reply.",
        },
      ],
      syntaxBlocks: [
        `// Safe Byte-Limited JSON Body Collector with 413 & 400 Handling\nexport async function readJsonBody(req, maxBytes = 1024 * 1024) {\n  const contentType = req.headers["content-type"] || "";\n  if (!contentType.includes("application/json")) {\n    throw Object.assign(new Error("Expected application/json"), { statusCode: 415 });\n  }\n\n  const chunks = [];\n  let totalBytes = 0;\n  for await (const chunk of req) {\n    totalBytes += chunk.length;\n    if (totalBytes > maxBytes) {\n      req.destroy();\n      throw Object.assign(new Error("Payload too large"), { statusCode: 413 });\n    }\n    chunks.push(chunk);\n  }\n  if (chunks.length === 0) return {};\n  try {\n    return JSON.parse(Buffer.concat(chunks).toString("utf8"));\n  } catch {\n    throw Object.assign(new Error("Malformed JSON body"), { statusCode: 400 });\n  }\n}`,
        `// Clean Native node:http Router with Security Headers & Dynamic Route Match\nimport http from "node:http";\n\nfunction sendJson(res, statusCode, payload) {\n  res.writeHead(statusCode, {\n    "Content-Type": "application/json; charset=utf-8",\n    "X-Content-Type-Options": "nosniff",\n    "Cache-Control": "no-store",\n  });\n  res.end(JSON.stringify(payload));\n}\n\nexport const server = http.createServer(async (req, res) => {\n  try {\n    const { pathname } = new URL(req.url || "/", "http://localhost");\n    if (req.method === "OPTIONS") {\n      res.writeHead(204, { "Access-Control-Allow-Origin": "https://app.vinix.edu", "Access-Control-Allow-Methods": "GET,POST,OPTIONS", "Access-Control-Allow-Headers": "Content-Type,Authorization" });\n      return res.end();\n    }\n    const itemMatch = pathname.match(/^\\/api\\/items\\/(\\d+)$/);\n    if (req.method === "GET" && itemMatch) return sendJson(res, 200, { id: Number(itemMatch[1]) });\n    if (req.method === "POST" && pathname === "/api/items") {\n      const body = await readJsonBody(req, 64 * 1024);\n      return sendJson(res, 201, { created: body });\n    }\n    return sendJson(res, 404, { error: "Route not found" });\n  } catch (err) {\n    if (!res.headersSent) sendJson(res, err.statusCode || 500, { error: err.message });\n  }\n});`,
      ],
      examples:
        "Example 1 — Rejecting Oversized Bodies Early:\n// Sending a 2MB POST body to maxBytes = 64KB endpoint\n// Output: HTTP 413 { \"error\": \"Payload too large\" } (socket destroyed immediately)\n\nExample 2 — Distinguishing 415 vs 400:\n// POST with Content-Type: text/plain -> HTTP 415\n// POST with Content-Type: application/json and body '{bad' -> HTTP 400\n\nExample 3 — Dynamic Route Extraction:\n// GET /api/items/42 -> itemMatch[1] = \"42\" -> HTTP 200 { \"id\": 42 }",
      practicalDemo:
        "1. Implement `readJsonBody(req, 1024)` enforcing `application/json` (`415`) and a 1 KB limit (`413`).\n2. Create a native `node:http` server supporting `GET /api/notes`, `GET /api/notes/:id`, and `POST /api/notes` returning `201`.\n3. Probe the server with invalid JSON (`curl -X POST -H 'Content-Type: application/json' -d '{broken'`) and a 2 KB payload to confirm exact `400` and `413` replies.\n4. Add an `OPTIONS` handler setting explicit CORS headers and verify `X-Content-Type-Options: nosniff` appears on responses.",
      realWorldUseCases:
        "Lightweight microservices, webhook receivers (Stripe/Razorpay signature validators needing raw bytes before JSON parsing), and internal health/metrics sidecars often run directly on `node:http` with zero framework overhead.",
      summary:
        "Native `node:http` servers parse routes with `new URL()`, collect `Buffer` chunks under strict byte caps (`413`), validate `Content-Type` (`415`) and JSON syntax (`400`), and reply with explicit security and CORS headers before calling `res.end()`.",
    },

    "Crypto Hashing, HMAC and Tokens": {
      introduction:
        "Every backend handles sensitive cryptography: generating unguessable session/reset tokens, verifying webhook signatures from payment gateways, hashing passwords safely, and masking API secrets. Node's built-in **`node:crypto`** module wraps OpenSSL directly in C++, giving you battle-tested cryptographic primitives without guessing third-party package quality.\n\nJust as important as knowing which function to call is knowing *which primitive solves which problem*: fast SHA-256 digests are great for file checksums and token hashing, **HMAC** authenticates webhooks, **`crypto.scrypt`** hardens user passwords against GPU cracking, and **`timingSafeEqual`** stops timing side-channel leaks.",
      explanation:
        "### How It Works\n- **Cryptographically Secure Randomness (`crypto.randomBytes`, `crypto.randomUUID`):** `Math.random()` is predictable and *must never* be used for tokens, OTPs, or session IDs. Use `crypto.randomBytes(32).toString('hex')` or `base64url` for 256-bit unguessable tokens, and `crypto.randomInt(100000, 1000000)` for uniform numeric OTPs.\n- **Fast SHA-256 Digests (`createHash`):** Deterministic one-way hashes ideal for content integrity, ETag fingerprints, or storing hashed API keys/reset tokens in a database (never store raw reset tokens!).\n- **HMAC Signatures (`createHmac`):** Combines a shared secret key + message payload (`HMAC-SHA256`) so receivers verify both data integrity and sender authenticity (used by Stripe, GitHub, and Razorpay webhooks).\n- **Password Hashing (`crypto.scrypt`):** Fast hashes like SHA-256 can be brute-forced at billions of guesses/sec on GPUs. Always use a slow memory-hard Key Derivation Function (`scrypt` or `bcrypt`/`argon2`) with a unique random 16-byte salt per password.\n- **Constant-Time Comparison (`crypto.timingSafeEqual`):** Standard `===` short-circuits on the first mismatched character, leaking secret bytes via microsecond timing attacks. Always compare HMAC digests and tokens with `timingSafeEqual(bufA, bufB)` (guarding equal `byteLength` first!).\n\n### Key Comparison / Rules\n- **Never Use SHA-256 Alone for Passwords:** Even salted SHA-256 is way too fast for password storage; use `scrypt` (async callback/promisified) or `bcrypt`.\n- **Encode Tokens as `base64url` for URLs:** Avoid `+` and `/` in email reset links by using `.toString('base64url')`.\n\n### Common Mistakes & Fixes\n- **Calling `timingSafeEqual` on buffers of different lengths:** Throws `RangeError: Input buffers must have the same byte length`. Always check `a.length === b.length && crypto.timingSafeEqual(a, b)`.\n- **Using `scryptSync` on hot login endpoints:** Synchronous key derivation blocks the main Event Loop thread for ~50–100ms per login! Wrap async `crypto.scrypt` in `promisify` so libuv runs it on its worker thread pool.\n- **Verifying webhooks using `JSON.stringify(req.body)` instead of raw bytes:** Re-serializing JSON alters whitespace/key order and breaks the HMAC signature. Verify against the exact raw `Buffer` received.",
      concepts: [
        {
          term: "CSPRNG (randomBytes & randomInt)",
          detail: "Cryptographically secure random generators backed by the OS entropy pool, mandatory for session IDs, API keys, password salts, and unbiased numeric OTPs.",
        },
        {
          term: "SHA-256 Hashing (createHash)",
          detail: "A fast, deterministic one-way cryptographic digest suited for file checksums and hashing high-entropy bearer/reset tokens before database storage—never for user passwords.",
        },
        {
          term: "HMAC Authentication (createHmac)",
          detail: "Keyed-hash message authentication using a shared secret to prove a webhook payload or signed URL originated from an authorized sender and was not tampered with.",
        },
        {
          term: "Async scrypt Password Hashing",
          detail: "A memory-hard key derivation function executed asynchronously on libuv's thread pool with a per-user random salt to resist GPU/ASIC brute-force password cracking.",
        },
        {
          term: "timingSafeEqual",
          detail: "Compares two fixed-length `Buffer`s in constant time regardless of where bytes differ, eliminating timing side-channel attacks on signatures and API secrets.",
        },
      ],
      syntaxBlocks: [
        `// Async Salted scrypt Password Hashing & Verification (Non-Blocking!)\nimport crypto from "node:crypto";\nimport { promisify } from "node:util";\n\nconst scryptAsync = promisify(crypto.scrypt);\n\nexport async function hashPassword(password) {\n  const salt = crypto.randomBytes(16).toString("hex");\n  const derived = await scryptAsync(password, salt, 64);\n  return \`\${salt}:\${derived.toString("hex")}\`;\n}\n\nexport async function verifyPassword(password, storedHash) {\n  const [salt, keyHex] = storedHash.split(":");\n  const expectedBuf = Buffer.from(keyHex, "hex");\n  const actualBuf = await scryptAsync(password, salt, 64);\n  return expectedBuf.length === actualBuf.length && crypto.timingSafeEqual(expectedBuf, actualBuf);\n}`,
        `// HMAC-SHA256 Webhook Verification & URL-Safe Reset Token Generation\nimport crypto from "node:crypto";\n\nexport function verifyWebhookSignature(rawBodyBuffer, receivedHexSig, webhookSecret) {\n  const expectedHex = crypto.createHmac("sha256", webhookSecret).update(rawBodyBuffer).digest("hex");\n  const expectedBuf = Buffer.from(expectedHex, "utf8");\n  const receivedBuf = Buffer.from(String(receivedHexSig || ""), "utf8");\n  return expectedBuf.length === receivedBuf.length && crypto.timingSafeEqual(expectedBuf, receivedBuf);\n}\n\nexport function issueResetToken() {\n  const rawToken = crypto.randomBytes(32).toString("base64url"); // Send to user email\n  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex"); // Store in DB\n  return { rawToken, tokenHash };\n}`,
      ],
      examples:
        "Example 1 — Hashing & Verifying a Password Safely:\nconst hash = await hashPassword(\"Vinix@2026!\");\nconsole.log(await verifyPassword(\"Vinix@2026!\", hash), await verifyPassword(\"wrong\", hash));\n// Output: true false\n\nExample 2 — Generating a 6-Digit CSPRNG OTP:\nconst otp = crypto.randomInt(100000, 1000000);\nconsole.log(\"OTP:\", otp);\n// Output: Uniformly distributed 6-digit integer (e.g., 482917)\n\nExample 3 — Verifying Webhook Raw Buffer Integrity:\nconst payload = Buffer.from('{\"event\":\"payment.captured\"}');\nconst sig = crypto.createHmac(\"sha256\", \"whsec_test\").update(payload).digest(\"hex\");\nconsole.log(verifyWebhookSignature(payload, sig, \"whsec_test\"));\n// Output: true",
      practicalDemo:
        "1. Implement `hashPassword` and `verifyPassword` using promisified `crypto.scrypt` and `crypto.timingSafeEqual`.\n2. Implement `issueResetToken()` returning `{ rawToken, tokenHash }` where `tokenHash` is the SHA-256 hex digest of `rawToken`.\n3. Write `verifyWebhookSignature` and test it with both a valid HMAC signature and a 1-character altered payload to confirm rejection.\n4. Verify `timingSafeEqual` safety when passed a short malformed signature string (guarding `length` mismatch so no `RangeError` is thrown).",
      realWorldUseCases:
        "Authentication services hash passwords with `scrypt`/`bcrypt`, store SHA-256 digests of API keys and email-reset tokens in PostgreSQL so DB leaks don't expose active credentials, and verify Stripe/GitHub/Razorpay webhooks via raw-buffer HMAC-SHA256 + `timingSafeEqual`.",
      summary:
        "Never use `Math.random()` or plain SHA-256 for security secrets or passwords. Use `crypto.randomBytes`/`randomInt` for tokens, async `scrypt` for passwords, `createHmac` on raw buffers for webhooks, and `timingSafeEqual` (after length checks) for all secret comparisons.",
    },

    "Clustering and Process Signals (PM2)": {
      introduction:
        "A single Node.js process runs JavaScript on one CPU core. On an 8-core production server, launching `node server.js` directly leaves 7 cores—87.5% of your paid compute capacity—completely idle! Node's **`node:cluster`** module and process managers like **PM2** solve horizontal single-host scaling by running multiple independent worker processes sharing the same TCP listening port.\n\nRunning multiple processes also changes how restarts, crashes, and OS signals (`SIGINT`, `SIGTERM`) behave: rather than dropping live user requests during a deploy, production clusters perform **rolling zero-downtime reloads**, isolating crashes to a single worker while replacing it automatically.",
      explanation:
        "### How It Works\n- **`node:cluster` Primary & Workers:** When `cluster.isPrimary` is true, the coordinator forks `N` worker processes (`cluster.fork()`). On Linux/macOS, the primary binds port `8080` and distributes incoming TCP connections round-robin across workers; each worker runs its own isolated V8 heap, Event Loop, and DB pool.\n- **Crash Resilience:** Listening to `cluster.on('exit', (worker, code, signal) => ...)` lets the primary respawn a replacement worker only if the exit was unexpected (`!worker.exitedAfterDisconnect`), avoiding restart storms during intentional shutdown.\n- **PM2 Cluster Mode (`exec_mode: 'cluster'`):** In production VMs/VPS hosts, PM2 automates clustering, log rotation, memory-limit restarts (`max_memory_restart`), and **zero-downtime reloads** (`pm2 reload app`) without writing manual `cluster.fork()` boilerplate.\n- **OS Process Signals:** `SIGINT` (`Ctrl+C`), `SIGTERM` (Docker/Kubernetes/PM2 stop), and `SIGUSR2` (reload hooks) notify your process to stop accepting new sockets before exiting cleanly.\n\n### Key Comparison / Rules\n- **Cluster Processes vs Worker Threads:** Use **Cluster / PM2** (separate processes & isolated memory) to scale HTTP servers across CPU cores and survive uncaught crashes; use **`worker_threads`** (shared memory) to offload heavy CPU algorithms inside one server.\n- **Never Store Shared Session State in Worker RAM:** Because Worker 1 and Worker 2 do not share memory, store rate-limit counters, sessions, and WebSocket pub/sub state in **Redis** or **PostgreSQL**.\n- **Docker/Kubernetes Caveat:** Inside Kubernetes, run *one* Node process per small container and let Kubernetes scale replicas—avoid running PM2 inside K8s unless explicitly sized for container CPU quotas.\n\n### Common Mistakes & Fixes\n- **Calling `os.cpus().length` inside a 1-vCPU container on a 64-core host:** Spawning 64 Node processes inside a 512 MB container causes immediate OOM kills! Read `Number(process.env.WEB_CONCURRENCY ?? Math.min(os.cpus().length, 4))`.\n- **Storing an in-memory `Map` of login sessions in clustered mode:** User logs into Worker 1, next request hits Worker 2 -> `401 Unauthorized`! Use stateless signed JWTs or Redis.\n- **Using `pm2 restart` instead of `pm2 reload`:** `restart` kills all workers simultaneously (downtime); `reload` cycles workers one-by-one after `ready` signal.",
      concepts: [
        {
          term: "node:cluster Primary & Worker",
          detail: "A built-in multi-process pattern where a lightweight primary process manages and distributes socket connections across forked Node.js worker processes on multiple CPU cores.",
        },
        {
          term: "Zero-Downtime Rolling Reload",
          detail: "Booting a new worker and waiting until it signals readiness before draining and terminating an old worker, ensuring zero dropped HTTP requests during deployments.",
        },
        {
          term: "PM2 Ecosystem Configuration",
          detail: "A declarative `ecosystem.config.cjs` file defining instance count, cluster mode, environment variables, log paths, and memory-threshold auto-restarts.",
        },
        {
          term: "Shared-Nothing Worker Memory",
          detail: "Each clustered Node process owns an isolated V8 heap, requiring shared sessions, caches, and rate limits to live in external stores like Redis or PostgreSQL.",
        },
        {
          term: "Process Signals (SIGTERM / SIGINT)",
          detail: "POSIX lifecycle interrupts sent by OS shells, PM2, Docker, or Kubernetes instructing a process to drain active connections and exit cleanly.",
        },
      ],
      syntaxBlocks: [
        `// Native node:cluster Primary/Worker Coordinator with Safe Respawn\nimport cluster from "node:cluster";\nimport os from "node:os";\nimport http from "node:http";\n\nconst WORKER_COUNT = Number(process.env.WEB_CONCURRENCY ?? Math.min(os.cpus().length, 4));\n\nif (cluster.isPrimary) {\n  console.log(\`Primary \${process.pid} spawning \${WORKER_COUNT} workers\`);\n  for (let i = 0; i < WORKER_COUNT; i++) cluster.fork();\n\n  cluster.on("exit", (worker, code) => {\n    if (!worker.exitedAfterDisconnect) {\n      console.warn(\`Worker \${worker.process.pid} crashed (code \${code}), respawning...\`);\n      cluster.fork();\n    }\n  });\n} else {\n  const server = http.createServer((_, res) => res.end(\`Handled by worker \${process.pid}\`));\n  server.listen(4000, () => console.log(\`Worker \${process.pid} listening\`));\n}`,
        `// ecosystem.config.cjs — Production PM2 Cluster & Zero-Downtime Reload Config\nmodule.exports = {\n  apps: [\n    {\n      name: "vinix-api",\n      script: "./dist/server.js",\n      instances: "max",\n      exec_mode: "cluster",\n      wait_ready: true,\n      listen_timeout: 8000,\n      kill_timeout: 5000,\n      max_memory_restart: "512M",\n      env_production: { NODE_ENV: "production", PORT: 4000 },\n    },\n  ],\n};`,
      ],
      examples:
        "Example 1 — Signaling Readiness to PM2 After DB Connection:\n// Inside worker boot after Prisma/DB connects:\n// process.send?.('ready');\n// Output: PM2 waits for 'ready' before switching traffic during `pm2 reload vinix-api`\n\nExample 2 — Preventing Fork Bomb on Repeated Crash:\n// If worker crashes within 1s of boot repeatedly, log alert and back off respawn timer.\n\nExample 3 — Capping Workers via WEB_CONCURRENCY:\n// WEB_CONCURRENCY=2 node cluster-server.mjs\n// Output: Primary spawns exactly 2 workers regardless of host core count.",
      practicalDemo:
        "1. Write the `node:cluster` server above capping workers with `WEB_CONCURRENCY ?? 2` and print `process.pid` in each HTTP response.\n2. Hit `http://localhost:4000` multiple times and observe responses alternating across worker PIDs.\n3. Add an intentional `/crash` route that calls `process.exit(1)` inside one worker and confirm the primary automatically forks a healthy replacement.\n4. Draft a clean `ecosystem.config.cjs` configuring `exec_mode: 'cluster'`, `wait_ready: true`, and `max_memory_restart: '512M'`.",
      realWorldUseCases:
        "VPS and bare-metal Node deployments on Contabo, DigitalOcean, or AWS EC2 run PM2 cluster mode across all vCPUs with `pm2 reload` for zero-downtime releases, while multi-worker APIs store JWT refresh tokens and rate limits in PostgreSQL/Redis.",
      summary:
        "Scale Node.js across CPU cores using `node:cluster` or PM2 cluster mode, cap worker counts via `WEB_CONCURRENCY`, keep workers stateless (no in-memory sessions), and coordinate zero-downtime reloads with readiness and `SIGTERM` signals.",
    },

    "Production Health Checks and Graceful Shutdown": {
      introduction:
        "Starting a server with `app.listen(4000)` is easy; shutting it down cleanly during a rolling deployment without dropping active checkout requests or leaving orphaned database locks is what separates toy scripts from production systems. When Docker, Kubernetes, or PM2 deploys a new release, it sends **`SIGTERM`** and waits a brief grace period (often 10–30 seconds) before force-killing the process with uncatchable `SIGKILL`.\n\nPairing distinct **liveness (`/healthz`)** and **readiness (`/readyz`)** probes with a **graceful shutdown coordinator** ensures load balancers stop routing new traffic immediately, in-flight HTTP requests finish normally, database pools close cleanly, and fatal crashes (`unhandledRejection` / `uncaughtException`) log structured diagnostics before exiting.",
      explanation:
        "### How It Works\n- **Liveness (`/healthz`) vs Readiness (`/readyz`):**\n  - `/healthz` returns `200` quickly as long as the Event Loop is alive (never check external DBs here, or a brief DB hiccup causes Kubernetes to reboot healthy pods in a cascade!).\n  - `/readyz` flips to `503 Service Unavailable` as soon as `isShuttingDown` becomes `true` *or* if the database connectivity check (`SELECT 1`) fails—telling load balancers to drain traffic elsewhere.\n- **Graceful Shutdown Sequence:**\n  1. Flip `isShuttingDown = true` so `/readyz` fails immediately and new keep-alive requests receive `Connection: close`.\n  2. Call `server.close(async () => ...)` to stop accepting new TCP connections while allowing active in-flight requests to finish.\n  3. Inside the close callback, close PostgreSQL/Prisma pools (`await prisma.$disconnect()`), flush logger buffers, and call `process.exit(0)`.\n  4. Start an `.unref()`ed **hard timeout** (e.g., `10_000ms`) forcing `process.exit(1)` if a stuck keep-alive socket refuses to close.\n- **Fatal Error Guards:** Handle `unhandledRejection` and `uncaughtException` by logging the error cleanly and triggering shutdown—never swallow `uncaughtException` and keep serving in a corrupted heap state.\n\n### Key Comparison / Rules\n- **HTTP Keep-Alive Socket Trap:** Browsers and load balancers keep idle TCP sockets open for 5–60 seconds; `server.close()` waits for idle keep-alive sockets unless you call `server.closeIdleConnections()` (Node 18.2+)!\n- **Idempotent Shutdown Guard:** Pressing `Ctrl+C` twice or receiving both `SIGINT` and `SIGTERM` must run shutdown logic *only once* (`if (isShuttingDown) return;`).\n\n### Common Mistakes & Fixes\n- **Calling `process.exit(0)` immediately inside `process.on('SIGTERM')`:** Abruptly severs active `POST /orders` responses mid-flight! Always drain via `server.close()` first.\n- **Running slow `SELECT 1` queries inside `/healthz` liveness:** Causes false pod restarts during brief DB failovers. Keep `/healthz` ultra-light and put DB checks in `/readyz`.\n- **Forgetting `.unref()` on the force-exit timer:** Keeps the Node process hanging for 10 full seconds even after everything closed cleanly in 20ms!",
      concepts: [
        {
          term: "Liveness (/healthz) vs Readiness (/readyz)",
          detail: "Liveness verifies the runtime Event Loop is responsive (`200`), while Readiness checks downstream dependencies like the database and shutdown state (`503` when draining) to control load-balancer routing.",
        },
        {
          term: "Connection Draining (server.close)",
          detail: "Stops listening for new TCP connections while letting active in-flight HTTP requests complete normally before invoking the teardown callback.",
        },
        {
          term: "closeIdleConnections() & Keep-Alive",
          detail: "Closes idle HTTP keep-alive sockets immediately during shutdown (Node 18.2+) so `server.close()` completes in milliseconds instead of waiting for keep-alive timeouts.",
        },
        {
          term: "Bounded Shutdown Timeout (.unref)",
          detail: "A safety timer (`setTimeout(..., 10000).unref()`) that forces process exit if an external resource hangs, without preventing earlier clean exit when draining finishes quickly.",
        },
        {
          term: "Unhandled Error Shutdown",
          detail: "Capturing `uncaughtException` and `unhandledRejection` to emit structured fatal logs and initiate graceful drain before exiting with non-zero code `1`.",
        },
      ],
      syntaxBlocks: [
        `// Production Liveness/Readiness Endpoints + Graceful Shutdown Coordinator\nimport http from "node:http";\n\nlet isShuttingDown = false;\nasync function checkDatabase() { return true; /* e.g., await prisma.$queryRaw\`SELECT 1\` */ }\n\nconst server = http.createServer(async (req, res) => {\n  if (req.url === "/healthz") {\n    res.writeHead(200, { "Content-Type": "application/json" });\n    return res.end(JSON.stringify({ status: "alive", uptimeSec: Math.floor(process.uptime()) }));\n  }\n  if (req.url === "/readyz") {\n    const dbOk = !isShuttingDown && (await checkDatabase().catch(() => false));\n    res.writeHead(dbOk ? 200 : 503, { "Content-Type": "application/json" });\n    return res.end(JSON.stringify({ ready: dbOk }));\n  }\n  res.writeHead(200, { Connection: isShuttingDown ? "close" : "keep-alive" });\n  res.end("OK");\n});`,
        `// Idempotent SIGTERM / SIGINT Draining with Force Timeout & DB Cleanup\nasync function shutdown(signal, exitCode = 0) {\n  if (isShuttingDown) return;\n  isShuttingDown = true;\n  console.log(JSON.stringify({ event: "shutdown_started", signal }));\n\n  const forceTimer = setTimeout(() => {\n    console.error(JSON.stringify({ event: "shutdown_forced_timeout" }));\n    process.exit(1);\n  }, 10_000);\n  forceTimer.unref(); // Allows process to exit immediately once clean drain finishes\n\n  server.close(async (err) => {\n    if (err) console.error("Server close error:", err);\n    // await dbPool.end();\n    console.log(JSON.stringify({ event: "shutdown_complete" }));\n    process.exit(exitCode);\n  });\n  server.closeIdleConnections?.(); // Drops idle keep-alive sockets immediately\n}\n\nprocess.on("SIGTERM", () => shutdown("SIGTERM", 0));\nprocess.on("SIGINT", () => shutdown("SIGINT", 0));\nprocess.on("unhandledRejection", (reason) => { console.error(reason); shutdown("unhandledRejection", 1); });`,
      ],
      examples:
        "Example 1 — Observing Readiness Flip During Shutdown:\n// Normal: GET /readyz -> 200 { \"ready\": true }\n// After SIGTERM while a 2s upload finishes: GET /readyz -> 503 { \"ready\": false }\n// Output: Load balancer stops sending new requests while active upload succeeds!\n\nExample 2 — Fast Exit Thanks to .unref():\n// Idle connections closed via server.closeIdleConnections()\n// Output: Process exits in ~4ms instead of hanging 10,000ms for forceTimer\n\nExample 3 — Preventing Double-Shutdown Race:\n// User taps Ctrl+C twice rapidly -> second SIGINT hits `if (isShuttingDown) return;`",
      practicalDemo:
        "1. Create a Node HTTP server implementing `/healthz`, `/readyz`, and a slow `/slow-task` endpoint that takes 3 seconds before replying.\n2. Wire the `shutdown(signal)` coordinator handling `SIGINT` and `SIGTERM` with `server.closeIdleConnections()` and a 10s `.unref()` force timer.\n3. Trigger `/slow-task` in one terminal, send `SIGINT` (`Ctrl+C`) in the server terminal 1 second later, and confirm `/slow-task` completes with `200 OK` before the server logs `shutdown_complete` and exits.\n4. Probe `/readyz` during those remaining 2 seconds to observe the immediate `503` status.",
      realWorldUseCases:
        "Every containerized Node/Express/Fastify service behind Nginx, AWS ALB, or Kubernetes relies on `/healthz` + `/readyz` probes and `SIGTERM` connection draining to achieve zero-error rolling deployments during peak user traffic.",
      summary:
        "Separate lightweight `/healthz` liveness from dependency-aware `/readyz` readiness probes, drain active requests via `server.close()` + `server.closeIdleConnections()` on `SIGTERM`/`SIGINT`, close DB pools cleanly, and guard against hangs with an `.unref()`ed force-exit timeout.",
    },
  },
};
