import type { RichTopicContent } from "./web-frontend";

export const EXPAND_CSS_MODULES: {
  title: string;
  description: string;
  topics: { title: string; subtopics: string }[];
}[] = [
  {
    title: "Module 1: CSS Cascade, Selectors, Colors & Typography",
    description:
      "Cascade resolution, specificity math, modern relational selectors, pseudo-elements, perceptual color spaces, layered shadows, blend modes, clip paths, and fluid typography.",
    topics: [
      {
        title: "Introduction",
        subtopics: "CSS Cascade, Specificity Math, Inline vs Internal vs External Stylesheets",
      },
      {
        title: "Selectors",
        subtopics: "Type, Class, ID, Universal, Attribute Selectors, Specificity Collisions",
      },
      {
        title: "Combinators and Pseudo-Classes",
        subtopics: "Child >, Adjacent +, Sibling ~, :hover, :focus-visible, :nth-child, ::before",
      },
      {
        title: "Colors and Gradients",
        subtopics: "HEX, RGB/RGBA, HSL/HSLA, Opacity, Linear & Radial Gradients, WCAG Contrast",
      },
      {
        title: "Backgrounds and Borders",
        subtopics: "background-size cover, background-position, border-radius, box-shadow layers",
      },
      {
        title: "Text Styling and Web Fonts",
        subtopics: "Font Fallback Stacks, font-weight, line-height, letter-spacing, ellipsis",
      },
      {
        title: "Specificity Math Deep Dive",
        subtopics: "Specificity Weight Tuple (A, B, C), Inline Style Weight, !important Origin Rules, DevTools Inspection",
      },
      {
        title: "Modern Functional Selectors: :is, :where, :not & :has",
        subtopics: ":is() Specificity Forgiveness, Zero-Specificity :where(), :not() Lists, :has() Parent Selector",
      },
      {
        title: "Pseudo-Elements: ::before, ::after, ::marker & ::selection",
        subtopics: "Generated Content, ::marker Custom List Bullets, ::placeholder, ::selection, ::first-line",
      },
      {
        title: "Form & UI State Pseudo-Classes",
        subtopics: ":checked, :disabled, :required, :valid/:invalid, :user-invalid, :focus-within, :indeterminate",
      },
      {
        title: "Custom Fonts with @font-face & Variable Fonts",
        subtopics: "@font-face WOFF2, font-display: swap, unicode-range Subsetting, Variable Font Axes",
      },
      {
        title: "Fluid Typography & Vertical Rhythm",
        subtopics: "clamp() Fluid Scales, ch Line Measure, text-wrap: balance & pretty, Baseline Rhythm",
      },
      {
        title: "Modern Color Spaces: oklch(), lch() & color-mix()",
        subtopics: "Perceptual Uniformity, oklch() Lightness/Chroma/Hue, color-mix() Tints & Shades, Relative Colors",
      },
      {
        title: "Conic Gradients, Repeating Gradients & Mesh Backgrounds",
        subtopics: "conic-gradient() Pie & Radar Wheels, repeating-linear-gradient Stripes, Layered Mesh Gradients",
      },
      {
        title: "Multi-Layer Shadows & Elevation Systems",
        subtopics: "Layered box-shadow Depth, Inset Shadows, drop-shadow() vs box-shadow, Elevation Tokens",
      },
      {
        title: "Blend Modes & CSS Filter Effects",
        subtopics: "mix-blend-mode, background-blend-mode, filter blur/contrast/saturate, backdrop-filter",
      },
      {
        title: "CSS clip-path, Shapes & Masks",
        subtopics: "clip-path polygon/circle/inset, mask-image Alpha & Gradients, shape-outside Text Wrapping",
      },
      {
        title: "Responsive Media Framing: object-fit & object-position",
        subtopics: "object-fit cover/contain/scale-down, object-position Focal Point, aspect-ratio Avatar Crops",
      },
      {
        title: "CSS Counters, Custom Lists & Styling Links",
        subtopics: "counter-reset & counter-increment, Automatic Section Numbering, text-underline-offset, text-decoration-thickness",
      },
      {
        title: "UI Cursor, User-Select, Accent-Color & Scrollbars",
        subtopics: "accent-color Native Controls, caret-color, pointer-events, user-select, scrollbar-gutter & scrollbar-color",
      },
    ],
  },
  {
    title: "Module 2: Box Model, Sizing, Positioning, Flexbox & Grid",
    description:
      "Box Model mechanics, flow-root, intrinsic sizing, sticky offsets, logical properties, 1D Flexbox math, 2D CSS Grid, Subgrid, scroll-snap, and multi-column layouts.",
    topics: [
      {
        title: "Box Model",
        subtopics: "Content, Padding, Border, Margin, Margin Collapse, box-sizing: border-box",
      },
      {
        title: "Units and Sizing",
        subtopics: "px vs em vs rem, %, vw/vh/dvh, min-width/max-width, Fluid clamp()",
      },
      {
        title: "Layout and Positioning",
        subtopics: "display block/inline/inline-block, static, relative, absolute, fixed, sticky",
      },
      {
        title: "Z-Index, Overflow and Stacking",
        subtopics: "Stacking Contexts, z-index Layering, overflow hidden/auto, scrollbars",
      },
      {
        title: "Flexbox",
        subtopics: "flex-direction, justify-content, align-items, gap, flex-wrap, flex grow/shrink",
      },
      {
        title: "CSS Grid",
        subtopics: "fr Units, repeat(auto-fit, minmax()), grid-column span, grid-template-areas",
      },
      {
        title: "Display Modes: Block, Inline, Inline-Block & Flow-Root",
        subtopics: "Block Formatting Context (BFC), display: flow-root, Float Containment, Margin Collapse Prevention",
      },
      {
        title: "Intrinsic Sizing, min/max-content & aspect-ratio",
        subtopics: "min-content, max-content, fit-content(), aspect-ratio Cards & Video Containers",
      },
      {
        title: "Margin Collapse, Negative Margins & Space Distribution",
        subtopics: "Sibling & Parent-Child Margin Collapse, Negative Margin Overlaps, auto Centering & Push",
      },
      {
        title: "Sticky Positioning, Scroll Padding & Anchor Offsets",
        subtopics: "position: sticky Constraints, overflow Trap, scroll-margin-top, scroll-padding-top, scroll-behavior",
      },
      {
        title: "CSS Logical Properties & International Layouts",
        subtopics: "margin-inline, padding-block, inset-inline, writing-mode, RTL/LTR Support",
      },
      {
        title: "Flexbox Wrapping, Order & Auto Margins",
        subtopics: "flex-wrap: wrap, align-content vs align-items, order Accessibility Caution, margin-left: auto",
      },
      {
        title: "Flexbox Sizing Math: flex-basis, flex-grow & flex-shrink",
        subtopics: "flex: 1 vs flex: 0 1 auto, Basis Resolution, min-width: 0 Truncation Fix, Equal-Height Cards",
      },
      {
        title: "Flexbox Layout Patterns & Holy Grail Architecture",
        subtopics: "Holy Grail Layout, Sticky Footer, Media Object, Split Navbar & Responsive Toolbar",
      },
      {
        title: "CSS Grid Auto-Placement, auto-fill vs auto-fit & minmax()",
        subtopics: "auto-fill vs auto-fit Collapse, grid-auto-flow: dense, Implicit Tracks & grid-auto-rows",
      },
      {
        title: "Grid Template Areas & Named Line Architecture",
        subtopics: "grid-template-areas ASCII Maps, Named Grid Lines, Spanning & Overlapping Grid Cells",
      },
      {
        title: "Grid Alignment, Place Shortcuts & Layering",
        subtopics: "place-items, place-content, align-self/justify-self, Overlapping Elements Without Absolute Positioning",
      },
      {
        title: "CSS Subgrid for Nested Card Alignment",
        subtopics: "grid-template-rows: subgrid, grid-template-columns: subgrid, Aligned Card Headers & Footers",
      },
      {
        title: "CSS Scroll Snap Carousels & Smooth Scrolling",
        subtopics: "scroll-snap-type x/y mandatory/proximity, scroll-snap-align, overscroll-behavior: contain",
      },
      {
        title: "CSS Multi-Column Layout & Table Styling",
        subtopics: "column-count, column-width, column-rule, break-inside: avoid, border-collapse & table-layout: fixed",
      },
    ],
  },
  {
    title: "Module 3: Responsive Engineering, Variables, Motion & Capstone",
    description:
      "Container queries, dark mode, reduced-motion accessibility, 3D transforms, scroll-driven animations, native nesting, @layer cascade layers, print stylesheets, performance, and Landing Page capstone.",
    topics: [
      {
        title: "Responsive Design",
        subtopics: "Mobile-First @media (min-width), Fluid Images, Container Queries Overview",
      },
      {
        title: "CSS Variables and Theming",
        subtopics: ":root Custom Properties, var() Fallbacks, Light/Dark Mode Switching",
      },
      {
        title: "Transitions and Transforms",
        subtopics: "transition timing-function, translate, scale, rotate, GPU 60fps Rules",
      },
      {
        title: "Keyframe Animations",
        subtopics: "@keyframes percentages, animation duration/delay/iteration, prefers-reduced-motion",
      },
      {
        title: "Modern CSS Architecture & Shadows",
        subtopics: "BEM Naming, Focus-Visible Rings, Backdrop-Filter Glassmorphism, Filters",
      },
      {
        title: "Container Queries (@container) & Container Units",
        subtopics: "container-type: inline-size, @container Queries, cqw/cqh Units, Component-Driven Responsiveness",
      },
      {
        title: "Media Features: Pointer, Hover & Viewport Dynamics",
        subtopics: "@media (hover: hover), (pointer: coarse), dvh/svh/lvh Mobile Viewports, Orientation Queries",
      },
      {
        title: "Dark Mode with prefers-color-scheme & color-scheme",
        subtopics: "color-scheme: light dark, light-dark() Function, @media (prefers-color-scheme: dark), Avoiding FOUC",
      },
      {
        title: "Accessible Motion & prefers-reduced-motion",
        subtopics: "prefers-reduced-motion: reduce, Safe Vestibular Alternatives, Opacity Crossfades, Motion Tokens",
      },
      {
        title: "3D Transforms, Perspective & Card Flip Effects",
        subtopics: "perspective(), transform-style: preserve-3d, rotateX/rotateY, backface-visibility: hidden",
      },
      {
        title: "Advanced Timing Functions: cubic-bezier() & linear()",
        subtopics: "Custom cubic-bezier() Curves, steps() Sprite Animations, linear() Bounce & Spring Physics",
      },
      {
        title: "Scroll-Driven Animations & View Timelines",
        subtopics: "animation-timeline: scroll(), view() Progress Bars, Scroll-Linked Parallax & Reveal Effects",
      },
      {
        title: "Native CSS Nesting & Scoped Rules",
        subtopics: "Native & Nesting Selector, Nested @media & @container, Avoiding Deep Nesting Anti-Patterns",
      },
      {
        title: "Cascade Layers (@layer) & Architecture Scalability",
        subtopics: "@layer reset, base, components, utilities, Unlayered Override Precedence, Third-Party CSS Isolation",
      },
      {
        title: "CSS @supports Feature Queries & Progressive Enhancement",
        subtopics: "@supports (display: grid), selector() Support Checks, Graceful Fallbacks Without Polyfills",
      },
      {
        title: "CSS Custom Properties at Scale: @property & Design Tokens",
        subtopics: "@property Typed Custom Properties, Animating Gradients, Semantic vs Primitive Token Tiers",
      },
      {
        title: "Print Stylesheets & Paged Media (@media print)",
        subtopics: "@media print, @page Margins, break-inside: avoid, Hiding Chrome & Printing Link URLs",
      },
      {
        title: "CSS Performance: Critical Rendering Path, Paint & Composite",
        subtopics: "Layout vs Paint vs Composite Costs, content-visibility: auto, will-change Discipline, contain",
      },
      {
        title: "CSS Tooling, Resets & Debugging Workflows",
        subtopics: "Modern CSS Reset, Stylelint & Autoprefixer, DevTools Grid/Flexbox & Computed Panels",
      },
      {
        title: "Mini Project: Responsive Landing Page",
        subtopics: "Sticky Navbar, 2-Column Hero, Auto-Fit Feature Grid, Gradient CTA & Footer",
      },
    ],
  },
];

export const EXPAND_CSS_CONTENT: Record<string, RichTopicContent> = {
  "Specificity Math Deep Dive": {
    introduction:
      "When two CSS rules target the same DOM element and declare the same property, the browser does not guess—it computes an exact three-column specificity weight tuple `(A, B, C)` for every matching selector. Understanding this deterministic math eliminates hours of trial-and-error debugging and prevents the all-too-common trap of escalating selectors or slapping `!important` onto broken overrides.\n\nBeyond selector weights, specificity interacts with **cascade origins** (user-agent defaults, user styles, author styles) and **inline style attributes**. Mastering how inline styles, `!important` flags, and specificity columns compare lets you architect clean, flat stylesheets where components compose predictably.",
    explanation:
      "### How It Works\nEvery CSS selector evaluates to a three-part score `(A, B, C)`:\n- **Column A (ID Selectors):** Count every `#id` selector. `#header` scores `(1, 0, 0)`.\n- **Column B (Classes, Attributes, Pseudo-Classes):** Count `.class`, `[attr]`, and `:hover`, `:focus-visible`, `:nth-child()` selectors. `.btn.primary:hover` scores `(0, 3, 0)`.\n- **Column C (Type Selectors & Pseudo-Elements):** Count tag names (`div`, `a`, `p`) and pseudo-elements (`::before`, `::after`, `::marker`). `ul li a::after` scores `(0, 0, 4)`.\n- **Zero-Weight Tokens:** The universal selector (`*`), combinators (`>`, `+`, `~`, space), and `:where(...)` contribute `(0, 0, 0)`.\n\nComparison always happens **left to right**: `(1, 0, 0)` beats `(0, 99, 99)` because Column A is compared first. Only when Column A ties does the browser inspect Column B, and only when both A and B tie does Column C matter.\n\n### Key Comparison / Rules\n- **Inline Styles (`style=\"...\"`):** Live outside the three-column selector score (often conceptualized as `(1, 0, 0, 0)`). An inline style beats `#id` selectors unless the external rule uses `!important`.\n- **The `!important` Inversion:** `!important` reverses the normal origin cascade—an author `!important` rule beats inline styles, and a user `!important` rule beats author `!important` rules. Within the same origin and importance level, specificity still breaks ties.\n- **Specificity ≠ Inheritance:** Inherited properties (such as `color` on `body`) have **no specificity** on child elements; even a `*` selector at `(0, 0, 0)` directly targeting the child beats an inherited value from `#main`.\n\n### Common Mistakes & Fixes\n- **Assuming 10 classes equal 1 ID:** Specificity is not base-10 arithmetic; `.a.b.c.d.e.f.g.h.i.j.k` (`0, 11, 0`) still loses to `#box` (`1, 0, 0`). Fix by styling with single classes instead of IDs.\n- **Chaining ancestor tags for extra weight (`body div.page ul.nav li a`):** Couples CSS tightly to HTML structure and creates fragile `(0, 2, 5)` weights. Fix by placing one semantic class (`.nav-link`) directly on the anchor.\n- **Using `!important` to fix a specificity mismatch:** Forces every future override to also use `!important`. Fix by lowering the competing selector's weight or reordering stylesheet imports.",
    concepts: [
      {
        term: "Specificity Tuple (A, B, C)",
        detail: "The three-column numeric weight assigned to any selector: A counts ID selectors, B counts class/attribute/pseudo-class selectors, and C counts type/pseudo-element selectors.",
      },
      {
        term: "Left-to-Right Lexicographic Comparison",
        detail: "Browsers compare Column A first, then Column B, then Column C. No number of lower-column tokens can ever carry over into a higher column.",
      },
      {
        term: "Inline Style Precedence",
        detail: "Declarations placed inside an HTML element's style attribute override all normal author stylesheet rules, including #id selectors, unless beaten by an !important stylesheet rule.",
      },
      {
        term: "Cascade Origin & !important",
        detail: "Declarations are first sorted by origin (browser default vs. author) and !important status before specificity is even evaluated.",
      },
      {
        term: "Inherited vs. Targeted Rules",
        detail: "Direct selectors—even the universal * selector at (0, 0, 0)—always win over properties inherited from an ancestor regardless of how specific the ancestor's selector was.",
      },
    ],
    syntaxBlocks: [
      `/* Comparing Exact Specificity Scores (A, B, C) */\n* { color: gray; }                         /* (0, 0, 0) */\np { color: #334155; }                      /* (0, 0, 1) */\n.card p { color: #1e293b; }                /* (0, 1, 1) */\n.card .summary[data-state="open"] {        /* (0, 3, 0) */\n  color: #0f766e;\n}\n#hero-panel .summary { color: #be123c; }   /* (1, 1, 0) -> Wins over (0, 3, 0) */`,
      `/* Inheritance vs. Zero-Specificity Direct Targeting */\n#app-shell {\n  color: crimson; /* Inherited by descendants ONLY if they lack a direct color rule */\n}\n\n:where(#app-shell) p {\n  color: #0f172a; /* (0, 0, 0) direct match STILL beats inherited crimson from #app-shell */\n}`,
      `/* Attribute vs. ID Equivalence Trick for Controlled Weight */\n/* Instead of #checkout-btn (1, 0, 0), use class or attribute (0, 1, 0): */\n.btn-primary { background: #2563eb; }\n.btn-primary[aria-disabled="true"] { background: #94a3b8; } /* (0, 2, 0) cleanly overrides */`,
    ],
    examples:
      "Example 1 — Tie-Breaking Between Equal Weights:\n// Rule 1 (line 5): .nav .item { color: slateblue; }  -> (0, 2, 0)\n// Rule 2 (line 20): a.active { color: coral; }     -> (0, 1, 1)\n// Output: slateblue wins because (0, 2, 0) > (0, 1, 1) in Column B.\n\nExample 2 — Pseudo-Class vs. Pseudo-Element Weight:\n// li:first-child   -> (0, 1, 1) (:first-child is a pseudo-class in B)\n// li::first-line   -> (0, 0, 2) (::first-line is a pseudo-element in C)\n// Output: li:first-child carries higher specificity in Column B.\n\nExample 3 — Inline Override vs. !important:\n// HTML: <div id=\"alert\" style=\"background: gold;\"></div>\n// CSS: .alert-danger { background: crimson !important; }\n// Output: crimson wins because author !important beats normal inline styles.",
    practicalDemo:
      "1. Create `specificity.html` with `<div id=\"box\" class=\"panel active\" data-role=\"card\"><p class=\"text\">Inspect Me</p></div>`.\n2. Write four CSS rules targeting `.text` with escalating selectors: `p`, `.panel .text`, `.panel.active .text`, and `#box p`.\n3. Open Chrome DevTools -> Elements -> Styles, hover over each selector in the panel, and read the exact `(A, B, C)` specificity tooltip Chrome displays.\n4. Refactor the `#box p` rule to `:where(#box) p` and observe the score drop to `(0, 0, 1)` so `.panel .text` cleanly wins.",
    realWorldUseCases:
      "Design systems enforce flat `(0, 1, 0)` or `(0, 2, 0)` specificity budgets via Stylelint's `selector-max-id` and `selector-max-specificity` rules so product teams can customize shared UI library components without `!important` hacks.",
    summary:
      "Specificity resolves equal-origin selector collisions using a left-to-right `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` tuple. Keeping selectors flat around `(0, 1, 0)` prevents brittle specificity wars.",
  },
  "Modern Functional Selectors: :is, :where, :not & :has": {
    introduction:
      "Traditional CSS forced developers to repeat long selector chains (`article h1, article h2, section h1, section h2`) and made it impossible to style a parent container based on what lived inside it. Modern functional pseudo-classes—`:is()`, `:where()`, `:not()`, and `:has()`—eliminate selector repetition, grant exact control over specificity, and unlock relational parent-aware styling directly in CSS.\n\nSupported across all evergreen browsers, these four functions turn CSS from a downward-only styling language into an expressive, composable pattern engine that handles dynamic UI states with zero JavaScript.",
    explanation:
      "### How It Works\n- **`:is(selectorList)`:** Matches any element matching at least one selector in the list. Its specificity equals the **highest** specificity argument inside the list—even if a lower-specificity argument actually matched the element! Crucially, `:is()` uses a *forgiving selector list*: if one selector is unsupported by an older browser, the rest of the list still works.\n- **`:where(selectorList)`:** Identical matching behavior to `:is()`, except its specificity is **always `(0, 0, 0)`**. Perfect for base resets and component defaults meant to be overridden effortlessly by a single class.\n- **`:not(selectorList)` (Level 4):** Excludes elements matching *any* selector in the comma-separated list (e.g., `button:not(.ghost, [disabled])`). Its specificity equals the highest-weight selector inside `:not()`.\n- **`:has(relativeSelectorList)` (The \"Parent Selector\"):** Matches an element if the relative selector inside `:has(...)` matches at least one descendant, direct child (`:has(> img)`), or following sibling (`h2:has(+ p)`). Its specificity equals the highest argument passed into `:has()`.\n\n### Key Comparison / Rules\n- **`:is()` vs. `:where()`:** Use `:is()` when writing concise component rules that should retain normal selector weight; use `:where()` when authoring reusable libraries, resets, or typography defaults that downstream utilities must easily override.\n- **`:has()` Restrictions:** You cannot nest `:has()` inside another `:has()` (`:has(:has(...))` is invalid), and `:has()` cannot inspect pseudo-elements like `::before`.\n- **Performance Tip:** Keep `:has()` scoped to specific containers (`.card:has(img)` or `form:has(:invalid)`) rather than attaching `:has()` to `:root` or `*` on huge DOM trees.\n\n### Common Mistakes & Fixes\n- **Expecting `:is(.btn, #cta)` to keep `(0, 1, 0)` on `.btn`:** Because `#cta` is inside the list, the entire `:is()` rule jumps to `(1, 0, 0)` even for plain `.btn` elements! Fix by avoiding IDs inside `:is()` or wrapping in `:where()`.\n- **Using `:not(.a):not(.b)` verbosely or forgetting comma behavior:** In `:not(.a, .b)`, an element is excluded if it has `.a` OR `.b`. Fix by keeping lists clean and testing edge cases.\n- **Using `:has(img)` when only direct child images matter:** `.card:has(img)` also matches an avatar icon nested five levels deep. Fix by writing `.card:has(> img)`.",
    concepts: [
      {
        term: ":is() Selector Grouping",
        detail: "Accepts a forgiving comma-separated selector list to factor out common ancestors or suffixes cleanly. Adopts the highest specificity among all selectors inside its parentheses.",
      },
      {
        term: ":where() Zero-Specificity Wrapper",
        detail: "Matches identically to :is() while forcing the entire expression's specificity to (0, 0, 0). Ideal for base stylesheet defaults and third-party component kits.",
      },
      {
        term: "Level 4 :not() List Negation",
        detail: "Negates multiple complex or compound selectors inside a single :not(a, b) call. Replaces older chained :not(a):not(b) workarounds.",
      },
      {
        term: ":has() Relational Selector",
        detail: "Selects a parent or preceding sibling based on the presence or state of descendants, direct children (>), or subsequent siblings (+, ~).",
      },
      {
        term: "Forgiving Selector Parsing",
        detail: "Unlike standard comma-separated rules where one invalid selector kills the entire block, :is() and :where() ignore invalid entries and apply the remaining valid selectors.",
      },
    ],
    syntaxBlocks: [
      `/* Concise Grouping with :is() vs Zero-Weight :where() */\n:is(article, section, aside) :is(h2, h3) {\n  line-height: 1.25;\n  color: #0f172a;\n}\n\n/* :where() keeps specificity at (0, 0, 0) so .muted-heading easily wins */\n:where(.prose) :where(h2, h3, p) {\n  margin-block: 0 1rem;\n}\n.muted-heading {\n  color: #64748b;\n  margin-block: 0 0.5rem;\n}`,
      `/* Relational Parent & Sibling Styling with :has() */\n/* Style a card differently only when it contains a direct thumbnail image */\n.card:has(> img.thumb) {\n  display: grid;\n  grid-template-columns: 180px 1fr;\n  gap: 1.25rem;\n}\n\n/* Highlight form card border when any input inside is invalid */\n.field-group:has(input:invalid:not(:placeholder-shown)) {\n  border-color: #ef4444;\n  background: #fef2f2;\n}\n\n/* Tighten spacing when an h2 is immediately followed by a subtitle */\nh2:has(+ .subtitle) {\n  margin-bottom: 0.25rem;\n}`,
      `/* Multi-Selector Negation with :not() */\n.nav-link:not(.is-active, [aria-disabled="true"]):hover {\n  background: #f1f5f9;\n  color: #2563eb;\n}`,
    ],
    examples:
      "Example 1 — Specificity Surprise with :is():\n// :is(p, #special) { color: navy; } -> Specificity is (1, 0, 0) even on plain <p>!\n// :where(p, #special) { color: navy; } -> Specificity is (0, 0, 0) on both <p> and #special.\n\nExample 2 — Quantity Query Using :has():\n// .grid:has(> :nth-child(4)) { grid-template-columns: repeat(4, 1fr); }\n// Output: Automatically switches a grid to 4 columns only when 4+ items are rendered.\n\nExample 3 — Pure CSS Modal Scroll Lock:\n// body:has(dialog[open]) { overflow: hidden; }\n// Output: Freezes background page scrolling whenever a native HTML <dialog> is open—zero JS.",
    practicalDemo:
      "1. Build a small HTML page with two `.card` elements (one containing `<img class=\"thumb\">`, one text-only) and a `.field-group` wrapping an `<input type=\"email\" required placeholder=\" \">`.\n2. Apply `.card:has(> img.thumb)` to switch only the image card to a 2-column grid layout.\n3. Add `.field-group:has(input:invalid:not(:placeholder-shown))` and type an invalid email like `abc` to watch the parent container turn red automatically.\n4. Wrap base `h2, h3` spacing in `:where(...)` and verify a single utility class overrides it without extra specificity.",
    realWorldUseCases:
      "Production component libraries use `:where()` for overridable base themes, `:has()` for smart form validation wrappers, empty-state detection (`.list:not(:has(li))`), and header-to-subhead spacing (`h1:has(+ p)`), while `:not()` cleanly excludes disabled or active controls.",
    summary:
      "`:is()` and `:where()` eliminate selector duplication while controlling specificity, Level 4 `:not()` filters multiple states cleanly, and `:has()` unlocks true parent and preceding-sibling styling in pure CSS.",
  },
  "Pseudo-Elements: ::before, ::after, ::marker & ::selection": {
    introduction:
      "HTML should describe document meaning, not hold empty `<span class=\"icon\"></span>` tags solely for decorative flourishes. CSS **pseudo-elements** (`::`) let you style virtual sub-parts of existing DOM nodes—injecting generated decorative content via `::before` and `::after`, customizing list bullets via `::marker`, styling form hints via `::placeholder`, and branding highlighted text via `::selection`.\n\nBecause pseudo-elements live inside the CSS render tree rather than raw HTML, they keep markup lean, simplify templating in React or server views, and allow consistent visual polish across entire sites from one stylesheet.",
    explanation:
      "### How It Works\nPseudo-elements represent virtual boxes attached to a real element:\n- **`::before` & `::after`:** Create virtual inline boxes inserted as the **first** and **last** child inside the host element's content box. Neither renders unless the `content` property is present (even `content: \"\"` for purely geometric shapes).\n- **`::marker`:** Targets the bullet dot or counter number box of `<li>` and `<summary>` elements. Only a safe subset of properties (`color`, `font-size`, `font-family`, `content`) works inside `::marker`.\n- **`::placeholder`:** Styles the hint text inside `<input>` and `<textarea>` before a user types.\n- **`::selection`:** Styles the background and text color when a user drags their cursor to highlight text.\n- **`::first-letter` & `::first-line`:** Enable editorial drop caps and opening-line small-caps typography on block containers.\n\n### Key Comparison / Rules\n- **Pseudo-Elements (`::`) vs. Pseudo-Classes (`:`):** Always use double colons (`::before`) for pseudo-elements and single colons (`:hover`) for pseudo-classes to visually distinguish virtual DOM parts from element states.\n- **Accessibility of Generated Content:** Screen readers may announce text placed inside `content: \"New\"`, so use `content: \"\"` for purely decorative dots/icons or provide alternative text using CSS's slash syntax: `content: \"★\" / \"\"` (empty alt text hides the glyph from screen readers!).\n- **Void Element Limitation:** Replaced and void elements (`<img>`, `<input>`, `<br>`, `<hr>`) do not contain inner child boxes, so `::before` and `::after` generally do not render on them.\n\n### Common Mistakes & Fixes\n- **Omitting `content` on `::before`/`::after`:** The pseudo-element never exists in layout. Fix by always setting `content: \"\"`.\n- **Trying to set `padding` or `margin-right` on `::marker`:** Browsers restrict layout box properties on `::marker` to preserve list alignment. Fix by appending a space in `content: \"→ \"` or setting `padding-left` on the `<li>` itself.\n- **Low contrast on `::placeholder` or `::selection`:** Pale gray placeholder text fails WCAG 4.5:1 contrast. Fix by testing contrast against the input background.",
    concepts: [
      {
        term: "Generated Content (::before / ::after)",
        detail: "Virtual child boxes injected immediately before or after an element's real inner content whenever the CSS content property is declared.",
      },
      {
        term: "::marker Pseudo-Element",
        detail: "Targets the bullet or ordinal marker box of list items and <summary> toggles, allowing custom colors, sizes, or symbol overrides without removing native list semantics.",
      },
      {
        term: "::selection Highlight Styling",
        detail: "Customizes the foreground color, background highlight, and text-shadow applied when users select text on the page.",
      },
      {
        term: "::placeholder Input Hint",
        detail: "Applies typography and color rules exclusively to the placeholder hint string of form inputs and textareas.",
      },
      {
        term: "Editorial ::first-letter & ::first-line",
        detail: "Block-only pseudo-elements used for magazine-style drop caps and distinct typographic treatment of the first wrapped line regardless of viewport width.",
      },
    ],
    syntaxBlocks: [
      `/* Decorative Quote Marks & Accessible Alt Text Slash Syntax */\n.callout::before {\n  content: "★ " / ""; /* Screen readers skip the decorative star */\n  color: #f59e0b;\n}\n\n/* Full-Card Clickable Overlay Pattern via ::after */\n.article-card { position: relative; }\n.article-card a::after {\n  content: "";\n  position: absolute;\n  inset: 0; /* Expands link click target over the entire card */\n}`,
      `/* Custom List Bullets with ::marker & Branded Text Selection */\n.checklist li::marker {\n  content: "✓ ";\n  color: #16a34a;\n  font-weight: 700;\n}\n\n::selection {\n  background: #2563eb;\n  color: #ffffff;\n}\n\ninput::placeholder {\n  color: #64748b;\n  font-style: italic;\n}`,
      `/* Magazine Drop Cap with ::first-letter */\n.article-body > p:first-of-type::first-letter {\n  float: left;\n  font-size: 3.25rem;\n  line-height: 0.85;\n  padding-right: 0.5rem;\n  font-weight: 700;\n  color: #1d4ed8;\n}`,
    ],
    examples:
      "Example 1 — Expanding a Card Link Hitbox:\n// Place position: relative on .card and .card-title a::after { content: \"\"; position: absolute; inset: 0; }\n// Output: Clicking anywhere on the card activates the single accessible <a> link without wrapping the whole card in <a>.\n\nExample 2 — Styling Disclosure Triangles:\n// summary::marker { color: #2563eb; font-size: 1.1em; }\n// Output: Colors the native <details>/<summary> arrow without custom SVG hacks.\n\nExample 3 — Reading HTML Attributes Inside ::after:\n// .badge[data-count]::after { content: attr(data-count); }\n// Output: Displays the numeric value of data-count inside a pill badge dynamically.",
    practicalDemo:
      "1. Create a `.card` containing a heading link, a short `<p class=\"lead\">`, a `<ul>` checklist, and an `<input placeholder=\"Search topics...\">`.\n2. Style `.checklist li::marker` with a colored checkmark (`content: \"✓ \"`).\n3. Make the entire `.card` clickable using `.card h3 a::after { content: \"\"; position: absolute; inset: 0; }`.\n4. Add global `::selection` brand colors and a `::first-letter` drop cap on `.lead`, then highlight text in the browser to verify.",
    realWorldUseCases:
      "News publications (drop caps via `::first-letter`), card grids (accessible clickable cards via `::after` inset overlay), documentation callouts (`::before` badges), and branded web apps (`::selection` and `::marker`) rely heavily on pseudo-elements.",
    summary:
      "Pseudo-elements style virtual sub-parts of existing DOM nodes (`::before`, `::after`, `::marker`, `::selection`, `::placeholder`, `::first-letter`), adding rich visual cues and interactive hit areas without cluttering HTML.",
  },
  "Form & UI State Pseudo-Classes": {
    introduction:
      "HTML forms carry rich native state—checked checkboxes, disabled buttons, invalid emails, focused sub-controls, and half-selected parent toggles—all tracked automatically by the browser. Instead of writing JavaScript event listeners solely to toggle `.is-error` or `.is-checked` classes, CSS provides specialized **UI state pseudo-classes** that react instantaneously to user input.\n\nKnowing how `:checked`, `:disabled`, `:focus-within`, `:placeholder-shown`, `:indeterminate`, and the modern `:user-invalid` work lets you build custom switches, accessible error states, and progressive form hints cleanly in pure CSS.",
    explanation:
      "### How It Works\nThe browser continuously updates pseudo-class matches as users interact with form elements:\n- **`:checked` & `:indeterminate`:** `:checked` matches selected radio buttons, checkboxes, and `<option>` elements. `:indeterminate` styles checkboxes whose DOM `.indeterminate` property is set to `true` (e.g., \"Select All\" when 2 of 5 items are checked).\n- **`:disabled` & `:enabled`:** Style controls carrying the HTML `disabled` attribute (or inside a `<fieldset disabled>`).\n- **`:valid`, `:invalid`, `:user-valid` & `:user-invalid`:** Evaluate HTML5 constraints (`required`, `type=\"email\"`, `pattern`, `min`, `max`). While `:invalid` fires *immediately* on page load before the user even types, **`:user-invalid` waits until the user has interacted with and blurred (or submitted) the field**—eliminating premature red borders!\n- **`:focus-within`:** Matches a **parent container** (like a `<form>` or search bar wrapper) whenever *any* descendant inside it currently holds keyboard or pointer focus.\n- **`:placeholder-shown`:** Matches an input while its placeholder text is still visible (meaning the input is currently empty)—the backbone of CSS-only floating labels.\n\n### Key Comparison / Rules\n- **`:invalid` vs. `:user-invalid`:** Never use raw `input:invalid` for red error borders on required fields, because empty forms load bright red. Use `:user-invalid` (or `input:invalid:not(:placeholder-shown):not(:focus)` as a fallback).\n- **`:disabled` vs. `:read-only`:** `:disabled` inputs cannot be focused and are excluded from form submission; `:read-only` inputs remain focusable, copyable, and submit their value.\n- **Sibling Trick for Custom Checkboxes:** `<input>` cannot host `::before`, so pair `<input type=\"checkbox\">` with `input:checked + label::before` to style custom toggle switches while keeping full keyboard accessibility.\n\n### Common Mistakes & Fixes\n- **Hiding checkboxes with `display: none`:** Removes the input from keyboard Tab navigation and screen readers! Fix by hiding visually with an `.sr-only` clipping class (1px × 1px) so Tab and Spacebar still toggle `:checked`.\n- **Showing red validation errors before user interaction:** Frustrates users filling out a blank form. Fix by switching to `:user-invalid`.\n- **Forgetting `:focus-within` on composite search bars:** Users tab into the search `<input>`, but the outer pill border never highlights. Fix by styling `.search-box:focus-within`.",
    concepts: [
      {
        term: ":user-invalid & :user-valid",
        detail: "Validation pseudo-classes that trigger only after the user has interacted with and committed an input value, preventing harsh red error borders on initial page load.",
      },
      {
        term: ":focus-within",
        detail: "Matches a container element whenever the container itself or any descendant element inside it receives focus, ideal for composite search bars and form field groups.",
      },
      {
        term: ":placeholder-shown",
        detail: "Matches an input or textarea solely while its placeholder string is visible. Combining :not(:placeholder-shown) detects whether a user has typed text without JavaScript.",
      },
      {
        term: ":checked & :indeterminate",
        detail: "Targets toggled radio/checkbox states and tri-state checkboxes set via JavaScript for partial parent selections in tree views or bulk tables.",
      },
      {
        term: ":disabled & :read-only",
        detail: "Distinguishes locked controls that do not submit values (:disabled) from non-editable but selectable fields (:read-only) that participate in tab order and submission.",
      },
    ],
    syntaxBlocks: [
      `/* Composite Search Bar Highlighting via :focus-within */\n.search-bar {\n  display: flex;\n  border: 2px solid #cbd5e1;\n  border-radius: 999px;\n  padding: 0.25rem 0.75rem;\n}\n\n.search-bar:focus-within {\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgb(37 99 235 / 0.2);\n}`,
      `/* User-Friendly Validation & Floating Label Pattern */\ninput:user-invalid {\n  border-color: #dc2626;\n  background-color: #fef2f2;\n}\n\ninput:user-valid {\n  border-color: #16a34a;\n}\n\n/* Floating label moves up when input is focused OR has text */\n.float-field input:focus + label,\n.float-field input:not(:placeholder-shown) + label {\n  transform: translateY(-1.4rem) scale(0.85);\n  color: #2563eb;\n}`,
      `/* Accessible Custom Checkbox Using :checked + label */\n.toggle-input:checked + .toggle-label::before {\n  background: #2563eb;\n  border-color: #2563eb;\n  content: "✓";\n  color: #ffffff;\n}\n\nbutton:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}`,
    ],
    examples:
      "Example 1 — Preventing Premature Error States:\n// input:user-invalid { outline: 2px solid crimson; }\n// Output: A required email input looks normal on load; if the user types \"foo\" and tabs away, it turns red.\n\nExample 2 — Highlighting Selected Table Rows:\n// tr:has(input[type=\"checkbox\"]:checked) { background: #eff6ff; }\n// Output: Checking a row's checkbox highlights the entire table row purely in CSS.\n\nExample 3 — Detecting Non-Empty Input Without JS:\n// input:not(:placeholder-shown) ~ .clear-btn { display: inline-flex; }\n// Output: Reveals a clear button only after the user types at least one character.",
    practicalDemo:
      "1. Create a form containing a `.search-bar` wrapper, an `<input type=\"email\" required placeholder=\" \">` floating-label group, and a disabled submit button.\n2. Style `.search-bar:focus-within` and verify the outer wrapper glows when tabbing into its inner input.\n3. Add `:user-invalid` and `:user-valid` borders, then test loading the page (neutral), typing an invalid address and tabbing out (red), and fixing it (green).\n4. Implement the `:not(:placeholder-shown)` floating label rule and observe the label stay elevated after you type and blur.",
    realWorldUseCases:
      "SaaS checkout flows, Material-style floating label inputs, multi-select admin data tables, and zero-JS search bars rely on form state pseudo-classes for immediate, accessible visual feedback.",
    summary:
      "UI state pseudo-classes (`:checked`, `:disabled`, `:focus-within`, `:placeholder-shown`, `:user-invalid`) synchronize visual feedback directly with native HTML form state—producing faster, more accessible forms with minimal JavaScript.",
  },
  "Custom Fonts with @font-face & Variable Fonts": {
    introduction:
      "System font stacks render instantaneously, yet custom brand typography transforms generic interfaces into recognizable products. Whether self-hosting open-source typefaces for privacy and speed or loading variable fonts that pack nine weights into a single compressed file, the **`@font-face`** rule is the core CSS mechanism that maps font files to usable `font-family` names.\n\nPoor font loading causes invisible text flashes (**FOIT**), layout shifts (**CLS**), and bloated multi-megabyte downloads. Mastering `WOFF2` compression, `font-display: swap`, `unicode-range` subsetting, and variable font axes (`wght`, `opsz`, `slnt`) ensures crisp brand typography without sacrificing Core Web Vitals.",
    explanation:
      "### How It Works\n`@font-face` registers a custom typeface inside CSS without immediately downloading it—the browser only fetches the file over the network when an element on the page actually uses that `font-family` and character range.\n- **`src` & Format:** Modern browsers universally support **WOFF2** (`format(\"woff2\")`), which compresses glyph tables ~30% smaller than WOFF and ~50% smaller than raw TTF/OTF.\n- **`font-display` Strategy:** Controls how the browser paints text while the font downloads:\n  - `swap`: Renders fallback text immediately (FOUT), then swaps to the custom font once loaded—best for body copy and LCP.\n  - `optional`: Gives the font a ~100ms block window; if not cached/fast, keeps the fallback for that page view—zero layout shift!\n- **`unicode-range` Subsetting:** Splits a font into Latin, Cyrillic, or Greek chunks so English-only pages never download unused glyph files.\n- **Variable Fonts (`format(\"woff2\")` with axis ranges):** A single variable `.woff2` file stores continuous design axes (`font-weight: 100 900;`, `font-variation-settings`), replacing 6–10 separate static weight/italic files with one HTTP request.\n\n### Key Comparison / Rules\n- **Static vs. Variable Fonts:** Static fonts require separate `@font-face` blocks per weight (400, 500, 700). Variable fonts declare a range (`font-weight: 100 900;`) in one `@font-face` rule and support intermediate weights like `540`.\n- **Synthetic Bold/Italic Trap:** If you declare only weight `400` in `@font-face` and use `font-weight: 700` on `<h2>`, the browser smears fake bold strokes (`font-synthesis`). Declare matching weights or set `font-synthesis: none;` to catch missing faces.\n- **Fallback Metric Overrides (`size-adjust`):** Using `size-adjust`, `ascent-override`, and `descent-override` on a fallback `@font-face` matches x-height to the web font, nearly eliminating Cumulative Layout Shift during `font-display: swap`.\n\n### Common Mistakes & Fixes\n- **Listing `.ttf` before `.woff2` in `src`:** Browsers pick the first supported format and download a huge uncompressed TTF. Fix by serving WOFF2 only (`src: url(...) format(\"woff2\");`).\n- **Omitting `font-display: swap`:** Causes browsers to hide text invisibly for up to 3 seconds on slow 3G (FOIT). Fix by always adding `font-display: swap` (or `optional`).\n- **Forgetting `<link rel=\"preload\" as=\"font\" crossorigin>` for hero fonts:** Delays discovery until CSS parses. Fix by preloading only your primary above-the-fold WOFF2 font with `crossorigin`.",
    concepts: [
      {
        term: "@font-face Rule",
        detail: "A CSS at-rule that binds a custom font-family identifier, weight/style descriptors, and WOFF2 file URLs so stylesheets can reference self-hosted typefaces.",
      },
      {
        term: "WOFF2 Compression",
        detail: "Web Open Font Format 2.0 using Brotli compression to shrink font payloads dramatically compared to legacy TTF, OTF, or WOFF1 files.",
      },
      {
        term: "font-display (swap vs. optional)",
        detail: "Controls fallback rendering while a font downloads. swap shows fallback text immediately and swaps later; optional prioritizes zero layout shift by sticking to fallback on slow connections.",
      },
      {
        term: "Variable Fonts & Axes",
        detail: "A single font file containing continuous interpolation axes such as weight (wght), slant (slnt), or optical size (opsz), replacing multiple static weight downloads.",
      },
      {
        term: "unicode-range Subsetting",
        detail: "Restricts which Unicode code points trigger a font download so browsers skip fetching glyphs for scripts absent from the current document.",
      },
    ],
    syntaxBlocks: [
      `/* Self-Hosted Variable Font with WOFF2 & font-display: swap */\n@font-face {\n  font-family: "InterVar";\n  src: url("/fonts/inter-var-latin.woff2") format("woff2");\n  font-weight: 100 900;\n  font-style: normal;\n  font-display: swap;\n  unicode-range: U+0000-00FF, U+0131, U+0152-0153;\n}\n\nbody {\n  font-family: "InterVar", system-ui, -apple-system, sans-serif;\n}`,
      `/* Using Continuous Variable Font Weights & Optical Sizing */\nh1 {\n  font-weight: 760; /* Fine-tuned weight unavailable in static fonts */\n  font-optical-sizing: auto;\n}\n\n.mono-code {\n  font-variant-numeric: tabular-nums; /* Aligns numbers cleanly in tables */\n}`,
      `/* Metric-Matched Fallback to Minimize Layout Shift (CLS) */\n@font-face {\n  font-family: "InterFallback";\n  src: local("Arial");\n  size-adjust: 107%;\n  ascent-override: 90%;\n  descent-override: 22%;\n}`,
    ],
    examples:
      "Example 1 — Replacing 4 Static Files with 1 Variable File:\n// Static: Regular (28KB) + Medium (28KB) + SemiBold (29KB) + Bold (29KB) = 114KB across 4 requests\n// Variable: Inter-Variable.woff2 = ~65KB in 1 request covering weights 100–900.\n\nExample 2 — Preventing Fake Browser Bold:\n// @font-face { font-family: \"Brand\"; src: url(...); font-weight: 400; }\n// * { font-synthesis-weight: none; }\n// Output: Reveals immediately in QA if a 700 weight file was accidentally omitted.\n\nExample 3 — Tabular Numbers for Pricing & Timers:\n// .price { font-variant-numeric: tabular-nums; }\n// Output: Digits 1 and 8 occupy identical horizontal width so live counters never jitter.",
    practicalDemo:
      "1. Register a `@font-face` rule pointing to a local or self-hosted `.woff2` font with `font-display: swap` and a fallback stack.\n2. Open Chrome DevTools -> **Network** tab, filter by **Font**, and verify only `.woff2` is downloaded (and confirm `unicode-range` blocks unused subsets).\n3. Throttle Network to **Slow 3G** in DevTools and reload to observe fallback text appearing immediately instead of invisible text.\n4. Inspect DevTools -> **Elements** -> **Computed** -> **Rendered Fonts** at the bottom of the panel to confirm which exact font face painted each heading.",
    realWorldUseCases:
      "High-traffic editorial sites, Next.js `next/font` pipelines, and privacy-conscious European web apps self-host WOFF2 variable fonts with `font-display: swap` and metric-adjusted fallbacks to achieve 100 Lighthouse performance scores and GDPR compliance.",
    summary:
      "Use `@font-face` with compressed `WOFF2` files, `font-display: swap` (or `optional`), `unicode-range` subsetting, and variable font weight ranges to deliver fast, zero-FOIT custom typography.",
  },
  "Fluid Typography & Vertical Rhythm": {
    introduction:
      "Hardcoding fixed pixel breakpoints (`28px` on mobile, `48px` at `768px`, `64px` at `1200px`) forces headings to jump awkwardly across intermediate tablet and laptop screens. **Fluid typography** uses CSS math functions—primarily `clamp()`—to scale font sizes smoothly and proportionally with viewport width while enforcing strict minimum and maximum readability guardrails.\n\nGreat typography goes beyond font size: comfortable **line measure** (`45ch–75ch`), balanced headline wrapping (`text-wrap: balance`), orphan prevention (`text-wrap: pretty`), and consistent **vertical rhythm** turn walls of text into effortless reading experiences.",
    explanation:
      "### How It Works\nThe centerpiece of fluid typography is `clamp(min, preferred, max)`:\n- **`min`:** Floor size (e.g., `1.75rem`) so text never shrinks unreadably small on 320px phones.\n- **`preferred`:** A viewport-relative expression blending `rem` + `vw` (e.g., `1.2rem + 2.5vw`). Blending `rem` ensures **browser zoom (Ctrl/+)** still scales the text!\n- **`max`:** Ceiling size (e.g., `3.5rem`) so headlines don't grow absurdly huge on 4K ultrawide monitors.\n\nSupporting typographic controls include:\n- **`ch` Unit for Line Measure:** `1ch` equals the width of the `0` glyph in the active font. Setting `max-width: 65ch` keeps paragraphs within the ideal 50–75 character reading measure.\n- **`text-wrap: balance`:** Evens out line lengths across multi-line headings (capped around 6 lines by browsers) so headings never leave a single lonely word on line 2.\n- **`text-wrap: pretty`:** Optimizes paragraph wrapping to avoid single-word orphans at the end of prose blocks.\n- **Unitless `line-height` & Vertical Rhythm:** Defining `line-height: 1.5` (unitless) ensures child elements inherit the *multiplier* rather than a rigid computed pixel value from `body`.\n\n### Key Comparison / Rules\n- **Pure `vw` vs. `rem + vw` Inside `clamp()`:** Pure `clamp(1rem, 4vw, 2rem)` can ignore user browser zoom preferences (failing WCAG 1.4.4 Resize Text if `vw` dominates). Always combine `rem + vw` (e.g., `1rem + 1.5vw`) so zooming to 200% genuinely doubles text size!\n- **`text-wrap: balance` vs. `text-wrap: pretty`:** Use `balance` on short display headings and card titles; use `pretty` on long `<p>` body paragraphs where `balance` would be disabled or slow.\n- **Asymmetric Vertical Spacing:** Give headings slightly larger `margin-top` (`1.5em`) than `margin-bottom` (`0.5em`) so each heading visually belongs to the paragraph *below* it rather than floating equidistantly.\n\n### Common Mistakes & Fixes\n- **Using `line-height: 24px` or `1.5em` on `body`:** Child `<h1>` elements inherit a fixed `24px` line height, causing giant lines to collide vertically! Fix by always writing unitless `line-height: 1.5`.\n- **Setting `clamp()` without testing 200% browser zoom:** Text stops scaling when `vw` overpowers `rem`. Fix by keeping the `vw` coefficient moderate and verifying zoom in DevTools.\n- **Letting paragraphs span 100% of a 1440px screen:** 160-character lines exhaust readers' eyes. Fix by capping prose containers at `max-width: 65ch`.",
    concepts: [
      {
        term: "clamp(min, preferred, max)",
        detail: "Clamps a fluid calculation between strict lower and upper bounds, scaling typography smoothly across viewports without writing repetitive media queries.",
      },
      {
        term: "WCAG-Safe Fluid Formula (rem + vw)",
        detail: "Combining a rem base with a modest vw slope ensures text responds to both viewport width and user browser zoom magnification.",
      },
      {
        term: "Measure & the ch Unit",
        detail: "The typographic length of a line of text; setting max-width: 65ch constrains prose cleanly to roughly 65 characters per line for optimal reading speed.",
      },
      {
        term: "text-wrap: balance & pretty",
        detail: "Modern CSS line-breaking algorithms that equalize line widths in headings (balance) and prevent single-word trailing orphans in body copy (pretty).",
      },
      {
        term: "Unitless line-height",
        detail: "A numeric multiplier such as 1.5 or 1.15 that inherits proportionally rather than locking descendants to a parent's computed pixel height.",
      },
    ],
    syntaxBlocks: [
      `/* Fluid Type Scale & Readable Prose Measure */\n:root {\n  --step-0: clamp(1rem, 0.92rem + 0.35vw, 1.125rem);\n  --step-1: clamp(1.25rem, 1.05rem + 0.9vw, 1.75rem);\n  --step-2: clamp(1.75rem, 1.2rem + 2.4vw, 3rem);\n}\n\nbody {\n  font-size: var(--step-0);\n  line-height: 1.6; /* Unitless multiplier */\n}\n\nh1, h2 {\n  line-height: 1.15;\n  text-wrap: balance;\n}`,
      `/* Editorial Prose Container & Asymmetric Vertical Rhythm */\n.prose {\n  max-width: 65ch;\n  margin-inline: auto;\n}\n\n.prose p {\n  text-wrap: pretty;\n  margin-bottom: 1.25em;\n}\n\n.prose h2 {\n  font-size: var(--step-1);\n  margin-top: 2em;     /* Generous gap above */\n  margin-bottom: 0.5em; /* Tighter coupling to content below */\n}`,
    ],
    examples:
      "Example 1 — Calculating clamp() Endpoints:\n// font-size: clamp(1.5rem, 1rem + 2vw, 2.5rem);\n// Output: At 320px (1rem + 6.4px = 22.4px) -> clamped up to 24px (1.5rem). At 1600px -> clamped down to 40px (2.5rem).\n\nExample 2 — Balanced Hero Headline:\n// h1 { max-width: 18ch; text-wrap: balance; }\n// Output: Splits a 6-word headline evenly into 3 words + 3 words instead of 5 words + 1 orphan word.\n\nExample 3 — Unitless vs. Fixed Inherited Line-Height:\n// body { line-height: 1.5; } + h1 { font-size: 3rem; }\n// Output: h1 computes 3rem * 1.5 = 72px spacing automatically instead of collapsing to 24px.",
    practicalDemo:
      "1. Create an article page with an `<h1>`, two `<h2>` sections, and three long `<p>` paragraphs inside `.prose`.\n2. Apply `clamp()` variables to `body`, `h2`, and `h1`, plus `max-width: 65ch` and `text-wrap: balance` / `pretty`.\n3. Resize the browser continuously from 360px to 1440px and watch headings scale seamlessly with zero breakpoint jumps.\n4. Press `Ctrl++` to zoom to 200% and verify the fluid font sizes genuinely enlarge for accessibility.",
    realWorldUseCases:
      "Editorial platforms, SaaS marketing hero sections, and fluid design-token generators (such as Utopia.fyi) standardize `clamp()` type scales, `65ch` prose containers, and `text-wrap: balance` across entire component libraries.",
    summary:
      "Pair `rem + vw` inside `clamp()` for accessible fluid scaling, enforce comfortable `65ch` reading widths, adopt unitless `line-height`, and apply `text-wrap: balance` / `pretty` for polished typography.",
  },
  "Modern Color Spaces: oklch(), lch() & color-mix()": {
    introduction:
      "For decades, web developers wrote colors in sRGB (`#hex`, `rgb()`, `hsl()`), yet `hsl()` has a notorious mathematical flaw: yellow (`hsl(60 100% 50%)`) looks blindingly bright compared to blue (`hsl(240 100% 50%)`) even though both claim 50% lightness! Modern CSS solves this with **perceptually uniform color spaces**—led by **`oklch()`**—and dynamic color functions like **`color-mix()`** and **relative color syntax**.\n\nWith `oklch()` and `color-mix()`, rotating hues keeps perceived brightness and contrast consistent across an entire design palette, enabling predictable hover tints, P3 wide-gamut vibrancy, and maintainable single-variable color scales.",
    explanation:
      "### How It Works\n- **`oklch(L C H / alpha)`:** Represents colors the way human eyes perceive them:\n  - **`L` (Lightness):** `0%` (pure black) to `100%` (pure white). Two colors with the same `L` have closely matched perceived brightness!\n  - **`C` (Chroma):** Saturation/vividness starting at `0` (neutral gray) up to ~`0.4` (unlocking vivid Display-P3 colors beyond sRGB!).\n  - **`H` (Hue):** Angle `0`–`360` around the color wheel (red ~`25`, yellow ~`100`, green ~`145`, blue ~`260`).\n- **`color-mix(in oklch, color1 p1%, color2)`:** Blends two colors directly in CSS without Sass or build tools—for example, generating a 20% darker hover state by mixing your `--brand` token with `black`, or a 15% translucent tint with `transparent`.\n- **Relative Color Syntax (`oklch(from var(--brand) calc(l - 0.1) c h)`):** Extracts channels (`l`, `c`, `h` or `r`, `g`, `b`) from an existing CSS variable and transforms one channel inline.\n\n### Key Comparison / Rules\n- **`hsl()` vs. `oklch()`:** In `hsl()`, changing hue breaks WCAG contrast unpredictably. In `oklch()`, keeping `L` constant (e.g., `60%`) across blue, purple, and green badges preserves uniform visual weight and reliable contrast.\n- **Space-Separated Modern Syntax:** Modern color functions omit commas between channels and use a forward slash before alpha (`oklch(62% 0.21 255 / 0.85)`).\n- **Gamut Clipping:** Browsers automatically map ultra-high `oklch()` chroma values gracefully down to sRGB on standard monitors while rendering richer colors on OLED/P3 displays.\n\n### Common Mistakes & Fixes\n- **Using commas inside `oklch()` or `color-mix()`:** `oklch(60%, 0.2, 250)` is invalid syntax! Fix by using space-separated values inside `oklch()` and only comma-separating the color space and two colors inside `color-mix(in oklch, red, blue)`.\n- **Mixing colors `in srgb` when vibrancy matters:** Mixing complementary sRGB colors produces muddy gray midpoints. Fix by specifying `in oklch` inside `color-mix()`.\n- **Pushing chroma (`C`) to `0.4` everywhere:** Overly vibrant neon hues strain eyes and vary across screens. Fix by keeping UI palettes around `C = 0.08–0.22`.",
    concepts: [
      {
        term: "Perceptual Uniformity (OKLCH)",
        detail: "A color model aligned with human vision where equal numerical Lightness steps yield consistent perceived brightness and predictable contrast across hues.",
      },
      {
        term: "L, C, H Channels",
        detail: "Lightness (0%–100%), Chroma (vividness from 0 gray outward), and Hue (0–360 degree wheel angle), optionally followed by / alpha.",
      },
      {
        term: "color-mix() Function",
        detail: "Interpolates two CSS colors natively in a chosen color space (such as in oklch) by percentage—replacing Sass darken(), lighten(), and rgba() workarounds.",
      },
      {
        term: "Wide Gamut (Display P3)",
        detail: "Expanded color ranges supported by modern laptops and smartphones that oklch() can reach natively without separate @media (color-gamut: p3) rules.",
      },
      {
        term: "Relative Color Syntax",
        detail: "Derives modified colors directly from an existing color variable using the from keyword, such as oklch(from var(--accent) calc(l + 0.15) c h).",
      },
    ],
    syntaxBlocks: [
      `/* Perceptually Balanced Brand Palette in OKLCH */\n:root {\n  --brand: oklch(58% 0.21 260);       /* Crisp cobalt blue */\n  --success: oklch(58% 0.18 148);     /* Matches visual weight of --brand */\n  --warning: oklch(72% 0.17 75);\n  --surface-tint: color-mix(in oklch, var(--brand) 12%, white);\n}`,
      `/* Automatic Hover, Border & Translucent States with color-mix() */\n.btn-brand {\n  background: var(--brand);\n  color: white;\n  border: 1px solid color-mix(in oklch, var(--brand) 80%, black);\n}\n\n.btn-brand:hover {\n  background: color-mix(in oklch, var(--brand) 85%, black);\n}\n\n.badge-soft {\n  background: color-mix(in oklch, var(--brand) 15%, transparent);\n  color: color-mix(in oklch, var(--brand) 75%, black);\n}`,
      `/* Relative Color Syntax: Adjust Alpha or Lightness On the Fly */\n.glass-banner {\n  background: oklch(from var(--brand) l c h / 0.2);\n  border-color: oklch(from var(--brand) calc(l - 0.12) c h);\n}`,
    ],
    examples:
      "Example 1 — Uniform Badge Row Across Hues:\n// .tag-blue { background: oklch(55% 0.18 250); } .tag-teal { background: oklch(55% 0.18 180); }\n// Output: Both badges read at nearly identical visual brightness with white text.\n\nExample 2 — Generating a 10% Tint Without Knowing RGB:\n// background: color-mix(in oklch, var(--theme-color) 10%, transparent);\n// Output: Works seamlessly even if --theme-color is supplied as a HEX, HSL, or OKLCH token.\n\nExample 3 — Deriving a Hover Darken Shade:\n// background: oklch(from var(--primary) calc(l - 0.08) c h);\n// Output: Darkens any base color by 8% perceptual lightness while keeping hue intact.",
    practicalDemo:
      "1. Define a single `--accent: oklch(60% 0.2 265)` token in `:root` and build a button + alert banner using only `color-mix(in oklch, var(--accent) ..., white/black/transparent)`.\n2. Open Chrome DevTools -> Elements -> Styles, click the color swatch next to an `oklch()` value, and inspect the sRGB vs. P3 gamut boundary curve inside the color picker.\n3. Change `--accent` hue from `265` (blue) to `30` (red) or `150` (green) and observe every tint, border, and hover shade adapt automatically.\n4. Compare two badges at `hsl(60 100% 50%)` vs `hsl(240 100% 50%)` against `oklch(60% 0.16 95)` vs `oklch(60% 0.16 260)` to see perceptual uniformity firsthand.",
    realWorldUseCases:
      "Modern design systems (Tailwind v4 uses OKLCH natively for its entire palette) and multi-brand white-label SaaS apps generate entire light/dark hover, border, and subtle surface scales from one customer-supplied brand token via `oklch()` and `color-mix()`.",
    summary:
      "`oklch()` delivers perceptually uniform brightness and wide-gamut vibrancy, while `color-mix()` and relative color syntax let you derive tints, shades, and translucent surfaces directly in native CSS.",
  },
  "Conic Gradients, Repeating Gradients & Mesh Backgrounds": {
    introduction:
      "Linear and radial gradients cover straight fades and circular glows, but CSS also provides **conic gradients** (`conic-gradient()`), **repeating gradients** (`repeating-linear-gradient()`, `repeating-radial-gradient()`, `repeating-conic-gradient()`), and multi-layer gradient compositions known as **mesh backgrounds**. These tools draw pie charts, loading spinners, barber-pole progress stripes, checkerboard patterns, and rich hero backdrops with zero SVG or PNG network requests.\n\nBecause CSS gradients are treated as generated `<image>` values inside `background-image`, they scale infinitely sharp on Retina displays and support hard color stops for crisp geometric artwork.",
    explanation:
      "### How It Works\n- **`conic-gradient(from angle at x y, color stops)`:** Sweeps color stops clockwise around a center point (just like a clock hand, starting at 12 o'clock / `0deg`). Using hard stops (`#2563eb 0 65%, #e2e8f0 0`) turns a box into an instant CSS pie chart or donut ring!\n- **`repeating-linear-gradient()` / `repeating-conic-gradient()`:** Takes a compact pattern slice (e.g., `0 12px, transparent 12px 24px`) and tiles it infinitely across the element—ideal for diagonal caution stripes, ruled notebook paper, or starburst rays.\n- **Layered Mesh Gradients:** Comma-separating multiple `radial-gradient()` layers positioned at different coordinates (`at 15% 20%`, `at 85% 75%`) over a solid base `background-color` produces rich organic hero blurs in ~300 bytes of CSS.\n\n### Key Comparison / Rules\n- **Hard Stops (Zero-Width Transitions):** Repeating the previous stop position (`red 0 40%, gold 40% 100%` or shorthand `red 0 40%, gold 0`) creates razor-sharp edges instead of blurry fades.\n- **`conic-gradient` vs. `radial-gradient`:** `radial-gradient` radiates outward from center to edge; `conic-gradient` rotates around the center angle from `0deg` to `360deg`.\n- **Smooth Gradient Animation Tip:** Standard CSS gradients cannot smoothly transition stop colors unless animated via `@property` custom properties or `background-position` shifting.\n\n### Common Mistakes & Fixes\n- **Forgetting `background-size` or repeating stop bounds on `repeating-linear-gradient`:** If the last stop hits `100%`, it stops repeating! Fix by ending the final stop at a pixel/rem length (e.g., `24px`) instead of `100%`.\n- **Aliased jagged diagonal stripes:** Hard `0px` jumps at `45deg` can look pixelated on 1x monitors. Fix by giving a `0.5px`–`1px` anti-aliasing feather between stripes (`11.5px, transparent 12px`).\n- **Low text contrast over mesh backgrounds:** Bright gradient spots make white text unreadable in one corner. Fix by darkening the base or adding a subtle translucent scrim layer.",
    concepts: [
      {
        term: "conic-gradient()",
        detail: "Sweeps color stops around a central axis from 0deg to 360deg, enabling CSS-only pie charts, color wheels, and metallic sheen effects.",
      },
      {
        term: "Hard Color Stops",
        detail: "Dual-position stop syntax (color 0% 40%) or matching adjacent offsets that eliminate blending to draw sharp geometric segments and stripes.",
      },
      {
        term: "repeating-linear-gradient()",
        detail: "Tiles a finite gradient segment endlessly across an element, replacing image sprites for subtle textures, grids, and striped progress indicators.",
      },
      {
        term: "Layered Mesh Gradients",
        detail: "Stacking multiple offset radial-gradient() declarations in one background-image list to create soft ambient hero lighting with zero bitmap images.",
      },
      {
        term: "Donut Ring Masking",
        detail: "Combining a conic-gradient() progress fill with an inner radial circle or mask-image to produce crisp circular progress indicators.",
      },
    ],
    syntaxBlocks: [
      `/* Pure CSS Pie Chart & Donut Progress Ring with conic-gradient() */\n.pie-chart {\n  width: 160px;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  background: conic-gradient(\n    #2563eb 0% 55%,\n    #10b981 55% 82%,\n    #f59e0b 82% 100%\n  );\n}\n\n.donut-ring {\n  width: 120px;\n  aspect-ratio: 1;\n  border-radius: 50%;\n  background: radial-gradient(white 52%, transparent 53%),\n              conic-gradient(#2563eb 72%, #e2e8f0 0);\n}`,
      `/* Striped Banner & Graph Paper Grid via Repeating Gradients */\n.caution-bar {\n  height: 14px;\n  background: repeating-linear-gradient(\n    -45deg,\n    #f59e0b 0 12px,\n    #fef3c7 12px 24px\n  );\n}\n\n.grid-paper {\n  background-size: 24px 24px;\n  background-image:\n    linear-gradient(to right, rgb(148 163 184 / 0.2) 1px, transparent 1px),\n    linear-gradient(to bottom, rgb(148 163 184 / 0.2) 1px, transparent 1px);\n}`,
      `/* Zero-Image SaaS Hero Mesh Backdrop */\n.hero-mesh {\n  background-color: #0f172a;\n  background-image:\n    radial-gradient(at 15% 20%, rgb(56 189 248 / 0.35) 0, transparent 50%),\n    radial-gradient(at 85% 30%, rgb(168 85 247 / 0.32) 0, transparent 48%),\n    radial-gradient(at 50% 90%, rgb(16 185 129 / 0.25) 0, transparent 55%);\n}`,
    ],
    examples:
      "Example 1 — Animated Conic Spinner:\n// background: conic-gradient(from 0deg, transparent 20%, #3b82f6);\n// Output: Combined with border-radius: 50% and rotation keyframes, renders a smooth tapered loading arc.\n\nExample 2 — CSS Checkerboard Pattern:\n// background: repeating-conic-gradient(#e2e8f0 0% 25%, #ffffff 0% 50%) 50% / 32px 32px;\n// Output: A single 1-line gradient creates a crisp transparency checkerboard grid.\n\nExample 3 — Adding a Gradient Border Ring:\n// Use conic-gradient() behind a slightly inset inner card with 2px padding to create an iridescent border.",
    practicalDemo:
      "1. Create a dashboard widget card showcasing a 3-segment `.pie-chart` and a 72% `.donut-ring` using `conic-gradient()`.\n2. Build a `.hero-mesh` section layering three offset `radial-gradient()` glows over `#0f172a`.\n3. Add a `.caution-bar` below using `repeating-linear-gradient(-45deg, ...)` and inspect how changing pixel stops scales the stripe thickness.\n4. Experiment with adding a `0.5px` soft edge between hard stops to eliminate diagonal pixelation.",
    realWorldUseCases:
      "Analytics dashboards render lightweight KPI donut charts with `conic-gradient()`, developer tools draw canvas grid backgrounds via repeating gradients, and SaaS landing pages generate signature glowing mesh heroes without downloading megabyte background PNGs.",
    summary:
      "`conic-gradient()`, repeating gradients, and layered radial meshes let you craft crisp charts, geometric patterns, and rich ambient backdrops directly in CSS with infinite vector sharpness and tiny payload size.",
  },
  "Multi-Layer Shadows & Elevation Systems": {
    introduction:
      "Single-layer `box-shadow: 0 4px 10px rgba(0,0,0,0.2)` often looks muddy, artificial, and flat because real-world lighting casts both a tight ambient contact shadow near an object's base and a softer, wider key shadow farther out. By stacking comma-separated shadow layers—and combining subtle `1px` inner highlights or dark borders—you can build realistic **multi-layer elevation systems** that communicate UI depth clearly.\n\nJust as importantly, understanding when to switch from `box-shadow` (which always traces the rectangular CSS border box) to `filter: drop-shadow()` (which traces transparent PNG or irregular SVG alpha contours) prevents ugly rectangular halos around custom icons and speech bubbles.",
    explanation:
      "### How It Works\n`box-shadow` accepts a comma-separated list rendered **front to back**:\n`box-shadow: [inset] offset-x offset-y blur-radius spread-radius color;`\n- **Layered Physical Realism:** Combine a tight, low-blur contact shadow (`0 1px 2px`) with one or two progressively larger, softer diffusion shadows (`0 8px 20px -4px`) using tinted slate/brand shadows rather than pure `#000` black.\n- **Negative Spread (`-4px`):** Pulling `spread-radius` negative narrows the shadow slightly inward, keeping vertical drop shadows sleek without bleeding awkwardly out the left and right edges.\n- **`inset` Shadows:** Project shadows *inside* the border box—useful for recessed input fields, subtle top-edge light bevels (`inset 0 1px 0 rgb(255 255 255 / 0.15)`), or overflow scroll indicators.\n- **`filter: drop-shadow()`:** Follows the actual rendered pixel transparency (alpha mask) of the element, including `::before` speech-bubble pointers, irregular `clip-path` shapes, and transparent SVGs.\n\n### Key Comparison / Rules\n- **`box-shadow` vs. `filter: drop-shadow()`:** `box-shadow` supports `spread-radius` and `inset` and performs faster; `drop-shadow()` lacks `spread`/`inset` and cannot trace `inset`, but hugs non-rectangular shapes and `clip-path` cutouts.\n- **Colored Shadows Over Neutral Mud:** Tinting shadows with dark navy/indigo (`rgb(15 23 42 / 0.08)`) looks cleaner on cool surfaces than pure `rgba(0,0,0,...)`.\n- **Dark Mode Elevation:** Shadows vanish against `#0f172a` dark backgrounds! In dark mode, communicate elevation through slightly lighter surface backgrounds and crisp `1px` `inset` top highlights instead of heavy black shadows.\n\n### Common Mistakes & Fixes\n- **Animating `box-shadow` directly on hover:** Triggers expensive browser repaints on every frame. Fix by animating `opacity` on a pre-painted `::after` pseudo-element carrying the hover shadow, or animating `transform: translateY(-2px)`.\n- **Applying `box-shadow` to a `clip-path` hexagon or speech bubble:** `clip-path` slices the `box-shadow` right off! Fix by wrapping the clipped element in a parent carrying `filter: drop-shadow(...)`.\n- **Overusing harsh high-opacity shadows:** Creates dated 2010 UI clutter. Fix by layering 2–3 low-opacity (`0.04–0.12`) shadows with progressively doubled blur.",
    concepts: [
      {
        term: "Multi-Layer Box Shadows",
        detail: "Comma-separated shadow stacks combining a tight contact shadow with softer ambient diffusion layers to mimic realistic physical depth.",
      },
      {
        term: "Negative Spread Radius",
        detail: "Shrinking the shadow footprint inward before applying blur so directional downward shadows stay crisp without flaring wide at the sides.",
      },
      {
        term: "Inset Highlights & Bevels",
        detail: "Internal shadows useful for recessed form inputs, subtle 1px top-edge glass highlights, and dark-mode elevation cues.",
      },
      {
        term: "filter: drop-shadow()",
        detail: "A CSS filter that casts a shadow following an element's alpha transparency silhouette rather than its rectangular CSS box.",
      },
      {
        term: "Elevation Token Hierarchy",
        detail: "Named shadow variables (--shadow-sm, --shadow-md, --shadow-lg) mapping surface z-levels (cards, dropdowns, modals) consistently across an app.",
      },
    ],
    syntaxBlocks: [
      `/* 3-Tier Tinted Multi-Layer Elevation Tokens */\n:root {\n  --shadow-sm: 0 1px 2px rgb(15 23 42 / 0.06);\n  --shadow-md:\n    0 1px 2px rgb(15 23 42 / 0.05),\n    0 6px 16px -4px rgb(15 23 42 / 0.1),\n    0 0 0 1px rgb(15 23 42 / 0.04);\n  --shadow-lg:\n    0 4px 6px -2px rgb(15 23 42 / 0.05),\n    0 20px 35px -8px rgb(15 23 42 / 0.18);\n}\n\n.popover { box-shadow: var(--shadow-lg); }`,
      `/* Recessed Input & Dark-Mode Top Bevel Highlight */\n.input-recessed {\n  box-shadow: inset 0 2px 4px rgb(15 23 42 / 0.06);\n}\n\n.dark-card {\n  background: #1e293b;\n  border: 1px solid rgb(255 255 255 / 0.08);\n  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.12), 0 12px 24px rgb(0 0 0 / 0.4);\n}`,
      `/* Shadowing Irregular SVG / Speech Bubble Shapes */\n.tooltip-bubble {\n  filter: drop-shadow(0 6px 14px rgb(15 23 42 / 0.16));\n}`,
    ],
    examples:
      "Example 1 — Crisp Border-Shadow Hybrid:\n// box-shadow: 0 0 0 1px rgb(15 23 42 / 0.06), 0 8px 20px -4px rgb(15 23 42 / 0.12);\n// Output: Draws a razor-sharp 1px hairline border without altering box dimensions alongside a soft elevation glow.\n\nExample 2 — Shadowing a Clipped Star Badge:\n// .star-wrap { filter: drop-shadow(0 4px 8px rgb(37 99 235 / 0.35)); }\n// .star { clip-path: polygon(...); }\n// Output: The blue shadow hugs every star point cleanly instead of forming a square box.\n\nExample 3 — 60fps Hover Shadow Swap:\n// Paint --shadow-lg on .card::after with opacity: 0, then transition opacity: 1 on .card:hover::after.",
    practicalDemo:
      "1. Define `--shadow-sm`, `--shadow-md`, and `--shadow-lg` variables in `:root` using two to three comma-separated layers with negative spread.\n2. Apply them to three stacked cards (resting card, dropdown menu, modal dialog) to evaluate visual hierarchy.\n3. Create a speech-bubble tooltip using `::after` triangle borders and test `box-shadow` vs. `filter: drop-shadow()` to see `drop-shadow()` trace the triangle.\n4. Add a dark theme section using `inset 0 1px 0 rgb(255 255 255 / 0.12)` for crisp dark-mode card edges.",
    realWorldUseCases:
      "Design systems like Stripe, Linear, and Tailwind CSS rely on multi-layered low-opacity shadows paired with 1px translucent hairline rings to make overlapping dropdowns, command palettes, and modals feel tactile without harsh edges.",
    summary:
      "Realistic CSS elevation combines tight contact shadows with negative-spread ambient layers and subtle hairline borders, while `filter: drop-shadow()` handles transparent SVGs and clipped shapes.",
  },
  "Blend Modes & CSS Filter Effects": {
    introduction:
      "Photoshop-grade color compositing, frosted glass navigation bars, duotone hero photos, and seamless logo knockout effects no longer require pre-edited bitmap assets. CSS **`mix-blend-mode`**, **`background-blend-mode`**, **`filter`**, and **`backdrop-filter`** perform real-time pixel math directly on the GPU compositor.\n\nUsed thoughtfully, blend modes harmonize mismatched brand photos, `backdrop-filter: blur()` keeps sticky headers legible over scrolling photography, and CSS filters power hover image enhancements and graceful skeleton blurs.",
    explanation:
      "### How It Works\n- **`mix-blend-mode`:** Blends an entire element (including text and images) with whatever pixels sit *behind* it in the same stacking context—popular modes include `multiply` (drops white backgrounds to transparent!), `screen` (drops black!), `overlay`, and `difference`.\n- **`isolation: isolate`:** Creates a fresh stacking context on a parent container so `mix-blend-mode` stops blending with the page background behind the component.\n- **`background-blend-mode`:** Blends multiple `background-image` layers and `background-color` inside a single element (e.g., applying a `multiply` tint over a grayscale hero photograph).\n- **`filter` vs. `backdrop-filter`:** `filter` (`blur()`, `brightness()`, `contrast()`, `grayscale()`, `saturate()`) modifies the element itself and all its children. `backdrop-filter` leaves the element's text sharp while blurring/saturating everything **behind** its semi-transparent background.\n\n### Key Comparison / Rules\n- **`multiply` vs. `screen`:** `multiply` darkens and makes pure white (`#fff`) invisible—ideal for black-on-white logos over light cards. `screen` lightens and makes pure black (`#000`) invisible—ideal for lens flares and white logos on dark banners.\n- **`filter` vs. `backdrop-filter`:** Never apply `filter: blur(8px)` to a modal container expecting frosted glass—it blurs your modal text too! Always apply `backdrop-filter: blur(12px)` paired with a semi-transparent `background: rgb(255 255 255 / 0.72)`.\n- **Performance Caution:** Heavy `backdrop-filter: blur(30px)` over large scrolling areas taxes mobile GPUs; keep blur radii moderate (`8px–16px`) and combine with `saturate(180%)` for crisp Apple-style translucency.\n\n### Common Mistakes & Fixes\n- **Using `backdrop-filter` with an opaque `background: white`:** You cannot see behind an opaque background! Fix by lowering background alpha (`rgb(255 255 255 / 0.75)`).\n- **Unexpected color inversion from `mix-blend-mode` leaking to `<body>`:** Without a boundary, text blends with `html` background. Fix by placing `isolation: isolate` on the parent component wrapper.\n- **Overwriting multiple filters with a second rule:** `.img:hover { filter: brightness(1.1); }` wipes out an existing `grayscale(100%)` unless both functions are listed or parameterized via CSS variables.",
    concepts: [
      {
        term: "mix-blend-mode",
        detail: "Blends an element's painted pixels mathematically against underlying layers in its stacking context using modes like multiply, screen, overlay, or difference.",
      },
      {
        term: "isolation: isolate",
        detail: "Establishes a contained stacking context so descendant mix-blend-mode elements blend only with siblings inside that wrapper rather than escaping to the document backdrop.",
      },
      {
        term: "background-blend-mode",
        detail: "Composites multiple background-image gradients and background-color layers together inside one single element.",
      },
      {
        term: "CSS filter Pipeline",
        detail: "Applies post-processing effects (blur, grayscale, contrast, saturate, hue-rotate) to an element and its visual descendants.",
      },
      {
        term: "backdrop-filter Glassmorphism",
        detail: "Applies blur and color filters strictly to the area behind an element's semi-transparent background, keeping foreground typography razor-sharp.",
      },
    ],
    syntaxBlocks: [
      `/* Frosted Glass Sticky Header with backdrop-filter */\n.glass-header {\n  position: sticky;\n  top: 0;\n  background: rgb(255 255 255 / 0.72);\n  backdrop-filter: blur(12px) saturate(160%);\n  border-bottom: 1px solid rgb(15 23 42 / 0.08);\n}`,
      `/* Duotone Photo Card via background-blend-mode & isolation */\n.duotone-hero {\n  isolation: isolate;\n  background-image: url("/photo.jpg");\n  background-color: #2563eb;\n  background-blend-mode: luminosity;\n  background-size: cover;\n}\n\n/* White-background partner logo seamlessly knocked out on light cards */\n.partner-logo {\n  mix-blend-mode: multiply;\n}`,
      `/* Filter Hover Polish Using CSS Variable Parameters */\n.gallery-img {\n  --img-gray: 100%;\n  --img-scale: 1;\n  filter: grayscale(var(--img-gray)) contrast(1.05);\n  transition: filter 220ms ease;\n}\n\n.gallery-img:hover {\n  --img-gray: 0%;\n}`,
    ],
    examples:
      "Example 1 — Knocking Out White Logo Backgrounds:\n// .logo-jpg { mix-blend-mode: multiply; }\n// Output: A logo saved as a white-background JPEG blends seamlessly onto a light gray card with zero white box.\n\nExample 2 — Self-Adapting Hero Headline:\n// h1.invert-text { color: white; mix-blend-mode: difference; }\n// Output: White text automatically flips dark wherever it overlaps light background shapes.\n\nExample 3 — Monochrome Logo Strip Hover:\n// .client-logo { filter: grayscale(1) opacity(0.65); } -> :hover { filter: grayscale(0) opacity(1); }",
    practicalDemo:
      "1. Build a tall scrollable page with colorful cards and place a `.glass-header` at the top using `position: sticky`, `background: rgb(255 255 255 / 0.7)`, and `backdrop-filter: blur(12px) saturate(160%)`.\n2. Scroll content underneath the header and toggle `backdrop-filter` on/off in DevTools to inspect text legibility.\n3. Wrap a `mix-blend-mode: multiply` badge inside a card with and without `isolation: isolate` to observe stacking boundary containment.\n4. Add a grayscale-to-color image hover transition using `filter: grayscale(100%)`.",
    realWorldUseCases:
      "macOS/iOS-inspired navigation bars, floating command palettes, partner logo strips (`grayscale` + `multiply`), and creative editorial duotone covers use CSS blend modes and filters instead of shipping multiple pre-processed image variants.",
    summary:
      "`mix-blend-mode` and `background-blend-mode` composite layers seamlessly (anchored by `isolation: isolate`), `filter` adjusts element pixels, and `backdrop-filter` powers crisp frosted-glass surfaces.",
  },
  "CSS clip-path, Shapes & Masks": {
    introduction:
      "Web elements always occupy rectangular layout boxes in the DOM, yet visually interfaces often feature angled hero dividers, hexagonal avatars, smooth image fade-outs, and magazine prose wrapping gracefully around circular portraits. CSS **`clip-path`**, **`mask-image`**, and **`shape-outside`** break layouts free from rigid rectangles without touching SVG editors or cutting transparent PNGs.\n\nUnderstanding the distinction between crisp vector clipping (`clip-path`), alpha/gradient transparency masking (`mask-image`), and text-flow wrapping (`shape-outside`) equips you to build expressive layouts with minimal markup.",
    explanation:
      "### How It Works\n- **`clip-path`:** Defines a visible geometric boundary using functions like `circle()`, `ellipse()`, `inset(top right bottom left round radius)`, `polygon(x1 y1, x2 y2, ...)`, or `path(...)`. Everything outside the boundary is clipped away invisibly—and pointer events outside the clipped region are ignored!\n- **`mask-image`:** Uses an SVG, PNG alpha channel, or CSS gradient (`linear-gradient(to bottom, black 60%, transparent)`) as a transparency mask. Unlike `clip-path`, masks support **soft feathered fades** and semi-transparent transitions.\n- **`shape-outside`:** Applied to a `float: left` or `float: right` element (e.g., `shape-outside: circle(50%)`), forcing adjacent prose text lines to curve snugly around the shape instead of following its square margin box.\n\n### Key Comparison / Rules\n- **`clip-path` vs. `mask-image`:** Use `clip-path` for sharp geometric polygons, diagonal banners, and reveal animations (you can smoothly animate between two `polygon()` shapes with matching vertex counts!). Use `mask-image` whenever you need soft opacity fades, vignette edges, or icon tinting via `background-color` + `mask-image: url(icon.svg)`.\n- **Layout Box Remains Rectangular:** Neither `clip-path` nor `mask-image` changes how neighboring Flexbox/Grid items measure the element's width and height.\n- **`overflow: hidden` vs. `clip-path: inset()`:** `clip-path: inset(0 round 16px)` clips descendants cleanly without creating a scroll container, preserving `position: sticky` inside.\n\n### Common Mistakes & Fixes\n- **Animating `clip-path: polygon()` with mismatched point counts:** Morphing a 3-point triangle into a 4-point rectangle snaps abruptly instead of interpolating! Fix by representing the triangle as a 4-point polygon with two overlapping vertices.\n- **Forgetting `float` when using `shape-outside`:** `shape-outside` only affects inline text wrapping around **floated** elements. Fix by pairing `float: left; shape-outside: circle(50%);`.\n- **Confusing white vs. black in CSS `mask-image`:** By default (`mask-mode: alpha`), **opaque pixels (`black` or any solid color) keep content visible, while `transparent` hides it**—white does NOT mean visible unless luminance mode is set!",
    concepts: [
      {
        term: "clip-path Vector Clipping",
        detail: "Slices an element to a geometric circle, inset, or coordinate polygon; anything outside the path becomes invisible and non-clickable.",
      },
      {
        term: "mask-image Alpha Masking",
        detail: "Modulates element visibility pixel-by-pixel using gradients or alpha images, enabling soft fade-outs and CSS-tinted SVG icons.",
      },
      {
        term: "shape-outside Text Flow",
        detail: "Overrides the rectangular float box of a floated image or graphic so surrounding text wraps along circles, ellipses, or polygons.",
      },
      {
        term: "Matched-Vertex Morphing",
        detail: "Ensuring starting and ending polygon() definitions share the exact same number of coordinate pairs so CSS transitions animate smoothly.",
      },
      {
        term: "CSS Icon Tinting Pattern",
        detail: "Setting background-color: currentColor paired with mask-image: url(icon.svg) to recolor monochrome SVG icons dynamically via CSS text color.",
      },
    ],
    syntaxBlocks: [
      `/* Diagonal Hero Section & Hexagonal Avatar via clip-path */\n.angled-hero {\n  background: linear-gradient(135deg, #1d4ed8, #7c3aed);\n  padding: 5rem 2rem 7rem;\n  clip-path: polygon(0 0, 100% 0, 100% 86%, 0 100%);\n}\n\n.hex-avatar {\n  width: 140px;\n  aspect-ratio: 1;\n  object-fit: cover;\n  clip-path: polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%);\n}`,
      `/* Soft Horizontal Scroll Fade & Dynamic SVG Icon via mask-image */\n.scroll-strip {\n  overflow-x: auto;\n  mask-image: linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent);\n}\n\n.icon-check {\n  display: inline-block;\n  width: 20px;\n  height: 20px;\n  background-color: currentColor;\n  mask: url("/icons/check.svg") no-repeat center / contain;\n}`,
      `/* Editorial Curved Text Wrap Around Circular Author Photo */\n.author-portrait {\n  float: left;\n  width: 150px;\n  height: 150px;\n  border-radius: 50%;\n  margin: 0 1.5rem 0.5rem 0;\n  shape-outside: circle(50%);\n}`,
    ],
    examples:
      "Example 1 — Smooth Fade-Out Image Bottom:\n// img.fade-bottom { mask-image: linear-gradient(to bottom, black 55%, transparent 100%); }\n// Output: Bottom 45% of the photo dissolves smoothly into whatever background sits behind it.\n\nExample 2 — Hover Reveal Wipe:\n// .panel { clip-path: inset(0 100% 0 0); transition: clip-path 300ms ease; }\n// .panel.open { clip-path: inset(0 0 0 0); }\n// Output: Unmasks content cleanly from left to right without shifting layout.\n\nExample 3 — Color-Changing CSS Mask Icon:\n// .btn:hover .icon-check changes color on .btn and currentColor updates the masked icon instantly.",
    practicalDemo:
      "1. Create a hero `<section class=\"angled-hero\">` and apply `clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%)`.\n2. Open Chrome DevTools -> Elements -> Styles, click the small **polygon icon** next to `clip-path`, and drag the live vertex handles visually in the browser!\n3. Create a horizontal pill tag list and apply `mask-image: linear-gradient(...)` to fade both left and right edges softly.\n4. Float a circular image inside a paragraph and toggle `shape-outside: circle(50%)` to watch text wrap around the curve.",
    realWorldUseCases:
      "Design systems use `mask-image` + `currentColor` for single-asset themeable icon libraries, horizontal carousels use gradient masks to hint scrollable overflow, and marketing sites use `clip-path` for diagonal section dividers and GPU-friendly reveal wipes.",
    summary:
      "`clip-path` cuts crisp geometric boundaries, `mask-image` enables soft alpha gradients and themeable SVG icons, and `shape-outside` wraps editorial prose smoothly around floated curves.",
  },
  "Responsive Media Framing: object-fit & object-position": {
    introduction:
      "User-uploaded profile photos, e-commerce product shots, and CMS blog thumbnails rarely arrive in uniform dimensions—one photo is a tall `9:16` portrait while the next is an ultrawide `21:9` panorama. Dropping mismatched images into fixed-size card grids stretches faces into distorted ovals unless you master **`object-fit`** and **`object-position`**.\n\nWorking alongside CSS `aspect-ratio`, `object-fit` brings the familiar power of `background-size: cover` directly to semantic `<img>` and `<video>` elements—preserving native `alt` accessibility, lazy loading, and SEO while guaranteeing distortion-free framing.",
    explanation:
      "### How It Works\n`object-fit` instructs a replaced element (`<img>`, `<video>`) how to scale its intrinsic media inside its CSS layout box:\n- **`fill` (default):** Stretches or squashes width and height independently to fill the box—almost always undesirable for photos.\n- **`cover`:** Scales media proportionally until the entire box is filled, cropping any excess overhang cleanly without distortion.\n- **`contain`:** Scales media proportionally until the entire image fits inside the box without cropping, leaving letterbox space if aspect ratios differ.\n- **`scale-down`:** Picks whichever is smaller between `none` (natural size) and `contain`—preventing tiny icons from blowing up blurry.\n- **`object-position`:** Controls the focal anchor inside `cover` or `contain` (default `50% 50%`). Setting `object-position: center top` (or `50% 20%`) prevents portraits from getting their heads chopped off!\n\n### Key Comparison / Rules\n- **`<img>` + `object-fit: cover` vs. `background-image: cover`:** Always prefer semantic `<img>` for content photos (supports `alt`, `loading=\"lazy\"`, `srcset`, right-click save, and faster LCP discovery). Reserve `background-image` strictly for decorative textures.\n- **Requires Explicit Box Dimensions:** `object-fit: cover` has zero effect unless the `<img>` itself is given constrained dimensions—typically `width: 100%; aspect-ratio: 16 / 9;` or fixed `width`/`height`.\n- **HTML `width`/`height` Reset Caveat:** Remember to keep `height: auto` or override height alongside `aspect-ratio` so responsive scaling doesn't lock one axis.\n\n### Common Mistakes & Fixes\n- **Using `object-fit: cover` without setting both width and height/aspect-ratio:** The image simply expands to its natural ratio and never crops! Fix by pairing `width: 100%; aspect-ratio: 4 / 3; object-fit: cover;`.\n- **Cropping the top of people's heads in avatars:** Default `50% 50%` centers vertically, slicing foreheads in tall portraits. Fix by setting `object-position: 50% 20%;` or `top`.\n- **Using `cover` on product packaging or charts:** Cropping cuts off product edges or chart labels! Fix by using `object-fit: contain` inside a padded neutral card frame.",
    concepts: [
      {
        term: "object-fit: cover",
        detail: "Uniformly scales media to fill its entire container box while preserving aspect ratio and cropping overhanging edges—never stretching faces or shapes.",
      },
      {
        term: "object-fit: contain & scale-down",
        detail: "contain preserves 100% of the image uncropped inside the box; scale-down avoids upscaling images smaller than their container.",
      },
      {
        term: "object-position Focal Point",
        detail: "Adjusts horizontal and vertical alignment inside the replaced element's box (e.g., 50% 20% or top) to protect important subjects from cropping.",
      },
      {
        term: "Semantic <img> Over Background Hacks",
        detail: "Delivering content imagery through <img> + object-fit preserves screen-reader alt text, responsive srcset selection, and browser preload priority.",
      },
      {
        term: "aspect-ratio Coupling",
        detail: "Pairing width: 100% with aspect-ratio: 16 / 9 guarantees uniform grid card heights and reserves exact space before images finish downloading.",
      },
    ],
    syntaxBlocks: [
      `/* Uniform Blog Card Thumbnails Regardless of Source Dimensions */\n.card-thumb {\n  display: block;\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n  object-position: center;\n  border-radius: 10px 10px 0 0;\n}`,
      `/* Portrait-Safe Circular Avatar & Full-Bleed Background Video */\n.avatar {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  object-fit: cover;\n  object-position: 50% 20%; /* Protects head/face framing */\n}\n\n.hero-video {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}`,
      `/* E-Commerce Product Gallery: Never Crop Product Boxes */\n.product-frame {\n  width: 100%;\n  aspect-ratio: 1 / 1;\n  padding: 1rem;\n  background: #f8fafc;\n  object-fit: contain;\n}`,
    ],
    examples:
      "Example 1 — Fixing Squashed Grid Photos:\n// Before: img { width: 100%; height: 220px; } -> squashes portraits horizontally!\n// After:  img { width: 100%; height: 220px; object-fit: cover; } -> crisp, undistorted crop.\n\nExample 2 — Focal-Point Override via Data/CSS Variable:\n// .media { object-fit: cover; object-position: var(--focal, 50% 50%); }\n// Output: CMS editors can set style=\"--focal: 80% 30%\" per photo without custom CSS classes.\n\nExample 3 — Partner Logo Strip Containment:\n// .partner-img { width: 140px; height: 48px; object-fit: contain; }\n// Output: Wide and square company logos align cleanly at uniform visual bounds without clipping.",
    practicalDemo:
      "1. Create a 3-column grid containing three wildly different images: a tall portrait, a wide landscape, and a square icon.\n2. Give every `<img>` `width: 100%; aspect-ratio: 4 / 3;` and inspect how the browser stretches them when `object-fit` is omitted (`fill`).\n3. Add `object-fit: cover` to restore natural proportions, then apply `object-position: 50% 15%` to the portrait to keep the subject's face centered.\n4. Switch one product box card to `object-fit: contain` with `background: #f1f5f9` to compare cropping vs. full visibility.",
    realWorldUseCases:
      "E-commerce storefronts (`contain` for product SKUs, `cover` for lifestyle banners), social media feeds (avatar circles with `object-position: top`), and hero video backgrounds universally rely on `object-fit` + `aspect-ratio`.",
    summary:
      "Combine `aspect-ratio` with `object-fit: cover` (for crops) or `contain` (for full products/logos) and `object-position` focal anchors to display unpredictable user media on semantic `<img>` tags with zero distortion.",
  },
  "CSS Counters, Custom Lists & Styling Links": {
    introduction:
      "Long technical documentation, legal contracts, and multi-step tutorials frequently need hierarchical numbering (`1.1`, `1.2`, `2.1`) that updates automatically whenever an author inserts or removes a section. Rather than hardcoding numbers in HTML or running JavaScript loops, **CSS Counters** track and format hierarchical numbers dynamically using `counter-reset`, `counter-increment`, and `counter()`.\n\nAlongside structured lists, modern CSS gives designers refined control over link underlines (`text-underline-offset`, `text-decoration-thickness`, `text-decoration-skip-ink`) so hyperlinks feel crisp and legible rather than colliding awkwardly with descenders like `g`, `p`, and `y`.",
    explanation:
      "### How It Works\n- **CSS Counters:** Work like variables stored directly inside the CSS layout tree:\n  - `counter-reset: section;` initializes (or resets) a named counter to `0` on a parent container.\n  - `counter-increment: section;` adds `1` (or a custom step like `counter-increment: section 2;`) each time a matching element appears.\n  - `content: counter(section) \". \";` (or `counters(item, \".\")` for nested lists!) prints the number inside `::before`.\n- **Customizing Lists (`list-style`, `::marker`):** While `list-style-type` supports built-in numbering (`decimal`, `upper-roman`, `lower-alpha`), pairing `@counter-style` or CSS counters unlocks styled circular step badges (`1`, `2`, `3`).\n- **Modern Link Underline Controls:**\n  - `text-decoration-thickness`: Sets exact stroke weight (`2px` or `0.1em`).\n  - `text-underline-offset`: Pushes the underline comfortably below the text baseline (`0.2em` or `4px`).\n  - `text-decoration-skip-ink: auto`: Automatically breaks the underline neatly around descenders (`g`, `j`, `p`, `q`, `y`).\n\n### Key Comparison / Rules\n- **`counter()` vs. `counters()`:** `counter(name)` outputs the single innermost counter value; `counters(name, \".\")` joins all nested counter scopes with a separator (e.g., `1.2.3`)—ideal for nested `<ol>` legal outlines!\n- **Accessibility of `list-style: none`:** In Safari/VoiceOver, `list-style: none` can strip list semantics from `<ul>`/`<ol>`. Fix by either keeping `role=\"list\"` on the HTML list or using `list-style: \"\";` instead of `none`.\n- **Keep Link Underlines Distinct:** Never remove underlines from inline body links unless another unmistakable non-color visual indicator remains (WCAG 1.4.1 Use of Color).\n\n### Common Mistakes & Fixes\n- **Resetting the counter on the same element that increments it (`h2 { counter-reset: sec; counter-increment: sec; }`):** Every `h2` resets to 0 before incrementing to 1, printing `1, 1, 1`! Fix by placing `counter-reset` on the *parent container* (`article` or `body`).\n- **Using `border-bottom` for link underlines:** `border-bottom` ignores `text-decoration-skip-ink` and wraps awkwardly on multi-line links. Fix by using `text-decoration` + `text-underline-offset`.\n- **Hiding counters inside `display: none` items:** Note that `display: none` elements do NOT increment CSS counters, whereas `visibility: hidden` elements still do.",
    concepts: [
      {
        term: "counter-reset & counter-increment",
        detail: "CSS properties that initialize named counters on a parent scope and advance them per matching element in document order.",
      },
      {
        term: "counter() & counters()",
        detail: "CSS functions used inside ::before content to render either a flat counter value or dot-joined nested hierarchy numbers like 1.2.1.",
      },
      {
        term: "text-underline-offset",
        detail: "Shifts a link's underline downward from the baseline so underlines breathe cleanly beneath body copy instead of slicing glyphs.",
      },
      {
        term: "text-decoration-thickness & skip-ink",
        detail: "Controls underline stroke width and automatically carves subtle gaps around descending characters (g, p, y) for clean legibility.",
      },
      {
        term: "Safari list-style Accessibility Rule",
        detail: "Preserving screen-reader list announcements when hiding default bullets by retaining role='list' or styling ::marker directly.",
      },
    ],
    syntaxBlocks: [
      `/* Automatic Multi-Level Section Numbering (1, 1.1, 1.2) */\n.doc-article {\n  counter-reset: h2-count;\n}\n\n.doc-article h2 {\n  counter-reset: h3-count;\n  counter-increment: h2-count;\n}\n\n.doc-article h2::before {\n  content: counter(h2-count) ". ";\n  color: #2563eb;\n}\n\n.doc-article h3 {\n  counter-increment: h3-count;\n}\n\n.doc-article h3::before {\n  content: counter(h2-count) "." counter(h3-count) " ";\n}`,
      `/* Nested Legal Outline with counters() */\nol.legal { counter-reset: clause; list-style: none; }\nol.legal li { counter-increment: clause; }\nol.legal li::before {\n  content: counters(clause, ".") " ";\n  font-weight: 700;\n}`,
      `/* Crisp, Accessible Editorial Link Underlines */\n.prose a {\n  color: #1d4ed8;\n  text-decoration-line: underline;\n  text-decoration-color: rgb(29 78 216 / 0.4);\n  text-decoration-thickness: 2px;\n  text-underline-offset: 0.22em;\n  text-decoration-skip-ink: auto;\n  transition: text-decoration-color 150ms ease;\n}\n\n.prose a:hover {\n  text-decoration-color: currentColor;\n}`,
    ],
    examples:
      "Example 1 — Circular Numbered Step List:\n// .steps { counter-reset: step; } .steps li { counter-increment: step; }\n// .steps li::before { content: counter(step); display: inline-grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #2563eb; color: #fff; }\n// Output: Auto-numbered circular blue step badges.\n\nExample 2 — Reversed Countdown Counter:\n// counter-reset: item 6; counter-increment: item -1;\n// Output: Counts downward 5, 4, 3, 2, 1 automatically.\n\nExample 3 — Clean Multi-Line Link Underline:\n// text-underline-offset: 4px; text-decoration-thickness: 1.5px; renders smoothly across wrapped lines.",
    practicalDemo:
      "1. Create a technical doc page with `<article class=\"doc-article\">` containing three `<h2>` sections, each holding two `<h3>` subheadings and `<p>` blocks with inline links.\n2. Wire `counter-reset` and `counter-increment` to auto-generate `1.`, `1.1`, `1.2`, `2.`, `2.1` prefixes.\n3. Insert a new `<h2>` in the middle of the HTML and confirm every subsequent section and subsection renumbers automatically.\n4. Style `.prose a` with `text-underline-offset`, `text-decoration-thickness`, and subtle hover color transitions.",
    realWorldUseCases:
      "Technical specifications (W3C/MDN docs), legal terms-of-service clauses, onboarding step wizards, and editorial blogs like Medium/Substack use CSS counters and fine-tuned underline offsets for publication-grade typography.",
    summary:
      "CSS counters automate flat and nested section numbering (`counter()` / `counters()`) directly from DOM order, while `text-underline-offset`, `text-decoration-thickness`, and `skip-ink` elevate hyperlink legibility.",
  },
  "UI Cursor, User-Select, Accent-Color & Scrollbars": {
    introduction:
      "Polished web applications feel responsive in subtle micro-interactions that users notice subconsciously: native checkboxes matching brand colors, crisp text-cursor colors, non-selectable icon buttons, disabled click-through overlays, and sleek scrollbars that never jolt the layout horizontally when content overflows.\n\nCSS provides lightweight native properties—`accent-color`, `caret-color`, `cursor`, `user-select`, `pointer-events`, `scrollbar-gutter`, and `scrollbar-color`—that deliver OS-integrated UI polish in single lines without fragile JavaScript DOM replacements.",
    explanation:
      "### How It Works\n- **`accent-color`:** Re-tints native HTML `<input type=\"checkbox\">`, `<input type=\"radio\">`, `<input type=\"range\">`, and `<progress>` controls to your brand color—automatically picking a high-contrast white or black checkmark!\n- **`caret-color`:** Changes the blinking text insertion cursor color inside `<input>`, `<textarea>`, and `contenteditable` blocks.\n- **`cursor`:** Communicates affordance (`pointer` for links/clickable cards, `grab`/`grabbing` for draggable items, `not-allowed` for disabled states, `text` for selectable copy).\n- **`user-select`:** Prevents accidental blue text highlighting when users double-click interactive buttons or drag sliders (`user-select: none`), or enables one-click full-token copying (`user-select: all`).\n- **`pointer-events: none`:** Makes an element (such as a floating decorative watermark or loading overlay) completely transparent to mouse/touch hits so clicks pass straight through to elements underneath.\n- **`scrollbar-gutter: stable` & `scrollbar-color`:** `scrollbar-gutter: stable` reserves scrollbar width permanently so pages don't shift left by 15px when navigating from a short page to a tall scrolling page! `scrollbar-color` and `scrollbar-width` style scrollbars across Firefox, Chrome, and Edge.\n\n### Key Comparison / Rules\n- **`cursor: pointer` Discipline:** Use `cursor: pointer` on `<button>`, `<a>`, and clickable triggers—not on static headings or non-interactive cards, which misleads users.\n- **`user-select: none` Caution:** Never apply `user-select: none` to article text or error codes; blocking copy-paste frustrates users.\n- **`pointer-events: none` on Disabled Links:** Native `<button disabled>` ignores clicks, whereas `<a class=\"disabled\">` still navigates unless `pointer-events: none` (plus `aria-disabled=\"true\"` and `tabindex=\"-1\"`) is handled properly.\n\n### Common Mistakes & Fixes\n- **Using non-standard `::-webkit-scrollbar` alone:** Fails in Firefox and breaks OS accessibility settings. Fix by adopting standard `scrollbar-width: thin` and `scrollbar-color: thumb track`.\n- **Disabling text selection globally (`* { user-select: none; }`):** Breaks copying addresses, order IDs, and code snippets. Fix by scoping `user-select: none` strictly to buttons, tabs, and drag handles.\n- **Page centering jump between short and long routes:** Switching routes adds/removes the vertical scrollbar, shifting `margin: auto` content by ~7.5px. Fix by setting `html { scrollbar-gutter: stable; }`.",
    concepts: [
      {
        term: "accent-color",
        detail: "Styles the primary brand tint of native checkboxes, radio buttons, range sliders, and progress bars while preserving built-in accessibility and high contrast.",
      },
      {
        term: "caret-color",
        detail: "Sets the color of the blinking insertion caret inside editable inputs and textareas to harmonize with light or dark themes.",
      },
      {
        term: "pointer-events: none",
        detail: "Allows pointer clicks, hovers, and taps to pass directly through decorative overlays or hidden layers to underlying interactive controls.",
      },
      {
        term: "user-select (none vs. all)",
        detail: "Controls whether users can highlight text: none prevents accidental double-click selection on UI buttons, while all selects an entire API key or URL on one click.",
      },
      {
        term: "scrollbar-gutter & scrollbar-color",
        detail: "Standard CSS properties that reserve consistent gutter space to eliminate layout shift (scrollbar-gutter: stable) and customize scrollbar thumb/track colors.",
      },
    ],
    syntaxBlocks: [
      `/* Native Brand Form Controls & Caret Polish */\n:root {\n  accent-color: #2563eb; /* Automatically colors checkbox, radio, range & progress */\n}\n\ninput, textarea {\n  caret-color: #2563eb;\n}\n\n.api-token {\n  user-select: all; /* Single click highlights entire token for easy copy */\n  font-family: monospace;\n}`,
      `/* Zero-Jump Page Centering & Clean Standard Scrollbars */\nhtml {\n  scrollbar-gutter: stable;\n}\n\n.code-panel {\n  max-height: 280px;\n  overflow-y: auto;\n  scrollbar-width: thin;\n  scrollbar-color: #94a3b8 transparent;\n}`,
      `/* Interactive Micro-Affordances & Click-Through Decorative Watermark */\n.btn {\n  cursor: pointer;\n  user-select: none;\n}\n\n.drag-handle { cursor: grab; }\n.drag-handle:active { cursor: grabbing; }\n\n.card-watermark {\n  position: absolute;\n  inset: 0;\n  pointer-events: none; /* Never blocks clicks on buttons inside the card */\n}`,
    ],
    examples:
      "Example 1 — One-Click Copyable License Key:\n// <code class=\"license-key\">VNX-9942-ABCD</code> with user-select: all;\n// Output: Clicking anywhere on the code snippet selects the whole key immediately.\n\nExample 2 — Preventing Layout Jump on Modal Open:\n// html { scrollbar-gutter: stable; }\n// Output: Even when a modal sets body { overflow: hidden; }, the page behind never jerks horizontally.\n\nExample 3 — Non-Blocking SVG Confetti Overlay:\n// .confetti-layer { position: fixed; inset: 0; pointer-events: none; }\n// Output: Users can click \"Continue\" underneath celebratory animations immediately.",
    practicalDemo:
      "1. Build a mini settings form with checkboxes, radio buttons, a `<input type=\"range\">`, a `<progress>` bar, and a `<code>` API token.\n2. Set `accent-color: #7c3aed` and `caret-color: #7c3aed` on the form and verify all native widgets re-theme instantly.\n3. Add `user-select: all` to the `<code>` API token and click it once to confirm the entire string highlights.\n4. Add `html { scrollbar-gutter: stable; }` and toggle a container height above/below `100vh` to confirm zero horizontal layout shift.",
    realWorldUseCases:
      "Developer dashboards (one-click `user-select: all` API keys, thin themed code-box scrollbars), SPAs (`scrollbar-gutter: stable` across routes), and modern form kits (`accent-color`) use these micro-UX properties across production apps.",
    summary:
      "`accent-color` and `caret-color` theme native controls effortlessly, `user-select` and `pointer-events` refine click and copy interactions, and `scrollbar-gutter: stable` eliminates horizontal scrollbar layout jumps.",
  },
  "Display Modes: Block, Inline, Inline-Block & Flow-Root": {
    introduction:
      "Every HTML element sits inside a formatting context that dictates whether boxes stack vertically, wrap inline alongside text, respect explicit `width`/`height` rules, or contain floated descendants. While `block`, `inline`, and `inline-block` are familiar primitives, subtle layout bugs—like floated thumbnails escaping their parent card or child margins leaking above a header—stem from misunderstanding **Block Formatting Contexts (BFC)**.\n\nModern CSS introduces **`display: flow-root`**, a purpose-built display value that establishes a clean self-contained Block Formatting Context without the clipping side effects of `overflow: hidden` or legacy `.clearfix::after` pseudo-element hacks.",
    explanation:
      "### How It Works\nThe classic `display` outer/inner model governs how an element interacts with siblings and children:\n- **`block`:** Forces line breaks before and after, expands horizontally to fill available inline width, and honors all `margin`, `padding`, `width`, and `height` rules.\n- **`inline`:** Flows inside text lines without breaking lines; ignores `width`, `height`, `margin-top`, and `margin-bottom`. Horizontal padding works, while vertical padding paints visually without pushing adjacent lines vertically!\n- **`inline-block`:** Flows inline like text (wrapping when space runs out) while establishing an internal block box that respects `width`, `height`, and all four margins.\n- **`display: flow-root`:** Behaves externally like a standard `block`, while creating an independent **Block Formatting Context (BFC)** internally. A BFC automatically expands to wrap floated children, prevents child margins from collapsing through the parent's top/bottom edges, and stops adjacent floats from overlapping.\n\n### Key Comparison / Rules\n- **`display: flow-root` vs. `overflow: hidden` for BFC:** Historically developers added `overflow: hidden` to contain floats or stop margin collapse, which accidentally clipped dropdowns, box shadows, and broke `position: sticky`. `display: flow-root` creates the exact same BFC with zero overflow clipping!\n- **`inline-block` Whitespace Gap:** Putting `display: inline-block` items on separate lines in HTML renders a ~4px space-character gap between them; use `display: flex` with `gap` for modern horizontal toolbars instead.\n- **`display: contents` Caution:** Removes the element's box so its children participate directly in the parent Grid/Flex, though older screen-reader bugs make testing essential when used on interactive landmarks.\n\n### Common Mistakes & Fixes\n- **Setting `width: 120px; height: 40px;` on an inline `<span>` or `<a>`:** The browser silently ignores both dimensions. Fix by setting `display: inline-block` (or placing it inside a `flex` container).\n- **Parent card collapsing to `0px` height around a floated image:** Floats leave normal flow unless contained. Fix by adding `display: flow-root` to the parent card.\n- **Applying `padding: 12px` to an inline badge inside tightly packed lines:** Vertical padding bleeds onto surrounding lines of text. Fix by switching the badge to `display: inline-block` or increasing `line-height`.",
    concepts: [
      {
        term: "Block Formatting Context (BFC)",
        detail: "An isolated layout region where blocks stack vertically, floats are fully contained inside parent bounds, and internal margins cannot escape to collapse with outside siblings.",
      },
      {
        term: "display: flow-root",
        detail: "A modern block display mode whose sole job is establishing a clean BFC—replacing legacy clearfix hacks and side-effect-prone overflow: hidden tricks.",
      },
      {
        term: "Inline vs. Inline-Block Box Rules",
        detail: "Pure inline elements ignore width, height, and vertical margins, whereas inline-block elements flow inline while honoring explicit dimensions and all four margin sides.",
      },
      {
        term: "Float Exclusion & Containment",
        detail: "Setting display: flow-root on a sibling beside a float prevents text from wrapping awkwardly underneath the float, creating clean two-column alignment.",
      },
      {
        term: "Baseline Alignment of Inline-Block",
        detail: "Inline-block boxes align to the text baseline by default, occasionally leaving a tiny 3–4px descender gap unless adjusted with vertical-align: middle or top.",
      },
    ],
    syntaxBlocks: [
      `/* Modern Float Containment & Margin-Collapse Firewall with flow-root */\n.article-card {\n  display: flow-root; /* Contains floated thumbnail & prevents margin leak */\n  border: 1px solid #cbd5e1;\n  padding: 1.25rem;\n}\n\n.article-card img.thumb {\n  float: left;\n  width: 120px;\n  margin-right: 1rem;\n}`,
      `/* Inline vs. Inline-Block Pill Button Behavior */\n.tag-inline {\n  display: inline-block; /* Honors width, height, and vertical margins */\n  padding: 0.35rem 0.75rem;\n  margin-block: 0.25rem;\n  vertical-align: middle;\n  background: #eff6ff;\n  border-radius: 999px;\n}`,
      `/* BFC Sibling Column Beside a Float (No Overlapping Wrap) */\n.media-avatar {\n  float: left;\n  width: 56px;\n  margin-right: 1rem;\n}\n\n.media-body {\n  display: flow-root; /* Stays cleanly to the right instead of wrapping under */\n}`,
    ],
    examples:
      "Example 1 — Fixing Collapsed Card Around Float:\n// Before: .card { border: 1px solid gray; } with float: left image overflows bottom border!\n// After:  .card { display: flow-root; border: 1px solid gray; } wraps the image cleanly.\n\nExample 2 — Isolating Section Margins Without Padding Hack:\n// Adding display: flow-root to <section> stops first-child <h2> margin-top from pushing the parent <section> downward.\n\nExample 3 — Inline-Block Icon + Text Vertical Centering:\n// .icon { display: inline-block; vertical-align: middle; } aligns crisp SVG icons beside button text.",
    practicalDemo:
      "1. Create a `.card` with a tall `float: left` image and a single short `<p>` beside it; observe the border collapsing above the bottom of the image.\n2. Add `display: flow-root` to `.card` and verify the card border immediately wraps the full floated image without clipping shadows.\n3. Add a long paragraph inside `.media-body` beside the float, then toggle `display: flow-root` on `.media-body` to compare text wrapping underneath vs. forming a crisp column.\n4. Place `width: 200px` on a `<span>` and switch between `inline` and `inline-block` in DevTools.",
    realWorldUseCases:
      "Editorial CMS themes (containing floated pull-quotes and author portraits safely without clipping overflow shadows), legacy float-based email/article components, and clean section wrappers preventing margin bleed rely on `display: flow-root`.",
    summary:
      "Know how `block`, `inline`, and `inline-block` behave in normal flow, and reach for `display: flow-root` whenever you need a clean Block Formatting Context to contain floats or isolate margins without clipping overflow.",
  },
  "Intrinsic Sizing, min/max-content & aspect-ratio": {
    introduction:
      "Fixed pixel widths (`width: 320px`) shatter as soon as copy is translated into longer languages like German, while `width: 100%` stretches short badges awkwardly across an entire container. Modern CSS empowers components to size themselves naturally from their own content using **intrinsic sizing keywords**—`min-content`, `max-content`, and `fit-content()`—while locking media proportions cleanly via **`aspect-ratio`**.\n\nTogether, intrinsic sizing and `aspect-ratio` eliminate brittle JavaScript resize listeners and legacy `padding-top: 56.25%` aspect-ratio hacks.",
    explanation:
      "### How It Works\n- **`min-content`:** Shrinks an element to the narrowest width possible without overflowing—dictated by its longest unbreakable word or fixed-width child image.\n- **`max-content`:** Expands an element to fit all text on a single unbroken line with zero soft wrapping (ignoring container bounds if too wide).\n- **`fit-content` / `fit-content(limit)`:** Shrink-wraps content like `max-content` when space is plentiful, yet wraps gracefully like `100%` when the parent shrinks—preventing horizontal overflow!\n- **`aspect-ratio: width / height`:** Maintains an exact proportional ratio (such as `16 / 9`, `4 / 3`, or `1`) whenever at least one dimension (`width` OR `height`) is `auto` or flexible.\n\n### Key Comparison / Rules\n- **`fit-content` vs. `max-content`:** Use `width: fit-content` for pill buttons, centered headings with bottom borders, or speech bubbles so long strings wrap nicely on mobile instead of overflowing past `375px`.\n- **How `aspect-ratio` Resolves Constraints:** If you set `width: 100%; aspect-ratio: 16 / 9;`, the browser computes height automatically. If you set **both** explicit `width` and explicit `height` (e.g., `height: 200px`), `aspect-ratio` is ignored!\n- **Content Overflow Protection:** Unlike the old `padding-bottom: 56.25%` trick, `aspect-ratio` automatically expands vertically if inner text exceeds the ratio—preventing clipped text! (For `<img>`, add `object-fit: cover`.)\n\n### Common Mistakes & Fixes\n- **Using `width: max-content` on a button or heading with dynamic text:** On narrow screens, long titles burst horizontally off-screen. Fix by using `width: fit-content; max-width: 100%;`.\n- **Setting `aspect-ratio: 16 / 9` alongside `height: 100%` inside a fixed-height card:** Fixing both width and height disables `aspect-ratio`. Fix by leaving one axis (`height: auto`) unconstrained.\n- **Forgetting HTML `width` & `height` attributes on `<img>`:** Setting `width` and `height` HTML attributes lets the browser calculate `aspect-ratio` *before* the image downloads, preventing Cumulative Layout Shift (CLS) when paired with `img { max-width: 100%; height: auto; }`.",
    concepts: [
      {
        term: "min-content Sizing",
        detail: "Computes the smallest width an element can take without overflowing its widest unbreakable word or embedded child element.",
      },
      {
        term: "max-content Sizing",
        detail: "Computes the ideal width needed to render all inline content on one continuous line without wrapping, regardless of available space.",
      },
      {
        term: "fit-content & fit-content(length)",
        detail: "Clamps size neatly between min-content and max-content based on available parent space—shrink-wrapping short labels while allowing long text to wrap cleanly.",
      },
      {
        term: "aspect-ratio Property",
        detail: "Declares a preferred width-to-height ratio (e.g., 16 / 9 or 1) that automatically computes the unconstrained axis and reserves layout space before media loads.",
      },
      {
        term: "Replaced Element CLS Prevention",
        detail: "Combining HTML width/height attributes with CSS height: auto lets browsers compute intrinsic aspect ratios immediately during HTML parse.",
      },
    ],
    syntaxBlocks: [
      `/* Shrink-Wrapped Callout & Intrinsic Figure Caption */\n.badge-pill {\n  width: fit-content;\n  max-width: 100%;\n  padding: 0.25rem 0.75rem;\n  background: #e0f2fe;\n  border-radius: 999px;\n}\n\n/* Figure shrinks tightly around its image while wrapping long captions */\n.tight-figure {\n  width: min-content;\n  margin: 0;\n}\n.tight-figure img { display: block; width: 280px; }`,
      `/* Responsive 16:9 Video & Square Cards with aspect-ratio */\n.video-embed {\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  border: 0;\n  border-radius: 12px;\n}\n\n.square-tile {\n  width: 100%;\n  aspect-ratio: 1 / 1;\n  display: grid;\n  place-items: center;\n}`,
      `/* Grid Track Sizing Using Intrinsic Keywords */\n.sidebar-layout {\n  display: grid;\n  grid-template-columns: fit-content(280px) 1fr;\n  gap: 1.5rem;\n}`,
    ],
    examples:
      "Example 1 — Tight Heading Underline Matching Text Width:\n// h2.underlined { width: fit-content; border-bottom: 3px solid #2563eb; }\n// Output: The blue underline stops cleanly at the last word instead of stretching 100% across the page.\n\nExample 2 — 16:9 YouTube Iframe Without Wrapper Divs:\n// iframe { width: 100%; aspect-ratio: 16 / 9; height: auto; }\n// Output: Replaces legacy .video-wrapper { position: relative; padding-top: 56.25%; } hacks in 3 lines.\n\nExample 3 — Grid Auto-Column Shrink-To-Fit:\n// grid-template-columns: max-content 1fr; keeps label column sized strictly to its longest key.",
    practicalDemo:
      "1. Build three boxes with identical multi-word text and assign `width: min-content`, `width: max-content`, and `width: fit-content`.\n2. Resize the browser narrower than the `max-content` line and observe how `fit-content` wraps safely while `max-content` overflows.\n3. Embed an `<iframe>` or `<div>` card with `width: 100%; aspect-ratio: 16 / 9;` and verify in DevTools Computed box that height updates proportionally at every viewport width.\n4. Add a tall paragraph inside an `aspect-ratio: 1` card to verify CSS automatically expands height rather than clipping text.",
    realWorldUseCases:
      "Video streaming platforms (`16 / 9` players), social apps (`1 / 1` and `4 / 5` media posts), data key-value lists (`max-content 1fr`), and shrink-wrapped toast notifications (`fit-content`) rely on intrinsic sizing and `aspect-ratio` daily.",
    summary:
      "Use `min-content`, `max-content`, and `fit-content` to size boxes from their content rather than brittle pixel guesses, and apply `aspect-ratio` with one flexible axis to lock responsive media proportions cleanly.",
  },
  "Margin Collapse, Negative Margins & Space Distribution": {
    introduction:
      "One of the most baffling moments for CSS learners occurs when placing `margin-bottom: 24px` above `margin-top: 32px` yields `32px` of space instead of `56px`—or when adding `margin-top: 40px` to the first `<h1>` inside a `<header>` unexpectedly shoves the entire `<header>` down by `40px`! This behavior is **margin collapsing**, an intentional typographic feature of normal block flow.\n\nMastering when margins collapse (and when Flexbox, Grid, padding, or `flow-root` disable collapsing), alongside strategic uses of **negative margins** and **`margin: auto`** space distribution, gives you surgical control over vertical and horizontal spacing.",
    explanation:
      "### How It Works\n**Margin Collapse Rules** apply **only to vertical (block-axis) margins of block-level boxes in normal flow**:\n1. **Adjacent Siblings:** Two stacked paragraphs with `margin-bottom: 16px` and `margin-top: 24px` collapse to the *larger* single margin (`24px`), never `40px`.\n2. **Parent & First/Last Child:** If a parent block has **no** border, padding, inline content, or BFC (`flow-root`) separating it from its first child, the child's `margin-top` collapses *through* the parent and pushes the parent itself downward!\n3. **Empty Blocks:** An empty `<div style=\"margin: 20px 0;\"></div>` collapses its own top and bottom margins into a single `20px` gap.\n\n**When Margins NEVER Collapse:** Horizontal margins (`margin-left`/`margin-right`), `display: flex` or `display: grid` children, `position: absolute`/`fixed` elements, floated elements, and containers establishing a BFC (`display: flow-root`).\n\n**Negative Margins & `auto` Space Distribution:**\n- Negative margins (`margin-inline: -1.5rem`) pull a child outward to break cleanly out of a padded container (full-bleed callouts inside narrow articles), or overlap stacked avatars (`margin-left: -10px`).\n- `margin: auto` absorbs *all* remaining free space along an axis: `margin-inline: auto` centers fixed/max-width blocks horizontally, while inside **Flexbox/Grid**, `margin-top: auto` or `margin-left: auto` pushes items to opposite edges!\n\n### Key Comparison / Rules\n- **Single-Direction Margin Discipline:** Give stacked flow elements `margin-top` *or* `margin-bottom` consistently (or use `.stack > * + * { margin-top: 1rem; }` / Flex `gap`) so collapsing surprises disappear.\n- **Spacing Parent vs. Child:** Use `padding` on a container to create space *inside* its borders, and `margin` to push *outside* neighbors away.\n\n### Common Mistakes & Fixes\n- **First heading inside `<section>` pushing the whole `<section>` background down:** Caused by parent-child margin collapse. Fix by adding `padding-top: 1px` / real `padding`, `display: flow-root`, or `margin-top: 0` on the heading.\n- **Expecting `margin-top: auto` to vertically center a block inside a normal `<div>`:** `margin-block: auto` evaluates to `0` in normal block flow! Fix by making the parent `display: flex` or `display: grid`.\n- **Negative margins causing horizontal page scrollbars:** Full-bleed negative margins (`margin-inline: -2rem`) wider than parent padding trigger overflow. Fix by keeping negative margins equal to parent padding (`calc(var(--pad) * -1)`) or using `overflow-x: clip`.",
    concepts: [
      {
        term: "Adjacent & Parent-Child Margin Collapse",
        detail: "The normal-flow rule where touching vertical margins merge into a single margin equal to the largest positive value (or algebraic sum when one is negative).",
      },
      {
        term: "BFC & Flex/Grid Collapse Immunity",
        detail: "Flexbox items, Grid items, floats, and flow-root containers never collapse margins across siblings or container boundaries.",
      },
      {
        term: "Negative Margin Pull & Overlap",
        detail: "Negative margin values draw elements closer or outward past container padding—powering stacked avatar groups and full-bleed article media.",
      },
      {
        term: "margin: auto Free-Space Absorption",
        detail: "Distributes remaining available space equally across auto sides—centering blocks horizontally or pinning Flex/Grid items to edges.",
      },
      {
        term: "Lobotomized Owl / Gap Rhythm",
        detail: "Modern alternatives (.stack > * + * or flex/grid gap) that guarantee predictable spacing between items without trailing bottom gaps.",
      },
    ],
    syntaxBlocks: [
      `/* Fixing Parent-Child Margin Collapse Cleanly */\n.hero-banner {\n  display: flow-root; /* Blocks child margin-top from escaping upward */\n  background: #eff6ff;\n}\n.hero-banner h1 {\n  margin-top: 2rem; /* Stays cleanly INSIDE .hero-banner */\n}`,
      `/* Overlapping Avatar Stack & Full-Bleed Breakout via Negative Margin */\n.avatar-stack {\n  display: flex;\n}\n.avatar-stack img + img {\n  margin-left: -12px;\n  border: 2px solid #ffffff;\n}\n\n.prose-card {\n  padding: 1.5rem;\n}\n.prose-card .full-bleed-img {\n  width: calc(100% + 3rem);\n  margin-inline: -1.5rem; /* Matches parent padding exactly */\n}`,
      `/* Centering & Pushing Items with margin: auto */\n.container {\n  width: min(100% - 2rem, 1120px);\n  margin-inline: auto;\n}\n\n.card-flex {\n  display: flex;\n  flex-direction: column;\n}\n.card-flex .card-footer-btn {\n  margin-top: auto; /* Pins button to the bottom of equal-height flex cards */\n}`,
    ],
    examples:
      "Example 1 — Predicting Collapsed Spacing:\n// h2 { margin-bottom: 20px; } followed by p { margin-top: 32px; }\n// Output: Measured gap in DevTools is 32px, NOT 52px.\n\nExample 2 — Margin Collapse Inside Flexbox vs. Block:\n// In display: block -> 20px + 32px collapses to 32px.\n// In display: flex; flex-direction: column -> 20px + 32px adds up to 52px!\n\nExample 3 — Pinning Card Action Buttons to Bottom:\n// .card { display: flex; flex-direction: column; } + .card-cta { margin-top: auto; }\n// Output: Short-copy cards push their CTA button down to align perfectly with tall sibling cards.",
    practicalDemo:
      "1. Stack two `<p>` elements with `margin-bottom: 24px` and `margin-top: 36px` inside a `<div>` and inspect the DevTools orange margin overlay to see `36px` collapsed spacing.\n2. Nest an `<h1>` with `margin-top: 40px` inside a `<section style=\"background: #e2e8f0\">` with zero padding/border and watch the gray background drop down with the `<h1>`.\n3. Add `display: flow-root` (or `padding-top: 1px`) to `<section>` to trap the margin inside.\n4. Build a 3-avatar overlap strip using `margin-left: -12px` and a `.card-flex` footer button pinned with `margin-top: auto`.",
    realWorldUseCases:
      "Card grids (pinning action footers with `margin-top: auto`), collaboration indicators (overlapping user avatars via negative margins), and editorial CMS templates (`margin-inline: -1.5rem` full-bleed callouts) rely on these margin mechanics.",
    summary:
      "Vertical margins collapse in normal block flow (never in Flex/Grid or across `flow-root` boundaries), negative margins create intentional overlaps and edge-to-edge breakouts, and `margin: auto` distributes leftover container space.",
  },
  "Sticky Positioning, Scroll Padding & Anchor Offsets": {
    introduction:
      "Sticky navigation bars, floating table headers, and persistent product buy-boxes keep key controls visible as users read long pages. Yet `position: sticky` breaks silently for two classic reasons: forgetting a threshold (`top: 0`) or wrapping an ancestor in `overflow: hidden`.\n\nEven when sticky headers work smoothly, clicking a `#section-id` table-of-contents link often scrolls the target heading *underneath* the sticky navbar! CSS solves both issues cleanly with **`scroll-margin-top`**, **`scroll-padding-top`**, and **`scroll-behavior: smooth`**.",
    explanation:
      "### How It Works\n- **`position: sticky`:** Acts like `position: relative` inside normal flow until the user's scroll position crosses a specified threshold (`top: 1rem` or `top: 0`), at which point it pins to the nearest scrolling ancestor—**until it hits the bottom edge of its direct parent container**, where it gracefully scrolls away with that parent!\n- **Two Mandatory Sticky Requirements:**\n  1. At least one inset threshold (`top`, `bottom`, `left`, or `right`) must be specified (`top: 0`).\n  2. **No ancestor** between the sticky element and the scroll container may have `overflow: hidden`, `overflow: auto`, or `overflow: scroll` (unless that ancestor itself is the intended scroll box). Use **`overflow: clip`** instead when you only need visual clipping!\n- **`scroll-padding-top` (on scroll container, usually `html`):** Adds a global top breathing cushion when jumping to `#anchors` or paging down—preventing sticky navbars from covering anchored headings!\n- **`scroll-margin-top` (on individual target elements):** Gives a specific `#anchor` target extra offset above it when scrolled into view via URL fragments or `element.scrollIntoView()`.\n- **`scroll-behavior: smooth`:** Animates anchor jumps smoothly (always gate inside `@media (prefers-reduced-motion: no-preference)` for vestibular accessibility!).\n\n### Key Comparison / Rules\n- **`position: fixed` vs. `position: sticky`:** `fixed` leaves normal document flow permanently (requiring manual `padding-top` on `body` so content isn't hidden underneath) and never stops at a section boundary. `sticky` preserves its layout space automatically and naturally unpins at its parent container's bottom edge.\n- **`overflow: hidden` vs. `overflow: clip`:** `overflow: hidden` creates a scroll container that breaks descendant `position: sticky`. `overflow: clip` clips stray shadows/decorations cleanly while keeping `position: sticky` 100% functional!\n- **`scroll-padding-top` vs. `scroll-margin-top`:** Put `scroll-padding-top: 5rem;` once on `html` to protect all `#id` jumps beneath an 80px navbar; use `scroll-margin-top` for bespoke per-element offsets.\n\n### Common Mistakes & Fixes\n- **Putting `position: sticky; top: 0;` on a Flex/Grid child that stretches full height:** Because `align-items: stretch` is the default, the sticky sidebar is already as tall as its parent, so it has zero room to slide! Fix by adding `align-self: start;` on the sticky sidebar.\n- **Wrapping `<body>` or `<main>` in `overflow-x: hidden` for stray mobile shadows:** Kills every `position: sticky` element on the page! Fix by switching to `overflow-x: clip`.\n- **Anchored headings hidden behind a 72px sticky header:** Fix by setting `html { scroll-padding-top: 88px; }`.",
    concepts: [
      {
        term: "position: sticky Threshold & Parent Scope",
        detail: "Transitions an element from normal flow to pinned viewport behavior once a top/bottom inset is crossed, unpinning automatically when reaching its parent container's boundary.",
      },
      {
        term: "The align-self: start Grid/Flex Fix",
        detail: "Prevents a sticky sidebar inside a Grid or Flex row from stretching to 100% parent height, giving it vertical track room to slide.",
      },
      {
        term: "overflow: clip vs. overflow: hidden",
        detail: "Clips visual overflow at box edges without establishing a programmatic scroll container, keeping nested position: sticky elements working properly.",
      },
      {
        term: "scroll-padding-top",
        detail: "Applied to the scrolling container (such as html) to reserve top offset space during #hash navigation so sticky headers never obscure target headings.",
      },
      {
        term: "scroll-margin-top",
        detail: "Applied to specific anchor targets or headings to add breathing room above them when scrolled into view via links or JavaScript scrollIntoView().",
      },
    ],
    syntaxBlocks: [
      `/* Smooth Anchors + Sticky Navbar Offset Protection */\n@media (prefers-reduced-motion: no-preference) {\n  html {\n    scroll-behavior: smooth;\n  }\n}\n\nhtml {\n  scroll-padding-top: 5.5rem; /* Clears 72px sticky header + 16px breathing room */\n}\n\n.site-header {\n  position: sticky;\n  top: 0;\n  z-index: 50;\n  height: 72px;\n  background: #ffffff;\n}`,
      `/* Sticky Sidebar Inside CSS Grid (Requires align-self: start!) */\n.docs-layout {\n  display: grid;\n  grid-template-columns: 260px 1fr;\n  gap: 2rem;\n  overflow-x: clip; /* Safe clipping that does NOT break sticky! */\n}\n\n.docs-toc {\n  position: sticky;\n  top: 5.5rem;\n  align-self: start; /* Crucial: prevents stretching to full grid height */\n}`,
      `/* Sticky Table Header & Individual Anchor Margin */\n.data-table thead th {\n  position: sticky;\n  top: 0;\n  background: #f8fafc;\n}\n\nsection[id] {\n  scroll-margin-top: 5.5rem;\n}`,
    ],
    examples:
      "Example 1 — Debugging Non-Sticking Sidebar:\n// Symptom: .sidebar { position: sticky; top: 20px; } scrolls away immediately.\n// Fix 1: Check ancestors for overflow: hidden -> replace with overflow: clip.\n// Fix 2: If inside Flex/Grid -> add align-self: start;.\n\nExample 2 — Sticky Section Subheaders in Long Feed:\n// Each <section> contains a sticky <h2>; as you scroll down, Section 1's heading unpins cleanly as Section 2's heading arrives.\n\nExample 3 — Accessible Smooth Scrolling:\n// Wrapping scroll-behavior: smooth in @media (prefers-reduced-motion: no-preference) respects OS motion settings automatically.",
    practicalDemo:
      "1. Build a 2-column documentation layout with a `72px` sticky `.site-header`, a `.docs-toc` sidebar with anchor links (`#step-1`, `#step-2`), and long article sections.\n2. Omit `align-self: start` on `.docs-toc` first to see why stretching prevents sticking, then add `align-self: start` and watch the TOC pin at `top: 5.5rem`.\n3. Click `#step-2` before and after adding `html { scroll-padding-top: 5.5rem; }` to observe the heading clear the sticky header cleanly.\n4. Temporarily add `overflow: hidden` to `.docs-layout` to witness sticky break, then swap to `overflow: clip` to restore it.",
    realWorldUseCases:
      "Documentation portals (MDN, Stripe Docs sticky sidebars + anchor offsets), financial dashboards (sticky `<thead>` column headers), and e-commerce product pages (sticky summary buy-box) depend on these exact sticky and scroll-offset rules.",
    summary:
      "Always pair `position: sticky` with a `top` threshold, `align-self: start` in Flex/Grid layouts, and `overflow: clip` (never `overflow: hidden`) on ancestors—and use `scroll-padding-top` so sticky headers never cover `#anchor` targets.",
  },
  "CSS Logical Properties & International Layouts": {
    introduction:
      "Writing `margin-left: 1rem`, `border-right: 2px solid`, or `text-align: left` hardcodes physical screen directions assuming every user reads left-to-right (LTR). The moment a product localizes into Arabic or Hebrew (`dir=\"rtl\"`), or uses vertical Japanese typography (`writing-mode: vertical-rl`), physical properties place padding and icons on the wrong side of the screen.\n\n**CSS Logical Properties** replace physical directions (`left`, `right`, `top`, `bottom`, `width`, `height`) with flow-relative axes—**`inline`** (the direction text flows across a line) and **`block`** (the direction paragraphs stack)—making layouts automatically bi-directional and shorthand-friendly even on English-only sites.",
    explanation:
      "### How It Works\nEvery layout has two flow axes determined by `dir` (`ltr` vs `rtl`) and `writing-mode` (`horizontal-tb` vs `vertical-rl`):\n- **Inline Axis (`inline-start` / `inline-end`):** Runs horizontally in English (`start` = left, `end` = right) and flips automatically in Arabic (`start` = right, `end` = left).\n- **Block Axis (`block-start` / `block-end`):** Runs top-to-bottom in horizontal languages (`start` = top, `end` = bottom).\n\nCommon logical property mappings:\n- `margin-inline` (`margin-left` + `margin-right`), `margin-inline-start` (`margin-left` in LTR), `margin-block` (`margin-top` + `margin-bottom`).\n- `padding-inline`, `padding-block`, `border-inline-start`, `border-start-start-radius`.\n- `inline-size` (`width` in horizontal mode), `block-size` (`height`), `max-inline-size` (`max-width`).\n- `inset: 0` (shorthand for all 4 sides), `inset-inline: 1rem`, `inset-block-start: 0` (`top: 0`).\n- `text-align: start` / `end` (replaces `left` / `right`).\n\n### Key Comparison / Rules\n- **Cleaner Shorthands Even Without RTL:** Writing `padding-inline: 1.5rem` sets both left and right padding without touching top/bottom, and `margin-inline: auto` centers containers cleanly in 1 declaration instead of `margin-left: auto; margin-right: auto;`.\n- **Four-Value Shorthand Caution:** Physical `margin: 10px 20px 30px 40px` has **no** logical 4-value mode yet (logical shorthands take 1 or 2 values: `margin-block: 1rem 2rem` means start `1rem`, end `2rem`).\n- **`inset` Shorthand:** `position: fixed; inset: 0;` replaces `top: 0; right: 0; bottom: 0; left: 0;` in a single crisp property!\n\n### Common Mistakes & Fixes\n- **Using `text-align: left` inside a button or table cell:** Breaks alignment in RTL locales. Fix by using `text-align: start`.\n- **Mixing physical `margin-left` with logical `margin-inline-end` on the same element:** Creates double margins on one side when switched to RTL! Fix by committing consistently to logical `inline`/`block` properties.\n- **Forgetting `border-inline-start` for blockquotes/alerts:** A `border-left: 4px solid` sits on the wrong edge in Arabic. Fix with `border-inline-start: 4px solid #2563eb;`.",
    concepts: [
      {
        term: "Inline Axis (inline-start / inline-end)",
        detail: "The direction characters flow within a single line of text—left-to-right in English and automatically right-to-left in RTL languages like Arabic or Hebrew.",
      },
      {
        term: "Block Axis (block-start / block-end)",
        detail: "The direction consecutive paragraphs and block containers stack—top-to-bottom in horizontal writing modes.",
      },
      {
        term: "margin-inline & padding-block Shorthands",
        detail: "Two-sided logical shorthands that style both horizontal edges or both vertical edges in one declaration without accidentally resetting the perpendicular axis.",
      },
      {
        term: "inset & Logical Positioning",
        detail: "Flow-relative replacement for top, right, bottom, and left offsets—including inset: 0 for full-bleed overlays and inset-inline-end for side badges.",
      },
      {
        term: "inline-size & block-size",
        detail: "Logical equivalents of width and height (plus min-/max-inline-size) that rotate seamlessly when writing-mode changes.",
      },
    ],
    syntaxBlocks: [
      `/* Modern Logical Box Spacing & Responsive Container */\n.container {\n  inline-size: min(100% - 2rem, 1100px);\n  margin-inline: auto;\n  padding-block: 2rem 3rem;\n}\n\n.alert-callout {\n  padding-block: 1rem;\n  padding-inline: 1.25rem;\n  border-inline-start: 4px solid #2563eb;\n  border-start-end-radius: 8px;\n  border-end-end-radius: 8px;\n  text-align: start;\n}`,
      `/* Full-Screen Overlay & Corner Close Button with Logical Inset */\n.modal-backdrop {\n  position: fixed;\n  inset: 0; /* Replaces top/right/bottom/left: 0 */\n}\n\n.modal-close {\n  position: absolute;\n  inset-block-start: 1rem;\n  inset-inline-end: 1rem; /* Top-right in LTR, top-left in RTL automatically! */\n}`,
      `/* Vertical Badge Using writing-mode & Logical Sizing */\n.side-ribbon {\n  writing-mode: vertical-rl;\n  padding-inline: 1rem; /* Automatically maps to top/bottom when vertical! */\n  padding-block: 0.4rem;\n}`,
    ],
    examples:
      "Example 1 — Automatic RTL Blockquote Flip:\n// blockquote { padding-inline-start: 1rem; border-inline-start: 3px solid #0284c7; }\n// Output: Border and indent sit on the left in <html lang=\"en\"> and flip to the right in <html dir=\"rtl\">.\n\nExample 2 — Safe Centering Without Clobbering Vertical Margins:\n// Instead of margin: 0 auto (which wipes out top/bottom margins!), write margin-inline: auto.\n\nExample 3 — Modal Close Button Across Locales:\n// inset-block-start: 12px; inset-inline-end: 12px; puts the X button in top-right (English) and top-left (Arabic).",
    practicalDemo:
      "1. Build a `.alert-callout` card with a close `×` button using `border-inline-start`, `padding-inline`, `padding-block`, and `inset-inline-end`.\n2. Inspect the rendered card in English (`dir=\"ltr\"`)—confirm the accent bar sits on the left and the `×` sits top-right.\n3. Add `dir=\"rtl\"` to the parent `<div>` or `<html>` tag in DevTools and watch the accent bar, text alignment, and `×` button mirror cleanly with zero CSS changes.\n4. Replace any `margin: 0 auto` in your stylesheet with `margin-inline: auto`.",
    realWorldUseCases:
      "Global SaaS platforms (Shopify, Airbnb, Stripe, Notion) and Tailwind CSS (`ms-*`, `me-*`, `ps-*`, `pe-*`, `inset-x-*`) standardize on CSS logical properties to ship RTL and multilingual UIs from a single CSS bundle.",
    summary:
      "Replace physical directions with CSS logical properties (`margin-inline`, `padding-block`, `border-inline-start`, `inset`, `inline-size`) for cleaner two-axis shorthands and effortless LTR/RTL localization.",
  },
  "Flexbox Wrapping, Order & Auto Margins": {
    introduction:
      "By default, `display: flex` squeezes every child onto a single rigid horizontal line (`flex-wrap: nowrap`), causing tag clouds and product grids to overflow off-screen. Enabling **`flex-wrap: wrap`** unlocks multi-line Flexbox rows—while introducing a frequently misunderstood property pair: **`align-items`** versus **`align-content`**.\n\nPaired with Flex **auto margins** (`margin-left: auto` / `margin-inline-start: auto`) for split navigation bars and careful awareness of **`order`** accessibility pitfalls, multi-line Flexbox handles dynamic toolbars, filter chips, and responsive header rows effortlessly.",
    explanation:
      "### How It Works\n- **`flex-wrap: wrap` (or `wrap-reverse`):** Allows flex items to break onto new cross-axis lines whenever their combined basis/min-widths exceed the container width. `flex-flow: row wrap` combines `flex-direction` and `flex-wrap` in one shorthand.\n- **`align-items` vs. `align-content`:**\n  - `align-items`: Aligns items **within each single row** (e.g., centering a short button beside a tall logo inside one line).\n  - `align-content`: Aligns the **entire stack of wrapped rows** inside a tall multi-line container (e.g., packing wrapped rows toward `flex-start` instead of spreading them across empty vertical space!). Has **zero effect** when `flex-wrap: nowrap`.\n- **Flex Auto Margins (`margin-inline-start: auto`):** Inside a flex container, a single auto margin absorbs all leftover main-axis space before itself—splitting a navbar into left brand/links and right login/CTA buttons without needing extra wrapper `<div>`s!\n- **Visual Reordering (`order`):** Every flex item defaults to `order: 0`. Setting `order: -1` moves an item visually first and `order: 1` moves it last—**visually only**.\n\n### Key Comparison / Rules\n- **The `order` Accessibility Trap:** `order` (and `row-reverse`) changes **visual presentation only**, NOT DOM order, keyboard `Tab` focus order, or screen-reader reading order! Never use `order` to rearrange interactive links, form inputs, or semantic headings differently from keyboard navigation—change the HTML source order instead.\n- **`gap` Over Margin Tricks:** Always use `gap: 0.75rem 1rem` (row-gap, column-gap) on wrapped flex containers instead of per-item margins so outer edges remain flush.\n- **`align-content: flex-start` on Fixed-Height Tag Lists:** Default `align-content: stretch` spreads wrapped rows evenly across tall containers, leaving weird vertical gaps between rows. Set `align-content: flex-start` to keep rows tightly grouped.\n\n### Common Mistakes & Fixes\n- **Expecting `align-content: center` to vertically center items in a single-row flex navbar:** `align-content` only applies to **wrapped multi-line** flex containers! Fix by using `align-items: center`.\n- **Wrapping a split navbar with `justify-content: space-between` on 4 items:** Spreads all 4 items across equal gaps instead of grouping 3 left and 1 right! Fix by putting `margin-inline-start: auto` on the 4th item.\n- **Reordering focusable buttons visually with `order: -1`:** Confuses keyboard users when Tab jumps backward visually. Fix by keeping DOM order and visual order aligned.",
    concepts: [
      {
        term: "flex-wrap & flex-flow",
        detail: "Allows flex items to flow across multiple lines when horizontal space fills up; flex-flow combines direction and wrapping cleanly.",
      },
      {
        term: "align-items vs. align-content",
        detail: "align-items aligns items relative to their own flex line; align-content distributes wrapped lines relative to the overall container cross-axis.",
      },
      {
        term: "Main-Axis Auto Margins",
        detail: "Applying margin-inline-start: auto inside Flexbox claims all remaining free space before that item, creating clean split toolbars without wrapper divs.",
      },
      {
        term: "order & Tab-Order Divergence",
        detail: "Shifts visual painting order among flex siblings while leaving DOM and keyboard Tab traversal untouched—requiring strict accessibility discipline.",
      },
      {
        term: "Two-Value Flex gap",
        detail: "gap: <row-gap> <column-gap> spaces wrapped rows and adjacent items cleanly without leaving trailing margins along container edges.",
      },
    ],
    syntaxBlocks: [
      `/* Split Navbar Using margin-inline-start: auto (Zero Extra Wrappers) */\n.navbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 1rem;\n}\n\n.navbar .login-btn {\n  margin-inline-start: auto; /* Pushes Login & CTA cleanly to the far right */\n}`,
      `/* Multi-Line Filter Tag Cloud with Tight Top Packing */\n.tag-cloud {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: flex-start; /* Prevents stretched vertical gaps in tall boxes */\n  gap: 0.5rem 0.75rem;\n  min-height: 220px;\n}`,
      `/* Safe Visual Ordering for Purely Decorative Non-Interactive Badges */\n.feature-row {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n.feature-row .eyebrow-label {\n  order: -1; /* Decorative eyebrow sits visually above main heading */\n}`,
    ],
    examples:
      "Example 1 — Single-Row Navbar Centering:\n// .nav { display: flex; align-items: center; } -> centers items vertically.\n// Mistake: writing align-content: center without flex-wrap: wrap does nothing!\n\nExample 2 — Splitting 5 Toolbar Items (2 Left, 3 Right):\n// Place margin-inline-start: auto on item #3; items #1–#2 stay left, #3–#5 hug the right edge.\n\nExample 3 — Full-Width Wrap on Narrow Viewports:\n// If .navbar wraps on 360px phones, add .login-btn { margin-inline-start: auto; } safely—when it wraps onto its own line, auto pushes it right or can be reset at mobile breakpoint.",
    practicalDemo:
      "1. Create a `.navbar` containing a logo, three links, and two right-side action buttons.\n2. Give `.navbar` `display: flex; align-items: center; gap: 1rem;` and apply `margin-inline-start: auto` only to the first action button to watch both action buttons snap to the right edge.\n3. Create a `260px`-tall `.tag-cloud` box with 10 pills and `flex-wrap: wrap`, then toggle `align-content: stretch` vs. `align-content: flex-start` in DevTools.\n4. Enable Chrome DevTools **Accessibility -> Source Order Viewer** while testing `order: -1` to see how DOM order diverges from visual order.",
    realWorldUseCases:
      "Application toolbars (left breadcrumbs + right export/save buttons via `margin-inline-start: auto`), e-commerce filter chip lists (`flex-wrap: wrap` + `gap`), and card eyebrow headings (`order: -1` keeping `<h2>` first in the DOM) use these techniques everywhere.",
    summary:
      "Use `flex-wrap: wrap` with `gap` for multi-line flex flows, remember `align-content` only governs wrapped lines inside tall containers, use `margin-inline-start: auto` for split bars, and keep `order` out of interactive tab flows.",
  },
  "Flexbox Sizing Math: flex-basis, flex-grow & flex-shrink": {
    introduction:
      "Why do two `flex: 1` columns suddenly become unequal widths when one holds a short heading and the other holds a long paragraph—or why does `text-overflow: ellipsis` refuse to work inside a flex row? The answer lies inside **Flexbox's exact three-part sizing algorithm**: `flex-grow`, `flex-shrink`, and `flex-basis`.\n\nOnce you understand how `flex: 1` expands to `1 1 0%`, how `flex: auto` expands to `1 1 auto`, and why `min-width: auto` blocks shrinking below long unbreakable URLs or code strings, every Flexbox sizing bug becomes trivial to predict and solve.",
    explanation:
      "### How It Works\nEvery flex item's final width (in `row` direction) is calculated in three stages using the `flex: <grow> <shrink> <basis>` shorthand:\n1. **`flex-basis` (Starting Ideal Size):** The hypothetical main-axis size *before* free space is distributed. `flex-basis: auto` reads the item's `width` (or content size if `width` is `auto`), whereas `flex-basis: 0%` (or `0`) starts every item at zero so free space divides proportionally!\n2. **`flex-grow` (Positive Free Space):** If the container has leftover space, it splits that leftover space by `flex-grow` ratio (`1` vs `2` gives 1/3 and 2/3 of **leftover space**, not necessarily total width unless `flex-basis: 0`!).\n3. **`flex-shrink` (Negative Space / Overflow Prevention):** If items total more than the container, they shrink proportionally to **`flex-shrink * flex-basis`**—meaning wider items shrink faster than tiny icons unless `flex-shrink: 0` protects an icon or sidebar!\n\n### Key Comparison / Rules\n- **`flex: 1` vs. `flex: auto` vs. `flex: initial`:**\n  - `flex: initial` (default) = `0 1 auto` -> does not grow, shrinks if needed, sizes from content/width.\n  - `flex: 1` = `1 1 0%` -> ignores content length when dividing width so columns become **truly equal width**!\n  - `flex: auto` = `1 1 auto` -> starts from each item's content width, then distributes remaining extra space equally (ideal for uneven pill buttons).\n  - `flex: none` = `0 0 auto` -> completely rigid; never grows or shrinks (ideal for fixed icons/avatars).\n- **The `min-width: 0` Truncation Fix:** Flex items default to `min-width: auto`, meaning they refuse to shrink smaller than their longest unbroken word (`https://very-long-url...` or `<pre>`). Setting **`min-width: 0`** on the flex child restores shrinking and unlocks `text-overflow: ellipsis`!\n\n### Common Mistakes & Fixes\n- **Squished circular avatar beside a long title (`<div class=\"flex\"><img class=\"avatar\"><p>...</p></div>`):** Default `flex-shrink: 1` squashes the 48px avatar into a thin oval! Fix by adding `flex-shrink: 0` (or `flex: none`) on the avatar.\n- **`white-space: nowrap; text-overflow: ellipsis` blowing out a flex card:** Blocked by default `min-width: auto` on the flex child. Fix by adding `min-width: 0` to that flex child (and any intermediate flex wrappers).\n- **Assuming `flex-grow: 2` makes an item twice as wide as `flex-grow: 1` when `flex-basis: auto`:** It only gets 2× the *extra* space. Fix by using `flex: 2 1 0` and `flex: 1 1 0` (or CSS Grid `1fr 2fr`).",
    concepts: [
      {
        term: "flex-basis Resolution",
        detail: "Sets the initial main-axis size of a flex item prior to growing or shrinking—auto sizes from width or content, while 0% treats all items as equal-start slices.",
      },
      {
        term: "flex: 1 (1 1 0%) vs. flex: auto (1 1 auto)",
        detail: "flex: 1 produces truly equal-width columns regardless of text length; flex: auto grows items proportionally on top of their intrinsic content sizes.",
      },
      {
        term: "flex-shrink: 0 Protection",
        detail: "Prevents fixed-size elements like avatars, badges, and leading icons from getting crushed when sibling text fills the flex container.",
      },
      {
        term: "The min-width: 0 Fix",
        detail: "Overrides Flexbox's default min-width: auto floor so flex children can shrink below long unbroken words and properly apply text-overflow: ellipsis or scrollbars.",
      },
      {
        term: "Weighted Shrink Math",
        detail: "Flexbox multiplies each item's flex-shrink factor by its flex-basis so larger blocks absorb more compression than compact elements.",
      },
    ],
    syntaxBlocks: [
      `/* Equal-Width Cards vs. Protected Icon + Ellipsis Text */\n.equal-cols {\n  display: flex;\n  gap: 1rem;\n}\n.equal-cols > * {\n  flex: 1; /* 1 1 0%: identical widths despite differing text lengths */\n}\n\n.user-row {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n}\n.user-row .avatar {\n  width: 44px;\n  height: 44px;\n  flex-shrink: 0; /* Never squashes into an oval */\n}\n.user-row .username {\n  min-width: 0; /* Unlocks shrinking & ellipsis inside Flexbox! */\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}`,
      `/* Responsive Min-Width Wrap Trick Without Media Queries */\n.auto-flex-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.auto-flex-grid > .tile {\n  flex: 1 1 260px; /* Grow to fill row, wrap cleanly below 260px */\n}`,
    ],
    examples:
      "Example 1 — Calculating Remaining Space With flex-grow:\n// Container: 600px. Child A: flex: 1 0 100px; Child B: flex: 2 0 100px;\n// Base total = 200px, leftover = 400px -> A gets 100 + 133 = 233px, B gets 100 + 267 = 367px.\n\nExample 2 — Fixing Overflowing Code Blocks in Flex Sidebars:\n// Adding min-width: 0 on <main style=\"flex: 1\"> lets <pre style=\"overflow-x: auto\"> scroll horizontally inside main instead of pushing the page wider.\n\nExample 3 — Natural Button Row:\n// .btn-group > button { flex: auto; } gives wider labels slightly more padding comfort than narrow \"OK\" buttons.",
    practicalDemo:
      "1. Build a `.user-row` flex container with a `48px` circle avatar and a `<span class=\"username\">` containing a 90-character unbroken email address.\n2. Shrink the viewport to `280px` and observe the avatar crush into an oval and the email overflow horizontally.\n3. Add `flex-shrink: 0` to `.avatar` and `min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` to `.username` to fix both bugs instantly.\n4. Compare two sibling columns using `flex: 1` versus `flex: auto` when one holds 2 words and the other holds 25 words.",
    realWorldUseCases:
      "Chat message rows (protected avatar + truncated preview text), dashboard layouts (`main { flex: 1; min-width: 0; }` containing scrollable charts/tables), and auto-wrapping card strips (`flex: 1 1 280px`) depend on exact Flexbox sizing math.",
    summary:
      "Remember `flex: 1` (`1 1 0%`) for equal-width columns, `flex-shrink: 0` to protect avatars/icons, `flex: 1 1 260px` for auto-wrapping tiles, and `min-width: 0` whenever flex children contain truncating text or scrollable code blocks.",
  },
  "Flexbox Layout Patterns & Holy Grail Architecture": {
    introduction:
      "Knowing individual Flexbox properties is only half the skill—production interfaces combine them into battle-tested structural patterns: **sticky full-viewport footers**, **Holy Grail three-column layouts**, **classic Media Objects**, and **responsive split toolbars**. Even in the era of CSS Grid, Flexbox excels whenever a layout needs content-driven one-dimensional distribution or effortless column-to-row pivoting.\n\nThis chapter distills the cleanest modern CSS implementations of these timeless interface blueprints with minimal HTML wrappers.",
    explanation:
      "### How It Works\n- **Sticky Footer Shell (`min-height: 100dvh`):** Make `body` (or `#app`) a vertical flex column (`display: flex; flex-direction: column; min-height: 100dvh;`) and set `main { flex: 1; }`. On short pages, `<main>` expands to push `<footer>` cleanly to the bottom edge; on long pages, `<footer>` flows naturally below the content.\n- **Holy Grail Layout (Header, Sidebar + Main + Aside, Footer):** Combine the vertical column shell above with an inner horizontal `flex: 1` row where `<nav>` and `<aside>` have fixed bases (`flex: 0 0 220px`) while `<main>` takes `flex: 1; min-width: 0;`. On mobile, stack vertically via `flex-direction: column` (using DOM order `main` -> `nav` -> `aside` or responsive Grid areas).\n- **Media Object (Avatar/Thumb + Body + Trailing Action):** One `display: flex; align-items: flex-start; gap: 1rem;` row where the thumbnail has `flex-shrink: 0`, the middle body has `flex: 1; min-width: 0;`, and an optional trailing timestamp/menu stays anchored right.\n- **Centered Hero / Empty State:** `display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;` centers both axes effortlessly.\n\n### Key Comparison / Rules\n- **Flexbox vs. Grid for Holy Grail:** Flexbox handles simple header/body/footer shells and 1D rows brilliantly, while CSS Grid's `grid-template-areas` makes rearranging multi-column sidebars across breakpoints cleaner without touching `order`.\n- **`100dvh` vs. `100vh` on Mobile Shells:** Mobile Safari/Chrome address bars overlap `100vh` bottoms; `100dvh` (dynamic viewport height) keeps sticky footers aligned cleanly with the visible viewport.\n- **Consistent `gap` Over Margin Cleanups:** Using `gap` between header, main, and footer or between media object items avoids margin collapse issues entirely.\n\n### Common Mistakes & Fixes\n- **Using `height: 100vh` instead of `min-height: 100dvh` on the sticky footer wrapper:** Clips or overlays `<footer>` mid-page when content exceeds one screen! Fix by always using `min-height: 100dvh`.\n- **Putting `main` *after* `<nav>` in HTML and fixing mobile layout with `order: -1`:** Makes keyboard users tab through the entire sidebar before reaching main content on mobile. Fix by placing `<main>` appropriately or adding a \"Skip to main content\" link.\n- **Forgetting `flex-wrap: wrap` on toolbar button groups:** Causes overflow on narrow phones. Fix by enabling `flex-wrap: wrap` with `gap: 0.5rem`.",
    concepts: [
      {
        term: "Sticky Footer Flex Shell",
        detail: "A min-height: 100dvh vertical flex column where main { flex: 1 } expands on short pages to pin the footer cleanly to the bottom of the viewport.",
      },
      {
        term: "Holy Grail Flex Architecture",
        detail: "A classic multi-region app layout pairing a full-width header and footer with a flexible center main column flanked by fixed-width sidebars.",
      },
      {
        term: "Media Object Pattern",
        detail: "A reusable flex row coupling a non-shrinking visual thumb with a flex: 1; min-width: 0 content block—powering comments, notifications, and feed cards.",
      },
      {
        term: "Responsive Toolbar & Action Bar",
        detail: "A wrapping horizontal flex bar combining flex-wrap, gap, and margin-inline-start: auto to keep primary and secondary controls balanced across screen widths.",
      },
      {
        term: "Dynamic Viewport Floor (min-height: 100dvh)",
        detail: "Ensures full-height page shells adapt to mobile browser chrome while expanding freely whenever page content grows taller.",
      },
    ],
    syntaxBlocks: [
      `/* Pattern 1: Bulletproof Sticky Footer + Holy Grail Shell */\n.page-shell {\n  display: flex;\n  flex-direction: column;\n  min-height: 100dvh;\n}\n\n.shell-body {\n  display: flex;\n  flex: 1;\n  gap: 1.5rem;\n  padding: 1.5rem;\n}\n\n.shell-sidebar { flex: 0 0 220px; }\n.shell-main { flex: 1; min-width: 0; }\n\n@media (max-width: 768px) {\n  .shell-body { flex-direction: column; }\n  .shell-sidebar { flex-basis: auto; }\n}`,
      `/* Pattern 2: Classic Media Object (Notifications, Comments, Feed Items) */\n.media-object {\n  display: flex;\n  align-items: flex-start;\n  gap: 1rem;\n}\n\n.media-object .media-icon {\n  flex-shrink: 0;\n  width: 44px;\n  height: 44px;\n}\n\n.media-object .media-content {\n  flex: 1;\n  min-width: 0;\n}`,
      `/* Pattern 3: Input + Attached Submit Button Group */\n.input-group {\n  display: flex;\n}\n.input-group input {\n  flex: 1;\n  min-width: 0;\n  border-radius: 8px 0 0 8px;\n}\n.input-group button {\n  flex-shrink: 0;\n  border-radius: 0 8px 8px 0;\n}`,
    ],
    examples:
      "Example 1 — Short Page Sticky Footer Check:\n// Page has only 2 lines inside <main>; min-height: 100dvh + main { flex: 1 } still pins <footer> flush to bottom.\n\nExample 2 — Input + Button Composite Search:\n// .input-group input { flex: 1; min-width: 0; } + button { flex-shrink: 0; }\n// Output: Input fills 100% of remaining width cleanly down to 280px viewports without clipping the Submit button.\n\nExample 3 — Dual-Axis Empty State Card:\n// .empty-state { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.75rem; min-height: 320px; }",
    practicalDemo:
      "1. Build a `.page-shell` with `<header>`, `<div class=\"shell-body\">` (sidebar + main), and `<footer>` containing only 2 lines of sample text.\n2. Apply `display: flex; flex-direction: column; min-height: 100dvh;` to `.page-shell` and `flex: 1` to `.shell-body`, confirming `<footer>` snaps to the viewport bottom.\n3. Add 20 paragraphs to `.shell-main` to confirm `<footer>` gracefully pushes down past the fold.\n4. Inside `.shell-main`, render two `.media-object` comment rows and an `.input-group` newsletter form, then resize below `768px`.",
    realWorldUseCases:
      "Web app shells (Gmail, Slack, GitHub), comment threads and activity feeds (Media Object), search/newsletter inline inputs, and centered dashboard empty states are built directly from these Flexbox patterns.",
    summary:
      "Combine `min-height: 100dvh` with `flex: 1` for sticky footers and Holy Grail shells, use `flex-shrink: 0` + `flex: 1; min-width: 0;` for rock-solid Media Objects and input groups, and wrap toolbars cleanly with `gap`.",
  },
  "CSS Grid Auto-Placement, auto-fill vs auto-fit & minmax()": {
    introduction:
      "Responsive card grids used to require three or four tedious `@media` breakpoints manually changing `2` columns to `3` to `4`. CSS Grid replaces all of those breakpoints with a single expressive declaration: `repeat(auto-fit, minmax(min(260px, 100%), 1fr))`—creating intrinsically responsive grids that add columns automatically as space allows.\n\nTo master dynamic CMS grids where card counts change constantly, you also need to know the critical difference between **`auto-fill`** and **`auto-fit`**, how **`grid-auto-flow: dense`** backfills awkward gaps left by wide featured cards, and how **implicit tracks** (`grid-auto-rows`) size dynamically generated rows.",
    explanation:
      "### How It Works\n- **`minmax(min, max)`:** Defines a flexible track size range. In `minmax(250px, 1fr)`, each column stays at least `250px` wide and expands equally (`1fr`) to share leftover space. Wrapping the minimum in **`min(250px, 100%)`** prevents horizontal overflow on screens narrower than `250px`!\n- **`auto-fill` vs. `auto-fit`:** Both pack as many tracks of at least the minimum size as fit across the row:\n  - **`auto-fill`:** Keeps empty trailing tracks open at `minmax()` width—so if a 4-column grid only has 2 items, those 2 items sit in columns 1 and 2 while columns 3 and 4 remain blank!\n  - **`auto-fit`:** **Collapses** empty trailing tracks to `0px`, allowing your 2 items to expand and fill the entire row cleanly!\n- **Explicit vs. Implicit Grid & `grid-auto-rows`:** Rows defined in `grid-template-rows` are *explicit*. Any extra cards generated by a database loop flow into *implicit* rows controlled by `grid-auto-rows` (e.g., `grid-auto-rows: minmax(180px, auto)`).\n- **`grid-auto-flow: dense`:** When a `span 2` featured card leaves a 1-column hole earlier in a row, `grid-auto-flow: dense` lets later 1-column items jump backward visually to plug the empty cell!\n\n### Key Comparison / Rules\n- **When to Pick `auto-fill` vs. `auto-fit`:** Pick `auto-fill` when sparse rows should maintain consistent card widths (e.g., search results with 1–2 items shouldn't stretch one lonely product card across `1200px`!). Pick `auto-fit` for marketing feature grids where 2 or 3 items should fill the full banner width.\n- **Accessibility Warning for `grid-auto-flow: dense`:** Like Flexbox `order`, `dense` changes visual order without updating DOM/Tab order—safe for decorative photo galleries, risky for keyboard-navigated forms or numbered cards.\n- **Preventing `1fr` Blowout:** `1fr` actually means `minmax(auto, 1fr)`! If a grid child holds a wide `<pre>` code block, replace `1fr` with `minmax(0, 1fr)` so the track shrinks cleanly.\n\n### Common Mistakes & Fixes\n- **Using `minmax(320px, 1fr)` on 300px mobile viewports:** The fixed `320px` floor overflows the screen! Fix by writing `minmax(min(320px, 100%), 1fr)`.\n- **Stretching a single search result to 100% width because of `auto-fit`:** Fix by switching to `auto-fill` (or setting `max-width` on cards).\n- **Wide `<pre>` or carousel breaking a `1fr` grid column:** Fix by using `minmax(0, 1fr)` in `grid-template-columns`.",
    concepts: [
      {
        term: "auto-fill vs. auto-fit",
        detail: "auto-fill preserves empty column tracks so few items keep standard card widths; auto-fit collapses empty tracks to 0px so existing items stretch across the full row.",
      },
      {
        term: "Overflow-Safe minmax(min(X, 100%), 1fr)",
        detail: "Builds breakpoint-free responsive columns that wrap automatically while capping the minimum size at 100% container width on ultra-narrow viewports.",
      },
      {
        term: "Implicit Tracks (grid-auto-rows)",
        detail: "Automatically generated rows created when DOM items exceed explicit template rows, sized uniformly via grid-auto-rows.",
      },
      {
        term: "grid-auto-flow: dense",
        detail: "Backfills blank grid cells caused by multi-column spanning items by pulling smaller subsequent items upward into open slots.",
      },
      {
        term: "minmax(0, 1fr) Blowout Fix",
        detail: "Replaces default minmax(auto, 1fr) behavior so grid tracks can shrink below long unbroken content or scrollable code blocks.",
      },
    ],
    syntaxBlocks: [
      `/* Breakpoint-Free Responsive Product Grid (Preserves Card Widths) */\n.product-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(min(260px, 100%), 1fr));\n  gap: 1.5rem;\n}`,
      `/* Marketing Feature Row (Stretches 2 or 3 Items to Fill Width) */\n.feature-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));\n  gap: 1.25rem;\n}`,
      `/* Bento Gallery with Dense Backfill & Uniform Implicit Row Height */\n.bento-gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n  grid-auto-rows: 160px;\n  grid-auto-flow: dense;\n  gap: 1rem;\n}\n\n.bento-gallery .featured {\n  grid-column: span 2;\n  grid-row: span 2;\n}`,
    ],
    examples:
      "Example 1 — 2 Cards in a 1200px Container:\n// auto-fill + minmax(260px, 1fr) -> renders 2 cards on the left half + 2 empty column slots on the right.\n// auto-fit + minmax(260px, 1fr) -> renders 2 wide 580px cards filling the entire 1200px width.\n\nExample 2 — Preventing Mobile Overflow Below 280px:\n// minmax(min(280px, 100%), 1fr) safely shrinks down to 100% on a 240px smartwatch or split-screen pane.\n\nExample 3 — Fixing Grid Track Blowout:\n// .docs-shell { grid-template-columns: 240px minmax(0, 1fr); } prevents <pre> code blocks from widening the main column.",
    practicalDemo:
      "1. Create two identical 2-card containers: give one `repeat(auto-fill, minmax(min(240px, 100%), 1fr))` and the other `repeat(auto-fit, ...)`.\n2. Open Chrome DevTools -> **Elements** -> click the **`grid` badge** next to each container to overlay numbered dashed grid lines and watch `auto-fill` keep empty tracks open while `auto-fit` collapses them!\n3. Build a `.bento-gallery` of 8 tiles where tile #2 and tile #4 span 2 columns (`grid-column: span 2`) and toggle `grid-auto-flow: dense` on/off to see gaps backfill.\n4. Shrink the browser to `220px` width to confirm `min(240px, 100%)` prevents horizontal scrollbars.",
    realWorldUseCases:
      "E-commerce search grids (`auto-fill`), SaaS feature bands (`auto-fit`), Apple/Linear-style Bento feature grids (`span 2` + `dense`), and photo galleries (`grid-auto-rows` + `dense`) use these intrinsic Grid primitives in production.",
    summary:
      "Use `repeat(auto-fill, minmax(min(260px, 100%), 1fr))` to preserve consistent card sizing with sparse results, `auto-fit` when items should expand across empty slots, `grid-auto-flow: dense` for Bento packing, and `minmax(0, 1fr)` against track blowouts.",
  },
  "Grid Template Areas & Named Line Architecture": {
    introduction:
      "Counting anonymous line numbers (`grid-column: 2 / 4; grid-row: 1 / 3;`) across large multi-breakpoint dashboards quickly becomes unreadable and fragile whenever you add a sidebar or reorder mobile sections. CSS Grid solves this readability problem with **`grid-template-areas`**—an intuitive ASCII-art map directly inside your stylesheet—and **named grid lines** (`[sidebar-start] 260px [main-start] 1fr`).\n\nWith named areas and lines, rearranging a full desktop application shell into a tablet or mobile stack takes a single re-drawn ASCII block inside one `@media` query, leaving every child item's CSS untouched.",
    explanation:
      "### How It Works\n- **`grid-template-areas`:** You name grid regions using quoted row strings, where each whitespace-separated word represents one column cell:\n  - Repeating a name horizontally or vertically (`\"header header\"` or `\"nav main\"`) merges those cells into one contiguous rectangle.\n  - A dot (`.` or `...`) marks an intentionally **empty cell**.\n  - Child elements simply declare `grid-area: sidebar;` (no line numbers needed!).\n- **Implicit `-start` / `-end` Magic:** Every named area `foo` automatically generates four implicit named lines (`foo-start`, `foo-end` on both axes!), letting other elements overlap or align precisely against `foo-start`.\n- **Explicit Named Grid Lines (`[name]`):** Inside `grid-template-columns` or `rows`, bracketed names label track boundaries (e.g., `[full-start] minmax(1rem, 1fr) [content-start] min(65ch, 100% - 2rem) [content-end] minmax(1rem, 1fr) [full-end]`)—powering the famous **full-bleed breakout article grid**!\n\n### Key Comparison / Rules\n- **Strict Rectangular Rule for `grid-template-areas`:** Every named area MUST form a single solid rectangle—L-shaped or T-shaped regions (`\"a a\" \"a b\"`) invalidate the entire `grid-template-areas` declaration!\n- **Equal Column Counts Per Row:** Every quoted string row in `grid-template-areas` must contain the exact same number of cell tokens.\n- **Named Areas vs. Named Lines:** Use `grid-template-areas` for application page shells (header, nav, main, aside, footer); use named grid lines for editorial breakout layouts where content sits in a `65ch` center track while heroes/images break out to `[full-start] / [full-end]`.\n\n### Common Mistakes & Fixes\n- **Creating an L-shaped area in `grid-template-areas`:** Browser silently drops the whole property. Fix by ensuring every named block forms a true rectangle or splitting into two distinct area names.\n- **Mismatched column counts across rows (`\"head head\"` + `\"nav main aside\"`):** Invalidates the template. Fix by matching token counts in every row string.\n- **Adding quotes around `grid-area: \"header\"`:** Area names on children are **unquoted identifiers** (`grid-area: header;`), whereas template rows ARE quoted!",
    concepts: [
      {
        term: "grid-template-areas ASCII Map",
        detail: "Visual quoted-row declarations that map named regions onto grid cells, enabling dramatic responsive layout shifts by updating only the parent template.",
      },
      {
        term: "Rectangular Area Constraint",
        detail: "Every area name in grid-template-areas must describe one unbroken rectangle with identical column counts on every row, or the entire rule is ignored.",
      },
      {
        term: "Empty Cell Tokens (.)",
        detail: "Using one or more consecutive dots (.) inside a template row reserves blank grid cells intentionally without inserting dummy spacer divs.",
      },
      {
        term: "Named Grid Lines ([line-name])",
        detail: "Custom identifiers placed in square brackets around track sizes so child elements can span to semantic boundaries like content-start or full-end.",
      },
      {
        term: "Editorial Breakout Grid Pattern",
        detail: "A named-line grid pairing a centered 65ch prose track with outer 1fr gutters so images and banners can span full-bleed with grid-column: full.",
      },
    ],
    syntaxBlocks: [
      `/* Responsive App Shell with grid-template-areas */\n.app-shell {\n  display: grid;\n  min-height: 100dvh;\n  gap: 1rem;\n  grid-template-columns: 1fr;\n  grid-template-areas:\n    "header"\n    "main"\n    "sidebar"\n    "footer";\n}\n\n.app-header  { grid-area: header; }\n.app-main    { grid-area: main; min-width: 0; }\n.app-sidebar { grid-area: sidebar; }\n.app-footer  { grid-area: footer; }\n\n@media (min-width: 900px) {\n  .app-shell {\n    grid-template-columns: 260px 1fr;\n    grid-template-rows: auto 1fr auto;\n    grid-template-areas:\n      "header  header"\n      "sidebar main"\n      "footer  footer";\n  }\n}`,
      `/* Named-Line Editorial Breakout Layout (65ch Center + Full-Bleed Media) */\n.article-grid {\n  display: grid;\n  grid-template-columns:\n    [full-start] minmax(1rem, 1fr)\n    [popout-start] minmax(0, 4rem)\n    [content-start] min(65ch, 100% - 2rem) [content-end]\n    minmax(0, 4rem) [popout-end]\n    minmax(1rem, 1fr) [full-end];\n}\n\n.article-grid > * { grid-column: content; }\n.article-grid > .popout { grid-column: popout; }\n.article-grid > .full-bleed { grid-column: full; }`,
    ],
    examples:
      "Example 1 — Intentional Blank Gutter Cell:\n// grid-template-areas: \"logo . nav\";\n// Output: Places logo in column 1, leaves column 2 blank, and places nav in column 3.\n\nExample 2 — Overlapping Area Boundaries:\n// Since area \"hero\" creates hero-start and hero-end lines, a badge can span grid-column: hero-start / hero-end.\n\nExample 3 — Single-Line Full-Bleed Article Image:\n// Inside .article-grid, adding class=\"full-bleed\" makes an image stretch edge-to-edge while prose stays at 65ch!",
    practicalDemo:
      "1. Build an `.app-shell` with `<header>`, `<aside>`, `<main>`, and `<footer>` mapped via `grid-area`.\n2. Draw the mobile 1-column `grid-template-areas` and desktop 2-column `grid-template-areas` inside `@media (min-width: 900px)`.\n3. Enable the Chrome DevTools **Grid Inspector** and check **\"Show area names\"** to see your named ASCII regions drawn directly over the page.\n4. Build a 5-track `.article-grid` with `[full-start]`, `[content-start]`, `[content-end]`, `[full-end]` and test `.full-bleed` breaking out cleanly.",
    realWorldUseCases:
      "Admin dashboards, documentation layouts (`header` / `sidebar` / `main` / `toc`), and long-form editorial blogs (Smashing Magazine, Josh Comeau's 65ch breakout grid) use `grid-template-areas` and named grid lines for crystal-clear layout maintenance.",
    summary:
      "`grid-template-areas` maps responsive layouts via readable ASCII matrices (respecting strict rectangular shapes), while named grid lines (`[content-start]` / `[full-end]`) unlock zero-hack editorial breakout tracks.",
  },
  "Grid Alignment, Place Shortcuts & Layering": {
    introduction:
      "CSS Grid gives you six orthogonal alignment properties (`justify-items`, `align-items`, `justify-content`, `align-content`, `justify-self`, `align-self`) plus concise **`place-*`** shorthands (`place-items: center`, `place-content: center`, `place-self: end`) that center icons, avatars, and modals in a single declaration.\n\nEven better, CSS Grid lets multiple child elements occupy the **exact same grid cell** (`grid-area: 1 / 1`)—eliminating `position: absolute` hacks for hero text over background images, video play overlays, and notification badges while preserving automatic container sizing!",
    explanation:
      "### How It Works\n- **`*-items` vs. `*-content` vs. `*-self`:**\n  - **`justify-items` / `align-items` (Shorthand: `place-items: <align> <justify>`):** Aligns **each grid item inside its own grid cell** (default `stretch`). `place-items: center` centers content horizontally and vertically inside every cell!\n  - **`justify-content` / `align-content` (Shorthand: `place-content: <align> <justify>`):** Aligns the **entire grid track matrix** inside the container whenever the tracks are smaller than the container (e.g., `place-content: center` centers a fixed `300px × 200px` grid inside a full-height viewport).\n  - **`justify-self` / `align-self` (Shorthand: `place-self: <align> <justify>`):** Overrides alignment for **one individual grid child** (`place-self: start end` pins a badge to the top-right corner of a stacked cell).\n- **Cell Layering (`grid-area: 1 / 1`):** Unlike Flexbox, Grid permits multiple children to target the exact same `grid-row: 1; grid-column: 1;` cell. They stack in DOM order (or by `z-index`—yes, Grid items respect `z-index` **without** `position: relative`!), and the container naturally grows to fit the tallest layer!\n\n### Key Comparison / Rules\n- **Order of Values in `place-*` Shorthands:** `place-items: <align-items> <justify-items>` (Block/Vertical first, Inline/Horizontal second!). Single value sets both (`place-items: center` = `center center`).\n- **Stacking with Grid vs. `position: absolute`:** With `position: absolute`, a long hero headline can overflow out the bottom of a fixed-height banner. When layered in the same `1 / 1` Grid cell, the container automatically expands to fit long translated titles without clipping!\n- **`justify-items` Does Not Exist in Flexbox:** Flexbox only aligns on the main axis via `justify-content` and `margin: auto`, whereas Grid gives full 2D `justify-items` and `justify-self`.\n\n### Common Mistakes & Fixes\n- **Expecting `place-content: center` to center small text inside a `1fr` cell:** `1fr` stretches the track to fill 100% of the container, leaving zero leftover track space for `place-content`! Fix by using `place-items: center` on the grid (or `place-self: center` on the child).\n- **Reversing axes in `place-self: left top`:** Remember Block (vertical) comes **first**, Inline (horizontal) comes **second** (`place-self: start end` = top-right in LTR).\n- **Forgetting `min-height` or `aspect-ratio` on layered hero images:** Make the background `<img>` fill the cell with `width: 100%; height: 100%; object-fit: cover; grid-area: 1 / 1;`.",
    concepts: [
      {
        term: "place-items & place-self Shorthands",
        detail: "Combines vertical block alignment (first) and horizontal inline alignment (second) for grid cell contents, making centering a one-line declaration.",
      },
      {
        term: "place-content Track Alignment",
        detail: "Positions the entire set of explicit grid rows and columns inside an oversized container when tracks do not span 100% via fr units.",
      },
      {
        term: "Grid Cell Stacking (grid-area: 1 / 1)",
        detail: "Places multiple sibling elements into identical row/column coordinates so they layer cleanly on top of each other without leaving document flow.",
      },
      {
        term: "Position-Free z-index in Grid",
        detail: "Direct children of a display: grid (or flex) container honor z-index layering natively without needing position: relative.",
      },
      {
        term: "Flow-Safe Hero Overlays",
        detail: "Layering background photos, gradient scrims, and foreground headlines in a shared 1 / 1 cell so long text naturally grows the hero height instead of overflowing.",
      },
    ],
    syntaxBlocks: [
      `/* One-Line Centering & Corner Pinning */\n.icon-circle {\n  display: grid;\n  place-items: center;\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n}\n\n.overlay-badge {\n  grid-area: 1 / 1;\n  place-self: start end; /* Top-right corner inside shared cell */\n  margin: 0.75rem;\n  z-index: 2; /* Works on Grid items without position: relative! */\n}`,
      `/* Position-Free Layered Hero Card (Never Clips Tall Headlines) */\n.hero-stack {\n  display: grid;\n  min-height: 420px;\n  border-radius: 16px;\n  overflow: hidden;\n}\n\n.hero-stack > * {\n  grid-area: 1 / 1;\n}\n\n.hero-bg {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.hero-scrim {\n  background: linear-gradient(to top, rgb(15 23 42 / 0.8), transparent 65%);\n}\n\n.hero-copy {\n  place-self: end start;\n  padding: 2rem;\n  color: #ffffff;\n  z-index: 1;\n}`,
    ],
    examples:
      "Example 1 — Fastest Centering in CSS:\n// .loader-screen { display: grid; place-items: center; min-height: 100dvh; }\n// Output: Centers a spinner or modal box horizontally and vertically in 3 lines.\n\nExample 2 — Video Thumbnail + Centered Play Button:\n// Both <img> and <button class=\"play\"> use grid-area: 1 / 1; .play adds place-self: center;.\n// Output: Play button sits dead-center over the thumbnail with zero position: absolute math.\n\nExample 3 — Two-Line Diagonal Card Layout:\n// Set place-self: start start on top badge and place-self: end end on bottom CTA inside one stacked cell.",
    practicalDemo:
      "1. Create a `.hero-stack` container holding an `<img>`, a `.hero-scrim` `<div>`, and a `.hero-copy` `<div>`.\n2. Assign `grid-area: 1 / 1` to all three children via `.hero-stack > * { grid-area: 1 / 1; }`.\n3. Position `.hero-copy` at the bottom-left with `place-self: end start;` and add an overlapping \"Featured\" badge at top-right with `place-self: start end;`.\n4. Paste 4 extra paragraphs into `.hero-copy` and verify the entire `.hero-stack` (including its background image and gradient scrim!) expands smoothly instead of overflowing.",
    realWorldUseCases:
      "Streaming media cards (poster + gradient scrim + centered play icon + top-right duration badge), hero banners that safely accommodate long localized headlines, and `place-items: center` icon buttons rely on Grid alignment and cell stacking.",
    summary:
      "Use `place-items` and `place-self` (vertical first, horizontal second) for effortless 2D alignment, and layer overlapping elements in shared `grid-area: 1 / 1` cells instead of brittle `position: absolute` overlays.",
  },
  "CSS Subgrid for Nested Card Alignment": {
    introduction:
      "Consider a 3-column pricing or blog card grid where Card 1 has a 1-line title, Card 2 has a 3-line title, and Card 3 has a 2-line title. Each card looks fine individually, yet across the row their subtitles, body paragraphs, and divider lines sit at jagged, misaligned heights! Standard `display: grid` on `.card` only sees its own internal tracks—it cannot align rows with sibling cards.\n\n**CSS Subgrid** (`grid-template-rows: subgrid` and `grid-template-columns: subgrid`) solves this classic design challenge cleanly: nested cards inherit the exact row or column track lines of their parent grid, locking titles, descriptions, and footers into razor-sharp cross-card horizontal alignment.",
    explanation:
      "### How It Works\nWhen a grid item itself becomes `display: grid` and sets **`grid-template-rows: subgrid`** (or `grid-template-columns: subgrid`), it stops inventing isolated internal row tracks and instead adopts the row tracks spanned on its parent grid:\n1. Give the outer `.card-grid` `display: grid` and `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`.\n2. Give each `.card` `display: grid`, span it across the number of internal sections it holds (e.g., `grid-row: span 3;` for header, body, footer), and declare **`grid-template-rows: subgrid;`**. (You can even set `grid-template-rows: auto 1fr auto` inside a subgrid? Wait—no! The *parent* `.card-grid` can set `grid-auto-rows` or let implicit tracks auto-size so the tallest header in row 1 sets the header height for ALL cards in that row!)\n3. Because `.card` spans 3 parent rows, the tallest 3-line title in any card expands Row 1 for *every* card in that horizontal band, aligning every body paragraph and footer automatically!\n\n### Key Comparison / Rules\n- **Gap Inheritance & Override:** A subgrid automatically inherits its parent grid's `gap` unless you override it directly on the subgrid (`row-gap: 0.75rem;`)!\n- **Explicit `grid-row: span N` Requirement:** If a card has 3 direct children (heading, body, footer) and you forget `grid-row: span 3`, all 3 children cram into row 1! Always match `grid-row: span N` to the number of aligned bands.\n- **Row Subgrid vs. Column Subgrid:** Row subgrid (`grid-template-rows: subgrid`) aligns horizontal bands across sibling cards in a grid row. Column subgrid (`grid-template-columns: subgrid`) aligns inner form labels or nested editorial blocks to an outer page column grid.\n\n### Common Mistakes & Fixes\n- **Forgetting `grid-row: span N` on the subgrid card:** Collapses all card sections into a single row track. Fix by setting `grid-row: span 3;` (for 3 bands) on `.card`.\n- **Huge double gaps between card bands:** Inherited parent `gap: 2rem` gets applied inside the card between title and body too! Fix by overriding `row-gap: 0.75rem;` on `.card` while keeping `gap: 2rem;` on `.card-grid`.\n- **Miscounting direct children inside `.card`:** An extra badge `<span>` steals one of the 3 spanned rows. Fix by grouping card header elements inside a `<header>` wrapper so `.card` has cleanly structured direct children.",
    concepts: [
      {
        term: "grid-template-rows: subgrid",
        detail: "Allows a nested grid container to adopt its parent grid's row tracks instead of generating independent rows, aligning internal sections across sibling cards.",
      },
      {
        term: "grid-template-columns: subgrid",
        detail: "Shares the parent grid's column tracks with nested elements so deeply nested forms or components stay snapped to the global page grid.",
      },
      {
        term: "Multi-Row Span Coupling (grid-row: span N)",
        detail: "Reserves N parent row tracks for each card so each direct child inside the card maps cleanly to one shared horizontal track across the row.",
      },
      {
        term: "Subgrid Gap Inheritance",
        detail: "Subgrids inherit the parent grid's row and column gaps by default, which can be overridden locally on the subgrid container.",
      },
      {
        term: "Cross-Card Baseline Symmetry",
        detail: "Automatic alignment of varying-length headings, pricing badges, descriptions, and footer actions without fixed pixel heights or JavaScript measurement.",
      },
    ],
    syntaxBlocks: [
      `/* Aligned Card Grid Using CSS Subgrid */\n.pricing-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));\n  gap: 1.5rem;\n}\n\n.pricing-card {\n  display: grid;\n  grid-row: span 3; /* Matches 3 direct children: header, features, cta */\n  grid-template-rows: subgrid;\n  row-gap: 0.75rem; /* Overrides parent's 1.5rem gap inside the card */\n  padding: 1.5rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n}`,
      `/* Column Subgrid: Aligning Nested Form Rows to Outer Page Columns */\n.page-grid {\n  display: grid;\n  grid-template-columns: repeat(12, minmax(0, 1fr));\n  gap: 1.5rem;\n}\n\n.form-section {\n  display: grid;\n  grid-column: 2 / 10; /* Spans 8 columns of parent */\n  grid-template-columns: subgrid; /* Inherits those exact 8 column lines */\n}\n\n.form-section label { grid-column: 1 / 3; }\n.form-section input { grid-column: 3 / -1; }`,
    ],
    examples:
      "Example 1 — 3-Row Card Band Alignment:\n// Card A title: 1 line; Card B title: 3 lines; Card C title: 2 lines.\n// Output: All three cards start their body description on the exact same horizontal pixel line below Card B's 3-line title!\n\nExample 2 — Adding a 4th Image Band:\n// Add <img> + header + body + footer -> simply update .card { grid-row: span 4; }.\n\nExample 3 — Progressive Fallback:\n// Even in legacy non-subgrid engines, cards still render stacked cleanly when wrapped in @supports (grid-template-rows: subgrid) or fallback auto tracks.",
    practicalDemo:
      "1. Build a 3-card `.pricing-grid` where Card 1 has a 2-word `<h3>`, Card 2 has a 12-word `<h3>`, and Card 3 has a 5-word `<h3>`, each followed by a `<p>` description and a `<footer>` button.\n2. Inspect the grid first with standard independent card rows (notice misaligned `<p>` tops) vs. adding `grid-row: span 3; grid-template-rows: subgrid;`.\n3. Override `row-gap: 0.75rem` inside `.pricing-card` so internal spacing feels tight while outer grid gaps stay `1.5rem`.\n4. Turn on the Chrome DevTools **Grid Inspector** to watch the parent's `subgrid` row lines pass straight through all three cards.",
    realWorldUseCases:
      "SaaS pricing comparison tables, e-commerce product cards (aligning badge, title, star rating, price, and Add-to-Cart button across rows), and 12-column editorial design systems rely on `subgrid` for crisp multi-card alignment.",
    summary:
      "Use `grid-template-rows: subgrid` paired with `grid-row: span N` and a custom `row-gap` to align titles, bodies, and footers cleanly across sibling cards without rigid fixed heights.",
  },
  "CSS Scroll Snap Carousels & Smooth Scrolling": {
    introduction:
      "Horizontal product carousels, mobile onboarding slides, and testimonial strips traditionally shipped kilobytes of JavaScript slider libraries just to make swipes lock cleanly onto each card. **CSS Scroll Snap** delivers native, 60fps, hardware-accelerated touch and trackpad snapping directly in CSS—automatically preserving keyboard arrow navigation, accessibility, and screen-reader support.\n\nPaired with **`overscroll-behavior`** (preventing nested modals or carousels from accidentally scrolling the outer page behind them), CSS Scroll Snap turns ordinary overflowing Flex/Grid containers into tactile, physics-driven carousels in under ten lines.",
    explanation:
      "### How It Works\nCSS Scroll Snap uses two sets of properties—one on the **scroll container** and one on the **snap children**:\n- **On Scroll Container:**\n  - `overflow-x: auto;` (or `overflow-y: auto;`) makes the box scrollable.\n  - `scroll-snap-type: x mandatory;` locks the container to snap horizontally after every scroll gesture. `mandatory` forces resting strictly on a snap point; `proximity` snaps only when close to an edge (safer for tall vertical sections so users aren't blocked from reading middle content!).\n  - `scroll-padding-inline: 1rem;` adds breathing room between the snapped card and the scroll container's left/right edge.\n- **On Child Snap Items:**\n  - `scroll-snap-align: start;` (or `center`, `end`) specifies which edge of the child locks to the container's snap port.\n  - `scroll-snap-stop: always;` prevents fast trackpad/finger flicks from skipping past 4 slides at once.\n- **`overscroll-behavior: contain`:** Stops scroll chaining! When a user scrolls to the bottom of a scrollable modal or sidebar drawer, `overscroll-behavior: contain` stops the outer `<body>` page from suddenly scrolling underneath.\n\n### Key Comparison / Rules\n- **`mandatory` vs. `proximity`:** Use `mandatory` for compact card carousels or full-screen slide decks where every card fits comfortably inside the viewport. Use `proximity` for tall variable-height sections—otherwise `mandatory` makes content taller than the viewport impossible to read!\n- **Touch + Trackpad + Keyboard:** Native `overflow-x: auto` automatically supports touch swipe, Shift+wheel, trackpad two-finger swipe, and Tab/Arrow key focus scrolling without custom event listeners.\n- **Flexbox `flex: 0 0 85%` Card Peeking:** Setting mobile carousel cards to `80%–85%` width lets the next card peek in from the right edge—an unmistakable visual affordance telling users to swipe horizontally.\n\n### Common Mistakes & Fixes\n- **Using `scroll-snap-type: y mandatory` on long variable-height blog sections:** Snaps readers violently away from the middle of a tall section! Fix by using `proximity` for tall content.\n- **Forgetting `scroll-padding-inline` when container has horizontal padding:** The snapped card bangs flush against the viewport edge, ignoring the container's `padding-left`. Fix by matching `scroll-padding-inline` to the container's `padding-inline`.\n- **Nested drawer scrolling dragging the main page once it hits bottom:** Fix by adding `overscroll-behavior: contain;` on modals, chat boxes, and sidebars.",
    concepts: [
      {
        term: "scroll-snap-type (mandatory vs. proximity)",
        detail: "Enables scroll snapping along the x, y, or both axes—mandatory always rests on a snap target, while proximity only snaps near boundaries.",
      },
      {
        term: "scroll-snap-align",
        detail: "Placed on child slides to align their start, center, or end edge with the scroll container's snapport.",
      },
      {
        term: "scroll-snap-stop: always",
        detail: "Forces momentum flings to pause on every intermediate slide instead of flying past multiple cards in one swipe.",
      },
      {
        term: "scroll-padding-inline",
        detail: "Offsets the container's internal snap alignment edge so snapped cards retain clean left/right margin breathing room.",
      },
      {
        term: "overscroll-behavior: contain",
        detail: "Blocks scroll chaining and accidental mobile pull-to-refresh triggers inside scrollable drawers, modals, and horizontal strips.",
      },
    ],
    syntaxBlocks: [
      `/* Smooth Horizontal Touch Carousel with Peeking Next Card */\n.carousel {\n  display: flex;\n  gap: 1rem;\n  overflow-x: auto;\n  padding-inline: 1.25rem;\n  scroll-padding-inline: 1.25rem; /* Matches container padding */\n  scroll-snap-type: x mandatory;\n  overscroll-behavior-x: contain; /* Prevents browser Back swipe trigger */\n}\n\n.carousel > .slide {\n  flex: 0 0 min(82%, 340px); /* Shows peek of next slide on mobile */\n  scroll-snap-align: start;\n  scroll-snap-stop: always;\n}`,
      `/* Scrollable Modal Drawer Without Outer Page Scroll Chaining */\n.drawer-body {\n  max-height: 70dvh;\n  overflow-y: auto;\n  overscroll-behavior-y: contain;\n}`,
    ],
    examples:
      "Example 1 — Centered Gallery Photo Strip:\n// .gallery { scroll-snap-type: x mandatory; } + .photo { scroll-snap-align: center; }\n// Output: Every photo snaps squarely to the center of the viewport on swipe.\n\nExample 2 — Preventing Accidental Back-Navigation Swipe:\n// overscroll-behavior-x: contain on a horizontal carousel stops Chrome/Safari from triggering page Back when swiping past slide 1.\n\nExample 3 — Vertical Full-Screen Presentation Deck:\n// .deck { height: 100dvh; overflow-y: auto; scroll-snap-type: y mandatory; } + .slide { height: 100dvh; scroll-snap-align: start; }",
    practicalDemo:
      "1. Build a `.carousel` flex row containing 6 cards sized `flex: 0 0 min(80%, 300px)` inside a `390px`-wide preview.\n2. Add `overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 1rem;` on `.carousel` and `scroll-snap-align: start;` on each card.\n3. Drag the horizontal scrollbar or swipe with trackpad/DevTools touch mode to watch cards snap crisply with the next card peeking.\n4. Add a scrollable `.drawer-body` with `overscroll-behavior: contain` and confirm scrolling past its bottom no longer drags the outer `<body>`.",
    realWorldUseCases:
      "Netflix/Spotify horizontal media rows, e-commerce product image galleries, Instagram-style story strips, and slide-over filter drawers (`overscroll-behavior: contain`) use native CSS Scroll Snap for smooth zero-bundle-weight interactions.",
    summary:
      "Combine `scroll-snap-type: x mandatory` and `scroll-padding-inline` on overflowing containers with `scroll-snap-align` on items for native 60fps carousels—and always add `overscroll-behavior: contain` to prevent scroll chaining.",
  },
  "CSS Multi-Column Layout & Table Styling": {
    introduction:
      "Long lists of links, FAQ directories, and editorial magazines often benefit from flowing continuous prose across balanced vertical newspaper columns (`column-count`, `column-width`) rather than splitting items manually across Grid cells. **CSS Multi-Column Layout** pours text and inline cards smoothly from column to column, inserting crisp vertical divider rules (`column-rule`) automatically.\n\nMeanwhile, structured financial reports and admin dashboards depend on **HTML `<table>` styling**—where `border-collapse`, `table-layout: fixed`, `tabular-nums`, and responsive horizontal scroll wrappers keep dense numerical data razor-sharp and aligned.",
    explanation:
      "### How It Works\n**Multi-Column Layout:**\n- **`columns: <column-width> <column-count>`:** Setting `columns: 240px 3;` tells the browser: *create up to 3 columns, each at least 240px wide*, automatically dropping down to 2 or 1 column on narrow screens without media queries!\n- **`column-gap` & `column-rule`:** `column-gap: 2rem;` separates columns; `column-rule: 1px solid #cbd5e1;` draws a vertical divider strictly *between* columns (never on outer edges).\n- **`column-span: all`:** Lets an `<h2>` section banner cut cleanly across all columns.\n- **`break-inside: avoid`:** Prevents a card, figure, or `<li>` from getting sliced awkwardly in half between the bottom of Column 1 and the top of Column 2!\n\n**Production Data Table Styling:**\n- **`border-collapse: collapse;`:** Merges adjacent double cell borders into crisp single `1px` grid lines.\n- **`table-layout: fixed;`:** Tells the browser to read column widths strictly from the first row (`<th>` / `<col>`) and render immediately without waiting to measure 5,000 rows—and enables `text-overflow: ellipsis` inside `<td>`!\n- **`font-variant-numeric: tabular-nums;`:** Aligns currency values and percentages vertically down columns.\n\n### Key Comparison / Rules\n- **CSS Grid vs. Multi-Column Layout:** Use CSS Grid when items are independent 2D cards ordered row-by-row (left-to-right). Use Multi-Column (`columns`) when continuous prose or long alphabetical lists should flow **top-to-bottom** down Column 1 before continuing into Column 2.\n- **Responsive Tables Without Breaking Layout:** Wrap wide `<table>` elements in `<div class=\"table-scroll\">` (`overflow-x: auto; max-width: 100%;`) so wide data tables scroll cleanly on mobile instead of blowing out the page.\n- **`break-inside: avoid` Caution:** Remember `break-inside: avoid` applies to both multi-column flows AND `@media print` page breaks!\n\n### Common Mistakes & Fixes\n- **Cards splitting in half across two columns in a masonry-like multi-column layout:** Fix by adding `break-inside: avoid;` (and `margin-bottom: 1rem;`) to each child card.\n- **Adding `border-radius` directly to `<table>` with `border-collapse: collapse;`:** Collapsing borders ignores `border-radius`! Fix by putting `border-radius` + `overflow: hidden` + outer border on the wrapper `<div>` (or using `border-collapse: separate; border-spacing: 0;`).\n- **Text overflowing `<td>` ignoring `text-overflow: ellipsis`:** Default `table-layout: auto` expands cells infinitely. Fix by setting `table-layout: fixed; width: 100%;` on `<table>`.",
    concepts: [
      {
        term: "Responsive columns Shorthand",
        detail: "Combines column-width and column-count (e.g., columns: 250px 3) so multi-column prose automatically collapses from 3 columns to 1 as viewports narrow.",
      },
      {
        term: "break-inside: avoid",
        detail: "Prevents cards, figures, or list items from splitting across column breaks or printed page breaks.",
      },
      {
        term: "column-rule & column-span",
        detail: "Draws clean vertical separator rules strictly between active columns and lets headings span across every column with column-span: all.",
      },
      {
        term: "border-collapse & table-layout: fixed",
        detail: "Merges adjacent cell borders into single lines and locks fast fixed-width column rendering that supports cell ellipsis truncation.",
      },
      {
        term: "tabular-nums Financial Alignment",
        detail: "Forces monospace digit widths in proportional fonts so numbers align cleanly down numeric table columns.",
      },
    ],
    syntaxBlocks: [
      `/* Responsive Newspaper Multi-Column Directory / Masonry Cards */\n.directory-columns {\n  columns: 240px 3;\n  column-gap: 2rem;\n  column-rule: 1px solid #e2e8f0;\n}\n\n.directory-columns h2 {\n  column-span: all;\n  margin-bottom: 1rem;\n}\n\n.directory-card {\n  break-inside: avoid; /* Never splits a card across two columns */\n  margin-bottom: 1rem;\n}`,
      `/* Clean Responsive Financial Data Table */\n.table-wrap {\n  overflow-x: auto;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n}\n\n.data-table {\n  width: 100%;\n  border-collapse: collapse;\n  table-layout: fixed;\n  font-variant-numeric: tabular-nums;\n}\n\n.data-table th,\n.data-table td {\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid #e2e8f0;\n  text-align: start;\n}\n\n.data-table td.num { text-align: end; }`,
    ],
    examples:
      "Example 1 — Alphabetical Footer Link Lists:\n// ul.footer-links { columns: 160px 3; column-gap: 1.5rem; }\n// Output: Automatically distributes 15 links evenly across 3 vertical columns on desktop and 1 column on phones.\n\nExample 2 — Truncating Long URLs Inside Table Cells:\n// table { table-layout: fixed; } + td.url { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n// Output: Long URLs truncate cleanly instead of stretching the column to 900px.\n\nExample 3 — Clean Outer Rounded Borders on Tables:\n// Wrap <table> inside .table-wrap { border: 1px solid #cbd5e1; border-radius: 10px; overflow: hidden; } and omit bottom border on tbody tr:last-child td.",
    practicalDemo:
      "1. Create a 9-card glossary inside `.directory-columns` with `columns: 220px 3; column-gap: 2rem; column-rule: 1px solid #cbd5e1;`.\n2. Temporarily remove `break-inside: avoid` on `.directory-card` to see a card tear across two columns, then restore `break-inside: avoid` to keep every card intact.\n3. Build a 4-column financial `.data-table` wrapped in `.table-wrap`, applying `border-collapse: collapse`, `table-layout: fixed`, and `font-variant-numeric: tabular-nums`.\n4. Shrink the browser to `360px` to verify `.table-wrap` scrolls horizontally without breaking outer page layout.",
    realWorldUseCases:
      "Documentation indexes and mega-menus (`columns`), SaaS billing/invoice history tables (`tabular-nums`, `table-layout: fixed`), and Pinterest-lite variable-height card columns (`break-inside: avoid`) rely on multi-column and table styling.",
    summary:
      "Use `columns` with `break-inside: avoid` for responsive flowing newspaper columns and vertical lists, and pair `border-collapse: collapse`, `table-layout: fixed`, `tabular-nums`, and scrollable wrappers for rock-solid data tables.",
  },
  "Container Queries (@container) & Container Units": {
    introduction:
      "Traditional `@media` queries inspect the **browser viewport** width—which fails completely when building reusable UI components! A product card might look wide inside the `<main>` column on a `1440px` desktop, yet get squeezed into a `260px` `<aside>` sidebar on that exact same `1440px` screen. Viewport media queries cannot tell a component how much room its *parent container* actually gave it.\n\n**CSS Container Queries (`@container`)** solve component-driven responsiveness natively: components query the width (or style) of their nearest designated ancestor container and adapt cleanly anywhere you drop them—sidebar, modal, dashboard widget, or full-bleed hero—accompanied by container query length units like **`cqi`** and **`cqw`**.",
    explanation:
      "### How It Works\n1. **Declare a Containment Context:** Place `container-type: inline-size;` (plus an optional `container-name: card;`) on the **wrapper** element around your component. `inline-size` isolates width queries without locking height—allowing content to grow vertically naturally.\n2. **Write `@container` Rules:** Inside `@container (min-width: 420px) { ... }` (or named `@container card (width >= 420px) { ... }`), restyle child elements whenever *that wrapper* reaches 420px wide.\n3. **Container Query Units (`cqw`, `cqi`, `cqh`, `cqb`):** `1cqi` equals **1% of the container's inline width**, letting component headings (`font-size: clamp(1rem, 4cqi, 1.75rem)`) scale smoothly relative to their card width rather than the whole browser window!\n\n### Key Comparison / Rules\n- **`container-type: inline-size` vs. `size`:** Always prefer `inline-size`! Setting `container-type: size` turns on block-axis containment too, collapsing an unconstrained container's height to `0px` unless explicitly given a fixed height.\n- **Cannot Query Yourself:** An element with `container-type: inline-size` cannot alter its *own* styles inside `@container`—only its **descendants** can! Always wrap the responsive component in a parent container (`.card-wrap` -> `.card`).\n- **Media Queries vs. Container Queries:** Keep `@media` for page-level macro architecture (switching overall grid columns or global navbars); use `@container` for modular cards, widgets, banners, and forms reused across varying column widths.\n\n### Common Mistakes & Fixes\n- **Trying to query `.card` directly when `.card` itself has `container-type: inline-size`:** `@container (min-width: 400px) { .card { ... } }` matches `.card` inside an *ancestor* container, NOT `.card` itself! Fix by styling `.card-inner` inside `.card`, or putting `container-type: inline-size` on `.card-slot`.\n- **Using `container-type: size` on auto-height cards:** Causes cards to collapse vertically to `0px`! Fix by using `container-type: inline-size`.\n- **Forgetting `container-name` when nested containers exist:** An inner card might accidentally measure an outer widget container. Fix by naming containers (`container: sidebar / inline-size;`) and querying `@container sidebar (...)`.",
    concepts: [
      {
        term: "container-type: inline-size",
        detail: "Registers an element as a width-queryable container while letting its vertical block height continue expanding naturally with inner content.",
      },
      {
        term: "@container Rule",
        detail: "Conditionally applies CSS rules to descendants based on the actual rendered dimensions of their nearest matching container ancestor rather than the browser viewport.",
      },
      {
        term: "Named Containers (container shorthand)",
        detail: "Combines container-name and container-type (e.g., container: card-slot / inline-size) so nested components target a specific ancestor unambiguously.",
      },
      {
        term: "Container Query Units (cqi / cqw)",
        detail: "Proportional units equal to 1% of the queried container's inline size or width, enabling fluid typography scaled to individual widget dimensions.",
      },
      {
        term: "Wrapper-vs-Target Rule",
        detail: "Container queries prevent circular layout loops by forbidding a container from querying itself; styles inside @container always target descendant elements.",
      },
    ],
    syntaxBlocks: [
      `/* True Component-Driven Card Adapting to Parent Width */\n.card-slot {\n  container: card / inline-size;\n}\n\n.profile-card {\n  display: grid;\n  gap: 1rem;\n  padding: 1rem;\n}\n\n/* Switches to horizontal row ONLY when .card-slot is >= 420px wide */\n@container card (min-width: 420px) {\n  .profile-card {\n    grid-template-columns: 110px 1fr;\n    align-items: center;\n  }\n  .profile-card h3 {\n    font-size: clamp(1.1rem, 4cqi, 1.6rem);\n  }\n}`,
      `/* Modern Range Syntax Inside @container */\n.widget-wrap {\n  container-type: inline-size;\n}\n\n@container (width >= 600px) {\n  .kpi-row {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}`,
    ],
    examples:
      "Example 1 — Same Card Component in Sidebar vs. Main Feed:\n// Drop <div class=\"card-slot\"><article class=\"profile-card\">...</article></div> into both <aside> (260px) and <main> (740px).\n// Output: The sidebar copy renders stacked vertically; the main copy automatically flips to a horizontal 2-column card!\n\nExample 2 — Container-Relative Hero Banner Title:\n// .banner-title { font-size: clamp(1.25rem, 6cqi, 3rem); }\n// Output: Scales proportionally whether the banner sits inside a narrow modal or a full-width section.\n\nExample 3 — Hiding Secondary Metadata in Narrow Slots:\n// @container (max-width: 300px) { .card-timestamp { display: none; } }",
    practicalDemo:
      "1. Build a page with a 2-column Grid (`280px 1fr`) containing identical `.card-slot > .profile-card` markup inside both the narrow sidebar and the wide main area.\n2. Add `container: card / inline-size;` on `.card-slot` and switch `.profile-card` to a horizontal 2-column layout inside `@container card (min-width: 420px)`.\n3. Inspect Chrome DevTools -> **Elements** -> notice the **`container`** badge next to `.card-slot` and click it to visualize its containment boundaries.\n4. Resize the main column or move the card into the sidebar and verify it adapts automatically without any `@media` viewport queries.",
    realWorldUseCases:
      "Design-system card libraries, drag-and-drop dashboard builders (where users resize widgets across 1×1, 2×1, or 3×1 grid slots), and CMS block editors rely on `@container` queries so components stay self-contained.",
    summary:
      "Set `container: name / inline-size` on a component wrapper and use `@container` plus `cqi` units to make reusable components adapt cleanly to their immediate parent slot rather than the global browser window.",
  },
  "Media Features: Pointer, Hover & Viewport Dynamics": {
    introduction:
      "Responsiveness is no longer just `min-width: 768px`. A 12.9-inch iPad Pro has a desktop-sized screen width yet relies on coarse touch input with no true mouse hover, while smartphones suffer from retracting URL address bars that make `100vh` jump awkwardly or slice off bottom buttons.\n\nModern CSS media features—**`(hover: hover)`**, **`(pointer: coarse)`**, **`(any-pointer)`**, and dynamic viewport units (**`dvh`**, **`svh`**, **`lvh`**)—let stylesheets adapt ergonomically to how users actually hold, tap, and view devices.",
    explanation:
      "### How It Works\n- **Interaction Media Features:**\n  - **`(hover: hover)`:** True only when the primary input device can smoothly hover (mouse/trackpad). Wrapping hover-only reveals (`.card:hover .quick-actions`) inside `@media (hover: hover)` prevents \"sticky hover\" traps on iOS/Android where tapping once fires `:hover` and locks tooltips open!\n  - **`(pointer: coarse)` vs. `(pointer: fine)`:** `coarse` detects touchscreens (fingers), letting you expand hit targets (`min-height: 44px; padding: 0.75rem 1rem;`) for comfortable thumb tapping while keeping compact `32px` density for desktop mouse users (`fine`).\n- **Modern Viewport Units (`svh`, `lvh`, `dvh`):** On mobile browsers, scrolling expands/retracts the address bar:\n  - **`100svh` (Small Viewport Height):** Height with browser address bar **fully visible**—guaranteed never to overflow behind browser chrome!\n  - **`100lvh` (Large Viewport Height):** Height with address bar collapsed.\n  - **`100dvh` (Dynamic Viewport Height):** Updates dynamically as the address bar slides away—ideal for full-screen mobile app shells and drawers (`min-height: 100dvh`).\n- **Orientation & High-Contrast Queries:** `@media (orientation: landscape)` and `@media (forced-colors: active)` help handle rotated phones and Windows High Contrast mode gracefully.\n\n### Key Comparison / Rules\n- **Never Use `@media (max-width: 768px)` as a Proxy for \"Touch Device\":** Large tablets (`1024px`–`1366px`) and Surface laptops mix wide screens with touch! Always detect touch ergonomics using `(pointer: coarse)` and `(hover: none)`.\n- **`svh` vs. `dvh`:** Use `svh` for above-the-fold hero sections where you do *not* want elements resizing continuously as the user starts scrolling; use `dvh` for fixed full-viewport app shells, modals, and bottom-pinned drawers.\n- **Legacy `100vh` Fallback:** Write `min-height: 100vh; min-height: 100dvh;` on adjacent lines so older browsers smoothly ignore `100dvh` while modern browsers use it.\n\n### Common Mistakes & Fixes\n- **Hiding essential buttons until `:hover` without checking `(hover: hover)`:** Touch users on phones cannot hover to discover hidden delete/edit icons! Fix by keeping actions visible when `@media (hover: none)` or `(pointer: coarse)`.\n- **Animating layout heavily on `100dvh` hero banners:** Scrolling triggers address-bar collapse, causing `100dvh` hero sections to jerk vertically on mobile. Fix by using `min-height: 100svh` on scrollable marketing heroes.\n- **Assuming `pointer: fine` means no touchscreen exists:** Hybrid 2-in-1 laptops report `pointer: fine` for trackpad plus `any-pointer: coarse` for touch.",
    concepts: [
      {
        term: "@media (hover: hover) Guard",
        detail: "Restricts hover-dependent reveal effects to true hover-capable pointers, preventing awkward sticky-hover states and hidden controls on touchscreens.",
      },
      {
        term: "(pointer: coarse) vs. (pointer: fine)",
        detail: "Detects finger-touch vs. precision mouse cursors so buttons and checkboxes can expand to WCAG 44px touch targets only where needed.",
      },
      {
        term: "Dynamic Viewport Units (dvh)",
        detail: "Recalculates 100dvh live as mobile browser address bars and toolbars expand or retract, keeping full-screen app shells flush.",
      },
      {
        term: "Small & Large Viewports (svh / lvh)",
        detail: "svh measures the smallest safe viewport with mobile toolbars visible (preventing scroll-time hero jumps), while lvh measures the expanded full canvas.",
      },
      {
        term: "@media (forced-colors: active)",
        detail: "Targets Windows High Contrast accessibility mode so custom icons, focus outlines, and borders use system colors cleanly instead of disappearing.",
      },
    ],
    syntaxBlocks: [
      `/* Touch-Friendly Hit Targets & Hover-Safe Reveals */\n.icon-btn {\n  min-width: 36px;\n  min-height: 36px;\n}\n\n@media (pointer: coarse) {\n  .icon-btn {\n    min-width: 44px; /* Comfortable thumb tap size on touchscreens */\n    min-height: 44px;\n  }\n}\n\n.card-actions { opacity: 1; } /* Always visible by default for touch */\n@media (hover: hover) {\n  .card-actions { opacity: 0; transition: opacity 150ms ease; }\n  .card:hover .card-actions,\n  .card:focus-within .card-actions { opacity: 1; }\n}`,
      `/* Mobile-Safe Hero (svh) & Full-Screen App Shell (dvh) */\n.marketing-hero {\n  min-height: 92vh;\n  min-height: 92svh; /* Never jumps when mobile URL bar retracts */\n}\n\n.chat-app-shell {\n  height: 100vh;\n  height: 100dvh; /* Composer bar stays above mobile browser bottom chrome */\n  display: flex;\n  flex-direction: column;\n}`,
    ],
    examples:
      "Example 1 — Preventing Sticky Hover Scale on Mobile:\n// @media (hover: hover) { .btn:hover { transform: translateY(-2px); } }\n// Output: Desktop mice get the lift effect; mobile taps trigger :active without leaving the button stuck lifted.\n\nExample 2 — High-Contrast Focus Ring Safety:\n// @media (forced-colors: active) { .card { border: 1px solid CanvasText; } }\n// Output: Cards without background contrast retain crisp visible outlines in Windows High Contrast mode.\n\nExample 3 — Hybrid Device Detection:\n// @media (any-pointer: coarse) ensures touch padding applies even on Windows touchscreen laptops.",
    practicalDemo:
      "1. Build a `.card` with an action bar (`.card-actions`) and guard its hide-until-hover behavior inside `@media (hover: hover)` plus `:focus-within`.\n2. Open Chrome DevTools -> **Device Toolbar (`Ctrl+Shift+M`)**, pick a touch device (e.g., iPhone 14), and verify `.card-actions` immediately appear without requiring hover.\n3. Add `@media (pointer: coarse)` to grow `.icon-btn` to `44px × 44px` and toggle between Desktop vs. Mobile emulation in DevTools to watch target dimensions update.\n4. Compare `100svh` vs. `100dvh` declarations with `100vh` fallback rules in Computed Styles.",
    realWorldUseCases:
      "Mobile web apps (fixed bottom chat bars using `100dvh`), responsive tables/toolbars (`44px` hit targets on `(pointer: coarse)`), and interactive gallery cards (`(hover: hover)`) rely on capability media queries across all devices.",
    summary:
      "Detect real input capabilities with `(hover: hover)` and `(pointer: coarse)` instead of guessing from pixel widths, use `svh` for stable marketing heroes, and use `dvh` for full-screen mobile app shells.",
  },
  "Dark Mode with prefers-color-scheme & color-scheme": {
    introduction:
      "Modern operating systems let users choose light or dark appearance globally, and browsers pass that preference straight into CSS via **`@media (prefers-color-scheme: dark)`**. Yet simply inverting `#fff` to `#000` produces eye-straining contrast and leaves bright white native scrollbars, form inputs, and `<select>` dropdowns glaring across a dark page.\n\nCombining semantic CSS color tokens with **`color-scheme: light dark`**, the modern **`light-dark()`** CSS function, and smart light/dark toggle hooks lets you support OS defaults, user theme overrides, and properly styled native browser UI controls effortlessly.",
    explanation:
      "### How It Works\n- **`color-scheme: light dark` (on `:root`):** Alerts the browser engine that your stylesheet supports both modes! The browser immediately adapts native **scrollbars**, **checkboxes**, **date pickers**, **default canvas background**, and **default text color**—eliminating blinding white native controls in dark mode.\n- **`@media (prefers-color-scheme: dark)`:** Applies dark-theme CSS custom properties automatically when the OS is in dark mode.\n- **`light-dark(lightVal, darkVal)`:** A modern native CSS color function that automatically returns the first color when `color-scheme` resolves to `light` and the second when `color-scheme` resolves to `dark`—allowing one token declaration (`--surface: light-dark(#ffffff, #0f172a);`) to power both OS-automatic AND manual theme toggles!\n- **Supporting a Manual Theme Switcher (`data-theme`):** Updating `color-scheme: dark` (via `:root[data-theme=\"dark\"]`) switches `light-dark()` tokens immediately, or overriding `:root` variables cleanly via attribute selectors.\n\n### Key Comparison / Rules\n- **Dark Gray Surfaces Over Pure `#000000`:** Pure `#000000` with `#ffffff` text causes halation blur on OLED/IPS displays. Prefer rich deep slate surfaces (`#0b1120`, `#0f172a`, `#1e293b`) paired with soft off-white text (`#e2e8f0` / `#f8fafc`).\n- **Dark Mode Elevation Invert Rule:** In light mode, elevated cards rely on drop shadows (`box-shadow`). In dark mode, lift elevated surfaces by making them **lighter** (`#1e293b` card atop `#0f172a` canvas) with crisp `1px` `rgb(255 255 255 / 0.08)` borders.\n- **Image Brightness Adjustment:** Blinding white screenshots or photos jar dark-mode readers; apply `filter: brightness(0.9) contrast(1.05);` to dim media gently in dark themes.\n\n### Common Mistakes & Fixes\n- **Forgetting `color-scheme: light dark`:** Leaves ugly white scrollbars and unreadable white `<select>` menus on dark pages. Fix by putting `color-scheme: light dark;` on `:root` (and `<meta name=\"color-scheme\" content=\"light dark\">` in `<head>` to stop white flash before CSS loads!).\n- **Using raw hex colors directly on components (`background: white;`) instead of semantic tokens (`var(--bg-surface)`):** Breaks dark mode across dozens of files. Fix by routing all colors through semantic tokens.\n- **Keeping heavy saturated neon text in dark mode:** Saturated `#2563eb` blue fails WCAG contrast on `#0f172a`. Fix by shifting dark-mode accent links lighter (`#60a5fa` / `#38bdf8`).",
    concepts: [
      {
        term: "color-scheme: light dark",
        detail: "Informs the browser rendering engine that the document supports both light and dark modes, automatically restyling native scrollbars, form widgets, and canvas defaults.",
      },
      {
        term: "@media (prefers-color-scheme: dark)",
        detail: "Detects the user's OS or browser color preference automatically without requiring JavaScript or cookies.",
      },
      {
        term: "light-dark() CSS Function",
        detail: "Declares both light and dark color values inline on one semantic variable, resolving dynamically based on the active color-scheme property.",
      },
      {
        term: "Surface-Lightness Elevation",
        detail: "Communicating hierarchy in dark themes by stepping background shades slightly lighter (#0f172a -> #1e293b -> #334155) rather than relying on dark shadows.",
      },
      {
        term: "Zero-FOUC Theme Attribute Pattern",
        detail: "Applying data-theme='dark' on <html> paired with color-scheme: dark so OS defaults and manual toggle buttons share one clean CSS variable system.",
      },
    ],
    syntaxBlocks: [
      `/* Dual-Mode Theme Using color-scheme + light-dark() + Manual Override */\n:root {\n  color-scheme: light dark;\n\n  --bg-canvas:  light-dark(#f8fafc, #0b1120);\n  --bg-surface: light-dark(#ffffff, #1e293b);\n  --text-main:  light-dark(#0f172a, #f1f5f9);\n  --text-muted: light-dark(#475569, #94a3b8);\n  --border-sub: light-dark(#e2e8f0, rgb(255 255 255 / 0.1));\n  --accent:     light-dark(#2563eb, #60a5fa);\n}\n\n/* Optional manual user toggles simply flip color-scheme! */\n:root[data-theme="light"] { color-scheme: light; }\n:root[data-theme="dark"]  { color-scheme: dark; }\n\nbody {\n  background: var(--bg-canvas);\n  color: var(--text-main);\n}`,
      `/* Classic @media Fallback & Image Dimming in Dark Mode */\n@media (prefers-color-scheme: dark) {\n  img:not(.no-dim) {\n    filter: brightness(0.9) contrast(1.05);\n  }\n}`,
    ],
    examples:
      "Example 1 — Native Scrollbar & Date Picker Restyling:\n// Adding color-scheme: light dark; to :root turns Chrome's white date-picker popup dark automatically in Dark Mode.\n\nExample 2 — One-Line Manual Switch With light-dark():\n// document.documentElement.dataset.theme = \"dark\" flips :root { color-scheme: dark; }, updating every light-dark() token across the entire app!\n\nExample 3 — Accessible Link Contrast Shift:\n// Light mode link: #1d4ed8 (6.7:1 on white); Dark mode link: #60a5fa (6.8:1 on #0f172a).",
    practicalDemo:
      "1. Define `--bg-canvas`, `--bg-surface`, `--text-main`, `--border-sub`, and `--accent` in `:root` using `color-scheme: light dark;` and `light-dark(...)`.\n2. Add a `<select>`, `<input type=\"date\">`, and a long scrolling container so you can inspect native browser UI rendering.\n3. Open Chrome DevTools -> **Rendering** panel (via `Ctrl+Shift+P` -> \"Show Rendering\") -> toggle **Emulate CSS media feature `prefers-color-scheme`** between `light` and `dark`.\n4. Verify that cards lighten subtly (`#1e293b` on `#0b1120`), accent colors shift brighter for readability, and native scrollbars/date pickers switch cleanly.",
    realWorldUseCases:
      "Developer docs (MDN, GitHub, Tailwind), SaaS dashboards, and mobile webviews combine `color-scheme: light dark`, `prefers-color-scheme`, and `data-theme` attributes so pages adapt smoothly to OS settings while honoring user toggles.",
    summary:
      "Declare `color-scheme: light dark` on `:root`, pair semantic tokens with `light-dark()` or `@media (prefers-color-scheme: dark)`, step dark surfaces slightly lighter for elevation, and raise accent lightness to maintain WCAG contrast.",
  },
  "Accessible Motion & prefers-reduced-motion": {
    introduction:
      "Parallax scrolling, spinning loaders, zooming hero cards, and elastic slide-ins add flair for many users—yet for people with vestibular disorders, motion sickness, or migraine triggers, large screen-wide movement causes physical nausea and disorientation. Every major operating system provides a **\"Reduce Motion\"** accessibility toggle, exposed directly to CSS via **`@media (prefers-reduced-motion: reduce)`**.\n\nCrucially, *reduced* motion does **not** mean *zero* animation! Knowing how to swap large spatial translations (`translateX`, `scale`, parallax) for calm **opacity crossfades** and instant micro-state color feedback keeps interfaces alive, clear, and 100% WCAG-compliant.",
    explanation:
      "### How It Works\n- **`@media (prefers-reduced-motion: reduce)` vs. `no-preference`:**\n  - `reduce`: User explicitly requested minimal motion in OS settings (macOS *Reduce motion*, Windows *Animation effects off*, iOS/Android *Remove animations*).\n  - `no-preference`: Default state—safe to run expressive entrance slides, parallax, or spring transitions.\n- **Progressive Motion Strategy (`no-preference` First!):** Instead of writing complex animations globally and trying to turn every single one off inside a `reduce` block, gate large motion *inside* **`@media (prefers-reduced-motion: no-preference)`**! Then baseline CSS stays calm by default, and motion enhances progressively.\n- **Safe Motion Substitutes:**\n  - **Risky:** Full-viewport slides (`translateX(100vw)`), continuous pulsing/bouncing (`infinite`), auto-playing background loops, smooth scroll hijacking, large `scale()` zooms.\n  - **Safe:** Soft `opacity` crossfades (`150ms–200ms`), subtle `color`/`background-color`/`border-color` hover transitions, and progress bars.\n\n### Key Comparison / Rules\n- **Don't Nuke Essential Feedback (`transition: none !important` Blanket Warning):** Some resets blindly set `animation-duration: 0.01ms !important; transition-duration: 0.01ms !important;`—which accidentally breaks JavaScript `transitionend` listeners if duration is `0s` and kills subtle loading indicators! Using `0.01ms` preserves `transitionend` events while making spatial movement instantaneous, OR better yet, swap slides for gentle `opacity` fades.\n- **Motion Duration Tokens:** Store `--motion-duration: 280ms;` and `--motion-distance: 16px;` in `:root`, then set `--motion-distance: 0px;` under `(prefers-reduced-motion: reduce)` so slides turn automatically into clean fades!\n\n### Common Mistakes & Fixes\n- **Forgetting `scroll-behavior: smooth` inside `prefers-reduced-motion`:** Smooth anchor scrolling across 4,000px of page height triggers motion sickness! Fix by wrapping `html { scroll-behavior: smooth; }` inside `@media (prefers-reduced-motion: no-preference)`.\n- **Setting `transition-duration: 0s` when JS awaits `transitionend`:** JS modals/accordions hang forever waiting for an event that never fires! Fix by using `0.01ms` or replacing spatial transforms with `opacity`.\n- **Leaving infinite decorative floating/pulsing loops running under `reduce`:** Fix by pausing decorative ambient animations (`animation: none;`) while keeping functional progress bars clear.",
    concepts: [
      {
        term: "prefers-reduced-motion Media Query",
        detail: "Reads the user's OS accessibility setting (reduce vs. no-preference) so stylesheets adapt motion intensity automatically.",
      },
      {
        term: "Motion-First vs. No-Preference Gating",
        detail: "Wrapping spatial slides and parallax inside @media (prefers-reduced-motion: no-preference) guarantees calm defaults while progressively enhancing full-motion browsers.",
      },
      {
        term: "Opacity Crossfade Substitution",
        detail: "Replacing large translate/scale animations with short opacity and color transitions to preserve state feedback without vestibular strain.",
      },
      {
        term: "CSS Motion Distance Tokens",
        detail: "Parameterizing transform travel (--slide-y: 16px) so reducing it to 0px under prefers-reduced-motion converts slide-ins into gentle fades cleanly.",
      },
      {
        term: "0.01ms Event-Safe Clamp",
        detail: "Setting ultra-short 0.01ms durations in emergency motion resets so JavaScript transitionend and animationend callbacks still fire reliably.",
      },
    ],
    syntaxBlocks: [
      `/* Token-Based Accessible Motion (Slides Automatically Become Fades) */\n:root {\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);\n  --dur-enter: 260ms;\n  --slide-offset: 20px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  :root {\n    --dur-enter: 150ms;\n    --slide-offset: 0px; /* Keeps gentle opacity fade, removes spatial motion! */\n  }\n}\n\n@keyframes modal-in {\n  from {\n    opacity: 0;\n    transform: translateY(var(--slide-offset));\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n.modal { animation: modal-in var(--dur-enter) var(--ease-out) both; }`,
      `/* Gating Smooth Scroll & Ambient Loops via no-preference */\n@media (prefers-reduced-motion: no-preference) {\n  html { scroll-behavior: smooth; }\n  .hero-orb { animation: float 8s ease-in-out infinite alternate; }\n}`,
    ],
    examples:
      "Example 1 — Turning a Drawer Slide Into a Calm Fade:\n// Normal: translateX(100%) -> 0 over 300ms.\n// Reduced: --drawer-shift: 0px; opacity: 0 -> 1 over 150ms.\n// Output: Zero sweeping screen movement, yet the drawer appearance stays polished.\n\nExample 2 — Pausing Decorative Shimmer Skeletons:\n// @media (prefers-reduced-motion: reduce) { .skeleton { animation: none; background: #e2e8f0; } }\n// Output: Replaces sweeping shimmer waves with a calm static placeholder.\n\nExample 3 — Safe Button Hover Color Change:\n// Color and opacity transitions (150ms) remain active under reduce because non-spatial color shifts rarely cause vestibular discomfort.",
    practicalDemo:
      "1. Build a modal entrance keyframe animation and an ambient floating `.hero-orb` badge using `--slide-offset` and `@media (prefers-reduced-motion: no-preference)`.\n2. Open Chrome DevTools -> **Rendering** panel (`Ctrl+Shift+P` -> \"Show Rendering\") -> set **Emulate CSS media feature `prefers-reduced-motion`** to `reduce`.\n3. Trigger the modal and inspect how `--slide-offset: 0px` converts the upward slide into a clean opacity fade while `.hero-orb` stops floating.\n4. Toggle back to `no-preference` to verify full motion resumes cleanly.",
    realWorldUseCases:
      "WCAG 2.1 Success Criterion 2.3.3 (Animation from Interactions) and modern frameworks (Bootstrap, Radix UI, Framer Motion, Tailwind `motion-safe:` / `motion-reduce:`) enforce `prefers-reduced-motion` across modals, carousels, and smooth scrolling.",
    summary:
      "Respect OS motion preferences via `prefers-reduced-motion`: gate smooth scrolling and ambient loops inside `no-preference`, and use distance tokens so spatial slides gracefully downgrade to subtle `opacity` fades.",
  },
  "3D Transforms, Perspective & Card Flip Effects": {
    introduction:
      "Standard 2D transforms (`translate`, `rotate`, `scale`) slide boxes flatly across the screen, yet CSS also contains a hardware-accelerated **3D rendering engine**. Using **`perspective`**, **`rotateX()` / `rotateY()` / `translateZ()`**, **`transform-style: preserve-3d`**, and **`backface-visibility: hidden`**, you can build tactile 3D flashcard flips, interactive product tilt cards, and depth-layered UI transitions cleanly in CSS.\n\nUnderstanding the crucial difference between putting `perspective` on a **parent scene** versus inside a child's **`transform: perspective(...)`** prevents flattened, distorted 3D illusions.",
    explanation:
      "### How It Works\n- **`perspective` (Distance to Viewer):** Sets how dramatic 3D foreshortening appears (measured in `px`, typically `600px–1200px`). Smaller values (`300px`) create extreme wide-angle lens distortion; larger values (`1000px`) look clean and architectural.\n  - **Parent `perspective: 1000px`:** Creates a shared vanishing point for *all* children inside a grid or scene.\n  - **Self `transform: perspective(1000px) rotateY(20deg)`:** Gives an individual element its own centered vanishing point (ideal for uniform card hover tilts across a grid!).\n- **`transform-style: preserve-3d`:** By default (`flat`), CSS flattens child 3D rotations onto the parent's 2D plane! Setting `transform-style: preserve-3d` on a `.flip-card-inner` container lets its `.front` and `.back` faces truly inhabit 3D space.\n- **`backface-visibility: hidden`:** Hides the mirror-reversed back side of an element when rotated past `90deg` away from the viewer.\n- **Building a 3D Flip Card:** Stack `.front` and `.back` in the same cell (`grid-area: 1 / 1` or `position: absolute; inset: 0;`), rotate `.back` `180deg` initially (`transform: rotateY(180deg)`), hide both backfaces, and rotate the `preserve-3d` inner container `180deg` on hover/focus/click!\n\n### Key Comparison / Rules\n- **Parent `perspective` vs. `transform: perspective()`:** Remember order matters inside `transform`: **`perspective(800px)` MUST come FIRST** in the transform list (`transform: perspective(800px) rotateY(15deg)`) because CSS transforms apply right-to-left/sequentially!\n- **`overflow: hidden` Flattening Trap:** Applying `overflow: hidden` or `filter` to a `preserve-3d` container forces browsers to flatten 3D space back to `flat`, breaking `rotateY(180deg)` flips! Keep `border-radius` / `overflow: hidden` on the individual `.front` and `.back` faces, NOT on `.flip-inner`.\n- **Keyboard Accessibility for Flips:** Never lock card flips exclusively behind `:hover`; toggle a `.is-flipped` class or trigger on `:focus-within` too.\n\n### Common Mistakes & Fixes\n- **Rotating a card `rotateY(180deg)` and seeing backward mirror-text:** Missing `backface-visibility: hidden` on both `.front` and `.back`. Fix by applying `backface-visibility: hidden;` to both faces.\n- **3D card looking flat with zero depth:** Forgot `perspective` on the parent scene or forgot `transform-style: preserve-3d` on the rotating wrapper. Fix by adding both!\n- **Putting `overflow: hidden` on the `preserve-3d` rotating wrapper:** Silently cancels `preserve-3d`. Fix by moving `border-radius` and `overflow: hidden` onto `.front` and `.back`.",
    concepts: [
      {
        term: "perspective Depth Distance",
        detail: "Controls foreshortening intensity along the Z-axis in pixels; lower values accentuate distortion while 800px–1200px produces crisp realistic UI depth.",
      },
      {
        term: "transform-style: preserve-3d",
        detail: "Preserves child elements in true 3D coordinate space rather than flattening them onto the parent element's 2D plane.",
      },
      {
        term: "backface-visibility: hidden",
        detail: "Prevents an element's mirrored reverse side from painting once rotated beyond 90 degrees away from the camera.",
      },
      {
        term: "Shared vs. Per-Element Perspective",
        detail: "Parent perspective: 1000px shares one global vanishing point across siblings, whereas transform: perspective(1000px) gives each card an identical symmetric vanishing point.",
      },
      {
        term: "Z-Axis Translation (translateZ)",
        detail: "Pushes elements physically closer to or farther from the viewer inside a 3D scene for layered parallax badges and pop-out card titles.",
      },
    ],
    syntaxBlocks: [
      `/* Accessible 3D Flip Flashcard Component */\n.flip-scene {\n  perspective: 1000px;\n}\n\n.flip-inner {\n  display: grid;\n  transform-style: preserve-3d;\n  transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.flip-scene:hover .flip-inner,\n.flip-scene:focus-within .flip-inner,\n.flip-scene.is-flipped .flip-inner {\n  transform: rotateY(180deg);\n}\n\n.flip-face {\n  grid-area: 1 / 1;\n  backface-visibility: hidden;\n  border-radius: 14px;\n  overflow: hidden; /* Keep overflow on faces, NOT on .flip-inner! */\n}\n\n.flip-back {\n  transform: rotateY(180deg);\n}`,
      `/* Uniform Per-Card Subtle 3D Tilt Without Shared Vanishing Distortion */\n.tilt-card {\n  transition: transform 250ms ease;\n}\n.tilt-card:hover {\n  transform: perspective(900px) rotateX(4deg) rotateY(-6deg) translateZ(8px);\n}`,
    ],
    examples:
      "Example 1 — Pop-Out Badge Floating Above Flip Card:\n// Inside .flip-front (with preserve-3d): .badge { transform: translateZ(36px); }\n// Output: As the card rotates, the badge visibly floats 36px in front of the card surface with natural parallax!\n\nExample 2 — Order Bug in Self-Perspective:\n// Wrong: transform: rotateY(30deg) perspective(800px); (no perspective applied to rotation!)\n// Right: transform: perspective(800px) rotateY(30deg);\n\nExample 3 — Reduced-Motion Flip Fallback:\n// Under @media (prefers-reduced-motion: reduce), skip rotateY(180deg) and crossfade opacity between .front and .back.",
    practicalDemo:
      "1. Build a `.flip-scene` card containing `.flip-inner` and two `.flip-face` panels (`.flip-front` and `.flip-back`).\n2. Add `perspective: 1000px` on `.flip-scene`, `transform-style: preserve-3d` on `.flip-inner`, `backface-visibility: hidden` on `.flip-face`, and `rotateY(180deg)` on `.flip-back`.\n3. Hover or Tab onto the card to verify a silky 60fps 3D flip.\n4. Temporarily delete `backface-visibility: hidden` and `preserve-3d` one by one to witness exactly what each property contributes.",
    realWorldUseCases:
      "Interactive flashcards (language/coding quiz apps), credit-card checkout previews (flipping to show the CVV back), and product showcase tilt cards use CSS 3D transforms without WebGL overhead.",
    summary:
      "Combine `perspective` with `transform-style: preserve-3d`, `backface-visibility: hidden`, and `rotateY(180deg)` for crisp 3D flips—keeping `overflow: hidden` off the rotating wrapper and always placing `perspective()` first in `transform` chains.",
  },
  "Advanced Timing Functions: cubic-bezier() & linear()": {
    introduction:
      "Default `ease` and `linear` easing curves make interfaces feel mechanical because physical objects accelerate with momentum and settle smoothly rather than snapping abruptly. CSS gives animators precision control over motion curves through **`cubic-bezier(x1, y1, x2, y2)`**, discrete frame stepping via **`steps()`**, and the modern **`linear(...)`** multi-stop piecewise function that natively unlocks realistic **bounce and spring physics** without JavaScript animation engines.\n\nChoosing the right easing curve—fast exponential deceleration for entrances, crisp acceleration for exits, and spring overshoot for playful micro-interactions—gives UI motion unmistakable craft.",
    explanation:
      "### How It Works\n- **`cubic-bezier(x1, y1, x2, y2)`:** Plots progression from `(0, 0)` to `(1, 1)` over time (`x` = 0..1) vs. property progress (`y`).\n  - `x1` and `x2` must stay within `0` to `1` (time cannot run backward).\n  - `y1` and `y2` *can* exceed `1` or drop below `0` (e.g., `cubic-bezier(0.34, 1.56, 0.64, 1)`), creating a subtle **anticipation or overshoot snap**!\n  - **Snappy UI Deceleration (`ease-out-expo`):** `cubic-bezier(0.16, 1, 0.3, 1)` starts fast and glides gently into rest—ideal for drawers, modals, and tooltips.\n- **`steps(n, jump-term)`:** Jumps cleanly in `n` discrete intervals instead of smoothly interpolating—perfect for frame-by-frame sprite sheets, retro digital counters, and typewriter carets (`steps(1, end)` for blinking cursors!).\n- **`linear(0, 0.25, 1)` Multi-Point Easing:** Unlike the constant-speed `linear` keyword, the `linear(...)` **function** accepts dozens of output stops (even > `1.0`!) so CSS approximates complex **gravity bounces and damped spring physics** natively!\n\n### Key Comparison / Rules\n- **Entrance vs. Exit Curves:** Elements *entering* the viewport should **ease-out** (`cubic-bezier(0.16, 1, 0.3, 1)`) so they feel responsive immediately. Elements *leaving* should **ease-in** (`cubic-bezier(0.7, 0, 0.84, 0)`) and finish slightly faster (`180ms` exit vs `250ms` enter).\n- **`cubic-bezier()` vs. `linear()`:** `cubic-bezier()` has only 2 control handles, so it can produce at most 1 subtle overshoot—it **cannot** bounce 3 times. `linear()` supports arbitrary stops, unlocking true multi-bounce springs!\n- **Use DevTools Curve Editor:** Don't guess numbers blindly—click the bezier icon in Chrome DevTools Styles to drag handles visually and preview live speed graphs.\n\n### Common Mistakes & Fixes\n- **Using `linear` for UI slides and dropdowns:** Linear movement feels robotic and harsh at start/stop edges. Reserve `linear` strictly for continuous infinite spinners (`rotate(360deg)`) or scroll-linked progress bars.\n- **Setting `x1` or `x2` outside `0..1` in `cubic-bezier()`:** Invalidates the entire `transition` declaration! Only `y1`/`y2` may go below `0` or above `1`.\n- **Using excessive bounce on serious enterprise modals:** Playful `1.6` overshoot feels sloppy on banking/dashboard drawers. Reserve overshoot springs for small celebratory badges, toggles, and likes.",
    concepts: [
      {
        term: "cubic-bezier(x1, y1, x2, y2)",
        detail: "Defines a custom acceleration curve mapping normalized time (x: 0–1) to animation progress (y, optionally exceeding 0–1 for overshoot).",
      },
      {
        term: "Exponential Ease-Out vs. Ease-In",
        detail: "UI entrances feel snappiest with fast-start ease-out curves, while dismissals feel natural with quick ease-in exits.",
      },
      {
        term: "steps(count, jump-term)",
        detail: "Quantizes animations into discrete frames for sprite sheets, ticking clocks, and sharp blinking text carets.",
      },
      {
        term: "linear() Multi-Stop Springs",
        detail: "Modern CSS easing function interpolating through multiple sampled coordinates to reproduce authentic spring physics and gravity bounces without JS.",
      },
      {
        term: "Asymmetric Enter/Exit Durations",
        detail: "Pairing slightly longer, decelerating enter transitions (240ms) with brisk accelerating exit transitions (160ms) so UI never feels sluggish.",
      },
    ],
    syntaxBlocks: [
      `/* Curated Production Easing Tokens */\n:root {\n  --ease-snappy-out: cubic-bezier(0.16, 1, 0.3, 1);\n  --ease-in-exit: cubic-bezier(0.7, 0, 0.84, 0);\n  --ease-overshoot: cubic-bezier(0.34, 1.56, 0.64, 1);\n  --ease-spring: linear(\n    0, 0.009, 0.035 2.1%, 0.141 4.4%, 0.723 12.9%, 0.938 16.7%,\n    1.017, 1.077, 1.107, 1.118 24.2%, 1.105 27.2%, 1.018 35%,\n    0.991, 0.985 43%, 1.002 60%, 1\n  );\n}\n\n.toast-pop {\n  transition: transform 500ms var(--ease-spring), opacity 200ms ease;\n}`,
      `/* Discrete Frame Animations with steps() */\n.cursor-caret {\n  border-right: 2px solid currentColor;\n  animation: blink 1s steps(1, end) infinite;\n}\n\n@keyframes blink {\n  50% { border-color: transparent; }\n}\n\n.sprite-coin {\n  width: 64px;\n  height: 64px;\n  background: url("/coin-strip.png") 0 0 / 512px 64px;\n  animation: spin-coin 600ms steps(8, end) infinite;\n}\n@keyframes spin-coin { to { background-position: -512px 0; } }`,
    ],
    examples:
      "Example 1 — Tactile Toggle Thumb Snap:\n// .switch-thumb { transition: transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1); }\n// Output: The toggle knob shoots across and settles with a subtle 6% physical pop.\n\nExample 2 — Smooth Continuous Spinner:\n// .spinner { animation: spin 0.9s linear infinite; }\n// Output: Constant velocity prevents awkward pausing every full rotation (ease would pulse unevenly!).\n\nExample 3 — Crisp Drawer Enter/Exit Split:\n// .drawer { transition: transform 180ms var(--ease-in-exit); }\n// .drawer.open { transition: transform 280ms var(--ease-snappy-out); }",
    practicalDemo:
      "1. Create three stacked horizontal progress bars that shift `transform: translateX(220px)` on hover using `ease`, `cubic-bezier(0.16, 1, 0.3, 1)`, and the multi-stop `linear(...)` spring curve.\n2. Open Chrome DevTools -> **Elements** -> **Styles**, click the purple curve icon next to `cubic-bezier(...)`, and drag the control handles interactively—try dragging a handle above the top box to create overshoot.\n3. Add a `.cursor-caret` using `steps(1, end)` to confirm it snaps cleanly on/off instead of fading smoothly.\n4. Open DevTools **Animations** drawer (`Ctrl+Shift+P` -> \"Show Animations\") to scrub and compare all curves in slow motion at 10% speed.",
    realWorldUseCases:
      "iOS/Material-style drawer transitions (`cubic-bezier(0.16, 1, 0.3, 1)`), playful reaction pops (`linear(...)` spring presets), continuous loading rings (`linear`), and sprite/caret animations (`steps()`) power modern micro-interactions.",
    summary:
      "Use `cubic-bezier()` deceleration curves for snappy UI entrances, `steps()` for crisp frame-by-frame sprites and carets, `linear` strictly for continuous loops, and `linear(...)` multi-stop functions for native CSS springs.",
  },
  "Scroll-Driven Animations & View Timelines": {
    introduction:
      "Scroll-linked reading progress bars, parallax hero headlines, and elements fading smoothly into view as you scroll down a page historically required `window.addEventListener('scroll')` handlers or `IntersectionObserver` scripts running on the main CPU thread—causing jank on low-end phones. **CSS Scroll-Driven Animations** move the entire timeline onto the browser's off-main-thread GPU compositor using **`animation-timeline: scroll()`** and **`animation-timeline: view()`**.\n\nNow, tying any `@keyframes` animation directly to page scroll progress or an element's entry across the viewport takes just two lines of declarative CSS—running silky-smooth even when JavaScript is busy.",
    explanation:
      "### How It Works\nInstead of advancing an animation by wall-clock seconds (`animation-duration: 2s`), scroll-driven animations advance keyframes (`0%` -> `100%`) directly from scroll position:\n- **`animation-timeline: scroll()` (Scroll Progress Timeline):** Tracks a scroll container's scroll offset from top (`0%`) to bottom (`100%`). `scroll(root block)` tracks the main document vertical scrollbar—turning a 3px bar into a zero-JS reading progress indicator!\n- **`animation-timeline: view()` (View Progress Timeline):** Tracks when a specific element **enters** (`entry 0%`..`100%`) and **exits** (`exit 0%`..`100%`) the viewport!\n- **`animation-range`:** Controls *which portion* of the scroll visibility triggers the animation! Setting `animation-range: entry 0% cover 35%;` completes a card's fade-and-reveal by the time it reaches 35% into the screen, rather than staying semi-transparent until it leaves the top!\n\n### Key Comparison / Rules\n- **`scroll()` vs. `view()`:** Use `scroll()` for global page-wide progress (reading bar at top, shrinking sticky header logo, parallax background linked to total page scroll). Use `view()` for individual sections, images, and cards revealing as they enter the user's viewport.\n- **Required `animation-duration: auto` (or omitted) & `animation-fill-mode: both`:** Scroll-driven timelines compute progress from scroll position; keep `animation-fill-mode: both` so elements stay faded before entering and remain visible after completing `animation-range`!\n- **Progressive Enhancement & Reduced Motion:** Always wrap spatial `view()` slides inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)` so unsupported browsers show content cleanly at `opacity: 1` and motion-sensitive users aren't dizzy.\n\n### Common Mistakes & Fixes\n- **Forgetting `animation-range: entry 0% cover 30%` on `view()` reveals:** Without `animation-range`, `0%` is bottom-edge entry and `100%` is top-edge exit—meaning cards fade out or stay half-faded in the middle of the screen! Fix by always setting `animation-range: entry 0% cover 35%;`.\n- **Placing `overflow: hidden` on an ancestor between a `scroll()` consumer and the viewport:** Breaks nearest-scroller lookup. Use `scroll(root)` explicitly to track the main document, or `overflow: clip`.\n- **Animating `width` on a reading progress bar:** Triggers Layout every frame. Fix by animating GPU-only `transform: scaleX(0)` -> `scaleX(1)` with `transform-origin: left;`!",
    concepts: [
      {
        term: "animation-timeline: scroll()",
        detail: "Binds a @keyframes animation's 0%–100% progression directly to a scroll container's current scroll percentage.",
      },
      {
        term: "animation-timeline: view()",
        detail: "Drives an element's animation automatically based on its visibility lifecycle as it enters, covers, and exits the viewport.",
      },
      {
        term: "animation-range (entry / cover / exit)",
        detail: "Slices a View Timeline so reveal animations finish promptly as an element enters the lower screen (e.g., entry 0% cover 35%).",
      },
      {
        term: "Compositor-Thread Scroll Sync",
        detail: "Executes scroll-linked transform and opacity keyframes off the main JS thread for zero-jank 60–120fps synchronization.",
      },
      {
        term: "Safe Progressive Enhancement",
        detail: "Scoping scroll-driven reveals inside @supports (animation-timeline: view()) and prefers-reduced-motion: no-preference so older browsers display visible static elements.",
      },
    ],
    syntaxBlocks: [
      `/* Zero-JS Reading Progress Bar Linked to Root Page Scroll */\n@keyframes grow-progress {\n  from { transform: scaleX(0); }\n  to   { transform: scaleX(1); }\n}\n\n.reading-progress {\n  position: fixed;\n  top: 0;\n  inset-inline: 0;\n  height: 4px;\n  background: #2563eb;\n  transform-origin: left;\n  z-index: 100;\n}\n\n@supports (animation-timeline: scroll()) {\n  .reading-progress {\n    animation: grow-progress linear both;\n    animation-timeline: scroll(root block);\n  }\n}`,
      `/* Viewport Entry Reveal with animation-range & Reduced-Motion Guard */\n@keyframes reveal-up {\n  from { opacity: 0; transform: translateY(28px) scale(0.97); }\n  to   { opacity: 1; transform: translateY(0) scale(1); }\n}\n\n@media (prefers-reduced-motion: no-preference) {\n  @supports (animation-timeline: view()) {\n    .reveal-card {\n      animation: reveal-up linear both;\n      animation-timeline: view();\n      animation-range: entry 0% cover 35%;\n    }\n  }\n}`,
    ],
    examples:
      "Example 1 — Shrinking Header Shadow on Scroll:\n// @keyframes add-header-shadow { 0%, 2% { box-shadow: none; } 10% { box-shadow: 0 4px 12px rgb(0 0 0 / 0.1); } }\n// Tied to scroll(root) with animation-range: 0px 120px, a sticky header gains elevation cleanly after scrolling 120px!\n\nExample 2 — Smooth Horizontal Image Reveal:\n// .photo { animation: unclip linear both; animation-timeline: view(); animation-range: entry 10% cover 40%; }\n\nExample 3 — Graceful Non-Supporting Fallback:\n// Outside @supports, .reveal-card has default opacity: 1 so Safari/older browsers never leave cards stuck invisible!",
    practicalDemo:
      "1. Build a long article page containing a fixed `.reading-progress` bar at the top and 8 `.reveal-card` sections spaced down the page.\n2. Attach `animation-timeline: scroll(root block)` to `.reading-progress` using `scaleX(0)` -> `scaleX(1)`.\n3. Attach `animation-timeline: view()` and `animation-range: entry 0% cover 35%` to `.reveal-card` inside `@supports` and `prefers-reduced-motion: no-preference`.\n4. Scroll slowly up and down (and scrub backward!) to confirm the animations reverse smoothly with your scrollbar in real time with zero JavaScript.",
    realWorldUseCases:
      "Long-form journalism reading progress bars, product launch scroll storytelling pages, sticky navbar scroll compression, and smooth card entrance reveals leverage native CSS Scroll-Driven Animations for lag-free 120Hz scrolling.",
    summary:
      "Drive `@keyframes` directly from scroll offset (`scroll()`) or viewport entry (`view()` + `animation-range`), always animate compositor properties (`transform`, `opacity`), and guard inside `@supports` and `prefers-reduced-motion: no-preference`.",
  },
  "Native CSS Nesting & Scoped Rules": {
    introduction:
      "For over a decade, keeping related component rules grouped together required preprocessors like Sass or Less solely for selector nesting. **Native CSS Nesting** is now built straight into all major browsers—allowing you to nest pseudo-classes (`&:hover`), child combinators (`> .title`), sibling states, and even `@media` or `@container` queries directly inside a parent rule block without a build step.\n\nUnderstanding the **`&` nesting selector**, how native CSS wraps implicit selectors in `:is()` (affecting specificity!), and why shallow nesting (`<= 3` levels) keeps stylesheets fast and readable is essential for modern vanilla CSS authoring.",
    explanation:
      "### How It Works\nInside any CSS rule block, you can nest child selectors and at-rules:\n- **The `&` Nesting Selector:** Explicitly represents the parent selector. Essential for compound states (`&.is-active`), pseudo-classes (`&:hover`, `&:focus-visible`), pseudo-elements (`&::before`), and reversing ancestor context (`.dark & { ... }`!).\n- **Implicit `&` for Combinators & Elements:** Modern CSS allows nesting element selectors (`h2 { ... }`), classes (`.title { ... }`), or combinators (`> .icon { ... }`, `+ .hint { ... }`) cleanly inside `.card { ... }`—the browser automatically prepends `& `.\n- **Nested At-Rules (`@media`, `@container`, `@supports`):** Placing `@media (min-width: 768px) { ... }` directly inside `.card { ... }` keeps all responsive overrides for `.card` in one co-located block instead of scattered at the bottom of a 1,000-line file.\n\n### Key Comparison / Rules\n- **Native CSS `&` vs. Sass `&` String Concatenation:** In Sass, `.btn { &__icon { ... } }` compiles via text gluing to `.btn__icon`. **Native CSS `&` is NOT string concatenation!** `&__icon` is invalid or fails to match `.btn__icon`—write `.btn__icon` as its own class or nest `.btn { & .btn__icon { ... } }`.\n- **Specificity via `:is()` Desugaring:** Native nesting wraps the parent selector in `:is(...)`! For example, `.card, #hero { & .title { ... } }` evaluates to `:is(.card, #hero) .title`—so `.title` inside `.card` inherits `#hero`'s `(1, 0, 0)` specificity!\n- **Shallow Nesting Rule (Max 2–3 Levels):** Deeply nested chains (`.page { .main { .list { .item { a { ... } } } } }`) bloat specificity and tightly couple CSS to fragile HTML structure. Nest states (`&:hover`), pseudo-elements (`&::before`), media queries, and immediate sub-parts only.\n\n### Common Mistakes & Fixes\n- **Trying Sass BEM suffix gluing (`&--primary` or `&__label`):** Fails in native CSS because `&` represents a whole selector element, not a text prefix. Fix by writing `.btn--primary` explicitly.\n- **Putting type selectors first in older pre-2024 parsers (`div { span { ... } }`):** All modern engines now support nested element tags directly, though using `& span` or `.label` stays unambiguous.\n- **Nesting 5 levels deep because nesting makes it easy:** Creates unreadable `(0, 5, 0)` rules. Fix by stopping at 2 levels (`block` -> `state`/`@media`).",
    concepts: [
      {
        term: "The & Nesting Selector",
        detail: "Placeholder representing the enclosing parent selector, mandatory for compound states (&.active, &:hover), pseudo-elements (&::after), and ancestor overrides (.dark &).",
      },
      {
        term: "Co-Located @media & @container",
        detail: "Allows responsive breakpoints and container queries to live directly inside the component rule they modify instead of distant file sections.",
      },
      {
        term: "No BEM String Concatenation",
        detail: "Unlike Sass, native CSS & behaves like :is(parent) rather than text substitution, so &__element suffixes are invalid in vanilla CSS.",
      },
      {
        term: ":is() Specificity Desugaring",
        detail: "Grouped parent selectors inside nesting take the highest specificity of the parent list when resolved as :is(parent1, parent2) child.",
      },
      {
        term: "Shallow Nesting Discipline",
        detail: "Capping nesting depth at 2–3 levels (component -> child/state/@media) to preserve readable diffs and low specificity.",
      },
    ],
    syntaxBlocks: [
      `/* Clean Native CSS Nesting with States, Children & Co-Located @media */\n.nav-card {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n  padding: 1rem;\n  border: 1px solid #e2e8f0;\n\n  &:hover {\n    border-color: #2563eb;\n  }\n\n  &.is-featured {\n    background: #eff6ff;\n  }\n\n  &::before {\n    content: "";\n    display: block;\n    height: 3px;\n    background: #2563eb;\n  }\n\n  > .card-title {\n    font-size: 1.125rem;\n    margin: 0;\n  }\n\n  @media (min-width: 768px) {\n    flex-direction: row;\n    align-items: center;\n    padding: 1.5rem;\n  }\n}`,
      `/* Ancestor Context Inversion Using Trailing & */\n.btn-ghost {\n  color: #0f172a;\n  border: 1px solid #cbd5e1;\n\n  [data-theme="dark"] & {\n    color: #f8fafc;\n    border-color: #334155;\n  }\n}`,
    ],
    examples:
      "Example 1 — Invalid Sass Suffix vs. Valid Native Nesting:\n// Invalid in native CSS: .card { &__title { font-weight: 700; } }\n// Valid in native CSS:   .card { .card__title { font-weight: 700; } }\n\nExample 2 — Reversing Selector Order with &:\n// .card { .sidebar & { padding: 0.75rem; } }\n// Compiles identically to: .sidebar .card { padding: 0.75rem; }\n\nExample 3 — Specificity Watchout on Comma Parents:\n// .btn, #cta { &:hover { opacity: 0.9; } } -> :is(.btn, #cta):hover has (1, 1, 0) specificity even on plain .btn!",
    practicalDemo:
      "1. Write a `.nav-card` component in a plain `.css` file (no Sass or build tool!) nesting `&:hover`, `&.is-featured`, `&::before`, `> .card-title`, and a co-located `@media (min-width: 768px)` block.\n2. Open the page in Chrome DevTools -> **Elements** -> **Styles** and observe how DevTools displays the resolved nested rule chain cleanly.\n3. Add `[data-theme=\"dark\"] &` inside `.btn-ghost` and toggle `data-theme=\"dark\"` on `<html>` to verify ancestor-context nesting.\n4. Confirm shallow nesting keeps selector specificity at `(0, 1, 0)`–`(0, 2, 0)`.",
    realWorldUseCases:
      "Modern zero-build web apps, Lightning CSS / PostCSS pipelines, and Tailwind CSS v4 component layers use native CSS nesting to co-locate states, pseudo-elements, and responsive queries cleanly without Sass dependencies.",
    summary:
      "Native CSS nesting groups states (`&:hover`), pseudo-elements (`&::before`), immediate children, and co-located `@media`/`@container` queries inside one block—just avoid Sass-style `&__suffix` concatenation and keep nesting shallow.",
  },
  "Cascade Layers (@layer) & Architecture Scalability": {
    introduction:
      "In large codebases combining CSS resets, third-party component kits, design-system components, and utility classes, developers constantly fight **specificity conflicts**. A third-party modal stylesheet using `#modal-root .btn` overrides your utility class `.hidden` or `.mt-4`, forcing frantic `!important` patches across the repo.\n\n**Cascade Layers (`@layer`)** fundamentally upgrade the CSS Cascade by introducing **explicit priority tiers *above* specificity**! By declaring `@layer reset, vendor, base, components, utilities;` at line 1 of your stylesheet, *every* rule in `utilities` beats *every* rule in `components` and `vendor`—even if `vendor` used an `#id` selector and `utilities` used a simple `(0, 1, 0)` class!",
    explanation:
      "### How It Works\nCascade evaluation checks **`@layer` order BEFORE specificity** for normal declarations:\n1. **Declare Layer Order Upfront:** `@layer reset, base, components, utilities;` establishes strict ascending priority from left (`reset`, lowest) to right (`utilities`, highest).\n2. **Place Styles Inside Layers:** Wrap rules in `@layer reset { ... }`, `@layer components { ... }`, or import external files directly into a layer (`@import url(\"vendor.css\") layer(vendor);`).\n3. **Unlayered Styles Win Over Normal Layered Styles:** Any CSS written *outside* any `@layer` sits in an implicit highest normal layer—making it easy to migrate legacy stylesheets incrementally or apply page-level overrides!\n4. **`!important` Reverses Layer Priority:** Just like origins, `!important` flips layer order (`reset !important` beats `utilities !important`), guaranteeing accessibility/reset safeguards cannot be accidentally overridden.\n\n### Key Comparison / Rules\n- **Layer Order > Specificity:** A `(0, 1, 0)` `.p-4` inside `@layer utilities` **beats** a `(1, 2, 1)` `#app .card .box` inside `@layer components`! Specificity only resolves ties *within the same layer*.\n- **Nested Sub-Layers (`components.buttons`):** Layers can nest (`@layer components { @layer buttons { ... } }` or `@layer components.buttons { ... }`) for granular framework organization.\n- **Always Declare Order on Line 1:** If you skip `@layer reset, base, components, utilities;` at the top, browser layer priority is decided by whichever `@layer` block happens to load first—which breaks when CSS files load in different order!\n\n### Common Mistakes & Fixes\n- **Putting utility classes in a layer while leaving component styles unlayered:** Unlayered CSS beats ALL `@layer` blocks, making your layered utilities powerless! Fix by placing resets, components, and third-party imports inside earlier layers.\n- **Forgetting the upfront `@layer` order statement:** Importing `components.css` before `utilities.css` works until a bundler reorders chunks. Fix by declaring `@layer reset, base, components, utilities;` as the very first line of your entry CSS.\n- **Using `!important` inside `@layer utilities` unnecessarily:** Often unnecessary once `utilities` is the highest layer, and remember `!important` inside earlier layers flips priority backward!",
    concepts: [
      {
        term: "@layer Priority Hierarchy",
        detail: "Groups stylesheet rules into ordered layers where later-declared layers always override earlier layers regardless of selector specificity.",
      },
      {
        term: "Upfront Layer Order Declaration",
        detail: "A single top-of-file statement (@layer reset, base, components, utilities;) that locks deterministic layer precedence independent of file import order.",
      },
      {
        term: "Unlayered Override Precedence",
        detail: "Normal styles outside any @layer block automatically rank higher than all layered styles, allowing seamless incremental adoption in legacy projects.",
      },
      {
        term: "Layered @import Isolation",
        detail: "Importing third-party libraries via @import url('lib.css') layer(vendor); demotes heavy vendor selectors cleanly beneath your app's component and utility layers.",
      },
      {
        term: "!important Layer Inversion",
        detail: "Important declarations flip layer precedence so earlier safeguard layers (like reset) protect critical accessibility rules over later utility layers.",
      },
    ],
    syntaxBlocks: [
      `/* Line 1: Lock Deterministic Layer Priority Order */\n@layer reset, vendor, base, components, utilities;\n\n/* Demote a noisy third-party stylesheet cleanly */\n@import url("./vendor-datepicker.css") layer(vendor);\n\n@layer reset {\n  *, *::before, *::after { box-sizing: border-box; }\n  body { margin: 0; }\n}\n\n@layer components {\n  /* High specificity (1, 1, 0) inside components layer */\n  #hero .cta-btn {\n    background: #2563eb;\n    padding: 0.75rem 1.5rem;\n  }\n}\n\n@layer utilities {\n  /* Low specificity (0, 1, 0) STILL wins because utilities > components! */\n  .bg-emerald { background: #10b981; }\n  .hidden { display: none; }\n}`,
      `/* Sub-Layers for Organized Design Systems */\n@layer components.forms {\n  .input { border: 1px solid #cbd5e1; }\n}\n@layer components.variants {\n  .input-error { border-color: #dc2626; }\n}`,
    ],
    examples:
      "Example 1 — Beating Vendor #id Selectors Without !important:\n// Vendor CSS imported via layer(vendor) uses #cal-widget .day-btn (1, 1, 0).\n// Your @layer components rule .day-btn (0, 1, 0) cleanly overrides it!\n\nExample 2 — Incremental Migration Strategy:\n// Wrap your new clean design system in @layer ds; leave existing app overrides unlayered while migrating page by page.\n\nExample 3 — DevTools Layer Visibility:\n// Chrome DevTools Styles pane groups rules under clear \"Layer utilities\" / \"Layer components\" headings so overrides are obvious.",
    practicalDemo:
      "1. Create a stylesheet starting with `@layer base, components, utilities;`.\n2. Put `#panel .box-btn { background: crimson; }` inside `@layer components` and `.bg-teal { background: teal; }` inside `@layer utilities`.\n3. Render `<div id=\"panel\"><button class=\"box-btn bg-teal\">Layer Test</button></div>` and verify teal wins despite `#panel .box-btn` having an ID selector!\n4. Inspect Chrome DevTools -> Elements -> **Styles** pane to observe the explicit `@layer` labels and crossed-out lower-layer rules.",
    realWorldUseCases:
      "Tailwind CSS v4 (`@layer theme, base, components, utilities;`), WordPress/Shopify theme overrides wrapping noisy plugins via `layer(vendor)`, and enterprise multi-team micro-frontends rely on `@layer` to abolish `!important` wars.",
    summary:
      "Cascade layers (`@layer`) evaluate layer order *before* specificity—declare your full layer stack on line 1 (`@layer reset, vendor, base, components, utilities;`) to tame vendor CSS and guarantee predictable utility overrides.",
  },
  "CSS @supports Feature Queries & Progressive Enhancement": {
    introduction:
      "Web features ship across Chrome, Safari, and Firefox on staggered schedules—meaning teams often hesitate to adopt `subgrid`, `oklch()`, `:has()`, or `backdrop-filter` for fear of breaking older browsers. **CSS Feature Queries (`@supports`)** let stylesheets ask the browser directly whether it understands a specific property-value pair or selector syntax before applying layout-changing upgrades.\n\nCombined with CSS's built-in **fault-tolerant parsing** (browsers silently ignore unknown properties), `@supports` enables resilient **progressive enhancement**: deliver a rock-solid baseline layout to 100% of users while unlocking cutting-edge enhancements wherever supported.",
    explanation:
      "### How It Works\n- **Property-Value Checks:** `@supports (backdrop-filter: blur(12px)) { ... }` runs the block only if the browser parses and supports both the property and value. Note that parentheses around the test condition are **mandatory**!\n- **Boolean Operators (`and`, `or`, `not`):**\n  - `@supports (display: grid) and (grid-template-rows: subgrid)` checks multiple prerequisites.\n  - `@supports not (aspect-ratio: 16 / 9)` targets legacy browsers exclusively for fallback spacing.\n  - `@supports ((backdrop-filter: blur(8px)) or (-webkit-backdrop-filter: blur(8px)))` covers prefixed variants.\n- **Selector Support Checks (`@supports selector(...)`):** Tests whether the browser understands a newer selector—such as `@supports selector(:has(*))` or `@supports selector(:focus-visible)`—since an invalid selector outside `:is()` would otherwise drop the entire rule!\n\n### Key Comparison / Rules\n- **When You DON'T Need `@supports`:** Simple visual upgrades (`border-radius`, `text-wrap: balance`, `oklch()` with an sRGB fallback line right above it) don't require `@supports`—browsers naturally ignore the second unknown value and keep the first fallback line!\n- **When You DO Need `@supports`:** Whenever an upgrade alters **coupled multi-property behavior**—for instance, making a sticky glass header *more translucent* (`background: rgb(255 255 255 / 0.7)`) **only if** `backdrop-filter: blur(12px)` works! Otherwise, unsupported browsers get unreadable washed-out text over unblurred content!\n- **Parentheses Rule with `not` / `and` / `or`:** Remember each condition inside compound queries needs its own parentheses (`@supports (a: b) and (c: d)`).\n\n### Common Mistakes & Fixes\n- **Making a sticky glass navbar 60% transparent *outside* `@supports (backdrop-filter: blur(10px))`:** On browsers without blur support, navbar text collides unreadably with page text behind it! Fix by setting `background: rgb(255 255 255 / 0.96);` as baseline and dropping alpha to `0.72` *only* inside `@supports`.\n- **Omitting parentheses around `@supports display: grid`:** Invalid syntax; the entire block is ignored. Fix: `@supports (display: grid)`.\n- **Testing a property without a valid value (`@supports (subgrid)`):** `@supports` requires a complete `property: value` pair (`@supports (grid-template-rows: subgrid)`).",
    concepts: [
      {
        term: "@supports (property: value)",
        detail: "Evaluates whether the current browser rendering engine supports a given CSS property-value declaration before applying enclosed rules.",
      },
      {
        term: "@supports selector(...)",
        detail: "Feature-tests modern selector syntax such as :has() or :user-invalid safely without causing older CSS parsers to drop surrounding rules.",
      },
      {
        term: "Compound Feature Logic (and / or / not)",
        detail: "Combines multiple feature conditions or targets fallback-only environments cleanly when upgrades depend on multiple properties working together.",
      },
      {
        term: "Coupled Progressive Enhancement",
        detail: "Applying a lower-opacity background or hidden initial reveal state ONLY inside @supports so unsupported browsers keep a high-contrast, fully visible fallback.",
      },
      {
        term: "Cascade Fallback Ordering",
        detail: "Declaring a universally supported value first (rgb) followed immediately by a modern value (oklch) so older browsers ignore only the unknown line.",
      },
    ],
    syntaxBlocks: [
      `/* Safe Glassmorphism: Opaque Fallback -> Translucent Blur Only When Supported */\n.sticky-bar {\n  background: rgb(255 255 255 / 0.96); /* Readable everywhere */\n}\n\n@supports (backdrop-filter: blur(12px)) {\n  .sticky-bar {\n    background: rgb(255 255 255 / 0.72);\n    backdrop-filter: blur(12px) saturate(160%);\n  }\n}`,
      `/* Testing Subgrid + Selector Support Cleanly */\n@supports (grid-template-rows: subgrid) {\n  .card {\n    display: grid;\n    grid-row: span 3;\n    grid-template-rows: subgrid;\n  }\n}\n\n@supports selector(:has(*)) {\n  .form-row:has(:user-invalid) {\n    border-left: 3px solid #dc2626;\n  }\n}`,
      `/* Simple Cascade Fallback (No @supports Needed!) */\n.hero-accent {\n  color: #2563eb;                 /* Fallback for older browsers */\n  color: oklch(56% 0.22 260);     /* Wide-gamut upgrade where supported */\n}`,
    ],
    examples:
      "Example 1 — Safe Scroll-Driven Animation Gate:\n// Outside @supports: .card { opacity: 1; }\n// Inside @supports (animation-timeline: view()): .card animates from opacity: 0 on entry.\n// Output: Non-supporting browsers never leave cards stuck invisible at opacity: 0!\n\nExample 2 — Flexbox Fallback Upgraded to CSS Grid:\n// .gallery { display: flex; flex-wrap: wrap; }\n// @supports (display: grid) { .gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); } }\n\nExample 3 — Checking Support in JavaScript Too:\n// CSS.supports(\"color\", \"oklch(60% 0.2 250)\") returns boolean true/false matching CSS @supports.",
    practicalDemo:
      "1. Build a `.sticky-bar` with `background: rgb(255 255 255 / 0.96)` and wrap `background: rgb(255 255 255 / 0.7); backdrop-filter: blur(12px);` inside `@supports (backdrop-filter: blur(12px))`.\n2. Test a bogus impossible condition like `@supports (backdrop-filter: unicorn(12px))` in DevTools to verify the bar gracefully stays at legible `0.96` opacity.\n3. Add a `@supports selector(:has(*))` rule and verify in Console that `CSS.supports(\"selector(:has(*))\")` returns `true`.\n4. Practice simple cascade fallback with `color: #2563eb; color: oklch(56% 0.22 260);` and verify DevTools shows which line is active.",
    realWorldUseCases:
      "Production websites shipping early CSS Baseline features (`animation-timeline: view()`, `subgrid`, `anchor-name`, `backdrop-filter`) rely on `@supports` to deliver cutting-edge UX without polyfills or broken legacy fallbacks.",
    summary:
      "Use simple cascade ordering for single-property fallbacks, and wrap coupled visual or layout upgrades (`backdrop-filter` + transparency, `animation-timeline: view()`, `:has()`) inside `@supports` for resilient progressive enhancement.",
  },
  "CSS Custom Properties at Scale: @property & Design Tokens": {
    introduction:
      "Standard CSS custom properties (`--brand: #2563eb`) are treated by browsers as untyped arbitrary text strings until evaluated inside a property—which prevents CSS from smoothly animating `--gradient-angle` from `0deg` to `360deg` or validating typed values! The **`@property`** rule (from CSS Houdini) registers **strongly typed custom properties** (`<color>`, `<angle>`, `<length>`, `<number>`) with explicit inheritance rules and safe fallback initial values.\n\nPairing `@property` with a two-tier **Design Token architecture** (primitive palette tokens feeding semantic component tokens) elevates CSS variables from convenience shortcuts into an industrial-strength theming engine.",
    explanation:
      "### How It Works\n- **`@property --name` Registration:**\n  - `syntax: \"<angle>\";` (or `\"<color>\"`, `\"<length>\"`, `\"<percentage>\"`, `\"<number>\"`). Tells the browser's interpolation engine the exact data type!\n  - `inherits: false;` prevents deep DOM recalculations when animating a variable on one card—significantly boosting performance!\n  - `initial-value: 0deg;` provides a mandatory typed fallback if an invalid value is later assigned.\n- **Unlocking Gradient & Multi-Part Animations:** Because `--angle` is typed as `<angle>`, transitioning `--angle` on `:hover` or inside `@keyframes` smoothly animates rotating `conic-gradient()` borders and shifting `linear-gradient()` buttons!\n- **Two-Tier Design Token Architecture:**\n  - **Tier 1 (Primitive Tokens):** Raw palette and scale values (`--blue-600: #2563eb;`, `--space-4: 1rem;`). Never referenced directly inside components!\n  - **Tier 2 (Semantic Tokens):** Purpose-driven aliases (`--color-action-bg: var(--blue-600);`, `--card-padding: var(--space-4);`). Re-theming dark mode or enterprise white-label themes only remaps Semantic tokens!\n\n### Key Comparison / Rules\n- **Standard `--var` vs. `@property --var`:** Standard `--var` requires zero boilerplate and works great for static tokens; `@property` is indispensable whenever you want to **animate** a variable inside a gradient/transform, stop expensive subtree inheritance (`inherits: false`), or enforce type safety.\n- **Keep `inherits: false` for Animated Variables:** Setting `inherits: true` on a variable animating at 60fps on `body` forces style recalculation down thousands of child nodes; `inherits: false` isolates recalculation cleanly.\n- **No `var()` Inside `@property` `initial-value`:** `initial-value` must be computationally independent (e.g., `#2563eb` or `0deg`, never `var(--blue)`).\n\n### Common Mistakes & Fixes\n- **Trying to animate `background: linear-gradient(var(--deg), ...)` without `@property`:** The gradient snaps instantly from start to end without interpolating! Fix by registering `@property --deg { syntax: \"<angle>\"; inherits: false; initial-value: 0deg; }`.\n- **Putting `var(--space-2)` in `initial-value`:** Invalidates the entire `@property` registration! Fix by using a literal value (`8px` or `0.5rem`).\n- **Binding component CSS directly to `--blue-500` everywhere:** Makes dark mode or brand swaps painful. Fix by aliasing through semantic tokens (`--btn-primary-bg: var(--blue-500)`).",
    concepts: [
      {
        term: "@property Typed Registration",
        detail: "Registers a custom property with an explicit CSS syntax type (<color>, <angle>, <length>), inheritance flag, and typed initial-value.",
      },
      {
        term: "Interpolating Gradients via @property",
        detail: "Allows CSS transitions and @keyframes to smoothly animate color stops, angles, or percentages embedded inside linear-gradient() and conic-gradient().",
      },
      {
        term: "inherits: false Performance Isolation",
        detail: "Prevents an animated custom property from cascading down every descendant DOM node, isolating browser style recalculation to the target element.",
      },
      {
        term: "Primitive vs. Semantic Design Tokens",
        detail: "Separating raw scale values (--slate-900) from intent-based tokens (--text-primary) so themes and dark modes remap cleanly without editing component rules.",
      },
      {
        term: "Type-Safe Initial Fallbacks",
        detail: "If an invalid string is passed to a registered @property, the browser safely reverts to its initial-value rather than breaking the declaration.",
      },
    ],
    syntaxBlocks: [
      `/* Animating a Rotating Conic-Gradient Card Border with @property */\n@property --glow-angle {\n  syntax: "<angle>";\n  inherits: false;\n  initial-value: 0deg;\n}\n\n@keyframes spin-glow {\n  to { --glow-angle: 360deg; }\n}\n\n.ai-glow-card {\n  border: 2px solid transparent;\n  background:\n    linear-gradient(#0f172a, #0f172a) padding-box,\n    conic-gradient(from var(--glow-angle), #38bdf8, #a855f7, #38bdf8) border-box;\n  animation: spin-glow 4s linear infinite;\n}`,
      `/* Two-Tier Design Token Architecture (Primitives -> Semantics) */\n:root {\n  /* Tier 1: Primitive Palette */\n  --palette-blue-600: oklch(55% 0.21 260);\n  --palette-blue-700: oklch(48% 0.21 260);\n  --palette-slate-50: #f8fafc;\n  --palette-slate-900: #0f172a;\n\n  /* Tier 2: Semantic Component Tokens */\n  --surface-page: var(--palette-slate-50);\n  --text-heading: var(--palette-slate-900);\n  --action-primary: var(--palette-blue-600);\n  --action-primary-hover: var(--palette-blue-700);\n}`,
    ],
    examples:
      "Example 1 — Smooth Hover Gradient Button Shift:\n// Register @property --btn-stop-1 { syntax: \"<color>\"; inherits: false; initial-value: #2563eb; }\n// Transition --btn-stop-1 on .btn:hover so linear-gradient(var(--btn-stop-1), #7c3aed) morphs smoothly!\n\nExample 2 — Type Validation Safeguard:\n// Setting --glow-angle: banana; on a <angle> @property safely falls back to 0deg instead of corrupting background.\n\nExample 3 — White-Label Client Theme Override:\n// Swap only --action-primary on [data-brand=\"emerald\"] without touching .btn, .badge, or .link rules.",
    practicalDemo:
      "1. Register `@property --glow-angle { syntax: \"<angle>\"; inherits: false; initial-value: 0deg; }` and apply the rotating `conic-gradient(...) border-box` border to an `.ai-glow-card`.\n2. Temporarily comment out the `@property` block and reload to see the animated gradient border freeze—proving `@property` typing enables interpolation.\n3. Structure a `:root` block with Tier-1 `--palette-*` tokens and Tier-2 `--surface-*` / `--action-*` semantic aliases.\n4. Add a `[data-brand=\"violet\"]` attribute override that remaps only Tier-2 semantic tokens.",
    realWorldUseCases:
      "AI/SaaS highlight borders (`@property` animated conic gradients), enterprise design systems (Figma Variables -> Style Dictionary -> Tier-1/Tier-2 CSS tokens), and smooth progress counters rely on typed custom properties.",
    summary:
      "`@property` turns CSS variables into typed, animatable primitives (unlocking smooth gradient animations and `inherits: false` performance), while a Primitive -> Semantic token hierarchy keeps multi-theme systems clean.",
  },
  "Print Stylesheets & Paged Media (@media print)": {
    introduction:
      "Users frequently hit `Ctrl+P` to print invoices, boarding passes, recipes, legal agreements, or save documentation as clean PDFs. Without a dedicated **`@media print`** stylesheet, browsers waste ink printing dark theme backgrounds, sticky navbars cover page headers, hyperlinks lose their destination URLs, and multi-column layouts slice paragraphs awkwardly right across page breaks.\n\nWriting a focused 25-line print stylesheet turns messy web pages into crisp, ink-friendly, pagination-aware PDFs and printed documents automatically.",
    explanation:
      "### How It Works\n- **`@media print`:** Activated whenever the user prints or exports to PDF (`Save as PDF`). Place it at the bottom of your main stylesheet (or link `<link rel=\"stylesheet\" href=\"print.css\" media=\"print\">` so it loads asynchronously without blocking screen rendering!).\n- **`@page` Rule:** Configures physical paper margins (`@page { margin: 1.5cm; }`) and size (`@page { size: A4 portrait; }`).\n- **Hiding Interactive UI Chrome:** Hide navigation bars, sidebars, cookie banners, video players, and search inputs (`nav, aside, .no-print, button { display: none !important; }`).\n- **High-Contrast Black-on-White Reset:** Strip dark backgrounds, drop shadows, and decorative gradients so text prints sharply on white paper (`background: transparent !important; color: #000 !important; box-shadow: none !important;`).\n- **Revealing Link URLs (`attr(href)`):** Paper isn't clickable! Append external link destinations automatically via `a[href^=\"http\"]::after { content: \" (\" attr(href) \")\"; font-size: 0.85em; }`.\n- **Pagination Control (`break-inside`, `break-after`):**\n  - `break-inside: avoid;` on `pre`, `blockquote`, `figure`, `tr`, and `.invoice-box` stops cards/tables from tearing across two sheets.\n  - `h1, h2, h3 { break-after: avoid; }` keeps headings glued to the first paragraph below them instead of stranding a lonely heading at the bottom of Page 1!\n\n### Key Comparison / Rules\n- **`break-inside` vs. Legacy `page-break-inside`:** Modern CSS standardizes `break-inside: avoid` and `break-after: avoid` (shared cleanly with CSS Multi-Column Layout!).\n- **Print Units (`pt`, `cm`, `in`):** On paper, `12pt` body text and `1.5cm` `@page` margins map reliably to physical ruler measurements.\n- **Preserving Color Badges When Needed (`print-color-adjust: exact`):** Browsers strip background colors by default to save ink; add `print-color-adjust: exact;` strictly to status badges or chart bars whose background color carries essential meaning.\n\n### Common Mistakes & Fixes\n- **Leaving `position: sticky` or `position: fixed` headers active on print:** Fixed headers repeat awkwardly overlapping text on Page 2 and Page 3! Fix by setting `header { position: static; }` inside `@media print`.\n- **Printing external URLs for internal `#anchor` links or icon-only logo links:** Prints clutter like `(/)` next to the logo! Fix by scoping specifically to `a[href^=\"http\"]:not(.no-print-url)::after`.\n- **Setting `display: flex` or `display: grid` on massive multi-page print wrappers:** Some browsers struggle to paginate across tall single Grid/Flex containers, clipping pages 2+. Fix by resetting outer page shells to `display: block` inside `@media print`.",
    concepts: [
      {
        term: "@media print Scope",
        detail: "A media block evaluated exclusively during printing and Save-as-PDF rendering, leaving screen layouts completely untouched.",
      },
      {
        term: "@page Physical Margin Rule",
        detail: "Sets uniform physical paper margins (e.g., 1.5cm) and preferred paper orientation/size across printed pages.",
      },
      {
        term: "Pagination Control (break-inside / break-after)",
        detail: "Prevents figures, code blocks, and table rows from splitting mid-box across sheets and keeps headings attached to their following content.",
      },
      {
        term: "Revealing URLs with attr(href)",
        detail: "Appends printable destination URLs beside external links via ::after so paper readers still see referenced web addresses.",
      },
      {
        term: "print-color-adjust: exact",
        detail: "Overrides browser ink-saving background stripping selectively for color-coded status tags, invoices, or charts.",
      },
    ],
    syntaxBlocks: [
      `/* Production @media print Stylesheet */\n@page {\n  margin: 1.5cm;\n}\n\n@media print {\n  /* 1. Reset colors, fonts & layout wrappers for clean multi-page flow */\n  *,\n  *::before,\n  *::after {\n    background: transparent !important;\n    color: #000000 !important;\n    box-shadow: none !important;\n  }\n\n  body { font-size: 11pt; line-height: 1.45; }\n  .app-shell, main { display: block !important; width: 100% !important; }\n  header { position: static !important; }\n\n  /* 2. Hide screen-only navigation & controls */\n  nav, aside, .no-print, button { display: none !important; }\n\n  /* 3. Keep headings & cards intact across page boundaries */\n  h1, h2, h3 { break-after: avoid; }\n  figure, pre, blockquote, tr, .invoice-summary { break-inside: avoid; }\n\n  /* 4. Print external link destinations */\n  a[href^="http"]::after {\n    content: " (" attr(href) ")";\n    font-size: 9pt;\n    word-break: break-all;\n  }\n}`,
      `/* Preserving Semantic Badge Colors & Landscape First-Page Rules */\n@page :first {\n  margin-top: 2.2cm;\n}\n\n@media print {\n  .invoice-badge-paid {\n    print-color-adjust: exact;\n    background: #dcfce7 !important;\n    color: #166534 !important;\n    border: 1px solid #86efac;\n  }\n\n  .page-break-before {\n    break-before: page;\n  }\n}`,
    ],
    examples:
      "Example 1 — Printing an Invoice Status Pill in Color:\n// @media print { .status-paid { print-color-adjust: exact; background: #dcfce7 !important; color: #166534 !important; } }\n// Output: Keeps the green Paid badge colored on exported PDF invoices while stripping page background clutter.\n\nExample 2 — Non-Render-Blocking Print Link:\n// <link rel=\"stylesheet\" href=\"print.css\" media=\"print\"> in <head> downloads at lowest priority without slowing initial screen paint!\n\nExample 3 — Repeating Table Headers Across Pages:\n// Placing column headers inside <thead> ensures browsers automatically repeat <thead> at the top of Page 2 when long tables span pages.",
    practicalDemo:
      "1. Take any multi-section page with a sticky `<header>`, sidebar `<aside>`, external `https://` links, and a `<table>` or `<pre>` code block.\n2. Add the `@media print` and `@page` rules above to your stylesheet.\n3. Open Chrome DevTools -> **Rendering** panel (`Ctrl+Shift+P` -> \"Show Rendering\") -> switch **Emulate CSS media type** to **`print`** (or press `Ctrl+P` Print Preview).\n4. Verify the sidebar and buttons vanish, headings stay attached to content, external links print their URLs, and dark backgrounds turn crisp black-on-white.",
    realWorldUseCases:
      "E-commerce order receipts, SaaS billing PDFs, airline/event tickets, recipe blogs (`Print Recipe` buttons), and technical documentation portals use `@media print` for polished paper and PDF exports.",
    summary:
      "Use `@media print` and `@page` to hide screen navigation, reset ink-heavy backgrounds, reveal external URLs via `attr(href)`, reset sticky/flex outer shells to `block`, and prevent awkward tears with `break-inside: avoid` and `break-after: avoid`.",
  },
  "CSS Performance: Critical Rendering Path, Paint & Composite": {
    introduction:
      "Smooth 60fps/120fps animations and fast Core Web Vitals scores depend on understanding what happens inside the browser after CSS downloads. Every visual update travels through stages of the **Pixel Pipeline**: **Style -> Layout -> Paint -> Composite**. Animating `width`, `top`, or `margin` forces the CPU to recalculate **Layout** across the entire page every frame—dropping frames on mobile devices—whereas animating `transform` and `opacity` skips Layout and Paint entirely, executing directly on the **GPU Compositor**.\n\nBeyond animation threads, modern CSS performance tools like **`content-visibility: auto`** and **`contain`** let browsers skip laying out and painting off-screen sections until the user scrolls near them—cutting initial rendering time on massive pages dramatically.",
    explanation:
      "### How It Works\nThe browser rendering pipeline executes four sequential steps:\n1. **Style (Recalculate Style):** Matches selectors against DOM elements and computes final cascade values.\n2. **Layout (Reflow):** Computes exact `(x, y)` geometry, box dimensions, and line wraps. Changing `width`, `height`, `top`, `left`, `margin`, `padding`, or `font-size` triggers **Layout + Paint + Composite**!\n3. **Paint (Rasterize):** Fills pixels for text, borders, shadows, and backgrounds into layers. Changing `color`, `background-color`, or `box-shadow` skips Layout but still triggers **Paint + Composite**.\n4. **Composite:** Combines already-painted GPU layers on screen. Changing **only `transform`, `opacity`, or simple `filter`** stays on the ultra-fast GPU compositor!\n\n**Modern Skipping & Containment Tools:**\n- **`content-visibility: auto` + `contain-intrinsic-size`:** Tells the browser to **skip rendering work completely** for off-screen sections below the fold until scrolled near! Always pair with `contain-intrinsic-size: auto 500px;` so the scrollbar doesn't jump wildly before sections render.\n- **`contain: layout paint`:** Isolates a dynamic widget (like a live chart or counter) so updates inside never trigger layout recalculation across the outer page.\n- **`will-change: transform`:** Gives the browser an advance hint to promote an element onto its own GPU layer *right before* a heavy animation—never leave it on 200 cards permanently or you exhaust GPU VRAM!\n\n### Key Comparison / Rules\n- **Cheap vs. Expensive Animation Properties:** Animate `transform: translateX()` instead of `left`; `transform: scale()` instead of `width`/`height`; `opacity` on a pre-painted shadow pseudo-element instead of animating `box-shadow` directly.\n- **Critical CSS & Render Blocking:** `<link rel=\"stylesheet\">` is **render-blocking**—the browser delays First Contentful Paint (FCP) until CSSOM finishes. Keep global CSS lean, avoid deep `@import` chains inside CSS files (which serialize network waterfalls!), and inline tiny critical above-the-fold styles if optimizing LCP.\n- **`will-change` Discipline:** Apply `will-change: transform` sparingly (e.g., on `:hover` just before click, or on an actively dragging drawer), never on `* { will-change: transform; }`.\n\n### Common Mistakes & Fixes\n- **Using `@import url(...)` inside CSS files for fonts or modules:** Forces sequential HTTP waterfalls instead of parallel downloads! Fix by putting `<link rel=\"stylesheet\">` tags in `<head>` or bundling with Vite/PostCSS.\n- **Animating `top` / `left` or `height: 0 -> auto` on mobile drawers:** Triggers CPU Layout reflow every 16ms, causing choppy stutter. Fix by animating `transform: translateX()` or Grid `grid-template-rows: 0fr -> 1fr` sparingly on small panels.\n- **Using `content-visibility: auto` without `contain-intrinsic-size`:** Shrinks off-screen sections to `0px`, causing the browser scrollbar thumb to bounce erratically while scrolling! Fix by pairing `contain-intrinsic-size: auto 400px;`.",
    concepts: [
      {
        term: "Browser Pixel Pipeline",
        detail: "The ordered rendering sequence (Style -> Layout -> Paint -> Composite) where earlier triggers force all downstream stages to re-run.",
      },
      {
        term: "Compositor-Only Properties",
        detail: "Properties (transform and opacity) that bypass CPU Layout and Paint entirely, executing smoothly on the GPU at 60–120fps.",
      },
      {
        term: "content-visibility: auto",
        detail: "Skips layout and painting for off-screen below-the-fold sections until scrolling approaches them, accelerating initial page load on long documents.",
      },
      {
        term: "contain-intrinsic-size",
        detail: "Supplies an estimated placeholder height (e.g., auto 500px) for content-visibility: auto sections so scrollbar length remains stable before rendering.",
      },
      {
        term: "CSS Containment & will-change",
        detail: "contain isolates widget layout/paint subtrees from the document, while targeted will-change hints promote active animations to GPU layers without wasting memory.",
      },
    ],
    syntaxBlocks: [
      `/* Skipping Off-Screen Work on Long Pages with content-visibility */\n.long-section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 600px; /* Prevents scrollbar jumping */\n}`,
      `/* 60fps GPU Compositor Hover Elevation (Avoid Animating box-shadow!) */\n.perf-card {\n  position: relative;\n  transition: transform 200ms ease;\n}\n\n.perf-card::after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  box-shadow: 0 20px 30px -10px rgb(15 23 42 / 0.25);\n  opacity: 0;\n  transition: opacity 200ms ease;\n  pointer-events: none;\n}\n\n.perf-card:hover {\n  transform: translateY(-4px);\n}\n.perf-card:hover::after {\n  opacity: 1;\n}`,
    ],
    examples:
      "Example 1 — Replacing Left/Top Slide With Transform:\n// Slow (Layout):  .drawer.open { left: 0; } (triggers Layout + Paint every frame)\n// Fast (GPU):     .drawer { transform: translateX(-100%); } .drawer.open { transform: translateX(0); }\n\nExample 2 — Isolating a Live Stock Ticker:\n// .ticker { contain: layout style paint; } keeps 10x/sec price updates from forcing parent dashboard reflow.\n\nExample 3 — Eliminating Render-Blocking CSS Waterfalls:\n// Moving @import statements out of app.css into parallel <link rel=\"stylesheet\"> tags (or bundled output) shaves hundreds of ms off FCP.",
    practicalDemo:
      "1. Create two sliding boxes: Box A animates `margin-left: 0 -> 200px` and Box B animates `transform: translateX(0 -> 200px)`.\n2. Open Chrome DevTools -> **Rendering** panel and check **Paint flashing** plus **Layout Shift Regions**.\n3. Trigger both animations and watch Box A flash bright green continuously (repaints!) while Box B slides cleanly with zero green paint flashes.\n4. Add `content-visibility: auto; contain-intrinsic-size: auto 500px;` to lower sections of a long page and profile initial render speed in the **Performance** tab.",
    realWorldUseCases:
      "High-frequency financial dashboards (`contain`), huge documentation/wiki pages (`content-visibility: auto` cutting INP/rendering time by >50%), and mobile web apps (`transform`/`opacity`-only transitions) rely on Pixel Pipeline optimization.",
    summary:
      "Keep animations on GPU-composited `transform` and `opacity` to avoid costly CPU Layout/Paint work, skip off-screen rendering with `content-visibility: auto` + `contain-intrinsic-size`, and avoid render-blocking CSS `@import` chains.",
  },
  "CSS Tooling, Resets & Debugging Workflows": {
    introduction:
      "Writing production CSS reliably requires more than memorizing syntax—it requires starting every project on a clean, predictable foundation (**Modern CSS Reset**), catching subtle browser quirks and unused rules automatically via **tooling** (Lightning CSS, PostCSS/Autoprefixer, Stylelint), and wielding **Browser DevTools** like a surgeon.\n\nFrom inspecting live Flexbox/Grid overlays and verifying computed `px` math to tracking down invisible horizontal overflow bugs in 5 seconds, mastering your reset and debugging workflow transforms CSS troubleshooting from guesswork into systematic engineering.",
    explanation:
      "### How It Works\n- **Modern Minimal CSS Reset (Replacing Bloated Legacy Resets):** Older resets stripped every margin/padding blindly; modern resets preserve sensible spacing while fixing browser defaults:\n  - `*, *::before, *::after { box-sizing: border-box; }`\n  - `img, picture, video, canvas, svg { display: block; max-width: 100%; }` (kills the infamous 4px baseline descender gap under images and prevents horizontal media blowout!)\n  - `input, button, textarea, select { font: inherit; }` (because form controls notoriously refuse to inherit `font-family` and `font-size` from `body` by default!).\n  - `p, h1, h2, h3, h4 { overflow-wrap: break-word; }`\n- **Automated CSS Tooling:**\n  - **PostCSS + Autoprefixer / Lightning CSS:** Parses `browserslist` targets, automatically adds any remaining vendor prefixes (`-webkit-backdrop-filter`), minifies CSS, and downlevels modern syntax safely when targeting older browsers.\n  - **Stylelint:** Catches duplicate properties, invalid colors, accidental `#id` selectors, and broken custom property typos in CI before code merges.\n- **DevTools Power Debugging:**\n  - **Computed Tab:** Displays the final resolved pixel values and shows *which exact selector* won each property.\n  - **Grid / Flex Badges:** Click `grid` or `flex` pills in the DOM tree to draw numbered track lines, area names, and free-space distribution.\n  - **`:hov` & Force State:** Lock `:hover`, `:focus-visible`, `:active`, or `:focus-within` on any element so you can inspect transient states without holding your mouse still.\n  - **Overflow Hunting:** Paste `[...document.querySelectorAll('*')].filter(el => el.offsetWidth > document.documentElement.clientWidth)` or outline `* { outline: 1px solid rgb(255 0 0 / 0.2); }` to spot horizontal scrollbar culprits immediately!\n\n### Key Comparison / Rules\n- **Minimal Modern Reset vs. `all: unset`:** Never wipe out browser styles blindly with `* { all: unset; }`—you destroy accessibility focus outlines, `<button>` cursors, and native table/form semantics! Use a surgical 15-line modern reset.\n- **Don't Guess Computed Values:** When `1.5rem` or `clamp(...)` looks off by 2px, check DevTools **Computed** -> click the arrow beside the property to jump straight to the winning rule.\n\n### Common Mistakes & Fixes\n- **Tiny 4px white gap underneath `<img>` inside a card or banner:** Because `<img>` defaults to `display: inline` sitting on the text baseline! Fix in your reset with `img { display: block; max-width: 100%; }`.\n- **Buttons and inputs rendering in tiny system Arial instead of your page's custom font:** Form widgets don't inherit font properties automatically. Fix in your reset with `button, input, select, textarea { font: inherit; }`.\n- **Debugging invisible `:hover` dropdowns that vanish when moving the mouse into DevTools:** Fix by clicking **`:hov`** in DevTools Styles and checking `:hover` or `:focus-within` to freeze the dropdown open.",
    concepts: [
      {
        term: "Modern Minimal CSS Reset",
        detail: "A compact baseline stylesheet fixing box-sizing, inline image descender gaps, non-inheriting form fonts, and word wrapping without erasing useful semantic defaults.",
      },
      {
        term: "Form Font Inheritance Fix (font: inherit)",
        detail: "Overrides browser user-agent defaults on button, input, select, and textarea so interactive controls adopt the document's typography automatically.",
      },
      {
        term: "PostCSS / Lightning CSS & Stylelint",
        detail: "Build-time and lint tooling that validates CSS syntax, enforces specificity budgets, prefixes properties from browserslist, and minifies production bundles.",
      },
      {
        term: "DevTools Computed & Layout Overlays",
        detail: "Interactive browser panels showing final resolved pixel values, cascade winners, Flexbox space distribution, and numbered CSS Grid track overlays.",
      },
      {
        term: "Horizontal Overflow Diagnostics",
        detail: "Using temporary non-layout-shifting outlines (* { outline: ... }) or DOM width checks to pinpoint elements pushing pages past 100vw.",
      },
    ],
    syntaxBlocks: [
      `/* Battle-Tested Modern CSS Reset (Inspired by Josh Comeau & Andy Bell) */\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\n* {\n  margin: 0;\n}\n\nbody {\n  line-height: 1.5;\n  -webkit-font-smoothing: antialiased;\n}\n\nimg, picture, video, canvas, svg {\n  display: block;\n  max-width: 100%;\n}\n\ninput, button, textarea, select {\n  font: inherit; /* Essential: forms ignore body font by default! */\n}\n\np, h1, h2, h3, h4, h5, h6 {\n  overflow-wrap: break-word;\n}`,
      `/* Non-Destructive Overflow Debugger (outline never alters box size!) */\n/* Toggle temporarily during QA to spot elements wider than viewport */\n.debug-outlines * {\n  outline: 1px solid rgb(239 68 68 / 0.35);\n}`,
    ],
    examples:
      "Example 1 — Solving Mysterious Image Bottom Gap:\n// Reset adds img { display: block; } -> removes the 4px inline descender gap beneath hero/card images.\n\nExample 2 — Freezing Hover Menus in DevTools:\n// Select <div class=\"dropdown\"> -> Styles pane -> :hov -> check :hover -> inspect submenu padding/z-index effortlessly.\n\nExample 3 — Why outline Beats border for Debugging:\n// border: 1px solid red adds 2px width and can break 50% + 50% flex rows! outline: 1px solid red takes 0px of layout space.",
    practicalDemo:
      "1. Start a fresh HTML page containing an `<img>` inside a bordered `<div>`, a `<button>`, an `<input>`, and an `<h1>`, then inspect the default 4px image gap and mismatched button font.\n2. Drop in the 25-line **Modern CSS Reset** above and verify the image sits flush and `<button>`/`<input>` inherit `body` font instantly.\n3. Open Chrome DevTools -> **Elements** -> toggle **`:hov`** to lock `:hover`/`:focus-visible` states, switch to **Computed** to read resolved pixels, and toggle the **Layout** tab to inspect Grid/Flex overlays.\n4. Intentionally set `width: 110vw` on one child and run `.debug-outlines *` to spot the overflow culprit visually.",
    realWorldUseCases:
      "Every serious web template (Next.js, Astro, Vite, Tailwind Preflight) ships a modern CSS reset paired with PostCSS/Lightning CSS and Stylelint in CI, while frontend engineers rely daily on DevTools Layout, Computed, and Rendering drawers.",
    summary:
      "Anchor every stylesheet on a clean Modern CSS Reset (`border-box`, `img { display: block }`, `font: inherit` on controls), enforce quality with Stylelint and Lightning CSS/Autoprefixer, and debug rapidly with DevTools `:hov`, Computed, and non-shifting `outline` diagnostics.",
  },
};
