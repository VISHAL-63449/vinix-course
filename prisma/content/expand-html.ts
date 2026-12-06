import type { RichTopicContent } from "./web-frontend";

export const EXPAND_HTML_MODULES: {
  title: string;
  description: string;
  topics: { title: string; subtopics: string }[];
}[] = [
  {
    title: "Module 1: HTML5 Foundations, Metadata, Text & Media",
    description:
      "Browser parsing, DOCTYPE document anatomy, head metadata & resource hints, global attributes, text semantics, hyperlinks, responsive images, audio/video tracks, script loading, and W3C validation across 20 practical chapters.",
    topics: [
      {
        title: "Introduction",
        subtopics: "What is HTML?, Browser Parsing, HTML5 Evolution, Tags vs Elements",
      },
      {
        title: "HTML Document Structure",
        subtopics: "DOCTYPE, html lang, head Metadata, Viewport, Title, Body",
      },
      {
        title: "Head Metadata, Favicons & Resource Hints",
        subtopics: "meta author/robots/theme-color, base href, favicon & apple-touch-icon, preconnect & dns-prefetch",
      },
      {
        title: "Basic Elements",
        subtopics: "Headings h1-h6, Paragraphs, Line Breaks, hr, Block vs Inline",
      },
      {
        title: "Global Attributes & Event Hooks",
        subtopics: "id, class, title, hidden, tabindex, dir, lang, spellcheck, contenteditable",
      },
      {
        title: "Text Formatting",
        subtopics: "strong vs b, em vs i, mark, small, sub, sup, code, pre",
      },
      {
        title: "Quotations, Citations & Abbreviations",
        subtopics: "blockquote cite, inline q, cite element, abbr title, dfn, address",
      },
      {
        title: "Code, Preformatted Text & Keyboard Input",
        subtopics: "pre & code whitespace preservation, kbd shortcuts, samp output, var math variables",
      },
      {
        title: "Edits, Ruby Annotations & Bidirectional Text",
        subtopics: "del & ins datetime/cite, s vs del, bdi isolation, bdo dir, wbr, ruby/rt/rp",
      },
      {
        title: "Hyperlinks and Navigation",
        subtopics: "Anchor href, Relative vs Absolute URLs, target=_blank, noopener, Anchor IDs",
      },
      {
        title: "Download Links, Mailto, Tel & URL Fragments",
        subtopics: "download filename, mailto subject/body, tel & sms URIs, Text Fragments #:~:text=",
      },
      {
        title: "Images and Media Elements",
        subtopics: "img alt & width/height, figure & figcaption, picture srcset, audio & video",
      },
      {
        title: "Responsive Images: srcset, sizes & Art Direction",
        subtopics: "DPR 1x/2x vs Width Descriptors 400w/800w, sizes Media Conditions, picture AVIF/WebP",
      },
      {
        title: "Image Performance: Lazy Loading, Decoding & CLS",
        subtopics: "loading=lazy vs eager, fetchpriority=high, decoding=async, width/height CLS prevention",
      },
      {
        title: "Audio Elements, Codecs & Playback Controls",
        subtopics: "audio controls, preload=none/metadata/auto, MP3/Opus/AAC fallback sources, controlsList",
      },
      {
        title: "Video Elements, Posters, Captions & Subtitles",
        subtopics: "video poster, playsinline, muted autoplay rules, WebVTT track captions & chapters",
      },
      {
        title: "Image Maps & Interactive Hotspots",
        subtopics: "map & usemap, area rect/circle/poly coords, alt accessibility, SVG overlay alternatives",
      },
      {
        title: "Script Loading: Async, Defer & Module Scripts",
        subtopics: "Parser-blocking scripts, async vs defer execution order, type=module, nomodule, importmap",
      },
      {
        title: "External Stylesheets, Print CSS & Critical Links",
        subtopics: "link rel=stylesheet, media=print queries, alternate stylesheets, inline critical style",
      },
      {
        title: "HTML Comments, Debugging & W3C Validation",
        subtopics: "DevTools DOM vs View Source, W3C Nu HTML Checker, parser error-recovery pitfalls",
      },
    ],
  },
  {
    title: "Module 2: Lists, Tables, Interactive Forms & Semantics",
    description:
      "Ordered/unordered/menu lists, accessible complex tables, specialized HTML5 form controls, autofill tokens, multipart uploads, Constraint Validation API, semantic landmarks, details/dialog/popover APIs across 20 chapters.",
    topics: [
      {
        title: "HTML Lists",
        subtopics: "Ordered Lists ol, Unordered Lists ul, Nested Menus, Description Lists dl/dt/dd",
      },
      {
        title: "Custom List Counters, Start & Reversed Lists",
        subtopics: "ol start, reversed countdowns, type=a/A/i/I/1, li value overrides, menu toolbar",
      },
      {
        title: "Navigation Menus & Breadcrumb Lists",
        subtopics: "nav > ul > li semantics, aria-current=page, breadcrumb ol chains, skip-to-content links",
      },
      {
        title: "HTML Tables",
        subtopics: "thead tbody tfoot, th scope, colspan & rowspan, caption",
      },
      {
        title: "Accessible Complex Tables: Colgroup, Scope & Headers",
        subtopics: "colgroup & col styling, scope=colgroup/rowgroup, headers & id cell mapping",
      },
      {
        title: "Responsive & Financial Data Tables",
        subtopics: "Scrollable region tabindex=0, numeric alignment, tfoot totals, empty-cell clarity",
      },
      {
        title: "Forms Part 1: Inputs & Labels",
        subtopics: "form action/method, input types, Explicit label for, radio & checkbox groups",
      },
      {
        title: "Specialized HTML5 Input Types: Date, Color, Range & File",
        subtopics: "date/datetime-local/month/week, color picker, range step/tickmarks, file accept & capture",
      },
      {
        title: "Search, Tel, URL, Number & Mobile Virtual Keyboards",
        subtopics: "inputmode numeric/decimal/tel/email, enterkeyhint search/send, mobile UX quirks",
      },
      {
        title: "Forms Part 2: Select, Textarea & Fieldsets",
        subtopics: "select optgroup, textarea, datalist, fieldset & legend, button types",
      },
      {
        title: "Autocomplete, Autofill & Browser Password Managers",
        subtopics: "autocomplete tokens, given-name/street-address/cc-number, one-time-code, password rules",
      },
      {
        title: "File Uploads, Multipart Encoding & Form Attributes",
        subtopics: "enctype multipart/form-data vs urlencoded, formaction, formmethod, external form=id",
      },
      {
        title: "HTML5 Form Validation",
        subtopics: "required, pattern regex, min/max/minlength, step, novalidate & UX",
      },
      {
        title: "Custom Validation UX & Constraint Validation API",
        subtopics: "setCustomValidity(), checkValidity(), reportValidity(), ValidityState, aria-describedby",
      },
      {
        title: "Semantic HTML",
        subtopics: "header, nav, main, section, article, aside, footer, time",
      },
      {
        title: "Document Outlines: Article vs Section vs Div",
        subtopics: "Syndication test for article, heading-led section, pragmatic div containers",
      },
      {
        title: "Time, Data, Figure & Editorial Semantics",
        subtopics: "time datetime ISO-8601, machine-readable data value, figure for code/charts, hgroup",
      },
      {
        title: "Interactive Disclosure: Details, Summary & Accordion Patterns",
        subtopics: "details open, exclusive accordion name attribute, summary marker, zero-JS FAQ",
      },
      {
        title: "Native Modals & Popovers: Dialog & Popover API",
        subtopics: "dialog showModal() vs show(), ::backdrop, method=dialog, popover=auto/manual, popovertarget",
      },
      {
        title: "Search Landmarks & Multi-Region Page Architecture",
        subtopics: "search landmark element, scoped header/footer inside article, landmark hierarchy",
      },
    ],
  },
  {
    title: "Module 3: Advanced HTML5, Graphics, A11y, SEO & Capstone",
    description:
      "Iframe sandboxing, HTML entities & XSS escaping, Web Components & Declarative Shadow DOM, JSON-LD schema, SVG sprites, high-DPI Canvas, ARIA widgets, social SEO, PWA manifests, HTML emails, SRI security, and Portfolio capstone across 20 chapters.",
    topics: [
      {
        title: "Iframes, Entities & Embeds",
        subtopics: "iframe sandbox & loading=lazy, HTML Entities, UTF-8 Character Encoding",
      },
      {
        title: "Iframe Security: Sandbox, Allow & CSP Integration",
        subtopics: "sandbox allow-scripts/allow-same-origin, Permissions Policy allow, srcdoc, referrerpolicy",
      },
      {
        title: "HTML Entities, Unicode & Character Escaping",
        subtopics: "Reserved &lt; &gt; &amp;, named vs numeric entities, &nbsp; &mdash;, XSS output encoding",
      },
      {
        title: "HTML5 APIs & Data Attributes",
        subtopics: "data-* Attributes, details & summary, dialog Modal, progress & meter",
      },
      {
        title: "Web Components: Template, Slot & Shadow DOM Markup",
        subtopics: "Inert template tag, default & named slots, Declarative Shadow DOM shadowrootmode",
      },
      {
        title: "Microdata, JSON-LD & Structured Schema Markup",
        subtopics: "application/ld+json Schema.org Article/Product/FAQ, itemscope/itemprop microdata",
      },
      {
        title: "SVG and Canvas Basics",
        subtopics: "Inline Vector SVG viewBox/path, HTML5 Canvas 2D Context, Choosing SVG vs Canvas",
      },
      {
        title: "Inline SVG Mastery: Paths, Symbols & Icon Sprites",
        subtopics: "defs, symbol & use sprites, preserveAspectRatio, currentColor styling, SVG title a11y",
      },
      {
        title: "HTML5 Canvas: Drawing Shapes, Text & High-DPI Scaling",
        subtopics: "2D paths/arcs/gradients, devicePixelRatio Retina scaling, toDataURL, fallback DOM",
      },
      {
        title: "Web Accessibility (A11y)",
        subtopics: "WCAG Alt Text, Keyboard Navigation, Tabindex, ARIA Roles & Live Regions",
      },
      {
        title: "ARIA Landmarks, States & Dynamic Widget Patterns",
        subtopics: "aria-expanded, aria-controls, aria-selected, tablist/tab/tabpanel, First Rule of ARIA",
      },
      {
        title: "Accessible Forms, Focus Management & Screen Readers",
        subtopics: "aria-invalid, aria-errormessage, aria-live polite/assertive, inert background lock",
      },
      {
        title: "Technical SEO Basics",
        subtopics: "Meta Description, Canonical Links, Open Graph Tags, Heading Structure",
      },
      {
        title: "Social Sharing: Open Graph, Twitter Cards & Canonical URLs",
        subtopics: "og:title/image/url, twitter:card summary_large_image, rel=canonical, hreflang",
      },
      {
        title: "Web App Manifest, PWA Meta Tags & Mobile Icons",
        subtopics: "link rel=manifest, manifest.webmanifest icons/display, theme-color, apple-touch-icon",
      },
      {
        title: "HTML Email Markup: Tables, Inline Styles & Client Quirks",
        subtopics: "Layout tables role=presentation, inline CSS, MSO conditional comments, hidden preheader",
      },
      {
        title: "HTML Performance: Preload, Prefetch & Critical Rendering Path",
        subtopics: "DOM vs CSSOM render-blocking, link rel=preload/prefetch/modulepreload, fetchpriority",
      },
      {
        title: "Security Hygiene in HTML: Subresource Integrity & Rel Tokens",
        subtopics: "SRI integrity=sha384, crossorigin=anonymous, rel=noopener noreferrer, referrer policies",
      },
      {
        title: "HTML5 Living Standard Audits & Production Checklists",
        subtopics: "Lighthouse A11y & SEO audits, heading outline check, alt/label/landmark verification",
      },
      {
        title: "Mini Project: Personal Portfolio Website",
        subtopics: "Multi-Section Semantic Portfolio, Skills Table, Project Cards & Form",
      },
    ],
  },
];

export const EXPAND_HTML_CONTENT: Record<string, RichTopicContent> = {
  "Head Metadata, Favicons & Resource Hints": {
    introduction:
      "While users interact with elements inside `<body>`, browsers, search crawlers, and operating systems make critical rendering, caching, and security decisions based on what sits inside `<head>`. Beyond `<meta charset>` and `<meta name=\"viewport\">`, production `<head>` blocks declare page descriptions, crawler directives, favicons across desktop and mobile home screens, base URL resolution rules, and network resource hints that shave hundreds of milliseconds off first paint.\n\nA poorly configured `<head>` forces browsers to discover fonts, API origins, and brand icons too late in the waterfall, causing flash of unstyled text (FOUT), missing browser tab icons, or accidental indexing of staging environments. Mastering head metadata turns an ordinary HTML skeleton into a fast, production-hardened entry point.",
    explanation:
      "### How It Works\nThe `<head>` parser executes synchronously as soon as HTML bytes arrive. Every `<meta>`, `<link>`, and `<base>` element gives the browser early instructions before it even touches the visible layout:\n- **Document & Crawler Metadata:** `<meta name=\"description\">` supplies search result snippets, `<meta name=\"robots\" content=\"noindex, nofollow\">` instructs search engines not to index private or staging pages, and `<meta name=\"theme-color\" content=\"#0f172a\">` tints mobile browser address bars.\n- **Favicon & Touch Icon Suite:** Modern browsers use SVG or PNG `<link rel=\"icon\">` links, while iOS Safari reads `<link rel=\"apple-touch-icon\" sizes=\"180x180\">` when users pin a site to their home screen.\n- **Base URL (`<base>`):** Sets the root URL and default target for all relative URLs on the page (for example `<base href=\"https://cdn.example.com/docs/\">`).\n- **Resource Hints:** `<link rel=\"dns-prefetch\">` resolves DNS early, `<link rel=\"preconnect\">` completes DNS + TCP + TLS handshakes ahead of time for third-party font/API hosts, and `<link rel=\"preload\">` fetches critical above-the-fold fonts or hero images immediately.\n\n### Key Rules & Patterns\n- **Order `<head>` by Priority:** Place `<meta charset=\"UTF-8\">` and `<meta name=\"viewport\">` first, followed by `<title>`, preconnect hints, critical CSS, and deferred scripts.\n- **Include `crossorigin` on Font Preconnects:** Font requests use CORS anonymous mode, so `<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>` is required for the browser to reuse that connection.\n- **Use `noindex` Intentionally:** Never ship `<meta name=\"robots\" content=\"noindex\">` to production landing pages—keep it isolated to staging builds or admin/login routes.\n\n### Common Mistakes & Fixes\n- **Using only a 16x16 `.ico` favicon:** Looks blurry on Retina displays and dark browser tabs. Fix by supplying an SVG icon (`type=\"image/svg+xml\"`) alongside a 32x32 PNG and 180x180 Apple touch icon.\n- **Overusing `preload` for non-critical assets:** Preloading dozens of images steals bandwidth from CSS and fonts. Fix by preloading only 1-2 above-the-fold critical resources.\n- **Forgetting `<base>` side effects:** A `<base>` tag alters every relative `href` and `src`, including `#anchor` links. Fix by avoiding `<base>` unless hosting static sub-path snapshots intentionally.",
    concepts: [
      {
        term: "Crawler Directives (<meta name='robots'>)",
        detail: "Controls how search engines index pages and follow outbound links using values such as index, noindex, follow, and nofollow.",
      },
      {
        term: "Resource Hints (preconnect & dns-prefetch)",
        detail: "Early networking hints inside <head> that warm up DNS lookups and TLS sockets to external CDNs or font servers before the browser discovers asset URLs in CSS.",
      },
      {
        term: "Multi-Platform Favicons",
        detail: "A coordinated set of <link rel='icon'> (SVG/PNG) and <link rel='apple-touch-icon'> declarations ensuring crisp tab, bookmark, and home-screen icons across OS themes.",
      },
      {
        term: "Theme Color Meta",
        detail: "A metadata tag (<meta name='theme-color'>) that supports media queries like prefers-color-scheme to style mobile browser chrome in light or dark mode.",
      },
      {
        term: "<base> Element",
        detail: "A singleton <head> element that rewrites the base resolution path for every relative URL in the document; at most one <base> may exist per page.",
      },
    ],
    syntaxBlocks: [
      `<!-- Production Head Metadata, Favicons & Resource Hints -->\n<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Pricing | VINIX Cloud</title>\n  <meta name="description" content="Transparent monthly plans for engineering teams.">\n  <meta name="author" content="VINIX Engineering">\n  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">\n  <meta name="theme-color" content="#0f172a" media="(prefers-color-scheme: dark)">\n\n  <!-- Favicons across browsers and iOS -->\n  <link rel="icon" href="/favicon.svg" type="image/svg+xml">\n  <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">\n  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">\n\n  <!-- Early connection warmup to CDN & Fonts -->\n  <link rel="dns-prefetch" href="https://cdn.vinix.edu">\n  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  <link rel="stylesheet" href="/styles/app.css">\n</head>\n<body>\n  <h1>Transparent Pricing</h1>\n</body>\n</html>`,
      `<!-- Blocking Search Indexing on Staging / Internal Admin Pages -->\n<head>\n  <meta charset="UTF-8">\n  <meta name="robots" content="noindex, nofollow">\n  <title>Staging Preview — Internal Only</title>\n</head>`,
    ],
    examples:
      "Example 1 — Adaptive Dark/Light Browser Toolbar:\n<meta name=\"theme-color\" content=\"#111827\" media=\"(prefers-color-scheme: dark)\">\n// Output: Mobile Safari and Chrome Android tint the top URL bar dark slate when OS dark mode is active.\n\nExample 2 — Preconnecting to Google Fonts:\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n// Output: In DevTools Network waterfall, DNS + TLS handshake finishes before CSS requests the .woff2 font file.",
    practicalDemo:
      "1. Create `head-audit.html` and populate `<head>` with charset, viewport, description, light/dark `theme-color`, SVG/PNG favicons, and a `preconnect` link.\n2. Open Chrome DevTools -> Network tab and throttle to Fast 3G, then reload to observe when `preconnect` and icon requests fire.\n3. Inspect the Application -> Manifest / Icons or Elements panel to confirm the browser picks up the SVG or 32x32 PNG favicon.\n4. Add `<meta name=\"robots\" content=\"noindex, nofollow\">` and verify via `document.querySelector('meta[name=\"robots\"]').content` in Console.",
    realWorldUseCases:
      "SaaS web apps, documentation hubs, and e-commerce storefronts configure `<head>` templates in Next.js, Astro, or Django to preconnect to payment/CDN domains, adapt browser chrome to dark mode, and protect private dashboards from Google indexing.",
    summary:
      "A well-structured `<head>` combines crawler directives, crisp SVG/PNG/Apple favicons, adaptive theme-color metadata, and targeted `preconnect` hints placed after charset and viewport declarations.",
  },
  "Global Attributes & Event Hooks": {
    introduction:
      "While attributes like `href` belong exclusively to anchors and `src` belongs to media elements, HTML5 defines a shared suite of **global attributes** that can be placed on virtually any HTML element in `<body>`. Attributes such as `id`, `class`, `title`, `hidden`, `tabindex`, `dir`, `lang`, `spellcheck`, and `contenteditable` give developers consistent hooks for styling, scripting, keyboard focus, localization, and inline editing.\n\nUnderstanding global attributes prevents unnecessary wrapper `<div>` clutter and reduces fragile JavaScript workarounds. Knowing the subtle distinction between `hidden`, `hidden=\"until-found\"`, and CSS `display: none`, or how `tabindex=\"0\"` differs from `tabindex=\"-1\"`, directly elevates the accessibility and maintainability of modern interfaces.",
    explanation:
      "### How It Works\nGlobal attributes attach universal behavior directly to any DOM element:\n- **Identity & Styling Hooks (`id`, `class`):** `id` uniquely identifies one element per document (usable as `#anchor` URL targets, CSS hooks, and `label for` bindings), whereas `class` assigns space-separated reusable styling or JS hooks.\n- **Visibility (`hidden`):** The boolean `hidden` attribute tells the browser not to render the element or announce it to screen readers (`display: none` semantics). HTML5 also supports `hidden=\"until-found\"`, allowing browser Find-in-Page (`Ctrl+F`) to expand collapsed sections automatically.\n- **Editing & Language (`contenteditable`, `spellcheck`, `lang`, `dir`):** `contenteditable=\"true\"` turns any element into a rich text editor; `spellcheck=\"false\"` disables red underlines on code/username fields; `dir=\"rtl\"` or `dir=\"auto\"` sets text directionality.\n- **Focus & Tooltips (`tabindex`, `title`):** `tabindex=\"0\"` inserts a non-interactive element into natural Tab order, while `tabindex=\"-1\"` allows programmatic `.focus()` without polluting Tab navigation.\n\n### Key Rules & Patterns\n- **Never Duplicate `id` Values:** Duplicate IDs break `#fragment` scrolling, `<label for>` associations, and `aria-labelledby` references.\n- **Prefer `tabindex=\"0\"` or `-1` Over Positive Values:** Positive `tabindex=\"1\"` hijacks natural DOM tab order and creates disorienting keyboard traps.\n- **Use `dir=\"auto\"` for User-Generated Text:** When displaying comments or usernames that mix English (LTR) and Arabic/Hebrew (RTL), `dir=\"auto\"` lets the browser detect direction from the first strong character.\n\n### Common Mistakes & Fixes\n- **Using `title` for critical instructions:** Hover tooltips never appear on touchscreens or keyboard focus. Fix by placing essential hints in visible text or `aria-describedby`.\n- **Relying on `tabindex=\"0\"` on a `<div>` instead of `<button>`:** A focusable `<div>` still lacks Enter/Space activation and button semantics. Fix by using native `<button>` or `<a href>`.\n- **Forgetting `spellcheck=\"false\"` on code inputs:** Browsers underline API keys or SQL snippets in red. Fix by adding `spellcheck=\"false\"` on code-entry fields.",
    concepts: [
      {
        term: "id vs. class",
        detail: "id must be unique across the entire document and serves fragment links, label bindings, and ARIA references; class is repeatable and groups elements for CSS styling.",
      },
      {
        term: "hidden & hidden='until-found'",
        detail: "Native HTML visibility attributes that hide inactive panels from layout and assistive tech; until-found reveals content automatically when matched by browser search.",
      },
      {
        term: "tabindex (0 vs. -1)",
        detail: "Controls keyboard focusability: 0 adds an element to sequential Tab order, while -1 makes it focusable only via element.focus() in JavaScript.",
      },
      {
        term: "contenteditable & spellcheck",
        detail: "Global attributes enabling in-browser rich-text editing on any container while toggling browser spellcheck underlines on or off.",
      },
      {
        term: "dir (ltr | rtl | auto) & lang",
        detail: "Element-level internationalization hooks that override base document text direction or language for mixed-script content.",
      },
    ],
    syntaxBlocks: [
      `<!-- Unique IDs, Reusable Classes, Language & Directionality -->\n<article id="release-v2" class="card card-featured" lang="en">\n  <h2 tabindex="-1">Version 2.0 Notes</h2>\n  <p dir="auto">مرحبا بكم in our multilingual portal!</p>\n</article>`,
      `<!-- Inline Rich Text Editing & Hidden Until Found -->\n<div\n  class="note-editor"\n  contenteditable="true"\n  spellcheck="true"\n  aria-label="Editable meeting notes"\n>\n  Click here to edit your notes directly in the browser.\n</div>\n\n<section id="archived-logs" hidden="until-found">\n  <p>Searchable via Ctrl+F: ERROR_TIMEOUT_504</p>\n</section>`,
    ],
    examples:
      "Example 1 — Programmatic Focus Target for Skip Links:\n<main id=\"main-content\" tabindex=\"-1\">...</main>\n// Output: Clicking <a href=\"#main-content\"> moves keyboard focus straight into <main> without adding <main> to the Tab key sequence.\n\nExample 2 — Disabling Spellcheck on Token Input:\n<input type=\"text\" name=\"apiKey\" spellcheck=\"false\" autocomplete=\"off\">\n// Output: Browser accepts strings like \"vnx_live_98a2f\" without red spellcheck squiggles.",
    practicalDemo:
      "1. Create `globals.html` containing a `<main id=\"content\" tabindex=\"-1\">`, a `contenteditable=\"true\"` note box with `spellcheck=\"false\"`, and a `<section hidden=\"until-found\">` containing the keyword `VINIX-99`.\n2. Open the page in Chrome and press `Ctrl+F`, then search for `VINIX-99` to see the browser automatically reveal the `hidden=\"until-found\"` section.\n3. Edit the text inside the `contenteditable` box and verify no red spellcheck underlines appear.\n4. Run `document.getElementById('content').focus()` in Console to confirm `tabindex=\"-1\"` accepts programmatic focus.",
    realWorldUseCases:
      "Rich-text note apps (Notion-like inline blocks using `contenteditable`), multilingual social feeds (`dir=\"auto\"`), documentation FAQs (`hidden=\"until-found\"`), and SPA route transitions focusing `<main tabindex=\"-1\">`.",
    summary:
      "Global attributes like `id`, `class`, `hidden`, `tabindex`, `dir`, `lang`, `spellcheck`, and `contenteditable` apply across HTML elements to manage identity, focus, visibility, and internationalization cleanly.",
  },
  "Quotations, Citations & Abbreviations": {
    introduction:
      "Technical documentation, journalism, academic portals, and legal web apps routinely reference external works, quote speakers, define domain jargon, and publish contact details. Using plain `<p>` or `<i>` tags for these elements strips away valuable machine-readable meaning that search engines, citation scrapers, and assistive screen readers rely on.\n\nHTML5 provides purpose-built semantic elements—`<blockquote>`, `<q>`, `<cite>`, `<abbr>`, `<dfn>`, and `<address>`—to distinguish block quotes from inline speech, link quotes to source URLs, expand acronyms on demand, and mark authoritative contact information.",
    explanation:
      "### How It Works\nEach quotation and reference element serves a distinct semantic role:\n- **`<blockquote>` vs. `<q>`:** `<blockquote>` wraps multi-line or standalone quoted blocks and supports a `cite=\"https://...\"` attribute pointing to the source URL. `<q>` is for short inline quotations inside a sentence—browsers automatically wrap `<q>` in locale-aware quotation marks (e.g., `\"...\"` in English or `«...»` in French).\n- **`<cite>`:** Identifies the **title of a creative work** (a book, RFC specification, movie, painting, or article)—not a person's name.\n- **`<abbr title=\"...\">`:** Marks abbreviations or acronyms (`API`, `WCAG`, `HTTP`) and provides their full expansion via the `title` attribute.\n- **`<dfn>`:** Marks the **defining instance** of a new term inside the paragraph where it is introduced.\n- **`<address>`:** Provides contact information (email, physical address, social handles) for the nearest `<article>` or `<body>` author/owner—not arbitrary postal addresses inside blog prose.\n\n### Key Rules & Patterns\n- **Pair `<blockquote>` with `<figure>` and `<figcaption>`:** Because browsers do not render `blockquote[cite]` visually, wrap `<blockquote>` in `<figure>` and put the author + `<cite>` work title inside `<figcaption>`.\n- **Do Not Type Manual Quotes Around `<q>`:** Browsers inject opening and closing quotes via CSS `::before`/`::after`; typing `\"<q>Hi</q>\"` produces double quotes `\"\"Hi\"\"`.\n- **Define `<abbr>` Once in Prose:** Expand an acronym in full text on first mention alongside `<abbr title=\"...\">` so mobile and keyboard users aren't forced to hover.\n\n### Common Mistakes & Fixes\n- **Wrapping a person's name in `<cite>`:** HTML5 specifies `<cite>` for work titles, not authors. Fix by keeping the author name in plain text or `<span>` and `<cite>` around the book/paper title.\n- **Using `<blockquote>` just to indent a paragraph:** Indenting normal copy with `<blockquote>` misleads screen readers into announcing 'blockquote'. Fix by using CSS `margin-left` or `padding-inline-start`.\n- **Using `<address>` for any street address:** `<address>` means author/owner contact info, not a customer shipping address. Fix by using `<p>` for general postal addresses.",
    concepts: [
      {
        term: "<blockquote> & cite Attribute",
        detail: "Block-level quotation container for excerpts from external sources, optionally storing the canonical source URL in its cite attribute.",
      },
      {
        term: "Inline <q> Element",
        detail: "Inline quotation tag that instructs the browser to wrap quoted text in culturally appropriate quotation marks matching the page's lang attribute.",
      },
      {
        term: "<cite> Element",
        detail: "Denotes the title of a cited creative work—such as a book, research paper, song, specification, or website—rendered italic by default.",
      },
      {
        term: "<abbr> & <dfn>",
        detail: "<abbr title='...'> expands acronyms like HTML or WCAG, while <dfn> highlights the exact occurrence where a technical term is formally defined.",
      },
      {
        term: "<address> Contact Landmark",
        detail: "Associates author or organization contact details (mailto, tel, office location) with its enclosing <article> or <body> document.",
      },
    ],
    syntaxBlocks: [
      `<!-- Semantic Blockquote with Figure Attribution -->\n<figure>\n  <blockquote cite="https://www.w3.org/WAI/fundamentals/accessibility-intro/">\n    <p>The power of the Web is in its universality. Access by everyone regardless of disability is an essential aspect.</p>\n  </blockquote>\n  <figcaption>— Tim Berners-Lee, <cite>W3C Web Accessibility Initiative</cite></figcaption>\n</figure>`,
      `<!-- Inline Quote, Defining Term, Abbreviation & Author Contact -->\n<p>\n  A <dfn>Progressive Web App</dfn> (<abbr title="Progressive Web App">PWA</abbr>) follows what MDN calls\n  <q>installable, network-resilient web experiences</q>.\n</p>\n\n<footer>\n  <address>\n    Maintained by <a href="mailto:docs@vinix.edu">VINIX Curriculum Team</a><br>\n    Chennai, India\n  </address>\n</footer>`,
    ],
    examples:
      "Example 1 — Locale-Aware <q> Rendering:\n<p lang=\"fr\">Il a dit <q>Bonjour</q>.</p>\n// Output: Il a dit «Bonjour». (French guillemets applied automatically by the browser.)\n\nExample 2 — Abbreviation Hover & Screen Reader Support:\n<p>Validate markup against <abbr title=\"World Wide Web Consortium\">W3C</abbr> rules.</p>\n// Output: Displays W3C with dotted underline in most browsers and reveals \"World Wide Web Consortium\" on hover.",
    practicalDemo:
      "1. Create `citations.html` with a `<figure>` containing a `<blockquote>` (`cite` attribute set to an MDN URL) and a `<figcaption>` referencing `<cite>`.\n2. Write a paragraph introducing a `<dfn>` term and an `<abbr title=\"...\">` acronym, plus an inline `<q>` quote.\n3. Add a `lang=\"fr\"` paragraph using `<q>` and view in the browser to compare English vs. French automatic quotation marks.\n4. Add a `<footer>` with an `<address>` block containing a `mailto:` link for the page author.",
    realWorldUseCases:
      "Online encyclopedias, developer documentation portals (MDN, W3C specs), journalism articles with pull quotes, and legal/academic publishing platforms.",
    summary:
      "Use `<blockquote>` and `<q>` for quoted material, `<cite>` strictly for work titles, `<abbr>` and `<dfn>` for terminology clarity, and `<address>` for author or document owner contact details.",
  },
  "Code, Preformatted Text & Keyboard Input": {
    introduction:
      "Developer portals, CLI guides, API references, and interactive coding platforms like VINIX depend on crisp formatting to separate prose from executable syntax, terminal output, mathematical variables, and keyboard shortcuts. Because normal HTML collapses consecutive spaces and line breaks, pasting source code or terminal logs directly into `<p>` destroys indentation and makes code unreadable.\n\nHTML5 provides a specialized family of monospace semantic elements—`<pre>`, `<code>`, `<kbd>`, `<samp>`, and `<var>`—each communicating a distinct computing role to browsers, screen readers, and syntax-highlighting scripts.",
    explanation:
      "### How It Works\nThese five elements work individually or in clean combinations:\n- **`<pre>` (Preformatted Text):** Preserves every space, tab, and newline literally as typed in source code, disabling HTML whitespace collapsing and rendering in a monospace font.\n- **`<code>`:** Marks inline code tokens (`const x = 1;`, `npm run build`) or wraps code inside `<pre><code>...</code></pre>` for multi-line code blocks.\n- **`<kbd>` (Keyboard Input):** Represents physical keystrokes (`<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd>`) or typed user commands.\n- **`<samp>` (Sample Output):** Represents literal output emitted by a program, compiler, or terminal (`<samp>Build succeeded in 1.2s</samp>`).\n- **`<var>` (Variable):** Represents a mathematical variable or placeholder argument in prose or code (`<var>port</var>`, `<var>n</var>`).\n\n### Key Rules & Patterns\n- **Always Combine `<pre><code>` for Code Blocks:** `<pre>` preserves indentation while `<code>` adds semantic meaning and provides the standard hook (`<code class=\"language-html\">`) for highlighters like Prism or Shiki.\n- **Escape `<` and `>` Inside HTML Code Snippets:** The browser still parses HTML tags inside `<pre><code>`! Write `&lt;div&gt;` instead of `<div>` when displaying HTML source as text.\n- **Avoid Indenting Line 1 After `<pre>`:** Any newline or leading spaces immediately after `<pre><code>` render visibly inside the block. Start line 1 flush or strip leading padding.\n\n### Common Mistakes & Fixes\n- **Pasting raw `<script>` or `<h1>` inside `<pre><code>`:** The browser executes or renders the tags instead of showing source code. Fix by escaping `<` as `&lt;` and `>` as `&gt;`.\n- **Using `<code>` for keyboard shortcuts:** Screen readers and CSS themes style keycaps differently from code tokens. Fix by using `<kbd>` for key combinations.\n- **Long `<pre>` lines overflowing mobile screens:** `<pre>` does not wrap lines by default. Fix by pairing `<pre>` with CSS `overflow-x: auto;` on production code containers.",
    concepts: [
      {
        term: "<pre> Preformatted Container",
        detail: "Disables HTML whitespace collapsing so exact spaces, indentation, and line breaks appear verbatim in a monospace font.",
      },
      {
        term: "<code> Inline & Block Code",
        detail: "Identifies computer code fragments; nested inside <pre> for multi-line code listings and standalone inside <p> for inline identifiers.",
      },
      {
        term: "<kbd> Keyboard Input",
        detail: "Marks user keystrokes, shortcut chords, or typed CLI input; can even nest <kbd><kbd>Ctrl</kbd>+<kbd>C</kbd></kbd> for structured shortcuts.",
      },
      {
        term: "<samp> Program Output",
        detail: "Distinguishes terminal responses, error messages, or compiler logs from user-typed commands and prose.",
      },
      {
        term: "<var> Symbolic Variable",
        detail: "Indicates mathematical symbols or placeholder parameter names (rendered italic by default), helping readers spot dynamic values.",
      },
    ],
    syntaxBlocks: [
      `<!-- Multi-Line Escaped HTML Code Block -->\n<pre><code class="language-html">&lt;!DOCTYPE html&gt;\n&lt;html lang="en"&gt;\n  &lt;body&gt;&lt;h1&gt;Hello&lt;/h1&gt;&lt;/body&gt;\n&lt;/html&gt;</code></pre>`,
      `<!-- Keyboard Shortcuts, Sample Output & Math Variables -->\n<p>Press <kbd><kbd>Ctrl</kbd> + <kbd>K</kbd></kbd> to open the command palette.</p>\n\n<p>Run <code>npx tsc --noEmit</code>; if valid, the terminal prints <samp>0 errors</samp>.</p>\n\n<p>Set delay to <var>retryMs</var> = <code>250 * <var>attempt</var></code>.</p>`,
    ],
    examples:
      "Example 1 — Displaying Raw HTML Without Rendering It:\n<pre><code>&lt;p&gt;Escaped paragraph&lt;/p&gt;</code></pre>\n// Output: Browser prints literal text \"<p>Escaped paragraph</p>\" in monospace font instead of creating a <p> node.\n\nExample 2 — Distinguishing User Command vs. Terminal Output:\n<p>Type <kbd>git status</kbd> and look for <samp>nothing to commit, working tree clean</samp>.</p>\n// Output: Clearly separates user input from system response semantically.",
    practicalDemo:
      "1. Create `cli-guide.html` documenting a 3-step terminal workflow using `<pre><code>` for a multi-line JSON or HTML snippet.\n2. Escape at least one `<section>` snippet inside `<pre><code>` using `&lt;` and `&gt;` and verify it renders as literal code text.\n3. Add a keyboard shortcut reference line using nested `<kbd>` tags (`Ctrl + Shift + I`) and a `<samp>` block showing expected console output.\n4. Add a formula sentence using `<var>width</var> × <var>height</var>` and inspect default browser styling in DevTools.",
    realWorldUseCases:
      "API documentation (Stripe, MDN, GitHub READMEs), interactive LMS coding lessons, CLI cheat sheets, and browser-based error-log viewers.",
    summary:
      "Combine `<pre><code>` (with `&lt;`/`&gt;` escaping) to preserve multi-line code formatting, and use `<kbd>`, `<samp>`, and `<var>` to clearly distinguish user keystrokes, program output, and variable placeholders.",
  },
  "Edits, Ruby Annotations & Bidirectional Text": {
    introduction:
      "Global web applications must accurately track content revisions, handle right-to-left (RTL) scripts alongside left-to-right (LTR) text, break long URLs gracefully on narrow screens, and render phonetic pronunciation guides for East Asian languages. Standard formatting tags cannot solve bidirectional character scrambling or timestamped document diffs.\n\nHTML5 includes precision semantic tags for all of these scenarios: `<del>` and `<ins>` with `datetime` and `cite` metadata, `<s>` for outdated non-revision info, `<bdi>` and `<bdo>` for bidirectional text isolation, `<wbr>` for soft word-break opportunities, and `<ruby>`/`<rt>`/`<rp>` for East Asian furigana or pinyin annotations.",
    explanation:
      "### How It Works\n- **Document Revisions (`<del>`, `<ins>`, `<s>`):** `<del>` and `<ins>` mark editorial deletions and insertions (with optional `datetime=\"YYYY-MM-DD\"` and `cite` attributes linking to the changelog). By contrast, `<s>` marks content that is simply no longer accurate or relevant (like a crossed-out sale price `$99` next to `$49`).\n- **Bidirectional Text (`<bdi>`, `<bdo>`):** Mixing Arabic/Hebrew usernames with English counts (`User <bdi>إياد</bdi>: 5 points`) can cause Unicode's bidirectional algorithm to scramble punctuation and numbers. `<bdi>` isolates the embedded snippet so surrounding numbers stay intact, whereas `<bdo dir=\"rtl\">` forcibly overrides text direction.\n- **Line-Break Hints (`<wbr>`):** Suggests an optional zero-width line-break point inside ultra-long URLs, camelCase identifiers, or file paths (`https://api.example.com/<wbr>v2/<wbr>analytics`) without inserting hyphens.\n- **Ruby Annotations (`<ruby>`, `<rt>`, `<rp>`):** Places small pronunciation or explanatory text (`<rt>`) above base characters (such as Japanese Kanji), with `<rp>` providing fallback parentheses `( )` on non-ruby browsers.\n\n### Key Rules & Patterns\n- **Use `<bdi>` Around Dynamic Usernames:** Always wrap untrusted or multilingual user handles in `<bdi>` inside leaderboards, notifications, and chat headers.\n- **Choose `<s>` Over `<del>` for Retail Discounts:** A discounted price is outdated info (`<s>`), not a collaborative document edit (`<del>`).\n- **Use ISO-8601 Dates on `<ins>`/`<del>`:** Write `datetime=\"2026-12-04T10:30:00Z\"` so audit parsers can read exact revision timestamps.\n\n### Common Mistakes & Fixes\n- **Inserting `<br>` inside long URLs:** Forces awkward mid-line breaks even on wide desktop monitors. Fix by placing `<wbr>` after slashes or dots so breaks happen only when space runs out.\n- **Omitting `<rp>` inside `<ruby>`:** Older text-only browsers or RSS readers mash base text and `<rt>` together (`東京とうきょう`). Fix by adding `<rp>(</rp><rt>...</rt><rp>)</rp>`.\n- **Confusing `<bdi>` with `<bdo>`:** `<bdo>` reverses English letters backwards if misused. Fix by using `<bdi>` for safe isolation.",
    concepts: [
      {
        term: "<del> & <ins> Revision Markup",
        detail: "Tracks editorial removals and additions in legal docs, changelogs, or diffs, supporting machine-readable datetime and cite attributes.",
      },
      {
        term: "<s> Stale Content vs. <del>",
        detail: "<s> indicates information that is no longer accurate (such as past pricing or sold-out tickets) rather than an edited document revision.",
      },
      {
        term: "<bdi> Bidirectional Isolation",
        detail: "Prevents RTL strings embedded in LTR sentences (and vice versa) from scrambling adjacent colons, numbers, or punctuation.",
      },
      {
        term: "<wbr> Word Break Opportunity",
        detail: "An empty hint telling the browser where a long URL or identifier may safely wrap onto a new line without adding a visible hyphen.",
      },
      {
        term: "<ruby>, <rt> & <rp>",
        detail: "Renders small phonetic ruby annotations above base characters in Japanese, Chinese, or Korean typography with clean fallback parentheses.",
      },
    ],
    syntaxBlocks: [
      `<!-- Document Revision Tracking & Retail Stale Price -->\n<p>\n  Policy update (<time datetime="2026-12-01">Dec 1</time>): Free storage limit changed from\n  <del datetime="2026-12-01">5 GB</del> <ins datetime="2026-12-01" cite="/changelog#v4">15 GB</ins>.\n</p>\n<p>Weekend Pass: <s>$120</s> <strong>$79</strong></p>`,
      `<!-- Bidirectional Isolation, Word Break Hints & Ruby -->\n<ul>\n  <li>Player <bdi>يوسف</bdi>: 1,240 pts</li>\n  <li>Endpoint: <code>https://cdn.vinix.edu/<wbr>assets/<wbr>v3/<wbr>curriculum-manifest.json</code></li>\n</ul>\n\n<p lang="ja">\n  <ruby>東京<rp>(</rp><rt>とうきょう</rt><rp>)</rp></ruby>へようこそ\n</p>`,
    ],
    examples:
      "Example 1 — Fixing Scrambled RTL Leaderboard Scores:\n<li><bdi>علي</bdi> - 90 points</li>\n// Output: Keeps \"90 points\" ordered properly after the Arabic username instead of flipping \"90\" to the wrong side.\n\nExample 2 — Responsive Long URL Wrapping:\nhttps://api.vinix.edu/<wbr>webhooks/<wbr>stripe-events\n// Output: Renders on one line on desktop, wraps cleanly after slashes on a 320px mobile screen without overflowing.",
    practicalDemo:
      "1. Create `i18n-edits.html` with a changelog paragraph using `<del datetime=\"...\">` and `<ins datetime=\"...\">`, plus a price drop using `<s>`.\n2. Build a `<ul>` leaderboard mixing English names and an Arabic name (`يوسف`) wrapped in `<bdi>`, and compare against an unwrapped duplicate to observe the difference.\n3. Add a long API endpoint URL containing `<wbr>` tags inside a `220px` wide container to watch it wrap cleanly at slash boundaries.\n4. Add a Japanese `<ruby>` phrase with `<rp>` and `<rt>` and inspect the ruby rendering in Chrome/Edge.",
    realWorldUseCases:
      "Legal redline diff viewers, multilingual social platforms (X, Discord, gaming leaderboards), e-commerce price cards, and Japanese/Chinese language-learning apps.",
    summary:
      "Use `<del>`/`<ins>` for tracked revisions and `<s>` for outdated values, isolate mixed-script strings with `<bdi>`, break long tokens smoothly with `<wbr>`, and annotate East Asian pronunciation with `<ruby>`/`<rt>`/`<rp>`.",
  },
  "Download Links, Mailto, Tel & URL Fragments": {
    introduction:
      "Hyperlinks do far more than navigate between `/about` and `/contact` HTML pages. Modern web applications rely on specialized URI schemes and link attributes to trigger one-click file downloads with clean filenames, launch pre-filled email drafts or mobile phone dialers, and scroll users directly to highlighted sentences inside long documentation pages.\n\nKnowing the exact mechanics—and browser security limits—of `download`, `mailto:`, `tel:`, `sms:`, and Chrome/Edge Text Fragments (`#:~:text=`) allows frontend developers to craft frictionless user flows without heavy JavaScript libraries.",
    explanation:
      "### How It Works\n- **`download` Attribute:** Adding `download` to `<a href=\"/files/report.pdf\" download=\"VINIX-Report-2026.pdf\">` tells the browser to save the file locally instead of opening it inline, optionally renaming the saved file. For security, browsers ignore `download` on cross-origin URLs unless served with `Content-Disposition: attachment` headers.\n- **`mailto:` & `tel:` / `sms:` URIs:** `mailto:team@vinix.edu?subject=Course%20Help&body=Hi%20Team` opens the user's email client with pre-populated fields (URL-encoded). `tel:+1-555-0199` triggers native calling on smartphones or FaceTime/Teams on desktop.\n- **Fragment IDs & Text Fragments:** Standard `#section-id` scrolls to a matching `id`. Modern Chromium/Safari browsers also support Text Fragments (`page.html#:~:text=exact%20phrase`), which scroll to and highlight matching prose even when the target heading has no `id`.\n\n### Key Rules & Patterns\n- **Always Percent-Encode `mailto:` Parameters:** Spaces and newlines in `?subject=` or `?body=` must be encoded (`%20` for space, `%0A` for newline) so mail clients parse them reliably.\n- **Use E.164 Format in `tel:` Links:** Include the `+` country code (`href=\"tel:+914428150000\"`) while displaying a human-readable format (`+91 44 2815 0000`) inside the link text.\n- **State File Type and Size Next to Download Links:** Writing `Download Syllabus (PDF, 1.4 MB)` avoids surprising mobile users on metered connections.\n\n### Common Mistakes & Fixes\n- **Expecting `download=\"my.pdf\"` to work on an external S3/CDN origin:** Same-origin policy blocks renaming cross-origin downloads. Fix by hosting on the same origin or setting `Content-Disposition: attachment` on the server.\n- **Putting raw `&` or `?` unencoded inside `mailto:` body:** Breaks query parameter parsing. Fix with `encodeURIComponent()` when generating links dynamically.\n- **Linking `tel:` without country code:** Fails for international visitors. Fix by always starting `tel:` with `+` and the country code.",
    concepts: [
      {
        term: "Same-Origin download Attribute",
        detail: "Instructs browsers to download a linked resource rather than navigate to it, optionally overriding the filename for same-origin or Blob URLs.",
      },
      {
        term: "mailto: Query Parameters",
        detail: "Supports subject, cc, bcc, and body query parameters (percent-encoded) to pre-fill support tickets or feedback emails.",
      },
      {
        term: "tel: & sms: URI Schemes",
        detail: "Invokes native phone dialers or messaging apps on mobile and VoIP-enabled desktop systems using standardized international phone numbers.",
      },
      {
        term: "URL Text Fragments (#:~:text=)",
        detail: "A deep-linking fragment syntax supported by major browsers that jumps to and highlights a specific phrase on any target page without requiring an id.",
      },
    ],
    syntaxBlocks: [
      `<!-- File Download with Custom Filename & File Metadata -->\n<a href="/assets/syllabus-v3.pdf" download="VINIX-HTML5-Syllabus.pdf">\n  Download HTML5 Syllabus (PDF, 840 KB)\n</a>\n\n<!-- Pre-filled Email & International Phone Links -->\n<a href="mailto:admissions@vinix.edu?subject=HTML5%20Cohort&body=Hello%20Admissions%2C%0AI%20would%20like%20details.">\n  Email Admissions\n</a>\n<a href="tel:+914440001234">Call Support: +91 44 4000 1234</a>`,
      `<!-- Deep-Linking with Standard ID vs. Text Fragment -->\n<a href="docs.html#validation-rules">Jump to Validation Section</a>\n<a href="docs.html#:~:text=HTML5%20Living%20Standard">Highlight Living Standard Mention</a>`,
    ],
    examples:
      "Example 1 — Pre-Filled Bug Report Link:\n<a href=\"mailto:bugs@app.io?subject=Crash%20Report&body=Browser%3A%20Chrome\">Report Bug</a>\n// Output: Opens the user's default mail client with To: bugs@app.io, Subject: Crash Report, and Body: Browser: Chrome.\n\nExample 2 — Text Fragment Highlighting:\nhttps://example.com/guide.html#:~:text=Progressive%20Enhancement\n// Output: Opens guide.html, scrolls straight to \"Progressive Enhancement\", and highlights it in yellow.",
    practicalDemo:
      "1. Create `links-special.html` with a long 3-section dummy article and a same-origin sample `.txt` or `.png` file in the same folder.\n2. Add a `<a href=\"sample.txt\" download=\"renamed-notes.txt\">` link and test clicking it via a local dev server to verify the downloaded filename.\n3. Add a `mailto:` link with URL-encoded `subject` and multi-line `body` plus a `tel:+18005550199` link.\n4. Create a link pointing to `#section-2` and another using `#:~:text=` targeting a unique phrase in Section 3, then test both in Chrome.",
    realWorldUseCases:
      "Invoice/receipt download buttons in SaaS billing portals, 'Call Now' buttons on mobile restaurant/clinic websites, pre-filled support email links, and search-engine deep links highlighting exact answers.",
    summary:
      "Use `download` on same-origin assets with clear file-size labels, percent-encode `mailto:` parameters, use E.164 international format for `tel:`, and leverage `#:~:text=` for deep phrase highlighting.",
  },
  "Responsive Images: srcset, sizes & Art Direction": {
    introduction:
      "Serving a single 2400px desktop hero image to a 375px smartphone wastes megabytes of mobile data and delays Largest Contentful Paint (LCP), while serving a tiny 400px thumbnail to a 4K Retina monitor makes your UI look blurry. Modern HTML5 solves resolution switching and art direction natively—without a single line of JavaScript—using `srcset`, `sizes`, and `<picture>`.\n\nMastering these attributes allows browsers to pick the exact image resolution and modern codec (AVIF, WebP, or JPEG fallback) before CSS or JavaScript even finishes loading, optimizing both bandwidth and visual sharpness.",
    explanation:
      "### How It Works\nHTML5 offers two distinct responsive image mechanisms:\n- **Resolution Switching (`<img srcset sizes>`):** You supply multiple cropped versions of the **same** aspect ratio. Use density descriptors (`1x`, `2x`) for fixed-width icons/avatars, or width descriptors (`400w`, `800w`, `1600w`) paired with `sizes` for fluid layouts. `sizes` tells the browser how wide the image will render at each CSS breakpoint (`(max-width: 600px) 100vw, 50vw`) so the preload scanner picks the right file immediately.\n- **Art Direction & Next-Gen Formats (`<picture>`):** `<picture>` wraps one or more `<source>` elements above a mandatory fallback `<img>`. You can switch completely different crops by viewport (`media=\"(min-width: 800px)\"` wide landscape vs. square mobile crop) or serve modern formats (`type=\"image/avif\"`, `type=\"image/webp\"`) with JPEG/PNG fallback.\n\n### Key Rules & Patterns\n- **Never Mix `w` and `x` Descriptors in One `srcset`:** Pick either width descriptors (`400w, 800w`) with `sizes`, or pixel-density descriptors (`1x, 2x`).\n- **Always Include `<img>` Last Inside `<picture>`:** `<picture>` itself renders nothing—it is just a wrapper feeding the chosen `src` into the nested `<img>`, which must carry `alt`, `width`, and `height`.\n- **Order `<source>` Elements Most-Specific First:** The browser stops at the first matching `<source>` (e.g., place `image/avif` before `image/webp`, and wide `min-width` queries before smaller ones).\n\n### Common Mistakes & Fixes\n- **Omitting `sizes` when using `w` descriptors:** Without `sizes`, browsers assume `100vw`, downloading oversized images for small grid cards. Fix by writing accurate `sizes` media conditions.\n- **Putting `alt` on `<source>` instead of `<img>`:** Screen readers ignore `alt` on `<source>`. Fix by putting `alt` on the inner `<img>`.\n- **Forgetting `src` fallback on `<img>`:** Older browsers or unmatched conditions need `src=\"fallback.jpg\"` on `<img>`.",
    concepts: [
      {
        term: "Width Descriptors (400w, 800w) & sizes",
        detail: "Informs the browser of each image candidate's pixel width and its expected CSS display width at different viewports so it downloads the smallest sharp image.",
      },
      {
        term: "Density Descriptors (1x, 2x)",
        detail: "Ideal for fixed-size UI logos or avatars where CSS width stays constant across screens, letting Retina (2x) displays fetch a higher-DPI asset.",
      },
      {
        term: "<picture> Art Direction",
        detail: "Allows swapping between completely different image compositions or aspect ratios (e.g., wide banner on desktop vs. tight portrait crop on mobile) via <source media>.",
      },
      {
        term: "Format Negotiation (<source type>)",
        detail: "Serves ultra-compressed AVIF or WebP images to supporting browsers while transparently falling back to JPEG/PNG on older clients.",
      },
    ],
    syntaxBlocks: [
      `<!-- Fluid Resolution Switching with srcset + sizes -->\n<img\n  src="/img/hero-800.jpg"\n  srcset="/img/hero-400.jpg 400w, /img/hero-800.jpg 800w, /img/hero-1600.jpg 1600w"\n  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1200px"\n  alt="Developers collaborating at a modern workstation"\n  width="1600"\n  height="900"\n>`,
      `<!-- Art Direction + AVIF/WebP Format Fallback with <picture> -->\n<picture>\n  <source media="(min-width: 800px)" srcset="/img/banner-wide.avif" type="image/avif">\n  <source media="(min-width: 800px)" srcset="/img/banner-wide.webp" type="image/webp">\n  <source srcset="/img/banner-square.webp" type="image/webp">\n  <img\n    src="/img/banner-square.jpg"\n    alt="VINIX Annual Web Conference stage"\n    width="800"\n    height="800"\n  >\n</picture>`,
    ],
    examples:
      "Example 1 — Retina Logo Switching:\n<img src=\"logo-1x.png\" srcset=\"logo-1x.png 1x, logo-2x.png 2x\" alt=\"VINIX\" width=\"120\" height=\"36\">\n// Output: Standard 1x screens download logo-1x.png; Retina/HiDPI displays download logo-2x.png.\n\nExample 2 — Selecting Width Candidate on Mobile:\nWith viewport 375px, DPR 2, sizes=\"100vw\", effective need is 750px.\n// Output: Browser picks hero-800.jpg (800w) instead of downloading the massive hero-1600.jpg.",
    practicalDemo:
      "1. Create `responsive-images.html` with one `<img>` using `srcset` (`400w`, `800w`, `1200w`) and `sizes`.\n2. Open Chrome DevTools -> Network -> Img filter, enable Device Toolbar (`Ctrl+Shift+M`), and test at 375px (DPR 1) vs. 1280px (DPR 2).\n3. Run `document.querySelector('img').currentSrc` in Console at each viewport width to confirm which candidate file the browser selected.\n4. Add a `<picture>` block switching between a wide desktop image and a compact mobile image using `media=\"(min-width: 768px)\"`.",
    realWorldUseCases:
      "E-commerce product galleries, news media hero banners, and CMS image pipelines (Next.js Image, Cloudinary, Imgix) generating multi-width AVIF/WebP `srcset` attributes automatically.",
    summary:
      "Use `srcset` + `sizes` for resolution switching across screen widths, `1x`/`2x` for fixed-size icons, and `<picture>` with `<source>` for viewport art direction or AVIF/WebP format fallbacks.",
  },
  "Image Performance: Lazy Loading, Decoding & CLS": {
    introduction:
      "Images typically account for over half of a webpage's total byte weight and heavily influence two Core Web Vitals metrics: **Largest Contentful Paint (LCP)** and **Cumulative Layout Shift (CLS)**. If a page eagerly downloads 30 below-the-fold product thumbnails on initial load, your hero banner competes for bandwidth; conversely, if images lack intrinsic dimensions, text jumps down the screen as photos pop in.\n\nHTML5 gives developers four declarative attributes—`loading`, `fetchpriority`, `decoding`, and `width`/`height`—that solve layout shifts and prioritize critical visuals directly in markup.",
    explanation:
      "### How It Works\n- **`width` & `height` Attributes (CLS Prevention):** Setting numeric pixel `width=\"800\" height=\"450\"` lets the browser compute the image's `aspect-ratio` (16:9) before downloading a single image byte. When paired with CSS `img { max-width: 100%; height: auto; }`, the browser reserves exact vertical height immediately, achieving zero layout shift.\n- **`loading=\"lazy\"` vs. `loading=\"eager\"`:** `loading=\"lazy\"` defers fetching off-screen images until the user scrolls near them. Above-the-fold hero/LCP images must remain `loading=\"eager\"` (the default) so they start downloading immediately.\n- **`fetchpriority=\"high\"`:** Tells the browser's network scheduler to elevate the LCP hero image above lower-priority stylesheets, thumbnails, or scripts.\n- **`decoding=\"async\"`:** Allows the browser to decode compressed JPEG/WebP pixels off the main rendering path so scrolling stays smooth.\n\n### Key Rules & Patterns\n- **Never Lazy-Load Your LCP Hero Image:** Adding `loading=\"lazy\"` to the main above-the-fold banner delays discovery until layout runs, hurting LCP scores.\n- **Always Provide Integer `width` and `height` Without `px`:** Write `width=\"600\" height=\"400\"`, never `width=\"600px\"`, and let CSS handle responsive scaling.\n- **Use `fetchpriority=\"high\"` Sparingly:** Reserve it for the single most important hero image on the page.\n\n### Common Mistakes & Fixes\n- **Omitting `width` and `height` on responsive cards:** Causes jarring page jumps as images finish loading. Fix by always declaring intrinsic `width` and `height` plus `height: auto` in CSS.\n- **Adding `loading=\"lazy\"` to every `<img>` globally:** Delays the brand logo and hero photo. Fix by keeping above-the-fold images eager and lazy-loading below-the-fold galleries.\n- **Setting `width`/`height` with the wrong aspect ratio:** Stretches or squashes images when CSS sets `height: auto` inconsistently. Fix by matching HTML attributes to the image's true natural dimensions.",
    concepts: [
      {
        term: "Cumulative Layout Shift (CLS)",
        detail: "A Core Web Vital measuring unexpected visual movement during load, prevented on images by supplying intrinsic HTML width and height attributes.",
      },
      {
        term: "loading='lazy' vs. 'eager'",
        detail: "Native browser deferral mechanism: lazy postpones network requests for off-screen images; eager downloads immediately for visible hero content.",
      },
      {
        term: "fetchpriority='high' | 'low'",
        detail: "Hints to the browser's fetch scheduler to prioritize critical LCP hero images over secondary off-screen thumbnails or carousel slides.",
      },
      {
        term: "decoding='async'",
        detail: "Instructs the browser to decode image bitmaps asynchronously so heavy image decompression does not block main-thread text rendering.",
      },
    ],
    syntaxBlocks: [
      `<!-- Above-the-Fold Hero (LCP) Image: Eager + High Priority -->\n<img\n  src="/images/hero-course.webp"\n  alt="VINIX Full-Stack Bootcamp Workspace"\n  width="1280"\n  height="720"\n  fetchpriority="high"\n  decoding="sync"\n>`,
      `<!-- Below-the-Fold Gallery Card: Lazy Loaded + Async Decoding -->\n<img\n  src="/images/project-card-08.webp"\n  alt="Student Weather Dashboard Preview"\n  width="640"\n  height="360"\n  loading="lazy"\n  decoding="async"\n>`,
    ],
    examples:
      "Example 1 — Zero-CLS Aspect Ratio Reservation:\n<img src=\"thumb.jpg\" width=\"800\" height=\"450\" style=\"max-width:100%; height:auto;\" alt=\"Demo\">\n// Output: Browser reserves a 16:9 box immediately during HTML parsing, keeping text below steady while thumb.jpg downloads.\n\nExample 2 — Network Waterfall with Lazy Loading:\n12 product cards below 2000px marked loading=\"lazy\".\n// Output: Initial page load fetches only the top visible images, saving bandwidth until the user scrolls down.",
    practicalDemo:
      "1. Create `image-perf.html` with one hero image (`fetchpriority=\"high\"`), a `2000px` tall spacer `<div>`, and 5 gallery images marked `loading=\"lazy\" decoding=\"async\"`.\n2. Give every image explicit `width` and `height` attributes paired with `img { max-width: 100%; height: auto; }`.\n3. Open Chrome DevTools -> Network -> Img, disable cache, and reload without scrolling: observe that the lazy images have NOT been requested yet.\n4. Scroll slowly toward the bottom and watch DevTools trigger the lazy image requests just before they enter the viewport.",
    realWorldUseCases:
      "Long-scroll e-commerce search grids (Amazon, Shopify), news feeds, and media portfolios optimizing Core Web Vitals (LCP < 2.5s, CLS < 0.1).",
    summary:
      "Always include intrinsic `width` and `height` to eliminate CLS, pair `fetchpriority=\"high\"` with eager loading on hero images, and apply `loading=\"lazy\" decoding=\"async\"` strictly to below-the-fold media.",
  },
  "Audio Elements, Codecs & Playback Controls": {
    introduction:
      "From online course narration and podcast players to language-learning pronunciation clips and UI sound effects, native HTML5 `<audio>` enables instant browser playback without proprietary plugins or heavy third-party embeds. Choosing the right audio formats, preload strategies, and accessibility attributes directly impacts startup latency and mobile data consumption.\n\nKnowing how `<source>` fallback order works, when to use `preload=\"metadata\"` instead of `preload=\"auto\"`, and how browsers enforce autoplay restrictions ensures your audio interfaces work reliably across Chrome, Safari, Firefox, and mobile devices.",
    explanation:
      "### How It Works\nThe `<audio>` element renders a built-in media controller when the boolean `controls` attribute is present (omitting `controls` creates a headless audio player controlled via JavaScript). Inside `<audio>`, multiple `<source>` elements list audio codecs from most efficient to broadest fallback:\n- **Modern Codecs:** **Opus** inside `.webm` or `.ogg` offers superior compression at low bitrates, **AAC** (`.m4a`/`.mp4`) and **MP3** (`.mp3`) enjoy universal support across Safari, iOS, Chrome, and Firefox.\n- **`preload` Attribute:**\n  - `preload=\"none\"`: Downloads zero audio bytes until the user clicks Play (best for pages with 20+ podcast episodes).\n  - `preload=\"metadata\"`: Fetches only duration and track length without buffering audio.\n  - `preload=\"auto\"`: Lets the browser buffer audio immediately.\n- **Playback Modifiers:** `loop` restarts automatically, `muted` starts silent, and `controlsList=\"nodownload\"` hides the download menu button in Chromium browsers.\n\n### Key Rules & Patterns\n- **Never Use `autoplay` on Unmuted Audio:** Modern browsers block unmuted autoplay unless the user has interacted with the domain, so always show `controls` or trigger `.play()` inside a click handler.\n- **Provide MIME `type` on Every `<source>`:** Including `type=\"audio/mpeg\"` or `type=\"audio/ogg; codecs=opus\"` prevents the browser from downloading unsupported files just to sniff headers.\n- **Include Descriptive Fallback Content:** Text or a direct download link inside `<audio>` renders if a legacy client cannot play HTML5 audio.\n\n### Common Mistakes & Fixes\n- **Setting `preload=\"auto\"` on a playlist of 50 audio clips:** Triggers massive parallel downloads on page load. Fix by using `preload=\"none\"` or `preload=\"metadata\"`.\n- **Using `src` on `<audio>` AND `<source>` children simultaneously:** If `<audio src=\"...\">` is set, browsers ignore inner `<source>` elements. Fix by using either `src` alone or nested `<source>` tags.\n- **Forgetting transcripts for spoken audio:** Deaf or hard-of-hearing users cannot access podcasts without text. Fix by linking or embedding a written transcript beside the player.",
    concepts: [
      {
        term: "<audio controls> & Headless Mode",
        detail: "Boolean controls displays the browser's native play/pause, scrubber, and volume bar; omitting it lets custom JS UI buttons drive the HTMLAudioElement API.",
      },
      {
        term: "Multi-Source Codec Fallback",
        detail: "Placing efficient Opus/OGG <source> tags before universal MP3/AAC allows supporting browsers to save bandwidth while guaranteeing compatibility.",
      },
      {
        term: "preload ('none' | 'metadata' | 'auto')",
        detail: "Controls how aggressively the browser buffers audio bytes before user interaction, protecting mobile bandwidth on multi-track pages.",
      },
      {
        term: "controlsList & disableRemotePlayback",
        detail: "Chromium UI hints to hide the browser's built-in download or playback-rate options when delivering licensed audio streams.",
      },
    ],
    syntaxBlocks: [
      `<!-- Podcast Episode Player with Multi-Codec Fallback & Transcript -->\n<figure>\n  <figcaption>Episode 12: How Browsers Parse HTML5</figcaption>\n  <audio controls preload="metadata" controlsList="nodownload">\n    <source src="/audio/ep12.opus" type="audio/ogg; codecs=opus">\n    <source src="/audio/ep12.mp3" type="audio/mpeg">\n    Your browser does not support HTML5 audio.\n    <a href="/audio/ep12.mp3" download>Download MP3</a>.\n  </audio>\n</figure>`,
      `<!-- Language Pronunciation Clip (Zero Preload Until Clicked) -->\n<p>\n  Pronunciation of <em>Bonjour</em>:\n  <audio controls preload="none" src="/audio/bonjour.mp3"></audio>\n</p>`,
    ],
    examples:
      "Example 1 — Bandwidth-Friendly Episode List:\n<audio controls preload=\"none\"><source src=\"ep1.mp3\" type=\"audio/mpeg\"></audio>\n// Output: Player renders instantly with 0 KB of MP3 bytes fetched until the user presses Play.\n\nExample 2 — Codec Selection Order:\nOpus source listed first, MP3 second.\n// Output: Chrome/Firefox stream the smaller .opus file; Safari falls back smoothly to .mp3.",
    practicalDemo:
      "1. Create `audio-player.html` with a `<figure>` wrapping `<figcaption>` and an `<audio controls preload=\"metadata\">` element.\n2. Add two `<source>` children (`audio/ogg` and `audio/mpeg`) plus a fallback download link inside `<audio>`.\n3. Add a second `<audio>` with `preload=\"none\"` and inspect the Network -> Media panel on reload to verify no audio bytes are fetched automatically.\n4. Add a `<details><summary>Read Transcript</summary>...</details>` block directly beneath the player for full accessibility.",
    realWorldUseCases:
      "Podcast networks, language-learning apps (pronunciation flashcards), music preview storefronts, and accessible audio versions of blog articles.",
    summary:
      "Use `<audio controls>` with `preload=\"none\"` or `\"metadata\"`, order `<source>` codecs with explicit MIME types, never rely on unmuted `autoplay`, and always accompany spoken audio with a transcript.",
  },
  "Video Elements, Posters, Captions & Subtitles": {
    introduction:
      "Video powers modern product demos, interactive course lessons, and subtle background hero visuals. Unlike third-party iframe embeds that inject heavy tracking scripts, the native HTML5 `<video>` element delivers fast, GPU-accelerated playback with full DOM control, custom poster thumbnails, mobile inline playback, and accessible closed captions.\n\nUnderstanding browser autoplay policies (`muted` + `playsinline`), multi-format codec selection (WebM/AV1/MP4), and WebVTT `<track>` files ensures your videos look crisp, start reliably on iOS and Android, and meet WCAG accessibility standards.",
    explanation:
      "### How It Works\nThe `<video>` element extends HTMLMediaElement with visual attributes:\n- **`poster=\"thumb.jpg\"`:** Displays a static preview frame before playback begins (or while buffering), keeping initial page load crisp without downloading video frames.\n- **Autoplay & Mobile Rules (`muted`, `autoplay`, `loop`, `playsinline`):** Browsers allow `autoplay` **only** when `muted` is also set (so users aren't blasted with unexpected sound). On iOS Safari, `playsinline` prevents background or demo videos from forcibly jumping into native full-screen mode.\n- **Width, Height & Aspect Ratio:** Supplying `width` and `height` prevents CLS layout jumps while video metadata loads.\n- **Captions & Subtitles (`<track>`):** Child `<track>` elements attach timed `.vtt` (WebVTT) text files: `kind=\"captions\"` (includes sound effects like `[music plays]` for deaf viewers), `kind=\"subtitles\"` (translations), or `kind=\"chapters\"` (scrubber navigation).\n\n### Key Rules & Patterns\n- **Pair `muted` + `playsinline` for Background Loops:** Any looping decorative video needs `autoplay muted loop playsinline` plus `aria-hidden=\"true\"` if purely decorative.\n- **Set `default` on Primary `<track>`:** Adding the boolean `default` attribute on the English caption `<track>` turns captions on automatically when appropriate.\n- **Check CORS on Cross-Origin `.vtt` Tracks:** Browsers block `<track src=\"https://cdn.other.com/subs.vtt\">` unless `crossorigin=\"anonymous\"` is set on `<video>` and the CDN sends CORS headers.\n\n### Common Mistakes & Fixes\n- **Using `autoplay` without `muted`:** Chrome and Safari silently reject playback. Fix by adding `muted` or waiting for a user click before calling `video.play()`.\n- **Omitting `poster` with `preload=\"none\"`:** Leaves a blank black rectangle before the user clicks play. Fix by specifying `poster=\"preview.webp\"`.\n- **Forgetting `playsinline` for mobile Hero loops:** Forces iOS users into fullscreen video unexpectedly. Fix by adding `playsinline`.",
    concepts: [
      {
        term: "poster Attribute",
        detail: "Specifies a lightweight thumbnail image displayed inside the video viewport before playback starts or when preload='none' is active.",
      },
      {
        term: "Muted Autoplay & playsinline",
        detail: "Browser policy compliant combination (autoplay muted loop playsinline) enabling silent background loops without forcing fullscreen takeover on iOS.",
      },
      {
        term: "WebVTT <track> Elements",
        detail: "Attaches synchronized .vtt caption, subtitle, description, or chapter files directly inside <video>, rendered natively by the browser's CC button.",
      },
      {
        term: "crossorigin='anonymous'",
        detail: "Required on <video> whenever video frames are drawn onto <canvas> or WebVTT <track> files are served from a separate CDN domain.",
      },
    ],
    syntaxBlocks: [
      `<!-- Accessible Course Lesson Video with Poster & WebVTT Captions -->\n<video\n  controls\n  width="960"\n  height="540"\n  poster="/media/lesson-04-poster.webp"\n  preload="metadata"\n  crossorigin="anonymous"\n>\n  <source src="/media/lesson-04.webm" type="video/webm">\n  <source src="/media/lesson-04.mp4" type="video/mp4">\n  <track\n    kind="captions"\n    src="/media/lesson-04-en.vtt"\n    srclang="en"\n    label="English (CC)"\n    default\n  >\n  <track\n    kind="subtitles"\n    src="/media/lesson-04-es.vtt"\n    srclang="es"\n    label="Español"\n  >\n  Your browser does not support HTML5 video.\n</video>`,
      `<!-- Silent Decorative Hero Loop (iOS & Chrome Policy Compliant) -->\n<video\n  autoplay\n  muted\n  loop\n  playsinline\n  poster="/media/hero-still.jpg"\n  width="1280"\n  height="720"\n  aria-hidden="true"\n>\n  <source src="/media/hero-ambient.mp4" type="video/mp4">\n</video>`,
    ],
    examples:
      "Example 1 — WebVTT Caption File Format (lesson-04-en.vtt):\nWEBVTT\n\n00:00:01.000 --> 00:00:04.500\nWelcome to HTML5 Semantic Layout.\n// Output: Browser CC menu lists \"English (CC)\" and displays timed text synced to the scrubber.\n\nExample 2 — Mobile-Safe Background Video:\n<video autoplay muted loop playsinline>...</video>\n// Output: Plays silently inline inside the page card on iPhone Safari instead of opening fullscreen player.",
    practicalDemo:
      "1. Create `video-demo.html` and a matching `captions.vtt` file starting with `WEBVTT` and two timestamped cue blocks.\n2. Wire up a `<video controls preload=\"metadata\" poster=\"...\">` element with `width`, `height`, `<source>`, and `<track kind=\"captions\" default>`.\n3. Add a second silent background `<video autoplay muted loop playsinline>` block and verify both work cleanly in browser DevTools.\n4. Toggle the native CC button on the video player controls to test caption visibility.",
    realWorldUseCases:
      "E-learning video platforms, SaaS product showcase loops, documentation walkthrough clips, and accessible media portals requiring WCAG 1.2 captions.",
    summary:
      "Always pair `<video>` with explicit dimensions and a `poster` image, use `autoplay muted loop playsinline` for silent background loops, and attach WebVTT `<track>` files for captions and subtitles.",
  },
  "Image Maps & Interactive Hotspots": {
    introduction:
      "Sometimes a single static photograph or diagram—such as a campus map, human anatomy chart, PC motherboard diagram, or architectural floor plan—needs multiple distinct clickable regions pointing to different URLs or tooltips. HTML natively supports this through **client-side image maps** using `<map>`, `<area>`, and the `usemap` attribute.\n\nEven as modern web apps increasingly pair inline `<svg>` overlays with CSS for fluid resizing, understanding `<map>` and `<area>` remains vital for legacy enterprise systems, interactive HTML emails, and knowing why responsive coordinate scaling requires care.",
    explanation:
      "### How It Works\nA client-side image map links an `<img>` to a `<map name=\"...\">` container via matching `#map-name` syntax (`usemap=\"#campus-map\"`). Inside `<map>`, void `<area>` elements define geometric clickable regions:\n- **`shape=\"rect\"`:** `coords=\"x1,y1,x2,y2\"` (top-left x,y to bottom-right x,y in CSS pixels).\n- **`shape=\"circle\"`:** `coords=\"cx,cy,radius\"` (center x,y and radius).\n- **`shape=\"poly\"`:** `coords=\"x1,y1,x2,y2,x3,y3,...\"` (polygon vertices for irregular shapes).\n- **`shape=\"default\"`:** Covers the entire remaining image area not claimed by earlier `<area>` tags (order matters: first matching `<area>` wins!).\n\n### Key Rules & Patterns\n- **Always Provide `alt` on Every `<area>`:** Because `<area>` acts like an invisible `<a>` link, screen readers and keyboard Tab users rely on each `<area>`'s `alt` text to understand where the hotspot goes.\n- **Remember `coords` Are Static Pixels:** Native `<area>` coordinates do not scale automatically if CSS resizes the `<img>` (`width: 100%`). Use fixed dimensions or update coordinates / switch to inline `<svg>` `viewBox` links for fluid responsive layouts.\n- **Match `usemap` Hash to `map[name]`:** `usemap=\"#office\"` connects strictly to `<map name=\"office\">`.\n\n### Common Mistakes & Fixes\n- **Resizing a mapped image with `width: 100%` without recalculating `coords`:** Clickable hotspots drift away from visual landmarks on mobile. Fix by either keeping fixed image dimensions in a scrollable container or using an inline `<svg>` overlay with `<a href>` polygons that scale automatically with `viewBox`.\n- **Omitting `alt` on `<area>` elements:** Fails WCAG link-purpose accessibility checks. Fix by writing concise `alt` labels like `alt=\"Library Wing\"`.\n- **Placing `shape=\"default\"` first inside `<map>`:** Shadows all specific shapes below it. Fix by placing `default` last.",
    concepts: [
      {
        term: "usemap & <map name>",
        detail: "Links an <img> element (via usemap='#id') to a named <map> container housing one or more interactive <area> hotspots.",
      },
      {
        term: "<area> Shapes (rect, circle, poly)",
        detail: "Defines rectangular, circular, or multi-vertex polygonal clickable regions over an image using comma-separated pixel coordinates.",
      },
      {
        term: "Hotspot Precedence Order",
        detail: "When multiple <area> shapes overlap, the browser activates whichever <area> appears earliest in HTML source order.",
      },
      {
        term: "SVG Responsive Alternative",
        detail: "Inline <svg viewBox> containing <a href> around <rect> or <polygon> scales coordinates proportionally across every screen width, unlike fixed-pixel <area> coords.",
      },
    ],
    syntaxBlocks: [
      `<!-- Client-Side HTML Image Map with Rect, Circle & Poly Hotspots -->\n<img\n  src="/images/motherboard-layout.png"\n  alt="Interactive PC Motherboard Diagram"\n  usemap="#board-map"\n  width="600"\n  height="400"\n>\n\n<map name="board-map">\n  <area shape="rect" coords="180,90,300,210" href="#cpu-socket" alt="CPU Socket LGA1700" title="CPU Socket">\n  <area shape="circle" coords="450,120,40" href="#cmos-battery" alt="CMOS Battery" title="CMOS Battery">\n  <area shape="poly" coords="50,300,150,300,150,360,50,360" href="#pcie-slot" alt="PCIe x16 Expansion Slot">\n</map>`,
      `<!-- Modern Responsive Alternative: Inline SVG Image Map -->\n<svg viewBox="0 0 600 400" role="img" aria-label="Interactive Floor Plan" style="max-width:100%; height:auto;">\n  <image href="/images/floorplan.png" width="600" height="400" />\n  <a href="#lab-a">\n    <rect x="40" y="40" width="220" height="140" fill="transparent" />\n  </a>\n</svg>`,
    ],
    examples:
      "Example 1 — Circular Button Hotspot:\n<area shape=\"circle\" coords=\"100,100,25\" href=\"/power\" alt=\"Power Button\">\n// Output: Clicking within 25px of (100, 100) on the image navigates to /power.\n\nExample 2 — Keyboard Navigation Through Hotspots:\nPressing Tab on a page with a <map>.\n// Output: Browser moves focus ring sequentially onto each <area href> hotspot and announces its alt text.",
    practicalDemo:
      "1. Create `imagemap.html` featuring a `600x400` placeholder diagram (or SVG data-URI image) paired with `usemap=\"#campus\"`.\n2. Define three `<area>` hotspots using `rect`, `circle`, and `poly` coordinates pointing to `#zone-a`, `#zone-b`, and `#zone-c` sections below.\n3. Press `Tab` repeatedly in the browser to confirm keyboard focus highlights each `<area>` hotspot and shows its `alt` role.\n4. Below it, build the same clickable layout using an `<svg viewBox=\"0 0 600 400\">` wrapper and resize the browser window to see why SVG scales responsively.",
    realWorldUseCases:
      "Interactive museum/campus maps, medical anatomy explorers, hardware troubleshooting diagrams, and legacy desktop-width HTML email promotional banners.",
    summary:
      "Use `<map>` and `<area>` (`rect`, `circle`, `poly`) with descriptive `alt` text for fixed-dimension image hotspots, and prefer inline `<svg viewBox>` with `<a href>` when layouts must scale fluidly.",
  },
  "Script Loading: Async, Defer & Module Scripts": {
    introduction:
      "Where and how you place `<script>` tags inside HTML directly dictates whether a webpage renders in 200ms or freezes on a blank white screen for seconds. By default, a classic `<script src=\"app.js\">` in `<head>` halts HTML parsing completely while the browser downloads and executes the JavaScript file.\n\nModern HTML5 solves script bottlenecks with `defer`, `async`, native ES modules (`type=\"module\"`), and `<script type=\"importmap\">`. Understanding the exact timeline of HTML parsing, script fetching, and execution order is one of the most frequently tested frontend engineering interview topics.",
    explanation:
      "### How It Works\nBrowsers offer four distinct script loading behaviors:\n- **Classic `<script>` (No Attributes):** Immediately pauses HTML parsing, downloads the file, and executes it before resuming DOM construction. Only appropriate if placed at the very end of `<body>` (and even then, discovery is delayed).\n- **`<script defer src=\"...\">`:** Placed in `<head>`. Downloads in parallel **without** blocking HTML parsing, and executes strictly **in document order** right after HTML parsing completes (just before `DOMContentLoaded`).\n- **`<script async src=\"...\">`:** Downloads in parallel without blocking HTML parsing, then pauses parsing to execute **immediately when downloaded**—meaning multiple `async` scripts may finish out of order!\n- **`<script type=\"module\" src=\"...\">`:** Enables native `import`/`export` syntax, runs in strict mode, and is **deferred automatically** by default (executing in order after DOM parsing).\n- **`<script type=\"importmap\">`:** Maps bare module specifiers like `\"lodash\"` or `\"three\"` to exact CDN/local URLs so browser ES modules work without bundlers.\n\n### Key Rules & Patterns\n- **Default to `defer` or `type=\"module\"` in `<head>`:** The browser discovers scripts early on line 8 while downloading CSS/HTML in parallel, and DOM elements are guaranteed to exist when the script runs.\n- **Reserve `async` for Independent Third-Party Scripts:** Analytics (`gtag.js`) or chat widgets that do not depend on DOM readiness or other scripts work well with `async`.\n- **Place `<script type=\"importmap\">` Before Any `<script type=\"module\">`:** Import maps must appear before module scripts resolve bare imports.\n\n### Common Mistakes & Fixes\n- **Putting `<script src=\"app.js\">` in `<head>` without `defer`:** `document.querySelector('h1')` returns `null` because `<body>` hasn't been parsed yet, and page rendering stalls. Fix by adding `defer`.\n- **Using `async` on two interdependent scripts (`vendor.js` + `app.js`):** If `app.js` finishes downloading faster from cache, it crashes before `vendor.js` loads. Fix by using `defer` on both.\n- **Calling inline `onclick=\"init()\"` on a `type=\"module\"` function:** Module variables are scoped privately, not attached to `window`. Fix by attaching listeners with `addEventListener` inside the module.",
    concepts: [
      {
        term: "Parser-Blocking Script",
        detail: "A plain <script> tag that halts DOM tree construction while the network fetches and the JS engine executes the file.",
      },
      {
        term: "defer Attribute",
        detail: "Fetches JavaScript in parallel during HTML parsing and guarantees ordered execution after the full DOM is parsed, prior to DOMContentLoaded.",
      },
      {
        term: "async Attribute",
        detail: "Fetches JavaScript in parallel and executes immediately upon arrival in arbitrary order—suited only for standalone scripts like analytics.",
      },
      {
        term: "type='module'",
        detail: "Activates native ES Modules (import/export, strict mode, CORS-enforced) with built-in deferred execution semantics.",
      },
      {
        term: "type='importmap'",
        detail: "A JSON block inside <head> that resolves bare package names (e.g. 'react') to specific URLs natively in the browser without a build tool.",
      },
    ],
    syntaxBlocks: [
      `<!-- Recommended <head> Script Loading Strategy -->\n<head>\n  <meta charset="UTF-8">\n  <title>App Shell</title>\n  <!-- Deferred: downloads early, runs in exact order after DOM parse -->\n  <script defer src="/js/vendor.js"></script>\n  <script defer src="/js/dashboard.js"></script>\n\n  <!-- Independent analytics: runs whenever download finishes -->\n  <script async src="https://analytics.example.com/pixel.js"></script>\n</head>`,
      `<!-- Native Browser ES Modules with Import Map -->\n<head>\n  <script type="importmap">\n    {\n      "imports": {\n        "canvas-confetti": "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/+esm"\n      }\n    }\n  </script>\n  <script type="module">\n    import confetti from "canvas-confetti";\n    document.getElementById("celebrate")?.addEventListener("click", () => confetti());\n  </script>\n</head>`,
    ],
    examples:
      "Example 1 — Order Guarantee with defer:\n<script defer src=\"a.js\"></script>\n<script defer src=\"b.js\"></script>\n// Output: Even if b.js is 2 KB and arrives first, the browser executes a.js first, then b.js, after HTML parsing finishes.\n\nExample 2 — Graceful <noscript> Fallback:\n<noscript><p>Enable JavaScript to use the interactive code playground.</p></noscript>\n// Output: Displays the helpful fallback notice only when JS is disabled or blocked.",
    practicalDemo:
      "1. Create `scripts-demo.html` with `<script defer>` in `<head>` referencing an external `app.js` that logs `document.querySelector('h1').textContent`.\n2. Remove `defer` temporarily and reload to see `TypeError: Cannot read properties of null` because `<body>` wasn't parsed yet, then restore `defer`.\n3. Add an inline `<script type=\"module\">` and verify in Console that top-level variables inside modules do not leak onto `window`.\n4. Add a `<noscript>` banner inside `<body>` and test disabling JavaScript in Chrome DevTools Settings (`Ctrl+Shift+P` -> 'Disable JavaScript').",
    realWorldUseCases:
      "Every Vite, Next.js, and Astro bundle emits `<script type=\"module\">` or `<script defer>` tags in `<head>`, while analytics/tag managers load via `async` and zero-build web apps use `importmap`.",
    summary:
      "Place scripts in `<head>` with `defer` or `type=\"module\"` for non-blocking downloads and guaranteed execution order after DOM parsing; reserve `async` strictly for independent scripts like analytics.",
  },
  "External Stylesheets, Print CSS & Critical Links": {
    introduction:
      "Linking CSS cleanly inside `<head>` governs how quickly a browser can paint the first meaningful pixels onto the screen. Unlike `<script defer>`, `<link rel=\"stylesheet\">` is **render-blocking**: the browser waits to paint visible elements until CSSOM construction finishes so users don't see raw, unstyled HTML flash on screen.\n\nBy splitting non-critical stylesheets (such as print layouts or wide-screen enhancements) using the `media` attribute and inline critical CSS patterns, HTML authors give browsers exact hints about which stylesheets must block initial rendering and which can load silently in the background.",
    explanation:
      "### How It Works\n- **Standard Stylesheet Linking:** `<link rel=\"stylesheet\" href=\"/styles/main.css\">` instructs the browser to download and parse CSS into the CSSOM tree before first render.\n- **Conditional Non-Blocking Media Queries (`media`):** Adding `media=\"print\"` or `media=\"(min-width: 1024px)\"` tells the browser: still download this file at low priority, but **do not block first paint** if the media condition currently evaluates to false (e.g., on screen or on a 375px phone).\n- **Inline Critical `<style>`:** Small above-the-fold styles placed directly inside `<style>` in `<head>` paint instantly without an extra HTTP round-trip.\n- **Alternate Stylesheets:** `<link rel=\"alternate stylesheet\" title=\"High Contrast\" href=\"/contrast.css\">` lets browsers like Firefox expose user-selectable theme views in View -> Page Style.\n\n### Key Rules & Patterns\n- **Put `<link rel=\"stylesheet\">` Above `<script>` Tags in `<head>`:** If a blocking script appears after a stylesheet, the script waits for CSS to finish; keeping stylesheets cleanly grouped in `<head>` avoids FOUC (Flash of Unstyled Content).\n- **Always Include a `media=\"print\"` Stylesheet for Documents:** Hiding navbars, sidebars, and footer ads when printing invoices, tickets, or resumes makes pages look executive-ready.\n- **Never Use `@import` Inside CSS When `<link>` Works:** `@import` inside CSS chains sequential round-trips, whereas parallel `<link>` tags download simultaneously.\n\n### Common Mistakes & Fixes\n- **Placing `<link rel=\"stylesheet\">` inside `<body>`:** Causes visible layout flashes as styles arrive late. Fix by placing stylesheet `<link>` tags inside `<head>`.\n- **Using `rel=\"stylesheet\"` without `href` or with `text/javascript` MIME mismatch:** Servers returning 404 HTML for a CSS file fail strict MIME checks. Fix by verifying exact paths in DevTools Network.\n- **Putting large 200KB stylesheets inline in `<style>`:** Bloats initial HTML size and prevents browser caching across pages. Fix by inlining only tiny critical rules (under ~14 KB) and caching the main stylesheet externally.",
    concepts: [
      {
        term: "Render-Blocking CSSOM",
        detail: "Browsers delay first paint until all matching <link rel='stylesheet'> files parse into the CSS Object Model so users never see unstyled HTML flashes.",
      },
      {
        term: "media='print' Non-Blocking Hint",
        detail: "Downloads print-specific stylesheets at low priority without blocking screen rendering, activating only when the user prints or previews PDF.",
      },
      {
        term: "Critical Inline <style>",
        detail: "Small <style> block inside <head> delivering essential header/hero layout styles within the initial HTML response packet.",
      },
      {
        term: "Alternate Stylesheets",
        detail: "Optional named stylesheets (rel='alternate stylesheet' title='...') offering alternative reading themes selectable via browser menus.",
      },
    ],
    syntaxBlocks: [
      `<!-- Critical Inline Style + External & Print Stylesheets -->\n<head>\n  <meta charset="UTF-8">\n  <title>Invoice #4092</title>\n  <style>\n    body { font-family: system-ui, sans-serif; margin: 0; color: #0f172a; }\n  </style>\n  <link rel="stylesheet" href="/css/app.css">\n  <link rel="stylesheet" href="/css/print.css" media="print">\n  <link rel="stylesheet" href="/css/desktop.css" media="(min-width: 1024px)">\n</head>`,
      `<!-- Example print.css paired with media="print" -->\n/* Inside /css/print.css */\nnav, .sidebar, .no-print { display: none; }\nbody { font-size: 11pt; color: #000; background: #fff; }\na[href^="http"]::after { content: " (" attr(href) ")"; }`,
    ],
    examples:
      "Example 1 — Print-Ready Invoice Page:\n<link rel=\"stylesheet\" href=\"print.css\" media=\"print\">\n// Output: Screen view keeps full navigation and dark theme; pressing Ctrl+P hides navbars and prints black text on white.\n\nExample 2 — Mobile Non-Blocking Desktop Styles:\n<link rel=\"stylesheet\" href=\"desktop.css\" media=\"(min-width: 1024px)\">\n// Output: A 390px smartphone paints immediately without waiting for desktop.css to finish downloading.",
    practicalDemo:
      "1. Create `print-links.html` with an inline `<style>` setting base fonts, a main stylesheet, and a `print.css` linked via `media=\"print\"`.\n2. Include a `<nav>` bar and a `<main>` receipt table inside `<body>`, marking the navbar hidden in `print.css`.\n3. Press `Ctrl+P` in Chrome/Edge to open Print Preview and verify the navbar vanishes while full link URLs appear beside external links.\n4. Check DevTools Network waterfall to see `media=\"print\"` fetch at Lowest priority.",
    realWorldUseCases:
      "Airline boarding passes, billing invoices, legal contracts, recipe blogs ('Print Recipe' clean view), and performance-tuned e-commerce storefronts.",
    summary:
      "Place `<link rel=\"stylesheet\">` inside `<head>`, use `media=\"print\"` or viewport media queries to make non-matching CSS non-render-blocking, and inline only small critical CSS rules.",
  },
  "HTML Comments, Debugging & W3C Validation": {
    introduction:
      "Because HTML5 parsers silently forgive unclosed tags, duplicate IDs, and broken nesting, beginners often assume their markup is bug-free simply because the page 'looks okay' in Chrome. In reality, parser error-recovery creates distorted DOM trees that break CSS selectors, JavaScript queries, screen readers, and SEO crawlers.\n\nKnowing how to inspect the **live parsed DOM** in DevTools versus raw **View Page Source**, spot subtle HTML5 parser quirks (like tables ejecting non-table elements), and validate documents using the official **W3C Nu HTML Checker** separates hobbyist snippets from production-grade HTML engineering.",
    explanation:
      "### How It Works\n- **View Source vs. DevTools Elements:** `Ctrl+U` (View Page Source) shows the exact raw HTML text sent by the server, including comments (`<!-- ... -->`) and typos. DevTools Elements (`F12`) shows the **repaired live DOM tree** after the browser's HTML5 parser—and any client-side JavaScript—has modified it.\n- **HTML Comments (`<!-- note -->`):** Must never contain `--` inside the comment body (`<!-- a -- b -->` is invalid!). Remember that anyone on the internet can read HTML comments via View Source, so never write passwords, API keys, or embarrassing TODOs in HTML comments.\n- **W3C Nu HTML Checker (`validator.w3.org/nu/`):** Runs the official WHATWG HTML Living Standard conformance parser against your URL, file upload, or pasted HTML to catch duplicate IDs, obsolete attributes (`border=\"0\"`, `align`), missing `alt` attributes, and illegal parent-child nesting (like `<div>` inside `<p>` or `<li>` outside `<ul>`).\n\n### Key Rules & Patterns\n- **Never Put Block Tags Inside `<p>`:** If you write `<p><div>Hi</div></p>`, the HTML5 parser implicitly inserts `</p>` before `<div>`, leaving an empty `</p>` orphan below!\n- **Wrap `<tr>` Inside `<table>` Properly (Foster Parenting):** Putting loose `<div>Hello</div>` directly inside `<table>` causes the browser to 'foster parent' that `<div>` **above** the table in the DOM!\n- **Sanitize HTML Comments in Production:** Strip internal developer comments during build steps or keep only clean section markers.\n\n### Common Mistakes & Fixes\n- **Debugging JS bugs in View Source instead of DevTools Elements:** View Source won't show auto-closed tags or JS-injected elements. Fix by always checking the Elements panel.\n- **Putting `--` inside HTML comments:** Breaks older XML/HTML parsers (`<!-- ---- section ---- -->`). Fix by using `====` (`<!-- ==== Section ==== -->`).\n- **Ignoring duplicate `id` errors:** CSS still styles duplicate IDs, hiding the bug while breaking labels and JS `getElementById`. Fix by running W3C validator checks in CI.",
    concepts: [
      {
        term: "Live DOM vs. Raw Source",
        detail: "View Source displays server bytes verbatim; DevTools Elements displays the post-recovery, post-JavaScript DOM tree actually rendered by the browser.",
      },
      {
        term: "Implicit Tag Closing",
        detail: "HTML5 parser behavior where opening a block element like <div> or <h2> inside an open <p> silently closes the <p> first.",
      },
      {
        term: "Foster Parenting in Tables",
        detail: "A table-parsing recovery rule that ejects unexpected non-table content (like loose <p> or <div> directly inside <table>) outside and before the table.",
      },
      {
        term: "W3C Nu HTML Checker",
        detail: "The canonical WHATWG-aligned validator that flags structural nesting errors, invalid attributes, duplicate IDs, and missing required attributes.",
      },
    ],
    syntaxBlocks: [
      `<!-- Safe Section Comment Style (No double-hyphens inside!) -->\n<!-- ==== HERO SECTION START ==== -->\n<section aria-labelledby="hero-title">\n  <h1 id="hero-title">Build Clean HTML5</h1>\n</section>\n<!-- ==== HERO SECTION END ==== -->`,
      `<!-- Classic Parser Recovery Traps to Avoid -->\n<!-- BAD: <div> inside <p> forces early </p> close -->\n<p>Intro text <div>Broken child</div></p>\n\n<!-- GOOD: Sibling elements inside a container -->\n<div class="callout">\n  <p>Intro text</p>\n  <div>Valid sibling</div>\n</div>`,
    ],
    examples:
      "Example 1 — Inspecting Broken Table Foster Parenting:\n<table><p>Note</p><tr><td>Data</td></tr></table>\n// Output in DevTools Elements: <p>Note</p> gets moved BEFORE <table> in the live DOM tree!\n\nExample 2 — Validating Duplicate IDs:\n<button id=\"save\">Save</button> ... <button id=\"save\">Save Copy</button>\n// Output in W3C Nu Checker: Error: Duplicate ID save.",
    practicalDemo:
      "1. Create `debug-quirks.html` and intentionally write `<p>Before <div>Inside</div> After</p>` and `<table><span>Orphan</span><tr><td>Cell</td></tr></table>`.\n2. Open `debug-quirks.html` in Chrome, view `Ctrl+U` (Raw Source), then open `F12` Elements panel to watch how the live DOM rearranged both snippets.\n3. Fix both snippets using valid HTML5 nesting (`<figure>`/`<caption>` for the table note, sibling `<p>` and `<div>`).\n4. Paste your fixed HTML into `https://validator.w3.org/nu/#textarea` (or an offline HTMLHint linter) and verify zero errors remain.",
    realWorldUseCases:
      "CI/CD pull-request checks (`html-validate`, `vnu-jar`), accessibility compliance audits, and debugging mysterious CSS layout bugs caused by misnested CMS templates.",
    summary:
      "Always verify structure in DevTools Elements rather than View Source alone, avoid double hyphens or secrets in comments, prevent illegal nesting like `<div>` inside `<p>`, and validate markup with the W3C Nu HTML Checker.",
  },
  "Custom List Counters, Start & Reversed Lists": {
    introduction:
      "Most tutorials treat `<ol>` and `<ul>` as simple bullet or `1, 2, 3` blocks, yet real-world content—legal clauses (`I, II, III`), top-10 countdown leaderboards (`10, 9, 8...`), multi-part tutorials continuing from step 5, and interactive editor toolbars—requires explicit control over list numbering and semantic grouping.\n\nHTML5 provides native attributes (`start`, `reversed`, `type`, and `<li value>`) alongside the semantic `<menu>` element to express sequence direction, resume interrupted sequences, and mark command toolbars cleanly without writing JavaScript counter hacks.",
    explanation:
      "### How It Works\n- **`start=\"N\"`:** Resumes an ordered list at any integer (even negative numbers), such as `<ol start=\"6\">` for Part 2 of a multi-section tutorial.\n- **`reversed` Boolean Attribute:** Counts downward automatically (`10, 9, 8...` or down from `start`) based on the number of `<li>` children.\n- **`type` Attribute (`1`, `a`, `A`, `i`, `I`):** Switches marker style meaningfully when letters or Roman numerals carry legal or academic significance (e.g., legal contracts or outline appendices).\n- **`<li value=\"N\">`:** Overrides the counter for a single list item, causing subsequent items to increment (or decrement in `reversed` lists) from `N`.\n- **`<menu>` Element:** Semantically equivalent to `<ul>` in HTML5, specifically intended for lists of interactive toolbar actions (`<button>`, `<a>`) rather than static prose bullets.\n\n### Key Rules & Patterns\n- **Use HTML `start`/`reversed` Instead of Hardcoding `5.` in Text:** Hardcoding `<li>5. Step Five</li>` breaks screen readers (which announce both the browser marker and your typed number) and collapses when items reorder.\n- **Reserve `type` for Meaningful Numbering:** If marker choice is purely decorative, style via CSS `list-style-type`; use HTML `type=\"A\"` when references in prose say 'See Clause A'.\n- **Only Place `<li>` Directly Inside `<ol>`, `<ul>`, or `<menu>`:** Putting `<div>` or `<h3>` as a direct child of `<ol>` violates the HTML content model.\n\n### Common Mistakes & Fixes\n- **Simulating a countdown with `<p>10. ...</p>`:** Loses semantic list navigation for screen readers (`List of 10 items`). Fix by using `<ol reversed>`.\n- **Setting `start` to a letter (`start=\"C\"`):** `start` always takes an integer (`start=\"3\"` combined with `type=\"A\"` starts at `C`). Fix by passing an integer.\n- **Forgetting `list-style: none` or toolbar flex CSS on `<menu>`:** Browsers still give `<menu>` default bullets and left padding until styled in CSS.",
    concepts: [
      {
        term: "ol[start] & li[value]",
        detail: "Integer attributes that initialize or jump an ordered list's sequence number without resetting the semantic list structure.",
      },
      {
        term: "ol[reversed]",
        detail: "Boolean attribute instructing the browser to number list items in descending order—ideal for Top-10 rankings or release countdowns.",
      },
      {
        term: "ol[type] (1 | a | A | i | I)",
        detail: "Sets semantic decimal, alphabetic, or Roman numeral markers when outline references depend on exact marker symbols.",
      },
      {
        term: "<menu> Semantic Toolbar",
        detail: "An unordered list variant dedicated to interactive action controls such as Edit, Share, Delete, or formatting buttons.",
      },
    ],
    syntaxBlocks: [
      `<!-- Countdown Leaderboard & Split Multi-Part Tutorial -->\n<h2>Top 3 Fastest Marathon Times (Countdown)</h2>\n<ol reversed>\n  <li>Bronze: 2:04:15</li>\n  <li>Silver: 2:02:40</li>\n  <li>Gold: 2:01:09</li>\n</ol>\n\n<h2>Part 2: Deploying Your App (Continues from Step 4)</h2>\n<ol start="4">\n  <li>Configure environment variables</li>\n  <li value="10">Run production smoke tests (skipped optional steps 5–9)</li>\n  <li>Tag Git release</li>\n</ol>`,
      `<!-- Legal Outline & Action Toolbar with <menu> -->\n<ol type="I" start="2">\n  <li>Terms of Service</li>\n  <li>Privacy &amp; Data Retention</li>\n</ol>\n\n<menu aria-label="Document actions">\n  <li><button type="button">Save Draft</button></li>\n  <li><button type="button">Export PDF</button></li>\n  <li><button type="button">Share</button></li>\n</menu>`,
    ],
    examples:
      "Example 1 — Alphabetic List Starting at 'D':\n<ol type=\"A\" start=\"4\"><li>Delta</li><li>Echo</li></ol>\n// Output: Renders \"D. Delta\" and \"E. Echo\".\n\nExample 2 — Reversed List with Explicit Start:\n<ol reversed start=\"5\"><li>Five</li><li>Four</li><li>Three</li></ol>\n// Output: Renders \"5. Five\", \"4. Four\", \"3. Three\".",
    practicalDemo:
      "1. Create `custom-lists.html` featuring a Top-5 countdown using `<ol reversed>` and a continued setup guide using `<ol start=\"6\">`.\n2. Inside the continued guide, override one item with `<li value=\"12\">` and observe how the following item automatically becomes `13`.\n3. Add an alphabetic appendix list using `<ol type=\"A\" start=\"3\">`.\n4. Build a 3-button `<menu>` toolbar and inspect its accessibility role (`list`) in Chrome DevTools Accessibility tree.",
    realWorldUseCases:
      "Top-N countdown editorial articles, split multi-page onboarding tutorials, legal/contract clauses, and rich-text editor formatting toolbars (`<menu>`).",
    summary:
      "Control ordered sequences natively with integer `start`, `reversed`, `type`, and `<li value>` attributes rather than hardcoded numbers, and use `<menu>` for interactive command lists.",
  },
  "Navigation Menus & Breadcrumb Lists": {
    introduction:
      "Nearly every website contains primary headers, sidebar trees, pagination bars, and breadcrumb trails—and in accessible HTML5, all of them are built on top of `<nav>` wrapping `<ul>` or `<ol>`. Wrapping navigation links in semantic lists tells screen readers exactly how many items exist in a menu (`navigation landmark, list, 5 items`) and lets keyboard users orient themselves instantly.\n\nCombining `<nav>`, `aria-label`, `aria-current=\"page\"`, ordered breadcrumb trails, and **skip-to-content** links transforms plain anchor tags into an enterprise-grade navigation architecture.",
    explanation:
      "### How It Works\n- **Navigation Landmarks (`<nav>`):** Marks major blocks of navigation links. When a page has multiple `<nav>` regions (header menu, sidebar, breadcrumbs, footer links), give each a unique `aria-label` (e.g., `aria-label=\"Primary\"` vs. `aria-label=\"Breadcrumb\"`) so screen reader landmark menus distinguish them.\n- **`<ul>` for Unordered Menus vs. `<ol>` for Breadcrumbs:** Top navbars have no strict sequence (`<ul>`), whereas breadcrumbs trace a strict parent-to-child path (`Home > Courses > HTML`), making `<ol>` semantically accurate.\n- **`aria-current=\"page\"`:** Placed on the active link inside navigation or the final item in a breadcrumb trail so assistive tech announces 'current page' alongside visual active styling.\n- **Skip-to-Content Link:** Placed as the very first focusable element inside `<body>` (`<a href=\"#main-content\" class=\"skip-link\">Skip to main content</a>`), allowing keyboard and switch users to bypass 20+ header links with a single Enter press.\n\n### Key Rules & Patterns\n- **Do Not Put Breadcrumb Separators (`/`, `>`) Inside HTML Text:** Render separators via CSS `::after` (`content: \"/\"`) with `aria-hidden` behavior so screen readers don't read 'Home, slash, Courses, slash, HTML'.\n- **Avoid Wrapping Every Footer Link Group in `<nav>`:** Reserve `<nav>` for primary, secondary, breadcrumb, and pagination navigation blocks.\n- **Ensure Skip Link Targets Have `tabindex=\"-1\"`:** `<main id=\"main-content\" tabindex=\"-1\">` guarantees focus moves cleanly into `<main>` across every browser.\n\n### Common Mistakes & Fixes\n- **Using `<div>` + `<a>` chains without `<ul>`/`<ol>`:** Deprives blind users of item counts and list shortcuts. Fix by wrapping nav links in `<ul>` or `<ol>`.\n- **Marking the current page with only a CSS `.active` class:** Color alone is invisible to screen readers. Fix by adding `aria-current=\"page\"` on the active `<a>`.\n- **Hiding skip links with `display: none`:** Makes them unreachable via `Tab`! Fix by positioning them off-screen visually and revealing them on `:focus`.",
    concepts: [
      {
        term: "Labeled <nav> Landmarks",
        detail: "Differentiates multiple navigation regions on one page using aria-label='Primary', 'Breadcrumb', or 'Pagination'.",
      },
      {
        term: "aria-current='page'",
        detail: "Accessible state attribute identifying the currently active route inside a navbar, sidebar, or breadcrumb list.",
      },
      {
        term: "Ordered Breadcrumb Trail (<ol>)",
        detail: "Models hierarchical site location (Home -> Category -> Page) as an ordered list inside <nav aria-label='Breadcrumb'>.",
      },
      {
        term: "Skip-to-Content Link",
        detail: "First focusable anchor in <body> linking directly to #main-content so keyboard users skip repetitive header menus.",
      },
    ],
    syntaxBlocks: [
      `<!-- Accessible Header Navigation with Skip Link & aria-current -->\n<body>\n  <a href="#main-content" class="skip-link">Skip to main content</a>\n\n  <header>\n    <nav aria-label="Primary">\n      <ul>\n        <li><a href="/">Home</a></li>\n        <li><a href="/courses" aria-current="page">Courses</a></li>\n        <li><a href="/pricing">Pricing</a></li>\n      </ul>\n    </nav>\n  </header>\n\n  <main id="main-content" tabindex="-1">\n    <h1>All Courses</h1>\n  </main>\n</body>`,
      `<!-- Semantic Breadcrumb Navigation -->\n<nav aria-label="Breadcrumb">\n  <ol class="breadcrumb">\n    <li><a href="/">Home</a></li>\n    <li><a href="/courses">Courses</a></li>\n    <li><a href="/courses/html" aria-current="page">HTML5 Mastery</a></li>\n  </ol>\n</nav>`,
    ],
    examples:
      "Example 1 — Pagination Navigation Pattern:\n<nav aria-label=\"Pagination\"><ul><li><a href=\"?page=1\">1</a></li><li><a href=\"?page=2\" aria-current=\"page\">2</a></li></ul></nav>\n// Output: Screen reader announces \"Pagination navigation, list, 2 items, link 2, current page\".\n\nExample 2 — CSS Visual Skip Link Pattern:\n.skip-link { position: absolute; left: -9999px; } .skip-link:focus { left: 1rem; top: 1rem; }\n// Output: Invisible to mouse users normally, pops into sharp focus the instant a keyboard user presses Tab.",
    practicalDemo:
      "1. Create `nav-patterns.html` with a `<a href=\"#main-content\" class=\"skip-link\">` link, a labeled primary `<nav aria-label=\"Primary\"><ul>...</ul></nav>`, and a `<nav aria-label=\"Breadcrumb\"><ol>...</ol></nav>`.\n2. Mark the current route link with `aria-current=\"page\"` and inspect its Computed Properties in DevTools Accessibility tab.\n3. Add CSS `:focus` rules so the skip link becomes visible on Tab focus.\n4. Test with keyboard only (`Tab`, `Enter`) from the URL bar to verify focus lands on the skip link first and jumps straight into `<main id=\"main-content\" tabindex=\"-1\">`.",
    realWorldUseCases:
      "E-commerce category breadcrumbs, SaaS sidebars, documentation portals, and WCAG 2.4.1 ('Bypass Blocks') compliant enterprise web apps.",
    summary:
      "Build menus with labeled `<nav>` landmarks wrapping `<ul>` (or `<ol>` for breadcrumbs), indicate the active page with `aria-current=\"page\"`, and always provide a keyboard-accessible skip link.",
  },
  "Accessible Complex Tables: Colgroup, Scope & Headers": {
    introduction:
      "Simple 2D grids need only `<th>` with `scope=\"col\"` or `scope=\"row\"`, yet real enterprise reports—quarterly financial breakdowns, university timetables, or feature comparison matrices—frequently merge grouped headers across columns (`colspan`) or rows (`rowspan`). Without explicit structural bindings, screen readers lose track of which parent category and subcategory belong to cell `$42,500`.\n\nHTML5 solves complex tabular relationships natively using `<colgroup>`/`<col>`, group-level `scope` values (`colgroup` and `rowgroup`), and explicit `headers` + `id` attribute mapping.",
    explanation:
      "### How It Works\n- **`<colgroup>` and `<col>`:** Placed directly after `<caption>` and before `<thead>`. Each `<col>` (or `<col span=\"2\">`) represents a vertical column so you can assign shared styling classes or widths to entire columns at once without repeating `class` on every `<td>`.\n- **Group `scope` Values (`colgroup`, `rowgroup`):** When a merged header spans multiple columns (`<th colspan=\"2\" scope=\"colgroup\">Q1–Q2</th>`), `scope=\"colgroup\"` associates it with all columns inside that `<colgroup>`. Likewise, `<th rowspan=\"3\" scope=\"rowgroup\">Engineering</th>` covers a grouped `<tbody>` section.\n- **Explicit `headers` & `id` Mapping:** For irregular multi-level or diagonal tables where `scope` becomes ambiguous, give every `<th>` a unique `id` (`id=\"q1\"`, `id=\"rev\"`, `id=\"north\"`) and list all matching header IDs space-separated on each `<td>` (`headers=\"q1 rev north\"`).\n\n### Key Rules & Patterns\n- **Always Wrap `<colgroup>` After `<caption>` and Before `<thead>`:** Placing `<colgroup>` anywhere else is invalid HTML.\n- **Use Multiple `<tbody>` Elements for Row Groups:** Grouping departments into separate `<tbody>` blocks makes `scope=\"rowgroup\"` mathematically unambiguous.\n- **Reserve `headers`/`id` for Truly Multi-Level Tables:** For standard single-header-row tables, `scope=\"col\"` and `scope=\"row\"` are cleaner and less error-prone.\n\n### Common Mistakes & Fixes\n- **Using `scope=\"col\"` on a `colspan=\"3\"` group header:** Some screen readers only bind it to the first column. Fix by using `scope=\"colgroup\"` paired with `<colgroup span=\"3\">`.\n- **Expecting `<col>` to accept `color` or `padding` CSS:** Due to CSS table rendering specs, `<col>` only accepts `background`, `border`, `width`, and `visibility`. Fix by styling cells via `td:nth-child()` when text color/padding is needed.\n- **Mismatched `headers` IDs:** A typo in `headers=\"q1 revnue\"` silently breaks assistive announcements. Fix by validating IDs in tests or W3C checker.",
    concepts: [
      {
        term: "<colgroup> & <col span>",
        detail: "Structural column definitions placed before <thead> to group columns semantically and apply column-wide background or width styles.",
      },
      {
        term: "scope='colgroup' & 'rowgroup'",
        detail: "Associates spanning header cells with an entire group of columns (<colgroup>) or a dedicated <tbody> row group.",
      },
      {
        term: "headers & id Cell Binding",
        detail: "Space-separated ID references on <td> elements that explicitly declare every row and column header applicable to that data cell.",
      },
      {
        term: "Multi-<tbody> Table Sections",
        detail: "Permits a single <table> to contain multiple <tbody> blocks—one per category or region—enabling clean rowgroup semantics.",
      },
    ],
    syntaxBlocks: [
      `<!-- Grouped Quarterly Financial Table with <colgroup> & scope="colgroup" -->\n<table>\n  <caption>2026 Regional Revenue (USD Thousands)</caption>\n  <colgroup span="1"></colgroup>\n  <colgroup span="2" class="h1-cols"></colgroup>\n  <colgroup span="2" class="h2-cols"></colgroup>\n  <thead>\n    <tr>\n      <th rowspan="2" scope="col">Region</th>\n      <th colspan="2" scope="colgroup">H1 Performance</th>\n      <th colspan="2" scope="colgroup">H2 Performance</th>\n    </tr>\n    <tr>\n      <th scope="col">Q1</th>\n      <th scope="col">Q2</th>\n      <th scope="col">Q3</th>\n      <th scope="col">Q4</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope="row">APAC</th>\n      <td>420</td><td>485</td><td>510</td><td>630</td>\n    </tr>\n  </tbody>\n</table>`,
      `<!-- Explicit headers/id Mapping for Multi-Level Headers -->\n<table>\n  <thead>\n    <tr>\n      <th id="course">Course</th>\n      <th id="cohort-jan" colspan="2">January Cohort</th>\n    </tr>\n    <tr>\n      <th></th>\n      <th id="enrolled">Enrolled</th>\n      <th id="grad">Graduated</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th id="html5">HTML5</th>\n      <td headers="html5 cohort-jan enrolled">140</td>\n      <td headers="html5 cohort-jan grad">132</td>\n    </tr>\n  </tbody>\n</table>`,
    ],
    examples:
      "Example 1 — Highlighting a Column via <col>:\n<colgroup><col><col style=\"background:#f0fdf4;\"></colgroup>\n// Output: Column 2 receives a soft green background across every row automatically.\n\nExample 2 — Screen Reader Announcement via headers:\n<td headers=\"html5 cohort-jan grad\">132</td>\n// Output: Screen reader announces \"HTML5, January Cohort, Graduated: 132\".",
    practicalDemo:
      "1. Create `complex-tables.html` containing a multi-quarter table using `<caption>`, `<colgroup span=\"2\">`, and `<th colspan=\"2\" scope=\"colgroup\">`.\n2. Style the second `<colgroup>` with a subtle background tint and verify it highlights all cells in those two columns.\n3. Add a second `<table>` using explicit `id` attributes on `<th>` headers and `headers=\"...\"` attributes on `<td>` cells.\n4. Inspect the Accessibility tree in Chrome DevTools on a `<td>` cell to verify the browser computes its row and column header associations.",
    realWorldUseCases:
      "SaaS pricing comparison tables, banking quarterly statements, university course schedules, and clinical research data grids.",
    summary:
      "Use `<colgroup>`/`<col>` to structure column groups, pair merged headers with `scope=\"colgroup\"` or `scope=\"rowgroup\"`, and apply explicit `headers` + `id` attributes on multi-level tables.",
  },
  "Responsive & Financial Data Tables": {
    introduction:
      "Wide multi-column datasets—stock tickers, invoice ledgers, server logs, and analytics dashboards—frequently exceed a 375px mobile viewport. Developers who blindly replace `<table>` with `<div>` grids destroy native table keyboard navigation, while leaving an unconstrained `<table>` causes ugly whole-page horizontal scrolling.\n\nKnowing how to wrap tables in keyboard-scrollable landmark containers, mark up machine-readable numeric values with `<data>` and `<time>`, use `<tfoot>` totals accurately, and handle empty or missing values preserves full accessibility across mobile and desktop screens.",
    explanation:
      "### How It Works\n- **Scrollable Region Wrapper:** Wrap wide tables inside `<div role=\"region\" aria-labelledby=\"table-caption-id\" tabindex=\"0\" style=\"overflow-x: auto;\">`. Because `overflow-x: auto` containers aren't keyboard-scrollable in every browser without `tabindex=\"0\"`, adding `tabindex=\"0\"` + `role=\"region\"` lets keyboard users focus the container and scroll sideways with Left/Right arrows.\n- **`<tfoot>` Summary Rows:** Place grand totals, averages, or row counts inside `<tfoot>` at the bottom of `<table>` (after `<tbody>`), using `<th scope=\"row\">Total</th>` for the label cell.\n- **Machine-Readable Numeric & Date Semantics:** Wrap currency or percentages in `<data value=\"1499.50\">$1,499.50</data>` and dates in `<time datetime=\"2026-12-04\">Dec 4, 2026</time>` so sorting scripts and parsers read exact numbers without stripping commas or `$` signs.\n- **Empty Cell Clarity:** Never leave a `<td></td>` silently blank when data is missing—use `—` with `<span class=\"visually-hidden\">Not applicable</span>` or explicit `N/A`.\n\n### Key Rules & Patterns\n- **Never Use CSS `display: block` on `<tr>`/`<td>` Without ARIA:** Setting `display: block` on table rows in mobile CSS strips native `table`/`row`/`cell` semantics in Safari/VoiceOver unless ARIA table roles are restored.\n- **Right-Align Numeric Columns & Use `tabular-nums`:** Align financial columns cleanly so decimal points stack vertically.\n- **Keep `<caption>` Visible or Linked via `aria-labelledby`:** A named region announces context before the user navigates into dozens of rows.\n\n### Common Mistakes & Fixes\n- **Forgetting `tabindex=\"0\"` on an `overflow-x: auto` table wrapper:** Keyboard-only users cannot scroll clipped right-hand columns. Fix by adding `tabindex=\"0\"`, `role=\"region\"`, and `aria-labelledby`.\n- **Putting `Total` inside a regular `<td>` instead of `<th scope=\"row\">`:** Screen readers fail to identify the row header. Fix by using `<th scope=\"row\">Total</th>` inside `<tfoot>`.\n- **Leaving blank `<td></td>` cells:** Confuses screen reader users ('blank'). Fix with `—` or `N/A`.",
    concepts: [
      {
        term: "Keyboard-Scrollable Table Region",
        detail: "A wrapper div with overflow-x: auto, tabindex='0', role='region', and aria-labelledby allowing keyboard arrow scrolling on narrow screens.",
      },
      {
        term: "<tfoot> Summary Footer",
        detail: "Semantic table footer section holding aggregate sums, averages, or ledger balances with a proper <th scope='row'> label.",
      },
      {
        term: "<data value> in Ledger Cells",
        detail: "Attaches raw unformatted numeric values (e.g., 12450.00) alongside formatted display strings ($12,450.00) for clean sorting and scraping.",
      },
      {
        term: "Accessible Missing-Value Handling",
        detail: "Replaces ambiguous blank <td> cells with explicit 'N/A' or '—' paired with screen-reader context so users know a cell is intentionally empty.",
      },
    ],
    syntaxBlocks: [
      `<!-- Mobile-Safe Scrollable Financial Ledger Table -->\n<div class="table-scroll" role="region" aria-labelledby="ledger-title" tabindex="0">\n  <table>\n    <caption id="ledger-title">Q4 Cloud Infrastructure Expenses</caption>\n    <thead>\n      <tr>\n        <th scope="col">Date</th>\n        <th scope="col">Service</th>\n        <th scope="col">Cost (USD)</th>\n      </tr>\n    </thead>
    <tbody>\n      <tr>\n        <td><time datetime="2026-10-01">Oct 1, 2026</time></td>\n        <td>Compute Cluster</td>\n        <td><data value="1420.50">$1,420.50</data></td>\n      </tr>\n      <tr>\n        <td><time datetime="2026-10-15">Oct 15, 2026</time></td>\n        <td>Backup Snapshot</td>\n        <td><span aria-label="No charge">—</span></td>\n      </tr>\n    </tbody>\n    <tfoot>\n      <tr>\n        <th scope="row" colspan="2">Total Spend</th>\n        <td><strong><data value="1420.50">$1,420.50</data></strong></td>\n      </tr>\n    </tfoot>\n  </table>\n</div>`,
      `<!-- CSS Paired with Scrollable Ledger & Tabular Figures -->\n<style>\n  .table-scroll { overflow-x: auto; max-width: 100%; border: 1px solid #e2e8f0; }\n  .table-scroll:focus { outline: 2px solid #2563eb; outline-offset: 2px; }\n  td:last-child { text-align: right; font-variant-numeric: tabular-nums; }\n</style>`,
    ],
    examples:
      "Example 1 — Reading Machine Values for Client-Side Sorting:\nconst raw = cell.querySelector('data')?.value;\n// Output: Returns \"1420.50\" cleanly instead of parsing \"$1,420.50\".\n\nExample 2 — Responsive Mobile Scroll Check:\nAt 360px viewport width with 6 columns inside <div role=\"region\" tabindex=\"0\">.\n// Output: Main page width stays 360px (no page-level horizontal scrollbar), while the table wrapper scrolls cleanly via touch or keyboard arrows.",
    practicalDemo:
      "1. Create `ledger-table.html` with a 6-column expense table wrapped in `<div role=\"region\" aria-labelledby=\"cap\" tabindex=\"0\" style=\"overflow-x:auto\">`.\n2. Populate rows with `<time datetime=\"...\">`, `<data value=\"...\">`, one intentionally empty value (`—`), and a `<tfoot>` summary row.\n3. Open DevTools Device Toolbar at `360px` width and verify the outer page does not overflow horizontally.\n4. Tab onto the `.table-scroll` region and press the Right Arrow key to scroll horizontally using keyboard only.",
    realWorldUseCases:
      "Stripe/AWS billing ledgers, banking transaction histories, stock-market comparison tables, and SaaS admin analytics exports.",
    summary:
      "Keep wide data tables intact inside a `role=\"region\" tabindex=\"0\"` scrollable wrapper, use `<data>`/`<time>` for machine-readable values, total rows in `<tfoot>`, and avoid silent empty cells.",
  },
  "Specialized HTML5 Input Types: Date, Color, Range & File": {
    introduction:
      "Before HTML5, collecting a calendar date, hex color, slider value, or filtered file upload required importing kilobytes of third-party JavaScript date-picker and color-wheel plugins that routinely broke mobile touchscreens and screen readers. HTML5 embeds native OS-integrated pickers directly into `<input>` via specialized `type` values.\n\nKnowing how to configure `date`, `datetime-local`, `month`, `week`, `time`, `color`, `range`, and `file`—alongside `min`, `max`, `step`, `<datalist>` tick marks, `accept`, `multiple`, and `capture`—lets you build fast, accessible interactive controls with zero dependencies.",
    explanation:
      "### How It Works\n- **Temporal Inputs (`date`, `time`, `datetime-local`, `month`, `week`):** Display native calendar/clock pickers and submit standardized ISO-like strings (`YYYY-MM-DD`, `HH:MM`, `YYYY-MM-DDTHH:MM`). Bounded with `min` and `max` in the exact same string format.\n- **`type=\"color\"`:** Opens the OS color picker and always outputs a 7-character lowercase hex string like `#3b82f6`.\n- **`type=\"range\"`:** Renders a slider bounded by `min`, `max`, and `step`, optionally paired with `<datalist>` tick marks (`list=\"volume-ticks\"`) and an `<output>` element for live numeric feedback.\n- **`type=\"file\"`:** Triggers the OS file chooser. Filter allowed types via `accept=\".pdf,image/*\"`, allow multi-file selection with `multiple`, and hint mobile camera usage with `capture=\"environment\"` or `capture=\"user\"`.\n\n### Key Rules & Patterns\n- **Always Pair `type=\"range\"` with Visible Value Feedback:** Sliders hide their current number visually; link an `<output>` element (`oninput=\"volOut.value = vol.value\"`) so users see exact values.\n- **Remember `accept` Is Only a UI Hint:** Malicious users can still rename `.exe` to `.png` or bypass the file picker—always validate file MIME types and magic bytes on the server.\n- **Use ISO Format for `min`/`max` on Dates:** `min=\"2026-01-01\"` works even in locales displaying `DD/MM/YYYY` visually.\n\n### Common Mistakes & Fixes\n- **Expecting `type=\"date\"` to accept `12/04/2026` as `value`:** The DOM `.value` property strictly requires `YYYY-MM-DD` (`value=\"2026-12-04\"`). Fix by formatting dates to ISO `YYYY-MM-DD`.\n- **Omitting `accept` on avatar uploads:** Forces mobile users to browse every document on their phone. Fix by adding `accept=\"image/png, image/jpeg, image/webp\"`.\n- **Using `type=\"datetime-local\"` expecting timezone offset:** `datetime-local` intentionally carries NO timezone; store or pair it with a timezone selector.",
    concepts: [
      {
        term: "ISO Temporal Input Types",
        detail: "date, time, datetime-local, month, and week controls that render native OS pickers while reading/submitting normalized ISO strings.",
      },
      {
        term: "type='color'",
        detail: "Native hex color picker guaranteed to validate and submit 6-digit hex strings (#rrggbb).",
      },
      {
        term: "type='range' with <datalist> & <output>",
        detail: "Slider control supporting step increments, visual datalist tick marks, and accessible live readout via <output>.",
      },
      {
        term: "file[accept], multiple & capture",
        detail: "Configures file upload filters by extension or MIME wildcard, multi-file selection, and direct mobile camera invocation.",
      },
    ],
    syntaxBlocks: [
      `<!-- Date, Time, Color & Range Slider with Datalist Ticks -->\n<form>\n  <label for="checkin">Check-in Date:</label>\n  <input id="checkin" name="checkin" type="date" min="2026-01-01" max="2027-12-31" required>\n\n  <label for="brand-color">Accent Color:</label>\n  <input id="brand-color" name="accent" type="color" value="#2563eb">\n\n  <label for="quality">Export Quality:</label>\n  <input id="quality" name="quality" type="range" min="20" max="100" step="20" value="80" list="quality-marks" oninput="qOut.value = this.value + '%'">\n  <output id="qOut" for="quality">80%</output>\n  <datalist id="quality-marks">\n    <option value="20"></option>\n    <option value="40"></option>\n    <option value="60"></option>\n    <option value="80"></option>\n    <option value="100"></option>\n  </datalist>\n</form>`,
      `<!-- Filtered Multi-File & Mobile Camera Upload -->\n<label for="docs">Upload Screenshots (PNG/WebP/PDF):</label>\n<input id="docs" name="docs" type="file" accept="image/png, image/webp, .pdf" multiple>\n\n<label for="id-photo">Take Front Camera Selfie:</label>\n<input id="id-photo" name="selfie" type="file" accept="image/*" capture="user">`,
    ],
    examples:
      "Example 1 — Live Slider Readout:\n<input id=\"s\" type=\"range\" min=\"1\" max=\"5\" value=\"3\" oninput=\"out.value=s.value\"><output id=\"out\" for=\"s\">3</output>\n// Output: Dragging the slider updates <output> immediately from 3 to 4 or 5 with zero external libraries.\n\nExample 2 — ISO Date Value Formatting:\n<input type=\"date\" value=\"2026-12-04\">\n// Output: Displays localized date (e.g. 12/04/2026 in US or 04/12/2026 in India) while submitting \"2026-12-04\".",
    practicalDemo:
      "1. Create `special-inputs.html` containing a `date` input bounded by `min` and `max`, a `color` input, a `range` input with `<datalist>` ticks and `<output>`, and a `file` input with `accept` + `multiple`.\n2. Drag the range slider and confirm `<output>` updates smoothly in real time.\n3. Click the `file` input and observe how the OS file dialog pre-filters to only images or PDFs.\n4. Inspect `input.value` in Console for both the `date` and `color` inputs to verify their normalized ISO/hex string formats.",
    realWorldUseCases:
      "Hotel/flight booking date pickers, theme customizer color controls, audio/image export quality sliders, and KYC mobile ID photo uploads.",
    summary:
      "Leverage native HTML5 `date`, `color`, `range` (paired with `<output>` and `<datalist>`), and `file` (`accept`/`multiple`/`capture`) controls for accessible, zero-dependency user inputs.",
  },
  "Search, Tel, URL, Number & Mobile Virtual Keyboards": {
    introduction:
      "Over 60% of web traffic originates on touch devices where typing into a form triggers a virtual on-screen keyboard. Using generic `type=\"text\"` for OTP codes, credit card numbers, URLs, or phone numbers forces users to tap shift/symbol keys repeatedly—driving up mobile checkout abandonment.\n\nHTML5's semantic input types (`search`, `tel`, `url`, `email`, `number`) combined with the modern `inputmode` and `enterkeyhint` attributes let you tailor the exact virtual keypad and Return key label on iOS and Android without breaking validation rules.",
    explanation:
      "### How It Works\n- **Semantic Input Types (`search`, `tel`, `url`, `email`, `number`):**\n  - `type=\"search\"` adds a clear (`×`) button in many browsers and triggers Search keyboard hints.\n  - `type=\"tel\"` opens a telephone keypad (`0–9`, `+`, `*`, `#`) without enforcing rigid country regex.\n  - `type=\"url\"` and `type=\"email\"` expose `.com`, `/`, and `@` keys directly on mobile keyboards and validate format.\n- **`inputmode` Attribute:** Separates **keyboard layout** from **validation/input behavior**. For example, `<input type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]*\">` gives users a big 0–9 number pad for 6-digit OTPs, ZIP codes, or credit cards **without** `type=\"number\"`'s unwanted scroll-wheel increments or stripping leading zeros (`02139` -> `2139`)!\n  - Values: `none`, `text`, `tel`, `url`, `email`, `numeric`, `decimal`, `search`.\n- **`enterkeyhint` Attribute:** Customizes the mobile keyboard's action button label (`enter`, `done`, `go`, `next`, `previous`, `search`, `send`).\n\n### Key Rules & Patterns\n- **Prefer `type=\"text\" inputmode=\"numeric\"` Over `type=\"number\"` for Codes/IDs:** Zip codes, OTPs, and phone extensions are strings, not mathematical quantities—`type=\"number\"` drops leading zeros and lets mouse-wheel scrolling accidentally change numbers!\n- **Use `inputmode=\"decimal\"` for Currency or Weights:** Includes `.` or `,` decimal separator alongside digits on iOS/Android.\n- **Reserve `type=\"number\"` Strictly for True Quantities:** Use `type=\"number\"` when `min`, `max`, and `step` spinner arithmetic makes sense (like `quantity: 1–10`).\n\n### Common Mistakes & Fixes\n- **Using `type=\"number\"` for a 6-digit OTP or ZIP code (`07001`):** Strips leading zeros or allows `1e5` (`e` is valid in scientific notation inside `type=\"number\"`!). Fix with `type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]{6}\"`.\n- **Forgetting `enterkeyhint=\"search\"` inside chat/search bars:** Mobile keyboards show generic 'Return' instead of 'Search' or 'Send'. Fix by setting `enterkeyhint`.\n- **Wrapping `type=\"search\"` without a `<search>` landmark or accessible label:** Fix with `<label>` or `aria-label`.",
    concepts: [
      {
        term: "inputmode Attribute",
        detail: "Selects the mobile virtual keyboard (numeric, decimal, tel, email, url, search) independently of the input's validation type.",
      },
      {
        term: "enterkeyhint Attribute",
        detail: "Customizes the virtual Enter/Return key icon or label (search, send, next, done, go) on iOS and Android keyboards.",
      },
      {
        term: "Why type='number' Fails for IDs",
        detail: "type='number' permits scientific 'e', alters values on mouse-wheel scroll, and strips leading zeroes—making inputmode='numeric' superior for OTPs and ZIPs.",
      },
      {
        term: "type='search' & type='tel'",
        detail: "Provides browser clear buttons for search queries and phone-pad keys without over-constraining international phone punctuation.",
      },
    ],
    syntaxBlocks: [
      `<!-- Optimal Mobile Virtual Keyboards for OTP, Price, Search & Chat -->\n<form>\n  <!-- 6-digit OTP: Big 0-9 keypad, keeps leading zeros, rejects 'e' -->\n  <label for="otp">6-Digit Verification Code</label>\n  <input id="otp" name="otp" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code" enterkeyhint="done" required>\n\n  <!-- Price Input: Numeric pad with decimal point -->\n  <label for="bid">Bid Amount ($)</label>\n  <input id="bid" name="bid" type="text" inputmode="decimal" placeholder="49.99" enterkeyhint="next">\n\n  <!-- Site Search & Quick Chat -->\n  <label for="q">Search Docs</label>\n  <input id="q" name="q" type="search" enterkeyhint="search" placeholder="Search HTML5...">\n\n  <label for="msg">Reply</label>\n  <input id="msg" name="msg" type="text" enterkeyhint="send" placeholder="Write a message...">\n</form>`,
      `<!-- Telephone, URL & Quantity Spinner Inputs -->\n<form>\n  <label for="phone">Phone Number</label>\n  <input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="+1 555 019 2834" enterkeyhint="next">\n\n  <label for="site">Portfolio URL</label>\n  <input id="site" name="site" type="url" autocomplete="url" placeholder="https://example.dev" enterkeyhint="go">\n\n  <label for="qty">Seat Quantity (True Numeric Control)</label>\n  <input id="qty" name="qty" type="number" min="1" max="50" step="1" value="1">\n</form>`,
    ],
    examples:
      "Example 1 — Preserving Leading Zeros in Postal Codes:\n<input type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]{5}\" value=\"02139\">\n// Output: Submits \"02139\" verbatim while still giving mobile users a fast numeric keypad.\n\nExample 2 — Avoiding Accidental Scroll-Wheel Edits:\n<input type=\"text\" inputmode=\"decimal\">\n// Output: Mouse wheel scrolling over the field scrolls the page normally instead of mutating the user's invoice amount.",
    practicalDemo:
      "1. Create `mobile-keyboards.html` comparing `<input type=\"number\">` vs. `<input type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]{6}\">`.\n2. Try typing `12e4` or `0042` into both fields and inspecting `.value` in Console.\n3. Add `type=\"search\"`, `type=\"tel\"`, `type=\"url\"`, and `enterkeyhint=\"send\"` inputs.\n4. Test the page on a smartphone (or Chrome DevTools mobile emulation) to inspect the rendered inputs and clear button on `type=\"search\"`.",
    realWorldUseCases:
      "Two-factor SMS/OTP login screens, mobile banking transfer forms, e-commerce checkout ZIP/card forms, and mobile messaging apps.",
    summary:
      "Use `inputmode` (`numeric`, `decimal`, `tel`, `email`) and `enterkeyhint` (`search`, `send`, `next`, `done`) to optimize mobile virtual keyboards, and prefer `type=\"text\" inputmode=\"numeric\"` over `type=\"number\"` for codes and IDs.",
  },
  "Autocomplete, Autofill & Browser Password Managers": {
    introduction:
      "Filling out 12 checkout or registration fields manually on a small phone screen is one of the top causes of user drop-off. Fortunately, browsers and password managers (Chrome, iCloud Keychain, 1Password, Bitwarden) can autofill names, addresses, credit cards, one-time SMS codes, and strong passwords in one tap—**if** your HTML form uses standardized WHATWG `autocomplete` tokens.\n\nConversely, misconfigured `autocomplete` attributes confuse password managers into saving OTPs as passwords or overriding a 'New User' registration form with an existing admin password. Mastering HTML5 `autocomplete` tokens dramatically improves both conversion rates and account security.",
    explanation:
      "### How It Works\nInstead of guessing from generic `name=\"field1\"` labels, browsers inspect the `autocomplete` attribute:\n- **Identity & Contact:** `name`, `given-name`, `family-name`, `email`, `tel`, `username`.\n- **Address Tokens:** `street-address`, `address-line1`, `address-line2`, `address-level2` (city), `address-level1` (state), `postal-code`, `country`.\n- **Payments:** `cc-name`, `cc-number`, `cc-exp`, `cc-csc`.\n- **Authentication & Security:**\n  - `autocomplete=\"current-password\"`: Tells password managers to fill saved login credentials.\n  - `autocomplete=\"new-password\"`: Tells password managers to suggest and generate a brand-new strong password (never autofill old ones!).\n  - `autocomplete=\"one-time-code\"`: Enables iOS/Android to read incoming SMS verification codes and autofill them with one tap.\n- **Multi-Group Prefixes:** Combine `section-*` or `shipping` / `billing` prefixes (`autocomplete=\"shipping postal-code\"` vs. `autocomplete=\"billing postal-code\"`) on checkout forms!\n\n### Key Rules & Patterns\n- **Use `current-password` on Sign-In, `new-password` on Sign-Up & Change Password:** Mixing these up breaks browser password generators.\n- **Pair `shipping` / `billing` Scopes on Dual-Address Checkouts:** Prevents Chrome from overwriting the billing ZIP when the user picks a shipping address.\n- **Never Disable Password Autofill (`autocomplete=\"off\"`) on Login Forms:** Modern browsers ignore `autocomplete=\"off\"` on login passwords because password managers improve security by encouraging unique passwords.\n\n### Common Mistakes & Fixes\n- **Using `autocomplete=\"false\"` or `\"no\"`:** Invalid tokens! Only `on`, `off`, or valid WHATWG tokens work—and browsers only suppress generic suggestions reliably with `autocomplete=\"one-time-code\"` or `new-password`.\n- **Splitting First/Last name into `<input autocomplete=\"name\">` twice:** Fills full name into both boxes! Fix by using `given-name` and `family-name`.\n- **Using `autocomplete=\"on\"` on a 2FA code input:** Causes browser history dropdowns to suggest old expired codes. Fix with `autocomplete=\"one-time-code\"`.",
    concepts: [
      {
        term: "current-password vs. new-password",
        detail: "Distinguishes login password inputs (auto-fill saved credential) from registration/reset inputs (trigger strong password generator).",
      },
      {
        term: "one-time-code Token",
        detail: "Signals mobile OSes and browsers to auto-suggest incoming SMS/authenticator OTP codes while suppressing stale history autofill.",
      },
      {
        term: "Shipping & Billing Section Scopes",
        detail: "Prefix tokens (shipping street-address, billing postal-code) allowing one checkout form to autofill two separate addresses cleanly.",
      },
      {
        term: "Payment Tokens (cc-number, cc-exp, cc-csc)",
        detail: "Standardized credit-card autofill hints enabling encrypted one-tap wallet fills in modern browsers.",
      },
    ],
    syntaxBlocks: [
      `<!-- Sign-Up vs. Login Password Manager Hints -->\n<form action="/register" method="post">\n  <label for="reg-email">Email</label>\n  <input id="reg-email" name="email" type="email" autocomplete="email" required>\n\n  <label for="reg-pass">Create Password</label>\n  <input id="reg-pass" name="password" type="password" autocomplete="new-password" minlength="12" required>\n  <button type="submit">Create Account</button>\n</form>`,
      `<!-- Scoped Shipping & Billing Checkout Autofill -->\n<fieldset>\n  <legend>Shipping Address</legend>\n  <label for="ship-street">Street</label>\n  <input id="ship-street" name="shipStreet" type="text" autocomplete="shipping street-address" required>\n  <label for="ship-zip">Postal Code</label>\n  <input id="ship-zip" name="shipZip" type="text" autocomplete="shipping postal-code" required>\n</fieldset>\n\n<fieldset>\n  <legend>Billing Address</legend>\n  <label for="bill-street">Street</label>\n  <input id="bill-street" name="billStreet" type="text" autocomplete="billing street-address" required>\n  <label for="bill-zip">Postal Code</label>\n  <input id="bill-zip" name="billZip" type="text" autocomplete="billing postal-code" required>\n</fieldset>`,
    ],
    examples:
      "Example 1 — SMS OTP Autofill on Mobile:\n<input type=\"text\" inputmode=\"numeric\" autocomplete=\"one-time-code\">\n// Output: When an SMS arrives with \"Your VINIX code is 482910\", iOS/Android surfaces \"482910\" right above the keyboard.\n\nExample 2 — Distinct Given & Family Name Autofill:\n<input autocomplete=\"given-name\"> <input autocomplete=\"family-name\">\n// Output: Selecting a saved browser profile populates \"Asha\" and \"Rao\" cleanly into separate fields.",
    practicalDemo:
      "1. Create `autofill.html` with a registration form (`email`, `given-name`, `family-name`, `new-password`) and a separate checkout form (`shipping` and `billing` address blocks).\n2. Verify every input's `autocomplete` attribute value against the WHATWG token list.\n3. Open the page in Chrome with a saved test profile and click into `given-name` or `shipping street-address` to test browser autofill preview.\n4. Inspect `element.autocomplete` in Console to verify valid token binding.",
    realWorldUseCases:
      "SaaS sign-up/login flows, Shopify/Stripe e-commerce checkouts, fintech 2FA verification modals, and travel passenger booking forms.",
    summary:
      "Use standardized WHATWG `autocomplete` tokens (`given-name`, `shipping postal-code`, `cc-number`, `current-password`, `new-password`, `one-time-code`) to unlock fast, accurate browser autofill and password manager integration.",
  },
  "File Uploads, Multipart Encoding & Form Attributes": {
    introduction:
      "Submitting plain text fields uses URL-encoded key-value pairs, yet as soon as a form includes `<input type=\"file\">`, defaults break silently unless the form switches its encoding type (`enctype`). Meanwhile, complex enterprise forms—like a CMS post editor with both 'Save Draft' and 'Publish' actions, or a table row with an inline delete button—need multiple submit destinations without nesting illegal `<form>` tags.\n\nHTML5 solves both problems cleanly with `enctype=\"multipart/form-data\"` and per-button/external form attributes (`formaction`, `formmethod`, `formnovalidate`, `formtarget`, and `form=\"form-id\"`).",
    explanation:
      "### How It Works\n- **Form `enctype` (Encoding Types):**\n  - `application/x-www-form-urlencoded` (Default): Encodes text fields as `name=Ada&role=admin` in the URL (for `GET`) or request body (for `POST`). Cannot transmit binary file bytes!\n  - `multipart/form-data`: Required whenever a `<form method=\"post\">` contains `<input type=\"file\">`. Splits text fields and binary file streams into boundary-delimited parts.\n  - `text/plain`: Unencoded debug format (rarely used in production).\n- **Button Override Attributes (`formaction`, `formmethod`, `formnovalidate`):** A secondary `<button type=\"submit\" formaction=\"/posts/draft\" formnovalidate>` inside one `<form>` overrides the parent form's `action`, `method`, and validation checks—perfect for 'Save Draft' alongside 'Publish Now'!\n- **External `form=\"id\"` Linking:** Because HTML forbids nesting a `<form>` inside another `<form>` (or wrapping `<tr>` cells in `<form>` directly inside `<table>`), inputs or buttons located anywhere in `<body>` can attach to `<form id=\"bulk-form\">` via `form=\"bulk-form\"`.\n\n### Key Rules & Patterns\n- **Always Pair `<input type=\"file\">` with `method=\"post\"` AND `enctype=\"multipart/form-data\"`:** `GET` requests cannot carry multipart file bodies; if you omit `enctype`, browsers submit only the filename string instead of the file bytes!\n- **Never Nest `<form>` Inside `<form>`:** Nested `<form>` tags are invalid HTML and cause browsers to ignore the inner form. Use `form=\"id\"` instead.\n- **Add `formnovalidate` on 'Save Draft' / 'Back' Submit Buttons:** Prevents `required` fields from blocking an intermediate save.\n\n### Common Mistakes & Fixes\n- **File upload sends only `\"resume.pdf\"` string to server:** `enctype=\"multipart/form-data\"` was forgotten on `<form>`. Fix by adding `method=\"post\" enctype=\"multipart/form-data\"`.\n- **Wrapping a `<table>` cell's inputs in a nested `<form>`:** Breaks DOM structure. Fix by putting `<form id=\"row-1\"></form>` outside the table and connecting inputs via `form=\"row-1\"`.\n- **Using `type=\"button\"` with `formaction`:** `formaction` only works on submit buttons (`type=\"submit\"`, which is the default).",
    concepts: [
      {
        term: "enctype='multipart/form-data'",
        detail: "POST encoding format required to transmit binary files from <input type='file'> alongside text fields.",
      },
      {
        term: "formaction & formmethod",
        detail: "Submit-button attributes that route the same form data to different endpoints or HTTP methods depending on which button the user clicked.",
      },
      {
        term: "formnovalidate",
        detail: "Allows specific submit buttons (such as 'Save Draft' or 'Preview') to bypass HTML5 validation without disabling validation for the primary Publish button.",
      },
      {
        term: "External form='id' Association",
        detail: "Connects inputs or buttons placed anywhere in the DOM to a specific <form id='...'> without illegal nested <form> tags.",
      },
    ],
    syntaxBlocks: [
      `<!-- Multipart File Upload with Dual Publish / Draft Submit Actions -->\n<form action="/articles/publish" method="post" enctype="multipart/form-data">\n  <label for="title">Article Title</label>\n  <input id="title" name="title" type="text" required>\n\n  <label for="cover">Cover Image</label>\n  <input id="cover" name="cover" type="file" accept="image/*" required>\n\n  <button type="submit">Publish Article</button>\n  <button type="submit" formaction="/articles/draft" formnovalidate>\n    Save Draft\n  </button>\n</form>`,
      `<!-- Linking Table Inputs to an External Form via form="id" -->\n<form id="inventory-form" action="/inventory/update" method="post"></form>\n\n<table>\n  <tr>\n    <td>Keyboard Pro</td>\n    <td>\n      <input form="inventory-form" name="qty_kb" type="number" min="0" value="14">\n    </td>\n    <td>\n      <button form="inventory-form" type="submit">Save</button>\n    </td>\n  </tr>\n</table>`,
    ],
    examples:
      "Example 1 — Checking FormData Payload in Browser Console:\nnew FormData(document.querySelector('form'))\n// Output: Contains both text field 'title' and File object { name: 'cover.png', size: 42100 } when enctype='multipart/form-data' is used.\n\nExample 2 — Draft Button Bypassing Required Validation:\nClicking <button type=\"submit\" formaction=\"/draft\" formnovalidate> when 'Cover Image' is empty.\n// Output: Submits straight to /draft without triggering \"Please select a file\" browser popups.",
    practicalDemo:
      "1. Create `form-uploads.html` with a `<form method=\"post\" enctype=\"multipart/form-data\">` containing a `required` text input, an `<input type=\"file\">`, a primary Publish button, and a `formnovalidate formaction=\"#draft\"` Save Draft button.\n2. Click Publish while fields are empty to see native HTML5 validation block submission; click Save Draft to see `formnovalidate` allow submission.\n3. Add an external `<form id=\"ext-form\">` followed by a `<table>` whose `<input form=\"ext-form\">` and `<button form=\"ext-form\">` live inside `<td>` cells.\n4. Log `new FormData(document.getElementById('ext-form'))` in Console to verify the external input inside the table is captured by `#ext-form`.",
    realWorldUseCases:
      "CMS blog editors (Save Draft vs. Publish), job application portals uploading resumes, and editable admin data tables using external `form=\"id\"` bindings.",
    summary:
      "Always pair file uploads with `method=\"post\" enctype=\"multipart/form-data\"`, use `formaction`/`formnovalidate` for multi-action buttons, and link scattered controls cleanly via `form=\"id\"` instead of nesting forms.",
  },
  "Custom Validation UX & Constraint Validation API": {
    introduction:
      "Native HTML5 validation popups (`Please fill out this field`) are great for quick prototypes, yet production web apps require branded inline error messages, cross-field validation (such as 'Confirm Password must match Password'), and accessible screen-reader announcements (`aria-invalid` + `aria-describedby`).\n\nRather than abandoning HTML5 validation completely and rebuilding regex rules from scratch in JavaScript, modern frontend engineers combine `novalidate` with HTML5's built-in **Constraint Validation API** (`checkValidity()`, `reportValidity()`, `validity` flags, and `setCustomValidity()`) to get standardized validation logic with total UI control.",
    explanation:
      "### How It Works\nEvery form control exposes a `.validity` (`ValidityState`) object containing boolean flags computed by the browser from HTML attributes (`required`, `type`, `minlength`, `pattern`, `min`, `max`):\n- `valueMissing` (`required` failed)\n- `typeMismatch` (`email` or `url` invalid)\n- `tooShort` / `tooLong` (`minlength` / `maxlength`)\n- `patternMismatch` (`pattern` regex failed)\n- `rangeUnderflow` / `rangeOverflow` / `stepMismatch`\n- `customError` (set via `setCustomValidity('...')`)\n- `valid` (`true` only when all checks pass)\n\nKey methods:\n- **`input.checkValidity()`:** Silently returns `true` or `false` and fires an `invalid` event if invalid.\n- **`form.reportValidity()`:** Checks validity AND shows the browser's validation bubble on the first invalid field.\n- **`input.setCustomValidity(message)`:** Marks a field invalid with a custom message (e.g., password mismatch); calling `setCustomValidity('')` (empty string!) clears the error!\n\n### Key Rules & Patterns\n- **Always Reset `setCustomValidity('')` on `input`:** Once you set a non-empty custom message, the field stays permanently invalid (`customError: true`)—even after the user fixes the typo—until you call `setCustomValidity('')`.\n- **Bind Inline Errors with `aria-invalid=\"true\"` and `aria-describedby`:** Add `novalidate` on `<form>` when rendering custom inline `<p id=\"email-err\" role=\"alert\">` messages so default floating bubbles don't collide with your design.\n- **Validate on Blur or Submit—Never Aggressively on First Keystroke:** Showing 'Invalid email!' as soon as the user types `a` frustrates users; wait until `blur` or first `submit`, then clear errors live on `input`.\n\n### Common Mistakes & Fixes\n- **Forgetting to clear `setCustomValidity('')`:** Blocks form submission forever even with valid data. Fix by calling `field.setCustomValidity('')` before re-evaluating rules.\n- **Using `novalidate` without checking `form.checkValidity()` in JS:** Lets invalid forms submit straight to the server! Fix by calling `if (!form.checkValidity()) { ... }` inside the submit handler.\n- **Coloring borders red without `aria-invalid` or text error:** Colorblind and blind users cannot tell which field failed. Fix with `aria-invalid=\"true\"` and visible `aria-describedby` error text.",
    concepts: [
      {
        term: "ValidityState Object (.validity)",
        detail: "Browser-computed flags (valueMissing, typeMismatch, patternMismatch, customError, valid) reflecting all HTML5 constraint attributes.",
      },
      {
        term: "setCustomValidity(msg)",
        detail: "Sets a custom validation error message (or clears it when passed an empty string '') for cross-field rules like matching passwords.",
      },
      {
        term: "checkValidity() vs. reportValidity()",
        detail: "checkValidity() silently returns boolean pass/fail; reportValidity() additionally triggers native browser error UI and focus.",
      },
      {
        term: "Accessible Inline Errors",
        detail: "Combining form[novalidate], aria-invalid='true', and aria-describedby pointing to a visible error element for WCAG-compliant custom UX.",
      },
    ],
    syntaxBlocks: [
      `<!-- Custom Inline Validation + Constraint Validation API -->\n<form id="signup-form" novalidate>\n  <div>\n    <label for="pw">Password (min 8 chars)</label>\n    <input id="pw" name="pw" type="password" minlength="8" required aria-describedby="pw-error">\n    <p id="pw-error" class="error-msg" aria-live="polite"></p>\n  </div>\n\n  <div>\n    <label for="pw2">Confirm Password</label>\n    <input id="pw2" name="pw2" type="password" required aria-describedby="pw2-error">\n    <p id="pw2-error" class="error-msg" aria-live="polite"></p>\n  </div>\n\n  <button type="submit">Register</button>\n</form>`,
      `<!-- Script Driving Constraint Validation API -->\n<script>\n  const form = document.getElementById("signup-form");\n  const pw = document.getElementById("pw");\n  const pw2 = document.getElementById("pw2");\n  const pw2Err = document.getElementById("pw2-error");\n\n  pw2.addEventListener("input", () => {\n    pw2.setCustomValidity(pw2.value !== pw.value ? "Passwords must match." : "");\n  });\n\n  form.addEventListener("submit", (e) => {\n    if (!form.checkValidity()) {\n      e.preventDefault();\n      pw2.setAttribute("aria-invalid", String(!pw2.validity.valid));\n      pw2Err.textContent = pw2.validationMessage;\n    }\n  });\n</script>`,
    ],
    examples:
      "Example 1 — Checking Specific Validity Flags:\nif (emailInput.validity.typeMismatch) { showHint('Enter a valid @ domain'); }\n// Output: Distinguishes \"empty field\" (valueMissing) from \"malformed email\" (typeMismatch) without writing regex.\n\nExample 2 — Clearing Custom Error State:\npw2.setCustomValidity('');\n// Output: Sets validity.customError back to false so form.checkValidity() succeeds once passwords match.",
    practicalDemo:
      "1. Create `validation-api.html` with the password + confirm-password form above (`novalidate` on `<form>`).\n2. Submit with an empty or 4-character password and inspect `pw.validity` in Console to see `valueMissing` or `tooShort` equal `true`.\n3. Type mismatching passwords, submit, and verify `aria-invalid=\"true\"` and `#pw2-error` populate cleanly.\n4. Make the passwords match and confirm `setCustomValidity('')` resets `pw2.validity.valid` to `true`.",
    realWorldUseCases:
      "Design-system form libraries, React/vanilla checkout forms requiring branded error banners, and password/coupon verification flows.",
    summary:
      "Combine `novalidate` with the Constraint Validation API (`validity` flags, `checkValidity()`, and `setCustomValidity('')`) plus `aria-invalid` and `aria-describedby` for accessible, branded form validation.",
  },
  "Document Outlines: Article vs Section vs Div": {
    introduction:
      "One of the most common questions in HTML interviews and code reviews is: *Should this card be an `<article>`, a `<section>`, or a `<div>`?* Overusing `<div>` creates unreadable 'div soup' with zero landmark meaning, while wrapping every small layout box in `<section>` or `<article>` floods screen-reader landmark lists with meaningless noise.\n\nApplying clear, practical decision tests—the **Syndication Test** for `<article>`, the **Heading-Led Thematic Grouping Rule** for `<section>`, and **Pragmatic Layout Containers** for `<div>`—eliminates guesswork and produces clean, maintainable HTML5 architecture.",
    explanation:
      "### How It Works\n- **`<article>` (The Syndication / Self-Contained Test):** Ask yourself: *Could this block be lifted out of the page and published standalone in an RSS feed, newsletter, or widget and still make complete sense?* Examples: a blog post, a news story, a user comment, a product card in a catalog, or an interactive weather widget. `<article>` elements may even nest (e.g., user comment `<article>`s inside a blog post `<article>`).\n- **`<section>` (Thematic Grouping with a Heading):** Groups related content that belongs to the page's outline—such as 'Pricing Tiers', 'Customer Reviews', or 'Module 1 Chapters'. **Rule of thumb:** A `<section>` almost always starts with a heading (`<h2>`–`<h6>`); if you don't have a natural heading for it, it probably shouldn't be a `<section>`.\n- **`<div>` (Pure Styling / Scripting Wrapper):** Has zero semantic meaning. Use `<div>` freely for CSS Grid/Flexbox wrappers, card inner padding boxes, button groups, or styling hooks that do not represent a standalone composition or thematic document section.\n\n### Key Rules & Patterns\n- **Remember `<section>` Only Becomes a Landmark When Labeled:** Unlike `<main>`, an unlabeled `<section>` has no landmark role in screen readers—add `aria-labelledby=\"section-heading-id\"` for major page sections so screen readers expose them as landmarks.\n- **Can `<article>` Contain `<section>` AND `<section>` Contain `<article>`?** Yes! A news homepage has `<section aria-labelledby=\"top-news\">` containing multiple `<article>` cards; a long `<article>` tutorial has `<section>` chapters.\n- **Never Use `<section>` Just for CSS Background or Flex Alignment:** That is exactly what `<div>` exists for.\n\n### Common Mistakes & Fixes\n- **Replacing every `<div>` in an app with `<section>`:** Creates bloated, semantically meaningless markup. Fix by using `<div>` for layout wrappers and `<section>` only for titled thematic chapters.\n- **Creating a `<section>` with no heading:** Fails standard outline best practices. Fix by adding an `<h2>`–`<h6>` (or switching to `<div>`).\n- **Putting `<main>` inside `<article>`:** `<main>` is top-level unique page content. Fix by placing `<article>` inside `<main>`.",
    concepts: [
      {
        term: "<article> Syndication Test",
        detail: "Identifies self-contained, independently distributable content units like blog posts, forum comments, product cards, or embedded widgets.",
      },
      {
        term: "<section> Heading Rule",
        detail: "Groups a thematic chapter of a document or app and should almost always contain a heading (h2–h6) defining its topic.",
      },
      {
        term: "Named Section Landmarks",
        detail: "Adding aria-labelledby on a <section> promotes it from a generic grouping into an explicit screen-reader region landmark.",
      },
      {
        term: "Pragmatic <div> Usage",
        detail: "Semantic-free container ideal for Flexbox/Grid layout tracks, visual wrappers, and styling hooks where no document outline meaning applies.",
      },
    ],
    syntaxBlocks: [
      `<!-- Real-World Nesting: <section> Containing <article> Cards + <div> Grid -->\n<main>\n  <h1>Latest Engineering Posts</h1>\n\n  <section aria-labelledby="featured-heading">\n    <h2 id="featured-heading">Featured Articles</h2>\n    <div class="card-grid">\n      <article class="post-card">\n        <h3>Understanding Browser Parsing</h3>\n        <p>How bytes turn into DOM trees.</p>\n      </article>\n      <article class="post-card">\n        <h3>Zero-CLS Responsive Images</h3>\n        <p>Using srcset and aspect ratios cleanly.</p>\n      </article>\n    </div>\n  </section>\n</main>`,
      `<!-- Long-Form <article> Divided into <section> Chapters -->\n<article>\n  <header>\n    <h1>Complete Guide to HTML5</h1>\n  </header>\n  <section aria-labelledby="sec-1">\n    <h2 id="sec-1">1. Document Roots</h2>\n    <p>Every document begins with DOCTYPE...</p>\n  </section>\n  <section aria-labelledby="sec-2">\n    <h2 id="sec-2">2. Semantic Landmarks</h2>\n    <p>Landmarks guide assistive tools...</p>\n  </section>\n</article>`,
    ],
    examples:
      "Example 1 — Choosing Between <article> and <div> for a Layout Row:\nWrapping two buttons side-by-side in a toolbar.\n// Output: Use <div class=\"btn-row\"> (pure visual alignment, not a standalone article or titled section).\n\nExample 2 — Choosing <article> for a Social Feed Post:\nA tweet or LinkedIn post with author, timestamp, text, and like count.\n// Output: Use <article> because each post stands alone and can be syndicated independently.",
    practicalDemo:
      "1. Create `outline-audit.html` modeling a blog homepage with `<main>`, two `<section aria-labelledby=\"...\">` blocks, a `<div class=\"grid\">` wrapper, and three `<article>` post cards.\n2. Open Chrome DevTools -> Accessibility Tree view and observe how `<main>` and labeled `<section>` elements show up as landmarks while `<div>` remains generic.\n3. Add a nested `<article>` comment block inside one post to confirm valid nesting.\n4. Check your document outline heading hierarchy (`h1` -> `h2` -> `h3`) with zero skipped levels.",
    realWorldUseCases:
      "News portals (NYT, Medium), e-commerce search grids (`<section>` results holding `<article>` product cards), and social media timelines.",
    summary:
      "Apply `<article>` for self-contained reusable content, `<section>` (with a heading and optional `aria-labelledby`) for thematic chapters, and `<div>` unashamedly for pure CSS layout wrappers.",
  },
  "Time, Data, Figure & Editorial Semantics": {
    introduction:
      "Modern publishing platforms, e-commerce catalogs, and technical blogs mix human-friendly formatting ('2 hours ago', '$1,299', 'Dec 4') with data that crawlers, browsers, and scripts need in strict machine-readable form. Meanwhile, authors often restrict `<figure>` strictly to photographs when HTML5 defines `<figure>` far more broadly.\n\nMastering `<time>`, `<data>`, `<figure>`/`<figcaption>`, and `<hgroup>` enriches editorial pages with unambiguous timestamps, sortable values, captioned code/diagrams, and clean subtitle groupings.",
    explanation:
      "### How It Works\n- **`<time datetime=\"...\">`:** Pairs human-readable text (`December 4, 2026` or `3h ago`) with a standardized ISO-8601 `datetime` string (`2026-12-04`, `2026-12-04T14:30:00+05:30`, or duration `PT2H30M`). Search engines read `datetime` for publication/update freshness.\n- **`<data value=\"...\">`:** Links human text (`Forty-Two` or `$49.99`) to a machine-readable `value` (`42` or `49.99`) for non-date values like SKUs, prices, or sort keys.\n- **`<figure>` & `<figcaption>` Beyond Photos:** Represents any self-contained unit referenced from the main flow—including `<pre><code>` listings, `<blockquote>` quotes, SVG charts, `<audio>` players, or `<table>` datasets—with `<figcaption>` as its first or last child.\n- **`<hgroup>`:** Groups a main heading (`<h1>`–`<h6>`) with one or more subtitle/tagline `<p>` elements (e.g., `<h1>HTML5 Mastery</h1><p>From tags to accessibility</p>`) so subtitle paragraphs stay clearly bound to the heading.\n\n### Key Rules & Patterns\n- **Use `<time>` Only for Dates, Times, or Durations:** Do not use `<time>` for vague non-Gregorian eras like 'The Renaissance'; use valid ISO formats (`YYYY`, `YYYY-MM`, `YYYY-MM-DD`, `HH:MM`, `PT...`).\n- **Place `<figcaption>` Inside `<figure>`:** Never put `<figcaption>` outside `<figure>` as a sibling `<p>`.\n- **Keep Only One Heading Inside `<hgroup>`:** Pair one `<h1>`–`<h6>` with secondary `<p>` eyebrow/subtitle lines.\n\n### Common Mistakes & Fixes\n- **Using `<h2>` for a hero subtitle directly under `<h1>`:** Pollutes the document outline with a fake sub-section! Fix by using `<hgroup><h1>...</h1><p>Subtitle</p></hgroup>`.\n- **Writing non-ISO dates in `datetime` (`datetime=\"Dec 4 2026\"`):** Fails machine parsing and W3C validation. Fix with `datetime=\"2026-12-04\"`.\n- **Wrapping unrelated sidebar widgets in `<figure>`:** `<figure>` is for referenced content units, not generic cards. Fix with `<aside>` or `<div>`.",
    concepts: [
      {
        term: "<time datetime> ISO-8601",
        detail: "Encodes exact machine-readable dates, timestamps with timezone offsets, or ISO durations (PT45M) behind human-friendly prose.",
      },
      {
        term: "<data value>",
        detail: "Attaches raw numeric, SKU, or currency values directly to DOM nodes for scripts and scrapers without cluttering visible text.",
      },
      {
        term: "Multi-Purpose <figure>",
        detail: "Self-contained flow unit for images, code blocks, quotes, tables, or charts paired with an optional <figcaption>.",
      },
      {
        term: "<hgroup> Heading + Subtitle",
        detail: "Binds a primary heading element with subtitle or eyebrow <p> text without inventing fake sub-heading outline levels.",
      },
    ],
    syntaxBlocks: [
      `<!-- Editorial Article Header with <hgroup> & <time> -->\n<article>\n  <header>\n    <hgroup>\n      <p class="eyebrow">Web Standards Deep Dive</p>\n      <h1>Understanding HTML5 Editorial Semantics</h1>\n      <p class="subtitle">Clean markup for newsrooms, docs, and catalogs</p>\n    </hgroup>\n    <p>\n      Published <time datetime="2026-12-04T09:00:00Z">Dec 4, 2026</time>\n      · Reading time: <time datetime="PT8M">8 mins</time>\n    </p>\n  </header>\n\n  <!-- Captioned Code Listing via <figure> -->\n  <figure>\n    <figcaption>Listing 1: Product SKU with machine-readable price</figcaption>\n    <pre><code>&lt;data value="199.00"&gt;$199&lt;/data&gt;</code></pre>\n  </figure>\n</article>`,
      `<!-- Machine-Readable Catalog Items Using <data> & <time> -->\n<ul>\n  <li><data value="SKU-8841">Mechanical Keycap Set</data> — <data value="39.99">$39.99</data></li>\n  <li>Event Kickoff: <time datetime="2026-12-15T18:30:00+05:30">Dec 15, 6:30 PM IST</time></li>\n</ul>`,
    ],
    examples:
      "Example 1 — Duration Semantics:\n<p>Course length: <time datetime=\"PT3H15M\">3 hours 15 minutes</time></p>\n// Output: Machine parsers recognize an ISO-8601 duration of 3h 15m.\n\nExample 2 — Avoiding Fake Subtitle Headings:\n<hgroup><h1>VINIX Pro</h1><p>Built for engineering teams</p></hgroup>\n// Output: Keeps a single clean H1 in the document outline while semantically linking the tagline.",
    practicalDemo:
      "1. Create `editorial.html` with an `<article>` header using `<hgroup>` for an eyebrow, `<h1>`, and subtitle `<p>`.\n2. Add a publication `<time datetime=\"2026-12-04T10:30:00Z\">` and duration `<time datetime=\"PT12M\">`.\n3. Add a `<figure>` wrapping a `<pre><code>` snippet with a `<figcaption>`, and a product price `<data value=\"49.50\">$49.50</data>`.\n4. Validate the document structure in W3C Nu HTML Checker to confirm all `datetime` and `<hgroup>` rules pass cleanly.",
    realWorldUseCases:
      "Online magazines, technical documentation blogs, recipe sites (prep/cook `<time datetime=\"PT30M\">`), and e-commerce product pages.",
    summary:
      "Use `<time datetime>` for ISO dates/durations, `<data value>` for machine-readable non-date values, `<figure>`/`<figcaption>` for any captioned illustration/code/chart, and `<hgroup>` for heading-subtitle pairs.",
  },
  "Interactive Disclosure: Details, Summary & Accordion Patterns": {
    introduction:
      "FAQ sections, collapsible sidebar filters, 'Show API Response' toggles, and progressive specification drawers traditionally shipped dozens of lines of JavaScript just to toggle `aria-expanded` and `hidden`. HTML5 provides a native, zero-JavaScript, fully keyboard-accessible disclosure widget via `<details>` and `<summary>`.\n\nMoreover, modern HTML5 added the `name` attribute to `<details>`—allowing developers to link multiple `<details>` widgets into a **mutually exclusive accordion** natively in the browser without a single line of JavaScript!",
    explanation:
      "### How It Works\n- **Native Disclosure (`<details>` + `<summary>`):** The first child `<summary>` acts as the interactive toggle button (supporting `Enter`, `Space`, and screen-reader expanded/collapsed state announcements automatically). Clicking `<summary>` toggles the boolean `open` attribute on `<details>`, revealing or hiding all sibling children inside `<details>`.\n- **Default Expanded State:** Add `open` (`<details open>`) to render a panel expanded on initial page load.\n- **Exclusive Accordions (`name` Attribute):** Giving several `<details>` elements the same `name=\"faq-group\"` instructs modern browsers to automatically close any previously opened sibling when a new one is opened—just like radio buttons!\n- **Find-in-Page Bonus:** Browsers automatically expand closed `<details>` panels when a user presses `Ctrl+F` and matches text hidden inside them!\n\n### Key Rules & Patterns\n- **Put `<summary>` First Inside `<details>`:** If `<summary>` is omitted, browsers inject a generic `'Details'` label.\n- **Keep `<summary>` Interactive-Free:** Never nest `<a href>` or `<button>` inside `<summary>`—`<summary>` itself is already a button role, and nested buttons confuse screen readers.\n- **Style the Disclosure Triangle with `::marker`:** Customize or replace the default arrow cleanly in CSS via `summary::marker` or `summary { list-style: none; }`.\n\n### Common Mistakes & Fixes\n- **Putting block headings directly as `<summary><h3>Question</h3></summary>` without care:** While HTML5 permits phrasing or heading elements inside `<summary>`, screen readers may strip heading semantics inside a button role in some ATs—keep text concise or check AT behavior.\n- **Rebuilding simple FAQs with `<div onclick>`:** Lacks `Enter`/`Space` keyboard support and `Ctrl+F` auto-expansion. Fix by using `<details>`/`<summary>`.\n- **Expecting `<details name=\"...\">` on separate unrelated pages to sync:** `name` groups `<details>` elements within the same document/root.",
    concepts: [
      {
        term: "<details> & <summary>",
        detail: "Native expandable disclosure widget where <summary> acts as an accessible toggle button controlling the open boolean attribute on <details>.",
      },
      {
        term: "Exclusive Accordion (details[name])",
        detail: "Shared name attribute linking multiple <details> panels so opening one automatically closes all others in the group without JavaScript.",
      },
      {
        term: "Automatic Ctrl+F Expansion",
        detail: "Browsers automatically reveal collapsed <details> contents when a user's Find-in-Page search matches text inside.",
      },
      {
        term: "toggle Event Hook",
        detail: "Optional JavaScript event fired on <details> whenever its open state changes, ideal for lazy-fetching heavy inner content on first expand.",
      },
    ],
    syntaxBlocks: [
      `<!-- Mutually Exclusive Native FAQ Accordion (Zero JavaScript!) -->\n<section aria-labelledby="faq-title">\n  <h2 id="faq-title">Frequently Asked Questions</h2>\n\n  <details name="course-faq" open>\n    <summary>Do I need prior coding experience?</summary>\n    <p>No! Module 1 starts from browser fundamentals and builds step by step.</p>\n  </details>\n\n  <details name="course-faq">\n    <summary>How long do I retain access?</summary>\n    <p>You receive lifetime access to all 60 chapters and updates.</p>\n  </details>\n\n  <details name="course-faq">\n    <summary>Are certificates included?</summary>\n    <p>Yes, verified completion certificates unlock after the portfolio capstone.</p>\n  </details>\n</section>`,
      `<!-- Progressive Disclosure with toggle Event Listener -->\n<details id="api-trace">\n  <summary>Inspect Raw HTTP Response</summary>\n  <pre><code>HTTP/1.1 200 OK\nContent-Type: application/json</code></pre>\n</details>\n<script>\n  document.getElementById("api-trace").addEventListener("toggle", (e) => {\n    console.log("Details expanded:", e.target.open);\n  });\n</script>`,
    ],
    examples:
      "Example 1 — Single-Item Collapsible Code Output:\n<details><summary>View Sample JSON Response</summary><pre><code>{\"ok\":true}</code></pre></details>\n// Output: Renders a collapsed toggle; pressing Space/Enter or clicking expands the JSON block.\n\nExample 2 — Exclusive Group Behavior:\nClicking the second <details name=\"course-faq\">.\n// Output: The first panel's `open` attribute is automatically removed by the browser as the second panel opens.",
    practicalDemo:
      "1. Create `accordion.html` with three `<details name=\"faq\">` items, setting `open` on the first one.\n2. Open the page in Chrome/Edge/Firefox/Safari and click the second `<summary>` to watch the first panel close automatically.\n3. Close all panels, press `Ctrl+F`, and search for a unique word inside the third `<details>`—watch the browser auto-open it.\n4. Navigate solely with `Tab` and `Space`/`Enter` to verify zero-JS keyboard accessibility.",
    realWorldUseCases:
      "Product pricing FAQs, GitHub/API documentation ('Click to view full trace'), mobile filter accordions, and legal terms summaries.",
    summary:
      "Use `<details>` and `<summary>` for native keyboard-accessible disclosures and `Ctrl+F` discoverability, adding shared `name` attributes to create exclusive accordions with zero JavaScript.",
  },
  "Native Modals & Popovers: Dialog & Popover API": {
    introduction:
      "Historically, building a modal dialog or dropdown tooltip properly required manually trapping Tab focus, locking background scrolling, handling `Escape` key dismissal, managing `z-index` wars, and wiring `aria-modal=\"true\"`. One missed edge case left keyboard users trapped behind an invisible overlay.\n\nModern HTML5 ships two native **Top Layer** primitives that eliminate `z-index` hacks and focus bugs: the `<dialog>` element (`showModal()` vs. `show()`) and the declarative **Popover API** (`popover=\"auto\"` / `popovertarget`).",
    explanation:
      "### How It Works\n- **`<dialog>` Element:**\n  - **`dialog.showModal()`:** Opens a true **modal** in the browser's Top Layer (above every `z-index`), renders a styleable `::backdrop`, automatically blocks interaction with everything behind it (**inert** background), traps focus cleanly inside the dialog, and closes on `Escape`!\n  - **`dialog.show()`:** Opens a non-modal floating dialog without locking the rest of the page.\n  - **`<form method=\"dialog\">`:** Submitting a form with `method=\"dialog\"` inside `<dialog>` closes the dialog automatically and passes the clicked button's `value` to `dialog.returnValue`.\n- **Popover API (`popover` + `popovertarget`):**\n  - Add `popover` (defaults to `popover=\"auto\"`) to any menu, toast, or tooltip element, and link a trigger `<button popovertarget=\"menu-id\">`.\n  - `popover=\"auto\"` supports **light dismiss** (clicking outside or pressing `Escape` closes it automatically, and opening another `auto` popover closes the first) with **zero JavaScript**!\n  - `popover=\"manual\"` stays open until explicitly toggled or closed.\n\n### Key Rules & Patterns\n- **Use `<dialog>` (`showModal()`) for Blocking Decisions & Forms; Use `popover` for Menus/Tooltips:** Confirmation prompts and login modals belong in `<dialog>`; dropdown menus, profile cards, and teaching tips belong in `popover`.\n- **Never Use `open` Attribute Directly for Modals:** Writing `<dialog open>` opens a *non-modal* box without `::backdrop` or focus trapping—always open modals via `.showModal()`.\n- **Add `autofocus` Inside `<dialog>` When Helpful:** Placing `autofocus` on the primary input or Cancel button inside `<dialog>` sets initial focus predictably.\n\n### Common Mistakes & Fixes\n- **Fighting `z-index: 99999` inside `overflow: hidden` cards:** Top Layer elements (`showModal()` and `popover`) escape parent `overflow: hidden` and stacking contexts automatically!\n- **Forgetting `returnValue` check on `close` event:** Clicking `Escape` leaves `dialog.returnValue` empty (`\"\"`), so treat non-`'confirm'` returns as cancel.\n- **Using `popover` for mandatory confirmation alerts:** `popover=\"auto\"` light-dismisses on outside click. Fix by using `<dialog>` with `showModal()`.",
    concepts: [
      {
        term: "Browser Top Layer & ::backdrop",
        detail: "A dedicated rendering layer above all z-index stacking contexts used by dialog.showModal() and popovers, with a customizable ::backdrop pseudo-element.",
      },
      {
        term: "showModal() vs. show()",
        detail: "showModal() enforces modal inertness, backdrop, focus management, and Escape dismissal; show() displays a non-blocking dialog.",
      },
      {
        term: "form[method='dialog'] & returnValue",
        detail: "Closes an enclosing <dialog> cleanly on submit without network requests and records the clicked submit button's value.",
      },
      {
        term: "Declarative Popover API (popover & popovertarget)",
        detail: "Zero-JS HTML attributes for Top-Layer dropdowns, tooltips, and menus featuring automatic light-dismiss and Escape handling.",
      },
    ],
    syntaxBlocks: [
      `<!-- Native Modal Dialog with Backdrop & Form Return Value -->\n<button id="open-del" type="button">Delete Account</button>\n\n<dialog id="confirm-dialog" aria-labelledby="dlg-title">\n  <h2 id="dlg-title">Confirm Deletion</h2>\n  <p>This action permanently removes your workspace.</p>\n  <form method="dialog">\n    <button value="cancel" autofocus>Cancel</button>\n    <button value="confirm">Delete Forever</button>\n  </form>\n</dialog>\n\n<script>\n  const dlg = document.getElementById("confirm-dialog");\n  document.getElementById("open-del").addEventListener("click", () => dlg.showModal());\n  dlg.addEventListener("close", () => console.log("Dialog result:", dlg.returnValue));\n</script>`,
      `<!-- Zero-JS Declarative Popover Menu -->\n<button type="button" popovertarget="user-menu">Account Menu</button>\n\n<div id="user-menu" popover="auto">\n  <ul>\n    <li><a href="/profile">Profile</a></li>\n    <li><a href="/billing">Billing</a></li>\n    <li><button type="button" popovertarget="user-menu" popovertargetaction="hide">Close</button></li>\n  </ul>\n</div>`,
    ],
    examples:
      "Example 1 — Light-Dismissing a Popover:\nClick \"Account Menu\", then click anywhere outside the menu (or press Esc).\n// Output: The popover closes automatically without a single document.addEventListener('click') handler.\n\nExample 2 — Capturing Modal Confirmation:\nUser clicks \"Delete Forever\" inside <form method=\"dialog\">.\n// Output: Dialog closes and dlg.returnValue logs \"confirm\".",
    practicalDemo:
      "1. Create `dialog-popover.html` containing both a `<dialog>` modal (with `form method=\"dialog\"` Cancel/Confirm buttons) and a `popover=\"auto\"` menu.\n2. Style `dialog::backdrop { background: rgb(15 23 42 / 0.6); backdrop-filter: blur(2px); }`.\n3. Open the `<dialog>` via `showModal()`, try pressing `Tab` repeatedly to confirm focus stays inside the modal, and press `Escape` to dismiss.\n4. Click the `popovertarget` button to open the menu, then click blank page space to watch zero-JS light dismiss work.",
    realWorldUseCases:
      "Destructive confirmation modals, cookie preference drawers, user avatar dropdown menus, and rich UI tooltips.",
    summary:
      "Use `<dialog>` with `showModal()` and `<form method=\"dialog\">` for blocking confirmations, and `popover=\"auto\"` with `popovertarget` for zero-JS Top-Layer menus and tooltips.",
  },
  "Search Landmarks & Multi-Region Page Architecture": {
    introduction:
      "For over a decade, developers had `<header>`, `<nav>`, `<main>`, `<aside>`, and `<footer>`, yet search bars had to borrow `role=\"search\"` on a `<form>` or `<div>` because no dedicated HTML element existed. The HTML Living Standard solved this gap with the native **`<search>`** landmark element.\n\nAt the same time, building complex dashboards, news portals, or multi-article feeds requires knowing when `<header>` and `<footer>` act as page-wide landmarks versus scoped headers/footers inside `<article>` or `<section>`—ensuring assistive landmark trees stay clean and navigable.",
    explanation:
      "### How It Works\n- **`<search>` Landmark Element:** Wraps controls that perform a site search, table filter, or command lookup (`<search><form><label>...</label><input type=\"search\"><button>Search</button></form></search>`). It automatically maps to the ARIA `search` landmark role without needing `role=\"search\"`!\n- **Top-Level vs. Scoped `<header>` and `<footer>`:**\n  - Direct children of `<body>` (not inside `<article>`, `<aside>`, `<main>`, `<nav>`, or `<section>`) map to the global **Banner** (`<header>`) and **Contentinfo** (`<footer>`) landmarks.\n  - When placed **inside** an `<article>` or `<section>` (e.g., an article byline `<header>` or tags/share `<footer>`), they serve purely as structural grouping without creating duplicate global Banner/Contentinfo landmarks.\n- **Landmark Coverage Rule:** Aim for 100% of visible page content in production apps to live inside one of the core landmarks (`<header>`, `<nav>`, `<main>`, `<search>`, `<aside>`, `<footer>`) so nothing floats as orphaned body text.\n\n### Key Rules & Patterns\n- **Label Multiple `<search>` Landmarks:** If a page has both a Global Site Search in the header and a Filter Table Search inside `<main>`, add `aria-label=\"Site\"` and `aria-label=\"Filter employees\"`.\n- **Keep Only One Visible `<main>` Per Page:** `<main>` must never sit inside `<article>`, `<aside>`, `<header>`, `<footer>`, or `<nav>`.\n- **Keep `<search>` Inside `<header>` or `<main>`, Not `<nav>`:** Search is a `search` landmark, separate from navigation links (`<nav>`).\n\n### Common Mistakes & Fixes\n- **Placing `<header>` inside `<main>` expecting it to be the global site banner:** Inside `<main>`, `<header>` loses its global `banner` landmark role. Fix by placing the site `<header>` as a sibling above `<main>`.\n- **Wrapping the entire `<header>` inside `<nav>`:** Site logo, search, and login controls are not all navigation lists. Fix by nesting `<nav>` and `<search>` inside `<header>`.\n- **Leaving orphaned cookie banners or copyright text outside landmarks:** Fix by placing copyright in `<footer>` and dialogs in `<dialog>` or `<aside>`.",
    concepts: [
      {
        term: "<search> Landmark Element",
        detail: "Modern HTML element dedicated to site search forms, catalog filters, and search results, mapping natively to the ARIA search landmark.",
      },
      {
        term: "Global vs. Scoped <header>/<footer>",
        detail: "Top-level <header>/<footer> act as page-wide banner/contentinfo landmarks; nested inside <article>/<section> they remain local wrappers.",
      },
      {
        term: "100% Landmark Coverage",
        detail: "Accessibility architecture principle ensuring all visible content resides within header, nav, main, search, aside, or footer regions.",
      },
      {
        term: "Disambiguating Sibling Landmarks",
        detail: "Using aria-label or aria-labelledby whenever two landmarks of the same type (e.g. two <nav> or two <search> regions) appear on one page.",
      },
    ],
    syntaxBlocks: [
      `<!-- Complete Multi-Region Page Architecture with <search> -->\n<body>\n  <header>\n    <a href="/">VINIX Docs</a>\n    <search aria-label="Site documentation">\n      <form action="/search">\n        <label for="site-q" class="sr-only">Search docs</label>\n        <input id="site-q" name="q" type="search" placeholder="Search 60 chapters...">\n        <button type="submit">Search</button>\n      </form>\n    </search>\n    <nav aria-label="Primary">\n      <ul><li><a href="/html">HTML</a></li><li><a href="/css">CSS</a></li></ul>\n    </nav>\n  </header>\n\n  <main id="main-content" tabindex="-1">\n    <article>\n      <header><!-- Scoped article header (NOT a global banner!) -->\n        <h1>Landmark Architecture</h1>\n        <p>By Editorial Team</p>\n      </header>\n      <p>Body content...</p>\n      <footer><!-- Scoped article footer (NOT global contentinfo!) -->\n        <p>Tags: HTML5, A11y</p>\n      </footer>\n    </article>\n  </main>\n\n  <aside aria-label="Related guides"><h2>Next Up</h2></aside>\n  <footer><p>&copy; 2026 VINIX Technology</p></footer>\n</body>`,
      `<!-- Secondary In-Page Filter <search> Landmark -->\n<section aria-labelledby="catalog-heading">\n  <h2 id="catalog-heading">Module Directory</h2>\n  <search aria-label="Filter modules">\n    <label for="mod-filter">Filter by topic</label>\n    <input id="mod-filter" type="search" placeholder="e.g. ARIA, SVG, Canvas">\n  </search>\n</section>`,
    ],
    examples:
      "Example 1 — Checking Landmark Tree in Chrome DevTools:\nOpen Elements -> Accessibility pane on the snippet above.\n// Output: Shows top-level landmarks: banner (<header>), search (Site documentation), navigation (Primary), main, complementary (Related guides), contentinfo (<footer>)—with NO duplicate banner/contentinfo from the inner <article>!\n\nExample 2 — Disambiguating Dual <search> Landmarks:\n<search aria-label=\"Site documentation\"> alongside <search aria-label=\"Filter modules\">.\n// Output: Screen reader landmark menus list two distinct named search regions instead of two ambiguous \"search\" entries.",
    practicalDemo:
      "1. Create `landmarks.html` using the full architecture above, including `<header>`, `<search aria-label=\"Site\">`, `<nav>`, `<main>` (with an `<article>` having its own scoped `<header>`/`<footer>`), `<aside>`, and page `<footer>`.\n2. Open Chrome DevTools -> Accessibility -> Full-page accessibility tree (or Accessibility panel) and verify `<search>` registers with role `search`.\n3. Confirm the `<article>`'s internal `<header>` and `<footer>` do NOT create duplicate `banner` or `contentinfo` landmarks.\n4. Add a second `<search aria-label=\"Filter table\">` inside `<main>` and verify both search landmarks have distinct accessible names.",
    realWorldUseCases:
      "Documentation portals (MDN, React Docs), e-commerce storefronts (header site search + sidebar facet filter `<search>`), and enterprise admin consoles.",
    summary:
      "Adopt the native `<search>` element for search and filter widgets, organize all page content cleanly inside top-level landmarks, and distinguish global `<header>`/`<footer>` landmarks from scoped ones inside `<article>`.",
  },
  "Iframe Security: Sandbox, Allow & CSP Integration": {
    introduction:
      "Embedding third-party widgets—YouTube videos, Stripe checkout frames, CodePen sandboxes, or user-submitted HTML previews—exposes your host page to clickjacking, top-frame navigation hijacking, and unauthorized access to microphones, cameras, or geolocation. Leaving a raw `<iframe>` unrestricted grants embedded third-party origins far more power than necessary.\n\nModern HTML5 enforces **least-privilege embedding** through granular `sandbox` tokens, the Permissions Policy `allow` attribute, `srcdoc` inline sandboxing, and `referrerpolicy` controls paired with server-side Content Security Policy (`frame-ancestors`).",
    explanation:
      "### How It Works\n- **`sandbox` Attribute:** Adding bare `sandbox` locks down everything inside the iframe (blocks scripts, forms, popups, top navigation, and treats the frame as a unique opaque origin). You then re-enable **only** required capabilities:\n  - `allow-scripts`: Permits JavaScript execution.\n  - `allow-forms`: Allows form submissions.\n  - `allow-same-origin`: Restores the iframe's real origin (so it can read its own cookies/localStorage).\n  - `allow-popups`: Permits `target=\"_blank\"` links.\n- **Permissions Policy (`allow`):** Explicitly delegates sensitive hardware APIs (`allow=\"fullscreen; clipboard-write; encrypted-media\"` or `allow=\"camera 'none'; microphone 'none'\"`).\n- **`srcdoc` Inline Frames:** Renders raw HTML strings directly inside a sandboxed iframe (`<iframe sandbox srcdoc=\"<p>Preview</p>\">`)—ideal for live HTML playgrounds and untrusted email viewers.\n- **`referrerpolicy` & `title`:** `referrerpolicy=\"strict-origin-when-cross-origin\"` or `\"no-referrer\"` prevents leaking sensitive URL paths/tokens in the `Referer` header; `title` is mandatory for screen readers.\n\n### Key Rules & Patterns\n- **CRITICAL SECURITY RULE — Never Combine `allow-scripts` + `allow-same-origin` on Same-Origin Untrusted Content:** If an untrusted iframe runs on your **own** domain with both `allow-scripts` and `allow-same-origin`, its JavaScript can reach into `window.parent.document` and **remove its own `sandbox` attribute**!\n- **Keep User Previews on a Separate Origin OR Omit `allow-same-origin`:** Without `allow-same-origin`, sandboxed JS runs in a null/opaque origin isolated from your site's cookies and `localStorage`.\n- **Defend Your Own App Against Clickjacking:** Have your server emit `Content-Security-Policy: frame-ancestors 'none'` (or `'self'`) so attackers cannot iframe your login or banking buttons.\n\n### Common Mistakes & Fixes\n- **Combining `sandbox=\"allow-scripts allow-same-origin\"` on user-uploaded HTML:** Completely bypasses sandboxing! Fix by omitting `allow-same-origin` or hosting user HTML on a separate sandbox domain.\n- **Omitting `title` on `<iframe>`:** Fails WCAG 4.1.2. Fix by adding a clear label like `title=\"Interactive CSS Grid Demo\"`.\n- **Forgetting `loading=\"lazy\"` on below-the-fold embeds:** Heavy YouTube/map iframes delay initial page load. Fix by adding `loading=\"lazy\"`.",
    concepts: [
      {
        term: "Least-Privilege sandbox Tokens",
        detail: "Default-deny iframe lockdown selectively granting allow-scripts, allow-forms, or allow-popups only as required.",
      },
      {
        term: "The allow-scripts + allow-same-origin Trap",
        detail: "Granting both tokens to a same-origin iframe lets embedded JavaScript escape sandboxing via window.parent DOM manipulation.",
      },
      {
        term: "Permissions Policy allow Attribute",
        detail: "Controls browser feature delegation (fullscreen, camera, microphone, geolocation, payment) into embedded iframes.",
      },
      {
        term: "srcdoc & referrerpolicy",
        detail: "srcdoc embeds inline HTML snippets safely inside a sandbox; referrerpolicy limits sensitive path leakage in cross-origin HTTP headers.",
      },
    ],
    syntaxBlocks: [
      `<!-- Secure Sandbox for Untrusted User HTML Preview (No allow-same-origin!) -->\n<iframe\n  title="User HTML Preview"\n  sandbox="allow-scripts"\n  referrerpolicy="no-referrer"\n  srcdoc="<h1>Preview</h1><script>document.body.append(' (JS runs safely in opaque origin)');</script>"\n  width="600"\n  height="240"\n></iframe>`,
      `<!-- Privacy-Hardened Embedded Video Player -->\n<iframe\n  title="HTML5 Accessibility Lecture"\n  src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"\n  width="560"\n  height="315"\n  loading="lazy"\n  referrerpolicy="strict-origin-when-cross-origin"\n  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"\n  allowfullscreen\n></iframe>`,
    ],
    examples:
      "Example 1 — Safe Opaque Origin Isolation:\n<iframe sandbox=\"allow-scripts\" srcdoc=\"<script>try{console.log(parent.document)}catch(e){console.log('Blocked:', e.name)}</script>\"></iframe>\n// Output: Logs \"Blocked: SecurityError\"—confirming embedded scripts cannot access parent cookies or DOM.\n\nExample 2 — Restricting Clipboard & Camera on Third-Party Widget:\n<iframe src=\"https://partner.example.com/widget\" allow=\"camera 'none'; microphone 'none'; geolocation 'none'\"></iframe>\n// Output: Even if the user previously trusted partner.example.com, the embedded frame is denied camera/mic/location access.",
    practicalDemo:
      "1. Create `iframe-security.html` with a `<iframe sandbox=\"allow-scripts\" title=\"Sandboxed test\" srcdoc=\"...\">` attempting to access `window.parent.document.title` and `localStorage`.\n2. Open DevTools Console and verify the browser throws a `SecurityError` blocking parent DOM and storage access.\n3. Add a second `<iframe>` with `sandbox=\"\"` (completely locked) containing a `<form>` and `<script>` to verify both script execution and form submission are blocked.\n4. Add `loading=\"lazy\"` and `referrerpolicy=\"no-referrer\"` to a third-party map/video embed and verify attributes in DevTools Elements.",
    realWorldUseCases:
      "Online coding sandboxes (CodePen, StackBlitz), webmail HTML message viewers, payment processor frames, and privacy-hardened video/map embeds.",
    summary:
      "Lock down `<iframe>` embeds using `sandbox`, `allow`, `referrerpolicy`, and `title`, and never combine `allow-scripts` with `allow-same-origin` on untrusted same-origin content.",
  },
  "HTML Entities, Unicode & Character Escaping": {
    introduction:
      "Because HTML uses `<`, `>`, `&`, and `\"` as syntactic delimiters, writing `5 < 10 && x > 3` or displaying raw HTML snippets inside documentation without escaping risks breaking the DOM—or worse, opening **Cross-Site Scripting (XSS)** vulnerabilities when user-supplied text injects unintended `<script>` or `<img onerror=...>` tags.\n\nUnderstanding HTML character references (named, decimal, and hex entities), UTF-8 Unicode direct input versus entities, non-breaking spaces (`&nbsp;`), typographic punctuation (`&mdash;`, `&ndash;`), and context-aware escaping keeps both your typography crisp and your templates secure.",
    explanation:
      "### How It Works\n- **Reserved HTML Syntax Characters:** Five characters must always be escaped in HTML text and attribute values:\n  - `&lt;` (`<`), `&gt;` (`>`), `&amp;` (`&`), `&quot;` (`\"`), and `&#39;` / `&apos;` (`'`).\n- **Named vs. Numeric Entities:** Named entities (`&copy;` for `©`, `&mdash;` for `—`, `&nbsp;` for non-breaking space) map to Unicode code points. Numeric decimal (`&#8377;` for `₹`) and hexadecimal (`&#x20B9;`) work for **every** Unicode code point even without a named alias.\n- **UTF-8 Direct Characters vs. Entities:** Because modern documents declare `<meta charset=\"UTF-8\">`, you can type `₹`, `€`, `—`, or `🚀` directly in HTML files—except for invisible characters (`&nbsp;`, `&zwj;`) and HTML syntax delimiters (`<`, `>`, `&`, quotes) which **must** stay entities.\n- **XSS Output Encoding:** When servers or template engines render untrusted user input (`user.bio`), escaping `<` -> `&lt;`, `>` -> `&gt;`, `&` -> `&amp;`, `\"` -> `&quot;`, and `'` -> `&#39;` forces the browser to treat attacker payloads as harmless text instead of executable DOM nodes.\n\n### Key Rules & Patterns\n- **Escape `&` Inside URL Attributes When Writing Raw HTML:** Write `<a href=\"/search?a=1&amp;b=2\">` in hand-authored HTML so `&copy` or `&reg` inside query strings aren't accidentally misparsed as entities!\n- **Use `&nbsp;` Strategically (Not for Layout Padding):** Place `&nbsp;` between a number and its unit (`100&nbsp;km`, `Ctrl&nbsp;+&nbsp;S`) so they never split awkwardly across lines—never type `&nbsp;&nbsp;&nbsp;&nbsp;` for indentation!\n- **Know Dash Semantics:** Hyphen `-` for compound words (`real-time`), en-dash `&ndash;` (`–`) for ranges (`Pages 10–25`), em-dash `&mdash;` (`—`) for parenthetical breaks.\n\n### Common Mistakes & Fixes\n- **Typing `&nbsp;&nbsp;&nbsp;` to push buttons apart:** Breaks responsive wrapping and screen readers. Fix with CSS `gap` or `margin`.\n- **Concatenating raw user input into `innerHTML`:** Enables XSS injection (`<img src=x onerror=alert(1)>`). Fix by using `textContent` or HTML-escaping the 5 reserved characters.\n- **Writing `5 < 10` unescaped near letters (`x<y`):** The parser treats `<y` as an unclosed HTML tag! Fix by writing `x &lt; y`.",
    concepts: [
      {
        term: "The 5 Escaped Syntax Characters",
        detail: "&lt; (<), &gt; (>), &amp; (&), &quot; (\"), and &#39; (') prevent literal characters from being parsed as HTML markup or attribute boundaries.",
      },
      {
        term: "Named vs. Decimal/Hex Entities",
        detail: "Named shortcuts like &mdash; or &copy; alongside universal numeric code points like &#8377; or &#x1F680; covering all Unicode.",
      },
      {
        term: "Non-Breaking Space (&nbsp;)",
        detail: "U+00A0 space character that prevents awkward line breaks between tightly coupled tokens like '10 MB' or 'Dr. Rao'.",
      },
      {
        term: "XSS Output Escaping",
        detail: "Converting untrusted user strings into entity-escaped text before HTML insertion so injected tags cannot execute scripts.",
      },
    ],
    syntaxBlocks: [
      `<!-- Escaping HTML Delimiters, Typography & Units -->\n<p>Inequality rule: <code>a &lt; b &amp;&amp; b &gt; 0</code></p>\n<p>HTML5 &mdash; the modern standard (Chapters 1&ndash;60) &copy; 2026 VINIX.</p>\n<p>Max upload size is 25&nbsp;MB at &#8377;499/month.</p>\n\n<!-- Safe Query Parameters in Hand-Written HTML -->\n<a href="/catalog?category=html&amp;level=beginner">Browse Beginner HTML</a>`,
      `<!-- Safe Text Insertion vs. Dangerous Unescaped HTML -->\n<div id="bio"></div>\n<script>\n  const untrustedBio = '<img src=x onerror="alert(1)">Hello!';\n  // SAFE: textContent automatically neutralizes HTML tags\n  document.getElementById("bio").textContent = untrustedBio;\n</script>`,
    ],
    examples:
      "Example 1 — Query Param Entity Collision:\n<a href=\"/items?id=1&copy=true\">\n// Output hazard: Without &amp;, legacy parsers could see &copy inside the URL; writing &amp;copy=true guarantees literal \"&copy=true\".\n\nExample 2 — Preventing Unit Orphaning:\n<p>Download size: 42&nbsp;GB</p>\n// Output: \"42\" and \"GB\" always wrap together onto the next line rather than splitting \"42\" at the end of line 1.",
    practicalDemo:
      "1. Create `entities.html` displaying a math expression (`x < y && y > 0`), numeric currency (`&#8377;`), en-dash page range (`1&ndash;20`), em-dash pause, and `100&nbsp;km` inside a narrow `140px` box.\n2. Notice how `100 km` wraps together cleanly onto line 2.\n3. Add a `<script>` rendering `\"<b>Not bold</b>\"` via `.textContent` and inspect the DOM to verify it renders as safe literal text.\n4. Run the file through W3C Nu HTML Checker to confirm zero unescaped `&` or `<` warnings.",
    realWorldUseCases:
      "CMS rich-text sanitizers, technical documentation rendering code snippets, server-side template engines (EJS, Jinja2, JSX), and editorial publishing.",
    summary:
      "Always escape `<`, `>`, `&`, `\"`, and `'` in HTML syntax and untrusted data, rely on UTF-8 for normal international text, use `&nbsp;` only to glue inseparable tokens, and prefer `.textContent` for dynamic user strings.",
  },
  "Web Components: Template, Slot & Shadow DOM Markup": {
    introduction:
      "Modern frontend design systems share reusable UI primitives—alert banners, pricing cards, user badges—across React, Vue, and vanilla pages. Standard HTML5 includes native component primitives directly inside the browser platform: `<template>`, `<slot>`, Custom Elements (`<vinix-card>`), and **Declarative Shadow DOM** (`<template shadowrootmode=\"open\">`).\n\nEven when working primarily in markup without heavy build pipelines, understanding how `<template>` holds inert DOM fragments, how `<slot>` projects light-DOM user content, and how Declarative Shadow DOM renders encapsulated styles server-side unlocks framework-independent component engineering.",
    explanation:
      "### How It Works\n- **`<template>` (Inert Blueprints):** Content placed inside `<template>` is parsed by the browser for validity, yet remains **completely inert**: images inside `<template>` do NOT download, scripts do NOT execute, and elements do NOT render until JavaScript clones `template.content.cloneNode(true)` into the live document.\n- **`<slot>` (Content Projection):** Placed inside a component's Shadow DOM to reserve insertion points for caller-supplied markup. An unnamed `<slot></slot>` catches default children (and renders fallback text if empty), while `<slot name=\"header\">` catches elements carrying `slot=\"header\"`.\n- **Declarative Shadow DOM (`shadowrootmode`):** Modern HTML5 allows attaching encapsulated Shadow DOM **purely in HTML**—no `attachShadow()` JavaScript required on initial render! Placing `<template shadowrootmode=\"open\">` directly inside a host element turns that `<template>` into an active Shadow Root during HTML parsing.\n\n### Key Rules & Patterns\n- **Custom Element Tag Names Must Contain a Hyphen:** Always name custom tags with at least one hyphen (`<vinix-badge>`, `<app-card>`) so they never collide with current or future built-in HTML tags.\n- **Use Declarative Shadow DOM for SSR / Zero-Flash Components:** Styles inside `<template shadowrootmode=\"open\"><style>...</style>...</template>` apply immediately on first paint without waiting for JS hydration.\n- **Provide Fallback Content Inside `<slot>`:** `<slot name=\"cta\">Default Action</slot>` displays cleanly whenever the caller omits a matching `slot=\"cta\"` child.\n\n### Common Mistakes & Fixes\n- **Querying inside `<template>` with `template.querySelector(...)`:** `<template>` children live on `template.content` (`DocumentFragment`), not directly on `template`. Fix by accessing `template.content.cloneNode(true)`.\n- **Trying to put `slot=\"title\"` on deeply nested children:** Only direct light-DOM children of the Shadow Host match `<slot name=\"title\">`! Fix by putting `slot=\"title\"` on the direct child.\n- **Naming a custom component `<card>` without a hyphen:** Browsers treat single-word tags as `HTMLUnknownElement`. Fix with `<my-card>`.",
    concepts: [
      {
        term: "<template> Inert Fragment",
        detail: "Holds parsed-but-inactive HTML markup (images don't fetch, scripts don't run) ready to be cloned efficiently via JS.",
      },
      {
        term: "<slot> & Named Slots",
        detail: "Placeholder outlets inside a Shadow Root that project caller-provided light-DOM elements by slot name or into a default unnamed slot.",
      },
      {
        term: "Declarative Shadow DOM",
        detail: "Using <template shadowrootmode='open'> directly inside HTML to construct encapsulated Shadow Roots at parse time without JavaScript.",
      },
      {
        term: "Hyphenated Custom Element Rule",
        detail: "Requirement that custom HTML tag names contain a hyphen (e.g. <user-badge>) to distinguish them from native HTML elements.",
      },
    ],
    syntaxBlocks: [
      `<!-- Declarative Shadow DOM with Scoped CSS & Named Slots (Zero JS!) -->\n<vinix-callout>\n  <template shadowrootmode="open">\n    <style>\n      .box { border-left: 4px solid #2563eb; padding: 12px 16px; background: #eff6ff; border-radius: 6px; }\n      h3 { margin: 0 0 6px; font-size: 1rem; }\n    </style>\n    <div class="box">\n      <h3><slot name="title">Notice</slot></h3>\n      <slot>No details provided.</slot>\n    </div>\n  </template>\n\n  <span slot="title">HTML5 Pro Tip</span>\n  <p>Declarative Shadow DOM styles stay encapsulated and never leak outside!</p>\n</vinix-callout>`,
      `<!-- Classic Reusable <template> Cloned via JavaScript -->\n<template id="row-tpl">\n  <li><strong class="name"></strong> — <span class="role"></span></li>\n</template>\n<ul id="team-list"></ul>\n<script>\n  const tpl = document.getElementById("row-tpl");\n  const clone = tpl.content.cloneNode(true);\n  clone.querySelector(".name").textContent = "Meera";\n  clone.querySelector(".role").textContent = "Staff Frontend";\n  document.getElementById("team-list").appendChild(clone);\n</script>`,
    ],
    examples:
      "Example 1 — Style Encapsulation Check:\nAdd <style>h3 { color: red; }</style> outside <vinix-callout> and inspect the callout's <h3>.\n// Output: The outer global red rule does NOT bleed into the Declarative Shadow DOM's <h3>!\n\nExample 2 — Inert <template> Network Check:\n<template><img src=\"heavy-4k.jpg\"></template>\n// Output: DevTools Network tab makes 0 requests for heavy-4k.jpg until the template is cloned into the live DOM.",
    practicalDemo:
      "1. Create `web-components.html` containing a `<vinix-callout>` with `<template shadowrootmode=\"open\">`, scoped `<style>`, and a named + default `<slot>`.\n2. Add a global `<style>h3 { color: crimson; }</style>` in `<head>` plus a regular `<h3>Outside</h3>` below the component to prove Shadow DOM style isolation.\n3. Add an inert `<template id=\"badge-tpl\">` with an `<img>` and clone it twice into a `<ul>` via `tpl.content.cloneNode(true)`.\n4. Inspect `#shadow-root (open)` inside Chrome DevTools Elements to view slot assignment links.",
    realWorldUseCases:
      "Cross-framework enterprise design systems (Shoelace, Lit, Spectrum Web Components), SSR micro-frontends, and embedded third-party widgets immune to host CSS conflicts.",
    summary:
      "Use `<template>` for inert reusable DOM blueprints, `<slot>` for clean content projection, and `<template shadowrootmode=\"open\">` for zero-JS encapsulated Shadow DOM components.",
  },
  "Microdata, JSON-LD & Structured Schema Markup": {
    introduction:
      "Search engines, AI answer engines, and shopping aggregators don't just read visible headings—they parse structured **Schema.org** metadata embedded inside HTML to display rich search snippets such as star ratings, course durations, recipe cook times, event dates, and FAQ accordions directly on Google results pages.\n\nHTML supports structured data in two primary forms: **JSON-LD** inside `<script type=\"application/ld+json\">` (recommended by Google) and inline HTML **Microdata** attributes (`itemscope`, `itemtype`, `itemprop`). Knowing both makes your pages eligible for rich results and machine-readable indexing.",
    explanation:
      "### How It Works\n- **JSON-LD (`<script type=\"application/ld+json\">`):** Places a clean JSON object describing a `Schema.org` entity (`Course`, `Article`, `Product`, `FAQPage`, `BreadcrumbList`, `Person`) inside `<head>` or `<body>`. Because it sits inside a `type=\"application/ld+json\"` script tag, browsers do **not** execute it as JavaScript—search crawlers read it independently of visual CSS/DOM nesting!\n- **HTML Microdata (`itemscope`, `itemtype`, `itemprop`):** Attaches Schema.org properties directly onto existing visible HTML elements:\n  - `itemscope` creates a structured item container.\n  - `itemtype=\"https://schema.org/Product\"` specifies the Schema.org vocabulary.\n  - `itemprop=\"name\"`, `itemprop=\"price\"` annotate individual child tags (including `<meta itemprop=\"priceCurrency\" content=\"USD\">` for invisible values).\n\n### Key Rules & Patterns\n- **Prefer JSON-LD for Maintainability:** Separating structured JSON from UI layout markup prevents CSS refactors from accidentally breaking `itemscope` nesting.\n- **Structured Data Must Match Visible Page Content:** Never put fake 5-star reviews or hidden keywords inside JSON-LD that don't actually exist on the visible page—search engines penalize misleading structured data.\n- **Validate JSON Syntax Strictly:** Trailing commas or unescaped quotes break JSON-LD parsing completely.\n\n### Common Mistakes & Fixes\n- **Leaving a trailing comma inside `application/ld+json`:** Valid in JS objects, invalid in strict JSON! Fix by linting JSON-LD with a JSON validator or Rich Results Test.\n- **Using `itemprop` without an enclosing `itemscope`:** Floating `itemprop` attributes fail Microdata parsers. Fix by placing `itemscope itemtype=\"...\"` on the parent container.\n- **Putting `Product` ratings on a generic marketing homepage:** Schema must reflect the specific page's primary entity.",
    concepts: [
      {
        term: "JSON-LD (<script type='application/ld+json'>)",
        detail: "Google's preferred structured data format embedding Schema.org JSON objects cleanly without coupling to visual HTML layout tags.",
      },
      {
        term: "Schema.org Vocabularies",
        detail: "Standardized entity types (Article, Course, Product, Offer, FAQPage, BreadcrumbList) recognized by Google, Bing, and AI crawlers.",
      },
      {
        term: "Microdata (itemscope, itemtype, itemprop)",
        detail: "Inline HTML attributes annotating visible DOM nodes directly with machine-readable semantic entity types and fields.",
      },
      {
        term: "Rich Results Eligibility",
        detail: "Enhanced search listings featuring prices, availability badges, ratings, breadcrumbs, and course metadata driven by valid structured markup.",
      },
    ],
    syntaxBlocks: [
      `<!-- Recommended: Course Schema via JSON-LD inside <head> or <body> -->\n<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Course",\n  "name": "HTML5 Engineering Mastery",\n  "description": "60-chapter practical HTML5 curriculum covering semantics, forms, graphics, and accessibility.",\n  "provider": {\n    "@type": "Organization",\n    "name": "VINIX Technology",\n    "sameAs": "https://vinix.edu"\n  }\n}\n</script>`,
      `<!-- Inline HTML Microdata on a Visible Product Card -->\n<article itemscope itemtype="https://schema.org/Product">\n  <h2 itemprop="name">Mechanical Keyboard Pro</h2>\n  <p itemprop="description">Hot-swappable wireless tactile keyboard.</p>\n  <div itemprop="offers" itemscope itemtype="https://schema.org/Offer">\n    <meta itemprop="priceCurrency" content="USD">\n    <span itemprop="price" content="129.00">$129.00</span>\n    <link itemprop="availability" href="https://schema.org/InStock">In Stock\n  </div>\n</article>`,
    ],
    examples:
      "Example 1 — BreadcrumbList JSON-LD Output:\nIncluding @type: \"BreadcrumbList\" with itemListElement array.\n// Output: Google Search replaces raw URL paths with clickable \"vinix.edu > Courses > HTML\" breadcrumb trails.\n\nExample 2 — Parsing JSON-LD in DevTools Console:\nJSON.parse(document.querySelector('script[type=\"application/ld+json\"]').textContent)\n// Output: Immediately verifies your JSON-LD has zero syntax errors and logs the structured Course object.",
    practicalDemo:
      "1. Create `schema-markup.html` with a `<script type=\"application/ld+json\">` block describing a `Course` or `Article` whose title and description match the visible `<h1>` and `<p>`.\n2. Below it, create a visible product card annotated with `itemscope`, `itemtype=\"https://schema.org/Product\"`, and `itemprop` attributes.\n3. Run `JSON.parse(document.querySelector('script[type=\"application/ld+json\"]').textContent)` in DevTools Console to confirm strict JSON validity.\n4. Copy your HTML into Google's Rich Results Test or Schema.org Validator to inspect parsed entities.",
    realWorldUseCases:
      "E-commerce product pages (price/stock rich snippets), recipe blogs, job boards (`JobPosting`), event ticketing, and online course directories.",
    summary:
      "Embed Schema.org structured data using `<script type=\"application/ld+json\">` (or inline Microdata `itemscope`/`itemprop`), ensuring every field accurately mirrors visible page content and parses as strict JSON.",
  },
  "Inline SVG Mastery: Paths, Symbols & Icon Sprites": {
    introduction:
      "Modern interfaces render crisp icons, brand logos, data sparklines, and geometric dividers at infinite Retina resolution using **SVG (Scalable Vector Graphics)**. While beginners copy-paste the same 20-line `<svg>` path ten times across a navbar or button grid—bloating HTML size and duplicating DOM nodes—production engineers build reusable **SVG Symbol Sprites** and theme-aware `currentColor` icons.\n\nMastering `<defs>`, `<symbol>`, `<use href>`, `viewBox` scaling, `preserveAspectRatio`, `currentColor`, and SVG accessibility (`<title>`, `aria-hidden=\"true\"`) gives you razor-sharp vector UI components with minimal HTML footprint.",
    explanation:
      "### How It Works\n- **Reusable Icon Sprites (`<defs>` + `<symbol>` + `<use>`):** Define each icon once inside a hidden `<svg hidden aria-hidden=\"true\">` sprite using `<symbol id=\"icon-search\" viewBox=\"0 0 24 24\">...</symbol>`. Anywhere on the page, render instances in one line: `<svg class=\"icon\" aria-hidden=\"true\"><use href=\"#icon-search\"></use></svg>`.\n- **`currentColor` Theme Inheritance:** Setting `fill=\"currentColor\"` or `stroke=\"currentColor\"` inside an SVG causes the vector icon to inherit the parent button or link's CSS `color` automatically—including `:hover` and dark mode transitions!\n- **`viewBox` & `preserveAspectRatio`:** `viewBox=\"0 0 24 24\"` establishes internal coordinate units independent of CSS `width`/`height`. `preserveAspectRatio=\"xMidYMid meet\"` (default) scales proportionally without distortion, while `\"none\"` stretches (handy for decorative waves).\n- **SVG Accessibility Rules:**\n  - **Decorative / Icon Next to Text (`<button><svg aria-hidden=\"true\">...</svg> Save</button>`):** Hide the SVG with `aria-hidden=\"true\"` so screen readers just read `'Save'` cleanly.\n  - **Standalone Meaningful Icon (`<svg role=\"img\" aria-labelledby=\"chart-t\"><title id=\"chart-t\">Revenue up 20%</title>...</svg>`):** Expose `role=\"img\"` and `<title>`.\n\n### Key Rules & Patterns\n- **Never Use `display: none` on the Hidden SVG Sprite Container if It Holds `<linearGradient>`:** `display: none` can break SVG gradient/filter references in some browsers—prefer `width=\"0\" height=\"0\" style=\"position:absolute\"` or `hidden` for plain path symbols.\n- **Keep `focusable=\"false\"` / `aria-hidden=\"true\"` on Decorative Button Icons:** Prevents duplicate Tab stops or noisy announcements.\n- **Prefer `<use href=\"#id\">` Over Deprecated `xlink:href`:** Modern browsers all support standard `href`.\n\n### Common Mistakes & Fixes\n- **Hardcoding `fill=\"#000000\"` inside icon symbols:** Prevents dark-mode buttons from turning the icon white. Fix by replacing `#000000` with `currentColor`.\n- **Omitting `viewBox` on `<symbol>`:** `<use>` fails to scale the icon when CSS changes `width`/`height`. Fix by always declaring `viewBox` on `<symbol>`.\n- **Putting `<svg>` inside `<button>` without `aria-hidden=\"true\"` on an icon-only button without a label:** Screen readers say 'button' with no name! Fix by adding `aria-label=\"Close\"` on `<button>` and `aria-hidden=\"true\"` on `<svg>`.",
    concepts: [
      {
        term: "<symbol> & <use href> Sprites",
        detail: "Defines vector icons once in a hidden sprite and stamps lightweight instances anywhere in the DOM without duplicating path strings.",
      },
      {
        term: "currentColor Inheritance",
        detail: "SVG paint value that mirrors the CSS text color of its parent element, automatically adapting icons to hover states and dark themes.",
      },
      {
        term: "viewBox & preserveAspectRatio",
        detail: "Coordinate canvas and scaling rules controlling how SVG geometry fits into mismatched CSS container aspect ratios.",
      },
      {
        term: "Decorative vs. Informative SVG A11y",
        detail: "Hiding redundant button icons with aria-hidden='true' while giving standalone meaningful graphics role='img' and <title>.",
      },
    ],
    syntaxBlocks: [
      `<!-- Hidden Inline SVG Icon Sprite (Defined Once Per Page) -->\n<svg style="position:absolute; width:0; height:0; overflow:hidden;" aria-hidden="true">\n  <defs>\n    <symbol id="icon-check" viewBox="0 0 24 24">\n      <path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />\n    </symbol>\n    <symbol id="icon-close" viewBox="0 0 24 24">\n      <path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />\n    </symbol>\n  </defs>\n</svg>`,
      `<!-- Reusing Sprite Icons in Accessible Buttons + Standalone Chart Icon -->\n<button type="button" style="color: #16a34a;">\n  <svg width="18" height="18" aria-hidden="true"><use href="#icon-check"></use></svg>\n  Save Changes\n</button>\n\n<button type="button" aria-label="Close modal" style="color: #dc2626;">\n  <svg width="18" height="18" aria-hidden="true"><use href="#icon-close"></use></svg>\n</button>`,
    ],
    examples:
      "Example 1 — Theme-Adaptive Button Hover:\nbutton:hover { color: #2563eb; } with SVG stroke=\"currentColor\".\n// Output: Both the button text and the checkmark icon smoothly turn blue on hover with zero extra SVG CSS rules.\n\nExample 2 — Standalone Accessible Vector Badge:\n<svg role=\"img\" aria-labelledby=\"t1\" viewBox=\"0 0 24 24\"><title id=\"t1\">Verified Instructor</title><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#2563eb\"/></svg>\n// Output: Screen reader announces \"Verified Instructor, graphic\".",
    practicalDemo:
      "1. Create `svg-sprites.html` with a hidden `<svg>` sprite containing two `<symbol>` icons (`#icon-check`, `#icon-alert`) using `currentColor` and `viewBox=\"0 0 24 24\"`.\n2. Render three `<button>` elements reusing those icons via `<svg width=\"20\" height=\"20\" aria-hidden=\"true\"><use href=\"#icon-check\"></use></svg>`, including one icon-only button with `aria-label`.\n3. Add CSS changing button `color` on `:hover` and verify the SVG icon color updates automatically.\n4. Inspect the Accessibility tree on both the text+icon button and the icon-only button to verify clean accessible names.",
    realWorldUseCases:
      "Design-system icon libraries, interactive dashboards, multi-brand SaaS toolbars, and lightweight vector illustrations.",
    summary:
      "Eliminate duplicate inline SVG paths by defining `<symbol>` sprites with `viewBox` and `currentColor`, instancing them via `<use href>`, and applying `aria-hidden=\"true\"` or `role=\"img\"` + `<title>` appropriately.",
  },
  "HTML5 Canvas: Drawing Shapes, Text & High-DPI Scaling": {
    introduction:
      "While SVG excels at crisp DOM-based icons and diagrams, rendering 10,000 animated particles, real-time audio waveforms, signature pads, photo filters, or 60fps HTML5 games would overwhelm the DOM tree. For pixel-level bitmap rendering at high frame rates, HTML5 provides the **`<canvas>`** element and its imperative **2D Rendering Context**.\n\nHowever, a notorious pitfall catches developers immediately: a `<canvas>` styled with CSS `width: 400px` looks razor-sharp on a standard monitor yet turns blurry on Retina/HiDPI laptops and smartphones unless you scale its backing pixel buffer by `window.devicePixelRatio`—and remember to supply accessible fallback content inside `<canvas>`!",
    explanation:
      "### How It Works\n- **Canvas Dimensions (`width`/`height` Attributes vs. CSS):** A `<canvas>` defaults to `300x150` bitmap pixels. Setting CSS `style=\"width: 600px\"` stretches those 300 pixels blurrily! Always distinguish the **HTML bitmap buffer** (`canvas.width`, `canvas.height`) from **CSS display size** (`style.width`, `style.height`).\n- **High-DPI (Retina) Scaling Formula:** Multiply the backing buffer by `dpr = window.devicePixelRatio || 1` (`canvas.width = cssW * dpr; canvas.height = cssH * dpr;`), keep CSS size at `cssW` / `cssH`, and call `ctx.scale(dpr, dpr)` so drawing coordinates remain clean logical CSS pixels while rendering crisp Retina pixels!\n- **2D Context Drawing Primitives:** Call `const ctx = canvas.getContext('2d')` to draw rectangles (`fillRect`), paths (`beginPath()`, `moveTo()`, `lineTo()`, `arc()`), gradients (`createLinearGradient`), and text (`fillText`), or export snapshots via `canvas.toDataURL('image/png')`.\n- **Canvas Accessibility Fallback:** Because `<canvas>` is a flat pixel grid invisible to screen readers, place fallback text, `<table data>`, or interactive controls *inside* `<canvas>...</canvas>` (and add `role=\"img\" aria-label=\"...\"` on `<canvas>` for static charts).\n\n### Key Rules & Patterns\n- **Always Call `ctx.beginPath()` Before Each New Shape:** Forgetting `beginPath()` causes `ctx.stroke()` or `ctx.fill()` to re-draw every previous path on top of itself!\n- **Set `font` and `fillStyle` Before `fillText()`:** Canvas is an immediate-mode state machine; styles apply to subsequent draw calls.\n- **Include Fallback Content Inside `<canvas>`:** Assistive tech and text browsers read the inner fallback DOM.\n\n### Common Mistakes & Fixes\n- **Resizing `<canvas>` exclusively with CSS `width: 100%; height: 300px;`:** Stretches and blurs circles into pixelated ovals. Fix by syncing `canvas.width` / `canvas.height` with `dpr`.\n- **Drawing lines at integer coordinates (`x = 10`) causing 2px blurry strokes:** Half-pixel anti-aliasing blurs 1px lines at integer coords; `dpr` scaling or `+ 0.5` offset makes 1px hairlines razor-sharp.\n- **Leaving `<canvas id=\"chart\"></canvas>` completely empty for screen readers:** Fix by adding `role=\"img\" aria-label=\"...\"` or a fallback data table inside `<canvas>`.",
    concepts: [
      {
        term: "Bitmap Buffer vs. CSS Display Size",
        detail: "HTML width/height attributes set the physical pixel grid of <canvas>, whereas CSS width/height only scale how large that grid appears on screen.",
      },
      {
        term: "devicePixelRatio (DPR) Scaling",
        detail: "Multiplying backing canvas.width/height by window.devicePixelRatio and calling ctx.scale(dpr, dpr) ensures sharp lines and text on Retina screens.",
      },
      {
        term: "Immediate-Mode 2D Context",
        detail: "Canvas draws pixels immediately via getContext('2d') commands (beginPath, arc, fillRect, fillText) without retaining DOM objects per shape.",
      },
      {
        term: "Fallback DOM & ARIA",
        detail: "Providing role='img' + aria-label or fallback tables/controls inside <canvas>...</canvas> so screen readers can access drawn data.",
      },
    ],
    syntaxBlocks: [
      `<!-- High-DPI Crisp HTML5 Canvas with Accessible Fallback -->\n<canvas id="sparkline" role="img" aria-label="Weekly active users trend rising from 120 to 340">\n  <p>Weekly active users rose from 120 on Monday to 340 on Friday.</p>\n</canvas>\n\n<script>\n  const canvas = document.getElementById("sparkline");\n  const ctx = canvas.getContext("2d");\n  const cssW = 400, cssH = 160;\n  const dpr = window.devicePixelRatio || 1;\n\n  canvas.width = cssW * dpr;\n  canvas.height = cssH * dpr;\n  canvas.style.width = cssW + "px";\n  canvas.style.height = cssH + "px";\n  ctx.scale(dpr, dpr);\n\n  // Draw gradient background & smooth line chart\n  const grad = ctx.createLinearGradient(0, 0, cssW, 0);\n  grad.addColorStop(0, "#2563eb");\n  grad.addColorStop(1, "#06b6d4");\n  ctx.strokeStyle = grad;\n  ctx.lineWidth = 3;\n  ctx.beginPath();\n  ctx.moveTo(20, 125);\n  ctx.lineTo(140, 90);\n  ctx.lineTo(260, 70);\n  ctx.lineTo(380, 28);\n  ctx.stroke();\n\n  ctx.fillStyle = "#0f172a";\n  ctx.font = "600 14px system-ui, sans-serif";\n  ctx.fillText("Active Users (+183%)", 20, 24);\n</script>`,
      `<!-- Drawing Circles, Rectangles & Exporting Canvas to PNG -->\n<canvas id="badge-canvas" width="200" height="200" aria-label="Completion badge"></canvas>\n<a id="download-badge" download="badge.png">Download Badge PNG</a>\n<script>\n  const c2 = document.getElementById("badge-canvas");\n  const g = c2.getContext("2d");\n  g.fillStyle = "#eff6ff";\n  g.fillRect(0, 0, 200, 200);\n  g.beginPath();\n  g.arc(100, 100, 60, 0, Math.PI * 2);\n  g.fillStyle = "#2563eb";\n  g.fill();\n  document.getElementById("download-badge").href = c2.toDataURL("image/png");\n</script>`,
    ],
    examples:
      "Example 1 — Exporting Canvas Drawing as PNG:\nconst pngUrl = canvas.toDataURL('image/png');\n// Output: Generates a base64 PNG data URL usable in <img src> or <a download='signature.png'>.\n\nExample 2 — Retina Buffer Check on 2x Laptop:\ncssW = 400, dpr = 2.\n// Output: canvas.width is 800 physical pixels while canvas.style.width remains 400px, yielding crisp typography.",
    practicalDemo:
      "1. Create `canvas-hidpi.html` with the `<canvas>` sparkline snippet above, including inner fallback text and `role=\"img\"`.\n2. Inspect `canvas.width` vs. `canvas.clientWidth` in DevTools Console to see how DPR scaling works on your display.\n3. Draw an additional filled circle (`ctx.beginPath(); ctx.arc(380, 28, 5, 0, Math.PI * 2); ctx.fill();`) at the final data point.\n4. Add a `<button>` that triggers `canvas.toDataURL('image/png')` to populate a preview `<img>` below.",
    realWorldUseCases:
      "E-signature capture pads, high-volume financial candlestick charts, browser image editors/croppers, audio visualizers, and HTML5 2D games.",
    summary:
      "Keep `<canvas>` crisp on HiDPI screens by scaling `canvas.width`/`height` with `devicePixelRatio` + `ctx.scale(dpr, dpr)`, always start new shapes with `beginPath()`, and include accessible fallback content inside `<canvas>`.",
  },
  "ARIA Landmarks, States & Dynamic Widget Patterns": {
    introduction:
      "Native HTML elements handle 80% of UI needs—links, buttons, forms, disclosures, and dialogs—yet rich interactive applications often build custom tabs, combobox autocompletes, toggle switches, and dropdown menus where no single built-in tag captures dynamic open/selected states.\n\nBridging that gap safely requires **WAI-ARIA** (*Accessible Rich Internet Applications*): following the **First Rule of ARIA** (never use ARIA when a native HTML element already exists), wiring dynamic state attributes (`aria-expanded`, `aria-controls`, `aria-selected`, `aria-pressed`), and implementing keyboard arrow-key patterns for composite widgets like `tablist`.",
    explanation:
      "### How It Works\n- **The First Rule of ARIA:** If a native HTML element (`<button>`, `<a href>`, `<details>`, `<select>`) gives you the behavior and semantics out of the box, **use it** instead of `<div role=\"button\" tabindex=\"0\">`. ARIA only changes what screen readers *announce*; it adds **zero** keyboard or click behavior by itself!\n- **Dynamic State Attributes (Updated by JS):**\n  - `aria-expanded=\"false|true\"`: Placed on the trigger `<button>` controlling an expandable drawer, menu, or panel (`aria-controls=\"panel-id\"`).\n  - `aria-pressed=\"false|true\"`: Turns a `<button>` into a persistent toggle button (like Bold/Mute).\n  - `aria-selected=\"false|true\"`: Marks the active tab inside a `role=\"tablist\"` (`role=\"tab\"` -> `role=\"tabpanel\"`).\n  - `aria-haspopup=\"menu|dialog|listbox\"`: Warns users that activating a button opens a popup.\n- **Composite Tab Pattern:** A `role=\"tablist\"` groups `role=\"tab\"` buttons; the active tab has `tabindex=\"0\"` and `aria-selected=\"true\"`, while inactive tabs use `tabindex=\"-1\"` and ArrowLeft/ArrowRight navigation (**roving tabindex**).\n\n### Key Rules & Patterns\n- **Never Put `role=\"button\"` on a `<div onclick>` Without Both `Enter` AND `Space` Key Handlers:** Native `<button>` handles mouse, touch, `Enter`, `Space`, and `disabled` automatically.\n- **Keep `aria-expanded` on the Controlling Button, NOT on the Panel:** Screen readers expect to hear `'Settings, button, collapsed'` on the trigger.\n- **Avoid `role=\"application\"`:** It disables screen-reader browse shortcuts and should almost never be used on normal websites.\n\n### Common Mistakes & Fixes\n- **Static `aria-expanded=\"false\"` never toggled by JS:** Misleads blind users into thinking an open menu is still closed. Fix by syncing `btn.setAttribute('aria-expanded', String(isOpen))` in the click handler.\n- **Adding redundant roles like `<nav role=\"navigation\">` or `<button role=\"button\">`:** Unnecessary noise. Fix by relying on implicit HTML5 roles.\n- **Using `aria-label` on non-interactive `<div>`/`<span>`:** Screen readers often ignore `aria-label` on generic containers without a landmark or widget role.",
    concepts: [
      {
        term: "First Rule of ARIA",
        detail: "Always prefer native semantic HTML (<button>, <details>, <main>) over custom ARIA roles on <div>/<span> unless no native equivalent exists.",
      },
      {
        term: "aria-expanded & aria-controls",
        detail: "Button state attributes announcing whether a linked collapsible region or menu is currently open (true) or closed (false).",
      },
      {
        term: "aria-pressed Toggle State",
        detail: "Communicates on/off toggle state on <button> controls such as Mute, Favorite, or Dark Mode switches.",
      },
      {
        term: "Tablist & Roving Tabindex",
        detail: "Composite widget pattern (role='tablist', 'tab', 'tabpanel') using aria-selected and arrow-key focus switching.",
      },
    ],
    syntaxBlocks: [
      `<!-- Toggle Button & Expandable Toolbar Panel -->\n<button type="button" id="mute-btn" aria-pressed="false">Mute Audio</button>\n\n<button type="button" id="filter-btn" aria-expanded="false" aria-controls="filter-panel">\n  Filters\n</button>\n<div id="filter-panel" hidden>\n  <label><input type="checkbox" name="free"> Free only</label>\n</div>`,
      `<!-- Accessible Tab Widget Pattern -->\n<div role="tablist" aria-label="Code Examples">\n  <button role="tab" id="tab-html" aria-selected="true" aria-controls="panel-html" tabindex="0">HTML</button>\n  <button role="tab" id="tab-css" aria-selected="false" aria-controls="panel-css" tabindex="-1">CSS</button>\n</div>\n<div role="tabpanel" id="panel-html" aria-labelledby="tab-html" tabindex="0">\n  <p>HTML tab content.</p>\n</div>\n<div role="tabpanel" id="panel-css" aria-labelledby="tab-css" tabindex="0" hidden>\n  <p>CSS tab content.</p>\n</div>`,
    ],
    examples:
      "Example 1 — Toggling aria-pressed Properly:\nbtn.addEventListener('click', () => {\n  const next = btn.getAttribute('aria-pressed') !== 'true';\n  btn.setAttribute('aria-pressed', String(next));\n});\n// Output: Screen reader announces \"Mute Audio, toggle button, pressed\" when active.\n\nExample 2 — Why Redundant Roles Are Avoided:\n<main> instead of <main role=\"main\">\n// Output: <main> already exposes the exact same landmark role natively.",
    practicalDemo:
      "1. Create `aria-widgets.html` with a toggle button (`aria-pressed`), a filter drawer button (`aria-expanded` + `aria-controls`), and a 2-tab `tablist` widget.\n2. Wire up minimal JavaScript updating `aria-pressed`, `aria-expanded`, `hidden`, `aria-selected`, and `ArrowLeft`/`ArrowRight` focus between tabs.\n3. Open Chrome DevTools -> Accessibility panel and click each button/tab to watch live state updates (`pressed: true`, `expanded: true`, `selected: true`).\n4. Test navigating the tablist solely with `Tab` and `ArrowRight` / `ArrowLeft`.",
    realWorldUseCases:
      "Rich component libraries (Radix UI, React Aria, Headless UI), IDE tab bars, music player mute/shuffle buttons, and filter drawers.",
    summary:
      "Follow the First Rule of ARIA by choosing native HTML first, and use dynamic state attributes (`aria-expanded`, `aria-pressed`, `aria-selected`) paired with full keyboard interaction for custom composite widgets.",
  },
  "Accessible Forms, Focus Management & Screen Readers": {
    introduction:
      "Even visually polished single-page apps fail millions of keyboard and screen-reader users when status banners appear silently, background page links remain tabbable behind custom overlays, or form error summaries fail to move focus to the problem.\n\nMastering **live regions** (`aria-live=\"polite|assertive\"`, `role=\"status\"`), error semantics (`aria-invalid`, `aria-errormessage` / `aria-describedby`), **inert** subtree locking (`inert` attribute), and intentional focus placement ensures dynamic web experiences remain effortless without sight or a mouse.",
    explanation:
      "### How It Works\n- **Live Regions (`aria-live`):** Announces dynamic DOM updates to screen readers *without* stealing keyboard focus:\n  - `aria-live=\"polite\"` (or `<output>` / `role=\"status\"`): Waits for the screen reader to finish its current sentence before speaking (`'3 search results found'`, `'Saved draft'`).\n  - `aria-live=\"assertive\"` (or `role=\"alert\"`): Interrupts speech immediately—reserve strictly for urgent errors or session timeouts!\n- **Important Live Region Rule:** The `aria-live` container **must exist in the DOM first** (even empty); injecting a brand-new element that *already* carries `aria-live=\"polite\"` often fails to announce in screen readers.\n- **Error Linking (`aria-invalid` + `aria-describedby` / `aria-errormessage`):** Mark failed inputs `aria-invalid=\"true\"` and link their visible error paragraph via `aria-describedby=\"err-id\"` (most widely supported) or `aria-errormessage=\"err-id\"`.\n- **The Native `inert` Attribute:** Placing `inert` on `<main inert>` disables clicks, text selection, keyboard `Tab` focus, AND hides the entire subtree from screen readers at once—making background locking behind drawers or loading overlays trivial.\n\n### Key Rules & Patterns\n- **Move Focus Only on Explicit User Actions:** On SPA route change or form error summary click, call `target.focus()` on `<main tabindex=\"-1\">` or the first invalid `<input>`—never yank focus unexpectedly while a user is typing.\n- **Never Hide Focus Outlines (`outline: none`) Without `:focus-visible`:** Keyboard users need a crisp visual ring (`:focus-visible`) to know where they are.\n- **Prefer `aria-describedby` Over `aria-errormessage` Alone:** Screen-reader support for `aria-describedby` is universal across NVDA, JAWS, and VoiceOver.\n\n### Common Mistakes & Fixes\n- **Creating `<div role=\"alert\">Error!</div>` only on error without pre-mounting or using `aria-live` properly:** Fix by keeping a pre-mounted status/alert container and updating its `textContent`.\n- **Forgetting `inert` on background content behind a custom non-`<dialog>` drawer:** Keyboard users Tab right behind the dark overlay! Fix by toggling `inert` on sibling page regions (or using native `<dialog>` `showModal()`).\n- **Putting `aria-hidden=\"true\"` on an element that still contains focusable `<button>`/`<a>` children:** Traps invisible focus! Fix by using `inert`, which blocks both visibility AND focus.",
    concepts: [
      {
        term: "aria-live ('polite' vs. 'assertive')",
        detail: "Streams dynamic status announcements to screen readers asynchronously (polite) or immediately (assertive/role='alert') without moving focus.",
      },
      {
        term: "Pre-Mounted Live Region Rule",
        detail: "Live region containers should already exist in the initial DOM so subsequent textContent mutations reliably trigger screen-reader speech.",
      },
      {
        term: "Native inert Attribute",
        detail: "Boolean HTML attribute that makes an entire DOM subtree unclickable, unfocusable via Tab, and invisible to assistive tech simultaneously.",
      },
      {
        term: "aria-invalid & aria-describedby",
        detail: "Connects a failing form field to its visible inline error explanation so screen readers announce both the field label and the exact error.",
      },
    ],
    syntaxBlocks: [
      `<!-- Pre-Mounted Live Status Region + Accessible Field Error -->\n<div id="form-status" role="status" aria-live="polite"></div>\n\n<form id="checkout-form" novalidate>\n  <label for="card-name">Cardholder Name</label>\n  <input\n    id="card-name"\n    name="cardName"\n    type="text"\n    aria-invalid="true"\n    aria-describedby="card-name-hint card-name-err"\n  >\n  <p id="card-name-hint">Enter name exactly as printed on card.</p>\n  <p id="card-name-err" role="alert">Cardholder name is required.</p>\n</form>`,
      `<!-- Locking Background Navigation & Main Content with inert -->\n<div id="app-shell" inert>\n  <header><a href="/">Home</a></header>\n  <main><button type="button">Background Action</button></main>\n</div>\n<aside role="dialog" aria-modal="true" aria-labelledby="drawer-t">\n  <h2 id="drawer-t">Slide-Over Cart</h2>\n  <button type="button" id="close-cart">Close Cart</button>\n</aside>`,
    ],
    examples:
      "Example 1 — Verifying inert Focus Blocking:\nWith <div id=\"app-shell\" inert>, press Tab repeatedly.\n// Output: Keyboard focus skips every link and button inside #app-shell and stays exclusively inside the active Slide-Over Cart.\n\nExample 2 — Combined Hint + Error Readout:\naria-describedby=\"card-name-hint card-name-err\"\n// Output: Screen reader reads label, value, invalid state, hint text, and error message in logical order.",
    practicalDemo:
      "1. Create `a11y-focus.html` with a pre-mounted `<div id=\"toast\" role=\"status\" aria-live=\"polite\">`, an input marked `aria-invalid=\"true\"` with `aria-describedby`, and a background `<section id=\"bg\">` with buttons.\n2. Wire a button that updates `#toast.textContent = '3 items added to cart'` and another button that toggles `#bg.inert = true`.\n3. Tab across the page before and after enabling `inert` on `#bg` to verify `inert` instantly removes all child buttons from Tab order.\n4. Inspect `#bg` children in Chrome DevTools Accessibility tab to see them marked ignored/disabled while `inert` is active.",
    realWorldUseCases:
      "E-commerce slide-over carts (`inert` background), live toast notifications, accessible checkout validation summaries, and SPA route focus announcements.",
    summary:
      "Pre-mount `aria-live=\"polite\"` / `role=\"status\"` regions for dynamic updates, link field errors with `aria-invalid` + `aria-describedby`, and use the native `inert` attribute to disable background subtrees cleanly.",
  },
  "Social Sharing: Open Graph, Twitter Cards & Canonical URLs": {
    introduction:
      "Every time someone shares your article, portfolio, or product URL in Slack, WhatsApp, Discord, LinkedIn, or X (Twitter), those platforms scrape specific `<meta>` tags from `<head>` to render a rich link-preview card with a headline, summary, and thumbnail image. Without those tags, links appear as bare, uninviting URLs—or pull a random cropped sidebar icon.\n\nMeanwhile, search engines struggle when the same page is reachable at `http://`, `https://`, `?utm_source=...`, or `/en/` vs `/es/` variants unless `<head>` declares a definitive **canonical URL** and international **`hreflang`** links.",
    explanation:
      "### How It Works\n- **Open Graph Protocol (`og:*`):** Originally created by Facebook and now used universally by LinkedIn, WhatsApp, Slack, Discord, and iMessage. Uses `property=\"og:...\"` (note: `property`, not `name`!):\n  - `og:title`, `og:description`, `og:type` (`website` or `article`), `og:url` (canonical URL), and `og:image` (absolute `https://...` URL, ideally `1200x630px`).\n- **X / Twitter Cards (`twitter:*`):** Uses `name=\"twitter:...\"`. Setting `<meta name=\"twitter:card\" content=\"summary_large_image\">` produces a wide hero preview card; `summary` renders a small square thumbnail.\n- **Canonical URL (`<link rel=\"canonical\">`):** Tells search engines which single URL is the authoritative master copy—consolidating SEO link equity when URLs carry tracking parameters (`?utm_campaign=launch`).\n- **Multilingual `hreflang` Links:** `<link rel=\"alternate\" hreflang=\"en\" href=\"...\">` and `hreflang=\"x-default\"` guide search engines to serve the user's matching language version.\n\n### Key Rules & Patterns\n- **Always Use Absolute `https://` URLs in `og:image` and `rel=\"canonical\"`:** Scrapers fetch previews out of context—relative paths like `/img/cover.png` fail in WhatsApp, Slack, and X!\n- **Size Social Preview Images at `1200x630` (1.91:1) in JPEG/PNG/WebP:** Avoid SVG for `og:image`, as almost no social scraper supports SVG social cards.\n- **Pair `og:image:alt` with `og:image`:** Provides accessible descriptions for preview thumbnails.\n\n### Common Mistakes & Fixes\n- **Using `name=\"og:title\"` instead of `property=\"og:title\"`:** Open Graph specifies `property`. Fix by using `property=\"og:...\"` and `name=\"twitter:...\"`.\n- **Pointing `og:image` to a relative `/og.png` path:** Social cards show broken blank thumbnails. Fix with `https://yourdomain.com/og.png`.\n- **Leaving `canonical` pointing to `localhost` or staging URLs:** De-indexes your real production domain! Fix via environment-injected base URLs.",
    concepts: [
      {
        term: "Open Graph Meta Tags (property='og:*')",
        detail: "Cross-platform metadata protocol powering rich link cards across Slack, WhatsApp, Discord, LinkedIn, and Facebook.",
      },
      {
        term: "Twitter / X Cards (summary_large_image)",
        detail: "X-specific meta tags controlling large-banner vs. compact link previews, falling back to Open Graph when omitted.",
      },
      {
        term: "Canonical Link (rel='canonical')",
        detail: "Authoritative URL declaration preventing duplicate-content SEO penalties from query parameters or www/non-www aliases.",
      },
      {
        term: "Alternate hreflang Links",
        detail: "Maps localized equivalents of the current page across language/region subtags plus an x-default global fallback.",
      },
    ],
    syntaxBlocks: [
      `<!-- Complete Social Sharing, Canonical & hreflang Head Block -->\n<head>\n  <meta charset="UTF-8">\n  <title>HTML5 Engineering Guide | VINIX</title>\n  <meta name="description" content="Master modern HTML5 semantics, forms, accessibility, and SEO across 60 chapters.">\n\n  <!-- Canonical & Internationalization -->\n  <link rel="canonical" href="https://vinix.edu/courses/html">\n  <link rel="alternate" hreflang="en" href="https://vinix.edu/courses/html">\n  <link rel="alternate" hreflang="es" href="https://vinix.edu/es/courses/html">\n  <link rel="alternate" hreflang="x-default" href="https://vinix.edu/courses/html">\n\n  <!-- Open Graph (WhatsApp, LinkedIn, Slack, Discord) -->\n  <meta property="og:type" content="article">\n  <meta property="og:site_name" content="VINIX Learning">\n  <meta property="og:url" content="https://vinix.edu/courses/html">\n  <meta property="og:title" content="HTML5 Engineering Guide — 60 Chapters">\n  <meta property="og:description" content="Hands-on HTML5 curriculum from browser parsing to ARIA & SEO.">\n  <meta property="og:image" content="https://vinix.edu/og/html-course-1200x630.png">\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">\n  <meta property="og:image:alt" content="VINIX HTML5 Course Banner">\n\n  <!-- X / Twitter Card -->\n  <meta name="twitter:card" content="summary_large_image">\n  <meta name="twitter:title" content="HTML5 Engineering Guide — 60 Chapters">\n  <meta name="twitter:description" content="Hands-on HTML5 curriculum from browser parsing to ARIA & SEO.">\n  <meta name="twitter:image" content="https://vinix.edu/og/html-course-1200x630.png">\n</head>`,
      `<!-- Article-Specific Open Graph Metadata (Author & Publish Time) -->\n<head>\n  <meta property="og:type" content="article">\n  <meta property="article:published_time" content="2026-12-04T09:00:00Z">\n  <meta property="article:author" content="https://vinix.edu/authors/curriculum-team">\n  <meta name="twitter:creator" content="@vinix_edu">\n</head>`,
    ],
    examples:
      "Example 1 — Consolidating UTM Campaign URLs:\nUser visits https://vinix.edu/courses/html?utm_source=newsletter.\n// Output: Google reads <link rel=\"canonical\" href=\"https://vinix.edu/courses/html\"> and consolidates all ranking signals onto the clean canonical URL.\n\nExample 2 — Inspecting Open Graph Tags in Console:\ndocument.querySelector('meta[property=\"og:image\"]').content\n// Output: Returns \"https://vinix.edu/og/html-course-1200x630.png\" (valid absolute HTTPS PNG).",
    practicalDemo:
      "1. Create `social-seo.html` with a complete `<head>` containing `rel=\"canonical\"`, `hreflang`, `og:*` (`property`), and `twitter:*` (`name`) tags.\n2. Verify every `og:image`, `twitter:image`, and `canonical` URL uses an absolute `https://` origin and non-SVG image format.\n3. Run a quick Console check printing all `<meta property^=\"og:\">` tags and values.\n4. Inspect `rel=\"canonical\"` in Chrome DevTools -> Elements or Lighthouse SEO audit to confirm crawlability.",
    realWorldUseCases:
      "Blog posts, SaaS marketing landing pages, e-commerce product shares in WhatsApp/iMessage, and multilingual global documentation portals.",
    summary:
      "Always pair `rel=\"canonical\"` and `hreflang` with Open Graph (`property=\"og:*\"`) and Twitter Card (`name=\"twitter:*\"`) tags using absolute `https://` URLs and `1200x630` PNG/JPEG preview images.",
  },
  "Web App Manifest, PWA Meta Tags & Mobile Icons": {
    introduction:
      "Modern web applications can be installed directly onto Android, iOS, Windows, and macOS home screens and docks—launching in their own standalone app window without browser URL bars. That native-like installability starts inside HTML's `<head>` with a single link to a **Web App Manifest** (`manifest.webmanifest`) paired with platform-specific mobile icon and status-bar tags.\n\nKnowing how `<link rel=\"manifest\">`, `apple-mobile-web-app-capable`, `apple-touch-icon`, and `theme-color` fit together turns any responsive HTML5 site into an installable Progressive Web App (PWA) shell.",
    explanation:
      "### How It Works\n- **Web App Manifest Link (`<link rel=\"manifest\" href=\"/manifest.webmanifest\">`):** Points the browser to a JSON file declaring `name`, `short_name`, `start_url`, `display` (`standalone`, `minimal-ui`, or `browser`), `background_color`, `theme_color`, and `icons` (`192x192` and `512x512` PNGs, including `\"purpose\": \"maskable\"` for adaptive Android icon shapes).\n- **Cross-Origin Manifests:** If the manifest is served with credentials or behind auth, note that `<link rel=\"manifest\" crossorigin=\"use-credentials\">` may be required.\n- **Apple iOS Web App Meta Tags:** Safari historically looks for `<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/icons/apple-180.png\">`, `<meta name=\"apple-mobile-web-app-title\" content=\"VINIX\">`, and `<meta name=\"mobile-web-app-capable\" content=\"yes\">` / `apple-mobile-web-app-status-bar-style`.\n- **Safari Pinned Tab (`mask-icon`):** Monochrome SVG `<link rel=\"mask-icon\" href=\"/safari-pinned.svg\" color=\"#2563eb\">` for macOS Safari pinned tabs.\n\n### Key Rules & Patterns\n- **Provide Both `192x192` and `512x512` PNG Icons in Manifest:** Browsers require at least 192px and 512px icons to trigger the 'Install App' prompt; separate `'any'` and `'maskable'` icons so logos aren't awkwardly clipped inside Android circles!\n- **Use `start_url: \"/\"` (or `\"/?source=pwa\"`) Cleanly:** Tracks installed launches without breaking offline caching.\n- **Keep `theme-color` Synced Between `<head>` and `manifest.webmanifest`:** Ensures seamless visual transition from splash screen to running app window.\n\n### Common Mistakes & Fixes\n- **Using `\"purpose\": \"any maskable\"` combined on a single icon:** Tight full-bleed logos get cropped on Android if they lack safe-zone padding! Fix by supplying two separate icon entries (`\"purpose\": \"any\"` and `\"purpose\": \"maskable\"`).\n- **Serving `manifest.webmanifest` with wrong MIME type or 404:** Chrome DevTools -> Application -> Manifest flags errors immediately. Fix by checking `application/manifest+json`.\n- **Omitting `apple-touch-icon`:** iOS creates an ugly tiny screenshot of the page instead of your crisp brand icon.",
    concepts: [
      {
        term: "<link rel='manifest'>",
        detail: "Connects an HTML document to its JSON Web App Manifest defining app name, start URL, display mode, theme colors, and install icons.",
      },
      {
        term: "Maskable vs. Any Icons",
        detail: "Dedicated manifest icon entries ensuring logos have safe-zone padding for Android adaptive circle/squircle masks without clipping desktop icons.",
      },
      {
        term: "Standalone Display Mode",
        detail: "Launches an installed web app in an OS window free of browser address bars and navigation chrome.",
      },
      {
        term: "iOS Touch Icons & Status Bar Meta",
        detail: "Apple-specific <head> declarations providing 180x180 home-screen artwork and standalone app title formatting on iOS.",
      },
    ],
    syntaxBlocks: [
      `<!-- HTML <head> Wiring Web App Manifest & Mobile PWA Icons -->\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>VINIX Study</title>\n  <meta name="theme-color" content="#0f172a">\n  <meta name="apple-mobile-web-app-title" content="VINIX Study">\n  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n  <link rel="manifest" href="/manifest.webmanifest">\n  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-180.png">\n  <link rel="mask-icon" href="/icons/safari-pinned.svg" color="#2563eb">\n</head>`,
      `<!-- Matching /manifest.webmanifest JSON File -->\n{\n  "name": "VINIX Learning Platform",\n  "short_name": "VINIX",\n  "start_url": "/?source=pwa",\n  "display": "standalone",\n  "background_color": "#ffffff",\n  "theme_color": "#0f172a",\n  "icons": [\n    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },\n    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },\n    { "src": "/icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }\n  ]\n}`,
    ],
    examples:
      "Example 1 — Inspecting Manifest Parsing in Chrome DevTools:\nOpen DevTools -> Application -> Manifest.\n// Output: Displays parsed App Name, Start URL, Theme Color swatch, and live previews of 192x192, 512x512, and Maskable safe-zone overlays.\n\nExample 2 — Adding App Title for iOS Pinning:\n<meta name=\"apple-mobile-web-app-title\" content=\"VINIX\">\n// Output: Shortens long document <title> cleanly underneath the iPhone home screen icon.",
    practicalDemo:
      "1. Create `pwa-head.html` and a sibling `manifest.webmanifest` in the same folder served via a local static server.\n2. Wire `<link rel=\"manifest\" href=\"./manifest.webmanifest\">`, `theme-color`, and `apple-touch-icon` inside `<head>`.\n3. Open Chrome DevTools -> Application -> Manifest and verify Chrome reads `name`, `short_name`, `display`, and `theme_color` with zero JSON errors.\n4. Toggle the 'Show only the minimum safe area for maskable icons' checkbox in DevTools to inspect icon cropping behavior.",
    realWorldUseCases:
      "Installable SaaS dashboards, offline-capable study flashcards, mobile ordering web apps (Starbucks, Twitter/X Lite), and utility tools.",
    summary:
      "Link a valid `manifest.webmanifest` with separate `any` and `maskable` 192px/512px PNG icons, match `theme-color` across HTML and manifest, and include `apple-touch-icon` for iOS home screens.",
  },
  "HTML Email Markup: Tables, Inline Styles & Client Quirks": {
    introduction:
      "Transactional receipts, password-reset codes, welcome emails, and newsletters must render reliably across dozens of fragmented email clients—Gmail web/Android, Apple Mail, Yahoo, and **Microsoft Outlook on Windows** (which historically uses Microsoft Word's rendering engine!). Unlike modern browsers, many email clients strip `<style>` blocks, ignore CSS Grid and Flexbox completely, and drop SVG images.\n\nWriting bullet-proof HTML emails requires switching intentionally to **Email HTML conventions**: `role=\"presentation\"` layout tables, `cellpadding=\"0\" cellspacing=\"0\"`, inline CSS on elements, hidden inbox **preheader** text, and Outlook MSO conditional comments.",
    explanation:
      "### How It Works\n- **Why Layout Tables Return in Email HTML:** While layout tables are strictly forbidden on normal websites, email clients like desktop Outlook cannot compute CSS Grid/Flexbox or `margin: auto` on `<div>` containers reliably. Centering a `600px` email card safely uses `<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">`.\n- **`role=\"presentation\"` on Layout Tables:** Crucial for accessibility! Setting `role=\"presentation\"` (or `role=\"none\"`) tells screen readers *not* to announce `'table, 4 rows, 2 columns'` for visual email framing.\n- **Hidden Preheader Text:** The very first hidden `<div>` inside `<body>` (`display:none; max-height:0; overflow:hidden;`) supplies the short preview snippet displayed next to the Subject line in Gmail/Apple Mail inboxes—preventing `'View in browser | Unsubscribe'` from leaking into inbox previews!\n- **Inline Styles + MSO Conditional Comments:** Inline `style=\"...\"` attributes survive webmail CSS strippers, while `<!--[if mso]>...<![endif]-->` blocks deliver fallback widths or buttons exclusively to Microsoft Outlook desktop.\n\n### Key Rules & Patterns\n- **Never Omit `role=\"presentation\"` on Email Layout Tables:** Keep data tables (like an invoice line-item table) semantic, and mark framing layout tables `role=\"presentation\"`.\n- **Stick to `600px` Max Width & PNG/JPEG Images with Explicit `width`/`height`:** Email clients block external `<svg>` files and JavaScript (`<script>` is stripped instantly).\n- **Always Include `alt` Text and `style=\"display:block; border:0;\"` on Email Images:** Email clients block remote images by default—`alt` text becomes your fallback headline!\n\n### Common Mistakes & Fixes\n- **Using Flexbox (`display: flex`) for email multi-column layouts:** Collapses vertically in Outlook Windows. Fix by using `<table>` columns (`<td>`) or frameworks like MJML that compile down to email-safe tables.\n- **Relying solely on `<head><style>` classes without inlining:** Stripped by certain corporate/IMAP clients. Fix by inlining core styles directly on tags.\n- **Forgetting preheader padding (`&zwnj;&nbsp;`) after preheader text:** Lets footer text sneak into the inbox preview line.",
    concepts: [
      {
        term: "role='presentation' Layout Tables",
        detail: "Strips tabular row/column semantics from structural email framing tables so screen readers read email copy linearly.",
      },
      {
        term: "Hidden Inbox Preheader",
        detail: "Invisible lead text placed first in <body> to control the preview snippet shown beside the email subject line in inbox lists.",
      },
      {
        term: "MSO Conditional Comments",
        detail: "Targeted <!--[if mso]>...<![endif]--> markup parsed solely by Microsoft Outlook desktop (Word engine) while ignored by modern clients.",
      },
      {
        term: "Zero-JS, Inline-CSS Constraints",
        detail: "Email security stripping rules that remove <script>, forms, external SVGs, and often <style> blocks—requiring inline styles and PNG/JPG assets.",
      },
    ],
    syntaxBlocks: [
      `<!-- Production Transactional Email Skeleton (600px Centered, Accessible) -->\n<!DOCTYPE html>\n<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Verify your VINIX account</title>\n</head>\n<body style="margin:0; padding:0; background-color:#f1f5f9; font-family:Arial, sans-serif;">\n  <!-- Hidden Inbox Preheader -->\n  <div style="display:none; max-height:0; overflow:hidden;">\n    Your verification code is valid for 10 minutes.&nbsp;&zwnj;&nbsp;&zwnj;\n  </div>\n\n  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f1f5f9;">\n    <tr>\n      <td align="center" style="padding:24px 12px;">\n        <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->\n        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; background-color:#ffffff; border-radius:8px;">\n          <tr>\n            <td style="padding:32px; color:#0f172a; font-size:16px; line-height:1.5;">\n              <h1 style="margin:0 0 16px; font-size:22px;">Confirm your email</h1>\n              <p style="margin:0 0 24px;">Click below to activate your VINIX student workspace.</p>\n              <a href="https://vinix.edu/verify" style="display:inline-block; padding:12px 24px; background-color:#2563eb; color:#ffffff; text-decoration:none; border-radius:6px; font-weight:bold;">Verify Email</a>\n            </td>\n          </tr>\n        </table>\n        <!--[if mso]></td></tr></table><![endif]-->\n      </td>\n    </tr>\n  </table>\n</body>\n</html>`,
      `<!-- Email-Safe Two-Column Receipt Row + Explicit Image Dimensions -->\n<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">\n  <tr>\n    <td width="64" valign="top" style="padding-right:16px;">\n      <img src="https://vinix.edu/mail/icon-64.png" alt="VINIX Pro Badge" width="64" height="64" style="display:block; border:0;">\n    </td>\n    <td valign="top" style="font-family:Arial, sans-serif; font-size:14px; color:#334155;">\n      <strong>HTML5 Engineering Track</strong><br>\n      Order #VNX-9042 &mdash; Paid $49.00\n    </td>\n  </tr>\n</table>`,
    ],
    examples:
      "Example 1 — Email CTA Button Without <button>:\n<a href=\"...\" style=\"display:inline-block; padding:12px 24px; background:#2563eb; color:#fff;\">Reset Password</a>\n// Output: Opens the reset URL reliably across every email client, whereas <button> is often stripped or unclickable in webmail.\n\nExample 2 — Preheader Inbox Preview:\nSubject: Welcome to VINIX | Preheader: Start Chapter 1 of your HTML5 track today.\n// Output: Gmail/Apple Mail inbox row displays \"Start Chapter 1...\" instead of \"View logo...\".",
    practicalDemo:
      "1. Create `email-receipt.html` using the `role=\"presentation\"` 600px centered email table pattern above.\n2. Add a hidden preheader `<div>`, an `<img>` with `alt` text and `style=\"display:block; border:0;\"`, and an inline-styled `<a>` CTA button.\n3. Inspect the page in Chrome DevTools Accessibility tab to confirm the layout table reports role `presentation` (not `table`).\n4. Resize the viewport to `375px` to verify `width=\"100%\"` + `max-width:600px` adapts cleanly without horizontal overflow.",
    realWorldUseCases:
      "Transactional password-reset & OTP emails, e-commerce order receipts, SaaS onboarding sequences, and automated React Email / MJML compiled templates.",
    summary:
      "When authoring HTML emails, use `role=\"presentation\"` layout tables (`600px` max-width), inline CSS, hidden preheader text, `<a>` CTAs instead of `<button>`, and MSO conditional comments for Outlook compatibility.",
  },
  "HTML Performance: Preload, Prefetch & Critical Rendering Path": {
    introduction:
      "Users judge website speed within the first second—and the browser's **Critical Rendering Path (CRP)** begins the instant HTML bytes arrive. Understanding how HTML markup triggers or unblocks the browser's **preload scanner**, CSSOM construction, font downloads, and JavaScript module trees lets frontend engineers slash Largest Contentful Paint (LCP) by 30–50% purely through smarter `<head>` and `<body>` markup.\n\nUsing `rel=\"preload\"`, `rel=\"modulepreload\"`, `rel=\"prefetch\"`, `fetchpriority`, and `blocking=\"render\"` wisely prevents waterfall stalls without wasting user data.",
    explanation:
      "### How It Works\n- **The Browser Preload Scanner:** Even if a blocking script pauses the main HTML parser, a lightweight secondary **preload scanner** scans ahead in raw HTML looking for `<link>`, `<img>`, and `<script>` URLs to start downloading early. Assets hidden inside CSS (`background-image: url(hero.webp)`) or dynamically injected by JS are **invisible** to the preload scanner!\n- **`<link rel=\"preload\">`:** Forces immediate high-priority fetch for critical **current-page** resources discovered late (such as a `.woff2` webfont referenced inside CSS or a CSS background hero image). Requires the matching `as` attribute (`as=\"font\"`, `as=\"image\"`, `as=\"style\"`) and `crossorigin` for fonts.\n- **`<link rel=\"modulepreload\">`:** Fetches AND parses/compiles ES module JavaScript dependencies early so deep `import` waterfalls vanish.\n- **`<link rel=\"prefetch\">`:** Fetches **next-page** navigation assets at **Lowest** idle priority after the current page finishes loading (e.g., prefetching `/lesson-2` while the user reads Lesson 1).\n\n### Key Rules & Patterns\n- **Always Include `as` AND `crossorigin` on Font Preloads:** `<link rel=\"preload\" href=\"/fonts/inter.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>`. Missing `crossorigin` causes the browser to download the font **twice**!\n- **Do Not Hide Your LCP Hero Image Inside CSS `background-image` or JS:** Place it in a plain HTML `<img fetchpriority=\"high\">` (or preload it via `<link rel=\"preload\" as=\"image\" imagesrcset=\"...\" imagesizes=\"...\">`).\n- **Use `preload` for Current Page, `prefetch` for Next Page:** Confusing the two either starves current-page CSS or wastes bandwidth.\n\n### Common Mistakes & Fixes\n- **Preloading fonts without `crossorigin`:** Triggers duplicate downloads and a console warning (`preload was not used within a few seconds`). Fix by adding `crossorigin`.\n- **Preloading 10 images at once:** Clogs the network pipe and delays CSS/LCP! Fix by preloading only 1–2 truly critical resources.\n- **Setting `loading=\"lazy\"` on the hero `<img>` while also preloading it:** Contradictory hints hurt LCP. Fix by keeping hero images eager with `fetchpriority=\"high\"`.",
    concepts: [
      {
        term: "Browser Preload Scanner",
        detail: "Fast speculative HTML scanner that discovers <img src>, <link>, and <script> URLs ahead of the main parser to parallelize downloads.",
      },
      {
        term: "rel='preload' (Current Page)",
        detail: "High-priority declarative hint fetching late-discovered current-page assets (web fonts, hero images) immediately; requires an 'as' attribute.",
      },
      {
        term: "rel='modulepreload'",
        detail: "Downloads and compiles ES module subgraphs ahead of execution to flatten multi-hop JavaScript import waterfalls.",
      },
      {
        term: "rel='prefetch' (Next Navigation)",
        detail: "Lowest-priority idle fetch warming browser cache for likely next-page HTML or assets without competing with current-page rendering.",
      },
    ],
    syntaxBlocks: [
      `<!-- Optimal Critical Rendering Path <head> Setup -->\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Lesson 1 | VINIX</title>\n\n  <!-- Critical Web Font Preload (Note: crossorigin is mandatory for fonts!) -->\n  <link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin>\n\n  <!-- Responsive Hero Image Preload (when needed before CSS/layout) -->\n  <link rel="preload" as="image" href="/img/hero-800.webp" imagesrcset="/img/hero-400.webp 400w, /img/hero-800.webp 800w" imagesizes="100vw" fetchpriority="high">\n\n  <link rel="stylesheet" href="/css/critical.css">\n  <link rel="modulepreload" href="/js/app.js">\n  <script type="module" src="/js/app.js"></script>\n\n  <!-- Idle Prefetch for Likely Next Page -->\n  <link rel="prefetch" href="/courses/html/lesson-2.html" as="document">\n</head>`,
      `<!-- Preload-Scanner-Friendly Hero Image vs. Low-Priority Secondary Media -->\n<main>\n  <img src="/img/hero-800.webp" alt="Course Dashboard" width="800" height="450" fetchpriority="high">\n  <img src="/img/footer-promo.webp" alt="Community Badge" width="320" height="180" loading="lazy" fetchpriority="low" decoding="async">\n</main>`,
    ],
    examples:
      "Example 1 — Preventing Double Font Download:\n<link rel=\"preload\" href=\"/font.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>\n// Output: DevTools Network shows 1 request for font.woff2 starting at t=15ms instead of waiting for app.css at t=180ms.\n\nExample 2 — Idle Next-Route Prefetch:\n<link rel=\"prefetch\" href=\"/next-step.html\" as=\"document\">\n// Output: Fetched at Lowest priority after load event; clicking \"Next\" renders nearly instantaneously.",
    practicalDemo:
      "1. Create `perf-crp.html` with a `<link rel=\"preload\" as=\"font\" crossorigin>`, a `<link rel=\"preload\" as=\"image\" fetchpriority=\"high\">`, and a `<link rel=\"prefetch\" as=\"document\">`.\n2. Open Chrome DevTools -> Network tab (enable the **Priority** column) and reload with 'Disable cache' checked.\n3. Verify the preloaded image/font show `High`/`Highest` priority early in the waterfall while the prefetched page shows `Lowest` priority.\n4. Check DevTools Console to confirm zero 'Preloaded resource was not used within a few seconds' warnings appear.",
    realWorldUseCases:
      "Core Web Vitals optimization for news sites, Next.js/Remix route prefetching, instant-feeling multi-step checkouts, and webfont flash prevention.",
    summary:
      "Put critical hero images directly in HTML `<img fetchpriority=\"high\">` for the preload scanner, use `rel=\"preload\"` (with `as` and `crossorigin` for fonts) for late-discovered current-page assets, and `rel=\"prefetch\"` for likely next navigations.",
  },
  "Security Hygiene in HTML: Subresource Integrity & Rel Tokens": {
    introduction:
      "Loading scripts or stylesheets from third-party CDNs introduces supply-chain risk: if an upstream CDN is compromised, attackers could inject credential-stealing JavaScript into your site overnight. At the same time, careless external links (`target=\"_blank\"`), missing referrer controls, and insecure mixed-content URLs expose user session tokens and privacy.\n\nHTML5 provides built-in client-side defenses directly in markup—**Subresource Integrity (`integrity`)**, **`crossorigin`**, protective **`rel` tokens** (`noopener`, `noreferrer`, `nofollow`, `ugc`, `sponsored`), and **Referrer Policy** attributes—creating defense-in-depth alongside server headers.",
    explanation:
      "### How It Works\n- **Subresource Integrity (`integrity` + `crossorigin`):** On CDN `<script>` and `<link rel=\"stylesheet\">` tags, `integrity=\"sha384-<base64-hash>\"` instructs the browser to hash the downloaded file before executing it. If even 1 byte differs from the expected SHA-384/SHA-512 digest, the browser **refuses to run or apply it**!\n  - Always pair SRI on cross-origin CDNs with `crossorigin=\"anonymous\"` so CORS allows reading the response bytes for hashing.\n- **External Link `rel` Tokens:**\n  - `rel=\"noopener\"`: Prevents opened tabs from accessing `window.opener` (modern browsers imply `noopener` on `target=\"_blank\"`, yet adding `noopener noreferrer` explicitly protects older clients and blocks `Referer` leakage).\n  - `rel=\"nofollow\"`, `rel=\"ugc\"` (User Generated Content in comments/forums), and `rel=\"sponsored\"` (paid affiliate/ad links): Tell search engines not to pass trust/ranking endorsement to untrusted or paid links.\n- **Document & Element `referrerpolicy`:** `<meta name=\"referrer\" content=\"strict-origin-when-cross-origin\">` (or per-tag `referrerpolicy=\"no-referrer\"`) prevents leaking full internal query parameters (like `/reset?token=...`) to external sites when users click outbound links.\n\n### Key Rules & Patterns\n- **Never Use SRI Without Pinning an Exact Versioned CDN URL:** Using SRI on an unpinned `@latest` CDN URL breaks your site the moment the library publishes a new patch version!\n- **Tag Comment/Forum Links with `rel=\"ugc nofollow\"`:** Protects your domain's SEO reputation against comment spam.\n- **Always Use `https://` URLs (Never Hardcode `http://`):** Avoids Mixed Content blocks on HTTPS production sites.\n\n### Common Mistakes & Fixes\n- **Adding `integrity=\"sha384-...\"` without `crossorigin=\"anonymous\"`:** Browsers reject SRI checks on CORS resources lacking `crossorigin`. Fix by always pairing `integrity` with `crossorigin=\"anonymous\"`.\n- **Using `integrity` on dynamic unversioned Google Fonts CSS URLs:** Google Fonts returns different CSS per User-Agent, breaking hash checks. Reserve SRI for static versioned CDN bundles (jsDelivr/unpkg/cdnjs).\n- **Leaking secret reset tokens via outbound links on `/reset?token=abc`:** Fix by setting `<meta name=\"referrer\" content=\"no-referrer\">` on sensitive token pages.",
    concepts: [
      {
        term: "Subresource Integrity (integrity='sha384-...')",
        detail: "Cryptographic hash verification on <script> and <link> tags that blocks compromised or tampered third-party CDN files from executing.",
      },
      {
        term: "crossorigin='anonymous'",
        detail: "CORS request mode required on cross-origin assets so browsers can safely compute SRI hashes without leaking user cookies.",
      },
      {
        term: "Link Relationship Tokens (noopener, ugc, sponsored)",
        detail: "Space-separated rel flags protecting opener windows, stripping referrer headers, and qualifying user-submitted or paid SEO links.",
      },
      {
        term: "Referrer Policy Meta & Attribute",
        detail: "Controls how much of the current page's URL is sent in the HTTP Referer header when navigating or fetching cross-origin assets.",
      },
    ],
    syntaxBlocks: [
      `<!-- Subresource Integrity (SRI) on Version-Pinned CDN Assets -->\n<head>\n  <meta charset="UTF-8">\n  <meta name="referrer" content="strict-origin-when-cross-origin">\n  <title>Security Hygiene</title>\n\n  <link\n    rel="stylesheet"\n    href="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism.min.css"\n    integrity="sha384-rE6rF..."\n    crossorigin="anonymous"\n  >\n  <script\n    defer\n    src="https://cdn.jsdelivr.net/npm/dompurify@3.1.6/dist/purify.min.js"\n    integrity="sha384-k9s4..."\n    crossorigin="anonymous"\n  ></script>\n</head>`,
      `<!-- Hardened Outbound, User-Generated & Sponsored Links -->\n<p>\n  External Docs:\n  <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">MDN</a>\n</p>\n<p>\n  User Comment Link:\n  <a href="https://community-blog.example.com" rel="ugc nofollow" target="_blank">Reader Portfolio</a>\n</p>\n<p>\n  Partner Offer:\n  <a href="https://partner.example.com" rel="sponsored noopener" target="_blank">Cloud Credits</a>\n</p>`,
    ],
    examples:
      "Example 1 — SRI Tamper Protection:\nChange one character in a CDN script's integrity=\"sha384-...\" hash.\n// Output: Chrome Console logs \"Failed to find a valid digest in the 'integrity' attribute\" and refuses to run the tampered script.\n\nExample 2 — Stopping Secret Query Token Leakage:\nPage at /invite?secret=xyz includes <meta name=\"referrer\" content=\"no-referrer\">.\n// Output: Clicking an external link sends zero Referer header, keeping ?secret=xyz private.",
    practicalDemo:
      "1. Create `security-hygiene.html` with `<meta name=\"referrer\" content=\"strict-origin-when-cross-origin\">` and outbound links demonstrating `noopener noreferrer`, `ugc nofollow`, and `sponsored`.\n2. Add a version-pinned CDN `<link>` or `<script>` with `crossorigin=\"anonymous\"` and an intentional mismatched `integrity=\"sha384-invalidhash\"`.\n3. Open the page in Chrome DevTools Console to observe the browser actively blocking the asset due to SRI hash mismatch!\n4. Generate the real SHA-384 hash (e.g., via `openssl dgst -sha384 -binary file | openssl base64 -A`) or remove the mismatch to verify clean loading.",
    realWorldUseCases:
      "Fintech dashboards loading third-party CDN SDKs, community forums qualifying user comments (`rel=\"ugc\"`), affiliate blogs (`rel=\"sponsored\"`), and authentication/reset pages hiding tokens via `referrerpolicy`.",
    summary:
      "Protect third-party CDN assets with version-pinned `integrity=\"sha384-...\"` + `crossorigin=\"anonymous\"`, safeguard outbound links with `rel` tokens (`noopener`, `noreferrer`, `ugc`, `sponsored`), and control URL privacy with `referrerpolicy`.",
  },
  "HTML5 Living Standard Audits & Production Checklists": {
    introduction:
      "Before shipping any static site, landing page, or React/Next.js application to production, senior frontend engineers run systematic structural audits rather than trusting visual appearance alone. Broken heading hierarchies, unlabelled form inputs, missing `alt` attributes, omitted viewport or `lang` tags, and render-blocking scripts silently tank Lighthouse Accessibility, SEO, and Performance scores.\n\nCombining automated browser audits (Chrome **Lighthouse**, W3C Nu Checker, axe DevTools) with a repeatable manual HTML5 production checklist ensures every page you ship is fast, crawlable, keyboard-navigable, and standards-compliant.",
    explanation:
      "### How It Works\nA complete HTML5 production audit inspects five pillars:\n1. **Document & Head Hygiene:** Line 1 `<!DOCTYPE html>`, valid `<html lang=\"...\">`, UTF-8 `<meta charset>`, responsive `viewport`, unique 50–60 char `<title>`, `<meta name=\"description\">`, `rel=\"canonical\"`, and SVG/PNG favicons.\n2. **Landmark & Heading Outline:** Single visible `<main id=\"main-content\">` with skip link, `<header>`, `<nav aria-label>`, `<search>`, `<footer>`, **one** primary `<h1>`, and zero skipped heading levels (`h1 -> h2 -> h3`).\n3. **Forms & Interactive Semantics:** Every `<input>`/`<select>`/`<textarea>` paired with an explicit `<label for>` (or `aria-label` on search bars), `autocomplete` tokens enabled, `type=\"button\"` on non-submit buttons, native `<button>`/`<a href>`/`<details>`/`<dialog>` instead of clickable `<div>`s.\n4. **Media & Performance:** Intrinsic `width`/`height` on every `<img>`/`<video>`, descriptive `alt` (or `alt=\"\"` for decorative images), `fetchpriority=\"high\"` on LCP hero, `loading=\"lazy\"` on below-the-fold images, and `defer` or `type=\"module\"` scripts.\n5. **Security & Validity:** Zero duplicate `id`s, zero mixed `http://` URLs, `sandbox` on third-party iframes, and passing W3C Nu HTML validation.\n\n### Key Rules & Patterns\n- **Audit Rendered DOM, Not Just Source Templates:** Dynamic JavaScript or CMS plugins can inject duplicate IDs or empty links at runtime—run Lighthouse and axe on the **rendered** page.\n- **Test Keyboard-Only Navigation on Every Release:** Unplug the mouse for 60 seconds and Tab through the whole page looking for visible focus rings and zero keyboard traps.\n- **Automate Checks in CI:** Tools like `html-validate` and `@axe-core/playwright` catch regressions before merge.\n\n### Common Mistakes & Fixes\n- **Chasing 100/100 Lighthouse without real keyboard testing:** Automated scanners catch only ~30–40% of accessibility defects (e.g., meaningless `alt=\"image1.png\"` passes automated presence checks!). Fix by manually reviewing alt text, tab order, and screen-reader labels.\n- **Leaving placeholder `lorem ipsum` meta descriptions or `Untitled Document` titles:** Hurts click-through rates immediately. Fix with a pre-launch checklist.\n- **Shipping `noindex` from staging into production:** De-indexes the entire site. Fix by auditing `<meta name=\"robots\">` in production builds.",
    concepts: [
      {
        term: "5-Pillar HTML5 Audit",
        detail: "Systematic pre-launch review covering Head/Metadata, Landmarks/Headings, Interactive/Form A11y, Media/Performance, and Security/Validity.",
      },
      {
        term: "Lighthouse Automated Audits",
        detail: "Built-in Chrome DevTools runner scoring Performance, Accessibility, Best Practices, and SEO with actionable DOM diagnostics.",
      },
      {
        term: "Manual Keyboard & Screen-Reader Smoke Test",
        detail: "Essential human check verifying visible :focus-visible rings, logical Tab order, skip links, and meaningful alt descriptions beyond automated scanners.",
      },
      {
        term: "Zero-Duplicate-ID & Staging-Guard Checks",
        detail: "Verification step catching duplicate DOM IDs, placeholder titles, and accidental noindex meta tags prior to deployment.",
      },
    ],
    syntaxBlocks: [
      `<!-- Quick Browser Console HTML5 Audit Snippet (Run in DevTools!) -->\n<script>\n  function auditHTML5() {\n    const ids = [...document.querySelectorAll("[id]")].map(el => el.id);\n    const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);\n    const missingAlt = [...document.querySelectorAll("img:not([alt])")];\n    const missingLabel = [...document.querySelectorAll("input, select, textarea")]\n      .filter(el => el.type !== "hidden" && !el.labels?.length && !el.getAttribute("aria-label"));\n\n    console.table({\n      compatMode: document.compatMode,\n      lang: document.documentElement.lang || "MISSING",\n      h1Count: document.querySelectorAll("h1").length,\n      duplicateIds: dupIds.length,\n      imgsMissingAlt: missingAlt.length,\n      inputsMissingLabel: missingLabel.length,\n    });\n  }\n</script>`,
      `<!-- Production-Ready Annotated Shell Passing All 5 Audit Pillars -->\n<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Portfolio | Aarav Mehta</title>\n  <meta name="description" content="Frontend engineer specializing in accessible HTML5, CSS, and TypeScript.">\n  <link rel="canonical" href="https://aarav.dev/">\n  <link rel="icon" href="/favicon.svg" type="image/svg+xml">\n  <link rel="stylesheet" href="/app.css">\n  <script defer src="/app.js"></script>\n</head>\n<body>\n  <a href="#main-content" class="skip-link">Skip to main content</a>\n  <header><nav aria-label="Primary"><ul><li><a href="/" aria-current="page">Home</a></li></ul></nav></header>\n  <main id="main-content" tabindex="-1">\n    <h1>Aarav Mehta — Frontend Engineer</h1>\n  </main>\n  <footer><p>&copy; 2026 Aarav Mehta</p></footer>\n</body>\n</html>`,
    ],
    examples:
      "Example 1 — Running the Console Audit Helper:\nauditHTML5();\n// Output: Logs clean table: compatMode='CSS1Compat', lang='en', h1Count=1, duplicateIds=0, imgsMissingAlt=0, inputsMissingLabel=0.\n\nExample 2 — Catching Skipped Heading Levels:\n<h1>Portfolio</h1> followed directly by <h4>Projects</h4>.\n// Output in Lighthouse Accessibility: Flags 'Heading elements are not in a sequentially-descending order'.",
    practicalDemo:
      "1. Create `audit-lab.html` containing a full page (or open your previous exercises) and embed the `auditHTML5()` DevTools console helper.\n2. Run `auditHTML5()` in Chrome DevTools Console and fix any non-zero error counts (`duplicateIds`, `imgsMissingAlt`, `inputsMissingLabel`).\n3. Open DevTools -> **Lighthouse** tab, select Accessibility + SEO + Best Practices, and run a report.\n4. Tab through every link, button, and form field using only the keyboard to confirm zero traps and clear focus indicators—preparing directly for your Portfolio Capstone!",
    realWorldUseCases:
      "Pre-launch agency QA sign-offs, CI/CD Lighthouse budgets, enterprise WCAG 2.1 AA compliance reviews, and technical SEO site migrations.",
    summary:
      "Treat HTML5 quality as an engineering discipline: run automated checks (W3C Nu, Lighthouse, `auditHTML5()`) alongside manual keyboard and semantic reviews to verify metadata, landmarks, labels, media dimensions, and security before shipping.",
  },
};
