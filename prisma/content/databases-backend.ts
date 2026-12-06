import type { RichTopicContent } from "./web-frontend";

export const DATABASES_BACKEND_CONTENT: Record<string, Record<string, RichTopicContent>> = {
  MongoDB: {
    "Introduction": {
      introduction:
        "MongoDB is the world's leading NoSQL document database, built to store JSON-like records (called BSON documents) flexibly without rigid pre-defined SQL tables. Instead of splitting an entity across multiple joined tables, MongoDB stores rich nested objects and arrays directly together for ultra-fast reads and horizontal scaling.",
      explanation:
        "Traditional relational databases require predefined schemas (ALTER TABLE to add a column), whereas MongoDB uses Collections of flexible Documents. Under the hood, MongoDB serializes JSON into BSON (Binary JSON), supporting native types like Date, ObjectId, Int32, Decimal128, and embedded arrays. This maps 1-to-1 to JavaScript/Python objects in Node.js and Express APIs, removing complex object-relational impedance mismatch.",
      concepts: [
        { term: "Document Database Model", detail: "Stores self-contained BSON documents instead of rigid fixed rows and columns." },
        { term: "JSON vs BSON", detail: "Developers write familiar JSON syntax; MongoDB stores BSON internally with ObjectId, Date, and numeric precision." },
        { term: "SQL vs NoSQL Mapping", detail: "SQL Table -> Collection, SQL Row -> Document, SQL Column -> Field, Primary Key -> _id." },
        { term: "Horizontal Scalability (Sharding)", detail: "Distributes massive collections cleanly across distributed server clusters and replica sets." },
      ],
      syntaxBlocks: [
        `// Sample MongoDB Document inside 'students' Collection\n{\n  "_id": ObjectId("65f1a9c28b4d12a0019c4e11"),\n  "name": "Aarav Sharma",\n  "email": "aarav@vinix.in",\n  "skills": ["HTML", "MongoDB", "Node.js"],\n  "address": { "city": "Bengaluru", "country": "India" },\n  "enrolledAt": ISODate("2026-06-01T10:00:00Z")\n}`,
        `// Quick Shell Inspection Commands (mongosh)\nshow dbs\nuse vinix_lms\nshow collections\ndb.students.countDocuments()`,
      ],
      examples:
        "Example 1 — Embedded Array Instead of Extra Join Table:\n{ name: 'Priya', enrolledCourses: ['HTML', 'MongoDB', 'AI'] }\n// One single read returns the student AND all enrolled courses without JOIN queries.\n\nExample 2 — Schema Flexibility Across Records:\nDoc 1 can have `{ phone: '9876543210' }` while Doc 2 omits `phone` and stores `{ github: 'dev_raj' }` in the same collection.",
      practicalDemo:
        "Design a JSON document representing a VINIX student with nested profile fields, an array of completed topics, and a boolean verified flag.",
      realWorldUseCases:
        "Product catalogs with varying attributes, user activity feeds, IoT sensor logs, CMS articles, and MERN/MEAN full-stack apps.",
      summary:
        "MongoDB stores JSON-like BSON documents inside collections, eliminating rigid schema migrations and heavy multi-table joins.",
    },
    "Environment Setup": {
      introduction:
        "To run MongoDB in development and production, developers pair MongoDB Community Server or MongoDB Atlas (managed cloud) with mongosh (CLI shell) and MongoDB Compass (visual GUI).",
      explanation:
        "MongoDB Atlas provides a free cloud cluster accessible over TLS via a mongodb+srv:// connection string, while local MongoDB listens on localhost:27017. Store connection strings safely in .env (MONGO_URI) — NEVER hardcode database passwords in source code pushed to GitHub. In Node.js/Express apps, the official mongodb driver or Mongoose ODM maintains a reusable connection pool across incoming HTTP requests.",
      concepts: [
        { term: "MongoDB Atlas Cloud", detail: "Managed cloud clusters offering automated backups, replica sets, and mongodb+srv:// URI strings." },
        { term: "mongosh & MongoDB Compass", detail: "mongosh executes fast CLI queries; Compass visualizes schemas, indexes, and aggregation pipelines." },
        { term: "Default Port 27017 & .env Secrets", detail: "Local mongod runs on 27017; keep Atlas credentials strictly inside .env files." },
        { term: "Connection Pooling", detail: "Open one shared client/Mongoose connection at server startup instead of reconnecting per API call." },
      ],
      syntaxBlocks: [
        `# Connecting via mongosh CLI (Local & Atlas Cloud)\nmongosh "mongodb://localhost:27017/vinix_lms"\nmongosh "mongodb+srv://vinix_user:<password>@cluster0.abcde.mongodb.net/vinix_lms"`,
        `// Node.js Mongoose Connection Setup (.env: MONGO_URI=...)\nimport mongoose from "mongoose";\n\nexport async function connectMongo() {\n  try {\n    await mongoose.connect(process.env.MONGO_URI);\n    console.log("MongoDB connected:", mongoose.connection.host);\n  } catch (err) {\n    console.error("MongoDB connection failed:", err.message);\n    process.exit(1);\n  }\n}`,
      ],
      examples:
        "Example 1 — Checking Connection Health:\nmongosh -> run `db.runCommand({ ping: 1 })` -> Output: `{ ok: 1 }` confirms the database server is reachable.\n\nExample 2 — Atlas IP Whitelist Fix:\nIf connection times out with MongoServerSelectionError, verify Network Access whitelist in Atlas allows your server IP.",
      practicalDemo:
        "Write a Node.js async connectMongo() helper reading process.env.MONGO_URI with try/catch error logging and process.exit(1) on failure.",
      realWorldUseCases:
        "Connecting Express APIs to MongoDB Atlas, local containerized development with Docker, and inspecting staging data in Compass.",
      summary:
        "Pair Atlas or local mongod with mongosh/Compass, keep URIs in .env, and initialize a single shared DB connection on app startup.",
    },
    "Database": {
      introduction:
        "A MongoDB server can host dozens of isolated logical databases — such as development, staging, ecommerce, and analytics — each owning its own collections, users, and permissions.",
      explanation:
        "In MongoDB, databases are created LAZILY: typing `use student_portal` switches context immediately without allocating disk space until you insert the very first document into a collection inside it! Avoid naming databases with spaces, slashes, dots, or uppercase ambiguity (prefer lowercase snake_case like vinix_lms). Dropping a database removes all collections and indexes permanently, so guard drop commands carefully.",
      concepts: [
        { term: "Lazy Database Creation", detail: "use new_db switches context right away, but MongoDB persists it only after inserting at least one document." },
        { term: "show dbs & db Inspection", detail: "show dbs lists non-empty databases and disk sizes; db prints the active database name." },
        { term: "db.stats() Metrics", detail: "Inspects collection count, stored dataSize, indexSize, and average object size." },
        { term: "db.dropDatabase()", detail: "Permanently deletes the active database and every collection inside it." },
      ],
      syntaxBlocks: [
        `// Switching, Inspecting & Lazily Creating Databases in mongosh\nshow dbs\nuse vinix_portal\ndb                  // Prints "vinix_portal"\ndb.stats()          // Shows storage metrics\n\n// Database appears in 'show dbs' right after first insert:\ndb.courses.insertOne({ title: "MongoDB", topics: 12 });\nshow dbs`,
        `// Checking Version & Dropping Test Database Safely\ndb.version()\nuse temp_sandbox_db\ndb.dropDatabase()   // Permanently deletes temp_sandbox_db`,
      ],
      examples:
        "Example 1 — Why Empty DB Is Missing From `show dbs`:\n`use test_shop` -> `show dbs` does NOT list test_shop yet -> run `db.items.insertOne({ sku: 'A1' })` -> `show dbs` now displays `test_shop`!\n\nExample 2 — Environment Separation:\nUse `vinix_dev` locally and `vinix_prod` on cloud servers so test deletes never affect real student data.",
      practicalDemo:
        "Write the mongosh commands to switch to a new database `academy_db`, check `db.stats()`, insert one document so it persists, and list `show dbs`.",
      realWorldUseCases:
        "Multi-tenant SaaS separation, isolated dev/staging/prod environments, and auditing storage usage per application.",
      summary:
        "Databases isolate project data logically and materialize automatically on first document insert.",
    },
    "Collections": {
      introduction:
        "Collections group related MongoDB documents together — playing the role of tables in SQL (e.g., users, courses, orders) — while letting you optionally enforce validation schemas and capped size limits.",
      explanation:
        "Like databases, collections materialize automatically upon the first insertOne(). However, db.createCollection() allows advanced setup such as JSON Schema validation ($jsonSchema) to reject malformed records at the database layer, or Capped Collections (`capped: true, size: ...`) for ultra-fast fixed-size rolling logs where oldest entries overwrite automatically.",
      concepts: [
        { term: "Implicit vs Explicit Creation", detail: "db.logs.insertOne(...) auto-creates the collection; createCollection() configures validation or caps." },
        { term: "$jsonSchema Validation", detail: "Enforce required fields and BSON types (string, int) right inside MongoDB without rigid SQL migrations." },
        { term: "Capped Collections", detail: "Fixed-byte circular buffers that preserve insertion order and auto-evict oldest logs cleanly." },
        { term: "Renaming & Dropping", detail: "collection.renameCollection('new_name') and collection.drop() manage collection lifecycle." },
      ],
      syntaxBlocks: [
        `// Creating Collection with Strict JSON Schema Validation\ndb.createCollection("students", {\n  validator: {\n    $jsonSchema: {\n      bsonType: "object",\n      required: ["name", "email"],\n      properties: {\n        name: { bsonType: "string" },\n        email: { bsonType: "string" },\n        age: { bsonType: "int", minimum: 14 }\n      }\n    }\n  }\n});`,
        `// Managing Existing Collections & Capped Logs\nshow collections\ndb.createCollection("api_logs", { capped: true, size: 1048576, max: 5000 });\ndb.old_users.renameCollection("archived_users");\ndb.temp_data.drop();`,
      ],
      examples:
        "Example 1 — Schema Validation Rejection:\ndb.students.insertOne({ name: 'Riya' }) // Missing 'email' -> MongoError: Document failed validation!\n\nExample 2 — Capped Log Buffer:\nSetting `max: 5000` guarantees `api_logs` never fills up server disk space — document #5001 overwrites document #1 automatically.",
      practicalDemo:
        "Write a db.createCollection('courses', ...) command enforcing required fields `title` (string) and `topics` (int >= 1) via $jsonSchema.",
      realWorldUseCases:
        "Enforcing core integrity in users/payments collections, rolling telemetry logs, and cleaning legacy collections.",
      summary:
        "Collections organize documents logically and support optional $jsonSchema validation or capped log buffers.",
    },
    "Documents": {
      introduction:
        "Documents are the fundamental unit of data in MongoDB: ordered key-value pairs stored in BSON format that naturally represent complex nested structures in a single record.",
      explanation:
        "Every document MUST contain a unique `_id` field (automatically generated as a 12-byte ObjectId containing timestamp + machine + counter if omitted). Maximum single document size is 16 MB — encouraging clean design where bounded sub-items (like user address or a few tags) live embedded inside the document, while unbounded growing logs (like 500,000 comments) live in a separate referenced collection.",
      concepts: [
        { term: "Mandatory Primary Key (_id)", detail: "Immutable unique identifier per document; ObjectId encodes creation timestamp in its first 4 bytes." },
        { term: "BSON Data Types", detail: "Supports String, Number (Int32/Double/Decimal128), Boolean, Array, Embedded Object, Date, and ObjectId." },
        { term: "Dot Notation for Nested Fields", detail: "Query or update nested keys cleanly using quotes: { 'address.city': 'Chennai' }." },
        { term: "16 MB Limit & Data Modeling", detail: "Embed small bounded sub-objects together; move unbounded huge lists to their own collection." },
      ],
      syntaxBlocks: [
        `// Rich Embedded Document Structure\nconst courseDoc = {\n  title: "SQL",\n  slug: "sql",\n  instructor: {\n    name: "Dr. Karthik",\n    verified: true\n  },\n  tags: ["database", "relational", "queries"],\n  price: NumberDecimal("0.00"),\n  createdAt: new Date()\n};`,
        `// Querying Nested Objects & Extracting Timestamp from ObjectId\ndb.courses.find({ "instructor.name": "Dr. Karthik" });\ndb.courses.find({ tags: "database" }); // Matches any document whose tags array includes "database"\n\nconst id = ObjectId();\nid.getTimestamp(); // Extracts exact creation Date!`,
      ],
      examples:
        "Example 1 — When to Embed vs Reference:\nOrder shipping address -> EMBED directly in Order doc (1-to-1, never grows).\n100,000 product reviews -> SEPARATE collection referencing `productId` (avoids hitting 16 MB limit!).\n\nExample 2 — Dot Notation Requirement:\n`db.users.find({ address.city: 'Delhi' })` is a syntax error -> MUST quote as `{ 'address.city': 'Delhi' }`.",
      practicalDemo:
        "Create a student enrollment document with an embedded `contact` object, an array of `scores`, a `new Date()` timestamp, and a dot-notation query.",
      realWorldUseCases:
        "Self-contained user profiles, e-commerce order snapshots (preserving price at purchase time), and dynamic CMS pages.",
      summary:
        "Use embedded documents for fast 1-query reads, ObjectId for unique IDs, and dot notation for nested queries.",
    },
    "CRUD Operations": {
      introduction:
        "CRUD (Create, Read, Update, Delete) operations form 90% of daily database interaction in every backend service.",
      explanation:
        "Create uses insertOne() or bulk insertMany(). Read uses find(filter) (returns a cursor) or findOne(filter). Update uses updateOne() / updateMany() paired with atomic update operators ($set, $inc, $push, $pull) — WARNING: passing a plain object without $set in legacy APIs or replaceOne() overwrites the whole document! Delete uses deleteOne() / deleteMany(). Always double-check filter criteria on updateMany/deleteMany (an empty `{}` filter matches EVERY document in the collection).",
      concepts: [
        { term: "insertOne & insertMany", detail: "insertOne adds 1 doc returning insertedId; insertMany adds an array in a single batch." },
        { term: "findOne vs find Cursor", detail: "findOne returns the first matching document or null; find returns an iterable cursor." },
        { term: "Atomic Update Operators", detail: "$set updates specific fields safely; $inc adds numbers atomically; $push/$pull modify arrays." },
        { term: "deleteOne & deleteMany Safety", detail: "Always pass a specific filter; deleteMany({}) wipes an entire collection!" },
      ],
      syntaxBlocks: [
        `// CREATE & READ\ndb.students.insertOne({ name: "Diya", course: "HTML", progress: 0 });\ndb.students.insertMany([\n  { name: "Kabir", course: "CSS", progress: 20 },\n  { name: "Neha", course: "Python", progress: 80 }\n]);\n\nconst pyStudent = db.students.findOne({ course: "Python" });\nconst allStudents = db.students.find({ progress: { $gte: 20 } }).toArray();`,
        `// UPDATE ($set, $inc, $push) & DELETE\ndb.students.updateOne(\n  { name: "Diya" },\n  {\n    $set: { course: "JavaScript", updatedAt: new Date() },\n    $inc: { progress: 15 },\n    $push: { completedTopics: "Variables" }\n  }\n);\n\n// Upsert: update if found, insert if missing\ndb.settings.updateOne({ key: "theme" }, { $set: { value: "light" } }, { upsert: true });\n\ndb.students.deleteOne({ name: "Kabir" });`,
      ],
      examples:
        "Example 1 — Atomic Counter Increment Without Race Conditions:\ndb.courses.updateOne({ slug: 'html' }, { $inc: { enrolledCount: 1 } });\n// Even if 100 students enroll simultaneously, MongoDB guarantees exact +100 with zero lost counts!\n\nExample 2 — Adding Only Unique Tag with $addToSet:\ndb.students.updateOne({ name: 'Diya' }, { $addToSet: { badges: 'Fast Learner' } }); // Avoids duplicates!",
      practicalDemo:
        "Write all 4 CRUD commands on a `tasks` collection: insertMany (2 tasks), find pending tasks, updateOne using $set + $inc, and deleteOne.",
      realWorldUseCases:
        "Student registration, tracking lesson completion counters, updating user profiles, and removing expired tokens.",
      summary:
        "Use insertMany for batch inserts, atomic operators ($set, $inc, $push) for safe partial updates, and explicit filters on deletes.",
    },
    "Query Operators": {
      introduction:
        "Real applications rarely query only exact equality — dashboards need ranges (score >= 80), membership ($in), combined conditions ($and/$or), pattern matching ($regex), and array checks.",
      explanation:
        "MongoDB prefixes query operators with `$`. Comparison operators ($gt, $gte, $lt, $lte, $ne, $in, $nin) filter numbers and dates cleanly. Logical operators combine predicates ($or, $and, $not). Element operators test field presence ($exists: true) or BSON type ($type). Array operators ($all, $elemMatch, $size) match complex arrays of objects — especially $elemMatch when two criteria must hold on the *same* embedded array item.",
      concepts: [
        { term: "Comparison ($gt, $gte, $lt, $in)", detail: "Filter ranges like { score: { $gte: 60, $lte: 100 } } or sets like { domain: { $in: ['HTML', 'CSS'] } }." },
        { term: "Logical ($or, $and, $not)", detail: "{ $or: [{ role: 'ADMIN' }, { active: true }] } matches either predicate." },
        { term: "Array Queries ($all, $elemMatch)", detail: "$elemMatch ensures both criteria match the SAME subdocument inside an array." },
        { term: "Element & Regex ($exists, $regex)", detail: "Find missing optional fields ({ phone: { $exists: false } }) or case-insensitive text search." },
      ],
      syntaxBlocks: [
        `// Range, Set Membership ($in) & Logical $or Queries\ndb.exams.find({\n  score: { $gte: 75, $lte: 100 },\n  course: { $in: ["Python", "SQL", "AI"] }\n});\n\ndb.users.find({\n  $or: [\n    { role: "ADMIN" },\n    { isVerified: true, score: { $gte: 90 } }\n  ]\n});`,
        `// Array Element Matching ($elemMatch), $exists & Case-Insensitive Regex\ndb.students.find({\n  quizzes: { $elemMatch: { topic: "Joins", score: { $gte: 4 } } },\n  certificateId: { $exists: true, $ne: null }\n});\n\ndb.courses.find({ title: { $regex: "script", $options: "i" } }); // Matches JavaScript`,
      ],
      examples:
        "Example 1 — Why $elemMatch Matters on Arrays of Objects:\nWithout $elemMatch, `{ 'quizzes.topic': 'Joins', 'quizzes.score': { $gte: 4 } }` matches a student who got 0 in Joins and 5 in SQL! `$elemMatch` fixes that bug.\n\nExample 2 — Finding Incomplete Profiles:\n`db.users.find({ phone: { $exists: false } })` returns users who haven't added a phone number yet.",
      practicalDemo:
        "Write MongoDB queries using $gte/$lte range filtering, $in for 3 domains, $or logic, and case-insensitive $regex search.",
      realWorldUseCases:
        "Course catalog filters, date-range admin reports, student grade threshold queries, and multi-condition search endpoints.",
      summary:
        "Operator queries ($gte, $in, $or, $elemMatch, $exists) turn MongoDB into a sharp filtering engine.",
    },
    "Projection and Sorting": {
      introduction:
        "Returning entire bulky documents over the network slows down APIs and leaks sensitive fields like passwordHash. Projection selects only needed fields while sorting and pagination control display order and speed.",
      explanation:
        "Pass a second object to find(filter, projection): use `1` to include fields (`{ name: 1, email: 1, _id: 0 }`) or `0` to exclude fields (`{ passwordHash: 0 }`). Except for `_id`, you cannot mix inclusion (`1`) and exclusion (`0`) in the same projection. Chain `.sort({ score: -1, name: 1 })` (1 = ascending, -1 = descending), `.skip(offset)`, and `.limit(pageSize)` for API pagination.",
      concepts: [
        { term: "Inclusion vs Exclusion Projection", detail: "{ title: 1, slug: 1, _id: 0 } returns only title & slug; { password: 0 } returns all except password." },
        { term: "Multi-Field Sorting", detail: ".sort({ progress: -1, createdAt: 1 }) breaks ties cleanly when two records share the same progress." },
        { term: "Offset Pagination (.skip & .limit)", detail: "Page N of size S uses .skip((N - 1) * S).limit(S) to load fast UI chunks." },
        { term: "Security First", detail: "Always exclude passwordHash and secret tokens from user query projections!" },
      ],
      syntaxBlocks: [
        `// Safe Field Projection (Hiding passwordHash & _id)\ndb.users.find(\n  { role: "STUDENT" },\n  { name: 1, email: 1, _id: 0 }\n);\n\n// Exclude sensitive field while keeping everything else\ndb.users.findOne({ email: "vishal@vinix.com" }, { passwordHash: 0 });`,
        `// Leaderboard Sorting & API Pagination (Page 2, 10 items per page)\nconst page = 2;\nconst pageSize = 10;\n\ndb.students.find({ isActive: true }, { name: 1, score: 1 })\n  .sort({ score: -1, name: 1 })\n  .skip((page - 1) * pageSize)\n  .limit(pageSize)\n  .toArray();`,
      ],
      examples:
        "Example 1 — Invalid Mixed Projection Error:\n`db.users.find({}, { name: 1, passwordHash: 0 })` throws an error! Pick EITHER inclusive `{ name: 1, email: 1 }` OR exclusive `{ passwordHash: 0 }` (only `_id: 0` may mix with `1`).\n\nExample 2 — Top 3 Scorers Query:\n`db.results.find().sort({ score: -1 }).limit(3)` returns exact Top 3 leaderboard rows cleanly.",
      practicalDemo:
        "Write a query fetching Page 3 (5 items per page) of active students, returning only `name` and `score` (no `_id`), sorted highest score first.",
      realWorldUseCases:
        "Password-safe user APIs, paginated admin tables, top-10 leaderboards, and lightweight mobile JSON payloads.",
      summary:
        "Use projections to cut payload size and hide secrets, and chain sort/skip/limit for fast paginated feeds.",
    },
    "Aggregation": {
      introduction:
        "When simple find() queries aren't enough — such as calculating average exam scores per course, total revenue per month, or unwinding nested arrays — MongoDB's Aggregation Pipeline transforms documents stage-by-stage.",
      explanation:
        "An aggregation pipeline passes documents sequentially through stages: `$match` (filter early just like find — always put $match FIRST so indexes speed it up!), `$unwind` (flatten array elements into separate rows), `$group` (group by `_id` key and compute `$sum`, `$avg`, `$min`, `$max`, `$count`), `$project` (reshape/rename output fields), and `$sort` / `$limit`. Each stage's output feeds straight into the next.",
      concepts: [
        { term: "Pipeline Stage Flow", detail: "Documents flow sequentially: [$match -> $group -> $sort -> $project -> $limit]." },
        { term: "Performance Rule: $match Early", detail: "Place $match and $sort at the very start of the pipeline to shrink dataset size and use indexes." },
        { term: "$group Accumulators", detail: "Group by a field (e.g. _id: '$course') and compute $sum, $avg, $max, or $push." },
        { term: "$unwind & $lookup", detail: "$unwind flattens array tags for per-tag counting; $lookup performs left outer joins across collections." },
      ],
      syntaxBlocks: [
        `// Course Analytics: Enrollment Count & Average Score per Domain\ndb.enrollments.aggregate([\n  { $match: { status: "COMPLETED" } },       // 1. Filter early\n  {\n    $group: {\n      _id: "$courseSlug",\n      totalStudents: { $sum: 1 },\n      avgScore: { $avg: "$finalScore" },\n      topScore: { $max: "$finalScore" }\n    }\n  },\n  { $sort: { totalStudents: -1 } },          // 2. Sort aggregated stats\n  { $project: { course: "$_id", _id: 0, totalStudents: 1, avgScore: { $round: ["$avgScore", 1] } } }\n]);`,
        `// Flattening Array Tags with $unwind to Count Most Popular Skills\ndb.courses.aggregate([\n  { $unwind: "$tags" },\n  { $group: { _id: "$tags", count: { $sum: 1 } } },\n  { $sort: { count: -1 } },\n  { $limit: 5 }\n]);`,
      ],
      examples:
        "Example 1 — Output of Course Analytics Pipeline:\n[\n  { course: 'python', totalStudents: 142, avgScore: 84.6 },\n  { course: 'html', totalStudents: 128, avgScore: 91.2 }\n]\n\nExample 2 — Total Platform Revenue Across Orders:\ndb.orders.aggregate([{ $match: { paid: true } }, { $group: { _id: null, revenue: { $sum: '$amount' } } }])",
      practicalDemo:
        "Write an aggregation pipeline on an `orders` collection filtering `status: 'PAID'`, grouping by `category` to compute total revenue and order count, and sorting highest revenue first.",
      realWorldUseCases:
        "Executive revenue dashboards, LMS completion reports, e-commerce facet counts, and social feed analytics.",
      summary:
        "Filter early with $match, summarize with $group accumulators, flatten arrays with $unwind, and format with $project.",
    },
    "Relationships": {
      introduction:
        "Real apps connect multiple entities: Users enroll in Courses, Courses contain Modules and Topics, and Topics belong to Lessons. MongoDB models relationships via either Embedding or Referencing.",
      explanation:
        "Embedded (denormalized) documents store child data inside the parent (1-to-1 or 1-to-few) so everything loads in one fast atomic read — e.g., user shipping address inside Order. Referenced (normalized) relationships store ObjectId foreign keys (`courseId: ObjectId(...)`) in a separate collection for 1-to-many (unbounded growth) or many-to-many (Students <-> Courses) data, then resolve them at query time with MongoDB `$lookup` or Mongoose `.populate()`.",
      concepts: [
        { term: "1-to-1 / 1-to-Few Embedding", detail: "Keep small bounded sub-objects inside one document for single-query speed and atomic writes." },
        { term: "1-to-Many Referencing", detail: "Store parent ObjectId in child documents (e.g., Topic holds courseId) to stay well below 16 MB." },
        { term: "Many-to-Many Junction Collection", detail: "Use an `enrollments` collection storing { userId, courseId, enrolledAt } cleanly." },
        { term: "$lookup & Mongoose .populate()", detail: "$lookup performs a server-side join inside aggregate(); Mongoose populate() resolves ObjectId refs in Node.js." },
      ],
      syntaxBlocks: [
        `// Join Students & Enrollments with $lookup\ndb.enrollments.aggregate([\n  {\n    $lookup: {\n      from: "courses",\n      localField: "courseId",\n      foreignField: "_id",\n      as: "courseDetails"\n    }\n  },\n  { $unwind: "$courseDetails" }\n]);`,
        `// Mongoose Referencing + .populate() in Node.js\nconst enrollmentSchema = new mongoose.Schema({\n  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },\n  course:  { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true }\n});\n\nconst list = await Enrollment.find({ student: userId }).populate("course", "title slug");`,
      ],
      examples:
        "Example 1 — Modeling Student-Course Enrollment (Many-to-Many):\nA student takes up to 14 courses, and each course has 5,000+ students. Embedding 5,000 students in a Course doc would bloat it -> create an `enrollments` collection with `{ userId, courseId, status }`!\n\nExample 2 — Order Snapshot Embedding:\nEmbed ordered `items: [{ title, priceAtOrder }]` inside Order so future catalog price edits never alter old invoices.",
      practicalDemo:
        "Design two MongoDB schemas demonstrating Embedding (User + address) and Referencing (Course + Enrollment) plus a $lookup pipeline joining them.",
      realWorldUseCases:
        "LMS enrollments, e-commerce order line items, multi-author blogs, and hospital patient/appointment records.",
      summary:
        "Embed data accessed together that stays small; reference unbounded or many-to-many entities and resolve them with $lookup or populate().",
    },
    "Advanced MongoDB": {
      introduction:
        "When collections grow to hundreds of thousands of documents, unindexed queries slow down to full collection scans. Indexing, Compound Indexes, TTL expiration, and Multi-Document ACID Transactions make MongoDB fast and enterprise-safe.",
      explanation:
        "Without an index, finding one email out of 1,000,000 students scans all 1,000,000 docs (COLLSCAN). A B-tree index on `{ email: 1 }` jumps straight to the matching record in O(log n) (IXSCAN) — check with `.explain('executionStats')`. Create TTL indexes (`expireAfterSeconds`) to auto-delete expired OTP codes or sessions, and wrap financial transfers inside `session.withTransaction()` for atomic all-or-nothing guarantees across multiple documents.",
      concepts: [
        { term: "Single & Compound Indexes", detail: "createIndex({ email: 1 }, { unique: true }) enforces uniqueness; compound { courseId: 1, score: -1 } speeds filtered sorts." },
        { term: "Query Profiling (.explain())", detail: "Verify queries show IXSCAN (indexed) instead of slow full-collection COLLSCAN." },
        { term: "TTL (Time-To-Live) Indexes", detail: "Auto-purge expired OTP/session documents cleanly via { createdAt: 1 }, { expireAfterSeconds: 600 }." },
        { term: "ACID Transactions", detail: "Replica-set sessions guarantee multi-document updates (debit + credit) succeed together or roll back cleanly." },
      ],
      syntaxBlocks: [
        `// Unique Index, Compound Index, TTL Auto-Expiry & .explain()\ndb.users.createIndex({ email: 1 }, { unique: true });\ndb.enrollments.createIndex({ courseId: 1, createdAt: -1 });\n\n// Auto-delete OTP documents after 5 minutes (300 seconds)\ndb.otps.createIndex({ createdAt: 1 }, { expireAfterSeconds: 300 });\n\ndb.users.find({ email: "vishal@vinix.com" }).explain("executionStats");`,
        `// Multi-Document Atomic Transaction in Node.js Driver\nconst session = client.startSession();\ntry {\n  await session.withTransaction(async () => {\n    await wallets.updateOne({ userId: from }, { $inc: { balance: -500 } }, { session });\n    await wallets.updateOne({ userId: to },   { $inc: { balance: 500 } },  { session });\n  });\n} finally {\n  await session.endSession();\n}`,
      ],
      examples:
        "Example 1 — Reading .explain('executionStats'):\nBefore index: `totalDocsExamined: 500000`, stage: `COLLSCAN` (180ms).\nAfter `createIndex({ email: 1 })`: `totalDocsExamined: 1`, stage: `IXSCAN` (0ms)!\n\nExample 2 — Text Search Index:\n`db.courses.createIndex({ title: 'text', description: 'text' })` enables fast `$text: { $search: 'database query' }` searches.",
      practicalDemo:
        "Write commands to create a unique index on `email`, a compound index on `courseId` + `score`, and a 15-minute TTL index on `sessions.expiresAt`.",
      realWorldUseCases:
        "Sub-millisecond login lookups, self-expiring OTP/session stores, full-text product search, and atomic wallet/inventory updates.",
      summary:
        "Profile slow queries with .explain(), add targeted indexes (including TTL & unique), and wrap linked mutations in transactions.",
    },
    "Mini Project: Student Records Management": {
      introduction:
        "Apply database setup, schema-validated collections, CRUD queries, projections, unique indexes, and aggregation pipelines to build a complete MongoDB Student Records Management backend dataset.",
      explanation:
        "A real Student Records system stores student profiles (unique email index, embedded contact info), tracks course enrollments & quiz marks in indexed collections, queries top performers cleanly with projections (excluding private fields), and aggregates department-wise pass rates via pipelines.",
      concepts: [
        { term: "Validated Schema + Unique Email", detail: "Prevent duplicate registrations and enforce required fields at the DB layer." },
        { term: "Safe Projections & Pagination", detail: "Serve paginated student directories without leaking internal flags." },
        { term: "Course-Wise Aggregation Report", detail: "Compute enrolled count, average percentage, and top scorer per course." },
        { term: "Atomic Score Updates", detail: "Update exam scores and push earned badges safely in one updateOne call." },
      ],
      syntaxBlocks: [
        `// Complete Student Records Management Script (mongosh)\nuse vinix_student_records;\n\ndb.students.createIndex({ email: 1 }, { unique: true });\n\ndb.students.insertMany([\n  { name: "Ananya", email: "ananya@vinix.in", domain: "MongoDB", score: 94, active: true },\n  { name: "Rohan",  email: "rohan@vinix.in",  domain: "SQL",     score: 81, active: true },\n  { name: "Meera",  email: "meera@vinix.in",  domain: "MongoDB", score: 88, active: true }\n]);\n\n// Domain Summary Report via Aggregation\ndb.students.aggregate([\n  { $match: { active: true } },\n  { $group: { _id: "$domain", count: { $sum: 1 }, avgScore: { $avg: "$score" } } },\n  { $sort: { avgScore: -1 } }\n]);`,
      ],
      examples:
        "Example 1 — Complete Query & Report Flow:\nInserts 3 students -> enforces unique email index -> updates score atomically with `$set` -> aggregates average score `{ _id: 'MongoDB', count: 2, avgScore: 91 }`.",
      practicalDemo:
        "Write and submit the complete MongoDB Student Records workflow: index creation, batch insert, filtered projection query, $set update, and domain-wise aggregation pipeline.",
      realWorldUseCases:
        "University SIS systems, EdTech LMS analytics dashboards, coaching center attendance & grade trackers.",
      summary:
        "You can now model, query, index, and aggregate MongoDB data cleanly for full-stack JavaScript & Python applications.",
    },
  },

  SQL: {
    "Introduction": {
      introduction:
        "SQL (Structured Query Language) is the universal language for creating, querying, updating, and analyzing data in Relational Database Management Systems (RDBMS) like PostgreSQL, MySQL, SQL Server, and SQLite.",
      explanation:
        "Relational databases organize data into structured Tables (relations) made of Rows (records) and strictly typed Columns (fields). Every table defines a Primary Key (unique non-null identifier like `id`) and links to related tables using Foreign Keys (`course_id`), guaranteeing ACID transactions (Atomicity, Consistency, Isolation, Durability) so banking balances, enrollments, and certificates never corrupt.",
      concepts: [
        { term: "Tables, Rows & Typed Columns", detail: "Every column enforces a strict type (INTEGER, VARCHAR, BOOLEAN, TIMESTAMP) before storing data." },
        { term: "Primary Key & Foreign Key", detail: "Primary Key uniquely identifies each row; Foreign Key enforces valid links to another table." },
        { term: "Four SQL Sub-Languages", detail: "DDL (CREATE/ALTER/DROP), DML (INSERT/UPDATE/DELETE), DQL (SELECT), and DCL/TCL (GRANT/COMMIT)." },
        { term: "ACID Guarantees", detail: "Ensures multi-step operations commit completely or roll back cleanly on failure." },
      ],
      syntaxBlocks: [
        `-- Classic Relational Query Across Students & Enrollments\nSELECT s.name, s.email, c.title AS course_name\nFROM students s\nJOIN enrollments e ON e.student_id = s.id\nJOIN courses c ON c.id = e.course_id\nWHERE s.is_active = TRUE\nORDER BY s.name ASC;`,
        `-- Inspecting Version & Tables in PostgreSQL / MySQL\nSELECT version();\n-- PostgreSQL: \\dt   |   MySQL: SHOW TABLES;`,
      ],
      examples:
        "Example 1 — Relational Table Layout:\nTable `courses` (id=1, title='SQL') <-> Table `enrollments` (student_id=10, course_id=1) <-> Table `students` (id=10, name='Kiran').\nNo duplicate course title needs to be stored inside every student row!\n\nExample 2 — Strict Type Safety:\nTrying to insert `'abc'` into an `INTEGER` column `score` fails immediately, protecting report math.",
      practicalDemo:
        "Identify the Primary Key, Foreign Key, and 3 data types you would assign for a `certificates` table linking students to completed courses.",
      realWorldUseCases:
        "Banking & fintech ledgers, VINIX PostgreSQL LMS storage, e-commerce inventory/orders, and business intelligence warehousing.",
      summary:
        "SQL enforces strict schemas, relational integrity via primary/foreign keys, and ACID reliability across nearly every industry.",
    },
    "Database Setup": {
      introduction:
        "Setting up a clean relational database environment involves installing PostgreSQL or MySQL locally (or connecting to a remote VPS/cloud instance), picking a GUI tool like pgAdmin/DBeaver, and organizing isolated schemas.",
      explanation:
        "PostgreSQL runs by default on port 5432 (`psql` CLI) and supports named schemas inside each database (default `public`), while MySQL runs on port 3306. Always connect over parameterized clients or ORMs (like Prisma) with connection strings stored in `.env` (`DATABASE_URL`), create a non-superuser application role with least privilege, and run `SELECT 1;` to confirm connectivity.",
      concepts: [
        { term: "PostgreSQL (5432) vs MySQL (3306)", detail: "Both execute ANSI SQL with minor dialect differences (SERIAL/IDENTITY vs AUTO_INCREMENT)." },
        { term: "psql CLI & GUI Clients", detail: "Use psql in terminals or pgAdmin/DBeaver/TablePlus to inspect tables, explain plans, and run SQL scripts." },
        { term: "DATABASE_URL & Least Privilege", detail: "Keep host, user, and password inside .env and grant apps only required table privileges." },
        { term: "Schemas & Health Checks", detail: "Namespaces (CREATE SCHEMA lms;) organize large apps; SELECT 1 verifies connection liveness." },
      ],
      syntaxBlocks: [
        `-- Creating a Dedicated Database & Switching Into It (PostgreSQL)\nCREATE DATABASE vinix_academy;\n-- In psql: \\c vinix_academy\n\n-- Creating an Application User with Password & Granting Access\nCREATE USER app_user WITH PASSWORD 'StrongPassword2026!';\nGRANT ALL PRIVILEGES ON DATABASE vinix_academy TO app_user;`,
        `-- Health Check & Inspecting Current Connection\nSELECT current_database(), current_user, NOW();`,
      ],
      examples:
        "Example 1 — Standard PostgreSQL Connection URL:\npostgresql://vinix_user:Pass2026@localhost:5432/vinix_academy?schema=public\n\nExample 2 — MySQL Equivalent Setup:\nCREATE DATABASE IF NOT EXISTS vinix_academy;\nUSE vinix_academy;\nSELECT DATABASE();",
      practicalDemo:
        "Write SQL commands to create database `vinix_lab`, check current database/timestamp, and list common PostgreSQL column types.",
      realWorldUseCases:
        "Provisioning Contabo/AWS RDS Postgres databases, seeding test databases, and securing production DB users.",
      summary:
        "Configure dedicated DBs, store credentials in .env, use least-privilege DB roles, and verify connections with SELECT queries.",
    },
    "DDL Commands": {
      introduction:
        "DDL (Data Definition Language) defines and modifies the structure of database objects — creating tables (`CREATE TABLE`), altering columns (`ALTER TABLE`), removing tables (`DROP TABLE`), and fast-clearing data (`TRUNCATE`).",
      explanation:
        "DDL changes the schema itself (often auto-committed depending on dialect). Choose accurate types upfront: INTEGER/BIGINT for IDs, VARCHAR(n) or TEXT for strings, NUMERIC(10,2) for exact money (never FLOAT for currency due to rounding!), BOOLEAN for flags, and TIMESTAMPTZ for timezone-safe dates. Use TRUNCATE TABLE when wiping millions of rows quickly instead of row-by-row DELETE, and remember DROP deletes both data AND structure.",
      concepts: [
        { term: "CREATE TABLE & Column Types", detail: "Define exact types: SERIAL/INT PRIMARY KEY, VARCHAR(120), NUMERIC(10,2), TIMESTAMPTZ." },
        { term: "ALTER TABLE Modifications", detail: "ADD COLUMN, RENAME COLUMN, or ALTER COLUMN TYPE evolves live tables safely." },
        { term: "TRUNCATE vs DELETE vs DROP", detail: "DELETE removes matching rows (logged, rollbackable); TRUNCATE empties all rows fast; DROP destroys the table." },
        { term: "IF EXISTS / IF NOT EXISTS Guards", detail: "Prevents migration scripts from crashing when re-run idempotently." },
      ],
      syntaxBlocks: [
        `-- CREATE TABLE with Accurate Types & Defaults\nCREATE TABLE IF NOT EXISTS courses (\n  id SERIAL PRIMARY KEY,\n  title VARCHAR(120) NOT NULL,\n  slug VARCHAR(120) UNIQUE NOT NULL,\n  fee NUMERIC(10, 2) DEFAULT 0.00,\n  is_published BOOLEAN DEFAULT TRUE,\n  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP\n);`,
        `-- Evolving Tables with ALTER, TRUNCATE & DROP\nALTER TABLE courses ADD COLUMN duration_hours INTEGER DEFAULT 20;\nALTER TABLE courses RENAME COLUMN fee TO price;\n\nTRUNCATE TABLE temp_logs;      -- Empties all rows quickly, keeps structure\nDROP TABLE IF EXISTS legacy_cache; -- Removes table completely`,
      ],
      examples:
        "Example 1 — Why NUMERIC(10,2) Over FLOAT for Prices:\nIn floating point, `0.1 + 0.2 = 0.30000000000000004`! `NUMERIC(10, 2)` stores exact decimal paise/cents (`499.99`).\n\nExample 2 — Adding NOT NULL Column Safely:\n`ALTER TABLE users ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'STUDENT';` fills existing rows automatically without error.",
      practicalDemo:
        "Write DDL statements to create a `students` table, alter it to add a `phone` column, and safely write an idempotent `DROP TABLE IF EXISTS`.",
      realWorldUseCases:
        "Database migrations (Prisma/Flyway), creating reporting staging tables, and evolving production schemas cleanly.",
      summary:
        "Use DDL carefully with exact types (NUMERIC for money), IF EXISTS guards, and ALTER defaults when modifying tables.",
    },
    "DML Commands": {
      introduction:
        "DML (Data Manipulation Language) inserts new rows (`INSERT`), modifies existing rows (`UPDATE`), and removes unwanted rows (`DELETE`), often wrapped inside safe transactions (`BEGIN` / `COMMIT` / `ROLLBACK`).",
      explanation:
        "Always list explicit column names in `INSERT INTO table (col1, col2) VALUES (...)` so future column additions never break your inserts! Batch multiple rows in one INSERT for high throughput. On `UPDATE` and `DELETE`, NEVER run them without checking your `WHERE` clause (a missing WHERE overwrites or deletes every single row in the table!). Wrap critical changes in `BEGIN; ... COMMIT;` and run `ROLLBACK;` if the affected row count looks wrong.",
      concepts: [
        { term: "Single & Multi-Row INSERT", detail: "Explicit column lists + multiple VALUES tuples insert batches cleanly; RETURNING id returns generated keys." },
        { term: "Targeted UPDATE ... WHERE", detail: "Always specify WHERE id = ... (or unique key) so only intended rows change." },
        { term: "Safe DELETE ... WHERE", detail: "Preview affected rows with SELECT * FROM ... WHERE first before executing DELETE." },
        { term: "Transactions (BEGIN/COMMIT/ROLLBACK)", detail: "Test risky updates inside a transaction and COMMIT only after verifying results." },
      ],
      syntaxBlocks: [
        `-- Multi-Row INSERT with RETURNING (PostgreSQL)\nINSERT INTO students (name, email, domain)\nVALUES\n  ('Arjun Nair', 'arjun@vinix.in', 'SQL'),\n  ('Sneha Rao',  'sneha@vinix.in', 'Python')\nRETURNING id, name;`,
        `-- Transaction-Protected UPDATE and DELETE\nBEGIN;\n\nUPDATE students\nSET domain = 'Node.js'\nWHERE email = 'arjun@vinix.in';\n\nDELETE FROM students\nWHERE is_active = FALSE AND last_login < '2024-01-01';\n\nCOMMIT; -- Use ROLLBACK; if anything looks wrong!`,
      ],
      examples:
        "Example 1 — Upsert (Insert or Update on Conflict in PostgreSQL):\nINSERT INTO enrollments (student_id, course_id, progress)\nVALUES (1, 6, 10)\nON CONFLICT (student_id, course_id)\nDO UPDATE SET progress = EXCLUDED.progress;\n\nExample 2 — Safety Preview Before Delete:\nRun `SELECT COUNT(*) FROM orders WHERE status = 'CANCELLED';` BEFORE replacing `SELECT COUNT(*)` with `DELETE`!",
      practicalDemo:
        "Write a multi-row INSERT into a `products` table, an UPDATE raising prices by 10% for one category inside a BEGIN/COMMIT transaction, and a filtered DELETE.",
      realWorldUseCases:
        "User signup inserts, grade updates, soft/hard record cleanup, and atomic payment transaction ledgers.",
      summary:
        "Always list columns in INSERT, guard every UPDATE/DELETE with a verified WHERE clause, and wrap critical edits in transactions.",
    },
    "DQL Commands": {
      introduction:
        "DQL (Data Query Language) centers around `SELECT` — the most powerful and frequently used SQL statement for fetching, filtering, deduplicating, sorting, and paginating table data.",
      explanation:
        "SQL writes clauses in the order `SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT`, yet the database logically executes them in this order: `FROM -> WHERE -> SELECT -> ORDER BY -> LIMIT`! Understanding logical execution order explains why an alias created in `SELECT score * 2 AS doubled` works in `ORDER BY doubled` (which runs after SELECT) but NOT in `WHERE doubled > 50` (which runs before SELECT). Use `SELECT DISTINCT` to remove duplicates and `LIMIT` / `OFFSET` for pagination.",
      concepts: [
        { term: "SELECT Specific Columns & Aliases", detail: "Avoid SELECT * in production APIs; fetch only required columns with readable AS aliases." },
        { term: "Logical Execution Order", detail: "FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT explains alias scope!" },
        { term: "DISTINCT Deduplication", detail: "SELECT DISTINCT domain FROM students returns each unique domain once." },
        { term: "ORDER BY & LIMIT/OFFSET", detail: "Sort ASC/DESC across multiple columns and paginate results with LIMIT 10 OFFSET 20." },
      ],
      syntaxBlocks: [
        `-- Filtering, Deduplicating & Sorting Student Results\nSELECT DISTINCT s.domain\nFROM students s\nORDER BY s.domain ASC;\n\nSELECT name, domain, score, (score * 100.0 / 100) AS percentage\nFROM students\nWHERE is_active = TRUE AND score >= 60\nORDER BY score DESC, name ASC;`,
        `-- Paginated API Query (Page 2, 10 Rows per Page)\nSELECT id, name, email, score\nFROM students\nORDER BY id ASC\nLIMIT 10 OFFSET 10;`,
      ],
      examples:
        "Example 1 — Alias Trap in WHERE vs ORDER BY:\nSELECT name, (price * 0.9) AS discounted FROM courses WHERE price * 0.9 < 500 ORDER BY discounted;\n-- Note: `WHERE discounted < 500` FAILS because WHERE runs BEFORE SELECT creates `discounted`!\n\nExample 2 — Null Ordering:\n`ORDER BY score DESC NULLS LAST` keeps students without exam scores at the bottom of leaderboards.",
      practicalDemo:
        "Write a SELECT query fetching `name`, `domain`, and `score` for active students scoring >= 70, sorted highest score first, limited to top 5.",
      realWorldUseCases:
        "REST API list endpoints, admin search grids, course filter dropdowns (SELECT DISTINCT), and top-scorer leaderboards.",
      summary:
        "Select explicit columns, filter early with WHERE, deduplicate with DISTINCT, and remember SQL's FROM->WHERE->SELECT execution order.",
    },
    "Operators": {
      introduction:
        "SQL operators refine `WHERE` clauses precisely — matching numeric ranges (`BETWEEN`), value lists (`IN`), wildcard text patterns (`LIKE` / `ILIKE`), Boolean logic (`AND`/`OR`/`NOT`), and missing values (`IS NULL`).",
      explanation:
        "A classic SQL pitfall is comparing NULL with `=`! In three-valued SQL logic (TRUE, FALSE, UNKNOWN), `phone = NULL` ALWAYS evaluates to UNKNOWN (never true!) — you MUST write `phone IS NULL` or `phone IS NOT NULL`. Also watch operator precedence: `AND` binds tighter than `OR`, so ALWAYS wrap `OR` branches inside parentheses `WHERE domain = 'SQL' AND (score >= 80 OR bonus = TRUE)`. Use `%` (any 0+ chars) and `_` (exactly 1 char) with `LIKE` (`ILIKE` in Postgres for case-insensitive matching).",
      concepts: [
        { term: "AND, OR & Parentheses Rule", detail: "Always parenthesize OR clauses combined with AND so filters don't leak unexpected rows." },
        { term: "BETWEEN & IN Ranges", detail: "score BETWEEN 60 AND 80 is inclusive on both ends; domain IN ('SQL', 'Python') simplifies long OR lists." },
        { term: "LIKE / ILIKE Wildcards (% and _)", detail: "'%data%' matches anywhere; 'S__' matches 3-letter words starting with S." },
        { term: "IS NULL / IS NOT NULL", detail: "Never write `= NULL` or `!= NULL` — SQL requires IS NULL / IS NOT NULL for null checks." },
      ],
      syntaxBlocks: [
        `-- Range, Set Membership & Parenthesized Logical Filters\nSELECT name, domain, score\nFROM students\nWHERE domain IN ('SQL', 'Python', 'MongoDB')\n  AND score BETWEEN 70 AND 100\n  AND (city = 'Chennai' OR is_remote = TRUE);`,
        `-- Pattern Matching (LIKE/ILIKE) & Correct NULL Handling\nSELECT name, email\nFROM students\nWHERE name ILIKE 'a%'         -- Starts with 'a' or 'A' (PostgreSQL)\n  AND phone IS NOT NULL       -- Correct! Never use phone != NULL\n  AND email NOT LIKE '%@spam.com';`,
      ],
      examples:
        "Example 1 — Missing Parentheses Bug:\n`WHERE active = TRUE AND city = 'Delhi' OR city = 'Mumbai'` returns INACTIVE Mumbai users because AND evaluates first!\nFix: `WHERE active = TRUE AND (city = 'Delhi' OR city = 'Mumbai')`.\n\nExample 2 — Safe NOT IN Trap:\nIf the list inside `NOT IN (...)` contains a NULL, `NOT IN` returns zero rows! Prefer `NOT EXISTS` or filter NULLs out.",
      practicalDemo:
        "Write a SELECT query using IN, BETWEEN, ILIKE '%script%', IS NOT NULL, and an AND+OR group wrapped in parentheses.",
      realWorldUseCases:
        "Multi-filter e-commerce search, fraud email checks, date-range billing queries, and finding incomplete user profiles.",
      summary:
        "Use IS NULL for missing values, parentheses around OR clauses, BETWEEN/IN for clean conditions, and LIKE/ILIKE for text patterns.",
    },
    "Functions": {
      introduction:
        "SQL includes two powerful function families: Scalar functions that transform individual row values (strings, dates, math, NULL fallbacks) and Aggregate functions (`COUNT`, `SUM`, `AVG`, `GROUP BY`, `HAVING`) that turn raw rows into business reports.",
      explanation:
        "Note the crucial difference between `WHERE` and `HAVING`: `WHERE` filters individual rows BEFORE grouping, whereas `HAVING` filters whole groups AFTER `GROUP BY` has computed aggregates like `COUNT(*) > 5`! Every non-aggregated column in `SELECT` MUST appear in `GROUP BY`. Also learn `COALESCE(discount, 0)` (returns first non-null value) and `CASE WHEN ... THEN ... ELSE ... END` to categorize rows cleanly inside queries.",
      concepts: [
        { term: "Scalar String & Math Helpers", detail: "UPPER(), LOWER(), TRIM(), LENGTH(), ROUND(avg, 2), and CONCAT() normalize values per row." },
        { term: "COALESCE & Date Functions", detail: "COALESCE(score, 0) safely swaps NULL; DATE_TRUNC('month', created_at) / EXTRACT(YEAR FROM ...) group by time." },
        { term: "Aggregates & GROUP BY", detail: "COUNT(*), COUNT(col) [skips NULLs], SUM(), AVG(), MIN(), MAX() collapse groups into summary rows." },
        { term: "WHERE vs HAVING Filter Timing", detail: "WHERE filters rows before GROUP BY; HAVING filters aggregated group totals (e.g., HAVING AVG(score) >= 75)." },
      ],
      syntaxBlocks: [
        `-- Scalar Formatting, COALESCE Fallback & Conditional CASE\nSELECT\n  UPPER(TRIM(name)) AS clean_name,\n  COALESCE(score, 0) AS safe_score,\n  CASE\n    WHEN score >= 90 THEN 'Distinction'\n    WHEN score >= 60 THEN 'Pass'\n    ELSE 'Retry'\n  END AS result_band\nFROM students;`,
        `-- Aggregate Reporting with GROUP BY + HAVING\nSELECT\n  domain,\n  COUNT(*) AS total_students,\n  ROUND(AVG(score), 1) AS avg_score,\n  MAX(score) AS top_score\nFROM students\nWHERE is_active = TRUE             -- Filters individual rows first\nGROUP BY domain\nHAVING COUNT(*) >= 3               -- Filters groups after aggregation\nORDER BY avg_score DESC;`,
      ],
      examples:
        "Example 1 — COUNT(*) vs COUNT(phone):\nIf 10 students exist and 3 have `phone = NULL`, `COUNT(*)` returns 10 while `COUNT(phone)` returns 7!\n\nExample 2 — Monthly Signup Report:\nSELECT DATE_TRUNC('month', created_at) AS month, COUNT(*) AS signups FROM users GROUP BY month ORDER BY month;",
      practicalDemo:
        "Write an aggregated SQL query calculating student count, rounded average score, and max score per domain for active students, showing only domains with average score >= 75.",
      realWorldUseCases:
        "Admin KPI metrics, monthly revenue charts, grade classification reports, and cleaning whitespace/casing in data pipelines.",
      summary:
        "Combine GROUP BY + HAVING for summary analytics, COALESCE for null safety, and CASE WHEN for conditional query columns.",
    },
    "Joins": {
      introduction:
        "Because relational databases normalize data into separate tables (Students, Courses, Enrollments), `JOIN` lets you stitch related tables back together dynamically at query time.",
      explanation:
        "`INNER JOIN` returns only rows that have matches in BOTH tables. `LEFT JOIN` returns ALL rows from the left table even when no match exists on the right (filling right-side columns with `NULL` — indispensable for finding 'students with 0 enrollments' via `WHERE e.id IS NULL`!). `RIGHT JOIN` mirrors `LEFT JOIN`, `FULL OUTER JOIN` keeps unmatched rows from both sides, and `SELF JOIN` joins a table to itself (e.g. Employee -> Manager).",
      concepts: [
        { term: "INNER JOIN", detail: "Intersection: returns only records with matching keys on both left and right tables." },
        { term: "LEFT JOIN (Preserve All Left Rows)", detail: "Keeps every row from the left table; unmatched right columns become NULL." },
        { term: "Finding Missing Relations (Anti-Join)", detail: "LEFT JOIN ... WHERE right.id IS NULL finds courses with zero students cleanly." },
        { term: "Multi-Table & Self Joins", detail: "Chain 3+ JOINs cleanly with short table aliases (s, e, c) or join a table to itself for hierarchies." },
      ],
      syntaxBlocks: [
        `-- Multi-Table INNER JOIN Across Students, Enrollments & Courses\nSELECT s.name AS student, c.title AS course, e.enrolled_at\nFROM enrollments e\nINNER JOIN students s ON s.id = e.student_id\nINNER JOIN courses  c ON c.id = e.course_id\nORDER BY e.enrolled_at DESC;`,
        `-- LEFT JOIN: List Every Course Even with 0 Enrollments\nSELECT c.title, COUNT(e.id) AS enrolled_count\nFROM courses c\nLEFT JOIN enrollments e ON e.course_id = c.id\nGROUP BY c.id, c.title\nORDER BY enrolled_count DESC;\n\n-- Self Join: Employees and Their Manager Names\nSELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON m.id = e.manager_id;`,
      ],
      examples:
        "Example 1 — Anti-Join (Unenrolled Students):\nSELECT s.name FROM students s LEFT JOIN enrollments e ON e.student_id = s.id WHERE e.id IS NULL;\n-- Returns only students who have never enrolled in any course!\n\nExample 2 — Careful With RIGHT Table Filters in LEFT JOIN:\nPutting `AND e.status = 'DONE'` inside `ON` keeps unmatched courses; putting `WHERE e.status = 'DONE'` turns a LEFT JOIN back into an INNER JOIN!",
      practicalDemo:
        "Write an INNER JOIN listing student enrollments with course titles, plus a LEFT JOIN counting total enrollments per course (including 0).",
      realWorldUseCases:
        "Order invoice line-item queries, LMS course progress tracking, org-chart trees, and orphan record detection.",
      summary:
        "Use INNER JOIN for strict matches, LEFT JOIN to keep unmatched parent rows (or count 0s), and clean table aliases.",
    },
    "Subqueries": {
      introduction:
        "A Subquery is a query nested inside another query — letting you compare rows against dynamic averages, filter by results from another table, or build clean multi-step pipelines using CTEs (`WITH`).",
      explanation:
        "Scalar subqueries return a single value (`WHERE score > (SELECT AVG(score) FROM students)`). Multi-row subqueries pair with `IN` or `EXISTS` — note `EXISTS` short-circuits immediately on the first match and handles NULLs safely, making it faster than `IN` on huge tables! For complex multi-step queries, prefer CTEs (`WITH top_students AS (...) SELECT ...`) which make nested subqueries readable top-to-bottom.",
      concepts: [
        { term: "Scalar Subquery (Single Value)", detail: "Compare against dynamically computed values like overall MAX(score) or AVG(fee)." },
        { term: "IN vs EXISTS Subquery", detail: "EXISTS stops scanning as soon as 1 match is found and avoids NULL pitfalls of NOT IN." },
        { term: "Correlated Subquery", detail: "Inner query references an outer row alias (e.g., average score within THAT student's domain)." },
        { term: "CTE (WITH ... AS)", detail: "Named temporary result set making complex multi-stage SQL clean and self-documenting." },
      ],
      syntaxBlocks: [
        `-- Scalar & Correlated Subqueries\n-- 1. Students scoring strictly above platform average\nSELECT name, score\nFROM students\nWHERE score > (SELECT AVG(score) FROM students);\n\n-- 2. Correlated: Students scoring above THEIR OWN domain's average\nSELECT s1.name, s1.domain, s1.score\nFROM students s1\nWHERE s1.score > (\n  SELECT AVG(s2.score) FROM students s2 WHERE s2.domain = s1.domain\n);`,
        `-- Clean Readable CTE (WITH) & EXISTS Check\nWITH high_scorers AS (\n  SELECT student_id, COUNT(*) AS passed_exams\n  FROM exam_results\n  WHERE score >= 80\n  GROUP BY student_id\n)\nSELECT s.name, h.passed_exams\nFROM students s\nJOIN high_scorers h ON h.student_id = s.id;\n\n-- Safe EXISTS check for students with >=1 certificate\nSELECT name FROM students s\nWHERE EXISTS (SELECT 1 FROM certificates c WHERE c.student_id = s.id);`,
      ],
      examples:
        "Example 1 — Finding 2nd Highest Score Cleanly:\nSELECT MAX(score) AS second_highest FROM students WHERE score < (SELECT MAX(score) FROM students);\n\nExample 2 — Why CTE Beats Deep Nested Subqueries:\nReading `WITH step1 AS (...), step2 AS (...) SELECT ... FROM step2` reads naturally like code instead of 4 nested parentheses.",
      practicalDemo:
        "Write a scalar subquery finding courses priced above average, and refactor an enrollment summary query using a clean WITH CTE.",
      realWorldUseCases:
        "Above-average cohort reports, top-N per category filtering, safe anti-joins (NOT EXISTS), and multi-stage financial analytics.",
      summary:
        "Use EXISTS over IN for large presence checks, scalar subqueries for dynamic benchmarks, and CTEs (WITH) for crystal-clear logic.",
    },
    "Constraints": {
      introduction:
        "Database Constraints act as an unbreakable safety net inside the RDBMS itself — ensuring invalid emails, negative prices, duplicate enrollments, or broken student references are rejected even if application bugs slip through.",
      explanation:
        "Core constraints include `PRIMARY KEY` (unique + non-null row ID), `FOREIGN KEY ... REFERENCES` (referential integrity, optionally with `ON DELETE CASCADE` or `ON DELETE RESTRICT`), `UNIQUE` (no duplicates, such as email or composite `(student_id, course_id)`), `NOT NULL`, `CHECK (score BETWEEN 0 AND 100)`, and `DEFAULT`. Never rely solely on frontend validation for data integrity — enforce rules at the SQL constraint layer too.",
      concepts: [
        { term: "PRIMARY KEY & Composite Keys", detail: "Uniquely identifies rows; composite PRIMARY KEY(student_id, course_id) stops duplicate enrollments." },
        { term: "FOREIGN KEY & Cascade Rules", detail: "ON DELETE CASCADE removes dependent children cleanly; ON DELETE RESTRICT protects vital parent records." },
        { term: "UNIQUE & NOT NULL", detail: "Reject duplicate emails or empty required columns right at INSERT/UPDATE time." },
        { term: "CHECK & DEFAULT", detail: "CHECK (price >= 0) rejects bad numbers; DEFAULT sets automatic timestamps or initial flags." },
      ],
      syntaxBlocks: [
        `-- Enforcing Full Referential & Business Integrity via Constraints\nCREATE TABLE enrollments (\n  id SERIAL PRIMARY KEY,\n  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,\n  course_id  INTEGER NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,\n  score INTEGER DEFAULT 0 CHECK (score >= 0 AND score <= 100),\n  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),\n  CONSTRAINT uq_student_course UNIQUE (student_id, course_id)\n);`,
        `-- Adding & Dropping Named Constraints on Existing Tables\nALTER TABLE courses ADD CONSTRAINT chk_positive_topics CHECK (topics_count > 0);\nALTER TABLE courses DROP CONSTRAINT chk_positive_topics;`,
      ],
      examples:
        "Example 1 — Preventing Double Course Enrollment:\nAdding `UNIQUE (student_id, course_id)` guarantees two simultaneous clicks on 'Enroll' can NEVER insert duplicate enrollment rows!\n\nExample 2 — Cascade vs Restrict:\n`ON DELETE CASCADE` on `lesson_progress -> student` deletes progress cleanly if a student deletes their account; `ON DELETE RESTRICT` blocks deleting a Course that still has active paid enrollments.",
      practicalDemo:
        "Write a CREATE TABLE statement for `quiz_attempts` enforcing Primary Key, Foreign Key to students (ON DELETE CASCADE), CHECK (score BETWEEN 0 AND 5), and DEFAULT NOW().",
      realWorldUseCases:
        "Zero-duplicate registrations, non-negative wallet balances, race-condition-proof bookings, and clean parent-child deletion.",
      summary:
        "Database constraints guarantee clean, consistent data permanently regardless of which client, script, or API writes to the DB.",
    },
    "Advanced SQL": {
      introduction:
        "Beyond everyday joins and groups, senior engineers use B-Tree Indexes, Views, Window Functions (`ROW_NUMBER`, `RANK`, `SUM OVER`), and ACID Transactions to build instant rankings, running totals, and zero-corruption systems.",
      explanation:
        "Window functions calculate aggregates across related rows WITHOUT collapsing rows like `GROUP BY` does! For example, `RANK() OVER (PARTITION BY domain ORDER BY score DESC)` ranks every student *within* their course while keeping every student's individual row intact. Create Indexes (`CREATE INDEX idx_name ON table(col)`) on frequent WHERE/JOIN columns (check with `EXPLAIN ANALYZE`), save complex read queries as Views (`CREATE VIEW`), and enforce multi-step atomicity with `SAVEPOINT` / `COMMIT`.",
      concepts: [
        { term: "Window Functions (OVER / PARTITION BY)", detail: "Compute rankings (ROW_NUMBER, RANK, DENSE_RANK) and running totals without collapsing individual rows." },
        { term: "B-Tree Indexing & EXPLAIN ANALYZE", detail: "Accelerates lookups from slow Seq Scan to fast Index Scan; avoid over-indexing write-heavy tables." },
        { term: "SQL Views", detail: "CREATE VIEW active_report AS SELECT ... exposes simplified reusable virtual tables cleanly." },
        { term: "Transactions & SAVEPOINT", detail: "Wrap linked updates in BEGIN/COMMIT and roll back cleanly to savepoints on partial errors." },
      ],
      syntaxBlocks: [
        `-- Window Functions: Top Rank Per Domain + Running Revenue Total\nSELECT\n  name,\n  domain,\n  score,\n  DENSE_RANK() OVER (PARTITION BY domain ORDER BY score DESC) AS domain_rank,\n  SUM(score)   OVER (PARTITION BY domain ORDER BY id) AS running_total\nFROM students;`,
        `-- Index Optimization, EXPLAIN ANALYZE & Reusable View\nCREATE INDEX idx_enrollments_course ON enrollments(course_id);\nEXPLAIN ANALYZE SELECT * FROM enrollments WHERE course_id = 6;\n\nCREATE OR REPLACE VIEW v_course_leaderboard AS\nSELECT s.name, c.title AS course, e.progress\nFROM enrollments e\nJOIN students s ON s.id = e.student_id\nJOIN courses c ON c.id = e.course_id;`,
      ],
      examples:
        "Example 1 — Top-1 Scorer Per Course via Window Function + CTE:\nWITH ranked AS (SELECT name, domain, score, ROW_NUMBER() OVER (PARTITION BY domain ORDER BY score DESC) AS rn FROM students)\nSELECT name, domain, score FROM ranked WHERE rn = 1;\n\nExample 2 — RANK() vs DENSE_RANK():\nOn tied scores [95, 95, 90], RANK gives [1, 1, 3] (skips 2), whereas DENSE_RANK gives [1, 1, 2].",
      practicalDemo:
        "Write a query using `DENSE_RANK() OVER (PARTITION BY domain ORDER BY score DESC)` and create an index + reusable View on enrollments.",
      realWorldUseCases:
        "Per-category leaderboards, month-over-month running revenue, slow-query performance tuning, and reporting dashboards.",
      summary:
        "Window functions unlock row-level rankings & running totals, while indexes and views keep complex production SQL fast and clean.",
    },
    "Mini Project: Student Database Management": {
      introduction:
        "Combine DDL table design, Foreign Key & CHECK constraints, DML multi-row inserts, multi-table JOINs, Window rankings, and GROUP BY analytics into a complete Student Database Management system.",
      explanation:
        "Real university and EdTech databases enforce strict normalization across `students`, `courses`, and `enrollments` tables, index lookup columns (`email`, `course_id`), compute pass/fail tiers using `CASE WHEN`, rank top performers per domain using Window Functions, and protect batch updates inside transactions.",
      concepts: [
        { term: "Normalized 3-Table Relational Schema", detail: "Students + Courses linked cleanly through an Enrollments table with composite UNIQUE constraint." },
        { term: "Constraint-Enforced Data Quality", detail: "CHECK (score BETWEEN 0 AND 100), NOT NULL, and FK ON DELETE CASCADE." },
        { term: "Course Analytics & Leaderboards", detail: "Combine LEFT JOIN, GROUP BY, HAVING, and DENSE_RANK() OVER." },
        { term: "Transactional Score Recording", detail: "Wrap enrollment + initial score creation atomically." },
      ],
      syntaxBlocks: [
        `-- Student Database Management — Complete Relational Script\nCREATE TABLE students (id SERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(120) UNIQUE NOT NULL);\nCREATE TABLE courses  (id SERIAL PRIMARY KEY, title VARCHAR(100) NOT NULL, domain VARCHAR(60) NOT NULL);\nCREATE TABLE enrollments (\n  id SERIAL PRIMARY KEY,\n  student_id INT REFERENCES students(id) ON DELETE CASCADE,\n  course_id  INT REFERENCES courses(id) ON DELETE RESTRICT,\n  score INT DEFAULT 0 CHECK (score BETWEEN 0 AND 100),\n  UNIQUE (student_id, course_id)\n);\n\nINSERT INTO students (name, email) VALUES ('Diya', 'diya@vinix.in'), ('Arjun', 'arjun@vinix.in');\nINSERT INTO courses (title, domain) VALUES ('SQL', 'Database'), ('Python', 'Programming');\nINSERT INTO enrollments (student_id, course_id, score) VALUES (1, 1, 95), (2, 1, 84);\n\n-- Final Ranked Leaderboard + Domain Average Report\nSELECT s.name, c.title, e.score, DENSE_RANK() OVER (PARTITION BY c.id ORDER BY e.score DESC) AS rank\nFROM enrollments e JOIN students s ON s.id = e.student_id JOIN courses c ON c.id = e.course_id;`,
      ],
      examples:
        "Example 1 — Complete Schema -> Data -> Leaderboard Pipeline:\nCreates 3 constrained tables -> prevents duplicate enrollments via UNIQUE -> ranks Diya (#1, 95) and Arjun (#2, 84) inside SQL course.",
      practicalDemo:
        "Write and submit the complete 3-table SQL Student Database Management script with constraints, sample inserts, LEFT JOIN counts, and Window leaderboard query.",
      realWorldUseCases:
        "University ERP systems, LMS PostgreSQL backends, billing/certification platforms, and technical SQL interviews.",
      summary:
        "Congratulations on completing SQL! You can now architect normalized schemas, complex joins, indexes, and analytical reports.",
    },
  },

  "Node.js": {
    "Introduction": {
      introduction:
        "Node.js is an open-source, cross-platform JavaScript runtime built on Google Chrome's V8 engine that runs JavaScript outside the browser — enabling developers to build fast, scalable backend APIs, CLI tools, and real-time microservices.",
      explanation:
        "Unlike traditional multi-threaded blocking servers that allocate a heavy OS thread per connection, Node.js uses a single-threaded Event Loop paired with non-blocking asynchronous I/O (libuv thread pool for filesystem, DNS, and crypto). Because one event loop can handle tens of thousands of concurrent network sockets with minimal RAM overhead, Node.js excels at I/O-heavy JSON APIs, chat servers, and streaming backends — though heavy CPU-bound tasks (video encoding, ML training) should be offloaded to Worker Threads.",
      concepts: [
        { term: "V8 Engine + libuv Runtime", detail: "V8 compiles JS to machine code; libuv manages non-blocking disk/network I/O and the Event Loop." },
        { term: "Single-Threaded Non-Blocking I/O", detail: "While waiting on database or file I/O, Node serves thousands of other requests without idling." },
        { term: "Node vs Browser Globals", detail: "Browser has window and document; Node has process, Buffer, __dirname, and OS/FS access." },
        { term: "Best Fit vs Avoid", detail: "Ideal for REST APIs, WebSockets, and SSR; offload heavy CPU loops to Worker Threads or services." },
      ],
      syntaxBlocks: [
        `// hello-node.js — Inspecting Runtime Environment & Process Info\nconsole.log("VINIX Node Runtime v" + process.version);\nconsole.log("Platform:", process.platform, "| PID:", process.pid);\nconsole.log("Memory MB:", Math.round(process.memoryUsage().rss / 1024 / 1024));`,
        `// Running Scripts from Terminal\n// $ node hello-node.js\n// $ node --watch server.js   (Auto-restarts on file edits in Node 18+/20+)`,
      ],
      examples:
        "Example 1 — Non-Blocking Event Loop Order:\nconsole.log('1: Start');\nsetTimeout(() => console.log('2: Async I/O Done'), 0);\nconsole.log('3: End');\n// Output: 1: Start -> 3: End -> 2: Async I/O Done\n\nExample 2 — Reading CLI Arguments via process.argv:\n// `node greet.js Vishal` -> `process.argv[2]` equals `'Vishal'`.",
      practicalDemo:
        "Write a Node.js script printing Node version, OS platform, CLI arguments (`process.argv.slice(2)`), and formatted uptime.",
      realWorldUseCases:
        "Backend REST/GraphQL APIs (Netflix, PayPal, LinkedIn), real-time chat servers, build tools (Vite), and CLI automation.",
      summary:
        "Node.js pairs Chrome's V8 engine with libuv non-blocking I/O to power high-concurrency JavaScript backends.",
    },
    "Environment Setup": {
      introduction:
        "Setting up a clean Node.js workflow relies on LTS version management (nvm), npm project initialization (`package.json`), environment variables (`.env`), and auto-restart watch scripts.",
      explanation:
        "Always install an even-numbered LTS release (Node 20 LTS or 22 LTS) for production stability, using `nvm` (or `nvm-windows`) to switch versions cleanly per project. `npm init -y` generates `package.json` storing project scripts (`dev`, `start`, `build`), dependencies, and `\"type\": \"module\"` if using ES imports. Keep secrets (DB passwords, JWT keys) out of Git inside `.env` and list `node_modules/` plus `.env` in `.gitignore`.",
      concepts: [
        { term: "LTS vs Current Releases", detail: "Production servers standardize on LTS (Long-Term Support) builds for 30 months of security updates." },
        { term: "package.json & package-lock.json", detail: "package.json declares scripts and semver ranges (^1.2.0); lockfile pins exact reproducible dependency trees." },
        { term: "Node Watch Mode & tsx", detail: "node --watch index.js (or npx tsx watch index.ts) restarts automatically whenever code saves." },
        { term: "Environment Variables (.env)", detail: "Loaded cleanly via `node --env-file=.env app.js` (Node 20.6+) or `dotenv`." },
      ],
      syntaxBlocks: [
        `# Initialize Project & Check Toolchain Versions\nnode -v\nnpm -v\nnpm init -y\n\n# Run with native .env loading & watch mode (Node 20.6+)\nnode --env-file=.env --watch src/index.js`,
        `// package.json — Standard Scripts & Module Config\n{\n  "name": "vinix-api",\n  "version": "1.0.0",\n  "type": "module",\n  "scripts": {\n    "dev": "node --watch src/server.js",\n    "start": "node src/server.js"\n  }\n}`,
      ],
      examples:
        "Example 1 — Never Commit node_modules/ or .env:\nCreate `.gitignore` containing `node_modules/`, `.env`, and `dist/` so only clean source + `package-lock.json` push to GitHub.\n\nExample 2 — Reproducible Install on Server:\nUse `npm ci` in CI/CD pipelines to install exact versions from `package-lock.json` cleanly.",
      practicalDemo:
        "Write a `package.json` configuration with `dev` and `start` scripts, plus a `.gitignore` and script reading `process.env.PORT || 3000`.",
      realWorldUseCases:
        "Consistent team setups across Windows/Mac/Linux, CI/CD Docker builds, and secret-safe cloud deployments.",
      summary:
        "Standardize on Node LTS, pin versions with package-lock.json, ignore .env/node_modules, and use --watch in development.",
    },
    "Modules": {
      introduction:
        "Node.js applications split database helpers, route handlers, validators, and utilities into separate Module files instead of writing one giant file.",
      explanation:
        "Node supports two module systems: legacy CommonJS (`require()` / `module.exports`) and modern standard ES Modules (`import` / `export`). In CommonJS, `module.exports = ...` defines what another file receives on `require('./math')` — avoid reassigning bare `exports = ...` because it breaks the reference to `module.exports`! In ESM (`\"type\": \"module\"` or `.mjs`), named exports (`export function add`) and default exports (`export default router`) work identically to React/frontend JS (note local relative imports in ESM require explicit `.js` extensions).",
      concepts: [
        { term: "CommonJS (require / module.exports)", detail: "Synchronous module loader still used in many legacy packages; assigns exported API to module.exports." },
        { term: "ES Modules (import / export)", detail: "Modern standard activated via \"type\": \"module\" in package.json; supports static tree-shaking and top-level await." },
        { term: "Named vs Default Exports", detail: "Named: export const a = 1 -> import { a }; Default: export default fn -> import fn." },
        { term: "Module Caching", detail: "Node caches a module on first import/require so subsequent imports share the same singleton instance." },
      ],
      syntaxBlocks: [
        `// CommonJS Style (math.cjs)\nfunction add(a, b) { return a + b; }\nfunction multiply(a, b) { return a * b; }\nmodule.exports = { add, multiply };\n\n// Importing CommonJS\nconst { add } = require("./math.cjs");`,
        `// Modern ES Modules Style ("type": "module" in package.json)\n// utils/format.js\nexport const TAX_RATE = 0.18;\nexport function withTax(price) { return Number((price * (1 + TAX_RATE)).toFixed(2)); }\n\n// app.js (Include .js extension in pure Node ESM!)\nimport { TAX_RATE, withTax } from "./utils/format.js";`,
      ],
      examples:
        "Example 1 — CommonJS exports Gotcha:\n`exports = function() {}` FAILS to export! Always write `module.exports = function() {}` or attach `exports.fn = ...`.\n\nExample 2 — Singleton Config Cache:\nExporting an initialized DB pool object means importing `pool` in 10 controllers shares ONE pool automatically.",
      practicalDemo:
        "Create a modular `validator.js` ES Module exporting `isValidEmail` and `isStrongPassword`, and import both into `auth.js`.",
      realWorldUseCases:
        "Layered MVC/Service architectures (controllers, services, models), shared database pools, and npm library authoring.",
      summary:
        "Prefer modern ES Modules (import/export) in new projects while knowing CommonJS module.exports for legacy codebases.",
    },
    "Core Modules": {
      introduction:
        "Node.js ships with battle-tested built-in Core Modules (`path`, `os`, `url`, `crypto`, `process`) requiring zero npm installs — use the `node:` prefix (`import path from 'node:path'`) to make core imports unambiguous and faster.",
      explanation:
        "Never concatenate file paths with `'/' + folder` because Windows uses `\\` backslashes while Linux uses `/`! `path.join(__dirname, 'uploads', 'file.png')` builds OS-safe paths automatically. Note in ES Modules, `__dirname` doesn't exist natively — derive it cleanly via `import.meta.dirname` (Node 20.11+) or `path.dirname(fileURLToPath(import.meta.url))`. Meanwhile, `node:crypto` generates secure random session tokens (`crypto.randomBytes(32).toString('hex')`) and hashes, and `node:os` inspects CPU cores for clustering.",
      concepts: [
        { term: "node:path Cross-Platform Safety", detail: "path.join(), path.resolve(), path.extname(), and path.basename() work identically on Windows and Linux." },
        { term: "node:crypto Secure Tokens & Hashing", detail: "randomUUID() and randomBytes() use OS CSPRNG (never use Math.random() for tokens/passwords!)." },
        { term: "node:os System Diagnostics", detail: "os.cpus().length, os.freemem(), and os.totalmem() guide worker pool sizing and health checks." },
        { term: "node:url Parsing", detail: "new URL(req.url, 'http://localhost') parses pathnames and query strings cleanly." },
      ],
      syntaxBlocks: [
        `// Cross-Platform Paths & System Diagnostics\nimport path from "node:path";\nimport os from "node:os";\n\nconst uploadPath = path.join(process.cwd(), "public", "images", "avatar.png");\nconsole.log("File Extension:", path.extname(uploadPath)); // ".png"\nconsole.log("CPU Cores:", os.cpus().length, "| Free RAM MB:", Math.round(os.freemem() / 1024 / 1024));`,
        `// Cryptographically Secure Tokens & SHA-256 Hashing\nimport crypto from "node:crypto";\n\nconst certVerifyCode = "VNX-" + crypto.randomUUID().slice(0, 8).toUpperCase();\nconst sessionToken = crypto.randomBytes(32).toString("hex");\nconst digest = crypto.createHash("sha256").update("vinix-secret").digest("hex");`,
      ],
      examples:
        "Example 1 — Secure Token vs Math.random():\n`Math.random()` is predictable and MUST NEVER generate password reset tokens or certificate codes -> always use `crypto.randomBytes()` or `crypto.randomUUID()`!\n\nExample 2 — Safe Static File Guard:\n`const safe = path.resolve(baseDir, userInput);` -> check `if (!safe.startsWith(baseDir))` to block `../../etc/passwd` traversal attacks.",
      practicalDemo:
        "Write a Node script using `node:path`, `node:os`, and `node:crypto` to build an OS-safe log filepath, check CPU count, and generate a random verification token.",
      realWorldUseCases:
        "Serving uploaded course thumbnails, generating tamper-proof certificate verification IDs, health endpoints, and safe file downloads.",
      summary:
        "Built-in `node:` modules handle OS-safe file paths, system metrics, URLs, and cryptographic tokens with zero external dependencies.",
    },
    "File System": {
      introduction:
        "The `node:fs/promises` module lets Node.js applications read configuration files, write server logs, create directories, and stream massive gigabyte files without choking server memory.",
      explanation:
        "Always prefer Promise-based async methods (`fs.readFile`, `fs.writeFile`, `fs.mkdir`, `fs.unlink`) over synchronous `*Sync` methods inside HTTP servers — calling `fs.readFileSync()` inside a route handler freezes the entire Node.js event loop for every connected user! When processing huge CSV exports, videos, or multi-hundred-MB logs, use Streams (`fs.createReadStream` piped into `res` or `createWriteStream`) so Node buffers tiny ~64KB chunks instead of exhausting RAM.",
      concepts: [
        { term: "fs/promises Async API", detail: "Modern async/await API: await fs.readFile(file, 'utf8'), writeFile, appendFile, and mkdir({ recursive: true })." },
        { term: "Why Avoid *Sync in Servers", detail: "readFileSync blocks the single event loop thread; reserve Sync calls strictly for startup scripts or CLI tools." },
        { term: "Readable & Writable Streams", detail: "Stream gigabyte files in 64KB chunks with .pipe() or pipeline() using constant low RAM." },
        { term: "Safe Directory Creation", detail: "await fs.mkdir(dir, { recursive: true }) creates nested parent folders without failing if they exist." },
      ],
      syntaxBlocks: [
        `// Non-Blocking Async Read, Write, Append & Recursive Mkdir\nimport fs from "node:fs/promises";\nimport path from "node:path";\n\nexport async function saveAuditLog(entry) {\n  const logDir = path.join(process.cwd(), "logs");\n  await fs.mkdir(logDir, { recursive: true });\n  const logFile = path.join(logDir, "app.log");\n  await fs.appendFile(logFile, \`[\${new Date().toISOString()}] \${entry}\\n\`, "utf8");\n  return await fs.readFile(logFile, "utf8");\n}`,
        `// Memory-Efficient Large File Streaming with pipeline()\nimport { createReadStream, createWriteStream } from "node:fs";\nimport { pipeline } from "node:stream/promises";\n\nawait pipeline(\n  createReadStream("large-dataset.csv"),\n  createWriteStream("backup-dataset.csv")\n);`,
      ],
      examples:
        "Example 1 — JSON Config Read/Write Helper:\nconst data = JSON.parse(await fs.readFile('users.json', 'utf8'));\ndata.push({ id: 3, name: 'Kiran' });\nawait fs.writeFile('users.json', JSON.stringify(data, null, 2));\n\nExample 2 — RAM Impact on a 500MB Video:\n`fs.readFile()` allocates 500MB RAM per user; `createReadStream().pipe(res)` streams smoothly using ~64KB RAM!",
      practicalDemo:
        "Write an async function using `fs/promises` to create a `data/` directory, write a JSON student record, read it back, and handle ENOENT if missing.",
      realWorldUseCases:
        "Audit log writers, CSV export streaming, file upload handlers, static asset servers, and JSON seed scripts.",
      summary:
        "Use `fs/promises` for async file I/O so requests never block, and switch to `pipeline` streams for large files.",
    },
    "Asynchronous Programming": {
      introduction:
        "Because Node.js runs backend logic on a single main event-loop thread, mastering asynchronous patterns (Callbacks, Promises, `async/await`, and Event Loop phases) determines whether your server scales cleanly or deadlocks.",
      explanation:
        "Early Node used error-first callbacks `(err, data) => ...`, which led to deeply nested 'callback hell'. Today, wrap legacy callbacks with `util.promisify()` or use Promise-native APIs with `async/await` inside `try/catch`. Use `Promise.all` when multiple DB/API queries are independent (3x faster than sequential `await`!), and `Promise.allSettled` when one failure shouldn't cancel sibling tasks. Always attach an `unhandledRejection` safety handler or proper catch blocks so crashed promises don't kill production servers.",
      concepts: [
        { term: "Error-First Callback Convention", detail: "Legacy signature fn(arg, (err, result) => ...) always passes Error as first parameter." },
        { term: "async / await Readability", detail: "Makes Promise chains read sequentially while remaining 100% non-blocking on the Event Loop." },
        { term: "Promise.all vs Promise.allSettled", detail: "all fails fast if any promise rejects; allSettled waits for all and reports each fulfilled/rejected status." },
        { term: "Sequential vs Parallel Await", detail: "Awaiting 3 independent 100ms DB calls sequentially takes 300ms; Promise.all completes them in 100ms!" },
      ],
      syntaxBlocks: [
        `// Sequential Slow vs Parallel Fast Queries\nasync function getDashboardData(userId) {\n  // Runs both DB calls concurrently in ~1 round-trip instead of 2!\n  const [enrollments, certificates] = await Promise.all([\n    db.getEnrollments(userId),\n    db.getCertificates(userId),\n  ]);\n  return { enrollments, certificates };\n}`,
        `// Promisifying Legacy Callbacks & Fault-Tolerant Batching\nimport { promisify } from "node:util";\nimport { execFile } from "node:child_process";\n\nconst execFileAsync = promisify(execFile);\n\nconst results = await Promise.allSettled([\n  fetchEmailNotification("a@vinix.in"),\n  fetchEmailNotification("bad-email")\n]);`,
      ],
      examples:
        "Example 1 — Parallel Latency Win:\nQuery A (120ms) + Query B (150ms): Sequential `await A; await B;` = 270ms; `await Promise.all([A, B])` = 150ms!\n\nExample 2 — Microtask Starvation Warning:\nRecursive `process.nextTick()` loops starve I/O callbacks; prefer `setImmediate()` when breaking heavy loops across event loop ticks.",
      practicalDemo:
        "Write an async Node function running 3 simulated async tasks concurrently via `Promise.allSettled` and summarizing successes vs failures cleanly.",
      realWorldUseCases:
        "Parallel SQL/Mongo queries, microservice fan-out aggregation, webhook retries, and bulk email dispatch.",
      summary:
        "Write async/await inside try/catch, parallelize independent I/O with Promise.all, and inspect Promise.allSettled for batch resilience.",
    },
    "Events": {
      introduction:
        "Many core Node.js objects — HTTP servers, readable streams, sockets — inherit from `EventEmitter`, implementing a clean Publish/Subscribe architecture for decoupled application workflows.",
      explanation:
        "An `EventEmitter` instance lets components emit named events (`emitter.emit('user:enrolled', payload)`) while zero or more listeners react (`emitter.on('user:enrolled', fn)` or `emitter.once(...)` for single-run setup). Decoupling side effects (sending welcome emails, logging analytics, awarding badges) from the core HTTP handler keeps controllers fast and testable. CRITICAL RULE: Always attach an `'error'` listener, because emitting an unhandled `'error'` event crashes the Node process immediately!",
      concepts: [
        { term: "Publish/Subscribe (.emit & .on)", detail: "Emitters broadcast events with arbitrary arguments without knowing which listeners react." },
        { term: "emitter.once() & .off()", detail: ".once() fires only on the first emission and auto-unregisters; .off() removes listeners to avoid memory leaks." },
        { term: "Mandatory 'error' Listener", detail: "An emitted 'error' event with zero registered 'error' listeners throws and terminates Node!" },
        { term: "Synchronous Execution Order", detail: "Listeners attached to EventEmitter execute synchronously in registration order on emit()." },
      ],
      syntaxBlocks: [
        `// Custom Domain Event Bus Using EventEmitter\nimport { EventEmitter } from "node:events";\n\nexport const lmsEvents = new EventEmitter();\n\nlmsEvents.on("course:enrolled", ({ email, courseTitle }) => {\n  console.log(\`[EMAIL] Sending welcome guide for \${courseTitle} to \${email}\`);\n});\n\nlmsEvents.once("server:ready", (port) => {\n  console.log(\`Audit: Server initialized once on port \${port}\`);\n});\n\nlmsEvents.on("error", (err) => console.error("Event bus error:", err.message));`,
        `// Emitting Events from Business Logic\nlmsEvents.emit("server:ready", 3000);\nlmsEvents.emit("course:enrolled", { email: "ananya@vinix.in", courseTitle: "Node.js" });`,
      ],
      examples:
        "Example 1 — Decoupling Certificate Issuance:\nWhen `exam:passed` fires, Listener 1 generates PDF certificate, Listener 2 inserts DB row, and Listener 3 emails student — without cluttering `submitExam()`!\n\nExample 2 — Preventing Listener Leak Warnings:\nIf you attach `.on()` inside every HTTP request without `.off()`, Node warns `MaxListenersExceededWarning` after 11 leaks.",
      practicalDemo:
        "Build a custom `orderBus` extending `EventEmitter` handling `'order:created'` (2 listeners: inventory & email), `'init'` via `.once()`, and `'error'` handling.",
      realWorldUseCases:
        "Notification/email dispatchers, streaming HTTP chunk handlers (`req.on('data')`), audit trails, and real-time job queues.",
      summary:
        "EventEmitter cleanly decouples side-effect listeners from core logic — always handle 'error' and clean up dynamic listeners.",
    },
    "HTTP Server": {
      introduction:
        "Before reaching for frameworks like Express, understanding Node's native `node:http` module shows you exactly how incoming TCP/HTTP requests, headers, status codes, URLs, and request body streams work under the hood.",
      explanation:
        "`http.createServer((req, res) => ...)` invokes your handler for every HTTP request. `req` is a Readable stream (containing `req.method`, `req.url`, headers, and chunked body bytes), while `res` is a Writable stream (`res.writeHead(statusCode, headers)` and `res.end(body)`). For POST/PUT payloads, accumulate body chunks via `for await (const chunk of req)` and parse JSON inside try/catch before sending JSON responses with `Content-Type: application/json`.",
      concepts: [
        { term: "http.createServer(req, res)", detail: "req exposes method, url, headers; res sets statusCode, response headers, and sends body via res.end()." },
        { term: "Status Codes & Content-Type", detail: "Return proper codes (200 OK, 201 Created, 400 Bad Request, 404 Not Found) and JSON Content-Type." },
        { term: "Streaming Request Body Parsing", detail: "Collect chunks with `for await (const chunk of req)` -> Buffer.concat(chunks).toString()." },
        { term: "Routing URL & Method", detail: "Match `req.method + new URL(req.url, ...).pathname` to handle GET vs POST endpoints." },
      ],
      syntaxBlocks: [
        `// Pure Node.js REST HTTP Server (Zero Dependencies)\nimport http from "node:http";\n\nconst server = http.createServer(async (req, res) => {\n  const url = new URL(req.url, "http://localhost:3000");\n  res.setHeader("Content-Type", "application/json");\n\n  if (req.method === "GET" && url.pathname === "/api/health") {\n    res.writeHead(200);\n    return res.end(JSON.stringify({ status: "ok", runtime: "Node.js" }));\n  }\n\n  res.writeHead(404);\n  res.end(JSON.stringify({ error: "Route not found" }));\n});\n\nserver.listen(3000, () => console.log("Listening on http://localhost:3000"));`,
        `// Reading a POST JSON Body Stream Safely\nasync function readJsonBody(req) {\n  const chunks = [];\n  for await (const chunk of req) chunks.push(chunk);\n  const raw = Buffer.concat(chunks).toString("utf8");\n  return raw ? JSON.parse(raw) : {};\n}`,
      ],
      examples:
        "Example 1 — Missing res.end() Hang:\nIf a route calls `res.write('hello')` without `res.end()`, the browser spins forever waiting for response completion!\n\nExample 2 — Why Express Exists:\nHandling 30 routes, cookies, CORS, and static files with raw `if/else` on `req.url` gets verbose quickly — which Express automates cleanly on top of `node:http`.",
      practicalDemo:
        "Create a native `node:http` server serving `GET /api/courses` (200 JSON) and `POST /api/echo` parsing incoming JSON body streams cleanly.",
      realWorldUseCases:
        "Zero-dependency healthcheck probes, ultra-lightweight microservices, reverse proxies, and understanding Express internals.",
      summary:
        "Every Node web framework builds directly on `http.createServer`'s `req` Readable stream and `res` Writable stream.",
    },
    "npm Packages": {
      introduction:
        "npm (Node Package Manager) connects your project to over 2 million open-source JavaScript libraries — from Express and Zod validation to Prisma ORM and bcrypt hashing — while managing semantic versions and security audits.",
      explanation:
        "Packages follow Semantic Versioning (`MAJOR.MINOR.PATCH`, e.g., `4.19.2`): PATCH fixes bugs safely, MINOR adds backwards-compatible features, and MAJOR allows breaking changes. In `package.json`, `^4.19.2` allows MINOR/PATCH updates while `~4.19.2` allows only PATCH updates. Distinguish runtime `dependencies` (`express`, `pg`) from `devDependencies` (`tsx`, `typescript`, `eslint`, `--save-dev`) so production containers stay slim. Regularly run `npm audit` to detect vulnerable packages.",
      concepts: [
        { term: "Semantic Versioning (^ vs ~)", detail: "^ allows 4.x.x updates; ~ locks minor version (4.19.x); exact pin guarantees fixed version." },
        { term: "dependencies vs devDependencies", detail: "npm install pkg adds runtime deps; npm install -D pkg adds test/build/type tools needed only in dev." },
        { term: "npx One-Off Execution", detail: "npx tsx script.ts or npx prisma migrate executes CLI tools without global pollution." },
        { term: "Security Audits & Lockfiles", detail: "npm audit checks CVEs; package-lock.json guarantees identical builds across dev and prod." },
      ],
      syntaxBlocks: [
        `# Essential npm Workflow Commands\nnpm install express zod                  # Runtime dependencies\nnpm install -D typescript tsx @types/node # Dev-only tools\nnpm uninstall unused-pkg                 # Clean removal\nnpm outdated                             # Check available upgrades\nnpm audit                                # Scan for security vulnerabilities`,
        `// package.json Dependencies & Engines Constraint\n{\n  "engines": { "node": ">=20.0.0" },\n  "dependencies": { "express": "^4.21.0", "zod": "^3.23.8" },\n  "devDependencies": { "tsx": "^4.19.0", "typescript": "^5.6.0" }\n}`,
      ],
      examples:
        "Example 1 — Slim Production Installs:\nRunning `npm ci --omit=dev` inside a Docker image skips heavy TypeScript/ESLint/Vite devDependencies, cutting image size by hundreds of megabytes!\n\nExample 2 — Semver Caret Update Range:\n`^18.2.0` matches `18.3.1` or `18.9.0`, but NEVER auto-upgrades to breaking `19.0.0`.",
      practicalDemo:
        "Explain the difference between `dependencies` and `devDependencies`, decode `^2.4.1`, and list commands to audit vulnerabilities and run clean CI installs.",
      realWorldUseCases:
        "Managing full-stack dependencies, Docker image optimization, enforcing team Node versions, and CVE patching.",
      summary:
        "Understand semver (^ vs ~), split dev vs runtime dependencies, commit package-lock.json, and run npm audit regularly.",
    },
    "Database Integration": {
      introduction:
        "Node.js APIs persist users, enrollments, and transactions in PostgreSQL or MongoDB via connection-pooled drivers (`pg`, `mongodb`) or type-safe ORMs like Prisma.",
      explanation:
        "Never build SQL strings with template interpolation (`\`SELECT * FROM users WHERE email = '\${email}'\``) — that exposes your server to catastrophic SQL Injection attacks! ALWAYS use parameterized queries (`pool.query('SELECT * FROM users WHERE email = $1', [email])`) or Prisma ORM methods (`prisma.user.findUnique({ where: { email } })`), which send user data strictly separately from SQL syntax. Share a single database `Pool` instance across requests and handle unique-constraint errors (`23505` in Postgres / `P2002` in Prisma) gracefully with HTTP 409 Conflict.",
      concepts: [
        { term: "Parameterized Queries (SQLi Defense)", detail: "Pass user input in [$1, $2] arrays — never string concatenation — so attackers cannot inject SQL commands." },
        { term: "Connection Pooling", detail: "Reuse open TCP DB sockets across concurrent requests instead of paying 50ms handshake overhead per API call." },
        { term: "ORM Productivity (Prisma)", detail: "Generates full TypeScript autocomplete and schema migrations cleanly over PostgreSQL/MySQL/MongoDB." },
        { term: "Graceful Shutdown & Error Mapping", detail: "Catch duplicate key codes (P2002 / 23505 -> 409 Conflict) and close pools cleanly on SIGTERM." },
      ],
      syntaxBlocks: [
        `// Safe Parameterized Query with node-postgres (pg Pool)\nimport { Pool } from "pg";\nconst pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 10 });\n\nexport async function findStudentByEmail(email) {\n  const { rows } = await pool.query(\n    "SELECT id, name, email, role FROM \\"User\\" WHERE email = $1",\n    [email] // Parameterized: 100% immune to SQL Injection!\n  );\n  return rows[0] || null;\n}`,
        `// Prisma ORM Equivalent with Duplicate Email Handling\nimport { PrismaClient } from "@prisma/client";\nconst prisma = new PrismaClient();\n\nexport async function registerStudent(name, email, passwordHash) {\n  try {\n    return await prisma.user.create({ data: { name, email, passwordHash } });\n  } catch (err) {\n    if (err.code === "P2002") throw new Error("Email already registered");\n    throw err;\n  }\n}`,
      ],
      examples:
        "Example 1 — Stopping `' OR '1'='1` SQL Injection:\nUnsafe: `` `WHERE email = '${input}'` `` lets an attacker dump every user.\nSafe: `pool.query('WHERE email = $1', [input])` searches literally for the string `\"' OR '1'='1\"` -> returns 0 rows safely!\n\nExample 2 — Limiting Pool Size:\nSetting `connection_limit=5` or `max: 10` prevents serverless/dev apps from exhausting Postgres max_connections.",
      practicalDemo:
        "Write a parameterized `pg` Pool query (and equivalent Prisma query) fetching enrolled courses for a student ID safely.",
      realWorldUseCases:
        "Account authentication, course enrollment persistence, order checkout transactions, and analytics dashboards.",
      summary:
        "Always parameterize DB queries or use an ORM, reuse pooled connections, and translate DB constraint errors into clear HTTP statuses.",
    },
    "Authentication": {
      introduction:
        "Authentication verifies *who* a user is (login), while Authorization verifies *what* they may access (`STUDENT` vs `ADMIN`). Modern Node.js APIs combine `bcryptjs` password hashing with signed JWT tokens or HTTP-only cookies.",
      explanation:
        "NEVER store plaintext passwords — hash them with an adaptive, salted algorithm like `bcrypt` (cost factor 10-12) or `argon2` so leaked databases stay protected. On login, verify with `bcrypt.compare()`, then issue a signed JSON Web Token (JWT) containing `{ userId, role }` signed with a secret key (`process.env.JWT_SECRET`). Deliver tokens inside `HttpOnly; SameSite=Lax; Secure` cookies (immune to XSS JavaScript theft unlike `localStorage`) or `Authorization: Bearer <token>` headers, verified on protected routes via middleware.",
      concepts: [
        { term: "Salted Password Hashing (bcrypt)", detail: "Adaptive slow one-way hash with unique per-user random salt prevents rainbow-table cracking." },
        { term: "Signed JWT (Header.Payload.Signature)", detail: "Tamper-proof token carrying userId and role with expiration (`expiresIn: '7d'`)." },
        { term: "HttpOnly Cookies vs localStorage", detail: "HttpOnly cookies cannot be read by malicious JS scripts (strong XSS protection)." },
        { term: "AuthN vs AuthZ (RBAC Middleware)", detail: "Authentication checks valid token; Authorization checks `req.user.role === 'ADMIN'`." },
      ],
      syntaxBlocks: [
        `// Password Hashing + JWT Sign & Verify Helpers\nimport bcrypt from "bcryptjs";\nimport jwt from "jsonwebtoken";\n\nconst JWT_SECRET = process.env.JWT_SECRET;\n\nexport async function hashPassword(plain) {\n  return bcrypt.hash(plain, 12);\n}\nexport async function verifyPassword(plain, hash) {\n  return bcrypt.compare(plain, hash);\n}\nexport function signAuthToken(user) {\n  return jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });\n}`,
        `// Protecting Routes with Token Verification & Cookie Options\nexport function requireAuth(req, res, next) {\n  const token = req.cookies?.vinix_token || req.headers.authorization?.split(" ")[1];\n  if (!token) return res.status(401).json({ error: "Login required" });\n  try {\n    req.user = jwt.verify(token, JWT_SECRET);\n    next();\n  } catch {\n    return res.status(401).json({ error: "Invalid or expired session" });\n  }\n}`,
      ],
      examples:
        "Example 1 — Constant-Time Login Failure Message:\nReturn identical `401 Invalid email or password` whether email is missing OR password fails — don't reveal which emails exist to attackers!\n\nExample 2 — Admin Role Guard:\n`const requireAdmin = (req, res, next) => req.user?.role === 'ADMIN' ? next() : res.status(403).json({ error: 'Forbidden' });`",
      practicalDemo:
        "Implement `register` (hash password with bcrypt) and `login` (compare hash, sign JWT, set httpOnly cookie) plus a `requireAuth` middleware.",
      realWorldUseCases:
        "Student/Admin login portals, SSO/OAuth API gateways, stateless microservice auth, and protected download endpoints.",
      summary:
        "Hash passwords with bcrypt, issue short-lived signed JWTs inside HttpOnly cookies, and enforce RBAC guards cleanly.",
    },
    "Mini Project: REST API for Student Management": {
      introduction:
        "Put Node.js modules, HTTP status codes, JSON stream parsing, core crypto IDs, async file/DB persistence, and token auth together in a modular REST API for Student Management.",
      explanation:
        "Clean Node APIs split Routing from Storage Logic and Input Validation. Return consistent JSON payloads (`{ success, data, error }`), enforce email validation, prevent duplicate student emails (409 Conflict), and separate helper modules (`storage.js`, `auth.js`, `server.js`) cleanly.",
      concepts: [
        { term: "Modular ESM File Structure", detail: "Isolate JSON/DB repository operations from HTTP request parsing." },
        { term: "Full CRUD Endpoints", detail: "GET /students, POST /students, PATCH /students/:id, DELETE /students/:id." },
        { term: "Input Validation & Status Codes", detail: "201 Created on POST, 400 on bad fields, 404 on missing ID, 409 on duplicate email." },
        { term: "Non-Blocking Persistence", detail: "Async/await storage helper without blocking the main event loop." },
      ],
      syntaxBlocks: [
        `// server.js — Modular Pure-Node REST API for Student Management\nimport http from "node:http";\nimport crypto from "node:crypto";\n\nlet students = [{ id: "1", name: "Aarav", email: "aarav@vinix.in", domain: "Node.js" }];\n\nconst send = (res, status, data) => {\n  res.writeHead(status, { "Content-Type": "application/json" });\n  res.end(JSON.stringify(data));\n};\n\nhttp.createServer(async (req, res) => {\n  const url = new URL(req.url, "http://localhost:3000");\n  if (req.method === "GET" && url.pathname === "/api/students") return send(res, 200, { students });\n\n  if (req.method === "POST" && url.pathname === "/api/students") {\n    const chunks = [];\n    for await (const c of req) chunks.push(c);\n    const body = JSON.parse(Buffer.concat(chunks).toString() || "{}");\n    if (!body.name || !body.email) return send(res, 400, { error: "Name and email required" });\n    if (students.some(s => s.email === body.email)) return send(res, 409, { error: "Duplicate email" });\n    const created = { id: crypto.randomUUID(), name: body.name, email: body.email, domain: body.domain || "HTML" };\n    students.push(created);\n    return send(res, 201, { student: created });\n  }\n  send(res, 404, { error: "Not found" });\n}).listen(3000);`,
      ],
      examples:
        "Example 1 — Complete API Request/Response Cycle:\n`POST /api/students` with `{ name: 'Diya', email: 'diya@vinix.in' }` -> returns `201 Created` `{ student: { id: '...', name: 'Diya', ... } }`; repeating the same email returns `409 Conflict`.",
      practicalDemo:
        "Extend the Student REST API with `GET /api/students/:id` and `DELETE /api/students/:id` plus async JSON file saving via `fs/promises`.",
      realWorldUseCases:
        "Lightweight internal microservices, college admin APIs, edge workers, and backend API engineering foundations.",
      summary:
        "You have completed Node.js from the event loop and streams to auth and modular REST servers — ready to supercharge your APIs with Express.js!",
    },
  },

  "Express.js": {
    "Introduction": {
      introduction:
        "Express.js is the fast, minimalist, industry-standard Node.js web framework that turns raw `node:http` boilerplate into crisp route handlers, composable middleware chains, and clean REST APIs — powering the VINIX Express backend itself.",
      explanation:
        "Raw `node:http` forces developers to parse URLs, JSON streams, cookies, route parameters (`:slug`), and errors manually in every project. Express wraps Node's `http.Server` cleanly, introducing `express.Router()` for modular endpoints, `(req, res, next)` middleware pipelines for cross-cutting concerns (logging, auth, rate limiting), built-in JSON body parsing (`express.json()`), and centralized 4-argument error middleware `(err, req, res, next)`.",
      concepts: [
        { term: "Minimalist & Unopinionated", detail: "Provides routing + middleware primitives without locking you into heavy folder/ORM opinions." },
        { term: "Middleware Architecture", detail: "Requests pass cleanly through chained functions (Logger -> Auth -> RateLimit -> Route Handler -> ErrorHandler)." },
        { term: "Express vs Raw node:http", detail: "Eliminates manual URL parsing, stream body chunking, and static file serving boilerplate." },
        { term: "Ecosystem Compatibility", detail: "Works seamlessly with Helmet, CORS, Prisma, Mongoose, Zod, Morgan, and Stripe webhooks." },
      ],
      syntaxBlocks: [
        `// Minimal Express.js Health & Course Endpoint\nimport express from "express";\n\nconst app = express();\napp.use(express.json());\n\napp.get("/api/health", (_req, res) => {\n  res.json({ ok: true, framework: "Express.js" });\n});\n\napp.listen(3000, () => console.log("Express API running on :3000"));`,
        `// Express Request Flow\n// Client HTTP -> express.json() -> authMiddleware -> router.get('/courses/:slug') -> res.json() / errorHandler`,
      ],
      examples:
        "Example 1 — 3-Line JSON Endpoint vs 20 Lines of Raw HTTP:\nIn Express, `app.post('/items', (req, res) => res.status(201).json(req.body))` handles body parsing, headers, status code, and JSON serialization automatically!\n\nExample 2 — Serving React SPA + API Together:\nExpress serves `/api/*` routes AND `express.static('dist')` on one unified port.",
      practicalDemo:
        "Write an Express app exposing `GET /api/health` and `GET /api/platform` returning platform metadata JSON.",
      realWorldUseCases:
        "Full-stack React/Express apps, SaaS REST APIs, BFF (Backend-for-Frontend) servers, and webhook processors.",
      summary:
        "Express streamlines Node HTTP development with clean routing, middleware pipelines, and rich ecosystem packages.",
    },
    "Environment Setup": {
      introduction:
        "Production Express projects pair clean modular directory separation (`routes/`, `controllers/`, `middleware/`, `services/`) with environment config and TypeScript or Node `--watch` tooling.",
      explanation:
        "Keep your Express `app` configuration (`app.ts`) separate from `app.listen()` (`server.ts`) so automated tests (Supertest) can test routes directly without port binding conflicts! Organize environment variables (PORT, DATABASE_URL, JWT_SECRET, CORS_ORIGIN) cleanly in `.env` and validate required secrets at boot time so misconfigured deployments fail fast instead of failing silently later.",
      concepts: [
        { term: "Separating app.ts from server.ts", detail: "Exporting configured `app` makes unit/integration testing effortless without spinning live ports." },
        { term: "Layered Folder Structure", detail: "routes/ (URLs) -> controllers/ (HTTP req/res) -> services/ (business logic) -> db/ (SQL/Prisma)." },
        { term: "Boot-Time Env Validation", detail: "Verify JWT_SECRET and DATABASE_URL exist at startup rather than crashing mid-request." },
        { term: "CORS & Proxy Setup", detail: "Enable cors({ origin, credentials: true }) and app.set('trust proxy', 1) behind Nginx/Cloudflare." },
      ],
      syntaxBlocks: [
        `# Installing Express + Core Security & Dev Dependencies\nnpm install express cors helmet cookie-parser dotenv\nnpm install -D tsx typescript @types/express @types/cors @types/cookie-parser`,
        `// Recommended Layered Express App Bootstrap (src/app.js)\nimport express from "express";\nimport cors from "cors";\nimport cookieParser from "cookie-parser";\n\nexport const app = express();\napp.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));\napp.use(express.json({ limit: "1mb" }));\napp.use(cookieParser());`,
      ],
      examples:
        "Example 1 — Cookie Auth Fails Without credentials: true:\nFrontend `fetch(..., { credentials: 'include' })` requires backend `cors({ origin: 'http://localhost:5173', credentials: true })` (browsers block `*` wildcard origin when cookies are sent!).\n\nExample 2 — Behind Nginx/Load Balancer:\nCall `app.set('trust proxy', 1)` so `req.ip` reflects the real client IP instead of `127.0.0.1`.",
      practicalDemo:
        "Set up an `app.js` with `cors({ credentials: true })`, `express.json({ limit: '1mb' })`, `cookieParser()`, and boot validation for `JWT_SECRET`.",
      realWorldUseCases:
        "Monorepo APIs, testable microservices, staging/production config management, and React+Express single deployments.",
      summary:
        "Separate app factory from listen(), validate env secrets at boot, and configure CORS credentials + payload limits properly.",
    },
    "Server Creation": {
      introduction:
        "Creating a production Express server goes beyond `app.listen(3000)`: it handles static SPA assets, 404 JSON fallbacks, port configuration, and graceful shutdown on OS signals (`SIGTERM` / `SIGINT`).",
      explanation:
        "Bind the port via `const PORT = Number(process.env.PORT) || 3000` so hosting platforms (Render, Railway, Docker, PM2) inject ports cleanly. Serve built React frontends using `express.static()` plus a wildcard fallback AFTER all `/api/*` routes so client-side deep links (`/courses/python`) work on browser refresh. On `SIGTERM` (container deploy/restart), call `server.close()` to let active requests finish before closing database pools.",
      concepts: [
        { term: "Dynamic PORT Binding", detail: "Read process.env.PORT with fallback so cloud PaaS environments assign ports cleanly." },
        { term: "Route Registration Order", detail: "Register /api routes FIRST, then express.static, then SPA fallback / 404 handler LAST!" },
        { term: "Graceful Shutdown (SIGTERM)", detail: "Stop accepting new sockets, finish active requests, disconnect Prisma/PG pools, and exit(0)." },
        { term: "Catching Port-In-Use Errors", detail: "Listen to server.on('error') for EADDRINUSE so port conflicts log clear diagnostics." },
      ],
      syntaxBlocks: [
        `// Production Server Startup + SPA Fallback + Graceful Shutdown\nimport express from "express";\nimport path from "node:path";\n\nconst app = express();\napp.get("/api/health", (_req, res) => res.json({ status: "healthy" }));\n\n// Serve React SPA build after API routes\napp.use(express.static(path.join(process.cwd(), "dist")));\napp.get("*", (_req, res) => {\n  res.sendFile(path.join(process.cwd(), "dist", "index.html"));\n});\n\nconst PORT = Number(process.env.PORT) || 3000;\nconst server = app.listen(PORT, () => console.log("Listening on port", PORT));\n\nprocess.on("SIGTERM", () => {\n  server.close(() => {\n    console.log("HTTP server closed cleanly.");\n    process.exit(0);\n  });\n});`,
      ],
      examples:
        "Example 1 — Ordering Bug That Breaks Every API:\nIf `app.get('*', ...)` is mounted BEFORE `app.get('/api/courses', ...)`, Express intercepts `/api/courses` and returns `index.html` instead of JSON!\n\nExample 2 — 404 Only for `/api/*`:\n`app.use('/api/*', (_req, res) => res.status(404).json({ error: 'API route not found' }));` before the HTML SPA fallback ensures API typos return proper 404 JSON.",
      practicalDemo:
        "Write an Express bootstrap script binding `process.env.PORT`, returning JSON 404 on unknown `/api/*` paths, serving `dist/`, and closing cleanly on `SIGTERM`.",
      realWorldUseCases:
        "Zero-downtime Docker rolling deploys, serving Vite SPAs + Express APIs on a single domain, and PM2 cluster servers.",
      summary:
        "Register API routes before static/SPA fallbacks and implement graceful SIGTERM shutdowns for zero-drop deploys.",
    },
    "Routing": {
      introduction:
        "Routing determines how Express maps HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) and URL patterns to specific controller functions cleanly across dozens of endpoints.",
      explanation:
        "Use `express.Router()` to split endpoints by feature (`routes/courses.js`, `routes/auth.js`) and mount them cleanly via `app.use('/api/courses', coursesRouter)`. Capture dynamic URL segments with route params (`:slug`, `:topicId` via `req.params`) and optional filters/pagination with query parameters (`?category=Web&page=2` via `req.query`). Put static routes like `/courses/featured` BEFORE dynamic `/courses/:slug`, otherwise Express treats `'featured'` as `:slug`!",
      concepts: [
        { term: "Modular express.Router()", detail: "Isolate each resource domain into its own router file and mount it under a prefix." },
        { term: "Route Parameters (req.params)", detail: "GET /courses/:slug/topics/:id extracts { slug, id } automatically." },
        { term: "Query Strings (req.query)", detail: "GET /courses?search=py&limit=10 populates req.query = { search: 'py', limit: '10' }." },
        { term: "Specific Before Dynamic Order", detail: "Always register /users/me BEFORE /users/:id so 'me' isn't captured as :id." },
      ],
      syntaxBlocks: [
        `// routes/courses.js — Modular Feature Router\nimport { Router } from "express";\nexport const coursesRouter = Router();\n\n// Static path MUST come before :slug!\ncoursesRouter.get("/featured", (_req, res) => {\n  res.json({ featured: ["HTML", "Python", "AI"] });\n});\n\n// Route with :slug param + optional ?category query\ncoursesRouter.get("/", (req, res) => {\n  const { category, search = "" } = req.query;\n  res.json({ filterCategory: category || "ALL", search });\n});\n\ncoursesRouter.get("/:slug", (req, res) => {\n  res.json({ courseSlug: req.params.slug });\n});`,
        `// Mounting Modular Routers in app.js\nimport { coursesRouter } from "./routes/courses.js";\napp.use("/api/courses", coursesRouter);`,
      ],
      examples:
        "Example 1 — Classic `:id` Collision Bug:\nIf `router.get('/:id', getUserById)` is written above `router.get('/me', getProfile)`, requesting `GET /api/users/me` calls `getUserById('me')` -> 404/crash!\n\nExample 2 — Chaining Same Path Methods:\n`router.route('/:id').get(getOne).patch(updateOne).delete(removeOne);` eliminates repeating `'/:id'`. ",
      practicalDemo:
        "Build a modular `studentsRouter` mounted at `/api/students` supporting `/stats` (static), `/` (with `?domain=` query), `/:id` (param), and POST `/`.",
      realWorldUseCases:
        "Clean multi-resource APIs (courses, users, exams, certificates), REST versioning (`/api/v1/...`), and admin sub-routers.",
      summary:
        "Organize endpoints with express.Router(), separate static routes ahead of :param routes, and keep filters in req.query.",
    },
    "Middleware": {
      introduction:
        "Middleware functions are the heart of Express — functions `(req, res, next)` executed in sequence between an incoming request and its final response, handling logging, authentication, validation, and rate limiting.",
      explanation:
        "Every middleware can: (1) execute code, (2) attach data to `req` (`req.user = ...`), (3) terminate the cycle early (`return res.status(401).json(...)`), or (4) pass control forward by calling `next()`. NEVER both send a response AND call `next()`, or Express crashes with `Cannot set headers after they are sent`! Apply middleware globally (`app.use(logger)`), per router prefix (`app.use('/api/admin', requireAdmin)`), or directly on single routes.",
      concepts: [
        { term: "The (req, res, next) Signature", detail: "Calling next() moves forward; calling next(err) jumps straight to error-handling middleware." },
        { term: "Global vs Router vs Route-Level", detail: "Apply JSON parsing globally, requireAuth to /api/student, and rateLimitLogin strictly to POST /login." },
        { term: "Short-Circuiting Early", detail: "Unauthorized requests stop immediately with return res.status(401).json(...) without calling next()." },
        { term: "Hanging Request Bug", detail: "Forgetting both res.send/json AND next() leaves the client loading forever until timeout." },
      ],
      syntaxBlocks: [
        `// 1. Global Timing & Request Logger Middleware\nexport function requestLogger(req, res, next) {\n  const start = Date.now();\n  res.on("finish", () => {\n    console.log(\`\${req.method} \${req.originalUrl} -> \${res.statusCode} (\${Date.now() - start}ms)\`);\n  });\n  next(); // MUST call next() so request continues!\n}`,
        `// 2. Role Guard Middleware Attached to Sensitive Routes\nexport function requireRole(role) {\n  return (req, res, next) => {\n    if (!req.user) return res.status(401).json({ error: "Unauthenticated" });\n    if (req.user.role !== role) return res.status(403).json({ error: "Forbidden" });\n    next();\n  };\n}\n\n// Usage: app.post("/api/admin/courses", requireAuth, requireRole("ADMIN"), createCourse);`,
      ],
      examples:
        "Example 1 — Middleware Order Matters:\nIf `app.get('/login', ...)` is registered BEFORE `app.use(express.json())`, `req.body` inside `/login` is `undefined`!\n\nExample 2 — Parametrized Validation Middleware Factory:\n`validateBody(zodSchema)` returns `(req, res, next) => ...`, keeping validation completely reusable across 20 routes!",
      practicalDemo:
        "Write an API latency logger middleware using `res.on('finish')` and a `requireRole('ADMIN')` middleware factory.",
      realWorldUseCases:
        "JWT authentication, RBAC permission gates, Zod schema validation, request timing telemetry, and IP rate limiters.",
      summary:
        "Middleware composes cross-cutting concerns cleanly; either terminate with `return res...` or forward via `next()`, never both.",
    },
    "Request and Response": {
      introduction:
        "Understanding every property of `req` (body, params, query, headers, cookies) and `res` (status codes, JSON, files, cookies, redirects) ensures crisp, predictable client-server communication.",
      explanation:
        "Incoming payloads enter via `req.body` (parsed by `express.json()`), `req.params` (URL segments), `req.query` (query parameters — always strings, so cast numbers cleanly with `Number(req.query.page) || 1`!), `req.cookies`, and `req.get('User-Agent')`. Outgoing responses set explicit semantic status codes (`200 OK`, `201 Created`, `204 No Content`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `500 Internal Error`), set secure cookies (`res.cookie(..., { httpOnly: true })`), and return structured JSON (`res.status(201).json(...)`).",
      concepts: [
        { term: "Three Input Channels", detail: "req.params (resource identity), req.query (filter/sort/page), req.body (create/update payload)." },
        { term: "Semantic HTTP Status Codes", detail: "Never return 200 OK for errors! Use 201 for created, 400 for validation, 401/403 for auth, 404 for missing." },
        { term: "Setting & Clearing Cookies", detail: "res.cookie(name, val, { httpOnly: true, sameSite: 'lax', maxAge }) and res.clearCookie()." },
        { term: "Downloads & Redirects", detail: "res.download(path) streams attachments; res.redirect(302, url) handles OAuth/payment redirects." },
      ],
      syntaxBlocks: [
        `// Inspecting Request Inputs & Returning Structured Status + JSON\napp.post("/api/enrollments", (req, res) => {\n  const { courseSlug } = req.body;\n  const source = req.query.ref || "catalog";\n  const userAgent = req.get("user-agent") || "unknown";\n\n  if (!courseSlug) {\n    return res.status(400).json({ error: "courseSlug is required" });\n  }\n  return res.status(201).json({ enrolled: true, courseSlug, source, userAgent });\n});`,
        `// Setting & Clearing Secure Session Cookies\napp.post("/api/login", (_req, res) => {\n  res.cookie("vinix_sid", "signed-jwt-token", {\n    httpOnly: true,\n    sameSite: "lax",\n    secure: process.env.NODE_ENV === "production",\n    maxAge: 7 * 24 * 60 * 60 * 1000,\n  });\n  res.status(200).json({ loggedIn: true });\n});`,
      ],
      examples:
        "Example 1 — Query String Number Casting:\n`GET /api/courses?page=2` sets `req.query.page === '2'` (a string!). Adding `+ 1` without `Number()` gives `'21'` instead of `3`!\n\nExample 2 — Sending 204 No Content on DELETE:\n`res.status(204).end();` cleanly signals successful deletion with empty body.",
      practicalDemo:
        "Write an Express handler validating `req.body`, parsing numeric `req.query.limit`, setting an `httpOnly` cookie, and returning `201` JSON.",
      realWorldUseCases:
        "Paginated search APIs, cookie-based login/logout flows, PDF certificate downloads (`res.download`), and form submission endpoints.",
      summary:
        "Validate and cast req inputs cleanly, pair every response with accurate HTTP status codes, and protect cookies with httpOnly.",
    },
    "REST API": {
      introduction:
        "REST (Representational State Transfer) establishes universal conventions for designing clean, predictable HTTP APIs using resource-based URLs, HTTP verbs, and consistent JSON schemas.",
      explanation:
        "Design URLs around plural nouns (`/api/courses`, `/api/students/:id/enrollments`), NOT verbs (`/api/getStudents` or `/api/deleteCourse`) — the HTTP method expresses the action (`GET` read, `POST` create, `PUT` full replace, `PATCH` partial update, `DELETE` remove). Safe/idempotent semantics matter: calling `GET`, `PUT`, or `DELETE` multiple times leaves server state identical, while `POST` creates a new resource each time. Support filtering, sorting, and pagination via query strings (`?domain=AI&sort=-score&page=1&limit=20`).",
      concepts: [
        { term: "Noun-Based Resource URIs", detail: "Use plural nouns (/api/courses, /api/users/:id) instead of action verbs in URLs." },
        { term: "PUT vs PATCH Semantics", detail: "PUT replaces the entire resource representation; PATCH applies partial updates (e.g. only email or score)." },
        { term: "Idempotency Principle", detail: "GET, PUT, and DELETE can retry safely without creating duplicate records; POST creates new items." },
        { term: "Pagination & Envelope Consistency", detail: "Return { items, page, total, totalPages } and consistent { error, code } structures on failure." },
      ],
      syntaxBlocks: [
        `// RESTful Resource Endpoints for /api/courses\nimport { Router } from "express";\nconst r = Router();\n\nr.get("/",           listCourses);     // 200 { courses, total }\nr.get("/:slug",      getCourse);       // 200 { course } | 404\nr.post("/",          createCourse);    // 201 { course }\nr.patch("/:slug",    updateCourse);    // 200 { course }\nr.delete("/:slug",   deleteCourse);    // 204 No Content`,
        `// Validating Payloads Cleanly with Zod in REST Handlers\nimport { z } from "zod";\nconst CreateTopicSchema = z.object({\n  title: z.string().min(3).max(120),\n  order: z.number().int().positive(),\n});\n\nfunction createTopic(req, res) {\n  const parsed = CreateTopicSchema.safeParse(req.body);\n  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });\n  return res.status(201).json({ topic: parsed.data });\n}`,
      ],
      examples:
        "Example 1 — Filtering + Pagination URL Design:\n`GET /api/students?domain=Python&page=2&limit=10` returns `{ items: [...], page: 2, limit: 10, total: 45 }`.\n\nExample 2 — Nested Resource URI:\n`POST /api/courses/html/enroll` clearly models enrolling the authenticated user into the `html` course.",
      practicalDemo:
        "Design a complete REST endpoint table + Express router with Zod input validation for a `certificates` resource (list, verify by code, issue, revoke).",
      realWorldUseCases:
        "Public developer APIs, mobile + React web unified backends, Stripe/Twilio webhooks, and microservices.",
      summary:
        "Stick to plural noun endpoints, accurate HTTP verbs (GET/POST/PATCH/DELETE), schema validation, and paginated envelopes.",
    },
    "Database Integration": {
      introduction:
        "Express routes stay thin and clean when database calls live in dedicated service/Prisma layers backed by a singleton database client and proper error translation.",
      explanation:
        "Instantiate ONE global PrismaClient (or pg Pool) in `src/lib/prisma.ts` and import it everywhere — NEVER instantiate `new PrismaClient()` inside route handlers or hot-reloads quickly exhaust PostgreSQL `max_connections`! Validate inputs before querying, run related updates inside `prisma.$transaction(...)` when atomicity is needed (e.g., marking final exam passed + issuing certificate together), and select only safe columns (`omit` / `select` excluding `passwordHash`).",
      concepts: [
        { term: "Singleton Prisma / Pool Pattern", detail: "Cache one client instance across modules/hot-reloads to respect connection_limit." },
        { term: "Thin Controllers, Fat Services", detail: "Keep Express req/res handling separate from complex Prisma/SQL queries." },
        { term: "Atomic Transactions ($transaction)", detail: "Ensure multi-table writes (exam result + certificate row) commit together cleanly." },
        { term: "Safe Column Projections", detail: "Always exclude passwordHash via explicit Prisma `select` when returning user objects." },
      ],
      syntaxBlocks: [
        `// src/lib/prisma.ts — Safe Singleton Database Client\nimport { PrismaClient } from "@prisma/client";\nconst globalForPrisma = globalThis;\n\nexport const prisma = globalForPrisma.__prisma || new PrismaClient();\nif (process.env.NODE_ENV !== "production") globalForPrisma.__prisma = prisma;`,
        `// Express Route Using Atomic Transaction & Safe User Projection\napp.post("/api/courses/:slug/complete", requireAuth, async (req, res, next) => {\n  try {\n    const result = await prisma.$transaction(async (tx) => {\n      const cert = await tx.certificate.create({\n        data: { userId: req.user.id, courseSlug: req.params.slug, code: "VNX-2026" },\n      });\n      await tx.enrollment.updateMany({\n        where: { userId: req.user.id, course: { slug: req.params.slug } },\n        data: { completed: true },\n      });\n      return cert;\n    });\n    res.status(201).json({ certificate: result });\n  } catch (err) { next(err); }\n});`,
      ],
      examples:
        "Example 1 — Never Leak passwordHash in API JSON:\n`await prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, role: true } })` ensures passwordHash never leaves the database!\n\nExample 2 — Preventing N+1 Queries:\nUse `include: { modules: { include: { topics: true } } }` in one query instead of looping `for (mod of mods) await prisma.topic.findMany(...)`.",
      practicalDemo:
        "Write an Express POST endpoint wrapped in `prisma.$transaction` with error forwarding via `next(err)` and safe user column projection.",
      realWorldUseCases:
        "Transactional exam certification, inventory checkout, multi-tenant dashboards, and fast relational API lookups.",
      summary:
        "Share a single DB pool, project out sensitive columns, batch nested reads cleanly, and wrap multi-step writes in transactions.",
    },
    "Authentication": {
      introduction:
        "Securing Express endpoints requires complete signup/login/logout/session flows combining bcrypt hashing, JWT signing inside HttpOnly cookies, and Express auth/role middleware.",
      explanation:
        "When users register, hash passwords cleanly (`bcrypt.hash(password, 12)`), normalize emails (`.trim().toLowerCase()`), and reject duplicates with `409 Conflict`. On login, compare hashes, issue a signed JWT inside an `httpOnly` cookie (`res.cookie`), and implement `GET /api/auth/me` so the React SPA restores user sessions silently on refresh. Support `POST /api/auth/logout` via `res.clearCookie()`, and split `requireAuth` (checks login) from `requireAdmin` (checks role).",
      concepts: [
        { term: "Normalized Emails + bcrypt Hash", detail: "Always lowercase/trim emails before lookup/insert so 'User@A.com' and 'user@a.com' never duplicate." },
        { term: "JWT Inside HttpOnly Cookie", detail: "Shields session tokens from client-side XSS theft while working seamlessly with browser credentials." },
        { term: "Session Hydration (/api/auth/me)", detail: "Frontend fetches /me on mount to keep logged-in state across reloads cleanly." },
        { term: "RBAC Middleware Chain", detail: "Chain [requireAuth, requireAdmin] cleanly on admin management endpoints." },
      ],
      syntaxBlocks: [
        `// Complete Express Login + Me + Logout Endpoints\napp.post("/api/auth/login", async (req, res, next) => {\n  try {\n    const email = String(req.body.email || "").trim().toLowerCase();\n    const user = await prisma.user.findUnique({ where: { email } });\n    if (!user || !(await bcrypt.compare(req.body.password || "", user.passwordHash))) {\n      return res.status(401).json({ error: "Invalid credentials" });\n    }\n    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });\n    res.cookie("vinix_token", token, { httpOnly: true, sameSite: "lax", maxAge: 604800000 });\n    res.json({ user: { id: user.id, name: user.name, role: user.role } });\n  } catch (err) { next(err); }\n});`,
        `app.post("/api/auth/logout", (_req, res) => {\n  res.clearCookie("vinix_token");\n  res.json({ ok: true });\n});`,
      ],
      examples:
        "Example 1 — Cookie Expiry Matches JWT Expiry:\nSet cookie `maxAge: 7 * 24 * 60 * 60 * 1000` to match JWT `expiresIn: '7d'` so cookies don't vanish early or linger dead.\n\nExample 2 — Rotating Secrets Invalidates Compromised Sessions:\nChanging `JWT_SECRET` (or tracking `tokenVersion`) forces compromised tokens out immediately.",
      practicalDemo:
        "Write Express `/register`, `/login`, `/me`, and `/logout` handlers normalizing emails and using bcrypt + HttpOnly JWT cookies.",
      realWorldUseCases:
        "Student/Admin LMS portals, SaaS multi-role dashboards, protected paid API endpoints, and mobile bearer token auth.",
      summary:
        "Normalize emails, hash passwords with bcrypt, keep JWTs inside HttpOnly cookies, and separate requireAuth from requireAdmin.",
    },
    "Error Handling": {
      introduction:
        "Unhandled promise rejections or stack traces leaked to users make APIs fragile and insecure. Centralized Express error-handling middleware catches every failure gracefully and returns consistent JSON responses.",
      explanation:
        "Express identifies an Error Handler purely by having **4 parameters**: `(err, req, res, next)` — mounted AFTER all routes! Create a small `AppError` class holding `statusCode` (e.g., 404, 409) and `message`. In Express 4 async handlers, ALWAYS wrap or use an `asyncHandler` helper calling `next(err)` on rejected promises (Express 5 handles async rejections natively). Never expose `err.stack` to clients when `NODE_ENV === 'production'` — log stacks internally and send safe error messages externally.",
      concepts: [
        { term: "4-Argument Error Signature", detail: "app.use((err, req, res, next) => ...) MUST stay last in app.js and keep all 4 args (even unused next)." },
        { term: "Custom AppError Class", detail: "Carries HTTP statusCode cleanly (e.g., throw new AppError('Course not found', 404))." },
        { term: "asyncHandler Wrapper", detail: "Catches async route rejections and forwards to next(err) cleanly without repetitive try/catch blocks." },
        { term: "Safe Production Responses", detail: "Log full stack traces to server logs; return clean { error } JSON to clients in production." },
      ],
      syntaxBlocks: [
        `// Custom AppError + asyncHandler Utility\nexport class AppError extends Error {\n  constructor(message, statusCode = 500) {\n    super(message);\n    this.statusCode = statusCode;\n  }\n}\n\nexport const asyncHandler = (fn) => (req, res, next) =>\n  Promise.resolve(fn(req, res, next)).catch(next);`,
        `// Centralized 4-Arg Error Middleware (Register LAST in app.js!)\nexport function errorHandler(err, _req, res, _next) {\n  const status = err.statusCode || 500;\n  console.error(\`[\${status}] \${err.message}\`, process.env.NODE_ENV !== "production" ? err.stack : "");\n\n  res.status(status).json({\n    error: status === 500 && process.env.NODE_ENV === "production"\n      ? "Internal server error"\n      : err.message,\n  });\n}`,
      ],
      examples:
        "Example 1 — Why Removing Unused `_next` Breaks Error Handler:\nWriting `(err, req, res)` (3 args) makes Express treat it as a normal middleware, so errors skip it completely! Keep all 4 parameters `(err, req, res, _next)`!\n\nExample 2 — Clean Controller with asyncHandler:\n`router.get('/:id', asyncHandler(async (req, res) => { const item = await find(req.params.id); if (!item) throw new AppError('Not found', 404); res.json(item); }));`",
      practicalDemo:
        "Create `AppError`, `asyncHandler`, and a centralized 4-argument Express `errorHandler` handling both 404 operational errors and unexpected 500 errors.",
      realWorldUseCases:
        "Zero-crash async APIs, consistent frontend error toast messages, Sentry error tracking integration, and clean validation feedback.",
      summary:
        "Centralize error responses in a 4-arg handler at the bottom of app.js and forward async errors cleanly with asyncHandler.",
    },
    "Security": {
      introduction:
        "Exposing an Express API to the public internet attracts automated scanners testing for brute-force logins, XSS, CSRF, huge JSON bombs, and missing security headers — solid Express security hardens every layer.",
      explanation:
        "Start with `helmet()` to set critical HTTP headers (`X-Content-Type-Options`, `X-Frame-Options`, HSTS, strict CSP) and disable `X-Powered-By` so attackers can't fingerprint Express easily. Enforce strict CORS allowlists (never reflect arbitrary `Origin` headers with `credentials: true`), add `express-rate-limit` on `/api/auth/login` (e.g., max 10 tries / 15 min) to stop credential stuffing, cap JSON bodies (`express.json({ limit: '100kb' })`), and validate all incoming schemas strictly with Zod to strip unexpected fields (mass-assignment defense).",
      concepts: [
        { term: "Helmet Security Headers", detail: "Sets 10+ defensive browser headers in one line and hides X-Powered-By fingerprinting." },
        { term: "Rate Limiting Brute-Force", detail: "Throttle /login and /register endpoints per IP via express-rate-limit." },
        { term: "Strict CORS & Cookie SameSite", detail: "Whitelist trusted frontend origins explicitly and enforce sameSite: 'lax' or 'strict'." },
        { term: "Payload Limits & Mass Assignment", detail: "Cap body size with express.json({ limit }) and pick explicit fields instead of passing raw req.body to DB!" },
      ],
      syntaxBlocks: [
        `// Express Security Hardening Stack\nimport helmet from "helmet";\nimport rateLimit from "express-rate-limit";\nimport cors from "cors";\n\napp.disable("x-powered-by");\napp.use(helmet());\napp.use(cors({ origin: ["https://vinix.in"], credentials: true }));\napp.use(express.json({ limit: "256kb" }));\n\nconst authLimiter = rateLimit({\n  windowMs: 15 * 60 * 1000,\n  max: 15,\n  message: { error: "Too many login attempts. Try again in 15 minutes." }\n});\napp.use("/api/auth/login", authLimiter);`,
        `// Mass Assignment Defense: Pick Fields Explicitly (NEVER pass raw req.body to DB!)\n// BAD:  await prisma.user.create({ data: req.body }); // User sends role: "ADMIN"!\n// GOOD: const { name, email } = parsedSchema.data;\nawait prisma.user.create({ data: { name, email, role: "STUDENT" } });`,
      ],
      examples:
        "Example 1 — Privilege Escalation via Mass Assignment:\nIf a signup route passes raw `req.body` into Prisma/Mongoose, a malicious request sending `{ name, email, password, role: 'ADMIN' }` grants themselves admin access! Always extract allowlisted fields only.\n\nExample 2 — ReDoS & Body Size DoS:\nSetting `limit: '256kb'` stops attackers from crashing Node RAM with a 500MB JSON POST body.",
      practicalDemo:
        "Write an Express security configuration combining `helmet()`, allowlisted `cors`, a 10-req/15min rate limiter on `/api/auth`, and mass-assignment-safe field extraction.",
      realWorldUseCases:
        "Hardening production SaaS APIs, OWASP Top 10 compliance, stopping login brute-force bots, and PCI/SOC2 readiness.",
      summary:
        "Layer Helmet headers, strict CORS, body size caps, login rate limits, and allowlisted Zod validation to keep Express APIs resilient.",
    },
    "Deployment": {
      introduction:
        "Shipping Express cleanly to production requires compiling builds, running servers under process supervisors (PM2 or Docker), putting HTTPS reverse proxies (Nginx/Cloudflare) in front, and automating health checks.",
      explanation:
        "Never run dev tools (`tsx watch`, `nodemon`) in production — build TypeScript/Vite assets first (`npm run build`), set `NODE_ENV=production` (which enables Express internal view caching and hides stack traces), and run under PM2 (`pm2 start dist/server.js -i max` for multi-core clustering) or a multi-stage Dockerfile. Expose a fast `GET /api/health` endpoint checking DB connectivity for uptime monitors and load balancers, and put Nginx in front to terminate TLS (SSL certificates via Certbot) and gzip static assets.",
      concepts: [
        { term: "NODE_ENV=production & Build Step", detail: "Compiles TS/Vite once and activates production Express optimizations cleanly." },
        { term: "PM2 Clustering & Auto-Restart", detail: "pm2 start -i max utilizes all CPU cores and restarts processes automatically after crashes/reboots." },
        { term: "Docker Multi-Stage Images", detail: "Install all deps to build dist/, then copy only runtime dist/ + node_modules into slim alpine runtime." },
        { term: "Nginx Reverse Proxy + TLS", detail: "Terminates HTTPS on port 443 and proxies cleanly to Express on internal localhost:3000." },
      ],
      syntaxBlocks: [
        `# PM2 Production Deployment & Save Startup Commands\nNODE_ENV=production pm2 start dist/server.js --name vinix-api -i max\npm2 save\npm2 startup\npm2 logs vinix-api`,
        `# Multi-Stage Dockerfile for Production Express + Vite App\nFROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:20-alpine\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=builder /app/package*.json ./\nRUN npm ci --omit=dev\nCOPY --from=builder /app/dist ./dist\nEXPOSE 3000\nCMD ["node", "dist/server.js"]`,
      ],
      examples:
        "Example 1 — Nginx Reverse Proxy Block:\n`location / { proxy_pass http://127.0.0.1:3000; proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; }` paired with `app.set('trust proxy', 1)`.\n\nExample 2 — Healthcheck DB Probe:\n`app.get('/api/health', async (_req, res) => { await prisma.$queryRaw\\`SELECT 1\\`; res.json({ status: 'ok' }); });`",
      practicalDemo:
        "Write a production `Dockerfile`, a DB-backed `/api/health` route, and a short checklist for deploying an Express API on a Linux VPS.",
      realWorldUseCases:
        "Deploying on Contabo VPS / AWS EC2 with Nginx + PM2, containerized Kubernetes/Cloud Run deploys, and zero-downtime CI/CD.",
      summary:
        "Compile ahead of time, run with NODE_ENV=production under PM2 or slim Docker containers, proxy over HTTPS, and monitor /api/health.",
    },
    "Mini Project: Complete Student Registration API": {
      introduction:
        "Combine modular Express routers, Zod validation, bcrypt + HttpOnly JWT authentication, PostgreSQL/Prisma integration, Helmet + rate limiting, and centralized 4-arg error handling into a Complete Student Registration API.",
      explanation:
        "Students register cleanly (`POST /api/auth/register` -> Zod check -> normalized email -> bcrypt hash -> safe JSON excluding passwordHash), log in (`POST /api/auth/login` -> rate limited -> HttpOnly cookie), view/update protected profile (`/api/students/me` via `requireAuth`), and fail safely through centralized error middleware.",
      concepts: [
        { term: "End-to-End Auth Pipeline", detail: "Register -> bcrypt -> Login -> HttpOnly JWT -> Protected Profile -> Logout." },
        { term: "Strict Zod Validation + Safe Selection", detail: "Block extra fields (mass-assignment safe) and never serialize passwordHash." },
        { term: "Layered Router + Error Middleware", detail: "asyncHandler forwards DB errors cleanly to the 4-argument handler." },
        { term: "Production Security Stack", detail: "Helmet, CORS credentials, JSON size limit, and auth rate limiting." },
      ],
      syntaxBlocks: [
        `// Complete Student Registration API Core (Express + Zod + bcrypt + JWT)\nimport express from "express";\nimport helmet from "helmet";\nimport bcrypt from "bcryptjs";\nimport jwt from "jsonwebtoken";\nimport { z } from "zod";\n\nconst app = express();\napp.use(helmet());\napp.use(express.json({ limit: "200kb" }));\n\nconst RegisterSchema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(6) });\nconst users = [];\n\napp.post("/api/students/register", async (req, res, next) => {\n  try {\n    const parsed = RegisterSchema.safeParse(req.body);\n    if (!parsed.success) return res.status(400).json({ error: "Invalid fields" });\n    const email = parsed.data.email.toLowerCase();\n    if (users.some(u => u.email === email)) return res.status(409).json({ error: "Email already exists" });\n    const passwordHash = await bcrypt.hash(parsed.data.password, 10);\n    const student = { id: users.length + 1, name: parsed.data.name, email, role: "STUDENT", passwordHash };\n    users.push(student);\n    const token = jwt.sign({ id: student.id, role: student.role }, process.env.JWT_SECRET || "dev-secret", { expiresIn: "7d" });\n    res.cookie("token", token, { httpOnly: true, sameSite: "lax" });\n    res.status(201).json({ student: { id: student.id, name: student.name, email: student.email, role: student.role } });\n  } catch (err) { next(err); }\n});\n\napp.use((err, _req, res, _next) => res.status(500).json({ error: err.message }));`,
      ],
      examples:
        "Example 1 — Verified Registration Flow:\nInvalid password (<6 chars) -> `400`; duplicate email -> `409`; valid signup -> bcrypt hashed, JWT cookie set, `201 Created` returns `{ student: { id, name, email, role } }` with ZERO passwordHash exposed.",
      practicalDemo:
        "Complete the Student Registration API by adding `POST /api/students/login` and protected `GET /api/students/me` with `requireAuth`, and submit your solution in the Practical Lab.",
      realWorldUseCases:
        "Production SaaS onboarding APIs, EdTech student portals, and full-stack portfolio backends.",
      summary:
        "You have completed Express.js! Pass the module quiz and final exam to earn your verified Express.js credential.",
    },
  },
};
