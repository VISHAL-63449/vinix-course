export interface RichTopicContent {
  introduction: string;
  explanation: string;
  concepts: { term: string; detail: string }[];
  syntaxBlocks: string[];
  examples: string;
  practicalDemo: string;
  realWorldUseCases: string;
  summary: string;
}

export const WEB_FRONTEND_CONTENT: Record<string, Record<string, RichTopicContent>> = {
  HTML: {
    "Introduction": {
      introduction:
        "HTML (HyperText Markup Language) is the foundational markup language of the World Wide Web. Every webpage you open in a browser—from simple blogs to complex web apps—uses HTML to define its structure, headings, paragraphs, images, links, and interactive forms.",
      explanation:
        "Created by Tim Berners-Lee at CERN in 1991, HTML evolved from a simple document-sharing format (HTML 1.0 & 2.0) into HTML 4.01, XHTML, and finally modern HTML5 (standardized in 2014). Unlike programming languages, HTML is a declarative markup language: you wrap text and media inside semantic tags, and the browser parses those tags into the Document Object Model (DOM) tree.\n\nEvery HTML5 file starts with <!DOCTYPE html> so browsers enter standards mode, followed by the root <html> element split into two main sections: <head> (invisible metadata, title, stylesheets, scripts) and <body> (all visible content rendered on screen).",
      concepts: [
        { term: "HyperText & Markup", detail: "HyperText links documents together across the web via clickable hyperlinks, while Markup uses <tag> markers to give meaning and structure to raw text." },
        { term: "<!DOCTYPE html>", detail: "An instruction at line 1 telling the browser to render the document using modern HTML5 standards instead of legacy quirks mode." },
        { term: "<head> vs <body>", detail: "<head> holds page title, character encoding (<meta charset='UTF-8'>), and CSS/font links; <body> holds everything users see and interact with." },
        { term: "HTML Elements & Nesting", detail: "An element consists of an opening tag (<p>), content, and a closing tag (</p>). Elements can nest cleanly inside parent containers like <main> or <section>." },
      ],
      syntaxBlocks: [
        `<!-- Complete HTML5 Document Skeleton -->\n<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <title>VINIX HTML5 Page</title>\n</head>\n<body>\n  <h1>Welcome to HTML5</h1>\n  <p>This paragraph is inside the visible body.</p>\n</body>\n</html>`,
        `<!-- Anatomy of an HTML Element with Attributes -->\n<a href="https://vinix.edu" target="_blank" title="Go to VINIX">\n  Visit VINIX Technology\n</a>\n\n<!-- Void (Self-Closing) Elements -->\n<br />\n<hr />\n<img src="logo.png" alt="VINIX Logo" />`,
      ],
      examples:
        "Example 1 — Basic Profile Card Structure:\nUsing <h1> for the student's name, <p> for the bio, and <title> for the browser tab label.\n\nExample 2 — Adding Metadata & Charset:\nAdding <meta charset=\"UTF-8\"> ensures symbols like ₹, €, and emojis display cleanly without garbled characters.",
      practicalDemo:
        "1. Create a file named index.html.\n2. Paste the HTML5 Document Skeleton from the Syntax block above.\n3. Open index.html in Chrome/Edge and press Ctrl+U (View Page Source) or F12 (DevTools Elements) to inspect how the browser parses <head> and <body> into the DOM.",
      realWorldUseCases:
        "Used as the structural skeleton of 100% of websites, web applications (React, Next.js, Angular render to HTML), HTML email templates, and static documentation portals.",
      summary:
        "HTML structures web content using elements. Always start with <!DOCTYPE html>, put metadata in <head>, and place visible page content inside <body>.",
    },
    "Basic Elements": {
      introduction:
        "Basic HTML elements—headings (<h1>–<h6>), paragraphs (<p>), line breaks (<br>), horizontal rules (<hr>), and comments (<!-- -->)—form the everyday building blocks of readable web pages.",
      explanation:
        "Headings establish a logical outline from <h1> (the primary page title, used once per page for SEO and screen readers) down to <h6>. Browsers automatically collapse consecutive spaces and newlines inside raw HTML, so <p> defines distinct text blocks with vertical spacing, while <br> forces a single line break inside an address or poem.\n\nHTML comments (<!-- note -->) are completely ignored by the browser engine and never rendered visually, allowing developers to document sections or temporarily disable markup.",
      concepts: [
        { term: "Heading Hierarchy (<h1>–<h6>)", detail: "<h1> is the highest-level topic heading and <h6> is the smallest subheading. Never skip heading levels just to change font size—use CSS for sizing." },
        { term: "Paragraphs (<p>)", detail: "Block-level containers for prose text. Browsers automatically add top and bottom margin around <p> elements." },
        { term: "Line Breaks (<br>) & Rules (<hr>)", detail: "<br> creates a single line break without starting a new paragraph; <hr> draws a thematic horizontal divider line." },
        { term: "HTML Comments (<!-- ... -->)", detail: "Developer notes inside source code that are ignored during rendering (note: users can still view comments via View Source)." },
      ],
      syntaxBlocks: [
        `<!-- Heading Hierarchy -->\n<h1>Course Title (Largest & Most Important)</h1>\n<h2>Module 1: Foundations</h2>\n<h3>1.2 Basic Elements</h3>\n\n<!-- Paragraphs & Line Breaks -->\n<p>First paragraph of course notes.</p>\n<p>VINIX Technology,<br />Chennai, India</p>\n<hr />`,
        `<!-- Multi-line HTML Comment -->\n<!--\n  TODO: Add student syllabus table below\n  Author: VINIX Curriculum Team\n-->\n<p>Visible content resumes here.</p>`,
      ],
      examples:
        "Example 1 — Blog Article Outline:\n<h1>Why Learn HTML</h1> followed by <h2>1. Structure</h2> and <p> explanation blocks.\n\nExample 2 — Postal Address Formatting:\nUse <p>123 Tech Park,<br />Bengaluru 560001</p> so lines stay grouped in one paragraph without extra paragraph gaps.",
      practicalDemo:
        "Create a short 'About Me' page using one <h1>, two <h2> sections, three <p> blocks, an <hr /> separator, and two <!-- --> comments documenting your sections.",
      realWorldUseCases:
        "Structuring news articles, product descriptions, technical documentation, and accessible outlines for screen readers and Google search crawlers.",
      summary:
        "Use <h1>–<h6> for logical hierarchy, <p> for paragraphs, <br> sparingly for line breaks, <hr> for thematic breaks, and <!-- --> for code documentation.",
    },
    "Text Formatting": {
      introduction:
        "HTML provides dedicated inline tags to emphasize, highlight, quote, and format words inside paragraphs—distinguishing between purely visual styling and meaningful semantic importance.",
      explanation:
        "While <b> (bold) and <i> (italic) change visual appearance, HTML5 recommends <strong> (strong importance) and <em> (spoken emphasis) because screen readers alter their vocal tone on <strong> and <em>. Other useful formatting tags include <mark> (yellow highlight), <small> (fine print), <del> (strikethrough), <ins> (inserted text), <sub> (subscript like H₂O), and <sup> (superscript like x²).",
      concepts: [
        { term: "<strong> vs <b>", detail: "Both render bold by default, but <strong> conveys urgent semantic importance to assistive tools and search engines." },
        { term: "<em> vs <i>", detail: "Both render italic, but <em> indicates stressed emphasis in a sentence, whereas <i> is used for technical terms or foreign phrases." },
        { term: "<u>, <mark>, <del>, <ins>", detail: "<u> underlines text, <mark> highlights search matches, <del> strikes out old prices/text, and <ins> marks newly added text." },
        { term: "<sub> & <sup>", detail: "Subscript (H<sub>2</sub>O) and Superscript (E = mc<sup>2</sup>) for scientific formulas, footnotes, and math expressions." },
      ],
      syntaxBlocks: [
        `<p><strong>Warning:</strong> Minimum passing score is <em>80%</em>.</p>\n<p>Visual only: <b>Bold</b>, <i>Italic</i>, <u>Underlined</u>.</p>`,
        `<p>Course Fee: <del>$99</del> <ins>$49</ins> <mark>Limited Offer</mark></p>\n<p>Chemical formula: H<sub>2</sub>O | Math: 2<sup>10</sup> = 1024</p>\n<p>Inline code: <code>console.log("VINIX")</code></p>`,
      ],
      examples:
        "Example 1 — E-Commerce Price Discount:\n<p>Price: <del>₹2,999</del> <strong>₹1,499</strong></p> clearly shows the original crossed-out price and current price.\n\nExample 2 — Science Formula:\n<p>Water is H<sub>2</sub>O and area is r<sup>2</sup>.</p>",
      practicalDemo:
        "Write a product announcement paragraph using <strong>, <em>, <mark>, <del>, <ins>, and <code>, then inspect how each renders in the browser.",
      realWorldUseCases:
        "E-commerce discount tags, legal fine print (<small>), scientific/math blogs, and search result keyword highlighting (<mark>).",
      summary:
        "Prefer semantic tags like <strong> and <em> over <b> and <i> whenever text carries meaning, and use <sub>, <sup>, <del>, and <mark> for specialized formatting.",
    },
    "Links and Media": {
      introduction:
        "Hyperlinks connect pages across the web, while media tags (<img>, <audio>, <video>) embed rich visuals and sound directly into HTML documents.",
      explanation:
        "The anchor tag <a> uses the href attribute for absolute URLs (https://...), relative paths (./about.html), page anchors (#section), or email/phone links (mailto:, tel:). Always add rel=\"noopener noreferrer\" when using target=\"_blank\" for security.\n\nImages use the void <img> tag with src (image file/URL) and alt (descriptive text for accessibility and broken-image fallback). HTML5 introduced native <audio> and <video> tags with built-in play/pause controls and multiple <source> fallbacks—no Flash plugins needed.",
      concepts: [
        { term: "Hyperlinks (<a href='...'>)", detail: "Navigates users to external sites, internal routes, downloadable files (download attribute), or page sections (#id)." },
        { term: "Images (<img src alt>)", detail: "Self-closing tag; the alt attribute is mandatory for screen readers and displays when an image fails to load." },
        { term: "Audio (<audio controls>)", detail: "Embeds MP3/OGG/WAV audio with native browser playback controls, autoplay, and loop attributes." },
        { term: "Video (<video controls>)", detail: "Embeds MP4/WebM video with poster thumbnail, width/height, muted, and multiple <source> elements." },
      ],
      syntaxBlocks: [
        `<!-- Links -->\n<a href="https://vinix.edu" target="_blank" rel="noopener noreferrer">Open VINIX</a>\n<a href="#quiz">Jump to Quiz Section</a>\n<a href="mailto:support@vinix.edu">Email Support</a>`,
        `<!-- Images, Audio & Video -->\n<figure>\n  <img src="/images/course.png" alt="VINIX Course Preview" width="400" height="240" />\n  <figcaption>Figure 1: Course Dashboard</figcaption>\n</figure>\n\n<audio controls>\n  <source src="intro.mp3" type="audio/mpeg" />\n</audio>\n\n<video controls width="480" poster="thumb.jpg">\n  <source src="lesson.mp4" type="video/mp4" />\n</video>`,
      ],
      examples:
        "Example 1 — Navigation Bar Links:\nLinking Home (index.html), Courses (/courses), and Contact (mailto:) cleanly.\n\nExample 2 — Responsive Video with Fallback Text:\nWrapping <source src='demo.mp4' type='video/mp4' /> inside <video controls> so any browser plays the supported codec.",
      practicalDemo:
        "Create a media gallery section containing a clickable image wrapped in an <a> tag, an <audio controls> player, and a <video controls> element with a poster image.",
      realWorldUseCases:
        "Online learning video players, e-commerce product galleries, podcast players, and multi-page navigation menus.",
      summary:
        "Use <a href> for navigation, always write descriptive alt text on <img>, and embed native multimedia cleanly with <audio controls> and <video controls>.",
    },
    "Lists and Tables": {
      introduction:
        "Lists organize grouped items sequentially or non-sequentially, while HTML tables display structured two-dimensional row-and-column datasets.",
      explanation:
        "Ordered lists (<ol>) automatically number steps (1, 2, 3 or A, B, C), unordered lists (<ul>) display bullets for menus or feature lists, and description lists (<dl>) pair terms (<dt>) with definitions (<dd>).\n\nTables use <table> as the wrapper, <thead> for column headers (<th>), <tbody> for data rows (<tr> and <td>), and <tfoot> for totals. Attributes like colspan and rowspan merge cells across columns or rows, and scope=\"col\" improves screen reader navigation.",
      concepts: [
        { term: "Ordered (<ol>) & Unordered (<ul>) Lists", detail: "Both contain <li> list items and can be nested inside one another for sub-menus or multi-level outlines." },
        { term: "Description Lists (<dl>, <dt>, <dd>)", detail: "Ideal for glossaries, FAQs, and key-value metadata pairs." },
        { term: "Table Structure (<thead>, <tbody>, <tfoot>)", detail: "Separating header, body, and footer rows lets browsers repeat headers when printing and keeps tables accessible." },
        { term: "colspan & rowspan", detail: "Merges multiple horizontal columns (colspan='2') or vertical rows (rowspan='2') into one cell." },
      ],
      syntaxBlocks: [
        `<!-- Ordered, Unordered & Nested Lists -->\n<ol type="1">\n  <li>Study Topic Lesson</li>\n  <li>Pass 5-Question Quiz\n    <ul>\n      <li>Minimum 4/5 (80%)</li>\n      <li>Unlimited Retakes</li>\n    </ul>\n  </li>\n</ol>`,
        `<!-- Accessible HTML Data Table -->\n<table>\n  <caption>Student Exam Scores</caption>\n  <thead>\n    <tr><th scope="col">Student</th><th scope="col">Course</th><th scope="col">Score</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Aarav</td><td>HTML</td><td>96%</td></tr>\n    <tr><td>Priya</td><td>CSS</td><td>92%</td></tr>\n  </tbody>\n  <tfoot>\n    <tr><td colspan="2">Average Score</td><td>94%</td></tr>\n  </tfoot>\n</table>`,
      ],
      examples:
        "Example 1 — Navigation List:\nUsing <ul><li><a href='/'>Home</a></li></ul> is the web standard for accessible navbars.\n\nExample 2 — Gradebook Table:\nUsing <thead> for Student/Course/Score headers and <td colspan='2'> in <tfoot> to span the Average label.",
      practicalDemo:
        "Build a weekly study schedule table with <thead> days of the week, <tbody> time slots, and a colspan cell for 'Weekend Revision'.",
      realWorldUseCases:
        "Pricing comparison tables, financial reports, admin dashboards, dropdown navigation menus, and step-by-step recipe instructions.",
      summary:
        "Use <ol>/<ul> for grouped items and <table> with <thead>, <tbody>, <th scope='col'>, and <caption> strictly for tabular data (never for page layout).",
    },
    "Forms": {
      introduction:
        "HTML Forms collect user input—logins, registrations, search queries, feedback, and file uploads—and send it securely to backend servers.",
      explanation:
        "A <form> wraps input controls and defines action (the server endpoint) and method (GET for searches, POST for sensitive/mutating data). Every <input> should be paired with a <label for='id'> so clicking the label focuses the input and screen readers announce it.\n\nHTML5 adds specialized input types (email, password, number, date, file, checkbox, radio), <select> dropdowns, multi-line <textarea>, and built-in validation attributes (required, minlength, pattern, min, max).",
      concepts: [
        { term: "<form action method>", detail: "GET appends form data to the URL; POST sends data inside the HTTP request body (required for passwords and file uploads)." },
        { term: "<label for='...'>", detail: "Connects descriptive text to an input's id attribute, improving both usability (larger click target) and accessibility." },
        { term: "Input Types", detail: "text, email, password, number, date, checkbox, radio, file, and submit provide native keyboards and pickers on mobile and desktop." },
        { term: "Native Validation", detail: "Attributes like required, minlength='6', and type='email' validate input in the browser before submitting." },
      ],
      syntaxBlocks: [
        `<form action="/api/auth/register" method="POST">\n  <div>\n    <label for="fullName">Full Name</label>\n    <input id="fullName" name="name" type="text" required minlength="2" placeholder="Aarav Sharma" />\n  </div>\n  <div>\n    <label for="email">Email</label>\n    <input id="email" name="email" type="email" required />\n  </div>\n  <div>\n    <label for="course">Select Course</label>\n    <select id="course" name="course">\n      <option value="html">HTML</option>\n      <option value="css">CSS</option>\n      <option value="js">JavaScript</option>\n    </select>\n  </div>\n  <div>\n    <label for="bio">Notes</label>\n    <textarea id="bio" name="bio" rows="3"></textarea>\n  </div>\n  <button type="submit">Register Now</button>\n</form>`,
        `<!-- Radio Buttons & Checkboxes -->\n<fieldset>\n  <legend>Skill Level</legend>\n  <label><input type="radio" name="level" value="beginner" checked /> Beginner</label>\n  <label><input type="radio" name="level" value="advanced" /> Advanced</label>\n</fieldset>\n<label><input type="checkbox" name="terms" required /> I accept Terms</label>`,
      ],
      examples:
        "Example 1 — Login Form:\nUsing type='email' and type='password' with required prevents blank submissions automatically.\n\nExample 2 — Radio Group:\nGiving all radio buttons the exact same name='level' ensures the user can select only one option at a time.",
      practicalDemo:
        "Build a Course Enrollment Form with name, email, phone (pattern='[0-9]{10}'), course dropdown (<select>), and terms checkbox, then test browser validation by clicking Submit empty.",
      realWorldUseCases:
        "User login/registration, checkout flows, job applications, admin CMS forms, and search bars.",
      summary:
        "Always pair <label> with <input>, use POST for sensitive forms, choose semantic input types (email, date, number), and add native validation attributes.",
    },
    "Semantic HTML": {
      introduction:
        "Semantic HTML uses descriptive tag names like <header>, <nav>, <main>, <section>, <article>, <aside>, and <footer> instead of generic <div> soup so both machines and humans immediately understand page structure.",
      explanation:
        "Before HTML5, developers built entire layouts with <div id='header'> and <div id='footer'>. Semantic elements bake meaning directly into the tag name: screen readers let visually impaired users jump directly to <main> or <nav>, search engines identify your primary content inside <article>, and browser Reader Modes extract clean text effortlessly.",
      concepts: [
        { term: "<header> & <nav>", detail: "<header> holds introductory branding or hero content; <nav> wraps major site navigation link groups." },
        { term: "<main>", detail: "Represents the dominant unique content of the <body> (use only one visible <main> per page)." },
        { term: "<section> vs <article>", detail: "<section> groups thematically related content with a heading; <article> is a self-contained item (blog post, news card, comment) that makes sense independently." },
        { term: "<aside> & <footer>", detail: "<aside> holds tangential sidebar content/callouts; <footer> contains copyright, legal links, and author info." },
      ],
      syntaxBlocks: [
        `<body>\n  <header>\n    <img src="logo.png" alt="VINIX" />\n    <nav aria-label="Main Navigation">\n      <a href="/">Home</a>\n      <a href="/courses">Courses</a>\n    </nav>\n  </header>\n\n  <main>\n    <section aria-labelledby="featured">\n      <h1 id="featured">Featured Courses</h1>\n      <article>\n        <h2>HTML5 Mastery</h2>\n        <p>Complete semantic markup guide.</p>\n      </article>\n    </section>\n    <aside>\n      <h3>Quick Tip</h3>\n      <p>Pass 5-question quizzes to unlock next topics.</p>\n    </aside>\n  </main>\n\n  <footer>\n    <p>&copy; 2026 VINIX Technology</p>\n  </footer>\n</body>`,
      ],
      examples:
        "Example 1 — Blog Page:\nWrap the top navbar in <header><nav>, the blog post in <main><article>, related posts in <aside>, and copyright in <footer>.\n\nExample 2 — News Feed:\nEach news card is an <article> inside a <section> titled 'Latest News'.",
      practicalDemo:
        "Take a <div>-based webpage layout and refactor every wrapper into <header>, <nav>, <main>, <section>, <article>, <aside>, and <footer>.",
      realWorldUseCases:
        "SEO-optimized blogs, accessible government/enterprise portals, e-commerce product pages, and clean documentation sites.",
      summary:
        "Replace generic <div> containers with semantic landmarks (<header>, <nav>, <main>, <section>, <article>, <aside>, <footer>) to boost accessibility, SEO, and code clarity.",
    },
    "Advanced HTML": {
      introduction:
        "Advanced HTML covers embedding external apps with <iframe>, displaying reserved characters via HTML entities, storing custom metadata with data-* attributes, and configuring SEO/social <meta> tags.",
      explanation:
        "HTML entities (&lt;, &gt;, &amp;, &copy;, &nbsp;) allow you to render characters like < or > as visible text instead of having the browser parse them as tags. Custom data-* attributes (like data-course-id=\"14\") attach structured values directly to DOM elements for JavaScript to read via element.dataset. Meanwhile, Open Graph (<meta property='og:title'>) and SEO meta tags control how your site appears on Google and WhatsApp/LinkedIn previews.",
      concepts: [
        { term: "Iframes (<iframe>)", detail: "Embeds another HTML page, YouTube video, or Google Map inside a framed box. Use loading='lazy' and sandbox for security." },
        { term: "HTML Entities", detail: "Special codes starting with & and ending with ; (e.g., &lt;div&gt; renders <div> literally; &copy; renders ©)." },
        { term: "data-* Attributes", detail: "Custom attributes (e.g., data-user-role='student') accessible cleanly in JavaScript through element.dataset.userRole." },
        { term: "SEO & Open Graph Meta Tags", detail: "<meta name='description'> helps Google snippets; og:title, og:description, and og:image style link previews when shared." },
      ],
      syntaxBlocks: [
        `<!-- SEO & Social Sharing Meta Tags -->\n<head>\n  <meta name="description" content="Master HTML5 at VINIX Technology" />\n  <meta property="og:title" content="VINIX HTML Course" />\n  <meta property="og:image" content="/images/courses/html.png" />\n</head>`,
        `<!-- Iframe, Entities & Data Attributes -->\n<p>To write a paragraph tag, type &lt;p&gt;Hello&lt;/p&gt; &copy; 2026.</p>\n\n<button data-course-slug="html" data-module="1" onclick="console.log(this.dataset.courseSlug)">\n  Inspect Data Attribute\n</button>\n\n<iframe src="https://example.com" title="Embedded Demo" width="100%" height="300" loading="lazy"></iframe>`,
      ],
      examples:
        "Example 1 — Displaying Code in Tutorials:\nWrite &lt;h1&gt;Title&lt;/h1&gt; so the browser displays the literal angle brackets instead of creating a heading.\n\nExample 2 — Reading data-* in JS:\nbutton.dataset.courseSlug reads data-course-slug without parsing class names.",
      practicalDemo:
        "Add Open Graph meta tags to a page <head>, display a literal HTML snippet using &lt; and &gt;, and log a custom data-topic attribute on button click.",
      realWorldUseCases:
        "Embedding interactive maps/videos, rich link previews on WhatsApp/LinkedIn, UI widget state hooks via data-*, and interactive code documentation.",
      summary:
        "Use HTML entities for reserved characters, data-* for clean DOM metadata, <meta> tags for SEO & social cards, and sandboxed <iframe> for external embeds.",
    },
    "HTML5": {
      introduction:
        "HTML5 modernized the web with semantic tags, native multimedia, local storage APIs, built-in accessibility (ARIA), and technical SEO fundamentals.",
      explanation:
        "Accessibility (a11y) ensures people using keyboards, screen readers, or voice navigation can use your site effortlessly: use semantic tags, logical tab order, descriptive alt attributes, high color contrast, and ARIA attributes (aria-label, aria-expanded, role) only when native HTML isn't enough.\n\nTechnical SEO relies on a single descriptive <h1>, meaningful <title> and <meta name='description'>, clean URLs, alt text on images, and fast-loading semantic markup.",
      concepts: [
        { term: "HTML5 Native Features", detail: "Includes <video>, <audio>, <canvas>, <svg>, <details>/<summary>, <dialog>, and browser APIs like localStorage." },
        { term: "Web Accessibility (WCAG & ARIA)", detail: "aria-label names icon-only buttons; keyboard users rely on native <button> and <a> elements rather than clickable <div>s." },
        { term: "SEO Basics", detail: "Unique <title> (50-60 chars), <meta name='description'> (140-160 chars), single <h1>, semantic hierarchy, and descriptive image alt text." },
        { term: "Interactive <details> & <dialog>", detail: "Native accordion (<details><summary>) and modal (<dialog>) elements work without external JavaScript libraries." },
      ],
      syntaxBlocks: [
        `<!-- Accessible Icon Button & Native Accordion -->\n<button type="button" aria-label="Close Navigation Menu">\n  &times;\n</button>\n\n<details>\n  <summary>What is the passing score for VINIX Topic Quizzes?</summary>\n  <p>You must score at least 4 out of 5 (80%) to unlock the next topic.</p>\n</details>`,
        `<!-- Progress & Meter Elements -->\n<label for="courseProg">Course Progress:</label>\n<progress id="courseProg" value="75" max="100">75%</progress>`,
      ],
      examples:
        "Example 1 — Accessible Icon Button:\nA search button with only a magnifying glass icon must include aria-label=\"Search courses\" so screen readers don't announce an empty button.\n\nExample 2 — Zero-JS FAQ Accordion:\n<details><summary>Question</summary><p>Answer</p></details> expands and collapses natively.",
      practicalDemo:
        "Build an accessible FAQ section using <details>/<summary>, a <progress> bar, and an aria-label button, then test navigating everything using only the Tab and Enter keys.",
      realWorldUseCases:
        "ADA/WCAG-compliant SaaS products, Google-ranked marketing landing pages, native modals/accordions, and offline-capable web apps.",
      summary:
        "HTML5 gives you native interactive tags, accessibility hooks (ARIA), and clean semantic structure that powers both screen readers and high search rankings.",
    },
    "Mini Project: Personal Portfolio Website": {
      introduction:
        "Bring everything you learned in HTML together by building a complete, semantic, accessible Personal Portfolio Website from scratch.",
      explanation:
        "A real portfolio site combines every major HTML5 skill: a clean document <head> with SEO meta tags, a <header><nav> linking smoothly to #about, #skills, #projects, and #contact sections, a semantic <main> containing project <article> cards and an HTML5 skills <table>, a validated <form> for contact inquiries, and a <footer>.",
      concepts: [
        { term: "Single-Page Anchor Navigation", detail: "Links like href='#projects' scroll smoothly to <section id='projects'>." },
        { term: "Project Showcase Cards", detail: "Each project uses <article>, <figure> with <img> + <figcaption>, and an external link." },
        { term: "Skills & Experience Table", detail: "Structured with <thead> and <tbody> showing technology domain and proficiency." },
        { term: "Validated Contact Form", detail: "Combines name, email, inquiry type (<select>), message (<textarea>), and submit button." },
      ],
      syntaxBlocks: [
        `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <title>Aarav Sharma | Web Developer Portfolio</title>\n</head>\n<body>\n  <header>\n    <h1>Aarav Sharma</h1>\n    <nav>\n      <a href="#about">About</a>\n      <a href="#projects">Projects</a>\n      <a href="#contact">Contact</a>\n    </nav>\n  </header>\n  <main>\n    <section id="about"><h2>About Me</h2><p>Passionate developer trained at VINIX.</p></section>\n    <section id="projects">\n      <h2>Projects</h2>\n      <article><h3>Personal Portfolio</h3><p>Built with semantic HTML5.</p></article>\n    </section>\n    <section id="contact">\n      <h2>Contact Me</h2>\n      <form><input type="email" required placeholder="Your Email" /><button type="submit">Send</button></form>\n    </section>\n  </main>\n  <footer>&copy; 2026 Aarav Sharma</footer>\n</body>\n</html>`,
      ],
      examples:
        "Example 1 — Complete Portfolio Skeleton:\nCombines <header>, <nav>, <main>, 3 <section> blocks, <article> cards, and <form> in a single valid HTML5 document.",
      practicalDemo:
        "Customize the portfolio template with your own name, 2 projects, a 3-row skills table, and a validated contact form, then submit your code in the Practical Lab below before taking the Module 2 Exam!",
      realWorldUseCases:
        "Developer resume websites, freelancer showcase pages, and baseline templates for React/CSS styling.",
      summary:
        "Congratulations on completing all 10 HTML topics! Submit your portfolio lab, pass the quiz, and unlock the 50-question Module 2 Examination.",
    },
  },

  CSS: {
    "Introduction": {
      introduction:
        "CSS (Cascading Style Sheets) controls how HTML elements look on screen, paper, or mobile devices — covering colors, fonts, spacing, borders, layout grids, and animations. Without CSS, every webpage looks like plain black-and-white text. CSS separates content (HTML) from presentation (CSS), allowing a single stylesheet to style hundreds of pages consistently.",
      explanation:
        "The 'Cascade' in CSS resolves conflicts when multiple rules target the same element using three checks in order: stylesheet origin/importance (!important), selector specificity (ID > Class > Element), and source order (last rule wins). Styles can be applied inline via the style attribute (highest priority, avoid for large sites), internally inside a <style> tag in <head>, or externally in a dedicated .css file linked with <link rel='stylesheet' href='styles.css'> — the industry standard for maintainability and browser caching.",
      concepts: [
        { term: "Rule Set Anatomy", detail: "A CSS rule has a selector (target element) followed by curly braces { property: value; } declarations." },
        { term: "Inline vs Internal vs External CSS", detail: "Inline uses style='...' on a tag; Internal uses <style> in <head>; External uses <link rel='stylesheet'> and scales across entire apps." },
        { term: "Specificity Hierarchy", detail: "Inline (1000) > ID #id (100) > Class .cls / Attribute / Pseudo-class (10) > Element div / Pseudo-element (1)." },
        { term: "Cascade & Inheritance", detail: "Text properties like color and font-family inherit from parent to child; box properties like border and margin do not inherit." },
      ],
      syntaxBlocks: [
        `/* styles.css — External Stylesheet Rule Anatomy */\n/* Selector { property: value; } */\nh1 {\n  color: #dc2626;\n  font-size: 2rem;\n  font-family: 'Inter', sans-serif;\n}\n\np {\n  color: #334155;\n  line-height: 1.6;\n}`,
        `<!-- Linking External, Internal, and Inline CSS in index.html -->\n<head>\n  <!-- 1. External CSS (Recommended) -->\n  <link rel="stylesheet" href="styles.css" />\n  <!-- 2. Internal CSS (Single-page overrides) -->\n  <style>\n    body { background-color: #f8fafc; }\n  </style>\n</head>\n<body>\n  <!-- 3. Inline CSS (Highest specificity - use sparingly) -->\n  <p style="color: green; font-weight: bold;">Highlighted notice</p>\n</body>`,
      ],
      examples:
        "Example 1 — Resolving Cascade & Specificity:\np { color: blue; }\n.highlight { color: orange; }\n#main-note { color: crimson; }\n/* On <p id='main-note' class='highlight'>, text turns CRIMSON because ID (100) beats Class (10) and Element (1). */\n\nExample 2 — Inheriting Typography:\nbody { font-family: Arial, sans-serif; color: #1e293b; }\n/* Every nested <h1>, <p>, and <li> automatically inherits Arial and #1e293b unless explicitly overridden. */",
      practicalDemo:
        "Create a <style> rule or styles.css snippet styling body background (#f8fafc), h1 color (#dc2626), and paragraph line-height (1.7). Include a class .badge that overrides the paragraph color.",
      realWorldUseCases:
        "Brand design tokens, multi-page corporate sites, dark/light theme stylesheets, and print-friendly invoice layouts.",
      summary:
        "External CSS keeps markup clean and styling reusable; understanding specificity prevents confusing style overrides.",
    },
    "Selectors": {
      introduction:
        "CSS selectors are patterns that tell the browser exactly which HTML elements to style. Mastering selectors lets you target specific cards, form states, alternating table rows, or first letters without cluttering HTML with dozens of extra classes.",
      explanation:
        "Simple selectors match tag names (p), classes (.card, reusable), IDs (#header, unique), or universal (*). Combinators target relationships: descendant (div p matches any depth), child (div > p matches direct children only), adjacent sibling (h2 + p matches the immediate next p), and general sibling (h2 ~ p matches all following siblings). Pseudo-classes (:hover, :focus, :nth-child(even)) react to state or position, while pseudo-elements (::before, ::after) inject decorative content without extra HTML tags.",
      concepts: [
        { term: "Class (.name) vs ID (#name)", detail: "Classes can be reused on many elements and combined (class='btn btn-primary'); IDs must be unique per page." },
        { term: "Attribute Selectors", detail: "Match tags by attributes: input[type='email'], a[href^='https'], or a[target='_blank']." },
        { term: "Combinators (>, +, ~, space)", detail: "Control parent-child and sibling targeting precision without adding extra classes." },
        { term: "Pseudo-classes & Pseudo-elements", detail: ":hover/:focus/:nth-child(odd) match state/index; ::before/::after create virtual styling elements." },
      ],
      syntaxBlocks: [
        `/* Basic, Attribute & Combinator Selectors */\n* { box-sizing: border-box; }\n.btn-primary { background: #dc2626; color: #fff; }\n#navbar { position: sticky; top: 0; }\ninput[type="email"] { border: 2px solid #94a3b8; }\n\n/* Combinators */\n.card > h3 { margin-top: 0; }      /* Direct child only */\nh2 + p { font-size: 1.125rem; }    /* First p right after h2 */\nul li { list-style: disc; }        /* Any nested li */`,
        `/* Pseudo-classes & Pseudo-elements */\n.btn-primary:hover { background: #b91c1c; cursor: pointer; }\ninput:focus { outline: 2px solid #2563eb; }\ntr:nth-child(even) { background-color: #f1f5f9; }\nli:first-child { font-weight: 700; }\n\n.required-label::after {\n  content: " *";\n  color: #dc2626;\n}`,
      ],
      examples:
        "Example 1 — Zebra-Striped Table Without Extra Classes:\ntable tr:nth-child(even) { background: #f8fafc; }\ntable tr:hover { background: #fee2e2; }\n/* Output: Even rows are light slate, and hovering any row highlights it light red. */\n\nExample 2 — Targeting External Links Only:\na[href^='https']::after { content: ' (ext)'; font-size: 0.75em; color: #64748b; }\n/* Output: <a href='https://vinix.in'>Site</a> visually appends '(ext)' while /about stays clean. */",
      practicalDemo:
        "Write CSS rules using at least one class selector, one attribute selector for input[type='email'], one :hover pseudo-class, and one tr:nth-child(even) rule.",
      realWorldUseCases:
        "Interactive navigation links, accessible focus rings for keyboard users, form validation feedback (:invalid/:valid), and stripped data tables.",
      summary:
        "Combinators, attribute selectors, and pseudo-classes eliminate redundant HTML classes and power interactive UI states.",
    },
    "Colors and Backgrounds": {
      introduction:
        "Color and background styling establish visual hierarchy, brand identity, and readable contrast. Modern CSS supports named colors, HEX, RGB/RGBA, HSL/HSLA, multi-stop gradients, and layered background images.",
      explanation:
        "HEX (#dc2626) encodes Red-Green-Blue pairs in base-16; RGBA (rgba(15, 23, 42, 0.8)) adds an alpha transparency channel from 0 to 1; HSL (hsl(0, 84%, 50%)) separates Hue (0-360 deg), Saturation, and Lightness, making it easy to create lighter hover shades by adjusting L%. For backgrounds, background-size: cover scales an image cleanly to fill any hero banner while background-position: center keeps subjects centered, and linear-gradient() overlays improve text legibility over photos.",
      concepts: [
        { term: "HEX, RGB(A) & HSL(A)", detail: "#0f172a is compact; rgba() adds opacity without fading child text; hsl() simplifies theme variations." },
        { term: "Opacity vs Alpha Channel", detail: "opacity: 0.5 fades the entire element and its children; rgba(..., 0.5) fades only that color property." },
        { term: "Linear & Radial Gradients", detail: "linear-gradient(135deg, #dc2626, #7f1d1d) creates crisp resolution-independent color blends." },
        { term: "Background Sizing & Layering", detail: "background: linear-gradient(...), url('hero.jpg') center/cover no-repeat layers a dark tint over an image." },
      ],
      syntaxBlocks: [
        `/* Color Formats & Transparency */\n.brand-banner {\n  color: #ffffff;                        /* HEX white */\n  background-color: rgb(220, 38, 38);    /* Solid RGB */\n  border-color: hsla(0, 84%, 60%, 0.4);  /* 40% opaque border */\n}\n.glass-overlay {\n  background: rgba(255, 255, 255, 0.85);\n  backdrop-filter: blur(8px);\n}`,
        `/* Gradients & Responsive Hero Backgrounds */\n.hero-section {\n  background-image:\n    linear-gradient(to right, rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.3)),\n    url('/images/hero-bg.png');\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n  min-height: 420px;\n}`,
      ],
      examples:
        "Example 1 — Readable Text Over Hero Photo:\nBy layering linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)) before url('bg.jpg'), white headline text retains WCAG AA >4.5:1 contrast across bright photos.\n\nExample 2 — Button Hover Using HSL Lightness:\n.btn { background: hsl(355, 78%, 48%); }\n.btn:hover { background: hsl(355, 78%, 40%); }\n/* Output: Hover state darkens the exact same hue cleanly by 8%. */",
      practicalDemo:
        "Style a hero card with a 135-degree linear-gradient background, rgba border, and crisp high-contrast white heading text.",
      realWorldUseCases:
        "Hero banners, frosted glass navbars (backdrop-filter), status badges (success green, warning amber, error red), and dark-mode palettes.",
      summary:
        "Choosing RGBA/HSL colors and properly sized background layers creates crisp contrast and polished surfaces.",
    },
    "Text Styling": {
      introduction:
        "Over 80% of web content is text, making typography one of the highest-impact skills in frontend engineering. CSS controls font families, relative sizing (rem/em), weights, line spacing, alignment, and multi-line truncation.",
      explanation:
        "Always specify a font-family fallback stack ending in a generic family (sans-serif, serif, or monospace) in case custom Google Fonts fail to load. Use rem (relative to root <html> font-size, default 16px) for consistent scaling across components and accessible browser zoom support. Readable body copy typically uses font-size: 1rem to 1.125rem, line-height: 1.5 to 1.75 (unitless so child elements scale proportionally), and max-width: 65ch so lines do not stretch uncomfortably wide.",
      concepts: [
        { term: "Font Fallback Stacks", detail: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif ensures reliable rendering across OSes." },
        { term: "px vs em vs rem", detail: "px is fixed; em scales with parent font-size (can compound); rem scales cleanly from root <html> (1rem = 16px)." },
        { term: "Unitless line-height", detail: "line-height: 1.6 sets spacing proportional to the element's own font-size without inheritance bugs." },
        { term: "Text Truncation & Wrapping", detail: "text-overflow: ellipsis + white-space: nowrap + overflow: hidden cleanly clips long single-line titles." },
      ],
      syntaxBlocks: [
        `/* Typographic Scale & Font Loading */\nhtml { font-size: 16px; }\n\nbody {\n  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;\n  font-size: 1rem;\n  line-height: 1.65;\n  color: #1e293b;\n}\n\nh1 {\n  font-size: 2.25rem;      /* 36px */\n  font-weight: 800;\n  letter-spacing: -0.025em;\n  line-height: 1.2;\n}`,
        `/* Decoration, Alignment & Ellipsis Truncation */\n.price-old {\n  text-decoration: line-through;\n  color: #94a3b8;\n}\n.badge-label {\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  font-size: 0.75rem;\n}\n.card-title-single {\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}`,
      ],
      examples:
        "Example 1 — Consistent Type Scale with rem:\nhtml { font-size: 16px; }\n.subtitle { font-size: 1.25rem; } /* Renders at 20px */\n.caption { font-size: 0.875rem; } /* Renders at 14px */\n/* If user raises browser base font to 20px, everything scales proportionally! */\n\nExample 2 — Preventing Card Overflow:\nAdding white-space: nowrap; overflow: hidden; text-overflow: ellipsis; turns 'Complete JavaScript Masterclass Bootcamp' into 'Complete JavaScript Mast...' inside a 220px sidebar.",
      practicalDemo:
        "Create typography rules for body (1rem, 1.6 line-height), h1 (2rem, bold, tight tracking), and a .truncate class using text-overflow: ellipsis.",
      realWorldUseCases:
        "Blog articles, dashboard KPI labels, e-commerce strikethrough discounts, and sidebar topic titles that never break layout.",
      summary:
        "Using rem units, unitless line-heights, and clean fallback font stacks produces readable, accessible typography everywhere.",
    },
    "Box Model": {
      introduction:
        "Every HTML element in CSS is rendered as a rectangular box made of four concentric layers: Content, Padding, Border, and Margin. Nearly every alignment or unexpected horizontal scrollbar bug traces back to misunderstanding the CSS Box Model.",
      explanation:
        "By default (box-sizing: content-box), setting width: 300px plus padding: 20px and border: 5px makes the total rendered width 350px (300 + 20*2 + 5*2), causing grids to overflow! Setting box-sizing: border-box fixes this so padding and border fit inside the declared 300px width. Notice also that vertical margins between two sibling blocks collapse to the larger margin rather than adding together, whereas padding stays inside the border and carries the background color.",
      concepts: [
        { term: "Content -> Padding -> Border -> Margin", detail: "Inner text/image (content), internal breathing room (padding), frame (border), external spacing between neighbors (margin)." },
        { term: "box-sizing: border-box", detail: "Includes padding and border inside width/height so a width: 50% two-column layout never wraps accidentally." },
        { term: "Shorthand Clockwise Rule", detail: "margin: 10px 20px 15px 5px follows Top -> Right -> Bottom -> Left; 2 values = vertical horizontal." },
        { term: "Margin Collapse & Auto Centering", detail: "Adjacent top/bottom margins merge; margin: 0 auto horizontally centers any block with a defined width." },
      ],
      syntaxBlocks: [
        `/* Global Box-Sizing Reset (Standard in every project) */\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\n.course-card {\n  width: 320px;\n  padding: 24px;               /* Inside border, shows card background */\n  border: 1px solid #e2e8f0;   /* Visible outline */\n  border-radius: 12px;\n  margin: 16px auto;           /* 16px top/bottom, horizontally centered */\n  background: #ffffff;\n}`,
        `/* Padding/Margin Shorthand Patterns */\n.box-2val { padding: 12px 24px; }          /* 12px top/bottom, 24px left/right */\n.box-4val { margin: 8px 16px 24px 0; }     /* Top Right Bottom Left */\n.pill {\n  display: inline-block;\n  padding: 6px 14px;\n  border: 2px solid #dc2626;\n  border-radius: 9999px;\n}`,
      ],
      examples:
        "Example 1 — content-box vs border-box Calculation:\n.a { box-sizing: content-box; width: 200px; padding: 20px; border: 5px solid; }\n/* Rendered width = 200 + 40 + 10 = 250px! */\n.b { box-sizing: border-box; width: 200px; padding: 20px; border: 5px solid; }\n/* Rendered width = exactly 200px (content shrinks to 150px). */\n\nExample 2 — Centering a Container:\n.container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }\n/* Output: Content never exceeds 1120px and stays centered on wide monitors. */",
      practicalDemo:
        "Apply box-sizing: border-box universally and design a 300px card with 20px padding, 1px solid border, 12px border-radius, and centered auto margin.",
      realWorldUseCases:
        "Page max-width containers, button padding hit-areas, pricing cards, and preventing unintended horizontal page scrollbars.",
      summary:
        "Adding box-sizing: border-box at the top of your stylesheet eliminates box math surprises across layouts.",
    },
    "Layout": {
      introduction:
        "Before reaching for Flexbox or Grid, every developer must understand CSS display modes, normal document flow, CSS positioning, and stacking context (z-index). These determine how elements stack, overlap, stick during scroll, and handle overflowing content.",
      explanation:
        "display: block takes full parent width and starts on a new line (div, p, section); display: inline flows within text and ignores width/height (span, a); display: inline-block flows inline while honoring width, height, and vertical margins; display: none removes the element from layout completely. position: relative keeps an element in flow while creating a reference frame for position: absolute children (such as notification badges on icons). position: sticky stays in flow until scroll reaches top: 0 — ideal for navbars.",
      concepts: [
        { term: "block vs inline vs inline-block vs none", detail: "Controls line-break behavior and whether width/height/top-bottom margin take effect." },
        { term: "relative & absolute Positioning", detail: "Set position: relative on parent, then position: absolute; top: 8px; right: 8px on child to pin badges inside cards." },
        { term: "fixed vs sticky Positioning", detail: "fixed pins to the viewport permanently; sticky scrolls normally until hitting a threshold like top: 0." },
        { term: "z-index & overflow", detail: "z-index layers positioned elements (modal over navbar); overflow: auto adds scrollbars when content exceeds fixed height." },
      ],
      syntaxBlocks: [
        `/* Sticky Header & Notification Badge with Relative/Absolute */\n.navbar {\n  position: sticky;\n  top: 0;\n  z-index: 50;\n  background: #ffffff;\n}\n\n.card-wrapper { position: relative; }\n.sale-badge {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  background: #dc2626;\n  color: #fff;\n  padding: 4px 10px;\n  border-radius: 999px;\n}`,
        `/* Fixed Modal Backdrop & Scrollable Sidebar */\n.modal-backdrop {\n  position: fixed;\n  inset: 0;            /* top:0 right:0 bottom:0 left:0 */\n  z-index: 100;\n  background: rgba(15, 23, 42, 0.6);\n}\n.sidebar-scroll {\n  height: 100vh;\n  overflow-y: auto;\n}`,
      ],
      examples:
        "Example 1 — Pinning a 'NEW' Badge to Card Top-Right:\nIf .card lacks position: relative, .badge { position: absolute; top: 0; right: 0; } jumps to the top-right of the entire browser window! Adding position: relative on .card anchors the badge neatly inside the card corner.\n\nExample 2 — Stacking Order with z-index:\nNavbar has z-index: 50 and Login Modal has z-index: 100, ensuring the modal dark backdrop covers the sticky navbar properly.",
      practicalDemo:
        "Build a relative card containing an absolute top-right 'PRO' badge, plus a sticky top header with z-index: 50.",
      realWorldUseCases:
        "Sticky navigation headers, floating WhatsApp/chat buttons (fixed), discount tags on product thumbnails (absolute), and modal overlays.",
      summary:
        "Mastering display types, relative/absolute pairs, sticky headers, and z-index handles all overlay and scroll UI patterns.",
    },
    "Flexbox": {
      introduction:
        "CSS Flexbox (Flexible Box Layout) is a one-dimensional layout system built to align items in a row or column, distribute empty space fairly, and center elements vertically and horizontally with almost zero boilerplate.",
      explanation:
        "Applying display: flex to a parent turns its direct children into flex items arranged along a main axis (default row) and cross axis (default vertical column). Parent properties control overall alignment: justify-content aligns along the main axis (center, space-between), align-items aligns along the cross axis (center, stretch), gap inserts clean spacing without outer margins, and flex-wrap: wrap prevents horizontal overflow on narrow screens. Child items use flex: 1 to share remaining space equally.",
      concepts: [
        { term: "Main Axis vs Cross Axis", detail: "With flex-direction: row, justify-content works horizontally and align-items works vertically; column flips both axes." },
        { term: "justify-content & align-items", detail: "space-between pushes logo left and links right; align-items: center vertically centers mismatched heights." },
        { term: "gap & flex-wrap", detail: "gap: 16px spaces items cleanly without double-margin hacks; flex-wrap: wrap lets cards drop cleanly to the next line." },
        { term: "flex: grow shrink basis", detail: "flex: 1 lets sidebar/content or equal cards expand proportionally; flex-shrink: 0 stops icons or avatars from squishing." },
      ],
      syntaxBlocks: [
        `/* Navbar: Logo Left, Nav Center, Actions Right */\n.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 24px;\n  padding: 16px 32px;\n}\n\n.nav-links {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  list-style: none;\n}`,
        `/* Perfect Vertical + Horizontal Centering & Wrapping Card Row */\n.center-hero {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  min-height: 360px;\n}\n\n.card-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n.card-item { flex: 1 1 280px; } /* Min 280px, grows equally */`,
      ],
      examples:
        "Example 1 — Centered Empty-State Panel:\n.empty-box { display: flex; flex-direction: column; justify-content: center; align-items: center; height: 300px; }\n/* Output: Icon, heading, and button sit dead center horizontally and vertically. */\n\nExample 2 — Sidebar + Fluid Main Reader:\n.workspace { display: flex; }\n.sidebar { width: 280px; flex-shrink: 0; }\n.reader { flex: 1; }\n/* Output: Sidebar never shrinks below 280px while reader consumes 100% of remaining viewport width. */",
      practicalDemo:
        "Create a responsive navbar using display: flex, justify-content: space-between, align-items: center, and a card row using flex-wrap: wrap and gap: 16px.",
      realWorldUseCases:
        "Navigation headers, button groups, pricing feature lists, user avatar + name rows, and full-height centered auth forms.",
      summary:
        "Flexbox solves single-axis alignment, navbar spacing, and fluid sidebar-content layouts cleanly in a few lines.",
    },
    "CSS Grid": {
      introduction:
        "While Flexbox excels along a single axis (row or column), CSS Grid is a true two-dimensional layout engine capable of controlling rows AND columns simultaneously for dashboards, course catalogs, and magazine layouts.",
      explanation:
        "With display: grid on a container, grid-template-columns defines column tracks using px, %, or the flexible fr (fractional unit) that divides available space proportionally. The powerhouse pattern repeat(auto-fit, minmax(260px, 1fr)) automatically switches from 4 columns on desktop to 2 on tablet and 1 on mobile WITHOUT writing a single @media query! Named grid areas (grid-template-areas) or span rules (grid-column: span 2) let featured cards span across multiple tracks.",
      concepts: [
        { term: "fr Unit & repeat()", detail: "grid-template-columns: repeat(3, 1fr) makes three equal fluid columns regardless of padding or gap." },
        { term: "Auto-Responsive auto-fit + minmax()", detail: "repeat(auto-fit, minmax(260px, 1fr)) fits as many >=260px cards per row as possible and wraps automatically." },
        { term: "Spanning Tracks", detail: "grid-column: span 2 or grid-row: 1 / 3 merges cells for dashboard charts or featured banners." },
        { term: "grid-template-areas", detail: "Readable ASCII-like layout map ('header header' 'sidebar main') that makes page layouts self-documenting." },
      ],
      syntaxBlocks: [
        `/* Auto-Responsive Course Catalog Grid (No Media Queries Needed!) */\n.courses-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 24px;\n}\n\n.featured-card {\n  grid-column: span 2; /* Spans 2 columns on wide screens */\n}`,
        `/* Classic Admin Dashboard Layout with grid-template-areas */\n.app-shell {\n  display: grid;\n  grid-template-columns: 260px 1fr;\n  grid-template-rows: 64px 1fr;\n  grid-template-areas:\n    "sidebar topbar"\n    "sidebar content";\n  min-height: 100vh;\n}\n.sidebar { grid-area: sidebar; }\n.topbar  { grid-area: topbar; }\n.content { grid-area: content; padding: 24px; }`,
      ],
      examples:
        "Example 1 — Equal 1:2:1 Three-Column Layout:\ngrid-template-columns: 1fr 2fr 1fr; gap: 20px;\n/* On a 1040px container (minus 40px gap = 1000px), columns render at 250px, 500px, and 250px. */\n\nExample 2 — Zero-Media-Query Course Cards:\nUsing repeat(auto-fit, minmax(250px, 1fr)) renders 4 columns at 1200px width, 3 columns at 900px, 2 columns at 600px, and 1 full-width card on 375px phones.",
      practicalDemo:
        "Build a .dashboard-grid with 3 equal 1fr columns on desktop, plus one featured KPI widget spanning 2 columns.",
      realWorldUseCases:
        "14-course grids, Bento-box analytics dashboards, photo galleries, e-commerce product listings, and multi-column footers.",
      summary:
        "CSS Grid turns complex 2D dashboards and responsive card catalogs into concise, rock-solid layout rules.",
    },
    "Responsive Design": {
      introduction:
        "Responsive Web Design ensures every webpage looks crisp, readable, and easy to tap on 360px smartphones, 768px tablets, 1280px laptops, and 4K monitors using one shared codebase.",
      explanation:
        "Mobile-first CSS writes clean single-column base styles for small screens first, then layers @media (min-width: 768px) and @media (min-width: 1024px) rules as screen space grows — reducing unused overrides. Never forget <meta name='viewport' content='width=device-width, initial-scale=1.0'> in HTML, or mobile browsers shrink a fake 980px desktop canvas down to tiny text. Make images fluid with max-width: 100%; height: auto; and use CSS clamp(1.5rem, 4vw, 3rem) for fluid headings that scale smoothly between mobile and desktop.",
      concepts: [
        { term: "Viewport Meta Tag", detail: "<meta name='viewport' content='width=device-width, initial-scale=1.0'> tells mobile devices to match CSS pixels to screen width." },
        { term: "Mobile-First @media (min-width)", detail: "Start with 1-column mobile layout; expand to 2-column tablet (768px) and 3-column desktop (1024px)." },
        { term: "Fluid Media & clamp()", detail: "img { max-width: 100%; height: auto; } prevents overflow; clamp(min, preferred, max) scales font-size fluidly." },
        { term: "Touch-Friendly Targets", detail: "Keep buttons and links at least 44x44px and collapse desktop nav links into a mobile menu on small widths." },
      ],
      syntaxBlocks: [
        `/* Mobile-First Responsive Breakpoints */\n.layout {\n  display: grid;\n  grid-template-columns: 1fr; /* Mobile default: 1 column */\n  gap: 16px;\n}\n\n@media (min-width: 768px) {\n  .layout { grid-template-columns: repeat(2, 1fr); gap: 20px; }\n}\n\n@media (min-width: 1024px) {\n  .layout { grid-template-columns: repeat(3, 1fr); gap: 28px; }\n}`,
        `/* Fluid Typography & Responsive Images */\n.hero-title {\n  font-size: clamp(1.85rem, 4vw, 3.25rem);\n  line-height: 1.15;\n}\n\nimg, video {\n  max-width: 100%;\n  height: auto;\n  display: block;\n}`,
      ],
      examples:
        "Example 1 — Fluid Hero Headline with clamp():\nfont-size: clamp(1.75rem, 3.5vw, 3rem);\n/* At 375px phone: 1.75rem (28px). At 900px tablet: 31.5px. At 1440px desktop: capped at 3rem (48px). */\n\nExample 2 — Responsive Mobile Navigation:\n.nav-links { display: none; }\n.menu-btn { display: inline-flex; }\n@media (min-width: 768px) { .nav-links { display: flex; } .menu-btn { display: none; } }",
      practicalDemo:
        "Write mobile-first CSS with a 1-column .grid that changes to 2 columns at 768px and 4 columns at 1024px, plus fluid image sizing.",
      realWorldUseCases:
        "Cross-device SaaS web apps, mobile-first e-learning portals, responsive pricing tables, and SEO-compliant mobile websites.",
      summary:
        "Mobile-first media queries, viewport meta configuration, fluid media, and clamp() keep every screen size sharp.",
    },
    "Advanced CSS": {
      introduction:
        "Modern CSS includes features that once required JavaScript or preprocessors like Sass: CSS Custom Properties (variables), smooth state transitions, multi-step keyframe animations, and dark-mode theming.",
      explanation:
        "Custom properties defined under :root (--brand-red: #dc2626;) work natively in the browser, cascade down the DOM, and can be swapped instantly when a .dark class is toggled on <html>. Transitions smoothly interpolate property changes (like transform or background-color) on :hover, while @keyframes + animation drive continuous loaders or entrance effects. For silky 60fps performance, prefer animating transform and opacity (GPU-composited) rather than width, height, or top/left.",
      concepts: [
        { term: "CSS Variables (:root & var())", detail: "Store reusable colors, spacing, and shadows in :root and override them cleanly under .dark theme selectors." },
        { term: "Transitions (property duration easing)", detail: "transition: transform 0.25s ease, box-shadow 0.25s ease smooths hover lifts on cards and buttons." },
        { term: "2D/3D Transforms", detail: "translateY(-4px), scale(1.03), rotate(180deg) move or resize elements visually without triggering layout reflow." },
        { term: "@keyframes Animations", detail: "Define named animation steps (from/to or 0%/50%/100%) for spinners, pulse indicators, and fade-in entrances." },
      ],
      syntaxBlocks: [
        `/* CSS Variables & Instant Dark Theme Support */\n:root {\n  --bg-surface: #ffffff;\n  --text-main: #0f172a;\n  --accent: #dc2626;\n}\n\nhtml.dark {\n  --bg-surface: #0f172a;\n  --text-main: #f8fafc;\n}\n\n.card {\n  background: var(--bg-surface);\n  color: var(--text-main);\n  border: 1px solid color-mix(in srgb, var(--accent) 30%, transparent);\n}`,
        `/* Smooth Hover Lift & Keyframe Spinner */\n.course-card {\n  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease;\n}\n.course-card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 20px 30px -10px rgba(15, 23, 42, 0.15);\n}\n\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n.loader { animation: spin 0.8s linear infinite; }`,
      ],
      examples:
        "Example 1 — Zero-JS Theme Switching:\nSwitching <html class='dark'> swaps every var(--bg-surface) and var(--text-main) across 50 components automatically in one frame.\n\nExample 2 — GPU-Accelerated Card Hover:\ntransform: translateY(-6px) runs at 60fps on the GPU without pushing sibling cards down (unlike changing margin-top on hover).",
      practicalDemo:
        "Define :root color variables, create a .card hover lift using transition + transform: translateY(-4px), and write a @keyframes fadeIn animation.",
      realWorldUseCases:
        "Light/dark UI modes, micro-interaction feedback, loading spinners, skeleton shimmer effects, and smooth dropdown reveals.",
      summary:
        "CSS variables and GPU-composited transitions/keyframes deliver polished interactive UIs cleanly without heavy JavaScript.",
    },
    "Mini Project: Responsive Landing Page": {
      introduction:
        "In this capstone CSS project, you combine selectors, variables, Flexbox, CSS Grid, responsive breakpoints, and smooth hover transitions into a complete modern SaaS / EdTech Landing Page.",
      explanation:
        "Production landing pages follow a proven visual structure: sticky top navbar (Flexbox space-between), balanced hero section (2-column Grid on desktop, 1-column stack on mobile), auto-fit 3-card feature grid with hover elevation, highlight CTA banner using linear-gradient, and a clean multi-column footer. Every element uses box-sizing: border-box and :root design tokens.",
      concepts: [
        { term: "Design Token System", detail: "Centralize --brand, --bg, --text, and --radius in :root for unified visual polish." },
        { term: "Sticky Flexbox Header", detail: "Align brand logo and action CTA cleanly with sticky top: 0 and subtle border." },
        { term: "Responsive Grid Hero & Features", detail: "Switch from 1-column mobile stack to 2-column hero and 3-column feature cards at >=768px." },
        { term: "Interactive Hover Polish", detail: "Combine subtle shadows, button hover transitions, and crisp contrast." },
      ],
      syntaxBlocks: [
        `/* landing.css — Complete Capstone Landing Page Architecture */\n:root { --brand: #dc2626; --dark: #0f172a; --muted: #64748b; }\n* { box-sizing: border-box; margin: 0; padding: 0; }\nbody { font-family: 'Inter', sans-serif; color: var(--dark); line-height: 1.6; }\n\n.container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }\n.navbar { position: sticky; top: 0; background: #fff; border-bottom: 1px solid #e2e8f0; }\n.nav-inner { display: flex; justify-content: space-between; align-items: center; height: 68px; }\n\n.hero { display: grid; grid-template-columns: 1fr; gap: 32px; padding: 56px 0; align-items: center; }\n.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; }\n.feature-card { padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; transition: transform 0.2s ease; }\n.feature-card:hover { transform: translateY(-4px); border-color: var(--brand); }\n\n@media (min-width: 768px) { .hero { grid-template-columns: 1.1fr 0.9fr; } }`,
      ],
      examples:
        "Example 1 — Complete Responsive Structure:\nNavbar stays sticky on scroll -> Hero splits 55%/45% on desktop -> Feature cards auto-fit 3 across -> Mobile automatically stacks every block vertically with 20px side padding.",
      practicalDemo:
        "Build and submit a complete responsive CSS stylesheet styling a sticky navbar, hero section, 3-card Grid features section, and CTA footer in the Practical Lab below.",
      realWorldUseCases:
        "Product launch sites, startup homepages, course enrollment landing pages, and freelance client deliverables.",
      summary:
        "Completing this Responsive Landing Page prepares you to build production layouts across all devices and pass the CSS exams.",
    },
  },

  "JavaScript": {
    "Introduction": {
      introduction:
        "JavaScript (JS) is the programming language of the web browser — and via Node.js, of backend servers as well. While HTML structures content and CSS styles it, JavaScript adds real logic: validating forms, fetching live API data, updating carts dynamically, and powering React apps.",
      explanation:
        "Modern browsers execute JavaScript inside ultra-fast JIT engines (like Chrome's V8). Scripts can run internally inside <script> tags or externally via <script src='app.js' defer></script>. Putting defer on an external script lets HTML parse cleanly first while downloading JS in parallel, executing it right before DOMContentLoaded so DOM elements exist when your script runs.",
      concepts: [
        { term: "Client-Side & Server-Side JS", detail: "Runs natively in every browser for UI logic and on servers via Node.js/Express." },
        { term: "defer Script Loading", detail: "<script src='app.js' defer></script> avoids render-blocking and guarantees HTML elements are ready." },
        { term: "console API Debugging", detail: "console.log(), console.table(), and console.error() inspect runtime values and trace bugs in DevTools." },
        { term: "Expressions & Statements", detail: "Statements perform actions (let x = 5;); expressions evaluate to values (2 + 3, fn())." },
      ],
      syntaxBlocks: [
        `<!-- Linking JavaScript cleanly with defer -->\n<!DOCTYPE html>\n<html>\n<head>\n  <script src="app.js" defer></script>\n</head>\n<body>\n  <h1 id="status">Loading...</h1>\n</body>\n</html>`,
        `// app.js — First Interactive Program\nconsole.log("VINIX JavaScript engine ready!");\nconst student = { name: "Ananya", course: "JavaScript", progress: 100 };\nconsole.table(student);\n\ndocument.getElementById("status").textContent = "Welcome, " + student.name + "!";`,
      ],
      examples:
        "Example 1 — Console Debugging Output:\nconsole.log('Sum:', 15 + 25);\n// Output in browser console: Sum: 40\n\nExample 2 — Updating Page Text Dynamically:\ndocument.querySelector('h1').textContent = 'Course Started!';\n// Output: Replaces 'Loading...' on screen immediately without refreshing the page.",
      practicalDemo:
        "Write a small JS snippet logging a welcome greeting, calculating a 20% discount on a Rs. 1000 course fee, and printing the final price with console.log.",
      realWorldUseCases:
        "Interactive forms, live search bars, single-page React applications, and full-stack Node.js REST APIs.",
      summary:
        "JavaScript brings static pages to life; always load external scripts cleanly with defer and verify values in DevTools Console.",
    },
    "Variables": {
      introduction:
        "Variables are named containers in memory that store data values such as user names, scores, prices, or API lists so your program can read, update, and reuse them.",
      explanation:
        "Modern JavaScript (ES6+) provides three keywords: const, let, and legacy var. Default to const for any variable that will not be reassigned (objects and arrays declared with const can still have properties/items modified, just not reassigned to a new reference). Use let only when the binding must change (counters, toggles, loops). Avoid var because it is function-scoped and hoisted with undefined, causing subtle loop and block-scope bugs.",
      concepts: [
        { term: "const (Default Choice)", detail: "Block-scoped and cannot be reassigned; prevents accidental overwrites of config, DOM refs, and functions." },
        { term: "let (Mutable Binding)", detail: "Block-scoped ({ ... }) and allows reassignment; safe for loop counters and state updates." },
        { term: "Why Avoid var?", detail: "var ignores if/for block braces and leaks into function scope, causing hard-to-spot bugs." },
        { term: "Naming Rules & camelCase", detail: "Must start with letter, _, or $; case-sensitive; standard JS uses camelCase (totalPrice, isEnrolled)." },
      ],
      syntaxBlocks: [
        `// Prefer const by default, let when value changes\nconst platformName = "VINIX";\nconst passingScore = 60;\n\nlet currentScore = 45;\ncurrentScore = 75; // Valid reassignment\n\n// platformName = "Other"; // TypeError: Assignment to constant variable`,
        `// Block Scope Demonstration: let vs var\nif (true) {\n  let blockSecret = "only inside if";\n  var leakedValue = "leaks outside if";\n}\nconsole.log(leakedValue);   // "leaks outside if"\n// console.log(blockSecret); // ReferenceError: blockSecret is not defined`,
      ],
      examples:
        "Example 1 — Modifying Array Declared with const:\nconst skills = ['HTML', 'CSS'];\nskills.push('JavaScript'); // Works! The array reference is unchanged.\nconsole.log(skills);       // ['HTML', 'CSS', 'JavaScript']\n\nExample 2 — Temporal Dead Zone (TDZ):\n// console.log(age); // ReferenceError (cannot access 'age' before initialization)\nlet age = 21;",
      practicalDemo:
        "Declare constant platform/course metadata with const, a mutable quizScore with let, update quizScore, and print both.",
      realWorldUseCases:
        "Storing authenticated user sessions, shopping cart totals, pagination counters, and React state/props references.",
      summary:
        "Use const everywhere by default, reach for let only when reassignment is needed, and leave var in legacy codebases.",
    },
    "Data Types": {
      introduction:
        "Every value in JavaScript has a type. Knowing how primitive values behave differently from objects, and how JavaScript coerces types automatically, prevents classic math and comparison bugs.",
      explanation:
        "JavaScript has 7 primitive types (copied by value: string, number, boolean, undefined, null, symbol, bigint) and reference types (object, array, function — copied by memory reference). Use template literals (`Hello ${name}`) for clean multi-line string interpolation. Notice typeof null returns 'object' (a famous historical JS quirk), and Number('42') converts strings cleanly whereas '5' + 2 becomes '52' (string concatenation).",
      concepts: [
        { term: "Primitives vs Reference Types", detail: "Primitives hold direct immutable values; Objects and Arrays hold pointers to shared heap memory." },
        { term: "undefined vs null", detail: "undefined means declared but not yet assigned; null is an intentional empty/absent value." },
        { term: "Template Literals (`...`)", detail: "Backticks support ${expression} interpolation and multi-line strings cleanly." },
        { term: "Type Conversion & typeof", detail: "typeof checks type at runtime; Number(), String(), Boolean() convert types explicitly without surprises." },
      ],
      syntaxBlocks: [
        `// Primitive Types & typeof Inspection\nconst courseTitle = "JavaScript";      // string\nconst lessonsCount = 12;               // number (int & float share 'number')\nconst isCertified = true;              // boolean\nlet nextModule;                        // undefined\nconst couponCode = null;               // intentional empty value\n\nconsole.log(typeof courseTitle, typeof lessonsCount, typeof isCertified);\n// "string" "number" "boolean"`,
        `// Template Literals & Explicit Type Conversion\nconst student = "Priya";\nconst score = 88;\nconsole.log(\`Student \${student} scored \${score}%!\`);\n\n// Avoiding '100' + 20 = '10020'\nconst userInput = "100";\nconst total = Number(userInput) + 20; // 120`,
      ],
      examples:
        "Example 1 — Reference vs Value Copy:\nlet a = 10; let b = a; b = 20; // a is still 10 (copied by value)\nconst user1 = { role: 'student' };\nconst user2 = user1;\nuser2.role = 'admin'; // user1.role ALSO becomes 'admin' (shared reference)!\n\nExample 2 — Truthy & Falsy Values:\n// Falsy values (only 6): false, 0, '', null, undefined, NaN\nBoolean('')     // false\nBoolean('0')    // true (non-empty string!)",
      practicalDemo:
        "Create variables of 5 distinct types, convert a numeric string '250' using Number(), and print a formatted message with a template literal.",
      realWorldUseCases:
        "Parsing API JSON payloads, converting form input strings to numbers before billing math, and null-checking optional user profiles.",
      summary:
        "Use template literals for strings, convert form inputs explicitly with Number(), and understand value vs reference semantics.",
    },
    "Operators": {
      introduction:
        "Operators let JavaScript perform arithmetic, compare values safely, combine boolean rules, and handle missing values concisely using modern ES2020+ shorthands.",
      explanation:
        "Always prefer strict equality (=== and !==) over loose equality (== and !=), because == silently coerces types ('5' == 5 is true, '' == 0 is true) while === checks both value AND type. Logical operators && (AND) and || (OR) short-circuit early. For defaults, use nullish coalescing (??) when 0 or '' are valid values (0 ?? 10 returns 0, whereas 0 || 10 returns 10), and optional chaining (?.) to safely access deeply nested properties without crashing.",
      concepts: [
        { term: "Strict (===) vs Loose (==)", detail: "=== verifies equal type and value; avoids subtle coercion bugs like [] == false." },
        { term: "Arithmetic & Remainder (%)", detail: "+ - * / ** (exponent) and % (modulo for even/odd checks or circular pagination)." },
        { term: "Logical Short-Circuiting (&&, ||, !)", detail: "&& stops on first falsy; || stops on first truthy; ! flips truthiness." },
        { term: "Modern ??, ?. & Ternary (? :)", detail: "user?.profile?.city avoids TypeError; score ?? 0 preserves 0; cond ? A : B writes clean inline branches." },
      ],
      syntaxBlocks: [
        `// Arithmetic, Assignment & Strict Equality\nconst price = 500;\nconst isEven = (14 % 2 === 0); // true\n\nconsole.log(5 == "5");         // true  (unsafe loose coercion)\nconsole.log(5 === "5");        // false (safe strict check)\nconsole.log(2 ** 4);           // 16 (exponentiation)`,
        `// Modern Ternary, Optional Chaining (?.) & Nullish Coalescing (??)\nconst score = 0;\nconst displayScore = score ?? "N/A";  // 0 (does NOT treat 0 as missing!)\n\nconst user = { name: "Rohan" };\nconst city = user?.address?.city ?? "Remote"; // "Remote" (no crash!)\n\nconst badge = score >= 60 ? "PASS" : "RETRY";`,
      ],
      examples:
        "Example 1 — Checking Even/Odd and Eligibility:\nconst age = 20;\nconst hasId = true;\nconst canTakeExam = age >= 18 && hasId === true; // true\n\nExample 2 — Why ?? Beats || for Numbers:\nlet attempts = 0;\nconsole.log(attempts || 3); // 3 (BUG: treats 0 as falsy!)\nconsole.log(attempts ?? 3); // 0 (CORRECT: only replaces null/undefined)",
      practicalDemo:
        "Write an expression computing exam grade status using a ternary operator, strict equality ===, logical &&, and nullish coalescing ??.",
      realWorldUseCases:
        "Authentication permission guards (user?.role === 'ADMIN'), safe API property reads, discount formulas, and React conditional rendering.",
      summary:
        "Stick to === for comparisons, ?. for safe property reads, and ?? for accurate fallback defaults.",
    },
    "Control Statements": {
      introduction:
        "Control flow lets your code make decisions at runtime — showing different pages to logged-in vs guest users, grading exams A/B/C/F, or rejecting invalid form inputs early.",
      explanation:
        "if / else if / else evaluates conditions top-to-bottom and executes the first matching block. Keep nesting shallow by using guard clauses (if (!user) return;). When branching on many exact values of a single variable (such as HTTP status codes or user roles), switch / case with break is cleaner than long else-if chains; omitting break causes intentional or accidental 'fall-through' into the next case.",
      concepts: [
        { term: "if / else if / else Chain", detail: "Evaluates boolean expressions sequentially; executes at most one branch." },
        { term: "Guard Clauses (Early Return)", detail: "Validate error/edge conditions up front and return early to keep core logic unnested." },
        { term: "switch / case / break / default", detail: "Matches exact values using strict ===; always include break unless fall-through is desired." },
        { term: "Truthy/Falsy in Conditions", detail: "if (username) cleanly checks non-empty strings without === true." },
      ],
      syntaxBlocks: [
        `// Multi-Branch Grading with if / else if / else\nfunction getGrade(marks) {\n  if (marks < 0 || marks > 100) return "Invalid Marks"; // Guard clause\n  if (marks >= 90) return "A+ (Distinction)";\n  if (marks >= 75) return "A (First Class)";\n  if (marks >= 60) return "B (Pass)";\n  return "Needs Improvement";\n}\nconsole.log(getGrade(82)); // "A (First Class)"`,
        `// Role Routing with switch Statement\nfunction getDashboardRoute(role) {\n  switch (role) {\n    case "ADMIN":\n      return "/admin";\n    case "INSTRUCTOR":\n      return "/instructor";\n    case "STUDENT":\n      return "/dashboard";\n    default:\n      return "/login";\n  }\n}`,
      ],
      examples:
        "Example 1 — Login Guard Clause:\nfunction enroll(user, course) {\n  if (!user) return 'Please login first';\n  if (!course) return 'Course not found';\n  return \`Enrolled \${user.name} in \${course.title}\`;\n}\n\nExample 2 — Switch Fall-Through Trap:\nlet day = 1; // Without 'break', case 1 falls straight into case 2 and executes both!",
      practicalDemo:
        "Write both an if/else-if fee discount calculator and a switch statement mapping role codes ('ADMIN', 'STUDENT', 'GUEST') to permissions.",
      realWorldUseCases:
        "Role-based access control, checkout promo validation, API status handling (200, 401, 404, 500), and multi-tier grading logic.",
      summary:
        "Prefer shallow guard clauses for validation and switch statements when dispatching on exact discrete values.",
    },
    "Loops": {
      introduction:
        "Loops repeat a block of work across collections or counters — rendering 14 course cards, summing shopping cart totals, retrying failed requests, or finding a matching student record.",
      explanation:
        "Use a classic for loop when you need an index or fixed step count; use while or do...while when repetition depends on a changing condition (do...while guarantees at least one run). For iterating over arrays or strings cleanly without off-by-one bugs, use for...of. Use for...in strictly for inspecting enumerable keys of an object. Inside any loop, break exits immediately and continue skips just the current iteration.",
      concepts: [
        { term: "for & while Loops", detail: "for (let i = 0; i < n; i++) handles counter iterations; while (cond) runs until a condition turns false." },
        { term: "for...of vs for...in", detail: "for (const item of arr) yields array VALUES cleanly; for (const key in obj) yields object KEYS." },
        { term: "break & continue", detail: "break halts the entire loop early; continue jumps directly to the next iteration." },
        { term: "Avoiding Infinite Loops", detail: "Always ensure the loop counter or exit condition progresses toward termination on every step." },
      ],
      syntaxBlocks: [
        `// Classic for Loop & break/continue\nfor (let i = 1; i <= 10; i++) {\n  if (i === 3) continue; // Skip 3\n  if (i === 7) break;    // Stop at 7\n  console.log("Topic #" + i);\n}\n\n// Summing Cart Prices with for...of\nconst prices = [499, 999, 299];\nlet total = 0;\nfor (const price of prices) {\n  total += price;\n}\nconsole.log("Total:", total); // 1797`,
        `// Object Inspection with for...in & while Loop\nconst student = { name: "Kiran", domain: "Python", score: 92 };\nfor (const key in student) {\n  console.log(\`\${key}: \${student[key]}\`);\n}\n\nlet attempts = 3;\nwhile (attempts > 0) {\n  console.log("Remaining attempts:", attempts);\n  attempts--;\n}`,
      ],
      examples:
        "Example 1 — Counting Completed Lessons with for...of:\nconst statuses = [true, false, true, true];\nlet done = 0;\nfor (const ok of statuses) if (ok) done++;\n// Output: done = 3\n\nExample 2 — Finding First Match Early with break:\nfor (const id of [101, 102, 103, 104]) {\n  if (id === 102) { console.log('Found 102!'); break; }\n}\n// Stops immediately after checking 102 instead of scanning 103 and 104.",
      practicalDemo:
        "Write a for loop printing multiplication table of 7, and a for...of loop calculating the average of an array of 5 exam marks.",
      realWorldUseCases:
        "Rendering lists of courses, aggregating invoice line items, polling retry loops, and scanning log entries.",
      summary:
        "Reach for for...of on arrays, for...in on object keys, classic for for numeric ranges, and break/continue to control flow cleanly.",
    },
    "Functions": {
      introduction:
        "Functions bundle reusable logic under a clean name so you write a calculation or validation once and invoke it anywhere with different inputs.",
      explanation:
        "Function declarations (function add(a, b) {}) are hoisted — callable even before their line in the file. Function expressions and ES6 arrow functions (const add = (a, b) => a + b) are not hoisted and inherit surrounding `this` lexically, making them ideal for callbacks and React event handlers. Modern functions also support default parameters (rate = 0.18), rest parameters (...scores) to accept arbitrary arguments, and closures where an inner function remembers outer variables after the outer function returns.",
      concepts: [
        { term: "Declaration vs Arrow Function", detail: "Arrow syntax (x => x * 2) provides concise implicit return and lexical 'this' binding." },
        { term: "Default & Rest Parameters", detail: "function greet(name = 'Student') sets fallback values; function sum(...nums) packs args into an array." },
        { term: "First-Class & Higher-Order Functions", detail: "Functions can be stored in variables, passed as callbacks, or returned from factory functions." },
        { term: "Lexical Scope & Closures", detail: "Inner functions retain private access to outer variables (e.g., createCounter())." },
      ],
      syntaxBlocks: [
        `// Function Declaration, Arrow Function & Default Parameters\nfunction calculatePercentage(obtained, total = 100) {\n  return Number(((obtained / total) * 100).toFixed(2));\n}\n\nconst formatFee = (amount, currency = "INR") => \`\${currency} \${amount}\`;\n\nconsole.log(calculatePercentage(42, 50)); // 84\nconsole.log(formatFee(1499));             // "INR 1499"`,
        `// Rest Parameters & Closure Factory\nconst averageAll = (...scores) => {\n  const total = scores.reduce((sum, s) => sum + s, 0);\n  return scores.length ? total / scores.length : 0;\n};\n\nfunction createCounter(start = 0) {\n  let count = start; // Private closed-over variable\n  return () => ++count;\n}\nconst nextId = createCounter(100);\nconsole.log(nextId(), nextId()); // 101 102`,
      ],
      examples:
        "Example 1 — Arrow Function Implicit Return of Object:\nconst makeUser = (name, role) => ({ name, role });\n// Note the parentheses ({ ... }) so JS doesn't mistake braces for a function body!\n\nExample 2 — Higher-Order Callback:\nfunction runWithLog(fn, value) {\n  console.log('Running...');\n  return fn(value);\n}\nrunWithLog(x => x * x, 9); // Logs 'Running...', returns 81.",
      practicalDemo:
        "Write an arrow function using default parameters and a closure counter function that tracks quiz attempt numbers privately.",
      realWorldUseCases:
        "Utility formatters, React custom hooks & event handlers, API middleware pipelines, and debounced search inputs.",
      summary:
        "Arrow functions, default/rest parameters, and closures form the core toolkit of clean, functional JavaScript.",
    },
    "Arrays": {
      introduction:
        "Arrays store ordered lists of items — course lists, quiz questions, search results — and JavaScript's built-in higher-order methods (map, filter, find, reduce) let you transform data cleanly without mutating originals.",
      explanation:
        "Know which methods mutate the original array (push, pop, sort, splice) versus immutable methods that return a new array or value (map, filter, slice, find, some, every, reduce) — immutability is critical in React! map() transforms every item 1-to-1; filter() keeps items matching a predicate; find() returns the first matching object; reduce() folds an array down to a single total, object, or grouping.",
      concepts: [
        { term: "map() & filter()", detail: "map transforms every item into a new array of equal length; filter returns a subset passing a boolean test." },
        { term: "find(), some() & every()", detail: "find returns the first match (or undefined); some/every test whether any or all items pass a condition." },
        { term: "reduce()", detail: "Accumulates items into a sum, frequency map, or grouped object via (acc, item) => nextAcc." },
        { term: "Spread [...] & Destructuring", detail: "const [first, second] = arr extracts positionally; [...a, ...b] merges arrays without mutating originals." },
      ],
      syntaxBlocks: [
        `// Transforming & Filtering Course Data\nconst courses = [\n  { title: "HTML", topics: 10, free: false },\n  { title: "CSS", topics: 11, free: false },\n  { title: "Python", topics: 13, free: true }\n];\n\nconst titles = courses.map(c => c.title);                 // ["HTML", "CSS", "Python"]\nconst large = courses.filter(c => c.topics >= 12);        // [Python]\nconst python = courses.find(c => c.title === "Python");   // { title: "Python", ... }\nconst totalTopics = courses.reduce((sum, c) => sum + c.topics, 0); // 34`,
        `// Immutable Updates with Spread & Destructuring\nconst base = ["HTML", "CSS"];\nconst updated = [...base, "JavaScript"]; // Does NOT mutate base!\nconst [primary, ...others] = updated;\nconsole.log(primary, others); // "HTML" ["CSS", "JavaScript"]`,
      ],
      examples:
        "Example 1 — Chaining filter + map:\nconst passedNames = students\n  .filter(s => s.marks >= 60)\n  .map(s => s.name.toUpperCase());\n// Output: Array of uppercase names for passing students only.\n\nExample 2 — Safe Non-Mutating Sort:\nconst sorted = [...nums].sort((a, b) => a - b); // Numeric ascending without mutating nums!",
      practicalDemo:
        "Given an array of student objects { name, score }, use filter(), map(), and reduce() to find passing students, extract their names, and compute class average.",
      realWorldUseCases:
        "Rendering React .map() UI lists, search/category filtering, shopping cart totals with reduce(), and sorting tables.",
      summary:
        "Immutable array methods (map, filter, find, reduce) replace manual for-loops with expressive, bug-free data pipelines.",
    },
    "Objects": {
      introduction:
        "Objects represent structured entities using key-value pairs — a Student profile, a Course specification, or an HTTP response payload. Nearly every piece of data in JavaScript and JSON is an object.",
      explanation:
        "Access properties with dot notation (user.name) or bracket notation when keys are dynamic variables (user[fieldName]). ES6 introduced shorthand properties ({ name, score }), computed property names, object destructuring with renaming and defaults ({ name: studentName, role = 'STUDENT' } = user), and the spread operator ({ ...user, verified: true }) for clean immutable updates. Use Object.keys(), Object.values(), and Object.entries() to iterate cleanly, and JSON.stringify()/JSON.parse() to exchange data with APIs.",
      concepts: [
        { term: "Dot vs Bracket Access", detail: "obj.key works for static identifiers; obj[dynamicKey] looks up keys stored in variables." },
        { term: "Object Destructuring", detail: "const { title, modules = [] } = course extracts fields concisely in one line." },
        { term: "Spread Merging ({ ...a, ...b })", detail: "Clones shallow properties cleanly and overrides specific fields without mutating the source object." },
        { term: "JSON & Object Utilities", detail: "Object.entries(obj) returns [key, value] pairs; JSON.stringify/parse serializes objects to text." },
      ],
      syntaxBlocks: [
        `// Object Literal, Method, Destructuring & Spread Update\nconst student = {\n  id: 101,\n  name: "Meera",\n  course: "React.js",\n  summary() { return \`\${this.name} -> \${this.course}\`; }\n};\n\nconst { name: studentName, role = "STUDENT" } = student;\nconst promoted = { ...student, verified: true }; // Immutable clone + update`,
        `// Iterating Keys/Entries & JSON Serialization\nconst scores = { HTML: 95, CSS: 88, JS: 92 };\nfor (const [domain, mark] of Object.entries(scores)) {\n  console.log(\`\${domain}: \${mark}%\`);\n}\n\nconst payload = JSON.stringify(promoted);\nconst parsed = JSON.parse(payload);`,
      ],
      examples:
        "Example 1 — Dynamic Property Lookup:\nconst field = 'email';\nconst user = { name: 'Dev', email: 'dev@vinix.in' };\nconsole.log(user[field]); // 'dev@vinix.in'\n\nExample 2 — Cloning & Updating State Immutably:\nconst state = { page: 1, loading: true };\nconst nextState = { ...state, loading: false };\n// state.loading remains true; nextState.loading is false.",
      practicalDemo:
        "Create a course object, destructure 2 properties, produce a shallow copy with an updated property via spread, and log Object.entries().",
      realWorldUseCases:
        "Form state dictionaries, API JSON payloads, configuration maps, localStorage persistence, and React props/state.",
      summary:
        "Destructuring, spread cloning, Object.entries(), and JSON helpers make structured object data effortless to manipulate.",
    },
    "DOM": {
      introduction:
        "The DOM (Document Object Model) is the live tree of objects the browser builds from your HTML so JavaScript can read, modify, create, or delete elements and respond to clicks, typing, and form submits.",
      explanation:
        "Select elements using CSS selectors via document.querySelector() (first match) and document.querySelectorAll() (NodeList of all matches). Prefer textContent over innerHTML when inserting user input to prevent XSS script injection! Update styling cleanly via element.classList.add/remove/toggle rather than raw inline styles. Listen to interactions with addEventListener(event, callback), and use e.preventDefault() inside form submit handlers to handle validation or fetch() calls without full-page reloads.",
      concepts: [
        { term: "querySelector & querySelectorAll", detail: "Select any element by CSS selector (#id, .cls, [data-id]); convert NodeList with [...nodes] if needed." },
        { term: "textContent vs innerHTML", detail: "textContent safely renders plain text (XSS-safe); innerHTML parses markup tags." },
        { term: "classList & dataset", detail: "el.classList.toggle('active') swaps CSS classes; el.dataset.topicId reads data-topic-id attributes." },
        { term: "Events & Event Delegation", detail: "addEventListener attaches handlers; attaching one listener to a parent <ul> handles dynamic child clicks via e.target.closest()." },
      ],
      syntaxBlocks: [
        `// Selecting Elements, Updating Text & Toggling Classes\nconst titleEl = document.querySelector("#lesson-title");\nconst toggleBtn = document.querySelector(".theme-btn");\n\ntitleEl.textContent = "DOM Manipulation Mastered";\ntoggleBtn.addEventListener("click", () => {\n  document.documentElement.classList.toggle("dark");\n});`,
        `// Creating Elements & Form Handling without Page Reload\nconst form = document.querySelector("#task-form");\nconst list = document.querySelector("#task-list");\n\nform.addEventListener("submit", (e) => {\n  e.preventDefault(); // Prevent reload\n  const input = form.querySelector("input");\n  const li = document.createElement("li");\n  li.textContent = input.value.trim();\n  if (li.textContent) list.appendChild(li);\n  input.value = "";\n});`,
      ],
      examples:
        "Example 1 — Event Delegation on Dynamic List:\nlist.addEventListener('click', (e) => {\n  const btn = e.target.closest('.delete-btn');\n  if (btn) btn.closest('li').remove();\n});\n// Works automatically even for <li> items appended 10 minutes later!\n\nExample 2 — Safe User Input Rendering:\nmsg.textContent = '<script>alert(1)</script>'; // Prints harmless literal text instead of executing JS!",
      practicalDemo:
        "Write DOM JS that listens to a form submit with preventDefault(), creates a new <li> using createElement and textContent, and appends it to a <ul>.",
      realWorldUseCases:
        "Dynamic dropdowns, dark-mode toggles, modal dialogs, accordion FAQs, toast notifications, and interactive client-side apps.",
      summary:
        "Safe DOM updates (textContent, classList), preventDefault() on forms, and event delegation keep vanilla UIs fast and secure.",
    },
    "Advanced JavaScript": {
      introduction:
        "Real web applications fetch live backend APIs, handle errors gracefully, run concurrent network calls, and split code across clean ES Modules.",
      explanation:
        "JavaScript is single-threaded with a non-blocking Event Loop: microtasks (Promises / async-await) execute right after the synchronous call stack clears, before macrotasks like setTimeout. Modern async code uses Promises and async/await wrapped in try { ... } catch (err) { ... } blocks rather than nested callbacks. Use Promise.all([p1, p2]) to run independent API requests in parallel rather than waiting sequentially, and organize code cleanly using ES Module export / import.",
      concepts: [
        { term: "Event Loop (Stack vs Microtask Queue)", detail: "Promises run in the high-priority microtask queue ahead of setTimeout callbacks." },
        { term: "Promises (.then/.catch/.finally)", detail: "Represents an eventual pending, fulfilled, or rejected async value." },
        { term: "async / await + try / catch", detail: "Lets asynchronous fetch() code read cleanly top-to-bottom with standard exception handling." },
        { term: "Promise.all() & ES Modules", detail: "Promise.all runs independent fetches concurrently; export/import modularizes helper files." },
      ],
      syntaxBlocks: [
        `// Fetch API with async / await and Error Handling\nexport async function loadCourses() {\n  try {\n    const res = await fetch("/api/courses");\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n    const data = await res.json();\n    return data.courses;\n  } catch (err) {\n    console.error("Failed to fetch courses:", err.message);\n    return [];\n  }\n}`,
        `// Concurrent Requests with Promise.all + Destructuring\nasync function loadDashboard() {\n  const [profileRes, coursesRes] = await Promise.all([\n    fetch("/api/auth/me"),\n    fetch("/api/courses"),\n  ]);\n  const [profile, courses] = await Promise.all([profileRes.json(), coursesRes.json()]);\n  return { profile, courses };\n}`,
      ],
      examples:
        "Example 1 — Execution Order Proof:\nconsole.log('1');\nsetTimeout(() => console.log('2'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('4');\n// Printed Order: 1 -> 4 -> 3 (Microtask) -> 2 (Macrotask)!\n\nExample 2 — Checking res.ok in fetch():\nNote that fetch() only rejects on network loss, NOT HTTP 404/500 — always check `if (!res.ok) throw ...`!",
      practicalDemo:
        "Write an async function that fetches JSON from an endpoint inside try/catch, checks res.ok, and exports the function as an ES Module.",
      realWorldUseCases:
        "Calling REST APIs, parallel dashboard loading, authentication token refresh, and modular React/Express architectures.",
      summary:
        "async/await with try/catch, res.ok verification, Promise.all concurrency, and ES Modules form the backbone of modern JS apps.",
    },
    "Mini Project: Interactive To-Do Application": {
      introduction:
        "Combine variables, arrays, objects, DOM manipulation, event delegation, and browser localStorage persistence into a fast Interactive To-Do Application.",
      explanation:
        "Instead of modifying the DOM blindly and losing track of data, real frontend apps follow a State -> Storage -> Render cycle: hold an array of task objects ({ id, text, done }), save updates to localStorage via JSON.stringify, and re-render the list cleanly from state. Event delegation on the <ul> handles toggling completion or deleting tasks even after adding dozens of items.",
      concepts: [
        { term: "Single Source of Truth State", detail: "Keep tasks in a JS array of objects and render DOM from that state." },
        { term: "localStorage Persistence", detail: "Save tasks with JSON.stringify so tasks survive page reloads." },
        { term: "Filter Modes (All / Active / Done)", detail: "Filter state cleanly before rendering without deleting underlying data." },
        { term: "Event Delegation Controls", detail: "Handle checkbox toggle and delete clicks cleanly via data-id attributes." },
      ],
      syntaxBlocks: [
        `// todo.js — Complete State + localStorage + DOM Render Pattern\nlet tasks = JSON.parse(localStorage.getItem("vinix_todos") || "[]");\nconst listEl = document.querySelector("#todo-list");\n\nfunction saveAndRender() {\n  localStorage.setItem("vinix_todos", JSON.stringify(tasks));\n  listEl.innerHTML = "";\n  tasks.forEach(t => {\n    const li = document.createElement("li");\n    li.dataset.id = String(t.id);\n    const label = document.createElement("span");\n    label.textContent = t.done ? "[DONE] " + t.text : t.text;\n    const del = document.createElement("button");\n    del.textContent = "Delete";\n    del.className = "delete-btn";\n    li.append(label, del);\n    listEl.appendChild(li);\n  });\n}\n\nfunction addTask(text) {\n  tasks = [...tasks, { id: Date.now(), text: text.trim(), done: false }];\n  saveAndRender();\n}`,
      ],
      examples:
        "Example 1 — Add, Persist & Delete Flow:\naddTask('Finish JS Topic 12') -> updates tasks array -> writes JSON to localStorage -> renders safe textContent DOM node -> clicking Delete filters out that id and updates localStorage.",
      practicalDemo:
        "Implement the To-Do App logic with addTask, toggleTask, deleteTask, and localStorage persistence in the Practical Lab and test edge cases like blank input.",
      realWorldUseCases:
        "Task trackers, Kanban cards, shopping carts, note apps, and direct mental preparation for React state management.",
      summary:
        "You have mastered core JavaScript from variables to async APIs and state-driven DOM UIs — ready for React.js!",
    },
  },

  "React.js": {
    "Introduction": {
      introduction:
        "React.js is Meta's declarative, component-based JavaScript library for building fast, interactive Single-Page Applications (SPAs) — from startups to Netflix, Airbnb, and the VINIX learning portal itself.",
      explanation:
        "In imperative vanilla DOM code, you manually locate elements and mutate attributes step-by-step, which quickly breaks as apps grow. In React, you describe *what* the UI should look like for any state (declarative UI), and React's reconciliation engine computes the minimal DOM diff via its Virtual DOM representation and updates only what changed.",
      concepts: [
        { term: "Declarative UI (UI = f(state))", detail: "You update state; React automatically keeps the screen synchronized without manual querySelector calls." },
        { term: "Component Reusability", detail: "Split pages into independent pieces (<Navbar />, <CourseCard />, <QuizModal />) with isolated logic." },
        { term: "Virtual DOM & Reconciliation", detail: "Lightweight in-memory UI tree compares previous and next renders to batch efficient real-DOM updates." },
        { term: "Unidirectional Data Flow", detail: "Props flow strictly top-down from parent to child, making state bugs predictable to trace." },
      ],
      syntaxBlocks: [
        `// Your First React Component (Declarative UI)\nexport function WelcomeBanner({ studentName, progress }) {\n  return (\n    <section className="banner">\n      <h1>Welcome back, {studentName}!</h1>\n      <p>Course Completion: {progress}%</p>\n    </section>\n  );\n}`,
        `// Rendering Into Root DOM Container (React 18/19)\nimport { createRoot } from "react-dom/client";\nimport App from "./App";\n\ncreateRoot(document.getElementById("root")).render(<App />);`,
      ],
      examples:
        "Example 1 — Vanilla Imperative vs React Declarative:\n// Vanilla: find button, attach listener, update text, toggle class manually.\n// React: const [enrolled, setEnrolled] = useState(false); return <button>{enrolled ? 'Open Lesson' : 'Enroll Now'}</button>;\n// Clicking updates state -> React handles DOM text automatically!",
      practicalDemo:
        "Write a simple React component rendering a student greeting and conditional completion badge based on a percentage prop.",
      realWorldUseCases:
        "Single-Page Applications (SPAs), SaaS admin dashboards, streaming UIs, interactive ed-tech portals, and mobile apps via React Native.",
      summary:
        "React transforms messy manual DOM updates into clean, reusable components driven declaratively by state.",
    },
    "Environment Setup": {
      introduction:
        "Modern React apps use Vite as the build tool and dev server — replacing slow legacy Create React App setups with instant sub-second Hot Module Replacement (HMR) and optimized production bundling.",
      explanation:
        "Scaffolding with Vite creates an index.html entry mounting src/main.tsx or src/main.jsx, where React attaches to <div id='root'>. Organize scalable React projects cleanly by responsibility: src/components/ for reusable UI pieces, src/pages/ for route views, src/hooks/ for custom hooks, and src/lib/ for API helpers. npm run dev runs the local server; npm run build compiles optimized assets to dist/.",
      concepts: [
        { term: "Vite Dev Server & HMR", detail: "Updates edited components in the browser in milliseconds without losing component state." },
        { term: "Project Folder Architecture", detail: "Separate components/, pages/, hooks/, and context/ cleanly so teams scale without chaos." },
        { term: "ESLint & TypeScript Support", detail: "Vite supports .jsx and .tsx out of the box, catching prop typos before runtime." },
        { term: "Environment Variables (VITE_*)", detail: "Client-exposed env vars must start with VITE_ and are read via import.meta.env.VITE_API_URL." },
      ],
      syntaxBlocks: [
        `# Scaffold a New React App with Vite\nnpm create vite@latest my-react-app -- --template react\ncd my-react-app\nnpm install\nnpm run dev     # Starts local server (usually http://localhost:5173)\nnpm run build   # Bundles optimized static production build in dist/`,
        `// Standard src/main.jsx Entry Point\nimport { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport "./index.css";\nimport App from "./App.jsx";\n\ncreateRoot(document.getElementById("root")).render(\n  <StrictMode>\n    <App />\n  </StrictMode>\n);`,
      ],
      examples:
        "Example 1 — StrictMode Double-Render Check in Dev:\n<StrictMode> runs components and useEffect setup/cleanup twice in development to help expose missing cleanup bugs (disabled automatically in production builds).\n\nExample 2 — Reading Env Variable:\nconst apiBase = import.meta.env.VITE_API_URL || '/api';",
      practicalDemo:
        "List the Vite setup commands, explain the role of StrictMode in main.jsx, and outline a clean folder layout for a 4-page app.",
      realWorldUseCases:
        "Bootstrapping production React + TypeScript portals, configuring proxy routes to Express backends, and CI/CD Vite builds.",
      summary:
        "Vite gives React developers instant reloads, clean project structure, and fast production bundles.",
    },
    "JSX": {
      introduction:
        "JSX (JavaScript XML) lets you write familiar HTML-like syntax directly inside JavaScript functions, while allowing full JavaScript expressions inside curly braces { }.",
      explanation:
        "Browsers cannot execute JSX natively — Vite compiles <h1>Hi</h1> into React.createElement('h1', null, 'Hi'). Key JSX differences from HTML: use className instead of class, htmlFor instead of for, camelCase attributes (onClick, tabIndex, autoFocus), close self-closing tags (<img />, <br />), return a single root wrapper (or empty Fragment <>...</>), and pass style as a JS object ({{ color: 'red', fontSize: '14px' }}). Any JS expression (ternary, .map(), variable) works inside { }, whereas if-statements cannot go directly inside attributes.",
      concepts: [
        { term: "Curly Braces {expression}", detail: "Evaluates JS variables, arithmetic, ternary ?:, and array .map() directly inside markup." },
        { term: "JSX Naming Rules", detail: "className (not class), htmlFor (not for), onClick (camelCase), and mandatory closing slashes on <input />." },
        { term: "React Fragments (<>...</>)", detail: "Group adjacent sibling elements cleanly without adding unwanted wrapper <div> nodes to the DOM." },
        { term: "Conditional & List Rendering", detail: "Use {cond && <Badge />} or {list.map(x => <Item key={x.id} />)} with stable unique keys." },
      ],
      syntaxBlocks: [
        `// JSX Expressions, Fragments, className & Inline Object Style\nexport function TopicHeader({ number, title, isDone }) {\n  return (\n    <>\n      <div className="topic-header" style={{ borderLeft: "4px solid #dc2626" }}>\n        <span>Topic #{number}</span>\n        <h2>{title}</h2>\n        {isDone ? <span className="done">Completed</span> : <span>In Progress</span>}\n      </div>\n    </>\n  );\n}`,
        `// Rendering Lists in JSX with Stable 'key' Props\nexport function SkillTags({ skills }) {\n  return (\n    <ul className="tags">\n      {skills.map(skill => (\n        <li key={skill.id}>{skill.name}</li>\n      ))}\n    </ul>\n  );\n}`,
      ],
      examples:
        "Example 1 — Watch Out for 0 && <Component />:\nconst count = 0;\n{count && <p>{count} items</p>} // BUG: Renders literal '0' on screen!\n{count > 0 && <p>{count} items</p>} // FIXED: Strictly boolean false renders nothing!\n\nExample 2 — Why key={index} Can Break Forms:\nUse unique item.id instead of array index as key so deleting row 0 preserves input state on remaining rows.",
      practicalDemo:
        "Write a JSX component using Fragment <>...</>, conditional ternary rendering, style={{ ... }}, and .map() with unique key props.",
      realWorldUseCases:
        "Dynamic course cards, conditional error banners, rich JSX table rows, and SVG/icon embedding inside components.",
      summary:
        "JSX combines full JS expression power inside clean XML markup — remember className, Fragments, boolean guards, and unique keys.",
    },
    "Components": {
      introduction:
        "Components are independent, reusable building blocks of a React interface. Every component is simply a JavaScript function whose name starts with a Capital Letter and returns JSX.",
      explanation:
        "React treats lowercase tags (<card />) as HTML DOM tags and PascalCase tags (<Card />) as React components! Keep components small and single-purpose (Button, CourseCard, Navbar) and compose complex pages by nesting them together. Also support 'composition via children' (<Modal>...</Modal>), which lets wrapper cards or layouts accept arbitrary nested JSX without hardcoding their internals.",
      concepts: [
        { term: "PascalCase Component Rule", detail: "Component names MUST start with uppercase (CourseCard) so JSX recognizes them as custom components." },
        { term: "Pure Functional Components", detail: "Given the same props and state, a component should return predictable JSX without side effects during render." },
        { term: "Composition via children", detail: "Pass nested JSX inside <Card><p>Body</p></Card> and render it with {children}." },
        { term: "Modular Exports", detail: "Use named exports (export function Badge) or default exports (export default Page) cleanly across files." },
      ],
      syntaxBlocks: [
        `// Composition Wrapper Component Using {children}\nexport function Card({ title, children }) {\n  return (\n    <article className="vinix-card">\n      <header className="card-head"><h3>{title}</h3></header>\n      <div className="card-body">{children}</div>\n    </article>\n  );\n}`,
        `// Composing Small Components Into a Course Section\nimport { Card } from "./Card";\n\nexport function CourseOverview() {\n  return (\n    <section>\n      <Card title="HTML Fundamentals">\n        <p>10 interactive topics + practical lab.</p>\n        <button>Start Learning</button>\n      </Card>\n    </section>\n  );\n}`,
      ],
      examples:
        "Example 1 — Splitting Monolith UI into Composable Pieces:\nInstead of one 500-line CoursePage, split into <CourseSidebar />, <LessonContent />, <SyntaxCodeBlock />, and <TopicQuiz />.\n\nExample 2 — Reusable Layout Shell:\n<Layout>{currentPage}</Layout> wraps Navbar and Footer around any route cleanly.",
      practicalDemo:
        "Create a reusable <AlertBox variant='success'> component accepting {children} and compose it inside a parent component.",
      realWorldUseCases:
        "Design system UI kits (Buttons, Modals, Inputs), layout wrappers, feature widgets, and maintainable enterprise apps.",
      summary:
        "Small PascalCase components combined through {children} composition keep large React apps readable and easy to refactor.",
    },
    "Props": {
      introduction:
        "Props (short for properties) are read-only inputs passed from a parent component down to a child component, letting one reusable component display infinitely different data.",
      explanation:
        "Props flow strictly one way (parent -> child) and are IMMUTABLE — a child component must NEVER reassign props.title = 'New'. Destructure props right inside the function signature ({ title, price = 0, onEnroll }) for clarity and clean defaults. Parents can pass strings, numbers, objects, arrays, JSX, and even callback functions (props.onSelect) so children can notify parents when clicked.",
      concepts: [
        { term: "Read-Only Immutability", detail: "Child components only read props; modifying parent data happens by calling a callback prop." },
        { term: "Destructuring & Default Props", detail: "function Button({ label, variant = 'primary' }) gives concise defaults cleanly." },
        { term: "Callback Props (Child -> Parent)", detail: "Pass onDelete={() => remove(id)} down so child button triggers parent state updates." },
        { term: "Prop Spreading ({...rest})", detail: "Forward extra attributes cleanly with <input {...inputProps} /> inside wrapper controls." },
      ],
      syntaxBlocks: [
        `// Child Component with Destructured Props, Defaults & Callback Prop\nexport function CourseCard({ title, topicsCount = 10, image, onEnroll }) {\n  return (\n    <div className="course-card">\n      <img src={image} alt={title} />\n      <h3>{title}</h3>\n      <p>{topicsCount} Topics</p>\n      <button onClick={() => onEnroll(title)}>Fast Enroll</button>\n    </div>\n  );\n}`,
        `// Parent Passing Data Down & Receiving Callback Up\nfunction Catalog() {\n  const handleEnroll = (courseName) => console.log("Enrolling in:", courseName);\n\n  return (\n    <CourseCard\n      title="Python"\n      topicsCount={13}\n      image="/images/courses/python.png"\n      onEnroll={handleEnroll}\n    />\n  );\n}`,
      ],
      examples:
        "Example 1 — Data Down, Events Up:\nParent passes `selectedId` down to <TopicItem isActive={selectedId === t.id} onSelect={setSelectedId} /> -> clicking calls onSelect(t.id) -> Parent re-renders with new highlight!\n\nExample 2 — Generic Wrapper Input:\nfunction TextField({ label, ...props }) { return <label>{label}<input {...props} /></label>; }",
      practicalDemo:
        "Create a <QuizOption text={...} isSelected={...} onChoose={...} /> component demonstrating destructured props and upward callback notification.",
      realWorldUseCases:
        "Card lists, configurable buttons, table row components, form field wrappers, and modal confirm callbacks.",
      summary:
        "Think 'Props down, callbacks up' — immutable props keep component behavior predictable and reusable.",
    },
    "State": {
      introduction:
        "While props come from a parent and cannot change inside a component, State is a component's own private reactive memory that triggers an automatic UI re-render whenever updated.",
      explanation:
        "Declare local state with const [value, setValue] = useState(initialValue). Never mutate state variables directly (items.push() or count++); ALWAYS call the setter (setCount(c => c + 1) or setItems([...items, newItem])). Use the functional updater setCount(prev => prev + 1) whenever new state depends on previous state to avoid stale values when React batches multiple updates. For objects and arrays, replace them with spread copies so React sees a new reference and re-renders cleanly.",
      concepts: [
        { term: "useState Tuple [state, setter]", detail: "Returns current snapshot value and setter function that schedules a re-render." },
        { term: "Functional Updates (prev => ...)", detail: "Calling setScore(s => s + 1) three times increments by 3 safely even inside batched events." },
        { term: "Immutable Object/Array Updates", detail: "Use {...user, name: 'Ana'} or items.filter(...) — never mutate array/object references directly." },
        { term: "Lifting State Up", detail: "When two siblings need shared state (e.g. SearchInput + FilteredGrid), move useState into their nearest common parent." },
      ],
      syntaxBlocks: [
        `// Functional State Updates & Immutable Object/Array State\nimport { useState } from "react";\n\nexport function LessonTracker() {\n  const [completedIds, setCompletedIds] = useState([]);\n  const [profile, setProfile] = useState({ name: "Arjun", streak: 1 });\n\n  const markDone = (topicId) => {\n    setCompletedIds(prev => (prev.includes(topicId) ? prev : [...prev, topicId]));\n    setProfile(prev => ({ ...prev, streak: prev.streak + 1 }));\n  };\n\n  return <button onClick={() => markDone(1)}>Completed: {completedIds.length}</button>;\n}`,
      ],
      examples:
        "Example 1 — Batching Bug vs Functional Updater:\n// Calling setCount(count + 1); setCount(count + 1); only adds +1 in one click!\n// Calling setCount(c => c + 1); setCount(c => c + 1); adds +2 reliably!\n\nExample 2 — Lifting Search Query Up:\nApp holds `[query, setQuery]`, passes `setQuery` to `<SearchBar />` and `query` to `<CourseGrid />`.",
      practicalDemo:
        "Build a stateful component with an input + Add Skill button that appends skills immutably into a useState array and lets users remove items.",
      realWorldUseCases:
        "Controlled form inputs, toggleable modals/drawers, quiz selected answers, shopping carts, and live search filters.",
      summary:
        "Always replace state immutably via setters and lift shared state to the closest common parent.",
    },
    "Events": {
      introduction:
        "React handles browser interactions through cross-browser SyntheticEvents using camelCase event props like onClick, onChange, and onSubmit.",
      explanation:
        "Always pass a function reference (onClick={handleClick} or onClick={() => remove(id)}) — never write onClick={handleClick()} with immediate parentheses or it executes during render and can trigger infinite loops! In forms, build Controlled Components by binding input value={text} and onChange={e => setText(e.target.value)} so React state stays synchronized with every keystroke, and call e.preventDefault() inside onSubmit.",
      concepts: [
        { term: "Handler Reference vs Immediate Call", detail: "Pass handleSave or () => save(id), NEVER save(id) directly inside JSX." },
        { term: "Controlled Form Inputs", detail: "Bind value={state} and onChange={e => setState(e.target.value)} for instant validation and reset." },
        { term: "Form onSubmit & e.preventDefault()", detail: "Prevents browser refresh on Enter key press or Submit button click." },
        { term: "SyntheticEvent Helpers", detail: "Use e.target.value for input text, e.key === 'Enter' for keyboard shortcuts, and e.stopPropagation() inside cards." },
      ],
      syntaxBlocks: [
        `// Controlled Login Form with Validation & Submit Prevention\nimport { useState } from "react";\n\nexport function QuickEnrollForm({ onSubmitEmail }) {\n  const [email, setEmail] = useState("");\n  const [error, setError] = useState("");\n\n  const handleSubmit = (e) => {\n    e.preventDefault();\n    if (!email.includes("@")) return setError("Enter a valid email");\n    setError("");\n    onSubmitEmail(email);\n  };\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />\n      {error && <p className="error">{error}</p>}\n      <button type="submit">Enroll</button>\n    </form>\n  );\n}`,
      ],
      examples:
        "Example 1 — Preventing Parent Card Click on Delete Button:\n<div className='card' onClick={openCourse}>\n  <button onClick={(e) => { e.stopPropagation(); deleteCourse(); }}>Delete</button>\n</div>\n// stopPropagation stops Delete from also triggering openCourse!\n\nExample 2 — Multi-Field Dynamic Handler:\nconst onField = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));",
      practicalDemo:
        "Build a controlled React registration form for Name and Email with onChange state updates, e.preventDefault(), and empty-field validation.",
      realWorldUseCases:
        "Login/registration forms, search inputs, quiz option selectors, keyboard shortcuts (Escape to close modal), and nested card buttons.",
      summary:
        "Controlled inputs with value/onChange, preventDefault() on forms, and proper function references eliminate event bugs.",
    },
    "Hooks": {
      introduction:
        "Hooks let function components tap into React lifecycle effects, DOM references, memoization, and shared context without writing legacy class components.",
      explanation:
        "Follow the two Rules of Hooks: call hooks only at the top level (never inside if/for) and only inside React components or custom hooks (useXxx). useEffect runs side effects (API fetches, timers, subscriptions) after render, governed by its dependency array: [] runs once on mount, [id] runs whenever id changes, and returning a cleanup function cancels timers or aborts stale fetches on unmount. useRef creates persistent mutable references (DOM focus or timer IDs) without triggering re-renders, while useMemo/useCallback optimize expensive computations.",
      concepts: [
        { term: "useEffect Dependency Array", detail: "[] = once on mount; [courseSlug] = re-run whenever courseSlug changes; no array = every render (rare)." },
        { term: "Effect Cleanup Function", detail: "Return () => clearInterval(id) or controller.abort() to prevent memory leaks and race conditions." },
        { term: "useRef (DOM Access & Mutable Box)", detail: "inputRef.current.focus() manipulates DOM elements safely or stores values across renders without re-rendering." },
        { term: "Custom Hooks (useDebounce, useAuth)", detail: "Extract reusable stateful logic starting with 'use' so multiple pages share identical behavior cleanly." },
      ],
      syntaxBlocks: [
        `// useEffect with Cleanup + AbortController + useRef Focus\nimport { useEffect, useRef, useState } from "react";\n\nexport function TopicFetcher({ topicId }) {\n  const [topic, setTopic] = useState(null);\n  const headingRef = useRef(null);\n\n  useEffect(() => {\n    const controller = new AbortController();\n    fetch(\`/api/topics/\${topicId}\`, { signal: controller.signal })\n      .then(r => r.json())\n      .then(d => setTopic(d.topic))\n      .catch(err => { if (err.name !== "AbortError") console.error(err); });\n\n    return () => controller.abort(); // Cleanup if topicId changes fast!\n  }, [topicId]);\n\n  return <h2 ref={headingRef}>{topic?.title || "Loading..."}</h2>;\n}`,
        `// Reusable Custom Hook: useLocalStorage\nfunction useLocalStorage(key, initial) {\n  const [val, setVal] = useState(() => {\n    const saved = localStorage.getItem(key);\n    return saved ? JSON.parse(saved) : initial;\n  });\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(val));\n  }, [key, val]);\n  return [val, setVal];\n}`,
      ],
      examples:
        "Example 1 — Countdown Timer Cleanup:\nuseEffect(() => {\n  const id = setInterval(() => setSec(s => s - 1), 1000);\n  return () => clearInterval(id);\n}, []);\n// Without return clearInterval, unmounting leaves orphan intervals running in memory!\n\nExample 2 — Expensive Filter Caching:\nconst filtered = useMemo(() => courses.filter(c => c.title.includes(q)), [courses, q]);",
      practicalDemo:
        "Write a component using useEffect with a setInterval timer + cleanup function, plus a useRef button that focuses an input element.",
      realWorldUseCases:
        "Data fetching on route change, exam countdown timers, keyboard listeners, auto-focusing search bars, and custom auth hooks.",
      summary:
        "Mastering useEffect dependencies, cleanups, useRef, and custom hooks covers 95% of real-world React lifecycle needs.",
    },
    "Routing": {
      introduction:
        "Client-side routing lets a Single-Page React Application behave like a rich multi-page website (/courses, /courses/:slug/learn/:topicId, /verify) with instant navigation and zero full-page browser reloads.",
      explanation:
        "React Router (react-router-dom) synchronizes browser URLs with your components using BrowserRouter, Routes, and Route. Dynamic URL segments (:slug, :topicId) are read inside components via useParams(). Navigation happens declaratively with <Link to='/courses'> or NavLink (which knows active state) instead of <a> tags that reload the whole React bundle. Programmatic redirects after login or quiz completion use useNavigate(). Always add a ProtectedRoute wrapper for student/admin-only screens.",
      concepts: [
        { term: "BrowserRouter, Routes & Route", detail: "Matches the current URL path to the appropriate React page component cleanly." },
        { term: "Link vs <a> Tag", detail: "<Link to='/courses'> swaps views in JS instantly without wiping React state or reloading CSS/JS." },
        { term: "useParams & useNavigate", detail: "useParams() reads :slug from URL; useNavigate() redirects programmatically after async login." },
        { term: "Protected Routes & 404 Fallback", detail: "Wrap private routes in an AuthGuard checking user session; path='*' catches unknown URLs." },
      ],
      syntaxBlocks: [
        `// App.tsx — Configuring Dynamic Routes & Protected Student Views\nimport { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";\n\nexport function AppRoutes({ user }) {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path="/" element={<HomePage />} />\n        <Route path="/courses" element={<CoursesPage />} />\n        <Route path="/courses/:slug" element={<CourseDetailPage />} />\n        <Route\n          path="/learn/:topicId"\n          element={user ? <TopicLearnPage /> : <Navigate to="/login" replace />}\n        />\n        <Route path="*" element={<NotFoundPage />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}`,
        `// Reading URL Parameters & Navigating in a Page\nimport { Link, useParams, useNavigate } from "react-router-dom";\n\nfunction CourseDetailPage() {\n  const { slug } = useParams();\n  const navigate = useNavigate();\n  return (\n    <div>\n      <h1>Course: {slug}</h1>\n      <button onClick={() => navigate(\`/courses/\${slug}/learn\`)}>Start</button>\n      <Link to="/courses">Back to Catalog</Link>\n    </div>\n  );\n}`,
      ],
      examples:
        "Example 1 — Redirecting After Login:\nawait loginUser(email, password);\nnavigate('/dashboard', { replace: true });\n// `replace: true` prevents Back button from returning to the login form!\n\nExample 2 — Highlighting Active Navbar Tab with NavLink:\n<NavLink to='/courses' className={({ isActive }) => isActive ? 'nav-active' : 'nav-link'}>Courses</NavLink>",
      practicalDemo:
        "Write a Routes setup containing '/', '/courses', dynamic '/courses/:slug', a ProtectedRoute wrapper, and a 404 wildcard route.",
      realWorldUseCases:
        "Deep-linkable topic readers, authenticated admin panels, shareable course URLs, and multi-step onboarding wizards.",
      summary:
        "React Router enables instant client navigation, dynamic URL parameters, and clean route protection across SPAs.",
    },
    "API Integration": {
      introduction:
        "Production React frontends pull real courses, save student progress, and authenticate users against backend REST APIs via fetch() or Axios while clearly surfacing loading and error states.",
      explanation:
        "Every async API request passes through three UI states: Loading (show spinner/skeleton), Error (show retry banner if network or !res.ok fails), and Data Ready (render list/content). For authenticated sessions, include credentials: 'include' (so HTTP-only session cookies travel with requests) or Authorization headers. Mutations (POST/PUT/DELETE) disable submit buttons while pending to prevent duplicate submissions.",
      concepts: [
        { term: "Three UI States (Loading/Error/Data)", detail: "Never leave users staring at a blank screen; handle loading, error retry, and empty data explicitly." },
        { term: "res.ok Validation", detail: "fetch() does not throw on 400/401/500 responses — always check if (!res.ok) and parse server JSON message." },
        { term: "JSON POST Mutations", detail: "Set method: 'POST', headers: { 'Content-Type': 'application/json' }, and body: JSON.stringify(payload)." },
        { term: "Double-Submit Guard", detail: "Track isSubmitting boolean to disable buttons while POST/PUT requests are in flight." },
      ],
      syntaxBlocks: [
        `// Complete Fetch Hook Pattern with Loading & Error States\nimport { useEffect, useState } from "react";\n\nexport function CourseListLoader() {\n  const [courses, setCourses] = useState([]);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState("");\n\n  useEffect(() => {\n    (async () => {\n      try {\n        const res = await fetch("/api/courses", { credentials: "include" });\n        if (!res.ok) throw new Error(\`Request failed (\${res.status})\`);\n        const data = await res.json();\n        setCourses(data.courses || []);\n      } catch (e) {\n        setError(e.message);\n      } finally {\n        setLoading(false);\n      }\n    })();\n  }, []);\n\n  if (loading) return <p>Loading courses...</p>;\n  if (error) return <p role="alert">Error: {error}</p>;\n  return <ul>{courses.map(c => <li key={c.id}>{c.title}</li>)}</ul>;\n}`,
        `// Submitting Quiz Answers via POST\nasync function submitQuiz(topicId, answers) {\n  const res = await fetch(\`/api/topics/\${topicId}/quiz\`, {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    credentials: "include",\n    body: JSON.stringify({ answers }),\n  });\n  const result = await res.json();\n  if (!res.ok) throw new Error(result.error || "Quiz failed");\n  return result;\n}`,
      ],
      examples:
        "Example 1 — Avoiding Blank Screen During Slow Network:\nInitializing loading = true renders `<Skeleton />` immediately on mount -> `finally { setLoading(false); }` guarantees the spinner clears whether fetch succeeds OR throws!\n\nExample 2 — Parsing Server Validation Message:\nOn HTTP 400 `{ error: 'Email already registered' }`, calling `const data = await res.json()` surfaces the exact helpful reason to the user.",
      practicalDemo:
        "Implement a React component fetching GET /api/courses with loading state, !res.ok error handling, and a Retry button.",
      realWorldUseCases:
        "Course enrollment requests, quiz grading API calls, profile updates, and live search autocomplete.",
      summary:
        "Handling loading, error retry, res.ok checks, and disabled submit buttons makes React API integration reliable in production.",
    },
    "State Management": {
      introduction:
        "When authentication state, theme mode (light/dark), or cart items are needed across deeply nested pages, passing props down 6 levels ('prop drilling') gets painful — global state management solves this cleanly.",
      explanation:
        "React's built-in Context API (createContext + Provider + useContext) shares global values cleanly without prop drilling and pairs naturally with useReducer for complex multi-action state transitions (ADD_ITEM, REMOVE_ITEM, CLEAR). Keep Context focused (AuthContext, ThemeContext) rather than putting fast-changing form inputs inside top-level Context, or combine Context with dedicated stores like Zustand / Redux Toolkit when apps scale to dozens of interacting slices.",
      concepts: [
        { term: "Solving Prop Drilling", detail: "Context lets deeply nested components read user/theme directly without intermediate components passing unused props." },
        { term: "Context + Custom Hook Pattern", detail: "Wrap createContext inside an AuthProvider and expose a safe useAuth() hook." },
        { term: "useReducer State Machine", detail: "Centralize complex updates inside pure (state, action) => nextState reducer functions." },
        { term: "Local vs Server vs Global State", detail: "Keep input text local, shared session/theme in Context, and server data cleanly separated." },
      ],
      syntaxBlocks: [
        `// AuthContext.jsx — Eliminating Prop Drilling Cleanly\nimport { createContext, useContext, useState } from "react";\n\nconst AuthContext = createContext(null);\n\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n  const logout = () => setUser(null);\n  return (\n    <AuthContext.Provider value={{ user, setUser, logout }}>\n      {children}\n    </AuthContext.Provider>\n  );\n}\n\nexport function useAuth() {\n  const ctx = useContext(AuthContext);\n  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");\n  return ctx;\n}`,
        `// useReducer for Complex Multi-Action State\nfunction cartReducer(state, action) {\n  switch (action.type) {\n    case "ADD": return [...state, action.item];\n    case "REMOVE": return state.filter(x => x.id !== action.id);\n    case "CLEAR": return [];\n    default: return state;\n  }\n}\n// const [cart, dispatch] = useReducer(cartReducer, []);\n// dispatch({ type: "ADD", item: { id: 1, title: "React.js" } });`,
      ],
      examples:
        "Example 1 — Reading User Anywhere with useAuth():\nInside `<Navbar />` 4 levels deep: `const { user, logout } = useAuth();` — zero props needed on `<Layout />` or `<Header />`!\n\nExample 2 — Guarding Missing Provider:\nChecking `if (!ctx) throw new Error(...)` catches configuration bugs immediately in development.",
      practicalDemo:
        "Create a ThemeContext provider supporting 'light'/'dark' toggling and a useTheme() hook consumed by a nested button component.",
      realWorldUseCases:
        "Global auth sessions, dark/light theme toggles, toast notification queues, and multi-step checkout/quiz workflows.",
      summary:
        "Context API + useReducer handle global app state cleanly without external library overhead for most React applications.",
    },
    "Mini Project: Student Management Dashboard": {
      introduction:
        "Bring together JSX, components, props, useState, controlled forms, filtering, routing/tabs, and live stats into a complete React Student Management Dashboard.",
      explanation:
        "A real dashboard computes derived metrics directly from state (totalStudents, averageScore, passedCount) instead of storing duplicate counter states that drift out of sync! Support adding a student via a controlled form, live text search filtering via .filter(), sorting or status badges, and delete actions.",
      concepts: [
        { term: "Derived State Calculation", detail: "Compute total/average right during render from students.length rather than storing redundant counters." },
        { term: "Search + Add + Delete CRUD", detail: "Filter rows smoothly without modifying the master students array." },
        { term: "Component Separation", detail: "Split <KpiCards />, <AddStudentForm />, and <StudentTable /> cleanly." },
        { term: "Immutable Updates", detail: "Use spread/filter for every create and delete action." },
      ],
      syntaxBlocks: [
        `// StudentDashboard.jsx — Capstone React Architecture\nimport { useState } from "react";\n\nexport default function StudentDashboard() {\n  const [students, setStudents] = useState([\n    { id: 1, name: "Ananya", domain: "React.js", score: 92 },\n    { id: 2, name: "Vikram", domain: "Python", score: 78 },\n  ]);\n  const [query, setQuery] = useState("");\n  const [name, setName] = useState("");\n\n  const filtered = students.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));\n  const avg = students.length ? Math.round(students.reduce((a, b) => a + b.score, 0) / students.length) : 0;\n\n  const addStudent = (e) => {\n    e.preventDefault();\n    if (!name.trim()) return;\n    setStudents(prev => [...prev, { id: Date.now(), name: name.trim(), domain: "HTML", score: 85 }]);\n    setName("");\n  };\n\n  return (\n    <div>\n      <h2>Students ({students.length}) | Avg Score: {avg}%</h2>\n      <input placeholder="Search..." value={query} onChange={e => setQuery(e.target.value)} />\n      <form onSubmit={addStudent}>\n        <input placeholder="Student name" value={name} onChange={e => setName(e.target.value)} />\n        <button type="submit">Add</button>\n      </form>\n      <ul>{filtered.map(s => <li key={s.id}>{s.name} - {s.score}%</li>)}</ul>\n    </div>\n  );\n}`,
      ],
      examples:
        "Example 1 — Zero-Sync-Bug Derived Average:\nAdding a student via setStudents immediately recalculates `avg` on the very next render with zero manual sync code.",
      practicalDemo:
        "Build and submit a working React Student Management Dashboard supporting adding students, live search filtering, deleting rows, and live average score calculation.",
      realWorldUseCases:
        "College admin portals, CRM contact tables, HR employee directories, and LMS instructor dashboards.",
      summary:
        "Congratulations on completing React.js! Master this dashboard lab and earn your independent React.js certificate.",
    },
  },
};
