import { EXPAND_HTML_MODULES } from "./content/expand-html";
import { EXPAND_CSS_MODULES } from "./content/expand-css";
import { EXPAND_JAVA_MODULES } from "./content/expand-java";
import { EXPAND_PYTHON_MODULES, EXPAND_AI_MODULES } from "./content/expand-python-ai";
import {
  EXPAND_JS_MODULES,
  EXPAND_REACT_MODULES,
  EXPAND_NODE_MODULES,
} from "./content/expand-js-react-node";
import { EXPAND_C_MODULES, EXPAND_CPP_MODULES } from "./content/expand-c-cpp";

export interface TopicSpec {
  title: string;
  subtopics: string;
}

export interface CourseCurriculumSpec {
  title: string;
  slug: string;
  category: string;
  thumbnail?: string;
  description: string;
  modules: {
    title: string;
    description: string;
    topics: TopicSpec[];
  }[];
  codeForTopic: (topicTitle: string, subtopics: string) => string;
}

export const VINIX_CURRICULUM: CourseCurriculumSpec[] = [
  {
    title: "HTML",
    slug: "html",
    category: "Web Frontend",
    description:
      "Complete mastery of HyperText Markup Language (HTML5) across 18 comprehensive lessons: browser rendering, document metadata, text semantics, media, tables, form validation, semantic landmarks, SVG/Canvas, accessibility (ARIA), technical SEO, and a Portfolio project.",
    modules: [
      {
        title: "Module 1: HTML5 Foundations, Metadata, Text & Media",
        description: "Browser parsing, DOCTYPE document anatomy, headings/paragraphs, inline text semantics, hyperlinks, and responsive media.",
        topics: [
          { title: "Introduction", subtopics: "What is HTML?, Browser Parsing, HTML5 Evolution, Tags vs Elements" },
          { title: "HTML Document Structure", subtopics: "DOCTYPE, html lang, head Metadata, Viewport, Title, Body" },
          { title: "Basic Elements", subtopics: "Headings h1-h6, Paragraphs, Line Breaks, hr, Block vs Inline" },
          { title: "Text Formatting", subtopics: "strong vs b, em vs i, mark, small, sub, sup, code, pre" },
          { title: "Hyperlinks and Navigation", subtopics: "Anchor href, Relative vs Absolute URLs, target=_blank, noopener, Anchor IDs" },
          { title: "Images and Media Elements", subtopics: "img alt & width/height, figure & figcaption, picture srcset, audio & video" },
        ],
      },
      {
        title: "Module 2: Lists, Tables, Interactive Forms & Semantics",
        description: "Nested lists, accessible tables, two-part interactive forms, HTML5 native validation, and semantic page landmarks.",
        topics: [
          { title: "HTML Lists", subtopics: "Ordered Lists ol, Unordered Lists ul, Nested Menus, Description Lists dl/dt/dd" },
          { title: "HTML Tables", subtopics: "thead tbody tfoot, th scope, colspan & rowspan, caption" },
          { title: "Forms Part 1: Inputs & Labels", subtopics: "form action/method, input types, Explicit label for, radio & checkbox groups" },
          { title: "Forms Part 2: Select, Textarea & Fieldsets", subtopics: "select optgroup, textarea, datalist, fieldset & legend, button types" },
          { title: "HTML5 Form Validation", subtopics: "required, pattern regex, min/max/minlength, step, novalidate & UX" },
          { title: "Semantic HTML", subtopics: "header, nav, main, section, article, aside, footer, time" },
        ],
      },
      {
        title: "Module 3: Advanced HTML5, Graphics, A11y, SEO & Capstone",
        description: "Embeds, HTML entities, custom data attributes, SVG/Canvas graphics, WCAG accessibility, technical SEO, and Personal Portfolio mini project.",
        topics: [
          { title: "Iframes, Entities & Embeds", subtopics: "iframe sandbox & loading=lazy, HTML Entities, UTF-8 Character Encoding" },
          { title: "HTML5 APIs & Data Attributes", subtopics: "data-* Attributes, details & summary, dialog Modal, progress & meter" },
          { title: "SVG and Canvas Basics", subtopics: "Inline Vector SVG viewBox/path, HTML5 Canvas 2D Context, Choosing SVG vs Canvas" },
          { title: "Web Accessibility (A11y)", subtopics: "WCAG Alt Text, Keyboard Navigation, Tabindex, ARIA Roles & Live Regions" },
          { title: "Technical SEO Basics", subtopics: "Meta Description, Canonical Links, Open Graph Tags, Heading Structure" },
          { title: "Mini Project: Personal Portfolio Website", subtopics: "Multi-Section Semantic Portfolio, Skills Table, Project Cards & Form" },
        ],
      },
    ],
    codeForTopic: (t, s) =>
      `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <title>${t} — VINIX HTML</title>\n</head>\n<body>\n  <main>\n    <h1>${t}</h1>\n    <p>${s}</p>\n  </main>\n</body>\n</html>`,
  },
  {
    title: "CSS",
    slug: "css",
    category: "Web Frontend",
    description:
      "Complete Cascading Style Sheets (CSS3) mastery across 18 lessons: cascade/specificity, advanced selectors, colors & gradients, typography, Box Model, units, positioning, Flexbox, CSS Grid, responsive queries, variables, transitions, animations, and a Responsive Landing Page.",
    modules: [
      {
        title: "Module 1: CSS Cascade, Selectors, Colors & Typography",
        description: "Cascade and specificity rules, simple & relational selectors, color spaces, layered backgrounds, and readable typography.",
        topics: [
          { title: "Introduction", subtopics: "CSS Cascade, Specificity Math, Inline vs Internal vs External Stylesheets" },
          { title: "Selectors", subtopics: "Type, Class, ID, Universal, Attribute Selectors, Specificity Collisions" },
          { title: "Combinators and Pseudo-Classes", subtopics: "Child >, Adjacent +, Sibling ~, :hover, :focus-visible, :nth-child, ::before" },
          { title: "Colors and Gradients", subtopics: "HEX, RGB/RGBA, HSL/HSLA, Opacity, Linear & Radial Gradients, WCAG Contrast" },
          { title: "Backgrounds and Borders", subtopics: "background-size cover, background-position, border-radius, box-shadow layers" },
          { title: "Text Styling and Web Fonts", subtopics: "Font Fallback Stacks, font-weight, line-height, letter-spacing, ellipsis" },
        ],
      },
      {
        title: "Module 2: Box Model, Sizing, Positioning, Flexbox & Grid",
        description: "Box Model mechanics, responsive units, document flow, z-index stacking, 1D Flexbox alignment, and 2D CSS Grid systems.",
        topics: [
          { title: "Box Model", subtopics: "Content, Padding, Border, Margin, Margin Collapse, box-sizing: border-box" },
          { title: "Units and Sizing", subtopics: "px vs em vs rem, %, vw/vh/dvh, min-width/max-width, Fluid clamp()" },
          { title: "Layout and Positioning", subtopics: "display block/inline/inline-block, static, relative, absolute, fixed, sticky" },
          { title: "Z-Index, Overflow and Stacking", subtopics: "Stacking Contexts, z-index Layering, overflow hidden/auto, scrollbars" },
          { title: "Flexbox", subtopics: "flex-direction, justify-content, align-items, gap, flex-wrap, flex grow/shrink" },
          { title: "CSS Grid", subtopics: "fr Units, repeat(auto-fit, minmax()), grid-column span, grid-template-areas" },
        ],
      },
      {
        title: "Module 3: Responsive Engineering, Variables, Motion & Capstone",
        description: "Mobile-first media queries, custom properties dark theming, transitions, keyframes, scalable CSS architecture, and Landing Page project.",
        topics: [
          { title: "Responsive Design", subtopics: "Mobile-First @media (min-width), Fluid Images, Container Queries Overview" },
          { title: "CSS Variables and Theming", subtopics: ":root Custom Properties, var() Fallbacks, Light/Dark Mode Switching" },
          { title: "Transitions and Transforms", subtopics: "transition timing-function, translate, scale, rotate, GPU 60fps Rules" },
          { title: "Keyframe Animations", subtopics: "@keyframes percentages, animation duration/delay/iteration, prefers-reduced-motion" },
          { title: "Modern CSS Architecture & Shadows", subtopics: "BEM Naming, Focus-Visible Rings, Backdrop-Filter Glassmorphism, Filters" },
          { title: "Mini Project: Responsive Landing Page", subtopics: "Sticky Navbar, 2-Column Hero, Auto-Fit Feature Grid, Gradient CTA & Footer" },
        ],
      },
    ],
    codeForTopic: (t, s) => `/* ${t}: ${s} */\n*, *::before, *::after { box-sizing: border-box; }\n.vinix-box { padding: 1.5rem; border-radius: 12px; }`,
  },
  {
    title: "JavaScript",
    slug: "javascript",
    category: "Web Frontend",
    description:
      "Deep Modern JavaScript (ES6+) engineering across 18 lessons: variables & TDZ, types & coercion, operators, conditionals, loops, functions, closures/scope, arrays, higher-order methods, objects, DOM events, async/await, and a To-Do project.",
    modules: [
      {
        title: "Module 1: JavaScript Foundations, Types, Operators & Control",
        description: "Runtime execution, var/let/const, primitive vs reference types, strict operators, conditionals, and loops.",
        topics: [
          { title: "Introduction", subtopics: "JS Engine (V8), script defer, Console Debugging, Statements vs Expressions" },
          { title: "Variables", subtopics: "const vs let vs var, Block Scope, Hoisting, Temporal Dead Zone (TDZ)" },
          { title: "Data Types", subtopics: "7 Primitives vs Objects, typeof Quirks, Truthy/Falsy, Explicit Type Conversion" },
          { title: "Operators", subtopics: "Strict === vs ==, Short-Circuit &&/||, Ternary ?:, Optional Chaining ?., Nullish ??" },
          { title: "Control Statements", subtopics: "if/else if ladders, Early Guard Clauses, switch/case break, Pattern Dispatch" },
          { title: "Loops", subtopics: "for, while, do-while, for...of vs for...in, break, continue, Nested Loops" },
        ],
      },
      {
        title: "Module 2: Functions, Closures, Data Structures & Built-ins",
        description: "Functions, arrow syntax, lexical closures, array methods, functional pipelines, object modeling, and String/Date/Math helpers.",
        topics: [
          { title: "Functions", subtopics: "Declarations vs Expressions, Arrow Functions, Default & Rest Parameters, Callbacks" },
          { title: "Scope, Closures and Hoisting", subtopics: "Global/Function/Block Scope, Scope Chain, Private State Closures, Factory Functions" },
          { title: "Arrays", subtopics: "Indexing, Mutating push/pop/splice vs Immutable slice/concat, Spread & Destructuring" },
          { title: "Array Higher-Order Methods", subtopics: "map, filter, find, some, every, reduce, Non-Mutating Sort Pipelines" },
          { title: "Objects", subtopics: "Dot vs Bracket Notation, Methods & this, Object.keys/values/entries, Deep vs Shallow Copy" },
          { title: "Strings, Dates and Math", subtopics: "Template Literals, trim/split/replaceAll/includes, Date/Intl Formatting, Math Helpers" },
        ],
      },
      {
        title: "Module 3: DOM Engineering, Async JS, ES Modules & Capstone",
        description: "XSS-safe DOM manipulation, event delegation, JSON/localStorage, Promises/async-await, Event Loop/modules, and To-Do App project.",
        topics: [
          { title: "DOM", subtopics: "querySelector, textContent vs innerHTML (XSS Safety), classList, createElement" },
          { title: "Events and Delegation", subtopics: "addEventListener, preventDefault, Bubbling vs Capturing, Parent Event Delegation" },
          { title: "Web Storage and JSON", subtopics: "JSON.stringify & JSON.parse, localStorage vs sessionStorage, Safe Try/Catch Parsing" },
          { title: "Promises and Async Await", subtopics: "Promise States, fetch() + res.ok Checks, async/await Try/Catch, Promise.all" },
          { title: "Advanced JavaScript", subtopics: "Event Loop Microtasks vs Macrotasks, Debounce/Throttle, ES Modules export/import" },
          { title: "Mini Project: Interactive To-Do Application", subtopics: "State-Driven Task List, localStorage Persistence, Filters & Event Delegation" },
        ],
      },
    ],
    codeForTopic: (t, s) => `// ${t}: ${s}\nconst topic = "${t}";\nconsole.log(\`VINIX JS: \${topic}\`);`,
  },
  {
    title: "React.js",
    slug: "reactjs",
    category: "Web Frontend",
    description:
      "Production React.js engineering across 18 lessons: Virtual DOM, Vite tooling, JSX rules, component composition, props, state immutability, events, controlled forms, hooks, custom hooks, routing, API fetching, global context, optimization, and a Student Dashboard.",
    modules: [
      {
        title: "Module 1: React Architecture, JSX, Components & Props",
        description: "Declarative rendering, Vite setup, JSX syntax rules, composable components, props & callbacks, and list/conditional UI.",
        topics: [
          { title: "Introduction", subtopics: "Declarative vs Imperative UI, Virtual DOM Reconciliation, One-Way Data Flow" },
          { title: "Environment Setup", subtopics: "Vite Scaffolding, Project Structure, StrictMode, Environment Variables VITE_*" },
          { title: "JSX", subtopics: "Expression Braces {}, className/htmlFor, Fragments <>, Inline Style Objects" },
          { title: "Components", subtopics: "PascalCase Rules, Pure Functions, Splitting UI, Composition via {children}" },
          { title: "Props", subtopics: "Read-Only Props, Destructuring Defaults, Callback Props (Child to Parent), Spreading" },
          { title: "Conditional Rendering and Lists", subtopics: "Ternary & Logical Guards (Avoid 0 &&), Array .map(), Stable key Requirements" },
        ],
      },
      {
        title: "Module 2: State, Events, Controlled Forms & React Hooks",
        description: "useState immutability, functional updates, synthetic events, form validation, useEffect lifecycle, custom hooks, and component styling.",
        topics: [
          { title: "State", subtopics: "useState Snapshot, Functional Updaters (prev => ...), Immutable Arrays/Objects, Lifting State" },
          { title: "Events", subtopics: "Handler References vs Calls, SyntheticEvent, e.stopPropagation, Keyboard Handlers" },
          { title: "Controlled Forms and Validation", subtopics: "Controlled Inputs, Multi-Field Handlers, Inline Error Messages, Submit Disabled States" },
          { title: "Hooks", subtopics: "Rules of Hooks, useEffect Dependency Array, Timers & AbortController Cleanup" },
          { title: "useRef, useMemo and Custom Hooks", subtopics: "DOM Refs & Persistent Values, Derived Data, Reusable useLocalStorage/useDebounce Hooks" },
          { title: "Styling Patterns in React", subtopics: "Tailwind Utility Classes, CSS Modules, Dynamic Conditional Classes, Dark Mode" },
        ],
      },
      {
        title: "Module 3: Routing, APIs, Global Context, Speed & Dashboard",
        description: "React Router SPA navigation, fetch/Axios integration, Context + useReducer, error boundaries, render performance, and Student Dashboard.",
        topics: [
          { title: "Routing", subtopics: "BrowserRouter, Routes/Route, Dynamic useParams, Link/NavLink, ProtectedRoute Auth" },
          { title: "API Integration", subtopics: "Loading/Error/Success States, credentials: include, POST Mutations, Retry Patterns" },
          { title: "State Management", subtopics: "Context API (createContext/useContext), useReducer Actions, Avoiding Prop Drilling" },
          { title: "Error Boundaries and Loading States", subtopics: "Graceful Skeleton Loaders, Empty States, Fallback Error UI & Recovery" },
          { title: "Performance Optimization", subtopics: "React.memo, useCallback, Code Splitting React.lazy/Suspense, Derived State Discipline" },
          { title: "Mini Project: Student Management Dashboard", subtopics: "Search Filter, Add/Delete CRUD, Derived Avg KPI Cards & Tab Navigation" },
        ],
      },
    ],
    codeForTopic: (t, s) => `// ${t}: ${s}\nexport function Demo() {\n  return <h2>${t}</h2>;\n}`,
  },
  {
    title: "MongoDB",
    slug: "mongodb",
    category: "Database",
    description:
      "End-to-end MongoDB NoSQL mastery across 18 lessons: document architecture, Atlas/mongosh setup, BSON schema validation, full CRUD, bulk writes, query & array operators, projections, pagination, aggregation pipelines, relationships, indexing, and Student Records project.",
    modules: [
      {
        title: "Module 1: Document Model, Setup, Collections & BSON Schemas",
        description: "NoSQL fundamentals, Atlas & Compass setup, lazy DB/collection creation, BSON types, and JSON schema validation.",
        topics: [
          { title: "Introduction", subtopics: "Document Model vs Tables, JSON vs BSON, Horizontal Sharding & Use Cases" },
          { title: "Environment Setup", subtopics: "MongoDB Atlas, mongosh CLI, Compass GUI, Connection Pooling & .env URIs" },
          { title: "Database", subtopics: "use db Lazy Creation, show dbs, db.stats(), Isolated Environments & dropDatabase" },
          { title: "Collections", subtopics: "Implicit vs createCollection, Capped Rolling Logs, Renaming & Dropping" },
          { title: "Documents", subtopics: "Mandatory _id ObjectId, 16MB Limit, Nested Objects & Dot-Notation Queries" },
          { title: "BSON Types and Schema Validation", subtopics: "ObjectId, ISODate, Decimal128, $jsonSchema Required Fields & Type Enforcement" },
        ],
      },
      {
        title: "Module 2: CRUD Mastery, Operators, Projections & Pagination",
        description: "Full CRUD writes, bulk operations/upserts, query/array operators, secure field projections, and scalable cursor pagination.",
        topics: [
          { title: "CRUD Operations", subtopics: "insertOne/Many, findOne/find Cursors, Atomic $set/$inc/$push, Safe deleteOne/Many" },
          { title: "Bulk Writes and Upserts", subtopics: "updateOne { upsert: true }, $addToSet, bulkWrite Ordered vs Unordered Batches" },
          { title: "Query Operators", subtopics: "$gt/$gte/$lt/$in, Logical $or/$and/$not, $exists & Case-Insensitive $regex" },
          { title: "Array and Element Querying", subtopics: "Array Containment, $all, $size, $elemMatch for Multi-Field Subdocuments" },
          { title: "Projection and Sorting", subtopics: "Inclusion vs Exclusion Projection, Hiding Secrets, Multi-Field .sort({ score: -1 })" },
          { title: "Pagination Strategies", subtopics: "skip().limit() Offset Limits vs Keyset Cursor Pagination (_id > lastId)" },
        ],
      },
      {
        title: "Module 3: Aggregations, Modeling, Indexes, ACID & Capstone",
        description: "Aggregation reporting pipelines, embedding vs referencing, B-Tree/TTL indexing, multi-doc ACID transactions, and Student Records project.",
        topics: [
          { title: "Aggregation", subtopics: "$match Early Rule, $group Accumulators ($sum/$avg/$max), $sort & $project" },
          { title: "Advanced Aggregation Stages", subtopics: "$unwind Arrays, $lookup Left Joins, $facet Multi-Reports, $addFields" },
          { title: "Relationships", subtopics: "1:Few Embedding vs 1:Many/M:N Referencing, Mongoose .populate(), Snapshot Modeling" },
          { title: "Indexing and Query Performance", subtopics: "Single & Compound Indexes, Unique Constraints, .explain('executionStats') IXSCAN" },
          { title: "Advanced MongoDB", subtopics: "TTL Auto-Expiring Indexes, Text Search Indexes, Replica-Set ACID Transactions" },
          { title: "Mini Project: Student Records Management", subtopics: "Unique Email Index, Validated Collection, CRUD Queries & Domain Analytics" },
        ],
      },
    ],
    codeForTopic: (t, s) => `// ${t}: ${s}\ndb.students.find({ active: true }).sort({ score: -1 });`,
  },
  {
    title: "SQL",
    slug: "sql",
    category: "Database",
    description:
      "Comprehensive Relational SQL engineering (PostgreSQL / MySQL) across 18 lessons: RDBMS setup, typed schemas, DDL/DML, normalization (1NF-3NF), DQL filtering, scalar & aggregate functions, joins, set ops, subqueries, CTEs, constraints, window functions, and Student DB project.",
    modules: [
      {
        title: "Module 1: Relational Modeling, Setup, DDL, DML & Normalization",
        description: "ACID relational theory, Postgres/MySQL setup, exact data types, DDL tables, DML transactions, and database normalization.",
        topics: [
          { title: "Introduction", subtopics: "Relational Model, Primary/Foreign Keys, ACID Properties, DDL vs DML vs DQL" },
          { title: "Database Setup", subtopics: "PostgreSQL (5432) vs MySQL (3306), psql CLI, Schemas, Users & Least Privilege" },
          { title: "SQL Data Types and Schemas", subtopics: "SERIAL/INT, VARCHAR vs TEXT, NUMERIC Currency Safety, BOOLEAN, TIMESTAMPTZ" },
          { title: "DDL Commands", subtopics: "CREATE TABLE, ALTER TABLE ADD/RENAME, TRUNCATE vs DELETE vs DROP, IF EXISTS" },
          { title: "DML Commands", subtopics: "Multi-Row INSERT RETURNING, Targeted UPDATE/DELETE WHERE, ON CONFLICT Upsert" },
          { title: "Database Normalization", subtopics: "Eliminating Redundancy: 1NF Atomic Values, 2NF Partial Deps, 3NF Transitive Deps" },
        ],
      },
      {
        title: "Module 2: DQL Filtering, Functions, Grouping & Table Joins",
        description: "SQL logical execution order, boolean/NULL operators, scalar/CASE formatting, GROUP BY + HAVING, multi-table JOINs, and SET ops.",
        topics: [
          { title: "DQL Commands", subtopics: "SELECT Column Aliases, Execution Order (FROM->WHERE->SELECT), DISTINCT, LIMIT/OFFSET" },
          { title: "Operators", subtopics: "AND/OR Parentheses, BETWEEN, IN, LIKE/ILIKE Wildcards, IS NULL vs = NULL" },
          { title: "Scalar Functions and CASE", subtopics: "UPPER/TRIM, COALESCE Null Safety, DATE_TRUNC, Conditional CASE WHEN Logic" },
          { title: "Aggregate Functions and Grouping", subtopics: "COUNT(*) vs COUNT(col), SUM/AVG/MIN/MAX, GROUP BY & HAVING vs WHERE" },
          { title: "Joins", subtopics: "INNER JOIN, LEFT/RIGHT/FULL OUTER JOIN, Anti-Joins (IS NULL), SELF JOIN" },
          { title: "Set Operations (UNION, INTERSECT)", subtopics: "UNION vs UNION ALL Speed, INTERSECT Common Rows, EXCEPT Differences" },
        ],
      },
      {
        title: "Module 3: Subqueries, CTEs, Constraints, Window Analytics & Capstone",
        description: "Nested subqueries, readable WITH CTEs, table constraints, DENSE_RANK/OVER window functions, B-tree indexes, and Student DB project.",
        topics: [
          { title: "Subqueries", subtopics: "Scalar Subqueries, Correlated Subqueries, EXISTS vs IN Performance & Null Trap" },
          { title: "Common Table Expressions (CTEs)", subtopics: "WITH Named Steps, Chaining Multi-Stage Analytics, Recursive CTE Overview" },
          { title: "Constraints", subtopics: "PRIMARY KEY, FOREIGN KEY ON DELETE CASCADE/RESTRICT, UNIQUE, CHECK, DEFAULT" },
          { title: "Window Functions", subtopics: "ROW_NUMBER, RANK vs DENSE_RANK, PARTITION BY, Running SUM() OVER without Grouping" },
          { title: "Advanced SQL", subtopics: "B-Tree Indexing, EXPLAIN ANALYZE Tuning, Views, BEGIN/COMMIT/ROLLBACK Transactions" },
          { title: "Mini Project: Student Database Management", subtopics: "3-Table Constrained Schema, Joins, Domain Reports & Window Leaderboard" },
        ],
      },
    ],
    codeForTopic: (t, s) => `-- ${t}: ${s}\nSELECT s.name, c.title FROM enrollments e JOIN students s ON s.id = e.student_id JOIN courses c ON c.id = e.course_id;`,
  },
  {
    title: "Python",
    slug: "python",
    category: "Programming",
    description:
      "Complete Modern Python 3 programming across 18 lessons: venv setup, dynamic typing, Pythonic operators, match/case conditionals, enumerate/zip loops, functions, built-in data structures, comprehensions, strings, modules, full OOP, files, exceptions, decorators/generators, and Library System project.",
    modules: [
      {
        title: "Module 1: Python Core, Types, Operators & Control Flow",
        description: "Indentation & REPL, virtual environments, variable binding, Python operators, conditionals & match/case, and loop idioms.",
        topics: [
          { title: "Introduction", subtopics: "Interpreted Bytecode, 4-Space Indentation, REPL, Batteries-Included Standard Lib" },
          { title: "Environment and Virtual Environments", subtopics: "python -m venv .venv, pip install, requirements.txt, Clean VS Code Setup" },
          { title: "Variables", subtopics: "Dynamic Object References, int/float/str/bool/None, Unpacking, PEP 8 & Type Hints" },
          { title: "Operators", subtopics: "True / vs Floor // Division, Exponent **, Chained Comparisons, is None vs ==, in" },
          { title: "Conditional Statements", subtopics: "if/elif/else Order, Truthy/Falsy Empty Checks, Inline Ternary, match/case 3.10+" },
          { title: "Loops", subtopics: "for in Sequences, range(), enumerate(), zip(), while, break/continue & loop-else" },
        ],
      },
      {
        title: "Module 2: Functions, Containers, Comprehensions, Strings & OOP",
        description: "Safe default args & *args/**kwargs, list/tuple/dict/set mastery, comprehensions, string formatting, modules, and OOP classes.",
        topics: [
          { title: "Functions", subtopics: "Positional/Keyword Args, Mutable Default=None Fix, *args/**kwargs, lambda, Docstrings" },
          { title: "Data Structures", subtopics: "List Slicing, Immutable Tuple, Dict O(1) .get(), Set Deduplication & Set Algebra" },
          { title: "Comprehensions and Iterators", subtopics: "List/Dict/Set Comprehensions, Filtering Conditions, any()/all(), Sorted Keys" },
          { title: "Strings", subtopics: "Immutability, Slicing [::-1], strip/split/join O(n), f-String Format Specifiers" },
          { title: "Modules and Packages", subtopics: "import/from As, __name__ == '__main__', Package __init__.py, datetime/math/random" },
          { title: "OOP", subtopics: "class & __init__, Class vs Instance Attributes, @property Validation, __str__/__repr__" },
        ],
      },
      {
        title: "Module 3: Inheritance, Files, Exceptions, Advanced Python & Capstone",
        description: "Subclassing/super(), pathlib + with open JSON/CSV, specific exception hierarchies, decorators & generators, dataclasses, and Library System project.",
        topics: [
          { title: "Inheritance and Polymorphism", subtopics: "Subclassing, super().__init__, Method Overriding, Duck Typing & ABC Contracts" },
          { title: "File Handling", subtopics: "with open UTF-8 Context Managers, pathlib.Path, Streaming Lines, json & csv Modules" },
          { title: "Exception Handling", subtopics: "Specific try/except/else/finally, raise Validation Errors, Custom Exception Classes" },
          { title: "Decorators and Generators", subtopics: "@functools.wraps Decorators, @lru_cache, lazy yield Generators & O(1) RAM Streams" },
          { title: "Advanced Python", subtopics: "@dataclass Models, collections Counter/defaultdict, Type Annotations, Logging & Pytest" },
          { title: "Mini Project: Library Management System", subtopics: "OOP Book & Library Classes, Custom Exceptions, O(1) ISBN Dict & JSON Persistence" },
        ],
      },
    ],
    codeForTopic: (t, s) => `# ${t}: ${s}\ndef run_demo(name: str) -> str:\n    return f"Mastering ${t} in Python: {name}"`,
  },
  {
    title: "Java",
    slug: "java",
    category: "Programming",
    description:
      "Enterprise Java 17/21 LTS mastery across 18 lessons: JVM architecture, Maven/Gradle setup, primitives vs references, switch expressions, StringBuilder, arrays, overloaded methods, full OOP, inheritance, interfaces, exceptions, generics/records, collections, Streams, concurrency, and Banking System project.",
    modules: [
      {
        title: "Module 1: JVM Core, Fundamentals, Control Flow & Arrays",
        description: "JDK/JVM bytecode, packages & Maven, primitives & .equals(), modern switch & loops, String immutability, and 1D/2D arrays.",
        topics: [
          { title: "Introduction", subtopics: "JDK/JRE/JVM Architecture, Bytecode WORA, JIT Compiler & Automatic Garbage Collection" },
          { title: "Environment", subtopics: "LTS JDK 17/21, JAVA_HOME, Package Naming, Maven/Gradle Builds & JAR Packaging" },
          { title: "Fundamentals", subtopics: "8 Primitives, BigDecimal Money, Type Casting, String .equals() vs ==, Scanner" },
          { title: "Control Statements", subtopics: "Guard Clauses, Java 14+ Arrow switch Expressions, for, while, do-while, for-each" },
          { title: "Strings and StringBuilder", subtopics: "String Pool Immutability, substring/split/format, StringBuilder in Loops" },
          { title: "Arrays", subtopics: "Fixed Contiguous Allocation, Bounds Checks, 2D Matrices, java.util.Arrays Utilities" },
        ],
      },
      {
        title: "Module 2: Methods, Full OOP Architecture & Exception Safety",
        description: "Overloading/varargs, class encapsulation, constructors & static/final, inheritance/super, abstract classes/interfaces, and try-with-resources.",
        topics: [
          { title: "Methods", subtopics: "Overloading Rules, Strict Pass-by-Value References, Varargs int..., Base-Case Recursion" },
          { title: "OOP", subtopics: "Private Encapsulation, Getters/Setters, Domain Invariants, Package/Access Modifiers" },
          { title: "Constructors, Static and Final", subtopics: "Constructor Chaining this(), Static Shared Counters, Final Immutability Rules" },
          { title: "Inheritance", subtopics: "extends & super(), @Override Compiler Safety, Dynamic Dispatch & Composition" },
          { title: "Abstraction", subtopics: "Abstract Classes vs Multi-Implement Interfaces, default Methods, @FunctionalInterface" },
          { title: "Exception Handling", subtopics: "Checked vs Unchecked Exceptions, try-with-resources AutoCloseable, Custom Exceptions" },
        ],
      },
      {
        title: "Module 3: Generics, Collections, Streams, Concurrency & Capstone",
        description: "Type-safe generics & records, List/Set/Map mastery, NIO File I/O, Stream pipelines & Optional, ExecutorService threads, and Banking project.",
        topics: [
          { title: "Generics and Records", subtopics: "Generic Classes/Methods <T>, Wildcards, Java 17 Immutable record DTOs" },
          { title: "Collections", subtopics: "ArrayList vs LinkedList, HashSet/TreeSet, HashMap getOrDefault, equals/hashCode Contract" },
          { title: "File I/O and Serialization", subtopics: "java.nio.file Files & Path, BufferedReader/Writer with try-with-resources" },
          { title: "Streams and Lambda Expressions", subtopics: "Method References, filter/map/sorted Pipelines, Collectors.groupingBy, Optional<T>" },
          { title: "Advanced Java", subtopics: "ExecutorService Thread Pools, CompletableFuture, Virtual Threads & JUnit Basics" },
          { title: "Mini Project: Banking Management System", subtopics: "Account Hierarchy, HashMap Ledger, Custom Exceptions & Atomic Transfers" },
        ],
      },
    ],
    codeForTopic: (t, s) => `// ${t}: ${s}\npublic class Demo {\n    public static void main(String[] args) { System.out.println("${t}"); }\n}`,
  },
  {
    title: "C Programming",
    slug: "c-programming",
    category: "Programming",
    description:
      "Systems-level C Programming across 18 lessons: compilation pipeline, GCC/header guards, memory sizes & format specifiers, bitwise & short-circuit operators, loops, 1D/2D arrays, null-terminated strings, modular pointers, dynamic heap malloc/free, structs, unions/enums, file streams, and Student Mark Management.",
    modules: [
      {
        title: "Module 1: Compilation, Types, Operators & Control Flow",
        description: "Preprocess-compile-link pipeline, strict GCC setup, sizeof & scanf, bitwise/logical operators, switch/if, and C loops.",
        topics: [
          { title: "Introduction", subtopics: "Preprocess->Compile->Link, int main(void), Return Codes, Systems Performance" },
          { title: "Environment Setup", subtopics: "GCC/Clang -Wall -Wextra, Header .h Files & #ifndef Guards, -g & Sanitizers" },
          { title: "Variables", subtopics: "char/int/long/float/double, sizeof(), Initialization Safety, printf/scanf & Addresses" },
          { title: "Operators", subtopics: "Short-Circuit Guards, Pre/Post ++/--, Bitwise Masks (& | ^ << >>), Assignment Traps" },
          { title: "Control Statements", subtopics: "if (x == 5) vs (=) Bug, Nested Validation, switch/case Rules & default" },
          { title: "Loops", subtopics: "0-Based for Loops, while Sentinels, do-while; Menus, Nested Grids, break/continue" },
        ],
      },
      {
        title: "Module 2: Arrays, C-Strings, Functions & Pointer Mastery",
        description: "Pointer decay & array bounds, 2D row-major matrices, null-terminated char[] strings, stack frames & static, and raw pointers.",
        topics: [
          { title: "Arrays", subtopics: "Contiguous Memory, Zero Bounds Safety, Array-to-Pointer Decay, Passing Explicit Length" },
          { title: "Multidimensional Arrays and Matrices", subtopics: "2D Row-Major Storage, Nested Row/Col Summation, Passing Matrix Width to Functions" },
          { title: "Strings", subtopics: "Null Sentinel '\\0', Safe fgets() + Newline Strip, strcmp() == 0, snprintf() Overflow Defense" },
          { title: "Functions", subtopics: "Prototypes Above main(), Pass-by-Value vs Address Out-Params, Dangling Stack Return Guard" },
          { title: "Recursion and Storage Classes", subtopics: "Stack Frame Depth & Base Cases, auto vs static Locals, extern & File-Private static" },
          { title: "Pointers", subtopics: "Address & Dereference *, NULL Checks, Pointer Arithmetic (p + i), const Pointer Rules" },
        ],
      },
      {
        title: "Module 3: Heap Memory, Structs, Macros, Files & Capstone",
        description: "Heap malloc/calloc/realloc/free discipline, typedef structs, unions/enums, preprocessor macros, text/binary FILE streams, and Mark Manager.",
        topics: [
          { title: "Dynamic Memory Allocation", subtopics: "malloc, calloc, realloc, Paired free() + NULL Reset, Fixing Memory Leaks & Use-After-Free" },
          { title: "Structures", subtopics: "typedef struct, Dot . vs Arrow ->, Passing const Student*, Alignment Padding" },
          { title: "Unions and Enumerations", subtopics: "Shared-Memory union Sizing, Tagged Struct+Union Pattern, Clean enum Constants" },
          { title: "Preprocessor Macros and Headers", subtopics: "#define Constants vs Functions, Macro Parentheses Pitfalls, Conditional Compilation" },
          { title: "File Handling", subtopics: "fopen NULL Check, Text vs Binary rb/wb, fwrite/fread, Reading via fgets Instead of feof" },
          { title: "Mini Project: Student Mark Management", subtopics: "Struct Array, Pointer Grade Compute, Roll Search & Binary File Persistence" },
        ],
      },
    ],
    codeForTopic: (t, s) => `/* ${t}: ${s} */\n#include <stdio.h>\nint main(void) { printf("${t}\\n"); return 0; }`,
  },
  {
    title: "C++ Programming",
    slug: "cpp-programming",
    category: "Programming",
    description:
      "Modern C++17/20 software engineering across 18 lessons: zero-overhead abstractions, auto/constexpr/references, range-for/structured bindings, templates, vector/string/string_view, smart pointers & RAII, full OOP, virtual polymorphism, operator overloading, exceptions, STL containers/algorithms, fstream/filesystem, and Banking App.",
    modules: [
      {
        title: "Module 1: Modern C++ Core, Functions, Templates & Containers",
        description: "iostream & namespace discipline, auto/references/enum class, range-for loops, const T& functions, generic templates, and vector/string.",
        topics: [
          { title: "Introduction", subtopics: "Zero-Overhead Principle, std:: Namespace Discipline, Modern C++17 Compilation" },
          { title: "Fundamentals", subtopics: "auto, constexpr, References int&, Scoped enum class, std::ws Before getline" },
          { title: "Control Statements", subtopics: "Range-Based for (const auto&), C++17 if Initializers, Structured Bindings [k, v]" },
          { title: "Functions", subtopics: "Pass-by-Const-Reference const T&, Default Args, Overloading, Capturing Lambdas" },
          { title: "Templates and Generic Functions", subtopics: "template <typename T>, Class Templates, Compile-Time Type Safety & Concepts Intro" },
          { title: "Arrays and Strings", subtopics: "std::vector, std::array, std::string .find() != npos, C++17 std::string_view" },
        ],
      },
      {
        title: "Module 2: Memory Safety, Smart Pointers & Object-Oriented C++",
        description: "nullptr & pointer hygiene, RAII unique_ptr/shared_ptr, initializer lists & const correctness, public inheritance, virtual dispatch, and encapsulation.",
        topics: [
          { title: "Pointers", subtopics: "Type-Safe nullptr, Heap vs Stack Ownership, Avoiding Raw new/delete Bugs" },
          { title: "Smart Pointers and RAII", subtopics: "std::make_unique, std::move Ownership Transfer, shared_ptr & weak_ptr Cycle Safety" },
          { title: "OOP Fundamentals", subtopics: "Member Initializer Lists, Const Member Functions, Destructors & Rule of Zero" },
          { title: "Inheritance", subtopics: "Public Inheritance, Base Constructor Chaining, Object Slicing Prevention, virtual Destructor" },
          { title: "Polymorphism", subtopics: "Compile-Time vs virtual Vtable Dispatch, override Specifier, Pure Virtual = 0 Interfaces" },
          { title: "Encapsulation", subtopics: "Private State Invariants, Exception-Guarded Setters, Const Views, Access Control" },
        ],
      },
      {
        title: "Module 3: Operator Overloading, STL Mastery, Files & Capstone",
        description: "Overloading operators & friends, RAII exception safety, STL containers & algorithms, <fstream> + <filesystem>, and Banking Application.",
        topics: [
          { title: "Operator Overloading and Friends", subtopics: "operator== / +, friend ostream& operator<< Printing, Value-Type Semantics" },
          { title: "Exception Handling in C++", subtopics: "throw std::runtime_error, Catch by const&, RAII Stack Unwinding Guarantees" },
          { title: "STL", subtopics: "vector, deque, unordered_map O(1), map/set O(log n), priority_queue Heaps" },
          { title: "STL Algorithms and Iterators", subtopics: "Iterator Ranges [begin, end), std::sort Lambda, lower_bound, count_if, accumulate" },
          { title: "File Handling", subtopics: "RAII ifstream/ofstream, while(std::getline), istringstream Parsing, C++17 filesystem" },
          { title: "Mini Project: Banking Application", subtopics: "Polymorphic Account Classes, unique_ptr + HashMap Ledger & File Audit Log" },
        ],
      },
    ],
    codeForTopic: (t, s) => `// ${t}: ${s}\n#include <iostream>\nint main() { std::cout << "${t}\\n"; return 0; }`,
  },
  {
    title: "Node.js",
    slug: "nodejs",
    category: "Backend",
    description:
      "Production Node.js backend systems across 18 lessons: V8 + libuv architecture, LTS & package scripts, CommonJS vs ESM, built-in node: core modules, non-blocking fs/promises, binary buffers & streams, async patterns, Event Loop phases, EventEmitter, native HTTP servers, npm semver, PostgreSQL/Prisma, JWT auth, workers, validation/testing, and Student REST API.",
    modules: [
      {
        title: "Module 1: Node Runtime, Modules, Core APIs & Streams",
        description: "Non-blocking V8/libuv model, LTS/env setup, CommonJS vs ESM, OS/path/crypto modules, fs/promises, and low-RAM Buffers/Streams.",
        topics: [
          { title: "Introduction", subtopics: "V8 Engine + libuv Non-Blocking I/O, Process Globals, Ideal vs CPU-Heavy Workloads" },
          { title: "Environment Setup", subtopics: "Node LTS & nvm, package.json Scripts, node --watch & --env-file, .gitignore Rules" },
          { title: "Modules", subtopics: "CommonJS require/module.exports vs ESM import/export, Named Exports, Module Caching" },
          { title: "Core Modules", subtopics: "node:path OS Safety, node:os Metrics, node:url Parsing, node:crypto Secure Tokens" },
          { title: "File System", subtopics: "fs/promises Non-Blocking I/O, Recursive mkdir, Avoiding *Sync Loops in Servers" },
          { title: "Buffers and Streams", subtopics: "Binary Buffer Allocation, Readable/Writable Streams, pipeline() Backpressure Safety" },
        ],
      },
      {
        title: "Module 2: Event Loop, Async Patterns, Events, HTTP & npm",
        description: "Promises & concurrent Promise.all, Event Loop queues & timers, EventEmitter pub/sub, native node:http servers, npm versioning, and logging.",
        topics: [
          { title: "Asynchronous Programming", subtopics: "Callbacks to Promises, async/await Try/Catch, Promise.all vs Promise.allSettled" },
          { title: "Event Loop Deep Dive", subtopics: "Timers, Poll I/O, check (setImmediate), nextTick/Microtask Queues & Starvation Defense" },
          { title: "Events", subtopics: "EventEmitter .on/.once/.emit, Decoupled Domain Side Effects, Mandatory error Handler" },
          { title: "HTTP Server", subtopics: "http.createServer, Request Method/URL Routing, JSON Chunk Streaming & Status Codes" },
          { title: "npm Packages", subtopics: "Semver (^ vs ~), dependencies vs devDependencies, npm ci, npm audit Security Scans" },
          { title: "Environment Configuration and Logging", subtopics: "Boot-Time Env Validation, Structured JSON Logs, Graceful SIGTERM Handling" },
        ],
      },
      {
        title: "Module 3: Databases, Auth, Concurrency, Testing & REST Project",
        description: "SQL injection-safe pooled DBs, bcrypt + HttpOnly JWT auth, Worker Threads scaling, Node validation/security, automated testing, and REST API.",
        topics: [
          { title: "Database Integration", subtopics: "Parameterized SQL Queries, Shared Connection Pools, Prisma ORM & P2002 Conflicts" },
          { title: "Authentication", subtopics: "bcrypt Password Hashing, Signed JWT Payloads, HttpOnly Cookies & Auth Guards" },
          { title: "Child Processes and Worker Threads", subtopics: "Offloading Heavy CPU Tasks to worker_threads, execFile Safety vs Shell Injection" },
          { title: "API Security and Validation", subtopics: "Path Traversal Guards, Safe Input Parsing, Secret Hygiene & Timing-Safe Compares" },
          { title: "Testing and Debugging Node Apps", subtopics: "Built-in node:test Runner & assert, Inspecting Leaks & Breakpoint Debugging" },
          { title: "Mini Project: REST API for Student Management", subtopics: "Modular ESM Server, Full CRUD Routes, 409 Email Conflict & Async Persistence" },
        ],
      },
    ],
    codeForTopic: (t, s) => `// ${t}: ${s}\nimport http from "node:http";\nconsole.log("Node.js Topic: ${t}");`,
  },
  {
    title: "Express.js",
    slug: "expressjs",
    category: "Backend",
    description:
      "Production Express.js API engineering across 18 lessons: layered app/server architecture, graceful shutdown, modular routers, middleware pipelines, req/res patterns, RESTful contracts, Zod validation, Prisma transactions, JWT cookie auth, RBAC, file uploads, 4-arg error handling, OWASP security, caching, Supertest testing, Docker/PM2 deployment, and Registration API.",
    modules: [
      {
        title: "Module 1: Express Core, Server Setup, Routing & Middleware",
        description: "Express architecture, CORS/dotenv setup, static SPA & graceful shutdown, modular Routers, middleware composition, and req/res handling.",
        topics: [
          { title: "Introduction", subtopics: "Express Request Lifecycle, Unopinionated Architecture, API + Static SPA Serving" },
          { title: "Environment Setup", subtopics: "Separating app.ts from server.ts, cors({ credentials: true }), trust proxy & Layered Folders" },
          { title: "Server Creation", subtopics: "Dynamic PORT Binding, Route Order (/api Before SPA Fallback), Graceful SIGTERM Close" },
          { title: "Routing", subtopics: "express.Router() Modules, :params vs ?query Strings, Static Before Dynamic Rule" },
          { title: "Middleware", subtopics: "(req, res, next) Flow, Global vs Route Middleware, Short-Circuit Returns, Logger Factories" },
          { title: "Request and Response", subtopics: "JSON Body Limits, Semantic Status Codes (201/204/400/409), HttpOnly Cookies & Downloads" },
        ],
      },
      {
        title: "Module 2: REST APIs, Validation, Databases, Auth & Uploads",
        description: "REST conventions, Zod request validation, singleton DB & transactions, auth flows, RBAC guards, and safe Multer file uploads.",
        topics: [
          { title: "REST API", subtopics: "Plural Noun URIs, PUT vs PATCH, Idempotency, Paginated Response Envelopes" },
          { title: "Input Validation with Zod", subtopics: "Schema Validation Middleware, Type Coercion, Safe Field Stripping & 400 Error Formatting" },
          { title: "Database Integration", subtopics: "Singleton Prisma/Pool, $transaction Atomicity, N+1 Prevention & Safe Field Projections" },
          { title: "Authentication", subtopics: "Normalized Signup, bcrypt Hash Compare, HttpOnly JWT Cookies & /me Session Hydration" },
          { title: "Role-Based Authorization", subtopics: "requireAuth vs requireRole('ADMIN'), Resource Ownership Checks (401 vs 403)" },
          { title: "File Uploads and Static Assets", subtopics: "Multipart Upload Size/MIME Limits, Safe Filenames, Express Static Cache Headers" },
        ],
      },
      {
        title: "Module 3: Error Handling, Hardening, Testing, Deploy & Capstone",
        description: "Centralized 4-arg errors, Helmet & mass-assignment defense, rate limiting, automated route tests, PM2/Docker deploy, and Registration API.",
        topics: [
          { title: "Error Handling", subtopics: "4-Argument Error Middleware, Custom AppError Class, asyncHandler Wrapper, Safe Prod JSON" },
          { title: "Security", subtopics: "Helmet Security Headers, Origin Whitelists, Payload Caps & Mass-Assignment Prevention" },
          { title: "Rate Limiting and Caching", subtopics: "express-rate-limit Brute-Force Shield, Cache-Control Headers, ETag Responses" },
          { title: "API Testing with Supertest", subtopics: "Testing Express App Without Port Binding, Status & DB State Assertions, Auth Cookies" },
          { title: "Deployment", subtopics: "NODE_ENV=production Builds, PM2 Multi-Core Clustering, Multi-Stage Docker & Nginx TLS" },
          { title: "Mini Project: Complete Student Registration API", subtopics: "Zod Validation, bcrypt + JWT Cookie Auth, Error Handler & Protected Profile Route" },
        ],
      },
    ],
    codeForTopic: (t, s) => `// ${t}: ${s}\nimport express from "express";\nconst app = express();\napp.get("/api/health", (_q, res) => res.json({ ok: true }));`,
  },
  {
    title: "UI/UX Design",
    slug: "ui-ux-design",
    category: "Design",
    description:
      "End-to-end UI/UX Product Design across 18 lessons: human-centered UX vs UI, cognitive design laws & 8pt grids, qualitative/quantitative user research, personas & empathy maps, information architecture, journey/edge flows, grayscale wireframing, interactive prototyping, Figma frames & Auto Layout, typography, color contrast, responsive grids, micro-states, WCAG accessibility, usability testing, Design Systems, and Mobile E-commerce project.",
    modules: [
      {
        title: "Module 1: UX Strategy, Psychology, Research & Flows",
        description: "UI vs UX, Gestalt/Fitts/Hick design laws, user interviews, personas, site IA/card sorting, and conditional journey flows.",
        topics: [
          { title: "Introduction", subtopics: "UX Flow vs Visual UI, 5-Stage Design Thinking Loop, Affordances & Signifiers" },
          { title: "Design Principles", subtopics: "Visual Hierarchy, Gestalt Proximity/Similarity, Hick's & Fitts's Laws, 8pt Spacing Grids" },
          { title: "User Research", subtopics: "Qualitative Interviews vs Analytics, Non-Leading Questions, Avoiding Confirmation Bias" },
          { title: "Personas and Empathy Mapping", subtopics: "Synthesizing Says/Thinks/Does/Feels Maps, Evidence-Backed Goal/Frustration Personas" },
          { title: "Information Architecture", subtopics: "Open/Closed Card Sorting, Shallow Sitemaps, Clear Navigation Labeling" },
          { title: "User Journey", subtopics: "Emotional Journey Maps, Conditional Decision Flows, Error & Empty-State Paths" },
        ],
      },
      {
        title: "Module 2: Wireframing, Prototyping, Figma & Visual Craft",
        description: "Lo-fi/mid-fi wireframes with real copy, clickable prototyping, Figma basics, nested Auto Layout & variants, type scales, and color systems.",
        topics: [
          { title: "Wireframing", subtopics: "Grayscale Anti-Distraction Layouts, Real Copy Over Lorem Ipsum, Responsive Annotations" },
          { title: "Prototyping", subtopics: "Click Triggers, Overlay Modals, Component State Switches, Sticky Scroll & Smart Animate" },
          { title: "Figma Basics", subtopics: "Frames vs Groups, Constraints Pinning, Layer Naming & Dev Mode Inspection" },
          { title: "Auto Layout and Components", subtopics: "Hug vs Fill vs Fixed Rules, Nested Stacks, Main Components, Variants & Properties" },
          { title: "Typography", subtopics: "Modular Type Scales (1.25x), Inverted Heading/Body Line-Height, 65ch Measure, Tabular Nums" },
          { title: "Color Theory", subtopics: "60-30-10 Palette Ratio, HSL Ramp Shades, WCAG >=4.5:1 Contrast & Color-Blind Safety" },
        ],
      },
      {
        title: "Module 3: Responsive Craft, A11y, Testing, Systems & Capstone",
        description: "Multi-breakpoint 4/8/12 grids, interactive component states, WCAG accessibility, 5-user usability testing, semantic Design Systems, and E-commerce App.",
        topics: [
          { title: "Responsive Design", subtopics: "4/8/12 Column Grids, Mobile Thumb-Zone Ergonomics, Adapting Tables & Nav Drawers" },
          { title: "UI Micro-Interactions and States", subtopics: "Empty, Loading Skeleton, Hover, Focus, Disabled & Error States for Every Screen" },
          { title: "Accessibility in UI Design", subtopics: "WCAG AA Contrast, Screen Reader Order, >=44px Touch Targets, Clear Error Messaging" },
          { title: "Usability Testing", subtopics: "5-User Rule, Unbiased Task Prompts, Think-Aloud Observation & Severity Ratings 1-4" },
          { title: "Design Systems", subtopics: "W3C Design Tokens (Primitive->Semantic), Atomic Hierarchy, Figma-to-React Parity" },
          { title: "Mini Project: E-commerce Mobile App Design", subtopics: "4-Screen Mobile Flow, 390px Grid, Thumb-Zone Checkout & Design Token Spec" },
        ],
      },
    ],
    codeForTopic: (t, s) => `/* ${t}: ${s} */\n--space-unit: 8px;\n--min-tap-target: 44px;\n--wcag-contrast-aa: 4.5;`,
  },
  {
    title: "Artificial Intelligence (AI)",
    slug: "artificial-intelligence-ai",
    category: "AI & Data",
    description:
      "Modern Artificial Intelligence & ML engineering across 18 lessons: AI/ML/DL hierarchy, state spaces & Bayes' Theorem, BFS/DFS/A* search, adversarial Minimax, ML preprocessing without data leakage, Pandas/NumPy EDA, supervised regression & classification, unsupervised K-Means/PCA, evaluation/tuning, neural nets & backpropagation, deep CNNs/Transformers/Transfer Learning, NLP embeddings, computer vision & OpenCV, Generative AI/LLMs, RAG vector DBs, FastAPI/HF tools, and an AI Chatbot capstone.",
    modules: [
      {
        title: "Module 1: AI Foundations, Search, Probability & Data Pipelines",
        description: "Intelligent agents (PEAS), Bayesian uncertainty, graph search (BFS/DFS/A*), adversarial Minimax, leakage-free feature engineering, and NumPy/Pandas EDA.",
        topics: [
          { title: "Introduction", subtopics: "AI vs ML vs Deep Learning vs GenAI, Intelligent Agents (PEAS), Narrow AI & Ethics" },
          { title: "AI Fundamentals", subtopics: "State-Space Formulation, Environment Types, Propositional Logic, Bayes' Theorem Updates" },
          { title: "Search Algorithms", subtopics: "Uninformed BFS/DFS, Uniform-Cost Dijkstra, Informed A* Search f(n)=g(n)+h(n)" },
          { title: "Heuristics and Game Playing", subtopics: "Admissible vs Consistent Heuristics, Manhattan Distance, Minimax & Alpha-Beta Pruning" },
          { title: "Data Processing", subtopics: "Imputation, One-Hot vs Ordinal Encoding, StandardScaler & Zero-Leakage Pipelines" },
          { title: "Exploratory Data Analysis & NumPy", subtopics: "Vectorized NumPy Arrays, Pandas Grouping/Outliers, Correlation & Distribution Checks" },
        ],
      },
      {
        title: "Module 2: Machine Learning, Evaluation & Neural Deep Learning",
        description: "ML paradigms & overfitting, regression/classification algorithms, K-Means/PCA clustering, cross-validation/F1 metrics, neural nets, and deep architectures.",
        topics: [
          { title: "Machine Learning", subtopics: "Train/Val/Test Splits, Bias-Variance Tradeoff, Preventing Overfitting & Underfitting" },
          { title: "Supervised Regression and Classification", subtopics: "Linear/Ridge Regression, Logistic Regression, Decision Trees, Random Forest & Gradient Boosting" },
          { title: "Unsupervised Clustering and PCA", subtopics: "K-Means Centroids & Elbow Method, Hierarchical Clustering, PCA Dimensionality Reduction" },
          { title: "Model Evaluation and Hyperparameter Tuning", subtopics: "Confusion Matrix, Precision/Recall/F1/ROC-AUC, MSE/RMSE, K-Fold Cross-Validation & GridSearch" },
          { title: "Neural Networks", subtopics: "Weights & Bias, ReLU/Sigmoid/Softmax, MSE & Cross-Entropy Loss, Backprop & Adam Loop" },
          { title: "Deep Learning", subtopics: "CNNs, Transformers & Self-Attention, Skip Connections, Dropout & Transfer Learning" },
        ],
      },
      {
        title: "Module 3: NLP, Vision, LLMs, RAG, Serving & AI Chatbot",
        description: "Subword tokenization & semantic embeddings, OpenCV/IoU vision, LLMs & prompting, RAG vector retrieval, HuggingFace/FastAPI tools, and Chatbot project.",
        topics: [
          { title: "NLP", subtopics: "BPE Tokenization, TF-IDF vs Dense Embeddings, Cosine Similarity & HuggingFace Pipelines" },
          { title: "Computer Vision", subtopics: "Image Tensors (HWC), BGR vs RGB Fix, Classification/Detection/Segmentation & Box IoU" },
          { title: "Generative AI", subtopics: "LLM Context Windows, Temperature Sampling, System Prompts, Few-Shot & Structured JSON Tools" },
          { title: "RAG and Vector Databases", subtopics: "Chunking, Dense Indexing (HNSW/pgvector/Chroma), Top-K Grounding & Citation Prompts" },
          { title: "AI Tools", subtopics: "Hugging Face Hub, Singleton FastAPI Inference APIs, Pydantic Schemas & LLM Evals" },
          { title: "Mini Project: AI Chatbot Application", subtopics: "Threshold-Gated RAG Retriever, Bounded Multi-Turn History & Grounded Tutor Endpoint" },
        ],
      },
    ],
    codeForTopic: (t, s) => `# ${t}: ${s}\nimport math\ndef sigmoid(x: float) -> float:\n    return 1.0 / (1.0 + math.exp(-x))`,
  },
];

const EXPANDED_MODULES_BY_TITLE: Record<string, CourseCurriculumSpec["modules"]> = {
  HTML: EXPAND_HTML_MODULES,
  CSS: EXPAND_CSS_MODULES,
  JavaScript: EXPAND_JS_MODULES,
  "React.js": EXPAND_REACT_MODULES,
  Python: EXPAND_PYTHON_MODULES,
  Java: EXPAND_JAVA_MODULES,
  "C Programming": EXPAND_C_MODULES,
  "C++ Programming": EXPAND_CPP_MODULES,
  "Node.js": EXPAND_NODE_MODULES,
  "Artificial Intelligence (AI)": EXPAND_AI_MODULES,
};

for (const spec of VINIX_CURRICULUM) {
  const expanded = EXPANDED_MODULES_BY_TITLE[spec.title];
  if (expanded) {
    spec.modules = expanded;
    const totalChapters = expanded.reduce((acc, m) => acc + m.topics.length, 0);
    spec.description = spec.description.replace(
      /\b18\s+(comprehensive\s+)?(lessons|chapters|topics)\b/i,
      `${totalChapters} $1chapters`
    );
  }
}

export interface MCQSeed {
  difficulty: "BASIC" | "CONCEPTUAL" | "PRACTICAL" | "SCENARIO";
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

// Exact PDF Quiz Questions for HTML Introduction & CSS Box Model + topic-accurate generation for all others
export function buildTopicQuizQuestions(
  courseTitle: string,
  topicTitle: string,
  subtopics: string
): MCQSeed[] {
  if (courseTitle === "HTML" && topicTitle === "Introduction") {
    return [
      {
        difficulty: "BASIC",
        prompt: "What is HTML?",
        options: [
          "HyperText Markup Language, used to structure web pages",
          "A relational database management system",
          "A server-side operating system kernel",
          "A stylesheet language used only for animations",
        ],
        correctIndex: 0,
        explanation: "HTML stands for HyperText Markup Language. It structures web pages.",
      },
      {
        difficulty: "BASIC",
        prompt: "What is an HTML element?",
        options: [
          "An opening tag, content, and a closing tag",
          "A JavaScript background worker thread",
          "A SQL table primary key constraint",
          "A CSS linear gradient declaration",
        ],
        correctIndex: 0,
        explanation: "An HTML element consists of an opening tag, content, and closing tag.",
      },
      {
        difficulty: "CONCEPTUAL",
        prompt: "What is the purpose of <!DOCTYPE html>?",
        options: [
          "It tells the browser to use HTML5 standards mode",
          "It compiles TypeScript into machine code",
          "It encrypts form submissions automatically",
          "It imports external CSS files into the page",
        ],
        correctIndex: 0,
        explanation: "<!DOCTYPE html> tells the browser to render the document in HTML5 standards mode.",
      },
      {
        difficulty: "BASIC",
        prompt: "What is the use of the <body> tag?",
        options: [
          "It contains the visible webpage content",
          "It stores only hidden server-side environment variables",
          "It defines database connection strings",
          "It replaces the <html> root element",
        ],
        correctIndex: 0,
        explanation: "The <body> tag contains all visible webpage content rendered in the browser.",
      },
      {
        difficulty: "CONCEPTUAL",
        prompt: "What is the use of the <head> tag?",
        options: [
          "It contains metadata, the document title, and resource links",
          "It displays the main navigation footer",
          "It renders high-resolution hero images on screen",
          "It executes SQL queries directly",
        ],
        correctIndex: 0,
        explanation: "The <head> tag holds metadata, the <title>, and links to stylesheets or scripts.",
      },
    ];
  }

  if (courseTitle === "CSS" && topicTitle === "Box Model") {
    return [
      {
        difficulty: "BASIC",
        prompt: "What is the CSS Box Model?",
        options: [
          "It describes how elements are displayed using content, padding, border, and margin",
          "It is a JavaScript loop structure for arrays",
          "It is a database normalization technique",
          "It is an HTML audio streaming container",
        ],
        correctIndex: 0,
        explanation: "The CSS Box Model describes how elements are displayed using content, padding, border, and margin.",
      },
      {
        difficulty: "BASIC",
        prompt: "What is margin in the CSS Box Model?",
        options: [
          "Space outside an element's border",
          "Space inside an element between text and border",
          "The font weight of a heading",
          "The background color behind content",
        ],
        correctIndex: 0,
        explanation: "Margin creates space outside an element's border, separating it from neighboring elements.",
      },
      {
        difficulty: "BASIC",
        prompt: "What is padding in the CSS Box Model?",
        options: [
          "Space between the element's content and its border",
          "Space outside the border separating two cards",
          "The thickness of the outline stroke",
          "The z-index stacking order",
        ],
        correctIndex: 0,
        explanation: "Padding is the inner space between an element's content and its border.",
      },
      {
        difficulty: "BASIC",
        prompt: "What is border in the CSS Box Model?",
        options: [
          "The boundary line surrounding an element's padding and content",
          "The invisible overflow scroll bar",
          "The viewport width media query",
          "The CSS custom property prefix",
        ],
        correctIndex: 0,
        explanation: "The border is the visible or invisible boundary surrounding an element's padding and content.",
      },
      {
        difficulty: "PRACTICAL",
        prompt: "What does box-sizing: border-box control?",
        options: [
          "It controls how an element's total width and height include padding and border",
          "It converts block elements into inline spans",
          "It disables CSS transitions on hover",
          "It sets automatic flexbox wrapping",
        ],
        correctIndex: 0,
        explanation: "box-sizing controls how an element's total width and height are calculated; border-box includes padding and border.",
      },
    ];
  }

  const parts = subtopics.split(",").map((p) => p.trim());
  const p1 = parts[0] || topicTitle;
  const p2 = parts[1] || topicTitle;
  const p3 = parts[2] || topicTitle;

  return [
    {
      difficulty: "BASIC",
      prompt: `In ${courseTitle} (${topicTitle}), what is the primary role of ${p1}?`,
      options: [
        `To implement ${p1} cleanly and reliably as part of ${topicTitle}`,
        `To disable all runtime checks across the project`,
        `To replace version control and automated testing`,
        `To hardcode production secrets in client code`,
      ],
      correctIndex: 0,
      explanation: `${p1} is a core building block of ${topicTitle} in ${courseTitle}.`,
    },
    {
      difficulty: "CONCEPTUAL",
      prompt: `Why is ${p2} important when working with ${topicTitle} in ${courseTitle}?`,
      options: [
        `It ensures predictable behavior, readability, and clean structure in ${courseTitle}`,
        `It removes the need for any input validation`,
        `It forces every file to run synchronously without error handling`,
        `It prevents modular reuse across components`,
      ],
      correctIndex: 0,
      explanation: `Applying ${p2} properly keeps ${courseTitle} implementations clean, predictable, and maintainable.`,
    },
    {
      difficulty: "PRACTICAL",
      prompt: `When building a solution using ${topicTitle} (${subtopics}), what should you verify first?`,
      options: [
        `Verify syntax, edge-case inputs, and expected output for ${p1} and ${p2}`,
        `Delete all test cases before running the code`,
        `Ignore compiler or console warnings in production`,
        `Avoid structured naming conventions`,
      ],
      correctIndex: 0,
      explanation: `Testing edge-case inputs and verifying output ensures ${topicTitle} works reliably.`,
    },
    {
      difficulty: "CONCEPTUAL",
      prompt: `How does ${p3} complement ${p1} in ${courseTitle}?`,
      options: [
        `It extends ${topicTitle} capabilities for cleaner, more scalable ${courseTitle} workflows`,
        `It prevents the browser or runtime from parsing the file`,
        `It permanently disables debugging tools`,
        `It duplicates identical logic without parameters`,
      ],
      correctIndex: 0,
      explanation: `${p3} works alongside ${p1} to handle real-world requirements in ${courseTitle}.`,
    },
    {
      difficulty: "SCENARIO",
      prompt: `A team encounters unexpected output while implementing ${topicTitle} (${subtopics}) in ${courseTitle}. What is the best engineering step?`,
      options: [
        `Inspect the ${p1}/${p2} logic step-by-step, test edge cases, and fix the root cause`,
        `Ship the broken feature directly to production`,
        `Remove error handling so failures are hidden`,
        `Rewrite the entire project in an unrelated language`,
      ],
      correctIndex: 0,
      explanation: `Stepping through the ${topicTitle} logic and testing edge cases resolves the root cause safely.`,
    },
  ];
}

// Builds exactly 50 unique Module Exam questions per module:
// 10 BASIC, 15 CONCEPTUAL, 15 PRACTICAL, 10 SCENARIO — distributed across every topic in the module
export function buildModuleExamQuestions(
  courseTitle: string,
  moduleTopics: { id: string; title: string; subtopics: string }[]
): Array<MCQSeed & { topicId: string }> {
  const diffPool: Array<"BASIC" | "CONCEPTUAL" | "PRACTICAL" | "SCENARIO"> = [
    ...Array(10).fill("BASIC"),
    ...Array(15).fill("CONCEPTUAL"),
    ...Array(15).fill("PRACTICAL"),
    ...Array(10).fill("SCENARIO"),
  ];

  return diffPool.map((diff, idx) => {
    const t = moduleTopics[idx % moduleTopics.length];
    return {
      topicId: t.id,
      difficulty: diff,
      prompt: `[${courseTitle} • ${t.title} • ${diff} #${idx + 1}] Which best describes applying ${t.title} (${t.subtopics})?`,
      options: [
        `Using ${t.subtopics} with clean structure, validation, and ${courseTitle} best practices`,
        `Skipping validation and mixing unrelated global side effects`,
        `Ignoring ${t.title} standards and hardcoding static values`,
        `Disabling all error handling and logging in production`,
      ],
      correctIndex: 0,
      explanation: `In ${courseTitle}, mastering ${t.title} (${t.subtopics}) requires clean structure, validation, and testing.`,
    };
  });
}
