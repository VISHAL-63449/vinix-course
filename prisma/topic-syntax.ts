export function getTopicSyntax(courseTitle: string, topicTitle: string, subtopics: string): string {
  const c = courseTitle.toLowerCase();
  const t = topicTitle.toLowerCase();

  // ---------------- 1. HTML ----------------
  if (c === "html") {
    if (t.includes("introduction")) {
      return `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8" />\n  <title>My First HTML Page</title>\n</head>\n<body>\n  <h1>Hello VINIX!</h1>\n  <p>HTML structures web pages.</p>\n</body>\n</html>\n---BLOCK---\n<!-- Basic HTML Element Syntax -->\n<tagname attribute="value">Content goes here</tagname>`;
    }
    if (t.includes("basic elements")) {
      return `<h1>Main Heading (H1)</h1>\n<h2>Sub Heading (H2)</h2>\n<p>This is a paragraph element.</p>\nLine 1<br />Line 2\n<!-- This is an HTML comment -->`;
    }
    if (t.includes("text formatting")) {
      return `<p><b>Bold</b> and <strong>Important Strong</strong></p>\n<p><i>Italic</i> and <em>Emphasized</em></p>\n<p><u>Underlined</u> and <mark>Highlighted</mark></p>`;
    }
    if (t.includes("links and media")) {
      return `<a href="https://vinix.edu" target="_blank">Visit VINIX</a>\n<img src="banner.jpg" alt="Course Banner" width="400" />\n<audio controls src="lesson.mp3"></audio>\n<video controls width="480" src="demo.mp4"></video>`;
    }
    if (t.includes("lists and tables")) {
      return `<ol><li>First Item</li><li>Second Item</li></ol>\n<ul><li>Bullet A</li><li>Bullet B</li></ul>\n---BLOCK---\n<table>\n  <thead><tr><th>Name</th><th>Score</th></tr></thead>\n  <tbody><tr><td>Aarav</td><td>95</td></tr></tbody>\n</table>`;
    }
    if (t.includes("forms")) {
      return `<form action="/submit" method="POST">\n  <label for="email">Email:</label>\n  <input id="email" type="email" required />\n  <select name="course"><option value="html">HTML</option></select>\n  <textarea name="notes" rows="3"></textarea>\n  <button type="submit">Submit</button>\n</form>`;
    }
    if (t.includes("semantic")) {
      return `<header><nav><a href="#home">Home</a></nav></header>\n<main>\n  <section><article><h2>Article Title</h2></article></section>\n</main>\n<footer>&copy; 2026 VINIX</footer>`;
    }
    if (t.includes("advanced")) {
      return `<meta name="description" content="VINIX Web Course" />\n<iframe src="https://example.com" title="Preview"></iframe>\n<div data-course-id="101">Entity: &copy; &lt;tag&gt;</div>`;
    }
    if (t.includes("html5")) {
      return `<button aria-label="Close modal">X</button>\n<input type="date" placeholder="Select Date" />\n<figure><img src="chart.png" alt="SEO friendly chart" /><figcaption>Fig 1</figcaption></figure>`;
    }
    return `<!-- Mini Project: ${topicTitle} -->\n<!DOCTYPE html>\n<html lang="en">\n<body>\n  <header><h1>My Portfolio</h1></header>\n  <section id="projects"><article><h2>VINIX Project</h2></article></section>\n</body>\n</html>`;
  }

  // ---------------- 2. CSS ----------------
  if (c === "css") {
    if (t.includes("introduction")) {
      return `/* External CSS Syntax */\nselector {\n  property: value;\n}\n---BLOCK---\n/* Inline & Internal CSS */\n<h1 style="color: crimson;">Inline Style</h1>\n<style>p { color: #334155; }</style>`;
    }
    if (t.includes("selectors")) {
      return `* { margin: 0; }                 /* Universal */\nh1 { color: #0f172a; }           /* Element */\n.card { padding: 16px; }         /* Class */\n#hero { background: #fff; }      /* ID */\ninput[type="email"] { border: 1px solid #cbd5e1; } /* Attribute */`;
    }
    if (t.includes("colors")) {
      return `.hero-bg {\n  color: #ffffff;\n  background-color: #dc2626;\n  background-image: linear-gradient(135deg, #0f172a, #dc2626);\n}`;
    }
    if (t.includes("text styling")) {
      return `.title {\n  font-family: "Inter", sans-serif;\n  font-size: 2rem;\n  font-weight: 700;\n  text-align: center;\n  text-decoration: underline;\n}`;
    }
    if (t.includes("box model")) {
      return `.box {\n  box-sizing: border-box;\n  width: 300px;\n  padding: 20px;         /* Inner space */\n  border: 2px solid #0f172a;\n  margin: 16px auto;     /* Outer space */\n}`;
    }
    if (t.includes("layout")) {
      return `.navbar { position: sticky; top: 0; display: block; }\n.badge { position: absolute; right: 12px; top: 12px; }\n.scroll-box { overflow-y: auto; max-height: 300px; }`;
    }
    if (t.includes("flexbox")) {
      return `.flex-row {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n}`;
    }
    if (t.includes("grid")) {
      return `.grid-layout {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: auto;\n  gap: 1.5rem;\n}`;
    }
    if (t.includes("responsive")) {
      return `/* Mobile-first base */\n.cards { display: grid; grid-template-columns: 1fr; }\n@media (min-width: 768px) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n}`;
    }
    if (t.includes("advanced")) {
      return `.btn { transition: transform 0.2s ease; }\n.btn:hover { transform: translateY(-2px); }\n@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`;
    }
    return `/* Mini Project: Responsive Landing Page */\n.landing-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 1.5rem;\n}`;
  }

  // ---------------- 3. JAVASCRIPT ----------------
  if (c === "javascript") {
    if (t.includes("variables")) {
      return `const siteName = "VINIX"; // Cannot be reassigned\nlet score = 85;           // Block-scoped & mutable\nvar legacy = true;        // Function-scoped`;
    }
    if (t.includes("data types")) {
      return `const name = "Aarav";     // String\nconst age = 21;           // Number\nconst passed = true;      // Boolean\nconst empty = null;       // Null\nlet pending;              // Undefined`;
    }
    if (t.includes("operators")) {
      return `const sum = 10 + 5;                 // Arithmetic\nconst isEqual = (10 === "10");      // Strict Comparison -> false\nconst eligible = score >= 80 && passed; // Logical AND`;
    }
    if (t.includes("control")) {
      return `if (score >= 80) {\n  console.log("Passed");\n} else {\n  console.log("Try again");\n}\nswitch (role) {\n  case "ADMIN": console.log("Full Access"); break;\n  default: console.log("Student");\n}`;
    }
    if (t.includes("loops")) {
      return `for (let i = 0; i < 5; i++) console.log(i);\nconst items = ["HTML", "CSS", "JS"];\nfor (const item of items) console.log(item);`;
    }
    if (t.includes("functions")) {
      return `function greet(name) { return \`Hello \${name}\`; }\nconst add = (a, b) => a + b; // Arrow Function`;
    }
    if (t.includes("arrays")) {
      return `const scores = [70, 85, 92, 60];\nconst passed = scores.filter(s => s >= 80);\nconst doubled = scores.map(s => s * 2);\nconst total = scores.reduce((acc, s) => acc + s, 0);`;
    }
    if (t.includes("objects")) {
      return `const student = { name: "Priya", course: "JS", score: 95 };\nconst { name, score } = student; // Destructuring`;
    }
    if (t.includes("dom")) {
      return `const btn = document.querySelector("#submitBtn");\nbtn.addEventListener("click", () => {\n  document.querySelector("#msg").textContent = "Submitted!";\n});`;
    }
    if (t.includes("advanced")) {
      return `async function loadCourses() {\n  const res = await fetch("/api/courses");\n  const data = await res.json();\n  return data.courses;\n}`;
    }
    return `// ${topicTitle} (${subtopics})\nconsole.log("VINIX JS Lab:", "${topicTitle}");`;
  }

  // ---------------- 4. REACT.JS ----------------
  if (c === "react.js") {
    if (t.includes("environment")) {
      return `# Create Vite + React App\nnpm create vite@latest my-app -- --template react\ncd my-app\nnpm install\nnpm run dev`;
    }
    if (t.includes("jsx")) {
      return `const title = "VINIX React";\nconst element = <h1 className="heading">{title} ({2 + 2})</h1>;`;
    }
    if (t.includes("components")) {
      return `export function CourseCard() {\n  return <div className="card">Reusable Component</div>;\n}`;
    }
    if (t.includes("props")) {
      return `function Badge({ label, count }: { label: string; count: number }) {\n  return <span>{label}: {count}</span>;\n}\n// Usage: <Badge label="Modules" count={2} />`;
    }
    if (t.includes("state")) {
      return `import { useState } from "react";\nconst [count, setCount] = useState(0);\n<button onClick={() => setCount(c => c + 1)}>Count: {count}</button>`;
    }
    if (t.includes("events")) {
      return `function LoginForm() {\n  const handleSubmit = (e: React.FormEvent) => {\n    e.preventDefault();\n    console.log("Form submitted");\n  };\n  return <form onSubmit={handleSubmit}><button>Go</button></form>;\n}`;
    }
    if (t.includes("hooks")) {
      return `import { useEffect, useRef, useMemo } from "react";\nuseEffect(() => {\n  console.log("Mounted or updated");\n}, []);`;
    }
    if (t.includes("routing")) {
      return `import { Routes, Route, Link } from "react-router-dom";\n<Link to="/courses/reactjs">React Course</Link>\n<Routes><Route path="/courses/:slug" element={<CourseDetail />} /></Routes>`;
    }
    if (t.includes("api integration")) {
      return `useEffect(() => {\n  fetch("/api/courses").then(r => r.json()).then(d => setCourses(d.courses));\n}, []);`;
    }
    if (t.includes("state management")) {
      return `import { createContext, useContext } from "react";\nconst AuthContext = createContext(null);\nconst user = useContext(AuthContext);`;
    }
    return `// ${topicTitle} — ${subtopics}\nexport default function App() {\n  return <main><h1>${topicTitle}</h1></main>;\n}`;
  }

  // ---------------- 5. SQL ----------------
  if (c === "sql") {
    if (t.includes("ddl")) {
      return `CREATE TABLE students (\n  id INT PRIMARY KEY,\n  name VARCHAR(100) NOT NULL,\n  email VARCHAR(120) UNIQUE\n);\nALTER TABLE students ADD COLUMN score INT;`;
    }
    if (t.includes("dml")) {
      return `INSERT INTO students (id, name, email) VALUES (1, 'Aarav', 'aarav@vinix.edu');\nUPDATE students SET name = 'Aarav S' WHERE id = 1;\nDELETE FROM students WHERE id = 1;`;
    }
    if (t.includes("dql")) {
      return `SELECT DISTINCT name, email\nFROM students\nWHERE active = TRUE\nORDER BY name ASC;`;
    }
    if (t.includes("operators")) {
      return `SELECT * FROM courses\nWHERE category IN ('Databases', 'Web Frontend')\n  AND order_index BETWEEN 1 AND 10\n  AND is_published = TRUE;`;
    }
    if (t.includes("functions")) {
      return `SELECT COUNT(*) AS total, AVG(score) AS average, MAX(score) AS highest\nFROM exam_attempts\nWHERE passed = TRUE;`;
    }
    if (t.includes("joins")) {
      return `SELECT u.name, c.title, e.status\nFROM enrollments e\nINNER JOIN users u ON u.id = e.user_id\nLEFT JOIN courses c ON c.id = e.course_id;`;
    }
    if (t.includes("subqueries")) {
      return `SELECT name, score FROM exam_attempts\nWHERE score > (SELECT AVG(score) FROM exam_attempts);`;
    }
    if (t.includes("constraints")) {
      return `CREATE TABLE enrollments (\n  id INT PRIMARY KEY,\n  user_id INT REFERENCES users(id),\n  course_id INT REFERENCES courses(id),\n  UNIQUE (user_id, course_id)\n);`;
    }
    if (t.includes("advanced")) {
      return `CREATE INDEX idx_course_slug ON courses(slug);\nCREATE VIEW passed_students AS SELECT * FROM exam_attempts WHERE passed = TRUE;`;
    }
    return `-- ${topicTitle}: ${subtopics}\nSELECT id, title FROM courses ORDER BY order_index ASC;`;
  }

  // ---------------- 6. MONGODB ----------------
  if (c === "mongodb") {
    if (t.includes("database") || t.includes("collections")) {
      return `use vinix_lms\ndb.createCollection("students")\ndb.students.drop()`;
    }
    if (t.includes("documents")) {
      return `{\n  "_id": ObjectId("65f1a2b3c4d5e6f708091011"),\n  "name": "Priya",\n  "skills": ["MongoDB", "Node.js"]\n}`;
    }
    if (t.includes("crud")) {
      return `db.students.insertOne({ name: "Aarav", score: 92 });\ndb.students.find({ score: { $gte: 80 } });\ndb.students.updateOne({ name: "Aarav" }, { $set: { score: 96 } });\ndb.students.deleteOne({ name: "Aarav" });`;
    }
    if (t.includes("query operators")) {
      return `db.courses.find({\n  $and: [{ moduleCount: { $gte: 2 } }, { category: { $in: ["Databases", "Backend"] } }]\n});`;
    }
    if (t.includes("projection")) {
      return `db.students.find({}, { name: 1, score: 1, _id: 0 }).sort({ score: -1 }).limit(10).skip(0);`;
    }
    if (t.includes("aggregation")) {
      return `db.enrollments.aggregate([\n  { $match: { status: "ACTIVE" } },\n  { $group: { _id: "$courseId", count: { $sum: 1 } } },\n  { $sort: { count: -1 } }\n]);`;
    }
    if (t.includes("advanced")) {
      return `db.users.createIndex({ email: 1 }, { unique: true });`;
    }
    return `// ${topicTitle}: ${subtopics}\ndb.courses.find({ isPublished: true });`;
  }

  // ---------------- 7. PYTHON ----------------
  if (c === "python") {
    if (t.includes("variables")) {
      return `course_name = "Python"   # str\ntotal_topics = 13        # int\npass_rate = 80.0         # float\nis_published = True      # bool`;
    }
    if (t.includes("conditional")) {
      return `score = 88\nif score >= 80:\n    print("Passed!")\nelif score >= 50:\n    print("Retake Quiz")\nelse:\n    print("Review Lesson")`;
    }
    if (t.includes("loops")) {
      return `for i in range(1, 6):\n    if i == 3:\n        continue\n    print("Topic", i)`;
    }
    if (t.includes("functions")) {
      return `def calculate_percentage(score: int, total: int) -> float:\n    return (score / total) * 100\n\nsquare = lambda x: x * x`;
    }
    if (t.includes("data structures")) {
      return `topics = ["Intro", "Loops"]           # List\ncoords = (10, 20)                     # Tuple\nunique_tags = {"py", "ai"}            # Set\nstudent = {"name": "Aarav", "score": 95} # Dict`;
    }
    if (t.includes("oop")) {
      return `class Course:\n    def __init__(self, title: str):\n        self.title = title\n    def info(self) -> str:\n        return f"Course: {self.title}"`;
    }
    if (t.includes("file handling")) {
      return `with open("notes.txt", "w") as f:\n    f.write("VINIX Python Notes\\n")\nwith open("notes.txt", "r") as f:\n    print(f.read())`;
    }
    if (t.includes("exception")) {
      return `try:\n    result = 100 / int(user_input)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")\nfinally:\n    print("Done")`;
    }
    return `# ${topicTitle}: ${subtopics}\nprint("Mastering ${topicTitle} in Python")`;
  }

  // ---------------- 8. JAVA ----------------
  if (c === "java") {
    if (t.includes("introduction") || t.includes("environment")) {
      return `public class HelloVinix {\n    public static void main(String[] args) {\n        System.out.println("Welcome to Java at VINIX!");\n    }\n}`;
    }
    if (t.includes("oop") || t.includes("inheritance") || t.includes("abstraction")) {
      return `interface Enrollable { void enroll(); }\nclass Course implements Enrollable {\n    private String title;\n    public Course(String title) { this.title = title; }\n    public void enroll() { System.out.println("Enrolled: " + title); }\n}`;
    }
    if (t.includes("collections")) {
      return `import java.util.*;\nList<String> list = new ArrayList<>(List.of("Java", "Python"));\nMap<String, Integer> scores = new HashMap<>();\nscores.put("Java", 95);`;
    }
    return `// ${topicTitle}: ${subtopics}\npublic class TopicDemo {\n    public static void main(String[] args) {\n        System.out.println("${topicTitle}");\n    }\n}`;
  }

  // ---------------- 9. C PROGRAMMING ----------------
  if (c === "c programming") {
    if (t.includes("pointers")) {
      return `#include <stdio.h>\nint main(void) {\n    int x = 42;\n    int *ptr = &x;\n    printf("Value: %d, Address: %p\\n", *ptr, (void*)ptr);\n    return 0;\n}`;
    }
    if (t.includes("structures")) {
      return `struct Student {\n    char name[50];\n    int marks;\n};\nstruct Student s = {"Aarav", 92};`;
    }
    return `/* ${topicTitle}: ${subtopics} */\n#include <stdio.h>\nint main(void) {\n    printf("C Lab: %s\\n", "${topicTitle}");\n    return 0;\n}`;
  }

  // ---------------- 10. C++ PROGRAMMING ----------------
  if (c === "c++ programming") {
    if (t.includes("stl")) {
      return `#include <iostream>\n#include <vector>\n#include <map>\nint main() {\n    std::vector<int> v = {10, 20, 30};\n    std::map<std::string, int> m = {{"C++", 95}};\n    std::cout << v.size() << " " << m["C++"] << std::endl;\n}`;
    }
    if (t.includes("oop") || t.includes("inheritance") || t.includes("polymorphism")) {
      return `class Course {\npublic:\n    virtual void start() { std::cout << "Starting Course\\n"; }\n};`;
    }
    return `// ${topicTitle}: ${subtopics}\n#include <iostream>\nint main() {\n    std::cout << "${topicTitle}" << std::endl;\n    return 0;\n}`;
  }

  // ---------------- 11. NODE.JS ----------------
  if (c === "node.js") {
    if (t.includes("file system") || t.includes("core modules")) {
      return `import fs from "node:fs/promises";\nimport path from "node:path";\nconst content = await fs.readFile(path.join(process.cwd(), "notes.txt"), "utf-8");\nconsole.log(content);`;
    }
    if (t.includes("http server")) {
      return `import http from "node:http";\nhttp.createServer((req, res) => {\n  res.writeHead(200, { "Content-Type": "application/json" });\n  res.end(JSON.stringify({ ok: true }));\n}).listen(3000);`;
    }
    return `// ${topicTitle}: ${subtopics}\nconsole.log("Node.js Topic:", "${topicTitle}");`;
  }

  // ---------------- 12. EXPRESS.JS ----------------
  if (c === "express.js") {
    if (t.includes("routing") || t.includes("server")) {
      return `import express from "express";\nconst app = express();\napp.use(express.json());\napp.get("/api/courses", (req, res) => res.json({ ok: true }));\napp.listen(4000);`;
    }
    if (t.includes("middleware") || t.includes("error")) {
      return `app.use((req, res, next) => {\n  console.log(req.method, req.url);\n  next();\n});\napp.use((err, req, res, next) => {\n  res.status(500).json({ error: err.message });\n});`;
    }
    return `// ${topicTitle}: ${subtopics}\nimport { Router } from "express";\nconst router = Router();\nrouter.get("/health", (_req, res) => res.json({ status: "ok" }));`;
  }

  // ---------------- 13. UI/UX DESIGN ----------------
  if (c === "ui/ux design") {
    return `/* ${topicTitle} (${subtopics}) */\n--spacing-unit: 8px;\n--touch-target-min: 44px;\n--wcag-contrast-aa: 4.5:1;\n--radius-card: 16px;\n--font-scale-h1: 3rem;`;
  }

  // ---------------- 14. ARTIFICIAL INTELLIGENCE (AI) ----------------
  if (t.includes("neural") || t.includes("deep learning")) {
    return `# ${topicTitle}: ${subtopics}\ndef activation_relu(z: float) -> float:\n    return max(0.0, z)\n\nweights = [0.4, 0.6]\ninputs = [1.0, 0.5]\noutput = activation_relu(sum(w * x for w, x in zip(weights, inputs)))`;
  }
  return `# ${topicTitle}: ${subtopics}\ndef ai_pipeline(query: str) -> dict:\n    return {"topic": "${topicTitle}", "query": query, "status": "processed"}`;
}
