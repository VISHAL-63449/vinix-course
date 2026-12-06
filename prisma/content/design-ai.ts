import type { RichTopicContent } from "./web-frontend";

export const DESIGN_AI_CONTENT: Record<string, Record<string, RichTopicContent>> = {
  "UI/UX Design": {
    "Introduction": {
      introduction:
        "UI (User Interface) and UX (User Experience) design combine human psychology, information architecture, and visual craft to build digital products that users understand effortlessly on their very first visit.",
      explanation:
        "Although often paired together, UX and UI solve different halves of the problem: **UX Design** focuses on *why and how* the entire journey works (user research, pain points, task flows, reducing cognitive friction), whereas **UI Design** focuses on *what* the user sees and taps on screen (typography, spacing, color contrast, buttons, iconography, micro-interactions). Great visual UI cannot rescue broken UX (e.g., a gorgeous checkout page that hides shipping fees until step 5), while solid UX paired with clear UI builds user trust and high conversion.",
      concepts: [
        { term: "UX (Experience & Flow)", detail: "Solves user goals with minimal steps, clear navigation, and low mental effort across the full journey." },
        { term: "UI (Visual & Interactive Surface)", detail: "Translates UX flows into crisp typography, accessible contrast, visual hierarchy, and interactive controls." },
        { term: "Human-Centered Design Process", detail: "Iterative loop: Empathize (Research) -> Define -> Ideate (Wireframe) -> Prototype -> Test -> Iterate." },
        { term: "Don Norman's Affordance & Signifiers", detail: "Buttons should look clickable (elevation/border) and disabled controls clearly muted so behavior is obvious." },
      ],
      syntaxBlocks: [
        `// Design Thinking 5-Stage Workflow Blueprint\nStage 1: EMPATHIZE  -> User interviews, surveys, analytics drop-off audit\nStage 2: DEFINE     -> Problem statement ("Students struggle to track topic progress")\nStage 3: IDEATE     -> User flows, information architecture, low-fidelity wireframes\nStage 4: PROTOTYPE  -> Interactive Figma click-through flows + UI design tokens\nStage 5: TEST       -> 5-user usability sessions -> measure task success & iterate`,
        `/* UI Affordance Spec: Distinguishing Interactive Buttons vs Static Badges */\n.btn-primary { min-height: 44px; padding: 10px 20px; border-radius: 8px; cursor: pointer; }\n.btn-disabled { opacity: 0.45; cursor: not-allowed; pointer-events: none; }`,
      ],
      examples:
        "Example 1 — UI vs UX in VINIX Learning Portal:\nUX decision = Removing video distractions and opening Topic 1 immediately after clicking 'Fast Enroll' (1 click instead of 4!).\nUI decision = Putting the dark #0b1220 syntax blocks inside a clean white reader with subtle border contrast.\n\nExample 2 — Broken UX vs Polished UX:\nBad UX: Registration form clears all 8 fields when 1 password field fails validation. Good UX: Keeps valid inputs intact and focuses the invalid field inline!",
      practicalDemo:
        "Audit an app you use daily (e.g., food delivery or ticket booking) and list 2 UX workflow improvements and 2 UI visual hierarchy fixes.",
      realWorldUseCases:
        "SaaS onboarding flows, mobile fintech wallets, e-commerce checkout optimization, and healthcare patient portals.",
      summary:
        "UX makes a product useful and effortless to complete tasks; UI makes every interaction intuitive, accessible, and trustworthy.",
    },
    "Design Principles": {
      introduction:
        "Great interfaces feel obvious rather than clever because they obey timeless visual and cognitive laws — Gestalt grouping, Hick's Law, Fitts's Law, Visual Hierarchy, and consistent 8pt spacing grids.",
      explanation:
        "Users **scan** screens in F-patterns and Z-patterns rather than reading every word. Use **Visual Hierarchy** (size, weight, contrast, whitespace) so the eye lands on Heading -> Value Proposition -> Primary CTA within 2 seconds. Apply **Gestalt Proximity & Similarity** (items spaced 8px apart belong together; sections separated by 40px look distinct) and an **8px Spatial Grid** (`4, 8, 16, 24, 32, 48, 64px`). Respect **Fitts's Law** (primary buttons big >= 44px near thumb/cursor reach) and **Hick's Law** (limit choices per screen to reduce decision paralysis).",
      concepts: [
        { term: "Visual Hierarchy & Whitespace", detail: "Scale, bold weight, contrast, and generous margins guide attention cleanly without clutter." },
        { term: "Gestalt Grouping Principles", detail: "Proximity (tight spacing = related), Similarity (matching pill styles), and Closure reduce cognitive load." },
        { term: "Hick's Law & Miller's Law", detail: "Keep top nav to 5-7 items and hide secondary filters cleanly instead of overwhelming users with 30 buttons." },
        { term: "Fitts's Law & 8pt Grid Rhythm", detail: "Keep touch targets >=44x44px; size padding/gaps in crisp multiples of 8px (8, 16, 24, 32)." },
      ],
      syntaxBlocks: [
        `/* 8pt Design Spacing Tokens & Touch-Safe Hit Area */\n:root {\n  --space-1: 4px;   /* Tight inline icon gap */\n  --space-2: 8px;   /* Related label-to-input gap */\n  --space-4: 16px;  /* Card internal compact padding */\n  --space-6: 24px;  /* Card comfortable padding */\n  --space-12: 48px; /* Section separation */\n  --min-tap: 44px;  /* WCAG / Apple HIG mobile touch minimum */\n}`,
        `/* Visual Hierarchy Ratio Spec */\nDisplay Heading : 36px / Weight 800 / #0F172A\nSection Title   : 24px / Weight 700 / #0F172A\nBody Copy       : 16px / Weight 400 / #334155 / Line-Height 1.6\nMuted Metadata  : 13px / Weight 500 / #64748B`,
      ],
      examples:
        "Example 1 — Proximity Grouping on a Course Card:\n8px between Course Title and Subtitle + 24px margin above the Enroll CTA clearly signals title/subtitle belong together while CTA closes the card.\n\nExample 2 — Applying Hick's Law to Pricing:\nInstead of 7 confusing pricing plans, present 3 clear tiers with one highlighted 'Most Popular' choice — boosting checkout completion.",
      practicalDemo:
        "Redesign a cluttered form specification onto an 8pt spatial grid defining exact spacing tokens (`8px`, `16px`, `32px`), clear 3-level type hierarchy, and >=44px mobile buttons.",
      realWorldUseCases:
        "Dashboard card alignment, conversion-focused hero sections, clean form layouts, and mobile thumb-zone navigation.",
      summary:
        "Use hierarchy, Gestalt spacing on an 8pt grid, Fitts's Law hit sizes, and Hick's Law simplicity so users never feel overwhelmed.",
    },
    "User Research": {
      introduction:
        "Designing purely from assumptions creates features nobody uses. User Research uncovers real user behaviors, frustrations, and mental models *before* expensive engineering code gets written.",
      explanation:
        "Combine **Qualitative Research** (1-on-1 user interviews, contextual observation, open-ended discovery) to learn *WHY* users struggle with **Quantitative Research** (surveys, funnel drop-off analytics, heatmaps) to measure *HOW MANY* users struggle. Ask non-leading, past-behavior questions ('Walk me through the last time you enrolled in a course' instead of 'Would you like a dark mode feature?'). Synthesize notes into **Empathy Maps** (Says / Thinks / Does / Feels) and realistic, data-backed **User Personas** (avoid invented stereotypes!).",
      concepts: [
        { term: "Qualitative vs Quantitative Data", detail: "Interviews uncover root motivation (Why); analytics & surveys quantify scale & frequency (How many)." },
        { term: "Non-Leading Interview Questions", detail: "Ask about concrete past experiences rather than hypothetical future promises ('Would you buy...?')." },
        { term: "Evidence-Backed User Personas", detail: "Summarize goals, tech comfort, constraints, and top 3 frustrations of distinct user segments." },
        { term: "Empathy Mapping & Affinity Clustering", detail: "Group interview sticky notes into themes so real product priorities emerge objectively." },
      ],
      syntaxBlocks: [
        `// Structured User Persona Template (JSON / Spec)\n{\n  "persona": "Riya Patel (Final-Year CS Student)",\n  "goal": "Master practical Python & SQL skills to pass placement interviews in 6 weeks",\n  "environment": "Studies mostly on laptop at night; uses mobile on bus commute",\n  "frustrations": [\n    "Long 45-minute videos waste time when I just need quick syntax + examples",\n    "Hard to tell which topics are completed vs remaining"\n  ],\n  "metricOfSuccess": "Completing >= 2 topics + quiz per day"\n}`,
        `// Non-Leading User Interview Script Checklist\n[BAD]  "Do you think our new sidebar search is awesome?"\n[GOOD] "Show me how you would find SQL Joins in this course right now."\n[GOOD] "Tell me about the last online course you quit — what happened?"`,
      ],
      examples:
        "Example 1 — How Research Changed VINIX:\nUser interviews revealed students disliked waiting for slow video buffers just to read HTML/SQL syntax -> directly motivating a fast Topic Reader with copyable dark syntax cards!\n\nExample 2 — Avoiding Survey Bias:\nInstead of 'Rate our awesome UI 1-5', ask 'What was the hardest step during registration today?'",
      practicalDemo:
        "Write a 5-question non-leading interview script for online coding students and construct one concrete User Persona from realistic goals and pain points.",
      realWorldUseCases:
        "Product discovery sprints, reducing SaaS trial-to-paid drop-off, onboarding redesigns, and feature prioritization.",
      summary:
        "Blend qualitative interviews with analytics, ask non-leading past-behavior questions, and anchor decisions in evidence-based personas.",
    },
    "User Journey": {
      introduction:
        "User Journeys and User Flows map every screen, decision branch, emotion, and edge case a user encounters from their initial trigger ('I want to learn AI') to goal completion ('Certificate Verified').",
      explanation:
        "Distinguish a **User Journey Map** (chronological emotional & touchpoint timeline across Awareness -> Signup -> Learning -> Certification, highlighting low-point friction moments) from a **User Flow / Task Flow** (precise node-and-arrow flowchart with rectangular screens, diamond decision branches like `Logged In?`, error states, and empty states). Designing flows *before* drawing screens prevents forgotten dead-end pages such as 'What if password reset link expires?' or 'What if search returns 0 results?'.",
      concepts: [
        { term: "End-to-End Journey Mapping", detail: "Tracks Actions, Touchpoints, Thoughts, Emotions (highs/dips), and Opportunities across stages." },
        { term: "Decision Diamonds & Error Branches", detail: "Map both the Happy Path AND edge paths (auth failed, network timeout, 0 search results)." },
        { term: "Reducing Funnel Friction", detail: "Cut unnecessary form steps (e.g., email+password fast enroll vs 12-field onboarding)." },
        { term: "Information Architecture (IA) Sitemaps", detail: "Organize navigation hierarchy cleanly via card sorting so every label matches user expectations." },
      ],
      syntaxBlocks: [
        `// Mermaid-Style User Flow Spec: Course Fast Enroll & Topic Quiz\n[Catalog Card Click]\n   --> <User Logged In?>\n         |-- NO  --> [Inline Login / Quick Register] --> (Preserve Course Intent)\n         |-- YES --> [POST /enroll -> Redirect Topic 1 Reader]\n                        --> [Read Syntax + Practical Lab]\n                        --> [Submit 5-Question Quiz]\n                        --> <Score >= 60%?>\n                              |-- NO  --> [Show Incorrect Hints + Retry Quiz]\n                              |-- YES --> [Mark Done + Unlock Next Topic]`,
        `// Journey Map Friction Audit Schema\nStage: Onboarding | Touchpoint: Email Verify | Emotion: -2 (Frustrated)\nOpportunity: Auto-login immediately on register instead of blocking on SMTP wait!`,
      ],
      examples:
        "Example 1 — Fixing Dead-End Redirect After Login:\nBad flow: Clicking 'Enroll' -> redirects to `/login` -> after login lands on generic `/` Home (user forgets which course they clicked!).\nGood flow: Preserves `?redirect=/courses/python/learn` and opens Topic 1 immediately!\n\nExample 2 — Empty State Recovery:\nOn 0 search results, provide a 1-click 'Clear Filters' CTA instead of a blank screen.",
      practicalDemo:
        "Draw a complete conditional User Flow (including Happy Path + Error Path + Empty State) for a student searching, enrolling, and earning a certificate.",
      realWorldUseCases:
        "Checkout funnel optimization, multi-step KYC/verification flows, SaaS onboarding, and navigation IA structuring.",
      summary:
        "Mapping journeys and conditional task flows upfront eliminates forgotten error screens and cuts friction before UI polish begins.",
    },
    "Wireframing": {
      introduction:
        "Wireframes are fast, grayscale structural blueprints (low-to-mid fidelity) that lock down layout hierarchy, content density, and navigation placement in minutes — without wasting hours debating button colors or fonts prematurely.",
      explanation:
        "Follow a progressive fidelity ladder: **Low-Fidelity Sketches / Grayscale Boxes** explore 3-4 competing layouts cheaply in 15 minutes; **Mid-Fidelity Wireframes** use real copy (never rely blindly on misleading `'Lorem ipsum'` placeholder text — real headlines break poorly proportioned boxes early!), consistent 12-column grids, and clear component placeholders (`[Course Thumbnail 16:9]`, `[Primary CTA]`). Intentionally keeping wireframes black-white-gray keeps stakeholder feedback focused squarely on *usability and layout* instead of shade-of-blue bikeshedding.",
      concepts: [
        { term: "Grayscale Anti-Distraction Rule", detail: "No photos, gradients, or decorative fonts yet — evaluate structure, hierarchy, and flow objectively." },
        { term: "Real Copy Over Lorem Ipsum", detail: "Real topic titles and error labels immediately expose truncation and wrapping problems early." },
        { term: "Progressive Fidelity (Lo-Fi -> Mid-Fi)", detail: "Sketch paper/block variations fast first, then refine the winning layout on a 12-col Figma grid." },
        { term: "Component Annotations", detail: "Label interactive states cleanly (e.g., Sticky Sidebar, Empty Search State, Max 3 lines truncation)." },
      ],
      syntaxBlocks: [
        `// Mid-Fidelity ASCII Blueprint: Clean Topic Reader Workspace\n+--------------------------------------------------------------------------+\n| [VINIX]   Courses > Python > 5. Loops                 [Quiz] [Theme]     |\n+-----------------------+--------------------------------------------------+\n| CURRICULUM     [62%]  | LESSON 5 OF 13                                   |\n| [ Search topics... ]  | Loops                                            |\n|-----------------------|--------------------------------------------------|\n| (done) 1. Intro       | +----------------------------------------------+ |\n| (done) 2. Variables   | | Introduction & Key Concepts (Real Copy)      | |\n| (lock) ...            | |                                              | |\n| (*)    5. Loops       | | [ Syntax Block 1 ]  [Copy]                   | |\n| ( )    6. Functions   | | [ Syntax Block 2 ]  [Copy]                   | |\n|                       | |                                              | |\n| [ Take Final Quiz ]   | | Example 1 & Practical Lab                    | |\n+-----------------------+--------------------------------------------------+`,
      ],
      examples:
        "Example 1 — Catching Text Overflow Early:\nReplacing 'Lorem ipsum' with `'Mini Project: Complete Student Registration API'` in a 240px sidebar wireframe immediately tells you to allow 2-line wrap + tooltip!\n\nExample 2 — 3 Layouts in 15 Minutes:\nSketch top-tabs vs left-sidebar vs floating-drawer in lo-fi boxes before touching high-fidelity UI.",
      practicalDemo:
        "Create an annotated grayscale wireframe layout for a Course Detail Page showing mobile 1-column vs desktop 2-column grid using realistic copy.",
      realWorldUseCases:
        "Rapid client sign-off before coding, comparing layout alternatives cheaply, and developer handoff blueprints.",
      summary:
        "Keep wireframes grayscale with real copy and annotations so layout hierarchy gets validated fast before visual styling.",
    },
    "Prototyping": {
      introduction:
        "Static screens look great in presentations yet hide confusing transitions, cramped scroll areas, and broken back-buttons — Interactive Prototyping turns screens into clickable simulations testable before writing production code.",
      explanation:
        "Connect frames in Figma using triggers (`On Click`, `On Hover`, `While Pressing`, `After Delay`) and Smart Animate transitions to preview real screen navigation, sticky scroll headers (`Fix position when scrolling`), interactive component variants (e.g., Toggle Switch Off <-> On, Quiz Option Default <-> Selected), and slide-over mobile drawers. Distinguish **Click-Through Flows** (validating navigation architecture) from **Micro-Interaction Prototypes** (tuning 200ms easing curves and state feedback).",
      concepts: [
        { term: "Interactive Triggers & Actions", detail: "On Click -> Navigate To / Open Overlay (modals/tooltips) / Back / Scroll To anchor." },
        { term: "Component Variant Interactions", detail: "Animate button Hover/Pressed states once on the master component so every instance inherits it." },
        { term: "Smart Animate Interpolation", detail: "Smoothly morphs matching named layers across frames (drawer slides, card expansions, progress bars)." },
        { term: "Scrolling & Sticky Constraints", detail: "Configure vertical overflow scroll frames and sticky top navbars to mimic live browser behavior." },
      ],
      syntaxBlocks: [
        `// Figma Prototype Wiring Spec\n[Course Card: "Python"]\n   Trigger: On Click -> Action: Navigate To [Topic Reader Frame]\n   Animation: Smart Animate (Ease Out, 250ms)\n\n[Button: "Open Menu" (Mobile)]\n   Trigger: On Click -> Action: Open Overlay [Drawer Frame]\n   Position: Top Left | Background: 40% Dim | Close when clicking outside: ON\n\n[Button Variant Set]\n   Default --(While Hovering)--> Hover (Instant 150ms) --(While Pressing)--> Active`,
      ],
      examples:
        "Example 1 — Overlay Modals Without Duplicating Full Screens:\nUse Figma's `Open Overlay` action on one single `[Delete Confirm Modal]` frame reusable across 10 pages instead of cloning 10 full dashboard frames!\n\nExample 2 — Realistic Scroll Testing:\nPinning the sidebar curriculum sticky while the main reader frame scrolls vertically exposes spacing collisions instantly.",
      practicalDemo:
        "Document a clickable prototype graph for a 4-screen mobile learning flow including a modal overlay, interactive quiz option variant state, and Smart Animate transition.",
      realWorldUseCases:
        "Usability testing sessions with real users, stakeholder product demos, and developer motion specs (duration/easing).",
      summary:
        "Interactive prototypes using overlays, component variants, sticky scroll, and Smart Animate catch UX flaws before engineering begins.",
    },
    "Figma Basics": {
      introduction:
        "Figma is the collaborative industry-standard interface design platform running live in the browser — built around **Frames**, **Auto Layout** (CSS Flexbox for designers!), **Constraints**, and reusable **Components & Variants**.",
      explanation:
        "Master the two most important Figma concepts: **Frames (`F`)** vs Groups (`Ctrl+G`) — always use Frames for layouts because only Frames support responsive Constraints, clipping, grids, and **Auto Layout (`Shift+A`)**! Auto Layout mirrors CSS Flexbox (`Direction Horizontal/Vertical`, `Gap`, `Padding`, `Hug contents` vs `Fill container` vs `Fixed width`), ensuring buttons grow automatically when labels lengthen and cards stack cleanly when resized! Wrap repeated elements into Main Components (`Ctrl+Alt+K`) with Variants (`State=Default/Hover/Disabled`, `Size=Sm/Md/Lg`) so one edit updates 100 screens instantly.",
      concepts: [
        { term: "Frames vs Groups", detail: "Frames support Layout Grids, Constraints, Clip Content, and Auto Layout; Groups merely cluster shapes." },
        { term: "Auto Layout (Hug / Fill / Fixed)", detail: "Figma's Flexbox engine: Hug wraps tight around text; Fill stretches across parent width cleanly." },
        { term: "Responsive Constraints", detail: "Pin header icons Left & Right or Center so resizing a Frame from 1440px to 390px keeps alignment intact." },
        { term: "Components, Variants & Styles", detail: "Create reusable Button/Card components with configurable Properties (Text, Boolean icon, Variant states)." },
      ],
      syntaxBlocks: [
        `// Essential Figma Keyboard Shortcuts & Auto Layout Config\nF         -> Frame Tool (Desktop 1440 / Mobile 390)\nShift + A -> Wrap selection in Auto Layout\nCtrl+Alt+K-> Turn Frame into Reusable Main Component\nAlt + Drag-> Measure exact pixel spacing between elements\n\n// Auto Layout Card Spec (Maps 1:1 to CSS Flexbox!)\nDirection: Vertical | Gap: 12px | Padding: 20px\nCard Width: Fixed 320px (or Fill Container inside Grid)\nTitle Text: Width = Fill container (wraps cleanly!) | Height = Hug contents`,
      ],
      examples:
        "Example 1 — Self-Sizing Button with Auto Layout:\nButton Frame (`Shift+A`): Horizontal, Padding `12px 24px`, `Hug contents` width/height -> changing label from 'Go' to 'Start Learning Python' resizes the button smoothly with exact 24px side padding!\n\nExample 2 — Text Truncation Fix:\nSetting child text inside an Auto Layout card to `Fill container` instead of `Fixed width` prevents text from bleeding outside card borders.",
      practicalDemo:
        "Describe step-by-step how to construct a responsive Figma Course Card Component using nested Auto Layout (Vertical card, Horizontal badge row, Fill-width title, Hug CTA button) and 2 Variants.",
      realWorldUseCases:
        "Design-to-React developer handoff (Dev Mode CSS), scalable UI component libraries, and multiplayer live design reviews.",
      summary:
        "Using Frames, nested Auto Layout (Hug vs Fill), Constraints, and Component Variants makes Figma files clean and responsive.",
    },
    "Typography": {
      introduction:
        "In interfaces dominated by headings, navigation labels, tables, and code snippets, clean typographic hierarchy, readable line lengths, and crisp contrast dictate 80% of perceived visual quality.",
      explanation:
        "Limit interfaces to 1-2 complementary font families maximum (e.g., geometric/humanist sans like `Inter` or `Plus Jakarta Sans` for UI + `JetBrains Mono` for code). Build a predictable **Modular Type Scale** (e.g. Major Third `1.25x`: `12, 14, 16, 20, 25, 31, 39px`) rather than arbitrary random sizes. Optimize **Readability**: set body copy to `16px` (`1rem`), generous **line-height** `1.5–1.7` (`1.15–1.25` tight line-height for bold headings), optimal **measure (line length)** of `50–75 characters` (`max-width: 65ch`), and enable `tabular-nums` on financial/score columns so numbers align vertically!",
      concepts: [
        { term: "Type Scale Ratio (1.2x / 1.25x)", detail: "Harmonious progression (14px -> 16px -> 20px -> 25px -> 32px -> 40px) creates effortless hierarchy." },
        { term: "Optimal Measure (50-75 Chars)", detail: "Lines wider than 80 characters fatigue readers' eyes; clamp paragraph width with max-width: 65ch." },
        { term: "Line-Height Inversion Rule", detail: "Large display headings need tight leading (1.15-1.2); small body text needs airy leading (1.55-1.7)." },
        { term: "Pairing Sans UI + Monospace Code", detail: "Inter/Plus Jakarta Sans for prose paired with JetBrains Mono (`tabular-nums`) for numbers & syntax." },
      ],
      syntaxBlocks: [
        `/* Production Typography Token Scale (1.25 Major Third) */\n--font-sans: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;\n--font-mono: 'JetBrains Mono', 'Fira Code', monospace;\n\nH1 Display : 38px / 1.15 line-height / -0.02em tracking / Weight 800\nH2 Section : 26px / 1.25 line-height / -0.01em tracking / Weight 700\nH3 Card    : 19px / 1.35 line-height / 0 tracking       / Weight 600\nBody       : 16px / 1.65 line-height / 0 tracking       / Weight 400 (max-width: 65ch)\nCaption    : 13px / 1.45 line-height / +0.01em tracking / Weight 500`,
      ],
      examples:
        "Example 1 — Why `line-height: 1.6` Looks Broken on Big Headings:\nA 2-line 48px Hero Headline with 1.6 line-height leaves a huge 29px gap between lines! Drop heading line-height to `1.15` so headlines lock tightly together.\n\nExample 2 — Tabular Numbers in Score Tables:\n`font-variant-numeric: tabular-nums;` aligns `11.8` and `88.4` pixel-perfectly in dashboards!",
      practicalDemo:
        "Define a complete 6-step Type Scale JSON/CSS token sheet pairing 1 sans UI font + 1 monospace font with exact sizes, weights, and line-heights.",
      realWorldUseCases:
        "Documentation readers, financial KPI tables, editorial blogs, mobile UI readability, and brand guidelines.",
      summary:
        "Pair at most 2 fonts along a mathematical scale, invert line-height between headings and body, and cap reading width near 65ch.",
    },
    "Color Theory": {
      introduction:
        "Strategic Color Theory guides user attention, communicates system state instantly (success, warning, error), evokes brand trust, and ensures everyone — including users with color-vision deficiency — can read every label.",
      explanation:
        "Structure UI palettes cleanly using the **60-30-10 Rule**: **60%** clean neutral surfaces (white/slate-50 in light mode, slate-950/900 in dark mode), **30%** supporting dark text/secondary structure (slate-800/600), and **10%** high-impact Primary Brand Accent (`#DC2626` crimson CTA buttons & active states) plus Semantic Colors (Green `#16A34A` success, Amber `#D97706` warning, Red `#DC2626` danger). ALWAYS verify **WCAG 2.1 AA Contrast**: normal text needs `>= 4.5:1`, large text (>=18pt or 14pt bold) needs `>= 3:1` — and NEVER convey status by color alone (pair red borders with clear text/icons for color-blind accessibility!).",
      concepts: [
        { term: "60-30-10 Palette Balance", detail: "60% neutral canvas, 30% structural contrast, 10% vibrant brand accent keeps focus sharp on CTAs." },
        { term: "HSB/HSL Shade Ramp Generation", detail: "Vary Saturation and Lightness systematically (50..950) to derive hover, background tint, and border shades." },
        { term: "WCAG AA Contrast (>= 4.5:1)", detail: "Verify text/background ratios (light gray #94A3B8 fails on #FFFFFF; use #475569 or #334155!)." },
        { term: "Color-Blind & Semantic Safety", detail: "Always combine color with icons/labels ('Completed', 'Error') rather than red/green dots alone." },
      ],
      syntaxBlocks: [
        `/* Accessible Light & Dark Semantic Color System */\n:root {\n  /* 60% Surfaces */\n  --surface-canvas: #F8FAFC;\n  --surface-card:   #FFFFFF;\n  /* 30% Neutrals & Text (All >= 4.5:1 against white) */\n  --text-primary:   #0F172A; /* 17.8:1 contrast! */\n  --text-secondary: #475569; /* 7.5:1 contrast!  */\n  /* 10% Brand & Semantic Accents */\n  --brand-primary:  #DC2626;\n  --brand-hover:    #B91C1C;\n  --semantic-ok:    #15803D;\n  --semantic-warn:  #B45309;\n}`,
      ],
      examples:
        "Example 1 — Avoiding Pure `#000000` on Dark Mode:\nPure white `#FFFFFF` on pitch-black `#000000` causes harsh halation for astigmatic eyes. Pairing `#F8FAFC` text on `#0F172A` slate feels noticeably calmer and cleaner!\n\nExample 2 — Light Gray Placeholder Contrast Trap:\n`#CBD5E1` placeholder text fails WCAG contrast (1.5:1) -> darken placeholders/captions to at least `#64748B`.",
      practicalDemo:
        "Design a 60-30-10 color token system with light + dark mode surface mappings, brand accent hover shade, and WCAG-verified contrast text shades.",
      realWorldUseCases:
        "Brand visual systems, dark-mode switches, accessible form error validation, and data visualization charts.",
      summary:
        "Apply 60-30-10 hierarchy, generate coherent HSL shades, meet >=4.5:1 WCAG contrast, and pair semantic colors with text/icons.",
    },
    "Responsive Design": {
      introduction:
        "Modern users switch constantly between 375px phones, 768px tablets, and 1440px+ desktop monitors — Responsive UI Design adapts grid columns, navigation patterns, density, and touch ergonomics seamlessly across every viewport.",
      explanation:
        "Design **Mobile-First**: optimize small screens first so core priorities stay crystal-clear instead of awkwardly cramming desktop sidebars into tiny viewports. Use standardized **12-column grids** on desktop (`>=1024px`, max-width `1200px`), **8-column grids** on tablet (`768px`), and **4-column grids** (`16px` outer gutters) on mobile (`375px`). Transform UI patterns intentionally per device: hover tooltips become tap popovers/inline labels on touch devices; multi-tab sidebars collapse cleanly into hamburger drawers or bottom tab bars reachable comfortably with one thumb!",
      concepts: [
        { term: "Adaptive Column Grids (4 / 8 / 12 Cols)", detail: "4 columns (16px gutter) on mobile -> 8 on tablet -> 12 (24px gutter) on desktop." },
        { term: "Touch Ergonomics (Thumb Zone)", detail: "Place primary mobile actions cleanly in bottom reach (`48px` tap height, `>=8px` gap between buttons)." },
        { term: "Component Pattern Adaptation", detail: "Data tables become stacked cards on mobile; top nav collapses into clean drawer/bottom bar." },
        { term: "No Hover-Only Critical Actions", detail: "Phones lack hover — never hide delete/edit icons behind :hover without mobile alternatives!" },
      ],
      syntaxBlocks: [
        `// Responsive Breakpoint & Grid Specification\nBreakpoint | Device Target    | Columns | Outer Margin | Gutter | Navigation Pattern\n375px      | Mobile (Base)    | 4 cols  | 16px         | 12px   | Bottom Nav / Hamburger Drawer\n768px      | Tablet           | 8 cols  | 24px         | 20px   | Collapsible Rail\n1024px+    | Laptop / Desktop | 12 cols | 32px         | 24px   | Persistent Topbar + Sidebar\n1440px+    | Wide Desktop     | 12 cols | Max 1280px   | 24px   | Centered Max-Width Container`,
      ],
      examples:
        "Example 1 — Transforming a 6-Column Table for Mobile:\nHorizontal scrolling 6 columns on a 375px phone hides data. Instead, turn each table row into a crisp stacked mobile summary card showing Title, Status Badge, Score, and Action Button!\n\nExample 2 — Hero Split Order Swap:\nDesktop `[Text Left | Image Right]` stacks cleanly on mobile or puts visual preview neatly proportioned without overlapping buttons.",
      practicalDemo:
        "Specify exact Figma/CSS responsive adaptation rules across 390px Mobile, 768px Tablet, and 1280px Desktop for a Course Dashboard (navbar, KPI row, course grid).",
      realWorldUseCases:
        "Cross-platform responsive web apps, PWA mobile storefronts, responsive LMS readers, and SaaS dashboards.",
      summary:
        "Design mobile-first across 4/8/12 grids, honor 44px+ touch ergonomics, never hide key tools behind hover, and adapt tables/navs intentionally.",
    },
    "Usability Testing": {
      introduction:
        "Even experienced designers have 'curse of knowledge' blind spots — Usability Testing watches real representative users attempt realistic tasks in your prototype or live site to reveal exact points of confusion.",
      explanation:
        "According to Jakob Nielsen's famous research, testing with just **5 representative users** uncovers ~85% of major usability bottlenecks cleanly and affordably! Give participants concrete **scenario-based tasks** ('Find how to download your Python certificate') WITHOUT hinting where to click, ask them to **Think Aloud** continuously, and resist the urge to jump in and rescue them prematurely! Measure **Task Completion Rate**, **Time on Task**, **Error Rate**, and **Severity Ratings** (`0 = Cosmetic`, `4 = Usability Catastrophe blocking completion`) to prioritize fixes.",
      concepts: [
        { term: "The 5-User Iteration Rule", detail: "Run fast rounds with 5 users -> fix top blockers -> test next 5 users rather than 1 giant 30-user study." },
        { term: "Unbiased Task Scenarios", detail: "Avoid UI button words inside prompts ('Enroll in an AI course' instead of 'Click Fast Enroll on AI')." },
        { term: "Think-Aloud Protocol & Observation", detail: "Stay silent as facilitator when users pause — watching where their cursor wanders exposes weak labels." },
        { term: "Heuristic Audit & Severity Matrix", detail: "Score findings via Nielsen's 10 Heuristics (System Status Visibility, Error Prevention, Undo) from P0 to P3." },
      ],
      syntaxBlocks: [
        `// Structured Usability Test Plan & Findings Log\nTask 1: "Suppose you finished the JavaScript quiz and want to check your course progress."\nMetrics: Success? [Yes/No] | Wrong Clicks: [Count] | Duration: [Seconds]\n\n// Severity Classification Matrix\nSeverity 4 (Blocker): User cannot complete core goal (Fix immediately before launch!)\nSeverity 3 (Major)  : Significant confusion/delay (>30s struggle or wrong turn)\nSeverity 2 (Minor)  : Slight hesitation; user recovers quickly\nSeverity 1 (Cosmetic): Spacing or copy polish if sprint allows`,
      ],
      examples:
        "Example 1 — Catching Misleading Icon-Only Buttons:\nAll 5 users hesitated 12 seconds over a mystery bookmark icon until a text label `'Save Topic'` was added — fixing completion from 60% to 100%!\n\nExample 2 — Leading Prompt Mistake:\nSaying 'Click the red button at the bottom to pay' tests reading comprehension, NOT usability! Say 'Complete your order using UPI'.",
      practicalDemo:
        "Write a complete 3-task Usability Test Script for an e-learning platform (without leaking UI labels) plus a Severity 1-4 issue log template.",
      realWorldUseCases:
        "Pre-launch beta validation, A/B checkout optimization, Nielsen heuristic design reviews, and mobile onboarding tuning.",
      summary:
        "Observe 5 users silently on real unbiased scenarios, log completion & errors cleanly, and fix Severity 3-4 blockers first.",
    },
    "Design Systems": {
      introduction:
        "When 10 designers and 20 engineers ship features in parallel, ad-hoc colors and one-off buttons fracture the product — a **Design System** unifies Design Tokens, reusable UI Components, and usage Guidelines into one shared source of truth.",
      explanation:
        "Organize Design Systems cleanly following Brad Frost's **Atomic Design** hierarchy: **Design Tokens** (primitive & semantic JSON values for colors, spacing, radii, typography) -> **Atoms** (`Button`, `Badge`, `Input`) -> **Molecules** (`SearchField`, `FormGroup`) -> **Organisms** (`Navbar`, `CourseCard`, `DataTable`) -> **Templates & Pages**. Pair semantic token names (`--color-surface-card`, `--color-action-primary`) instead of raw hex or `--red-600` everywhere so dark mode and rebranding happen in ONE file across Figma AND React CSS simultaneously!",
      concepts: [
        { term: "Design Tokens (Primitive -> Semantic)", detail: "Map raw primitives (`red-600: #dc2626`) to semantic intent (`action-primary: {red-600}`) for instant theming." },
        { term: "Atomic Component Hierarchy", detail: "Compose Atoms (Button, Icon) -> Molecules (SearchBar) -> Organisms (Header, Catalog Grid)." },
        { term: "Single Source of Truth Parity", detail: "Keep component names, variants (size: sm/md/lg), and tokens identical across Figma & React/Storybook." },
        { term: "Usage Documentation (Do / Don't)", detail: "Document spacing rules, max character lengths, accessibility ARIA contracts, and anti-patterns." },
      ],
      syntaxBlocks: [
        `// W3C Design Tokens Format (Shared Between Figma Variables & CSS/React)\n{\n  "color": {\n    "primitive": { "crimson-600": "#DC2626", "slate-900": "#0F172A", "white": "#FFFFFF" },\n    "semantic": {\n      "bg-primary": { "light": "{white}", "dark": "{slate-900}" },\n      "action-primary": { "value": "{crimson-600}" }\n    }\n  },\n  "radius": { "sm": "6px", "md": "12px", "pill": "9999px" }\n}`,
        `// Component API Matrix (Figma Variant Props == React TypeScript Props)\nButtonProps = {\n  variant: "primary" | "secondary" | "ghost" | "danger",\n  size:    "sm" | "md" | "lg",\n  loading?: boolean,\n  disabled?: boolean\n}`,
      ],
      examples:
        "Example 1 — Why Semantic Tokens Beat Raw Hex Everywhere:\nIf `--bg-card` is `#FFFFFF` in light mode and `#1E293B` in dark mode, ZERO components need dark-mode overrides — only the semantic token layer switches!\n\nExample 2 — Component Governance Rule:\nBefore inventing a 5th custom dropdown style, reuse `<Select />` from the Design System so keyboard navigation & screen readers come built-in.",
      practicalDemo:
        "Author a semantic Design Token JSON file (colors, spacing, radii, typography) plus full Component Spec + Do/Don't rules for a reusable `CourseBadge` & `Button`.",
      realWorldUseCases:
        "Material Design (Google), Polaris (Shopify), Storybook component libraries, and seamless Figma-to-React developer handoff.",
      summary:
        "Semantic tokens, Atomic composition, and strict Figma-code component parity let large teams ship consistent interfaces rapidly.",
    },
    "Mini Project: E-commerce Mobile App Design": {
      introduction:
        "Apply user research, task flows, 4-column mobile grids, Figma Auto Layout, 60-30-10 accessible color tokens, typography hierarchy, and usability checklists to design a complete E-commerce Mobile App specification.",
      explanation:
        "Mobile shopping lives or dies in three friction points: effortless Product Discovery (clean search + sticky category chips + clear product card price/rating hierarchy), rich Product Detail (clear image carousel, crisp size/variant pills, sticky bottom `Add to Cart` CTA inside the thumb zone), and transparent 3-step Checkout (address -> UPI/card payment -> instant confirmation with inline validation).",
      concepts: [
        { term: "Thumb-Zone Bottom Bar & Sticky CTA", detail: "Keep Home/Search/Cart/Profile tabs + Add-to-Cart button comfortably reachable in one hand." },
        { term: "4-Column 390px Mobile Grid", detail: "16px side margins, 12px gutter between 2-up product cards, clean 8pt vertical spacing." },
        { term: "Clear Price, Discount & Stock Signals", detail: "Bold sale price, muted strikethrough MRP, accessible badge contrast, and unambiguous variant chips." },
        { term: "Friction-Free Checkout & Edge States", detail: "Guest/one-tap checkout, inline error hints, empty-cart recovery CTA, and skeleton loaders." },
      ],
      syntaxBlocks: [
        `// E-commerce Mobile App Screen & Token Spec (390x844 Viewport)\n[Screen 1: Home Feed] -> Top Search Bar + Category Pills (Auto Layout Scroll) + 2-Col Product Grid + Bottom Tab Bar\n[Screen 2: Product Detail] -> 1:1 Image Carousel + Title (20px Bold) + Price + Size Chips + Sticky Bottom Bar ("Add to Cart" 48px high)\n[Screen 3: Cart & Checkout] -> Item Qty Steppers + Promo Code + Address Card + Single "Pay INR 1,499" CTA\n[Screen 4: Order Confirmed] -> Success Checkmark + Order #ID + "Track Order" Button\n\n// Shared Tokens: --space: 8px | --tap-min: 48px | --accent: #DC2626 | --contrast: >=4.5:1`,
      ],
      examples:
        "Example 1 — High-Converting Product Card Layout:\n1:1 image with top-right heart icon (`44x44px` tap area) -> Brand muted `12px` -> Product Title (max 2 lines) -> Bold `INR 1,299` beside muted strikethrough `INR 1,999` -> Rating `4.8 (120)`.",
      practicalDemo:
        "Write and submit the complete UI/UX design specification (Persona, 4-Screen User Flow, Token Palette, Responsive Mobile Grid, and Edge-Case States) for your E-commerce Mobile App in the Practical Lab.",
      realWorldUseCases:
        "D2C mobile storefronts, Blinkit/Flipkart-style discovery flows, Dribbble/Behance case studies, and UI/UX portfolio interviews.",
      summary:
        "Congratulations on completing UI/UX Design! Submit your mobile e-commerce case study and take the final exams for your credential.",
    },
  },

  "Artificial Intelligence (AI)": {
    "Introduction": {
      introduction:
        "Artificial Intelligence (AI) builds software capable of perceiving, reasoning, learning from data, understanding human language, and generating novel solutions — transforming healthcare diagnostics, autonomous vehicles, search, and software engineering.",
      explanation:
        "Understand the clear nested hierarchy: **AI** (broad umbrella: rule systems, search, robotics, learning) contains **Machine Learning** (algorithms that learn patterns from data instead of explicit hardcoded rules), which contains **Deep Learning** (multi-layer neural networks), which powers modern **Generative AI & LLMs**. Distinguish **Narrow/Weak AI** (today's real systems excelling at specific tasks like translation, fraud detection, or chess) from hypothetical **AGI (Artificial General Intelligence)**.",
      concepts: [
        { term: "AI -> ML -> Deep Learning -> GenAI", detail: "Concentric hierarchy from broad intelligent agents down to statistical ML, deep neural nets, and foundation LLMs." },
        { term: "Rule-Based vs Data-Driven AI", detail: "Traditional AI encodes manual if/else expert rules; ML discovers weights/rules directly from examples." },
        { term: "Intelligent Agent Loop (PEAS)", detail: "Agent senses Environment via Sensors and picks Actions via Actuators to maximize a Performance measure." },
        { term: "Narrow AI vs AGI & Responsible AI", detail: "Production systems master narrow domains safely; always audit bias, hallucinations, privacy, and fairness." },
      ],
      syntaxBlocks: [
        `# Traditional Hardcoded Rules vs Learning-Based AI Agent Loop\nclass SimpleThermostatAgent:\n    def act(self, temp_c: float, target: float = 22.0) -> str:\n        if temp_c > target + 0.5: return "COOL_ON"\n        if temp_c < target - 0.5: return "HEAT_ON"\n        return "IDLE"\n\nagent = SimpleThermostatAgent()\nprint(agent.act(25.2))  # "COOL_ON"`,
        `# Classic PEAS Evaluation Framework\n# Performance: Diagnostic accuracy & low false negatives\n# Environment: Patient X-ray scans & metadata\n# Actuators  : Risk confidence score + highlighted region mask\n# Sensors    : High-res image pixel array`,
      ],
      examples:
        "Example 1 — Rule Engine Breakdown vs ML:\nWriting manual rules to detect spam ('if email has word FREE') fails instantly when spammers write 'FR33' -> ML spam filters learn token probabilities across millions of emails automatically!\n\nExample 2 — Responsible AI Check:\nAn AI hiring model trained on biased historical resumes repeats past discrimination unless training data and subgroup metrics are audited.",
      practicalDemo:
        "Define a PEAS breakdown (Performance, Environment, Actuators, Sensors) for a self-driving delivery robot and implement a simple Python reflex agent.",
      realWorldUseCases:
        "Medical imaging triage, real-time fraud scoring, personalized recommendation engines, and coding/chat assistants.",
      summary:
        "AI spans rule-based agents to deep learning and generative models; frame every system clearly via environment, data, and measurable performance.",
    },
    "AI Fundamentals": {
      introduction:
        "Classical AI foundations formalize how intelligent agents model states, represent knowledge cleanly in logic, reason under real-world uncertainty using Bayes' Theorem, and balance immediate vs long-term utility.",
      explanation:
        "An AI problem is modeled as a **State Space** (`Initial State`, `Actions`, `Transition Model`, `Goal Test`, `Path Cost`). Real environments differ sharply: fully vs partially observable, deterministic vs stochastic (random), static vs dynamic. Because real data is noisy, agents update belief probabilities dynamically using **Bayes' Theorem**: `P(Disease | PositiveTest) = P(PositiveTest | Disease) * P(Disease) / P(PositiveTest)` — explaining why even a 99% accurate medical test produces false positives on ultra-rare conditions!",
      concepts: [
        { term: "Environment Properties", detail: "Observable vs Partially Observable, Deterministic vs Stochastic, Single vs Multi-Agent." },
        { term: "State-Space Formulation", detail: "Define states, legal actions, goal test, and step cost cleanly before picking an algorithm." },
        { term: "Propositional & Predicate Logic", detail: "Represent symbolic rules cleanly (`A => B`) and infer guaranteed conclusions via modus ponens." },
        { term: "Bayesian Uncertainty & Utility", detail: "Bayes' Theorem updates posterior probabilities from prior rates and observed evidence cleanly." },
      ],
      syntaxBlocks: [
        `# Bayes' Theorem Medical/Spam Probability Update in Python\ndef bayes_posterior(prior: float, sensitivity: float, false_pos_rate: float) -> float:\n    # P(H|E) = [P(E|H) * P(H)] / [P(E|H)*P(H) + P(E|~H)*P(~H)]\n    evidence_prob = sensitivity * prior + false_pos_rate * (1.0 - prior)\n    return (sensitivity * prior) / evidence_prob\n\n# 1% rare spam/disease prevalence, 99% true positive rate, 5% false alarm rate\nprob = bayes_posterior(prior=0.01, sensitivity=0.99, false_pos_rate=0.05)\nprint(f"Posterior probability given positive signal: {prob:.2%}") # 16.67%!`,
        `# Propositional Rule Inference Example\nfacts = {"has_prerequisites": True, "quiz_passed": True}\neligible_for_exam = facts["has_prerequisites"] and facts["quiz_passed"]`,
      ],
      examples:
        "Example 1 — Surprising Base-Rate Fallacy Solved by Bayes:\nEven with 99% sensitivity and 5% false positives on a 1%-prevalent condition, a positive signal means only **16.67%** actual probability — proving why priors matter!\n\nExample 2 — State Space of a Navigation GPS:\nState = intersection ID, Actions = road turns, Step Cost = travel minutes, Goal = destination.",
      practicalDemo:
        "Write a Python function computing Bayesian spam filter update given word likelihoods `P(word|spam)` and prior spam probability.",
      realWorldUseCases:
        "Naive Bayes spam filters, robot localization (particle/Kalman filters), automated theorem provers, and game AI decision trees.",
      summary:
        "Formalize problems with state spaces, account for partial observability, and update uncertain beliefs rigorously with Bayes' Theorem.",
    },
    "Search Algorithms": {
      introduction:
        "From Google Maps routing to Rubik's cube solvers and chess engines, Search Algorithms systematically explore state-space graphs to discover valid or minimum-cost paths to a goal.",
      explanation:
        "**Uninformed Search** explores blindly without distance hints: **BFS (Breadth-First Search)** uses a Queue (`deque`) and guarantees shortest paths by step count (O(b^d) memory), while **DFS (Depth-First Search)** uses a Stack/recursion with low memory O(b*m) but can get stuck or return longer paths. **Informed Search** adds a domain heuristic `h(n)` estimating distance to goal: **A* Search (`f(n) = g(n) + h(n)`)** combines exact cost-so-far `g(n)` plus admissible (never overestimating!) heuristic `h(n)` to guarantee optimal shortest paths while visiting vastly fewer nodes than Dijkstra/BFS!",
      concepts: [
        { term: "BFS vs DFS Tradeoffs", detail: "BFS (Queue) guarantees shortest hop path but uses wide memory; DFS (Stack) uses linear memory." },
        { term: "Uniform-Cost / Dijkstra", detail: "Expands lowest cumulative cost g(n) first via a Priority Queue for weighted graphs." },
        { term: "A* Search: f(n) = g(n) + h(n)", detail: "Finds guaranteed optimal weighted paths cleanly when heuristic h(n) is admissible (never overestimates)." },
        { term: "Adversarial Minimax & Alpha-Beta", detail: "Two-player zero-sum game search pruning hopeless branches without losing exact optimality." },
      ],
      syntaxBlocks: [
        `# BFS Shortest Unweighted Path + A* Priority Search Skeleton\nfrom collections import deque\nimport heapq\n\ndef bfs_shortest_path(graph: dict, start: str, goal: str) -> list[str] | None:\n    queue = deque([[start]])\n    visited = {start}\n    while queue:\n        path = queue.popleft()\n        node = path[-1]\n        if node == goal: return path\n        for nxt in graph.get(node, []):\n            if nxt not in visited:\n                visited.add(nxt)\n                queue.append(path + [nxt])\n    return None`,
        `# Weighted A* Search Using heapq Priority Queue\ndef a_star(graph: dict, start: str, goal: str, h):\n    pq = [(h(start), 0, start, [start])] # (f=g+h, g, node, path)\n    best_g = {start: 0}\n    while pq:\n        _f, g, node, path = heapq.heappop(pq)\n        if node == goal: return path, g\n        for nxt, weight in graph.get(node, []):\n            ng = g + weight\n            if ng < best_g.get(nxt, float("inf")):\n                best_g[nxt] = ng\n                heapq.heappush(pq, (ng + h(nxt), ng, nxt, path + [nxt]))\n    return None, float("inf")`,
      ],
      examples:
        "Example 1 — Manhattan Distance Heuristic in Grid Pathfinding:\n`h(p) = abs(p.x - goal.x) + abs(p.y - goal.y)` never overestimates grid moves (no diagonals) -> **100% admissible for optimal A***!\n\nExample 2 — BFS vs A* Explored Nodes:\nOn a 1000x1000 road grid, BFS expands radially across hundreds of thousands of nodes while A* aims directly toward the destination.",
      practicalDemo:
        "Implement BFS and A* pathfinding on a weighted 5-city graph with straight-line heuristic values and compare optimal path cost.",
      realWorldUseCases:
        "GPS turn-by-turn routing, warehouse robot navigation, game NPC pathfinding, and puzzle/planning solvers.",
      summary:
        "Use BFS for unweighted shortest paths, Dijkstra for weighted costs, and A* with admissible heuristics for fast optimal routing.",
    },
    "Machine Learning": {
      introduction:
        "Machine Learning (ML) trains mathematical models to learn predictive patterns from historical examples — generalizing to unseen inputs instead of memorizing training rows.",
      explanation:
        "Learn the three main paradigms: **Supervised Learning** (labeled `(X, y)` pairs: **Regression** predicts continuous numbers like house prices via Linear/Ridge/Random Forest; **Classification** predicts discrete classes like Spam/Pass via Logistic Regression/SVM/XGBoost), **Unsupervised Learning** (unlabeled `X`: **K-Means Clustering** & PCA dimensionality reduction), and **Reinforcement Learning** (agents maximizing cumulative reward via trial-and-error). ALWAYS split data into **Train / Validation / Test** sets and never evaluate accuracy on training rows (**Overfitting**)! Pick metrics carefully: F1/Precision-Recall beats raw Accuracy on imbalanced fraud/disease datasets!",
      concepts: [
        { term: "Supervised vs Unsupervised vs RL", detail: "Labeled predictions (Regression/Classification) vs structure discovery (Clustering/PCA) vs reward policies." },
        { term: "Bias-Variance & Overfitting vs Underfitting", detail: "Underfitting fails training & test; Overfitting memorizes training noise and fails unseen test data." },
        { term: "Train / Val / Test + Cross-Validation", detail: "Hold out an untouched test split; tune hyperparameters with K-Fold cross-validation." },
        { term: "Accuracy Trap vs Precision/Recall/F1", detail: "If 99% transactions are valid, predicting 'Valid' always hits 99% accuracy yet catches 0% fraud — measure F1!" },
      ],
      syntaxBlocks: [
        `# End-to-End Scikit-Learn Classification Workflow (No Data Leakage!)\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import accuracy_score, classification_report\n\n# X = [[hours_studied, quizzes_done], ...], y = [1 (pass) / 0 (fail)]\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=42\n)\n\nmodel = RandomForestClassifier(n_estimators=100, random_state=42)\nmodel.fit(X_train, y_train)\npreds = model.predict(X_test)\nprint("Test Accuracy:", accuracy_score(y_test, preds))\nprint(classification_report(y_test, preds))`,
      ],
      examples:
        "Example 1 — Detecting Overfitting Immediately:\nTrain Accuracy = `99.8%`, Test Accuracy = `61.0%` -> Clear overfitting! Fix with more data, regularization, pruning tree depth (`max_depth=6`), or cross-validation.\n\nExample 2 — Stratification on Rare Labels:\nPassing `stratify=y` keeps exact class percentages inside both Train and Test splits.",
      practicalDemo:
        "Write a scikit-learn pipeline splitting student engagement features into stratified 80/20 train/test, fitting LogisticRegression or RandomForest, and printing Precision/Recall/F1.",
      realWorldUseCases:
        "Credit risk scoring, customer churn prediction, demand forecasting, customer segmentation, and click-through ranking.",
      summary:
        "Isolate an untouched test split, match model & metric (F1 vs RMSE) to the problem, and balance bias vs variance against overfitting.",
    },
    "Data Processing": {
      introduction:
        "In real-world AI projects, 'Garbage In, Garbage Out' rules everything: 70%+ of engineering impact comes from cleaning missing values, encoding categories properly, scaling features, and eliminating **Data Leakage**.",
      explanation:
        "Raw CSV/JSON datasets arrive full of missing values (`NaN`), outliers, duplicate rows, and mixed categorical text (`domain = 'Python'`). Handle numerical missing values via median/mean imputation (`SimpleImputer`) and categories via **One-Hot Encoding** (NOT integer labels `1, 2, 3` for nominal domains like HTML/CSS/SQL, which falsely implies `SQL > CSS > HTML`!). Scale numeric features (`StandardScaler` / `MinMaxScaler`) for distance/gradient models (KNN, SVM, Logistic Regression, Neural Nets). **CRITICAL RULE**: Wrap preprocessing inside `sklearn.pipeline.Pipeline` and call `.fit_transform()` ONLY on `X_train` (`.transform()` ONLY on `X_test`) so test statistics NEVER leak into training!",
      concepts: [
        { term: "Missing Values & Outlier Handling", detail: "Impute numeric gaps safely (median handles outliers better than mean) or drop sparse junk columns." },
        { term: "Feature Encoding (One-Hot vs Ordinal)", detail: "One-Hot encode unordered categories (city, domain); Ordinal-encode ranked tiers (Low < Med < High)." },
        { term: "Feature Scaling (Standard vs MinMax)", detail: "Z-score standardization prevents huge salary numbers (100,000) from drowning age (22) in gradients/KNN." },
        { term: "Preventing Leakage with Pipelines", detail: "Fit scalers/imputers strictly on training folds inside ColumnTransformer + Pipeline." },
      ],
      syntaxBlocks: [
        `# Leak-Free Preprocessing Pipeline with ColumnTransformer (Pandas + Sklearn)\nimport pandas as pd\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\nnum_cols = ["study_hours", "quiz_avg"]\ncat_cols = ["domain"]\n\npreprocessor = ColumnTransformer([\n    ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), num_cols),\n    ("cat", Pipeline([("imp", SimpleImputer(strategy="most_frequent")), ("ohe", OneHotEncoder(handle_unknown="ignore"))]), cat_cols),\n])\n\nclf = Pipeline([("prep", preprocessor), ("model", LogisticRegression())])\n# clf.fit(X_train, y_train)  -> Scales & encodes safely with ZERO test-set leakage!`,
      ],
      examples:
        "Example 1 — Catching Silent Data Leakage:\nScaling the ENTIRE dataset `StandardScaler().fit_transform(X)` *before* `train_test_split` leaks future test mean/variance into training! Always put scalers inside `Pipeline` after splitting!\n\nExample 2 — Unseen Category Crash Prevention:\nSetting `OneHotEncoder(handle_unknown='ignore')` keeps production APIs running smoothly when a new category appears.",
      practicalDemo:
        "Build a Pandas + Scikit-Learn `ColumnTransformer` cleaning missing numeric marks with median + `StandardScaler`, one-hot encoding `course`, and chaining into a classifier.",
      realWorldUseCases:
        "Automated tabular ML pipelines, real-time feature stores, financial ETL sanitization, and Kaggle-grade competitions.",
      summary:
        "Clean missing/dirty data systematically, one-hot encode nominal categories, scale features for distance/gradient models, and guard against leakage with Pipelines.",
    },
    "Neural Networks": {
      introduction:
        "Artificial Neural Networks (ANNs) stack interconnected layers of weighted artificial neurons with non-linear activation functions — learning complex hierarchical patterns directly from raw numbers, pixels, and embeddings via **Backpropagation**.",
      explanation:
        "Each neuron computes a weighted sum plus bias `z = w·x + b`, then applies a **non-linear Activation Function** (`ReLU(z) = max(0, z)` in hidden layers — without non-linearity, 100 stacked linear layers collapse into a single simple linear model!). Output layers pick task-matched activations: `Sigmoid` (binary 0..1 probability), `Softmax` (multi-class probability distribution summing to 1), or Linear (regression). During training, **Forward Pass** predicts output, **Loss Function** (MSE or Cross-Entropy) measures error, **Backpropagation** computes exact gradients via Chain Rule, and **Adam / SGD Optimizer** nudges weights opposite the gradient!",
      concepts: [
        { term: "Neuron Math (z = Wx + b)", detail: "Weights scale input importance; bias shifts activation threshold." },
        { term: "Why Non-Linear Activations (ReLU/GELU)", detail: "ReLU breaks linearity so networks learn curved decision boundaries cleanly without vanishing gradients." },
        { term: "Output & Loss Pairing", detail: "Binary: Sigmoid + BinaryCrossEntropy; Multi-class: Softmax + CrossEntropy; Regression: Linear + MSE." },
        { term: "Backpropagation & Optimizers (Adam/LR)", detail: "Chain rule computes weight gradients; Learning Rate (`lr=1e-3`) scales update step size carefully." },
      ],
      syntaxBlocks: [
        `# Clean PyTorch Multi-Layer Perceptron (MLP) Classifier\nimport torch\nimport torch.nn as nn\n\nclass StudentPassNet(nn.Module):\n    def __init__(self, in_features: int):\n        super().__init__()\n        self.net = nn.Sequential(\n            nn.Linear(in_features, 64),\n            nn.ReLU(),\n            nn.Dropout(0.2),\n            nn.Linear(64, 32),\n            nn.ReLU(),\n            nn.Linear(32, 2) # Raw logits for 2 classes (Pass / Fail)\n        )\n\n    def forward(self, x):\n        return self.net(x)\n\nmodel = StudentPassNet(in_features=4)\ncriterion = nn.CrossEntropyLoss()\noptimizer = torch.optim.Adam(model.parameters(), lr=1e-3)`,
        `# Standard Training Step Loop (Zero Grad -> Forward -> Loss -> Backward -> Step)\noptimizer.zero_grad()\nlogits = model(X_batch)\nloss = criterion(logits, y_batch)\nloss.backward()   # Backpropagation computes all dLoss/dW gradients!\noptimizer.step()  # Updates weights`,
      ],
      examples:
        "Example 1 — Learning Rate Too High vs Too Low:\n`lr = 10.0` explodes weights to `NaN` immediately; `lr = 1e-7` barely moves loss across epochs -> Adam default `1e-3` or `3e-4` works cleanly!\n\nExample 2 — Never Forget `optimizer.zero_grad()`:\nPyTorch *accumulates* gradients across `.backward()` calls; forgetting `zero_grad()` corrupts updates across batches!",
      practicalDemo:
        "Write a 3-layer PyTorch MLP classifier using `nn.Linear`, `nn.ReLU`, `CrossEntropyLoss`, and the 5-step training loop (`zero_grad` -> `backward` -> `step`).",
      realWorldUseCases:
        "Tabular risk prediction, fraud scoring, embedding projection heads, and building blocks for CNNs and Transformers.",
      summary:
        "Neural nets combine linear projections + non-linear ReLU/GELU activations trained iteratively via loss functions, backpropagation, and Adam.",
    },
    "Deep Learning": {
      introduction:
        "Deep Learning scales neural networks across many specialized layers — using **CNNs** for spatial grid vision, **RNNs/Transformers** for sequences, GPU tensor acceleration, and regularization techniques so deep architectures train stably without overfitting.",
      explanation:
        "Training deep networks cleanly relies on three pillars: **Batch Normalization / Layer Normalization** (keeps layer activations centered across depth so gradients stay healthy), **Residual Skip Connections (`x + Layer(x)` in ResNets & Transformers)** (lets gradients flow smoothly across 100+ layers without vanishing!), and **Regularization** (**Dropout**, **Weight Decay**, **Data Augmentation**, and **Early Stopping** when validation loss starts rising!). Rather than training massive models from scratch on 500 samples, leverage **Transfer Learning** by fine-tuning pretrained ImageNet or HuggingFace backbones.",
      concepts: [
        { term: "CNN (Convolutions + Pooling)", detail: "Sliding 3x3 kernels detect edges, textures, and objects translation-invariantly across images." },
        { term: "Transformers & Self-Attention", detail: "Replaced slow sequential RNNs by relating every token to every other token in parallel across sequences." },
        { term: "Residual Skip Connections & Normalization", detail: "`y = F(x) + x` plus BatchNorm/LayerNorm enable stable training across ultra-deep networks." },
        { term: "Regularization & Transfer Learning", detail: "Dropout, Early Stopping, Weight Decay prevent overfitting; fine-tuning pretrained weights slashes data/GPU cost." },
      ],
      syntaxBlocks: [
        `# Transfer Learning + Convolutional Architecture in PyTorch\nimport torch.nn as nn\nfrom torchvision import models\n\n# Fine-tune a Pretrained ResNet-18 for 5 Custom Categories\nmodel = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)\nfor param in model.parameters():\n    param.requires_grad = False   # Freeze early general edge/texture filters\n\nmodel.fc = nn.Linear(model.fc.in_features, 5) # Replace final classifier head!`,
        `# Evaluation Mode & Inference Context (Disables Dropout + Saves Gradient RAM!)\nmodel.eval()\nwith torch.no_grad():\n    preds = model(val_images).argmax(dim=1)`,
      ],
      examples:
        "Example 1 — Forgetting `model.eval()` & `torch.no_grad()`:\nEvaluating with Dropout active gives noisy random predictions AND `no_grad()` skips saving intermediate activations, cutting GPU RAM in half!\n\nExample 2 — Fine-Tuning Payoff:\nFine-tuning pretrained ResNet-18 hits 95%+ accuracy on just 300 labeled images in minutes vs weeks from random weights!",
      practicalDemo:
        "Write a PyTorch Transfer Learning setup loading pretrained ResNet-18, swapping the classification head, plus a `model.eval()` + `torch.no_grad()` validation loop.",
      realWorldUseCases:
        "Medical X-ray classification, autonomous driving perception, speech recognition (Whisper), and foundation LLMs.",
      summary:
        "Stabilize deep networks with skip connections and normalization, regularize with Dropout/Early Stopping, and accelerate results via Transfer Learning.",
    },
    "NLP": {
      introduction:
        "Natural Language Processing (NLP) teaches machines to parse, classify, embed, and generate human text — powering search relevance, sentiment analysis, document retrieval (RAG), and machine translation.",
      explanation:
        "Computers only compute over numbers, so NLP pipelines first turn text into numeric representations via **Tokenization** (splitting sentences into words or **Subword BPE tokens** used by GPT/Llama so rare words like `'unhappiness'` break cleanly into `['un', 'happi', 'ness']`), followed by dense vector **Embeddings** (`all-MiniLM` / `text-embedding-3`) where semantically similar meanings cluster closely by **Cosine Similarity**! Classical bag-of-words / **TF-IDF** remains fast and tough to beat for simple keyword spam/routing, while Transformer models (`HuggingFace transformers`) capture rich bidirectional & contextual grammar (`'bank'` near `'river'` vs `'deposit'`).",
      concepts: [
        { term: "Subword Tokenization (BPE/WordPiece)", detail: "Handles massive vocabularies and unseen typos cleanly without giant vocabulary tables." },
        { term: "TF-IDF vs Dense Semantic Embeddings", detail: "TF-IDF matches weighted exact terms; Embeddings encode meaning so 'car' matches 'automobile' via cosine similarity." },
        { term: "Contextual Transformers & Attention", detail: "Resolves word ambiguity from surrounding sentence context cleanly." },
        { term: "Core NLP Tasks", detail: "Text Classification/Sentiment, Named Entity Recognition (NER), Summarization, and Semantic Search." },
      ],
      syntaxBlocks: [
        `# 1. Fast TF-IDF Text Classification + Cosine Similarity Comparison\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\ndocs = [\n    "Learn Python variables, loops, and functions",\n    "Build REST APIs with Express and Node.js",\n    "Master SQL joins and relational databases"\n]\nvec = TfidfVectorizer(stop_words="english")\nmatrix = vec.fit_transform(docs)\n\nquery_vec = vec.transform(["Python loops tutorial"])\nsims = cosine_similarity(query_vec, matrix)[0]\nprint("Similarity scores:", [round(float(s), 3) for s in sims]) # Highest for Doc 0!`,
        `# 2. Pretrained HuggingFace Transformer Pipeline (2 Lines!)\n# pip install transformers\nfrom transformers import pipeline\nsentiment = pipeline("sentiment-analysis")\nprint(sentiment("The updated VINIX Python syntax lessons are super clear!"))`,
      ],
      examples:
        "Example 1 — Semantic Search Beyond Exact Keywords:\nSearching `'learn backend web servers'` matches `'Build REST APIs with Express and Node.js'` using dense vector embeddings even though zero words overlap identically!\n\nExample 2 — Don't Strip Stopwords Blindly for Sentiment:\nRemoving `'not'` from `'I did NOT like it'` flips sentiment from Negative to Positive!",
      practicalDemo:
        "Build a Python document search mini-engine using `TfidfVectorizer` and `cosine_similarity` ranking top matching course descriptions for any query.",
      realWorldUseCases:
        "Semantic knowledge-base search, customer ticket auto-routing, multilingual translation, and RAG chunk retrieval.",
      summary:
        "Tokenize text cleanly, pick TF-IDF for fast lexical search or dense embeddings/Transformers for semantic meaning, and measure similarity via cosine.",
    },
    "Generative AI": {
      introduction:
        "Generative AI creates original text, code, structured JSON, images, and audio using **Large Language Models (LLMs)** and Diffusion architectures — transforming static software into intelligent reasoning, coding, and **RAG** assistants.",
      explanation:
        "LLMs predict next tokens probabilistically inside a bounded **Context Window**, governed by sampling parameters (`temperature = 0` for deterministic extraction/coding vs `0.7+` for creative writing) and **System Prompts** setting persona/constraints. Because LLMs are frozen at training cutoff and can **hallucinate** confident-sounding falsehoods on private data, **RAG (Retrieval-Augmented Generation)** retrieves authoritative chunks from a **Vector Database** at runtime and grounds the prompt cleanly (`Answer ONLY from provided context; say 'I don't know' otherwise`). Combine **Structured JSON Outputs / Function Calling** so LLMs invoke safe backend APIs reliably.",
      concepts: [
        { term: "Tokens, Context Window & Temperature", detail: "Prompt + response share context limit; low temperature (0-0.2) boosts factual precision." },
        { term: "Prompt Engineering & Few-Shot Examples", detail: "Role instruction + clear constraints + 2 input/output examples dramatically stabilize LLM formatting." },
        { term: "RAG (Retrieval-Augmented Generation)", detail: "Embed Query -> Retrieve Top-K private chunks -> Inject into LLM prompt to eliminate hallucinations." },
        { term: "Tool / Function Calling & Structured Output", detail: "LLMs emit strict JSON schemas to query DBs, check weather, or trigger validated workflows safely." },
      ],
      syntaxBlocks: [
        `# Grounded RAG Prompt Construction + Cosine Vector Search Flow\nimport numpy as np\n\ndef cosine_sim(a, b) -> float:\n    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))\n\ndef build_rag_prompt(question: str, retrieved_chunks: list[str]) -> str:\n    context = "\\n---\\n".join(retrieved_chunks)\n    return f\"\"\"System: Answer strictly using ONLY the verified context below. If missing, reply "Not found in course notes."\n\nContext:\n{context}\n\nStudent Question: {question}\nAnswer:\"\"\"`,
        `# Structured LLM API Request Pattern (OpenAI / Gemini SDK style)\n# temperature=0.1 ensures deterministic JSON & accurate technical explanations\npayload = {\n    "model": "gemini-2.5-flash",\n    "temperature": 0.1,\n    "system_instruction": "You are a concise coding tutor. Cite exact code examples.",\n    "user_prompt": "Explain why SQL uses IS NULL instead of = NULL."\n}`,
      ],
      examples:
        "Example 1 — Mitigating Hallucination with RAG:\nAsking an ungrounded LLM 'What is our internal refund code?' causes guessing. Retrieving the exact Refund Policy doc into the prompt yields 100% cited accuracy!\n\nExample 2 — Few-Shot JSON Extraction:\nProviding 1 sample `{ 'topic': 'Loops', 'difficulty': 'Easy' }` ensures consistent machine-parseable output.",
      practicalDemo:
        "Write a Python RAG helper that retrieves top-2 matching course chunks by vector similarity and constructs a strictly grounded System+Context prompt.",
      realWorldUseCases:
        "Customer support chatbots grounded in docs, IDE AI coding agents, automated document summarization, and SQL copilots.",
      summary:
        "Ground LLMs on private facts using RAG vector retrieval, keep temperature low for factual tasks, and enforce strict JSON schemas for tools.",
    },
    "Computer Vision": {
      introduction:
        "Computer Vision (CV) enables software to interpret pixels from cameras, medical scans, and documents — spanning classical OpenCV filtering to modern Deep Learning Classification, **Object Detection (YOLO)**, **OCR**, and **Segmentation**.",
      explanation:
        "Digital images are 3D NumPy arrays of shape `(Height, Width, Channels)` (careful: OpenCV reads images in **BGR** channel order whereas Matplotlib/PIL/PyTorch expect **RGB** — always convert via `cv2.cvtColor(img, cv2.COLOR_BGR2RGB)`!). Know the task distinctions: **Classification** labels the whole image (`'Cat'`), **Object Detection** locates multiple objects with `[x1, y1, x2, y2]` **bounding boxes + labels** (measured via **IoU & mAP**), and **Semantic/Instance Segmentation** masks exact object shapes pixel-by-pixel.",
      concepts: [
        { term: "Image Tensor Geometry (H x W x 3)", detail: "Pixels typically store uint8 0..255; normalize to 0.0..1.0 float before feeding neural networks." },
        { term: "BGR vs RGB Channel Gotcha", detail: "OpenCV uses BGR natively — convert to RGB before plotting or passing to pretrained PyTorch/YOLO models!" },
        { term: "Classification vs Detection vs Segmentation", detail: "Single label vs bounding boxes ([x1,y1,x2,y2] evaluated by IoU/mAP) vs pixel-level masks." },
        { term: "Preprocessing & Data Augmentation", detail: "Resize cleanly, normalize RGB mean/std, and augment (flips, crops, jitter) to generalize lighting changes." },
      ],
      syntaxBlocks: [
        `# OpenCV Image Loading, BGR->RGB Conversion, Resize & Edge Detection\nimport cv2\n\nimg_bgr = cv2.imread("student_id.jpg")\nif img_bgr is not None:\n    img_rgb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)\n    resized = cv2.resize(img_rgb, (224, 224))\n    gray = cv2.cvtColor(resized, cv2.COLOR_RGB2GRAY)\n    edges = cv2.Canny(gray, threshold1=80, threshold2=180)\n    print("Processed shape:", resized.shape, "| Edge shape:", edges.shape)`,
        `# Bounding Box IoU (Intersection over Union) Detector Metric\ndef compute_iou(box_a: list[float], box_b: list[float]) -> float:\n    ix1, iy1 = max(box_a[0], box_b[0]), max(box_a[1], box_b[1])\n    ix2, iy2 = min(box_a[2], box_b[2]), min(box_a[3], box_b[3])\n    inter = max(0.0, ix2 - ix1) * max(0.0, iy2 - iy1)\n    area_a = (box_a[2] - box_a[0]) * (box_a[3] - box_a[1])\n    area_b = (box_b[2] - box_b[0]) * (box_b[3] - box_b[1])\n    return inter / (area_a + area_b - inter + 1e-9)`,
      ],
      examples:
        "Example 1 — Color Inversion Bug from OpenCV BGR:\nPassing raw `cv2.imread()` into a RGB-trained model turns red stop signs blue, wrecking accuracy!\n\nExample 2 — Interpreting Detection IoU:\n`IoU >= 0.5` is the standard threshold counting a predicted bounding box as a True Positive match.",
      practicalDemo:
        "Write Python functions converting BGR->RGB, normalizing an image tensor to `[0, 1]`, and computing exact `IoU` between predicted and ground-truth bounding boxes.",
      realWorldUseCases:
        "Automated ID/invoice OCR, factory defect inspection, license-plate ANPR, retail self-checkout, and medical tumor segmentation.",
      summary:
        "Mind BGR vs RGB conversion, normalize pixel tensors cleanly, choose Classification/Detection/Segmentation by task, and evaluate boxes via IoU.",
    },
    "AI Tools": {
      introduction:
        "Modern AI engineers ship rapidly by composing ecosystem tools instead of reinventing wheels — leveraging **Hugging Face Hub**, **LangChain/LlamaIndex** orchestration, **Vector Databases**, and fast API serving via **FastAPI** plus **Evaluation harnesses**.",
      explanation:
        "Use **Jupyter Notebooks / Google Colab** for fast exploration, then move clean modular Python code into **FastAPI** endpoints exposing ML/LLM inference over HTTP JSON (`pydantic` schema validation out of the box!). Pair **Chroma / pgvector / Pinecone** for fast semantic embedding search, **Hugging Face `transformers` & `datasets`** for thousands of open-weight models, and track experiments & LLM accuracy rigorously with **Evaluation suites** (checking latency, token cost, faithfulness, and JSON schema validity).",
      concepts: [
        { term: "Hugging Face Hub & Transformers", detail: "Instant access to open pretrained text, vision, and embedding models with reproducible pipelines." },
        { term: "Vector Databases (pgvector, Chroma, Pinecone)", detail: "Index dense vectors via HNSW for millisecond nearest-neighbor similarity retrieval." },
        { term: "FastAPI Model Serving", detail: "Async Python APIs with automatic Pydantic validation and /docs Swagger UI for production inference." },
        { term: "LLM Evals & Observability", detail: "Continuously measure hallucination rate, latency, p95 cost, and accuracy before shipping prompt tweaks." },
      ],
      syntaxBlocks: [
        `# Serving an AI Prediction / Embedding Endpoint Cleanly with FastAPI\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI(title="VINIX AI Service")\n\nclass QueryRequest(BaseModel):\n    question: str\n    top_k: int = 3\n\n@app.post("/api/ask")\ndef answer_question(req: QueryRequest):\n    # Load singleton model once at startup (NOT inside route!)\n    return {"question": req.question, "top_k": req.top_k, "status": "ok"}`,
        `# Guarding Model Startup Memory (Load Once via Lifespan/Module Level!)\n# BAD:  def predict(): model = load_model("huge.pt")  -> Re-loads 2GB per request!\n# GOOD: model = load_model("huge.pt") once at boot, reuse across all requests!`,
      ],
      examples:
        "Example 1 — pgvector Inside Existing PostgreSQL:\nInstead of managing a separate vector DB infrastructure, `CREATE EXTENSION vector;` lets PostgreSQL store user auth AND semantic course embeddings side by side!\n\nExample 2 — Preventing Prompt Regression:\nRunning a 30-question eval dataset after every prompt edit ensures fixing one edge case didn't break 5 existing answers.",
      practicalDemo:
        "Write a FastAPI inference service schema validating inputs with Pydantic, caching a singleton model at boot, and returning structured predictions + latency.",
      realWorldUseCases:
        "Production LLM API gateways, enterprise document search engines, automated QA grading bots, and MLOps model registries.",
      summary:
        "Compose Hugging Face models, Vector DBs, singleton-loaded FastAPI servers, and automated eval suites to ship reliable AI products.",
    },
    "Mini Project: AI Chatbot Application": {
      introduction:
        "Integrate NLP embeddings, cosine similarity retrieval (RAG), prompt safety/grounding, conversation memory, and API serving into an end-to-end VINIX AI Tutor Chatbot Application.",
      explanation:
        "A production-grade AI Chatbot keeps three clean layers: (1) a Knowledge Retriever matching the student's question against indexed lesson chunks via TF-IDF/embedding cosine similarity, (2) bounded multi-turn Conversation History tracking only the recent N messages (plus strict System Prompt grounding), and (3) clean Fallback responses + citation links whenever retrieval confidence drops below a minimum similarity threshold (`score < 0.15`), preventing made-up answers!",
      concepts: [
        { term: "Threshold-Gated RAG Retrieval", detail: "Retrieve top matching lesson chunks and decline safely when confidence is below threshold." },
        { term: "Bounded Multi-Turn Memory", detail: "Maintain sliding window of last 4-6 conversation turns so context windows never overflow." },
        { term: "Citation & Grounded System Prompt", detail: "Instruct LLM to quote exact retrieved course snippets rather than fabricating syntax." },
        { term: "Clean Modular Chatbot Class", detail: "Isolate knowledge indexing, retrieval, prompt building, and API route cleanly." },
      ],
      syntaxBlocks: [
        `# ai_chatbot.py — Complete Grounded RAG Chatbot Core\nfrom collections import deque\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.metrics.pairwise import cosine_similarity\n\nclass VinixTutorBot:\n    def __init__(self, knowledge_docs: list[dict], max_history: int = 4):\n        self.docs = knowledge_docs\n        self.history = deque(maxlen=max_history)\n        self.vec = TfidfVectorizer(stop_words="english")\n        self.matrix = self.vec.fit_transform([d["content"] for d in knowledge_docs])\n\n    def retrieve(self, query: str, min_score: float = 0.12) -> list[dict]:\n        q_vec = self.vec.transform([query])\n        scores = cosine_similarity(q_vec, self.matrix)[0]\n        ranked = sorted(enumerate(scores), key=lambda x: x[1], reverse=True)\n        return [self.docs[i] for i, s in ranked[:2] if s >= min_score]\n\n    def reply(self, user_msg: str) -> dict:\n        hits = self.retrieve(user_msg)\n        if not hits:\n            ans = "I could not find an exact course reference for that yet. Try asking about HTML, Python, SQL, or ML!"\n        else:\n            ans = f"Based on [{hits[0]['topic']}]: {hits[0]['content']}"\n        self.history.append({"user": user_msg, "bot": ans})\n        return {"answer": ans, "sources": [h["topic"] for h in hits]}`,
      ],
      examples:
        "Example 1 — Complete Query -> Grounded Reply + History Flow:\n`bot.reply('How do Python generators save RAM?')` retrieves top matching `Advanced Python` chunk, returns exact cited guidance, and pushes the turn onto `deque(maxlen=4)`; asking off-topic weather safely triggers the calibrated fallback!",
      practicalDemo:
        "Extend `VinixTutorBot` with a FastAPI `POST /chat` endpoint + multi-turn history formatting for LLM prompt injection and submit in the Practical Lab.",
      realWorldUseCases:
        "24/7 EdTech teaching assistants, SaaS documentation copilots, HR policy bots, and AI customer support agents.",
      summary:
        "Congratulations on completing Artificial Intelligence (AI)! Submit your AI Chatbot lab and pass the module and final exams for your credential.",
    },
  },
};
