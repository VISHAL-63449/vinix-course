import type { RichTopicContent } from "./web-frontend";

export const DEEP_MONGO_SQL: Record<string, Record<string, RichTopicContent>> = {
  MongoDB: {
    "Introduction": {
      introduction:
        "MongoDB is a general-purpose, distributed NoSQL document database engineered to store semi-structured data as self-contained JSON-like records rather than splitting entities across rigid relational tables. Instead of forcing application objects through complex Object-Relational Mapping (ORM) layers and multi-table JOINs, MongoDB persists complete business entities—such as a student profile along with their nested address and array of enrolled modules—inside a single atomic document.\n\nUnder the hood, MongoDB stores data in BSON (Binary JSON), a binary-encoded serialization format that preserves JSON's hierarchical readability while adding native support for rich data types like 64-bit integers, IEEE 754 decimals (`Decimal128`), binary buffers, UTC timestamps (`ISODate`), and globally unique `ObjectId` identifiers. Coupled with native replica sets for high availability and horizontal sharding across commodity servers, MongoDB powers modern event-driven APIs, real-time analytics, and fast-evolving SaaS platforms.",
      explanation:
        "### How It Works\nMongoDB replaces the relational model's fixed rows and columns with a flexible hierarchy of **Databases -> Collections -> Documents**. When a client application sends a JavaScript or Python object to MongoDB, the driver encodes it into BSON before transmitting it over TCP using the MongoDB Wire Protocol. The WiredTiger storage engine then compresses BSON pages on disk (using Snappy or zstd) and maintains an in-memory cache for hot working sets.\n\n- **Document Model vs Tables:** Relational tables normalize an entity across parent and child tables (e.g., `orders` and `order_items`) and reconstruct them at read time via expensive JOINs. MongoDB co-locates related sub-data inside nested objects and arrays so a single disk seek retrieves the entire aggregate.\n- **JSON vs BSON:** Standard JSON only supports six types (string, number, boolean, null, object, array) and lacks native dates or high-precision currency decimals. BSON adds length prefixes for rapid field traversal without parsing the entire document and supports `ObjectId`, `ISODate`, `Decimal128`, `Int32`/`Int64`, and `BinData`.\n- **Horizontal Sharding:** When a dataset outgrows a single machine's RAM and disk IOPS, MongoDB partitions collections across multiple shards using a shard key (hashed or ranged), allowing write throughput and storage capacity to scale linearly.\n\n### Key Comparison / Rules\n- **Schema Flexibility:** Documents in the same collection can evolve independently without downtime-heavy `ALTER TABLE` locks, though production systems still enforce boundaries with `$jsonSchema` validation.\n- **Atomicity Boundary:** Writes to a single document—even across deeply nested arrays—are guaranteed atomic in MongoDB, eliminating the need for multi-table transactions in most OLTP workflows.\n- **When to Choose MongoDB vs SQL:** Favor MongoDB for polymorphic catalogs, hierarchical JSON payloads, high-velocity ingestion, and rapidly iterating schemas; favor SQL when complex ad-hoc multi-entity reporting and strict tabular normalization dominate.\n\n### Common Mistakes & Fixes\n- **Mistake:** Modeling MongoDB collections identically to normalized 3NF SQL tables and joining everything at read time with `$lookup`. **Fix:** Design documents around your application's access patterns—embed data that is read and updated together.\n- **Mistake:** Treating \"schemaless\" as \"designless\" and storing inconsistent field names (`userId` vs `user_id`) in the same collection. **Fix:** Standardize naming conventions and attach `$jsonSchema` validators at the collection level.",
      concepts: [
        {
          term: "Document Data Model",
          detail:
            "Data is stored as self-contained key-value trees containing scalars, embedded subdocuments, and arrays. Co-locating related fields optimizes read locality and aligns directly with in-memory application objects.",
        },
        {
          term: "BSON (Binary JSON)",
          detail:
            "A binary-encoded superset of JSON used internally by MongoDB for storage and network transport. It adds explicit type metadata, length prefixes for O(1) field skipping, and specialized types like ObjectId, ISODate, and Decimal128.",
        },
        {
          term: "WiredTiger Storage Engine",
          detail:
            "MongoDB's default storage engine providing document-level concurrency control, checkpoints, write-ahead journaling, and block compression. Multiple clients can update different documents in the same collection concurrently without table-level locks.",
        },
        {
          term: "Replica Set",
          detail:
            "A cluster of mongod nodes (typically three or more) maintaining identical copies of data via an operations log (oplog). One Primary handles writes while Secondaries replicate asynchronously and elect a new Primary automatically during hardware failure.",
        },
        {
          term: "Horizontal Sharding",
          detail:
            "Distributes subsets of a collection (chunks) across independent shard clusters based on a chosen shard key. A mongos query router directs client requests to the exact shard(s) holding the target data.",
        },
        {
          term: "Impedance Mismatch",
          detail:
            "The friction caused by translating hierarchical object graphs in application memory into flat relational tables and back. Document databases largely eliminate this translation overhead for JSON-centric APIs.",
        },
      ],
      syntaxBlocks: [
        `// 1. Relational Row vs MongoDB BSON Document Structure
// In SQL: requires 'students', 'student_addresses', and 'student_skills' tables.
// In MongoDB: stored in one self-contained document inside 'students':
{
  "_id": ObjectId("674a1c8e9f1b2c0012a4b501"),
  "fullName": "Ananya Iyer",
  "email": "ananya@vinix.edu",
  "gpa": NumberDecimal("9.42"),
  "skills": ["TypeScript", "MongoDB", "Docker"],
  "address": {
    "city": "Chennai",
    "postalCode": "600001"
  },
  "enrolledAt": ISODate("2026-07-15T09:30:00Z")
}`,
        `// 2. Inspecting Cluster Topology & Storage Engine in mongosh
db.serverStatus().storageEngine
// Checks whether WiredTiger is active and reports cache usage

rs.status()
// Displays Replica Set members (PRIMARY / SECONDARY) and replication lag`,
        `// 3. Conceptual Sharding Configuration (mongos Admin Shell)
sh.enableSharding("vinix_lms")
sh.shardCollection("vinix_lms.activity_logs", { "tenantId": "hashed" })
// Distributes log writes evenly across shards using a hashed shard key`,
      ],
      examples:
        "Example 1 — Single-Read E-Commerce Product Page:\ndb.products.findOne({ sku: \"LAP-900\" })\n// Result Output: { _id: ObjectId(\"...\"), sku: \"LAP-900\", specs: { cpu: \"M4\", ramGB: 32 }, reviews: [{ user: \"Rohan\", rating: 5 }] } — zero JOINs required.\n\nExample 2 — Polymorphic Catalog Items in One Collection:\ndb.catalog.insertMany([\n  { type: \"ebook\", title: \"MongoDB Internals\", fileSizeMB: 18 },\n  { type: \"hardware\", title: \"USB-C Hub\", weightGrams: 120, ports: 7 }\n])\n// Result Output: { acknowledged: true, insertedIds: { '0': ObjectId(...), '1': ObjectId(...) } }\n\nExample 3 — Checking BSON Type Storage Precision:\ndb.ledger.insertOne({ invoice: \"INV-101\", amount: NumberDecimal(\"1999.95\") })\n// Result Output: { acknowledged: true, insertedId: ObjectId(...) } — avoids binary floating-point rounding drift.",
      practicalDemo:
        "1. Draw an entity diagram for an online course platform showing how `students`, `enrollments`, and `progress` would span 4 SQL tables.\n2. Redesign the primary `studentProfile` view as a single MongoDB BSON document combining scalar metadata, a nested `address` subdocument, and an array of `completedModules`.\n3. Verify every field uses an appropriate BSON type (`ObjectId`, `ISODate`, `Decimal128`, `Boolean`, `Array`).\n4. Identify which query pattern justifies horizontal sharding (e.g., millions of `telemetry_events` keyed by `studentId`).",
      realWorldUseCases:
        "MongoDB excels in high-throughput product catalogs where items have vastly different attributes (electronics vs apparel), real-time user activity feeds, IoT sensor telemetry ingestion, and content management systems storing nested page layouts. Companies like eBay, Bosch, and Coinbase leverage its horizontal sharding and replica sets for globally distributed workloads.",
      summary:
        "MongoDB stores hierarchical data in BSON documents within collections, pairing JSON developer ergonomics with rich native types and distributed scaling. Designing around application read/write patterns avoids unnecessary joins and unlocks high-throughput performance.",
    },

    "Environment Setup": {
      introduction:
        "Setting up a reliable MongoDB development and production workflow requires connecting three core components: the database server (either a local `mongod` daemon or a managed MongoDB Atlas cloud cluster), interactive inspection tools (`mongosh` CLI and MongoDB Compass GUI), and an application driver configured with connection pooling.\n\nWhile beginners often spin up unauthenticated local instances and hardcode connection strings directly into source files, production engineering demands strict separation of credentials via `.env` environment variables, TLS-encrypted `mongodb+srv://` URIs, IP access allowlists, and long-lived connection pools shared across the lifetime of the backend server.",
      explanation:
        "### How It Works\nMongoDB separates the database engine (`mongod`), the interactive JavaScript shell (`mongosh`), and visual tooling (MongoDB Compass). Locally, `mongod` binds to TCP port `27017` and stores data files in `/data/db` (or a configured `dbPath`). In the cloud, **MongoDB Atlas** provisions a managed 3-node replica set accessible via DNS Seed List (`mongodb+srv://`), which automatically discovers cluster topology changes and enforces TLS encryption.\n\n- **mongosh CLI:** Built on Node.js, `mongosh` provides full JavaScript syntax highlighting, autocomplete, and direct execution of database commands (`db`, `rs`, `sh`).\n- **MongoDB Compass:** The official desktop GUI for visually browsing documents, building Aggregation Pipelines stage-by-stage, inspecting index coverage, and analyzing schema distributions.\n- **Connection Pooling & `.env` URIs:** Opening a TCP/TLS handshake and SCRAM-SHA-256 authentication on every HTTP request would crush API latency. Official drivers (`mongodb` Node driver, `PyMongo`, Mongoose) create a reusable connection pool (`maxPoolSize`, default `100`) once at application startup and inject credentials safely from `process.env.MONGO_URI`.\n\n### Key Comparison / Rules\n- **`mongodb://` vs `mongodb+srv://`:** Standard `mongodb://host1:27017,host2:27017` requires listing every replica node manually; `mongodb+srv://cluster0.xyz.mongodb.net/` uses DNS SRV records to resolve all replica members and enable TLS automatically.\n- **Pool Sizing:** Never call `client.connect()` inside an Express route handler; initialize a singleton pool at startup (or cache it globally in serverless environments like Next.js).\n\n### Common Mistakes & Fixes\n- **Mistake:** Committing `.env` or hardcoding `mongodb+srv://admin:Pass123@...` into Git repositories. **Fix:** Add `.env` to `.gitignore`, store a `.env.example` template, and rotate compromised Atlas database users immediately.\n- **Mistake:** Opening a new `MongoClient` per API request, exhausting Atlas's `500` free-tier connection limit. **Fix:** Reuse one singleton `MongoClient` instance across all routes and set `maxPoolSize` appropriately.",
      concepts: [
        {
          term: "MongoDB Atlas",
          detail:
            "A fully managed cloud Database-as-a-Service (DBaaS) running across AWS, GCP, and Azure. It automates replica set provisioning, rolling security patches, point-in-time backups, and TLS certificates.",
        },
        {
          term: "mongosh (MongoDB Shell)",
          detail:
            "The modern interactive CLI shell for MongoDB powered by an embedded Node.js runtime. It allows administrators and developers to run CRUD operations, index builds, and diagnostic explain plans directly.",
        },
        {
          term: "MongoDB Compass",
          detail:
            "The official cross-platform GUI client for inspecting collections, validating schema distributions, and visually constructing multi-stage aggregation pipelines. It also displays real-time server metrics and query execution plans.",
        },
        {
          term: "SRV Connection String (mongodb+srv://)",
          detail:
            "A DNS-based URI format that resolves replica set hostnames and default TLS options from SRV and TXT DNS records. It simplifies client configuration because cluster failovers or node additions require no code changes.",
        },
        {
          term: "Connection Pooling",
          detail:
            "A cache of pre-authenticated TCP sockets maintained by the database driver between the application server and MongoDB. Incoming API requests borrow an idle socket in microseconds and return it after the query completes.",
        },
        {
          term: "SCRAM-SHA-256 Authentication",
          detail:
            "The default challenge-response authentication mechanism used by MongoDB to verify user credentials without sending plaintext passwords over the wire. Always pair it with TLS encryption and least-privilege role assignments.",
        },
      ],
      syntaxBlocks: [
        `// 1. Connecting via mongosh CLI (Local vs Atlas SRV)
mongosh "mongodb://127.0.0.1:27017/vinix_lms"

mongosh "mongodb+srv://cluster0.abcde.mongodb.net/vinix_lms" --username app_writer`,
        `// 2. Secure .env Configuration (Never Commit to Git!)
# .env
MONGO_URI="mongodb+srv://vinix_api:StrongSecret99@cluster0.abcde.mongodb.net/vinix_lms?retryWrites=true&w=majority"
MONGO_MAX_POOL_SIZE=25`,
        `// 3. Node.js Singleton Connection Pool (db.ts)
import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI ?? "";
if (!uri) throw new Error("Missing MONGO_URI environment variable");

export const client = new MongoClient(uri, {
  maxPoolSize: 25,
  minPoolSize: 5,
  serverSelectionTimeoutMS: 5000,
});

export async function getDatabase() {
  await client.connect(); // Idempotent in v5+/v6+ driver; reuses open pool
  return client.db("vinix_lms");
}`,
      ],
      examples:
        "Example 1 — Verifying Connectivity via Ping Command:\ndb.adminCommand({ ping: 1 })\n// Result Output: { ok: 1 }\n\nExample 2 — Inspecting Active Connection Pool & Client Metadata:\ndb.currentOp({ active: true })\n// Result Output: { inprog: [{ op: \"command\", ns: \"vinix_lms.$cmd\", client: \"127.0.0.1:54312\" }], ok: 1 }\n\nExample 3 — Checking Server Build & Host Environment:\ndb.hostInfo().system\n// Result Output: { currentTime: ISODate(...), hostname: \"dev-workstation\", cpuAddrSize: 64, memSizeMB: 16384 }",
      practicalDemo:
        "1. Install MongoDB Community Server (or provision a free M0 cluster on MongoDB Atlas) and whitelist your current IP address.\n2. Connect with `mongosh` and run `db.adminCommand({ ping: 1 })` to verify handshake and authentication.\n3. Connect MongoDB Compass using the exact same URI and confirm you can browse databases visually.\n4. Store the URI in a `.env` file, add `.env` to `.gitignore`, and verify a Node.js script connects using a pooled `MongoClient`.",
      realWorldUseCases:
        "Every production Express, NestJS, FastAPI, or Next.js backend relying on MongoDB initializes a singleton pooled client from environment secrets injected by Docker, Kubernetes, or Vercel. Developers pair Compass locally with Atlas production read-only roles to debug slow queries safely.",
      summary:
        "Pair local or Atlas MongoDB clusters with `mongosh` and Compass for diagnostics, keep credentials strictly inside `.env` files, and maintain a singleton connection pool in application code to prevent socket exhaustion.",
    },

    "Database": {
      introduction:
        "In MongoDB, a **database** acts as a top-level namespace holding a group of related collections, along with its own independent disk files, user permissions, and index metadata. Unlike SQL engines where `CREATE DATABASE` immediately allocates catalog entries and tablespaces on disk, MongoDB uses **lazy creation**: switching to a database in `mongosh` merely sets a context pointer until you write your first document.\n\nUnderstanding how MongoDB manages database lifecycle commands (`use`, `show dbs`, `db.stats()`, and `db.dropDatabase()`) is essential for cleanly isolating development, staging, automated test suites, and multi-tenant environments without polluting shared clusters or accidentally wiping production data.",
      explanation:
        "### How It Works\nWhen you execute `use vinix_staging` in `mongosh`, the shell switches the global `db` variable to reference `vinix_staging`, even if that database does not yet exist on the server. Because MongoDB performs lazy initialization, running `show dbs` immediately afterward will **not** list `vinix_staging`. Only after a collection is explicitly created or a document is inserted does WiredTiger allocate namespaces and persist metadata so `show dbs` displays the database.\n\n- **`show dbs` / `adminCommand({ listDatabases: 1 })`:** Lists all non-empty databases along with their cumulative on-disk storage footprint.\n- **`db.stats()`:** Returns critical operational metrics for the active database, including `collections`, `objects` (document count), `dataSize` (uncompressed BSON bytes), `storageSize` (compressed WiredTiger size on disk), and `indexSize`.\n- **Environment Isolation:** Each logical environment (`vinix_dev`, `vinix_test`, `vinix_prod`) should occupy its own database (or separate Atlas cluster for production) so integration test teardowns never collide with developer seed data.\n- **`db.dropDatabase()`:** Immediately deletes the active database, all its collections, and all associated indexes from disk.\n\n### Key Comparison / Rules\n- **Reserved System Databases:** Every MongoDB deployment contains `admin` (cluster-wide users/roles), `local` (non-replicated node metadata and replica set `oplog.rs`), and `config` (sharded cluster chunk mappings). Never store application collections inside these three databases.\n- **Naming Restrictions:** Database names are case-sensitive on Linux, cannot be empty, must not contain `/ \\ . \" $ * < > : | ?` or spaces, and are capped at 64 characters.\n\n### Common Mistakes & Fixes\n- **Mistake:** Thinking `use my_app` failed because `show dbs` doesn't show `my_app` afterward. **Fix:** Insert at least one document or call `db.createCollection(\"init\")` to materialize the database on disk.\n- **Mistake:** Running `db.dropDatabase()` without checking `db.getName()` first, wiping the wrong environment. **Fix:** Always verify `db.getName()` (or restrict `dropDatabase` privileges in production roles) before executing destructive commands.",
      concepts: [
        {
          term: "Lazy Database Creation",
          detail:
            "MongoDB defers allocating database files until the first collection or document is actually written. Switching context with `use <name>` is an in-memory client operation with zero server side effects.",
        },
        {
          term: "System Databases (admin, local, config)",
          detail:
            "Internal namespaces reserved by MongoDB for authentication, replication oplogs, and sharding metadata. Application data should never be written to these databases to avoid cluster instability.",
        },
        {
          term: "db.stats() Storage Metrics",
          detail:
            "Reports `dataSize` (logical uncompressed BSON size), `storageSize` (physical compressed bytes on disk via WiredTiger), and `indexSize` (total index footprint). Comparing `indexSize` against available RAM guides memory capacity planning.",
        },
        {
          term: "Namespace Isolation",
          detail:
            "Separating dev, QA, staging, and automated CI test runs into distinct database names prevents race conditions and accidental overwrites. Each database can also carry dedicated user roles under RBAC.",
        },
        {
          term: "db.dropDatabase()",
          detail:
            "Irreversibly removes the current database context, every collection inside it, and all index definitions. It should be gated behind role-based permissions in staging and disabled for application users in production.",
        },
        {
          term: "Database Naming Constraints",
          detail:
            "Names are limited to 64 UTF-8 bytes and disallow special filesystem or URI delimiters such as dots, slashes, and dollar signs. Stick to lowercase snake_case names like `vinix_prod` across all operating systems.",
        },
      ],
      syntaxBlocks: [
        `// 1. Lazy Creation Workflow in mongosh
use vinix_sandbox          // Switches context; nothing created on disk yet
show dbs                   // 'vinix_sandbox' is NOT listed yet

db.healthcheck.insertOne({ status: "ok", createdAt: new Date() })
show dbs                   // Now 'vinix_sandbox' appears with its disk footprint`,
        `// 2. Inspecting Active Database & Resource Metrics
db.getName()               // Verify exact active database before any writes
db.stats(1024 * 1024)      // Scale sizes to Megabytes (MB)
db.adminCommand({ listDatabases: 1, nameOnly: true })`,
        `// 3. Safe Environment Teardown Pattern (CI / Automated Testing)
const currentDb = db.getName();
if (currentDb.endsWith("_test")) {
  db.dropDatabase();
} else {
  throw new Error("Refusing to drop non-test database: " + currentDb);
}`,
      ],
      examples:
        "Example 1 — Checking Storage Compression Ratio via db.stats():\ndb.stats(1024)\n// Result Output: { db: \"vinix_lms\", collections: 4, objects: 12500, dataSize: 8420, storageSize: 2910, indexSize: 1140, ok: 1 } — WiredTiger compressed 8.4MB BSON down to 2.9MB on disk.\n\nExample 2 — Listing Databases via Command API:\ndb.adminCommand({ listDatabases: 1 })\n// Result Output: { databases: [ { name: \"admin\", sizeOnDisk: 40960, empty: false }, { name: \"vinix_lms\", sizeOnDisk: 4149248, empty: false } ], totalSize: 4190208, ok: 1 }\n\nExample 3 — Safely Dropping an Ephemeral Test Database:\nuse vinix_ci_test\ndb.dropDatabase()\n// Result Output: { ok: 1, dropped: \"vinix_ci_test\" }",
      practicalDemo:
        "1. Open `mongosh`, run `use lab_demo`, and execute `show dbs` to confirm the empty database is not materialized yet.\n2. Insert a single document into `db.ping.insertOne({ ok: true })` and run `show dbs` again to observe creation.\n3. Inspect `db.stats()` and compare `dataSize` vs `storageSize`.\n4. Verify `db.getName() === \"lab_demo\"` and clean up with `db.dropDatabase()`.",
      realWorldUseCases:
        "Automated Jest/Vitest integration pipelines spin up isolated databases per test worker (e.g., `app_test_worker_1`) and call `dropDatabase()` in `afterAll` hooks. Multi-tenant SaaS architectures sometimes isolate regulated enterprise customers into separate databases per tenant for strict backup and RBAC compliance.",
      summary:
        "MongoDB creates databases lazily on the first write, exposes storage health through `db.stats()`, and isolates workloads by namespace. Always verify `db.getName()` and avoid writing application data to `admin`, `local`, or `config`.",
    },

    "Collections": {
      introduction:
        "A **collection** is a logical grouping of BSON documents inside a MongoDB database, conceptually analogous to a table in a relational database—except documents within a collection are not forced to share identical columns by default. Just like databases, collections can be created implicitly on first insert or explicitly configured beforehand with storage engine options, schema validators, and capacity limits.\n\nBeyond standard collections, MongoDB provides specialized collection types such as **capped collections** (fixed-size circular buffers ideal for rolling logs) and **time-series collections** optimized for telemetry. Knowing how to create, inspect, rename, and drop collections cleanly is vital for managing data lifecycles and zero-downtime migrations.",
      explanation:
        "### How It Works\nWhen you call `db.students.insertOne(...)` on a non-existent `students` collection, MongoDB automatically initializes the collection with default WiredTiger settings and creates a mandatory unique index on `_id`. However, when you need upfront rules—such as JSON Schema validation, custom collation for case-insensitive sorting, or fixed circular buffers—you must use `db.createCollection(name, options)` explicitly.\n\n- **Implicit vs Explicit Creation:** Implicit creation saves boilerplate during prototyping; explicit `createCollection()` is mandatory for capped collections, time-series buckets, and `$jsonSchema` enforcement.\n- **Capped Collections:** Created with `{ capped: true, size: bytes, max: docCount }`. Once the byte ceiling or document limit is reached, MongoDB automatically overwrites the oldest documents in FIFO insertion order without needing delete jobs, preserving insertion order on disk.\n- **Renaming & Dropping:** `db.oldName.renameCollection(\"newName\")` atomically updates metadata in milliseconds without rewriting document data, whereas `db.temp.drop()` removes the collection and all its secondary indexes.\n\n### Key Comparison / Rules\n- **Capped Collection Restrictions:** You cannot delete individual documents from a capped collection, and updates cannot increase a document's byte size beyond its original allocation.\n- **Drop vs `deleteMany({})`:** `db.logs.drop()` instantaneously deallocates the collection and its index B-trees; `db.logs.deleteMany({})` deletes documents row-by-row, writes every deletion to the replication oplog, and keeps empty index structures allocated.\n\n### Common Mistakes & Fixes\n- **Mistake:** Trying to convert an existing standard collection into a capped collection via `createCollection` without converting it first. **Fix:** Run `db.runCommand({ convertToCapped: \"logs\", size: 10485760 })` or recreate into a new capped collection.\n- **Mistake:** Using `renameCollection` across different databases on a sharded cluster. **Fix:** `renameCollection` cannot move sharded collections across databases; use aggregation `$out` or `$merge` instead.",
      concepts: [
        {
          term: "Implicit Collection Creation",
          detail:
            "Calling an insert or index-creation method on an uncreated collection automatically provisions it with default WiredTiger parameters. A unique index on `_id` is always generated immediately.",
        },
        {
          term: "Explicit createCollection()",
          detail:
            "Command used to provision a collection upfront with behavioral options like `validator` ($jsonSchema), `collation` (locale sorting rules), `capped`, or `timeseries`. Essential for production data governance.",
        },
        {
          term: "Capped Collections",
          detail:
            "Fixed-size circular buffers that guarantee FIFO insertion-order retrieval and automatically evict the oldest records when full. Ideal for rolling audit trails, ring-buffer caches, and application debug logs.",
        },
        {
          term: "Collation Settings",
          detail:
            "Language-specific string comparison rules attached to a collection or index (e.g., `{ locale: 'en', strength: 2 }` for case-insensitive matching). Setting collation at collection creation saves repeating it on every query.",
        },
        {
          term: "renameCollection()",
          detail:
            "An atomic metadata operation that renames a collection within the same database without copying BSON payloads. Passing `dropTarget: true` replaces an existing target collection atomically during blue-green rebuilds.",
        },
        {
          term: "drop() vs deleteMany({})",
          detail:
            "`drop()` removes the entire collection namespace and all secondary indexes in O(1) metadata time. `deleteMany({})` preserves the collection definition and indexes while logging individual tombstones in the oplog.",
        },
      ],
      syntaxBlocks: [
        `// 1. Implicit vs Explicit Collection Creation
// Implicit: created on first write
db.courses.insertOne({ code: "MDB-101", title: "MongoDB Deep Dive" });

// Explicit with Case-Insensitive English Collation
db.createCollection("tags", {
  collation: { locale: "en", strength: 2 }
});`,
        `// 2. Capped Collection for Rolling Audit Logs (10 MB max, 5000 docs max)
db.createCollection("audit_logs", {
  capped: true,
  size: 10 * 1024 * 1024,
  max: 5000
});
// Inspect capped status & storage usage
db.audit_logs.isCapped();
db.audit_logs.stats();`,
        `// 3. Listing, Atomic Renaming (Blue-Green Swap), and Dropping
db.getCollectionNames();

// Atomically promote rebuilt collection over legacy one
db.students_v2.renameCollection("students", { dropTarget: true });

// Remove obsolete temporary collection & indexes completely
db.staging_import.drop();`,
      ],
      examples:
        "Example 1 — Verifying Capped FIFO Eviction:\ndb.createCollection(\"ring\", { capped: true, size: 4096, max: 2 })\ndb.ring.insertMany([{ seq: 1 }, { seq: 2 }, { seq: 3 }])\ndb.ring.find({}, { _id: 0 })\n// Result Output: [ { seq: 2 }, { seq: 3 } ] — seq: 1 was automatically evicted.\n\nExample 2 — Inspecting Collection List & Validation Metadata:\ndb.getCollectionInfos({ name: \"audit_logs\" })\n// Result Output: [ { name: \"audit_logs\", type: \"collection\", options: { capped: true, size: 10485760, max: 5000 }, info: { readOnly: false } } ]\n\nExample 3 — Dropping a Temporary Collection:\ndb.temp_users.drop()\n// Result Output: true",
      practicalDemo:
        "1. Create a capped collection `app_events` limited to `size: 65536` and `max: 3`.\n2. Insert 5 sequential event documents (`eventId: 1..5`) and query `db.app_events.find()` to confirm only events `3`, `4`, and `5` remain.\n3. Create a staging collection `raw_students`, insert 2 records, and atomically rename it to `verified_students` using `renameCollection`.\n4. Run `db.getCollectionNames()` and drop `app_events` with `.drop()`.",
      realWorldUseCases:
        "High-volume microservices use capped collections to retain the most recent 100,000 gateway error traces without scheduling cron cleanup jobs. Data engineering pipelines stage nightly catalog imports in a temporary collection (`catalog_tmp`), build indexes silently, and swap it live via `renameCollection(..., { dropTarget: true })` with zero downtime.",
      summary:
        "Collections organize documents implicitly on insert or explicitly via `createCollection()` for capped ring buffers and collations. Prefer `.drop()` over `deleteMany({})` when discarding entire collections, and use `renameCollection()` for atomic blue-green swaps.",
    },

    "Documents": {
      introduction:
        "A **document** is MongoDB's fundamental unit of data storage—an ordered map of field-value pairs serialized as BSON. Because values can themselves be nested subdocuments or arrays of objects, a single document naturally models complex hierarchical entities like user profiles, invoice line items, or deeply nested configuration trees.\n\nEvery document stored in a MongoDB collection is governed by structural invariants: a mandatory, immutable `_id` primary key (defaulting to a 12-byte `ObjectId`), a strict **16 MiB maximum BSON document size**, and dot-notation semantics that allow queries and updates to target deeply nested fields surgically without deserializing or replacing the entire parent record.",
      explanation:
        "### How It Works\nAt write time, MongoDB inspects the incoming document for an `_id` field. If omitted, the client driver automatically generates a 12-byte `ObjectId` composed of: a **4-byte Unix timestamp** (creation time to the second), a **5-byte random value** unique to the machine/process, and a **3-byte incrementing counter**. This guarantees globally unique keys across distributed application servers without round-tripping to a central auto-increment coordinator.\n\n- **16 MiB Size Ceiling:** No single BSON document may exceed `16,777,216` bytes (`16 MB`). This intentional guardrail prevents a single bloated record from consuming excessive RAM or saturating network bandwidth during reads.\n- **Nested Objects & Arrays:** Documents can nest up to 100 levels deep, letting you group logical sub-properties (e.g., `profile.social.github`) cleanly inside one record.\n- **Dot-Notation Queries:** To query or update a field inside a subdocument or an array of subdocuments, enclose the path in quotes using dot notation (e.g., `\"address.city\": \"Pune\"` or `\"modules.0.title\"`).\n\n### Key Comparison / Rules\n- **Top-Level Key Replacement vs Dot-Notation:** Writing `{ address: { city: \"Pune\" } }` in an `$set` update **overwrites** the entire `address` object, wiping `postalCode` and `country`! Writing `{ \"address.city\": \"Pune\" }` updates only the `city` leaf.\n- **Field Naming Rules:** Field names cannot contain null characters (`\\0`). Avoid leading `$` or `.` characters in user-supplied keys because MongoDB reserves them for operators and path traversal.\n\n### Common Mistakes & Fixes\n- **Mistake:** Embedding unbounded arrays (like millions of log entries or user comments) inside a single parent document until it crashes into the 16 MB limit. **Fix:** Move unbounded child arrays into a separate collection referencing the parent `_id`.\n- **Mistake:** Forgetting quotes around dot-notation paths (`db.users.find({ address.city: \"Pune\" })`), which causes a JavaScript syntax error. **Fix:** Always quote nested paths: `db.users.find({ \"address.city\": \"Pune\" })`.",
      concepts: [
        {
          term: "Mandatory _id & ObjectId Anatomy",
          detail:
            "Every document must have a unique `_id` field indexed automatically by MongoDB. When generated as an `ObjectId`, its 12 bytes embed a 4-byte creation timestamp, 5-byte process uniqueness value, and 3-byte counter.",
        },
        {
          term: "16 MB BSON Document Limit",
          detail:
            "MongoDB enforces a hard 16 MiB cap per document (including all nested fields and arrays). For payloads exceeding 16 MB—such as raw video or PDFs—use GridFS or external object storage (S3) and store the URL reference.",
        },
        {
          term: "Embedded Subdocuments",
          detail:
            "Objects nested directly as field values inside a parent document (up to 100 nesting levels). They preserve structural hierarchy and allow atomic single-document updates.",
        },
        {
          term: "Dot Notation Traversal",
          detail:
            "Quoted path syntax (`\"parent.child.leaf\"`) used in filters, projections, updates, and indexes to target nested subdocument keys or specific array indices (`\"items.0.price\"`).",
        },
        {
          term: "Object.bsonsize() Diagnostic",
          detail:
            "A built-in shell helper (`Object.bsonsize(doc)`) that calculates the exact serialized BSON byte footprint of a document. Useful for catching documents creeping toward the 16 MB boundary.",
        },
        {
          term: "Exact Subdocument Match vs Dot Match",
          detail:
            "Filtering with `{ address: { city: \"Pune\" } }` requires `address` to contain ONLY `{ city: \"Pune\" }` in exact field order, whereas `{ \"address.city\": \"Pune\" }` matches any document whose `address` contains that city regardless of sibling fields.",
        },
      ],
      syntaxBlocks: [
        `// 1. Inspecting ObjectId Timestamp & Measuring Document BSON Size
const doc = db.students.findOne();
doc._id.getTimestamp();          // Extracts embedded UTC creation Date
Object.bsonsize(doc);            // Returns exact byte count (limit: 16777216)`,
        `// 2. Dot-Notation Querying (Quoted Path vs Exact Object Match)
// CORRECT: Matches any student in Pune even if address also has street/zip
db.students.find({ "address.city": "Pune" });

// TRAP: Only matches if address has ONLY { city: "Pune" } and nothing else
db.students.find({ address: { city: "Pune" } });`,
        `// 3. Surgical Nested Update via Dot Notation
db.students.updateOne(
  { email: "meera@vinix.edu" },
  {
    $set: {
      "address.city": "Hyderabad",
      "guardian.verified": true
    }
  }
);`,
      ],
      examples:
        "Example 1 — Extracting Creation Time from ObjectId:\nObjectId(\"674a1c8e9f1b2c0012a4b501\").getTimestamp()\n// Result Output: ISODate(\"2024-11-29T19:45:18.000Z\") — avoids storing a separate createdAt field if second-level precision suffices.\n\nExample 2 — Querying Nested Subdocument & Array Index:\ndb.orders.findOne({ \"shipping.carrier\": \"BlueDart\", \"items.0.qty\": { $gte: 2 } })\n// Result Output: { _id: ObjectId(...), shipping: { carrier: \"BlueDart\", city: \"Delhi\" }, items: [{ sku: \"BK-1\", qty: 3 }] }\n\nExample 3 — Checking BSON Size Before Saving:\nObject.bsonsize({ title: \"Test\", tags: [\"a\", \"b\"] })\n// Result Output: 48 (bytes)",
      practicalDemo:
        "1. Insert a student document without specifying `_id` and inspect the generated `ObjectId` using `.getTimestamp()`.\n2. Run `Object.bsonsize(db.students.findOne())` to check its byte footprint.\n3. Query the document using both `{ \"address.city\": ... }` and `{ address: { city: ... } }` to observe why dot notation prevents brittle exact-object matching.\n4. Update only `" +
        "address.postalCode` using `$set` and verify sibling fields inside `address` remain intact.",
      realWorldUseCases:
        "E-commerce platforms store shipping addresses, tax breakdowns, and payment metadata as nested subdocuments on an Order document, enabling customer service dashboards to filter directly by `\"shipping.trackingCode\"` or `\"payment.gateway\"` without multi-table joins.",
      summary:
        "MongoDB documents require a unique `_id` (commonly an `ObjectId` carrying a creation timestamp), cannot exceed 16 MB, and rely on quoted dot notation for surgical nested reads and updates.",
    },

    "BSON Types and Schema Validation": {
      introduction:
        "While MongoDB is famous for dynamic schemas, real-world production databases cannot afford chaotic data corruption—such as storing prices as strings, mixing `Date` objects with formatted `" +
        "DD-MM-YYYY\"` strings, or letting client bugs omit required fields like `email`. BSON resolves type ambiguity at the binary storage level, and **MongoDB Schema Validation** (`$jsonSchema`) enforces structural contracts directly inside the database engine.\n\nBy combining precise BSON types (`ObjectId`, `ISODate`, `Decimal128`, `Int32`) with declarative `$jsonSchema` rules attached to collections, teams gain the best of both worlds: agile iterative modeling alongside strict server-side data integrity that protects every microservice and migration script.",
      explanation:
        "### How It Works\nBSON assigns a numeric type tag to every field stored on disk, enabling MongoDB to distinguish an integer (`int`), a 64-bit float (`double`), an exact IEEE-754 decimal (`decimal`), a UTC date (`date`), and an `objectId`. When `$jsonSchema` validation is configured on a collection, WiredTiger evaluates every `insert` and `update` against the schema before committing the write.\n\n- **Core BSON Types:** Use `ObjectId` for identifiers, `ISODate` (`new Date()`) for chronological sorting and TTL expiry, and `Decimal128` (`NumberDecimal(\"19.99\")`) for financial calculations where binary floats (`0.1 + 0.2 = 0.30000000000000004`) would cause penny drift.\n- **`$jsonSchema` Validation:** Follows JSON Schema Draft 4 extended with `bsonType`. You declare `required` fields, `properties` with exact `bsonType` constraints, numeric ranges (`minimum`/`maximum`), `enum` whitelists, and `additionalProperties: false` to block unexpected typo fields.\n- **Validation Levels & Actions:** `validationAction: \"error\"` rejects invalid writes (default), whereas `\"warn\"` logs violations to the MongoDB log without breaking legacy apps during rollout. `validationLevel: \"strict\"` validates all inserts/updates; `\"moderate\"` skips existing non-conforming documents until their validated fields change.\n\n### Key Comparison / Rules\n- **App-Layer Validation (Mongoose/Zod) vs DB `$jsonSchema`:** App validation only protects that single codebase; DB-level `$jsonSchema` protects your data even against raw `mongosh` edits, Python scripts, or rogue microservices.\n- **`ISODate` vs String Dates:** Storing `\"2026-01-05\"` as a string breaks TTL indexes and `$dateTrunc` aggregation operators. Always persist `ISODate`.\n\n### Common Mistakes & Fixes\n- **Mistake:** Setting `additionalProperties: false` in `$jsonSchema` without including `_id` in `properties`. **Fix:** Always include `_id: { bsonType: \"objectId\" }` inside `properties` when `additionalProperties: false` is enabled, or inserts will fail!\n- **Mistake:** Using standard JavaScript `Number` (`double`) for invoice totals or bank balances. **Fix:** Wrap monetary amounts with `Decimal128` (`NumberDecimal(\"249.50\")`).",
      concepts: [
        {
          term: "ISODate (UTC BSON Date)",
          detail:
            "Stores milliseconds since the Unix epoch as a signed 64-bit integer. Required for native date arithmetic, `$dateDiff`/`$dateTrunc` aggregations, and automated TTL document expiration.",
        },
        {
          term: "Decimal128 (NumberDecimal)",
          detail:
            "A 128-bit decimal-based floating-point representation providing 34 decimal digits of exact precision. Eliminates IEEE-754 binary rounding errors in financial ledgers, tax rates, and currency totals.",
        },
        {
          term: "$jsonSchema Validator",
          detail:
            "A declarative JSON Schema specification attached to a collection via `createCollection` or `collMod`. It enforces `required` arrays, `bsonType` checks, regex `pattern` matches, and nested object validation on the server.",
        },
        {
          term: "$type Query Operator",
          detail:
            "Matches documents where a specific field holds a given BSON type (e.g., `{ price: { $type: \"decimal\" } }`). Indispensable for auditing mixed-type legacy collections before enabling strict validation.",
        },
        {
          term: "validationAction (error vs warn)",
          detail:
            "Controls whether schema violations reject the write operation (`error`) or allow the write while emitting a warning in server logs (`warn`). Teams use `warn` during canary rollouts before tightening to `error`.",
        },
        {
          term: "validationLevel (strict vs moderate)",
          detail:
            "`strict` enforces schema rules on every insert and every update; `moderate` skips validation when updating existing legacy documents that were already invalid prior to adding the rule.",
        },
      ],
      syntaxBlocks: [
        `// 1. Creating a Strictly Validated Collection with $jsonSchema
db.createCollection("invoices", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["_id", "studentId", "amount", "status", "issuedAt"],
      additionalProperties: false,
      properties: {
        _id: { bsonType: "objectId" },
        studentId: { bsonType: "objectId" },
        amount: { bsonType: "decimal", minimum: NumberDecimal("0.01") },
        status: { enum: ["PENDING", "PAID", "VOID"] },
        issuedAt: { bsonType: "date" }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});`,
        `// 2. Retrofitting Validation onto an Existing Collection via collMod
db.runCommand({
  collMod: "students",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["fullName", "email"],
      properties: {
        fullName: { bsonType: "string", minLength: 2 },
        email: { bsonType: "string", pattern: "^.+@.+\\\\..+$" }
      }
    }
  },
  validationLevel: "moderate",
  validationAction: "warn"
});`,
        `// 3. Auditing Dirty BSON Types in Legacy Data with $type
db.invoices.find({ amount: { $type: "double" } });
db.invoices.find({ issuedAt: { $not: { $type: "date" } } });`,
      ],
      examples:
        "Example 1 — Successful Write Matching $jsonSchema:\ndb.invoices.insertOne({ studentId: ObjectId(), amount: NumberDecimal(\"4999.00\"), status: \"PAID\", issuedAt: new Date() })\n// Result Output: { acknowledged: true, insertedId: ObjectId(\"...\") }\n\nExample 2 — Rejected Write Caught by Server Validation:\ndb.invoices.insertOne({ studentId: ObjectId(), amount: 4999.00, status: \"FREE\", issuedAt: \"2026-01-01\" })\n// Result Output: MongoServerError: Document failed validation (amount is double instead of decimal, status not in enum, issuedAt is string)\n\nExample 3 — Detecting Legacy Type Mismatches:\ndb.legacy_orders.countDocuments({ total: { $type: \"string\" } })\n// Result Output: 42 (identifies 42 corrupted string totals needing migration)",
      practicalDemo:
        "1. Create a `payments` collection with `$jsonSchema` requiring `_id`, `email`, `amount` (`bsonType: \"decimal\"`), and `currency` (`enum: [\"INR\", \"USD\"]`).\n2. Attempt to insert a document with a plain JavaScript float (`amount: 100.5`) and observe the `Document failed validation` error.\n3. Re-insert using `NumberDecimal(\"100.50\")` and `new Date()` to confirm acceptance.\n4. Use `collMod` to switch `validationAction` to `\"warn\"` and verify how non-destructive audits work.",
      realWorldUseCases:
        "Fintech payment ledgers enforce `Decimal128` and strict `enum` state machines via `$jsonSchema` so neither a buggy frontend form nor an ad-hoc admin script can inject negative balances or malformed currencies into production billing tables.",
      summary:
        "BSON preserves native `ObjectId`, `ISODate`, and `Decimal128` fidelity, while `$jsonSchema` enforces structural rules inside MongoDB itself. Use `collMod` with `moderate`/`warn` modes to roll out constraints safely on existing datasets.",
    },

    "CRUD Operations": {
      introduction:
        "Create, Read, Update, and Delete (CRUD) operations form the daily API surface of every MongoDB application. Unlike SQL's `UPDATE` which replaces column values via expressions, MongoDB updates rely on atomic **update operators** (`$set`, `$inc`, `$unset`, `$push`) that modify exact fields in place without overwriting untouched sibling fields.\n\nSimilarly, MongoDB's `find()` method does not eagerly dump millions of rows into memory; instead, it returns a lazy **cursor** that streams batches over the network as the client iterates. Mastering safe single-document vs multi-document CRUD primitives prevents catastrophic mistakes such as accidental whole-document replacements or unguarded bulk deletions.",
      explanation:
        "### How It Works\n- **Create (`insertOne`, `insertMany`):** Persist one or an array of documents. If `_id` is missing, the driver injects a fresh `ObjectId` locally before sending the batch.\n- **Read (`findOne`, `find`):** `findOne(filter)` returns a single matching document (or `null`), whereas `find(filter)` returns a `FindCursor` that executes lazily when iterated (`toArray()`, `forEach()`, or `next()`), fetching documents in batches (default first batch 101 docs or 1 MB, then 4 MB batches via `getMore`).\n- **Update (`updateOne`, `updateMany`):** Always require two core objects: a `filter` selector and an `update` document using atomic operators (`$set` to assign fields, `$unset` to remove fields, `$inc` to atomically increment counters, `$push` to append to arrays).\n- **Delete (`deleteOne`, `deleteMany`):** Permanently remove matching documents. `deleteOne` stops after removing the first match; `deleteMany` removes every match.\n\n### Key Comparison / Rules\n- **`updateOne` vs `replaceOne`:** `updateOne` with `$set` mutates only specified fields; passing a plain object without `$`-operators to `replaceOne()` wipes every old field except `_id`. Modern drivers throw an error if you pass a non-operator object to `updateOne()`.\n- **Atomic `$inc` vs Read-Modify-Write:** Reading `views = 10`, adding `1` in Node.js, and writing `views = 11` drops concurrent increments under load. `updateOne(..., { $inc: { views: 1 } })` executes atomically under WiredTiger's document lock.\n\n### Common Mistakes & Fixes\n- **Mistake:** Running `db.users.deleteMany({})` with an empty filter by accident when intending to delete one test user. **Fix:** Always test your filter with `find(filter).count()` or `findOne(filter)` before calling `deleteOne` or `deleteMany`.\n- **Mistake:** Calling `find().toArray()` on an unfiltered 5-million-row collection, crashing Node.js with Out-Of-Memory. **Fix:** Always apply `.limit()` or stream the cursor via `for await (const doc of cursor)`.",
      concepts: [
        {
          term: "FindCursor & Lazy Batching",
          detail:
            "`db.collection.find()` returns a pointer (cursor) rather than an immediate array of all results. Documents stream lazily from server to client in bounded batches, preventing memory spikes on large queries.",
        },
        {
          term: "Atomic $set & $unset Operators",
          detail:
            "`$set` creates or updates specified fields while preserving all other document properties; `$unset` completely removes a key from the BSON document. Both execute atomically on a single document.",
        },
        {
          term: "Atomic $inc Counter Operator",
          detail:
            "Increments or decrements a numeric field directly on the database server (`{ $inc: { stock: -1 } }`). Eliminates race conditions between concurrent API requests without requiring application-level mutexes.",
        },
        {
          term: "Array Mutation ($push & $pull)",
          detail:
            "`$push` appends an item (or multiple items with `$each`) to an array field, while `$pull` removes all elements matching a condition. Both allow surgical list maintenance inside a single document.",
        },
        {
          term: "replaceOne() vs updateOne()",
          detail:
            "`replaceOne()` swaps the entire document body (keeping only `_id`), useful for full PUT REST endpoints. `updateOne()` applies partial operator patches, ideal for PATCH endpoints.",
        },
        {
          term: "findOneAndUpdate() Atomic Read-After-Write",
          detail:
            "Finds a document, modifies it atomically, and returns either the pre-update or post-update document (`{ returnDocument: 'after' }`) in a single round-trip. Ideal for claiming job queue tasks.",
        },
      ],
      syntaxBlocks: [
        `// 1. Insert & Streamed Cursor Read
await db.students.insertOne({
  name: "Kabir Verma",
  email: "kabir@vinix.edu",
  credits: 12,
  tags: ["sql"]
});

const cursor = db.students.find({ credits: { $gte: 10 } }).limit(50);
for await (const student of cursor) {
  console.log(student.name);
}`,
        `// 2. Atomic Partial Updates ($set, $inc, $push, $unset)
await db.students.updateOne(
  { email: "kabir@vinix.edu" },
  {
    $set: { status: "ACTIVE" },
    $inc: { credits: 4 },
    $push: { tags: "mongodb" },
    $unset: { tempInviteCode: "" }
  }
);`,
        `// 3. Atomic Claim Pattern & Safe Deletion
const claimedJob = await db.jobs.findOneAndUpdate(
  { status: "QUEUED" },
  { $set: { status: "PROCESSING", lockedAt: new Date() } },
  { returnDocument: "after" }
);

// Safe targeted deletion
await db.students.deleteOne({ _id: ObjectId("674a1c8e9f1b2c0012a4b501") });`,
      ],
      examples:
        "Example 1 — insertMany Returning Generated IDs:\ndb.courses.insertMany([{ code: \"SQL-1\", seats: 30 }, { code: \"MDB-1\", seats: 40 }])\n// Result Output: { acknowledged: true, insertedIds: { '0': ObjectId(...), '1': ObjectId(...) } }\n\nExample 2 — Atomic Decrement Guarded by Filter:\ndb.courses.updateOne({ code: \"SQL-1\", seats: { $gt: 0 } }, { $inc: { seats: -1 } })\n// Result Output: { acknowledged: true, matchedCount: 1, modifiedCount: 1 } — prevents overselling seats!\n\nExample 3 — Safe Multi-Document Delete:\ndb.sessions.deleteMany({ expiresAt: { $lt: new Date(\"2026-01-01\") } })\n// Result Output: { acknowledged: true, deletedCount: 184 }",
      practicalDemo:
        "1. Insert three student documents into `students` using `insertMany` with `credits: 0` and `badges: []`.\n2. Run `updateOne` combining `$set`, `$inc: { credits: 5 }`, and `$push: { badges: \"Starter\" }` on one student.\n3. Guard a decrement update using `{ credits: { $gte: 10 } }` in the filter to verify `matchedCount: 0` when insufficient.\n4. Inspect `find()` results and safely remove one test record with `deleteOne({ _id: ... })`.",
      realWorldUseCases:
        "E-commerce checkouts combine `{ sku: \"X\", stock: { $gte: qty } }` with `{ $inc: { stock: -qty } }` in `updateOne` to prevent inventory overselling under flash-sale concurrency, while worker queues rely on `findOneAndUpdate` to claim jobs atomically without duplicate execution.",
      summary:
        "MongoDB CRUD relies on lazy cursors for scalable reads and atomic operators (`$set`, `$inc`, `$push`, `$unset`) for concurrent-safe writes. Guard destructive updates and deletes with explicit filters and verify counts before execution.",
    },

    "Bulk Writes and Upserts": {
      introduction:
        "Network round-trips are often the single biggest bottleneck in database-heavy ingestion pipelines. Executing 10,000 sequential `insertOne` or `updateOne` calls wastes seconds waiting on TCP acknowledgments one packet at a time. MongoDB solves this via **upserts** (idempotent insert-or-update operations), deduplicating array operators (`$addToSet`), and `bulkWrite()` batching.\n\nUnderstanding when to apply `{ upsert: true }`, how `$setOnInsert` initializes creation-only fields, and the critical performance difference between **ordered** and **unordered** `bulkWrite` batches empowers backend engineers to build resilient ETL syncs, webhook processors, and idempotent API endpoints.",
      explanation:
        "### How It Works\n- **Upsert (`{ upsert: true }`):** Combines lookup and write into one atomic server operation. If the `filter` matches an existing document, MongoDB applies the update operators; if zero documents match, MongoDB synthesizes a new document merging equality predicates from `filter` with the update payload. Pairing `{ upsert: true }` with **`$setOnInsert`** ensures fields like `createdAt` are written ONLY when a brand-new document is inserted.\n- **`$addToSet` vs `$push`:** Unlike `$push` (which appends blindly and allows duplicates), `$addToSet` behaves like a mathematical set—inserting a value only if it is not already present in the array. Combine it with `$each` to add multiple unique values in one call.\n- **`bulkWrite()` Ordered vs Unordered:** `bulkWrite([op1, op2, ...])` packages mixed inserts, updates, and deletes into minimal wire batches. With **`ordered: true`** (default), MongoDB runs operations serially and aborts at the very first error (e.g., duplicate key). With **`ordered: false`**, MongoDB executes operations in parallel across the batch, logs any individual errors, and completes all valid operations.\n\n### Key Comparison / Rules\n- **Race Condition Warning on Upserts:** Two concurrent upserts on the exact same non-existent key can both check-and-insert simultaneously, throwing a duplicate-key error (`E11000`) unless backed by a **unique index** on the filter key (at which point the driver or app can safely retry).\n- **Ordered vs Unordered:** Use `ordered: true` when operation B depends on operation A (e.g., insert parent, then update); use `ordered: false` for independent high-throughput ingestion.\n\n### Common Mistakes & Fixes\n- **Mistake:** Putting `createdAt: new Date()` inside `$set` during an upsert, overwriting the original creation date on every subsequent update. **Fix:** Move `createdAt` inside `$setOnInsert: { createdAt: new Date() }`.\n- **Mistake:** Expecting `$addToSet` to deduplicate subdocuments when field ordering or extra fields differ. **Fix:** `$addToSet` compares full BSON equality; normalize objects or use `$ne` in the filter for object arrays.",
      concepts: [
        {
          term: "Upsert ({ upsert: true })",
          detail:
            "An update option instructing MongoDB to insert a new document if no existing record matches the query filter. Ideal for idempotent sync jobs and webhook handlers that may receive the same event multiple times.",
        },
        {
          term: "$setOnInsert Operator",
          detail:
            "Applies field assignments exclusively when an upsert results in a brand-new document insertion. When the upsert matches an existing document, `$setOnInsert` is completely ignored, preserving immutable audit fields like `createdAt`.",
        },
        {
          term: "$addToSet Operator",
          detail:
            "Appends a value to an array only if an identical value does not already exist in that array. Prevents duplicate tags, roles, or follower IDs without reading the array into application memory first.",
        },
        {
          term: "bulkWrite() Multi-Op Batching",
          detail:
            "Sends heterogeneous write instructions (`insertOne`, `updateOne`, `updateMany`, `deleteOne`, `replaceOne`) in a single network payload. Reduces network latency by orders of magnitude compared to looping individual queries.",
        },
        {
          term: "Ordered vs Unordered Execution",
          detail:
            "Ordered bulk writes stop immediately upon the first error, preserving sequential dependencies. Unordered bulk writes (`ordered: false`) continue processing remaining valid writes after an error and can execute in parallel on the server.",
        },
        {
          term: "BulkWriteError Handling",
          detail:
            "When an unordered batch partially fails, MongoDB returns a `BulkWriteError` detailing `insertedCount`/`modifiedCount` alongside a `writeErrors` array pinpointing the exact failing index and reason.",
        },
      ],
      syntaxBlocks: [
        `// 1. Idempotent Upsert with $setOnInsert & $addToSet
await db.students.updateOne(
  { email: "riya@vinix.edu" },
  {
    $set: { lastLoginAt: new Date() },
    $setOnInsert: { enrolledAt: new Date(), role: "STUDENT" },
    $addToSet: { enrolledCourses: { $each: ["SQL", "MongoDB"] } }
  },
  { upsert: true }
);`,
        `// 2. Heterogeneous Unordered bulkWrite() Batch
const result = await db.inventory.bulkWrite(
  [
    { insertOne: { document: { sku: "PEN-01", stock: 100 } } },
    { updateOne: { filter: { sku: "NBK-02" }, update: { $inc: { stock: -5 } } } },
    { updateOne: { filter: { sku: "BAG-09" }, update: { $set: { active: true } }, upsert: true } },
    { deleteOne: { filter: { sku: "OLD-99" } } }
  ],
  { ordered: false }
);`,
        `// 3. Catching Partial Failures in Unordered bulkWrite
try {
  await db.users.bulkWrite(ops, { ordered: false });
} catch (err) {
  console.log("Succeeded:", err.result.nInserted, "Failed:", err.writeErrors.length);
}`,
      ],
      examples:
        "Example 1 — First-Time Upsert Returning upsertedId:\ndb.metrics.updateOne({ day: \"2026-12-01\" }, { $inc: { visits: 1 }, $setOnInsert: { createdAt: new Date() } }, { upsert: true })\n// Result Output: { acknowledged: true, matchedCount: 0, modifiedCount: 0, upsertedCount: 1, upsertedId: ObjectId(\"...\") }\n\nExample 2 — Deduplicating Tags with $addToSet:\ndb.articles.updateOne({ slug: \"nosql-guide\" }, { $addToSet: { tags: \"mongodb\" } })\n// Result Output: { acknowledged: true, matchedCount: 1, modifiedCount: 0 } (if \"mongodb\" was already present)\n\nExample 3 — Unordered bulkWrite Summary:\ndb.products.bulkWrite([{ insertOne: { document: { sku: \"A1\" } } }, { updateOne: { filter: { sku: \"B2\" }, update: { $set: { price: 50 } } } }], { ordered: false })\n// Result Output: { acknowledged: true, insertedCount: 1, matchedCount: 1, modifiedCount: 1, deletedCount: 0, upsertedCount: 0 }",
      practicalDemo:
        "1. Create a unique index on `email` in a `subscribers` collection.\n2. Run an upsert with `$set: { updatedAt: new Date() }`, `$setOnInsert: { createdAt: new Date() }`, and `$addToSet: { topics: \"AI\" }` twice for the same email.\n3. Verify `createdAt` stayed unchanged on the second run and `topics` contains only one `\"AI\"`.\n4. Execute an unordered `bulkWrite` containing one duplicate-email `insertOne` and two valid updates, and inspect `writeErrors` vs `modifiedCount`.",
      realWorldUseCases:
        "Analytics collectors buffer thousands of page-view increments in memory and flush them every second using `bulkWrite` with `{ upsert: true }` and `$inc`. Payment webhook processors rely on `$setOnInsert` + `{ upsert: true }` to guarantee idempotent order creation even if Stripe retries the same webhook twice.",
      summary:
        "Upserts with `$setOnInsert` create idempotent write paths, `$addToSet` eliminates duplicate array primitives cleanly, and `bulkWrite(..., { ordered: false })` maximizes throughput for independent batch mutations.",
    },

    "Query Operators": {
      introduction:
        "Real-world applications rarely query solely by exact primary key equality. Users filter e-commerce catalogs by price ranges, search dashboards by optional tags, match partial usernames regardless of capitalization, and combine inclusive or exclusive business rules.\n\nMongoDB provides a rich expression grammar of **comparison, logical, element, and evaluation query operators** prefixed with `$`. Mastering how these operators compose—and avoiding subtle pitfalls like unanchored case-insensitive regexes or `$ne`/`$not` index scans—is crucial for writing accurate and fast queries.",
      explanation:
        "### How It Works\nMongoDB filters are JSON predicate trees where field keys map to operator subdocuments:\n- **Comparison Operators:** `$eq`, `$ne` (not equal), `$gt` / `$gte` (greater than / or equal), `$lt` / `$lte` (less than / or equal), `$in` (matches any value in an array, similar to SQL `IN`), and `$nin` (matches none in the array).\n- **Logical Operators:** Comma-separated conditions at the top level represent an implicit `$and`. Explicit `$and` is required when applying two separate conditions to the same field (or combining two `$or` clauses). `$or` returns documents satisfying at least one condition; `$nor` returns documents failing all conditions; `$not` inverts a field-level operator expression.\n- **Element & Evaluation Operators:** `$exists: true` checks whether a key is present on the document (even if its value is `null`), while `$exists: false` finds documents omitting that field. `$regex` evaluates Perl-Compatible Regular Expressions (PCRE), optionally taking `$options: \"i\"` for case-insensitive matching.\n\n### Key Comparison / Rules\n- **`{ field: null }` vs `{ field: { $exists: false } }`:** `{ phone: null }` matches BOTH documents where `phone` is explicitly `null` AND documents that lack the `phone` key altogether! Combine `{ phone: { $type: \"null\" } }` or `{ phone: { $exists: true, $eq: null } }` when you only want explicit nulls.\n- **Regex Index Performance:** Anchored prefix regexes (`/^ananya/`) can use B-Tree indexes efficiently; unanchored or case-insensitive regexes (`\"i\"`) force full collection scans (`COLLSCAN`) unless backed by a case-insensitive collation or Atlas Search.\n\n### Common Mistakes & Fixes\n- **Mistake:** Writing `{ age: { $gt: 18 }, age: { $lt: 30 } }` in JavaScript—the second `age` key silently overwrites the first! **Fix:** Merge operators inside one subdocument `{ age: { $gt: 18, $lt: 30 } }` or use explicit `$and`.\n- **Mistake:** Passing raw user search input into `$regex` without escaping regex metacharacters (`+`, `.`, `*`), enabling ReDoS attacks or crashes. **Fix:** Escape user input before building `$regex` strings.",
      concepts: [
        {
          term: "Range Comparison ($gt, $gte, $lt, $lte)",
          detail:
            "Selects documents whose field values fall within numeric, date, or lexicographical boundaries. Multiple bounds on the same field combine inside a single subdocument object (e.g., `{ score: { $gte: 70, $lte: 90 } }`).",
        },
        {
          term: "Set Membership ($in & $nin)",
          detail:
            "`$in` matches documents where the field equals any element inside a target array (or where an array field shares at least one element). `$in` is usually far cleaner and faster than chaining multiple `$or` equality clauses.",
        },
        {
          term: "Logical Combinators ($or, $and, $not, $nor)",
          detail:
            "Boolean operators accepting arrays of sub-predicates (`$or`, `$and`, `$nor`) or negating a field operator (`$not`). Note that `$not` also matches documents where the field is missing entirely.",
        },
        {
          term: "$exists Element Check",
          detail:
            "Tests structural presence (`true`) or absence (`false`) of a key in a BSON document. Essential in flexible-schema collections to locate legacy documents missing newly introduced attributes.",
        },
        {
          term: "$regex Pattern Matching",
          detail:
            "Evaluates regular expressions against string fields (e.g., `{ email: { $regex: /^dev_/, $options: 'i' } }`). Prefix-anchored case-sensitive patterns (`/^abc/`) leverage indexes; wildcard infix patterns scan every document.",
        },
        {
          term: "Null vs Missing Semantics",
          detail:
            "A plain equality check `{ field: null }` matches both `field: null` and missing fields. To isolate explicit nulls, query `{ field: { $type: 'null' } }`; to isolate missing keys, use `{ field: { $exists: false } }`.",
        },
      ],
      syntaxBlocks: [
        `// 1. Range, $in, and Combined Logical Queries
db.students.find({
  gpa: { $gte: 8.0, $lte: 9.8 },
  track: { $in: ["FullStack", "DataEng"] },
  $or: [
    { scholarship: true },
    { attendancePct: { $gte: 95 } }
  ]
});`,
        `// 2. Distinguishing Missing Fields vs Explicit Nulls
db.students.find({ githubUrl: { $exists: false } });        // Key absent
db.students.find({ githubUrl: { $type: "null" } });         // Key present & null
db.students.find({ githubUrl: { $exists: true, $ne: null } }); // Non-null value`,
        `// 3. Anchored Prefix Regex vs Case-Insensitive Search
// Fast (can use index on name):
db.students.find({ name: { $regex: /^Aarav/ } });

// Case-insensitive search (prefer collation index on large collections):
db.students.find({ email: { $regex: "vinix\\\\.edu$", $options: "i" } });`,
      ],
      examples:
        "Example 1 — Filtering with $in and Numeric Bounds:\ndb.orders.find({ status: { $in: [\"PAID\", \"SHIPPED\"] }, total: { $gte: 1000 } })\n// Result Output: Returns all paid or shipped orders >= 1000.\n\nExample 2 — Combining Two $or Groups via Explicit $and:\ndb.users.find({ $and: [ { $or: [{ role: \"ADMIN\" }, { role: \"MOD\" }] }, { $or: [{ active: true }, { invited: true }] } ] })\n// Result Output: Returns active or invited Admins/Mods without overwriting the $or key.\n\nExample 3 — Finding Legacy Documents Missing a Field:\ndb.users.countDocuments({ consentAcceptedAt: { $exists: false } })\n// Result Output: 128 (number of accounts created before consent tracking was launched)",
      practicalDemo:
        "1. Insert 6 student documents varying in `gpa` (6.5–9.8), `track`, optional `github` (one missing, one `null`, others string), and mixed-case `email`.\n2. Write a query combining `$gte`/`$lte`, `$in`, and `$or` to select high-performing students.\n3. Compare results of `{ github: null }`, `{ github: { $exists: false } }`, and `{ github: { $type: \"null\" } }`.\n4. Test a case-insensitive `$regex` query matching `vinix.edu` emails.",
      realWorldUseCases:
        "SaaS admin panels build dynamic query filters combining `$in` for multi-select status dropdowns, `$gte`/`$lte` for date-range pickers, `$exists` for migration audits, and anchored `$regex` or text indexes for autocomplete search boxes.",
      summary:
        "MongoDB's `$` operators express ranges, set membership (`$in`), boolean logic (`$or`/`$and`), structural presence (`$exists`), and regex matching cleanly. Beware `{ field: null }` matching missing keys and unanchored case-insensitive regexes bypassing indexes.",
    },

    "Array and Element Querying": {
      introduction:
        "Storing arrays inside documents is one of MongoDB's greatest strengths—enabling a single course document to hold `tags: [\"sql\", \"nosql\"]` or a student document to embed `enrollments: [{ course: \"SQL\", score: 92, passed: true }]`. However, querying arrays introduces subtle semantics that routinely trip up developers used to scalar columns.\n\nIn MongoDB, when a query inspects an array of subdocuments without `$elemMatch`, multiple conditions can accidentally satisfy **different elements** of the same array rather than a single element. Mastering array containment, `$all`, `$size`, and `$elemMatch` ensures your array filters return strictly accurate business results.",
      explanation:
        "### How It Works\n- **Implicit Array Containment:** Querying `{ tags: \"mongodb\" }` matches any document whose `tags` array contains `\"mongodb\"` anywhere inside it—no special operator required. Querying `{ tags: [\"sql\", \"mongodb\"] }` without operators requires an **exact array match** in that exact element order and length!\n- **`$all` Operator:** `{ tags: { $all: [\"sql\", \"mongodb\"] } }` matches documents whose `tags` array contains **both** values in any order, even if extra tags are also present.\n- **`$size` Operator:** `{ tags: { $size: 3 } }` matches arrays having an exact length of `3`. Note that `$size` only accepts an exact integer—it does not accept `$gt` or ranges (to filter `length > 3`, query `{ \"tags.3\": { $exists: true } }` or use `$expr` with `$size` in aggregation).\n- **`$elemMatch` Operator:** Guarantees that **one single array element** satisfies ALL specified criteria simultaneously. Without `$elemMatch`, `{ \"scores.course\": \"SQL\", \"scores.grade\": { $gte: 90 } }` would falsely match a student who got `60` in SQL and `95` in Python!\n\n### Key Comparison / Rules\n- **Single Criterion on Subdocument Array:** `{ \"scores.grade\": { $gte: 90 } }` works fine without `$elemMatch` when checking just one field.\n- **Multi-Criteria on Subdocument Array:** Always wrap 2+ conditions targeting the same array element inside `$elemMatch: { course: \"SQL\", grade: { $gte: 90 } }`.\n\n### Common Mistakes & Fixes\n- **Mistake:** Writing `{ scores: { $gt: 80, $lt: 90 } }` on a scalar array `[70, 95]` expecting it to find a score in the 80s—MongoDB matches because `95 > 80` AND `70 < 90`! **Fix:** Use `{ scores: { $elemMatch: { $gt: 80, $lt: 90 } } }` so one element satisfies both bounds.\n- **Mistake:** Trying `{ tags: { $size: { $gte: 2 } } }`, which throws a syntax error. **Fix:** Use `{ \"tags.1\": { $exists: true } }` (index 1 exists => length >= 2) or `$expr: { $gte: [{ $size: \"$tags\" }, 2] }`.",
      concepts: [
        {
          term: "Array Element Containment",
          detail:
            "A scalar equality or comparison query against an array field automatically checks whether at least one element matches. Contrast this with passing a literal array `[a, b]`, which requires exact sequence and length equality.",
        },
        {
          term: "$all Operator",
          detail:
            "Equivalent to an `$and` across array containment checks, requiring every listed value to appear in the target array regardless of position or extra elements.",
        },
        {
          term: "$size Operator",
          detail:
            "Matches arrays containing an exact number of elements (`{ items: { $size: 4 } }`). Because `$size` cannot use indexes or accept inequality ranges, maintain a separate `itemCount` integer field for frequent range queries.",
        },
        {
          term: "$elemMatch (Multi-Field Subdocuments)",
          detail:
            "Evaluates all enclosed criteria against each individual element of an array independently. Succeeds only if at least one single element satisfies every condition simultaneously.",
        },
        {
          term: "Positional Dot-Index Trick",
          detail:
            "Using numeric indices inside dot notation (`{ \"items.0.sku\": \"A1\" }` or `{ \"tags.2\": { $exists: true } }`) checks specific positions or minimum array lengths efficiently.",
        },
        {
          term: "Cross-Element Match Trap",
          detail:
            "When two conditions are listed separately on an array field without `$elemMatch`, element A can satisfy condition 1 while element B satisfies condition 2, producing false positives.",
        },
      ],
      syntaxBlocks: [
        `// 1. Exact Array vs Containment vs $all
db.courses.find({ tags: "mongodb" });                  // Contains "mongodb"
db.courses.find({ tags: ["sql", "mongodb"] });         // Exact order & length == 2
db.courses.find({ tags: { $all: ["sql", "mongodb"] } }); // Contains both, any order`,
        `// 2. Exact $size vs Minimum Array Length Workaround
db.courses.find({ tags: { $size: 3 } });               // Exactly 3 tags
db.courses.find({ "tags.2": { $exists: true } });      // At least 3 tags (index 2 exists)
db.courses.find({ $expr: { $gte: [{ $size: "$tags" }, 3] } }); // Aggregation $expr`,
        `// 3. $elemMatch Preventing Cross-Element False Positives
// Finds students who scored >= 90 specifically in "SQL" (same object!)
db.students.find({
  enrollments: {
    $elemMatch: { course: "SQL", score: { $gte: 90 }, completed: true }
  }
});`,
      ],
      examples:
        "Example 1 — Catching the Cross-Element Trap on Scalar Arrays:\n// Doc: { scores: [55, 98] }\ndb.tests.find({ scores: { $elemMatch: { $gte: 80, $lte: 90 } } })\n// Result Output: [] (correctly excludes [55, 98], whereas { scores: { $gte: 80, $lte: 90 } } would falsely match!)\n\nExample 2 — Multi-Skill Matching with $all:\ndb.candidates.find({ skills: { $all: [\"TypeScript\", \"PostgreSQL\"] } }, { name: 1, skills: 1 })\n// Result Output: [{ _id: ..., name: \"Neha\", skills: [\"React\", \"TypeScript\", \"PostgreSQL\"] }]\n\nExample 3 — Subdocument Array Filter with $elemMatch:\ndb.students.find({ grades: { $elemMatch: { subject: \"MongoDB\", marks: { $gte: 85 } } } })\n// Result Output: Returns only students who scored >= 85 in MongoDB specifically.",
      practicalDemo:
        "1. Insert two students: Alice (`grades: [{ sub: \"SQL\", score: 60 }, { sub: \"MongoDB\", score: 95 }]`) and Bob (`grades: [{ sub: \"SQL\", score: 92 }, { sub: \"MongoDB\", score: 70 }]`).\n2. Run `db.students.find({ \"grades.sub\": \"SQL\", \"grades.score\": { $gte: 90 } })` and observe that Alice falsely matches!\n3. Rewrite using `$elemMatch` to confirm only Bob is returned.\n4. Query for students having both `\"SQL\"` and `\"MongoDB\"` skills using `$all` and exact length `2` using `$size`.",
      realWorldUseCases:
        "E-commerce order search filters rely on `$elemMatch` to find orders containing a specific SKU with `quantity >= 2` and `status: \"BACKORDERED\"`. Job portals use `$all` on `requiredSkills` arrays to match candidates holding every mandatory certification.",
      summary:
        "Use direct scalar matching for single-value array containment, `$all` for unordered multi-value membership, and `$elemMatch` whenever multiple conditions must apply to the exact same array element or subdocument.",
    },

    "Projection and Sorting": {
      introduction:
        "Fetching entire documents over the network when an API endpoint only renders a student's name and avatar wastes bandwidth, CPU serialization time, and memory—and worse, accidentally leaks sensitive fields like `passwordHash` or `resetToken` to the browser. **Projection** controls which fields MongoDB includes or excludes from returned documents.\n\nPaired with **sorting** (`.sort()`), applications control presentation order directly inside the database engine. However, sorting large datasets without an index triggers an expensive in-memory blocking sort capped at **100 MB RAM**—making proper understanding of projection semantics, index-backed sorting, and deterministic tie-breakers vital for production reliability.",
      explanation:
        "### How It Works\n- **Inclusion vs Exclusion Projection:** Passed as the second argument to `find(filter, projection)` or via `.project({})`. **Inclusion** (`{ name: 1, email: 1 }`) returns ONLY those fields plus `_id`. **Exclusion** (`{ passwordHash: 0, otpSecret: 0 }`) returns all fields EXCEPT the blacklisted ones.\n- **The Mixing Rule:** You **cannot** mix `1` (inclusion) and `0` (exclusion) in the same projection object—with **one single exception**: `_id: 0` may always be combined with inclusion (`{ name: 1, _id: 0 }`).\n- **Multi-Field Sorting:** `.sort({ score: -1, name: 1 })` sorts descending (`-1`) by `score` first, then breaks ties ascending (`1`) by `name`. Always include `_id: 1` as a final tie-breaker if secondary keys aren't unique.\n- **Array Slice Projection:** `{ comments: { $slice: 5 } }` returns only the first 5 comments (or `-5` for the last 5) without transferring massive arrays.\n\n### Key Comparison / Rules\n- **Whitelist Inclusion vs Blacklist Exclusion:** Security-critical APIs prefer **inclusion** projections (`{ name: 1, role: 1 }`) over exclusion (`{ passwordHash: 0 }`), because if a future developer adds a new `apiSecret` field to the schema, an inclusion whitelist automatically hides it!\n- **Sort 100 MB Memory Limit:** Unindexed sorts must buffer all matching documents in RAM (`100 MB` cap in MongoDB 4.4+) before returning row 1. Either index the sort fields or pass `.allowDiskUse(true)`.\n\n### Common Mistakes & Fixes\n- **Mistake:** Writing `{ name: 1, passwordHash: 0 }` expecting only `name` without `passwordHash`. **Fix:** MongoDB throws `Cannot do exclusion on field passwordHash in inclusion projection`; use `{ name: 1 }` (which already excludes `passwordHash`).\n- **Mistake:** Sorting on non-unique fields like `{ createdAt: -1 }` during pagination, causing rows with identical timestamps to jump between pages. **Fix:** Add a unique tie-breaker: `.sort({ createdAt: -1, _id: -1 })`.",
      concepts: [
        {
          term: "Inclusion Projection ({ field: 1 })",
          detail:
            "Whitelist mode returning strictly the specified fields along with `_id`. Protects APIs against accidentally leaking newly added sensitive fields and enables covered queries when paired with an index.",
        },
        {
          term: "Exclusion Projection ({ field: 0 })",
          detail:
            "Blacklist mode returning every field in the document except those explicitly marked `0`. Useful for stripping large embedded payloads or secret hashes when most other fields are needed.",
        },
        {
          term: "_id Exception Rule",
          detail:
            "`_id` is included automatically in every inclusion projection unless explicitly suppressed with `_id: 0`. It is the only field allowed to carry a `0` inside an otherwise `1`-only projection.",
        },
        {
          term: "Multi-Field Deterministic Sort",
          detail:
            "Passes an ordered key-direction object (`1` ascending, `-1` descending) to `.sort()`. Appending a unique field like `_id` guarantees stable, deterministic ordering across ties.",
        },
        {
          term: "100 MB Blocking Sort Cap",
          detail:
            "When MongoDB cannot satisfy a `.sort()` using an index B-Tree order, it performs an in-memory `SORT` stage capped at 100 MB. Queries exceeding 100 MB fail unless backed by an index or `.allowDiskUse(true)`.",
        },
        {
          term: "$slice Array Projection",
          detail:
            "Limits how many elements of an embedded array are returned (`$slice: 3` for first 3, `$slice: -3` for last 3, or `[skip, count]`). Prevents bloated arrays from inflating network responses.",
        },
      ],
      syntaxBlocks: [
        `// 1. Safe Whitelist Inclusion Projection (Hides passwordHash & _id)
db.users.find(
  { role: "STUDENT" },
  { _id: 0, fullName: 1, email: 1, "profile.avatarUrl": 1 }
);`,
        `// 2. Blacklist Exclusion & Array Slicing
db.posts.find(
  { published: true },
  { internalAuditLog: 0, comments: { $slice: -5 } }
);`,
        `// 3. Multi-Field Deterministic Sort + Chained Driver Methods
db.students
  .find({ active: true })
  .project({ fullName: 1, gpa: 1, enrolledAt: 1 })
  .sort({ gpa: -1, enrolledAt: 1, _id: 1 })
  .limit(20);`,
      ],
      examples:
        "Example 1 — Whitelist Projection Stripping _id:\ndb.students.findOne({ email: \"ananya@vinix.edu\" }, { _id: 0, fullName: 1, track: 1 })\n// Result Output: { fullName: \"Ananya Iyer\", track: \"FullStack\" }\n\nExample 2 — Multi-Field Leaderboard Sort with Tie-Breaker:\ndb.scores.find({}, { _id: 0, user: 1, points: 1 }).sort({ points: -1, user: 1 })\n// Result Output: [ { user: \"Aarav\", points: 980 }, { user: \"Meera\", points: 980 }, { user: \"Rohan\", points: 910 } ]\n\nExample 3 — Returning Only the Latest 2 Activity Entries:\ndb.students.findOne({ email: \"ananya@vinix.edu\" }, { fullName: 1, activity: { $slice: -2 } })\n// Result Output: { _id: ObjectId(...), fullName: \"Ananya Iyer\", activity: [\"Quiz 4\", \"Capstone\"] }",
      practicalDemo:
        "1. Insert user documents containing `name`, `email`, `passwordHash`, `secretToken`, and a 5-element `logs` array.\n2. Attempt `{ name: 1, passwordHash: 0 }` to observe MongoDB's invalid mixed-projection error.\n3. Fix it using whitelist inclusion `{ _id: 0, name: 1, email: 1, logs: { $slice: -2 } }`.\n4. Sort records by `{ score: -1, name: 1, _id: 1 }` and inspect how ties resolve deterministically.",
      realWorldUseCases:
        "REST and GraphQL authentication endpoints enforce strict inclusion projections so user lookup queries never load `passwordHash` or `twoFactorSecret` over the wire, while social feeds combine `.sort({ createdAt: -1, _id: -1 })` with `$slice: 3` to preview only the top 3 comments per post.",
      summary:
        "Use whitelist inclusion projections (`{ field: 1 }`) to minimize payloads and protect secrets, suppress `_id` explicitly with `_id: 0` when needed, and back `.sort()` clauses with indexes and unique tie-breakers.",
    },

    "Pagination Strategies": {
      introduction:
        "Virtually every list endpoint—whether displaying student rosters, order histories, or activity feeds—must paginate results into manageable chunks rather than returning an entire collection at once. MongoDB offers two fundamentally different pagination architectures: **offset pagination** using `.skip(N).limit(K)` and **keyset (cursor-based) pagination** using range filters like `{ _id: { $gt: lastSeenId } }`.\n\nWhile `.skip().limit()` is effortless to implement and supports jumping directly to Page 47, its execution time degrades linearly (`O(N)`) as offsets grow deep—and worse, concurrent inserts or deletes cause duplicate or skipped records between pages. Production APIs serving infinite scrolls or massive tables overwhelmingly rely on keyset cursor pagination for constant `O(log N)` performance.",
      explanation:
        "### How It Works\n- **Offset Pagination (`.skip(N).limit(K)`):** To return page `1,000` with `20` items per page, MongoDB must walk through `19,980` index entries (or documents), discard every single one of them, and return items `19,981`–`20,000`. As `N` reaches hundreds of thousands, latency spikes and cache churn escalates.\n- **Keyset (Cursor) Pagination (`_id > lastId`):** Instead of counting rows to skip, the client sends the unique sort key of the last item rendered on the current page (e.g., `cursor = lastDoc._id`). The next query filters `{ _id: { $gt: ObjectId(cursor) } }`, `.sort({ _id: 1 })`, `.limit(21)`. Because `_id` is B-Tree indexed, MongoDB jumps directly to the bookmark in `O(log N)` regardless of whether you are at item `20` or item `20,000,000`.\n- **Detecting `hasNextPage`:** Fetch `limit + 1` documents (e.g., `21` for a page size of `20`). If `21` documents arrive, set `hasNextPage = true` and slice off the 21st item—eliminating expensive separate `countDocuments()` queries.\n\n### Key Comparison / Rules\n- **Offset (`skip/limit`) Pros & Cons:** Supports arbitrary random page jumps (`?page=12`) and works cleanly on small datasets (`< 10,000` rows), but suffers from deep-page slowdown and row drift under concurrent writes.\n- **Keyset (`lastId`) Pros & Cons:** Delivers constant millisecond latency at any depth and prevents duplicate items when new records are inserted mid-scroll, though it only supports Next/Previous traversal rather than arbitrary page numbers.\n\n### Common Mistakes & Fixes\n- **Mistake:** Paginating with keyset cursor on a non-unique sort field like `createdAt` without a unique tie-breaker, silently dropping items that share the exact same millisecond timestamp. **Fix:** Use a compound cursor `(createdAt, _id)`: `{ $or: [{ createdAt: { $lt: lastTs } }, { createdAt: lastTs, _id: { $lt: lastId } }] }`.\n- **Mistake:** Calling `await db.logs.countDocuments(filter)` on every paginated page request of a 50M-row table. **Fix:** Use the `limit + 1` lookahead trick or `estimatedDocumentCount()` for unfiltered totals.",
      concepts: [
        {
          term: "Offset Pagination (.skip().limit())",
          detail:
            "Skips `(page - 1) * pageSize` entries before yielding up to `pageSize` documents. Simple for small admin tables with numbered page buttons, but incurs O(N) scanning cost at large offsets.",
        },
        {
          term: "Keyset (Cursor) Pagination",
          detail:
            "Uses an indexed range predicate (`_id > lastSeenId`) to jump directly to the boundary of the next slice via a B-Tree seek. Maintains constant O(log N) speed even millions of records deep.",
        },
        {
          term: "Page Drift (Duplicate/Missing Rows)",
          detail:
            "An anomaly in offset pagination where inserting a new item at the top of a sorted list shifts every subsequent item down by one, causing the user to see the last item of Page 1 again at the top of Page 2.",
        },
        {
          term: "N+1 Lookahead Trick",
          detail:
            "Requesting `pageSize + 1` rows from MongoDB and trimming the extra row in memory before sending the response. Tells the UI definitively whether a `Next` button should appear without issuing a second `countDocuments` query.",
        },
        {
          term: "Compound Tie-Breaker Cursor",
          detail:
            "Combines a primary sort key (e.g., `score` or `createdAt`) with `_id` in both `.sort()` and the keyset filter. Ensures zero skipped records even when dozens of documents share identical scores or timestamps.",
        },
        {
          term: "estimatedDocumentCount()",
          detail:
            "Reads collection metadata in O(1) time instead of scanning an index or collection. Ideal for showing approximate totals (`~1.2M records`) without hurting database throughput.",
        },
      ],
      syntaxBlocks: [
        `// 1. Classic Offset Pagination (Suitable for Small Admin Tables)
const page = 3, pageSize = 20;
const items = await db.students
  .find({ active: true })
  .sort({ _id: 1 })
  .skip((page - 1) * pageSize)
  .limit(pageSize)
  .toArray();`,
        `// 2. High-Performance Keyset Cursor Pagination (_id > lastId)
const pageSize = 20;
const filter = lastId ? { _id: { $gt: new ObjectId(lastId) } } : {};

const batch = await db.events
  .find(filter)
  .sort({ _id: 1 })
  .limit(pageSize + 1)
  .toArray();

const hasMore = batch.length > pageSize;
const data = hasMore ? batch.slice(0, pageSize) : batch;
const nextCursor = hasMore ? data[data.length - 1]._id : null;`,
        `// 3. Compound Keyset Cursor (Sorting Descending by score, then _id)
db.leaderboard.find({
  $or: [
    { score: { $lt: lastScore } },
    { score: lastScore, _id: { $lt: ObjectId(lastId) } }
  ]
}).sort({ score: -1, _id: -1 }).limit(20);`,
      ],
      examples:
        "Example 1 — Offset Pagination Page 2 (Limit 2):\ndb.students.find({}, { name: 1 }).sort({ _id: 1 }).skip(2).limit(2)\n// Result Output: Returns documents #3 and #4 after scanning & discarding #1 and #2.\n\nExample 2 — Keyset Cursor Page 2 Using lastId:\ndb.students.find({ _id: { $gt: ObjectId(\"674a1c8e9f1b2c0012a4b502\") } }, { name: 1 }).sort({ _id: 1 }).limit(2)\n// Result Output: Uses IXSCAN directly starting after ...b502 without scanning earlier rows.\n\nExample 3 — Checking Keyset Query Execution Keys Examined:\ndb.students.find({ _id: { $gt: ObjectId(\"674a1c8e9f1b2c0012a4b502\") } }).limit(2).explain(\"executionStats\").executionStats.totalKeysExamined\n// Result Output: 2 (constant regardless of how many million prior documents exist!)",
      practicalDemo:
        "1. Seed 100 ordered documents into a `logs` collection.\n2. Run `.skip(80).limit(10).explain(\"executionStats\")` and note `totalKeysExamined` (`90`).\n3. Run keyset pagination `{ _id: { $gt: id80 } }` with `.limit(10).explain(\"executionStats\")` and note `totalKeysExamined` drops to `10`.\n4. Implement the `limit + 1` lookahead pattern in JavaScript to compute `hasMore` and `nextCursor` cleanly.",
      realWorldUseCases:
        "Social media feeds (X, Instagram), Slack message histories, and Stripe's `/v1/charges?starting_after=ch_...` REST APIs all implement keyset cursor pagination so scrolling infinitely through millions of events never degrades database latency or duplicates newly posted items.",
      summary:
        "Reserve `.skip().limit()` for small datasets requiring numbered page jumps; adopt keyset cursor pagination (`_id > lastId` or compound cursors) paired with `limit + 1` lookahead for fast, drift-free production feeds.",
    },

    "Aggregation": {
      introduction:
        "While `.find()` retrieves and filters individual documents, real applications constantly need server-side analytics: computing average student GPAs per cohort, summing monthly revenue by region, or transforming raw logs into summary KPIs without shipping millions of documents over the network to Node.js.\n\nMongoDB's **Aggregation Framework** processes data through an ordered **pipeline of stages** (`$match`, `$group`, `$sort`, `$project`, `$limit`). Each stage consumes a stream of documents from the stage before it, transforms or summarizes them inside the database engine, and passes the result forward—giving MongoDB expressive analytical power comparable to SQL `WHERE`, `GROUP BY`, and `HAVING`.",
      explanation:
        "### How It Works\nThink of an aggregation pipeline as a Unix shell pipe (`cat | grep | awk | sort`): `db.collection.aggregate([ stage1, stage2, stage3 ])`.\n- **`$match` (Filter Early Rule):** Filters documents identically to `.find()`. Placing `$match` as the **very first stage** lets MongoDB use B-Tree indexes (`IXSCAN`) and drop irrelevant records before expensive grouping or sorting begins.\n- **`$group` & Accumulators:** Collapses input documents sharing a common `_id` grouping expression (e.g., `_id: \"$track\"` or `_id: null` for a grand total across all rows) and computes metrics using accumulators: `$sum` (counts with `$sum: 1` or totals with `$sum: \"$amount\"`), `$avg`, `$min`, `$max`, `$push`, and `$addToSet`.\n- **Post-Group `$match` (SQL `HAVING` Equivalent):** A second `$match` placed *after* `$group` filters aggregated groups (e.g., `{ studentCount: { $gte: 10 } }`).\n- **`$sort` & `$project`:** Reorders grouped buckets and reshapes final output fields—renaming `_id` to readable keys like `trackName` or computing derived fields like percentages.\n\n### Key Comparison / Rules\n- **Field References (`\"$field\"`) vs Literal Values:** Inside `$group` and `$project` expressions, prefixing a string with `$` (`\"$gpa\"`) reads the field's value from the incoming document; omitting `$` (`\"gpa\"`) treats it as a literal string!\n- **Pipeline RAM Limit:** Each aggregation stage is capped at `100 MB` RAM (`allowDiskUse: true` spills oversized sorts/groups to temporary disk files).\n\n### Common Mistakes & Fixes\n- **Mistake:** Putting `$project` or `$unwind` before `$match`, stripping away index usability and scanning the entire collection unnecessarily. **Fix:** Follow the **Filter Early Rule**—push `$match` and `$sort` to the start of the pipeline whenever possible.\n- **Mistake:** Forgetting `_id` inside `$group`, which causes a `The field '_id' must be specified` error. **Fix:** Every `$group` stage MUST define `_id` (use `_id: null` for an ungrouped total).",
      concepts: [
        {
          term: "Aggregation Pipeline",
          detail:
            "An ordered array of transformation stages executed natively inside the MongoDB server. Each stage receives documents as input and emits transformed documents to the next stage.",
        },
        {
          term: "$match Early Optimization",
          detail:
            "Filters documents using standard query operators. Placing `$match` at stage 0 enables MongoDB's query optimizer to leverage B-Tree indexes and drastically shrink memory usage downstream.",
        },
        {
          term: "$group Stage",
          detail:
            "Partitions documents by an `_id` key expression and computes summary metrics per bucket. Setting `_id: null` merges every incoming document into one global summary row.",
        },
        {
          term: "Accumulator Operators ($sum, $avg, $max, $min)",
          detail:
            "Functions valid inside `$group` that aggregate values across all documents belonging to a group. `$sum: 1` counts documents, while `$sum: \"$fee\"` sums numeric values.",
        },
        {
          term: "$project Reshaping Stage",
          detail:
            "Includes, excludes, renames, or computes derived fields (`{ _id: 0, track: \"$_id\", avgGpa: { $round: [\"$avgGpa\", 2] } }`). Also strips intermediate fields to slim down final payloads.",
        },
        {
          term: "SQL-to-Aggregation Mapping",
          detail:
            "Early `$match` maps to SQL `WHERE`, `$group` maps to `GROUP BY`, post-group `$match` maps to `HAVING`, `$sort` maps to `ORDER BY`, and `$project` maps to `SELECT` column expressions.",
        },
      ],
      syntaxBlocks: [
        `// 1. Standard Analytical Pipeline: Filter -> Group -> Having -> Sort -> Reshape
db.enrollments.aggregate([
  { $match: { status: "ACTIVE", year: 2026 } },          // Early indexed filter
  {
    $group: {
      _id: "$track",
      totalStudents: { $sum: 1 },
      totalRevenue: { $sum: "$tuitionPaid" },
      avgScore: { $avg: "$score" },
      topScore: { $max: "$score" }
    }
  },
  { $match: { totalStudents: { $gte: 5 } } },            // Equivalent to SQL HAVING
  { $sort: { totalRevenue: -1 } },
  {
    $project: {
      _id: 0,
      track: "$_id",
      totalStudents: 1,
      totalRevenue: 1,
      avgScore: { $round: ["$avgScore", 2] },
      topScore: 1
    }
  }
]);`,
        `// 2. Global Summary Across All Matching Documents (_id: null)
db.orders.aggregate([
  { $match: { paid: true } },
  {
    $group: {
      _id: null,
      orderCount: { $sum: 1 },
      grossRevenue: { $sum: "$total" },
      avgOrderValue: { $avg: "$total" }
    }
  }
]);`,
        `// 3. Inspecting Optimizer Plan & Enabling Disk Spill for Heavy Groups
db.orders.aggregate(pipeline, { allowDiskUse: true });
db.orders.explain("executionStats").aggregate(pipeline);`,
      ],
      examples:
        "Example 1 — Track-Level Revenue & GPA Summary:\ndb.students.aggregate([ { $match: { active: true } }, { $group: { _id: \"$track\", count: { $sum: 1 }, avgGpa: { $avg: \"$gpa\" } } }, { $sort: { count: -1 } } ])\n// Result Output: [ { _id: \"FullStack\", count: 42, avgGpa: 8.64 }, { _id: \"DataEng\", count: 28, avgGpa: 8.91 } ]\n\nExample 2 — Multi-Field Composite Grouping Key:\ndb.sales.aggregate([ { $group: { _id: { region: \"$region\", month: { $month: \"$soldAt\" } }, revenue: { $sum: \"$amount\" } } } ])\n// Result Output: [ { _id: { region: \"South\", month: 11 }, revenue: 145000 } ]\n\nExample 3 — Filtering Groups with Post-$group $match (HAVING):\ndb.logs.aggregate([ { $group: { _id: \"$ip\", hits: { $sum: 1 } } }, { $match: { hits: { $gt: 1000 } } } ])\n// Result Output: [ { _id: \"203.0.113.45\", hits: 4812 } ] — surfaces rate-limit violators.",
      practicalDemo:
        "1. Seed 10 student enrollment records across 3 tracks (`Web`, `AI`, `Cloud`) with varying `score` and `feePaid`.\n2. Run an aggregation starting with `$match: { feePaid: { $gt: 0 } }`, followed by `$group` computing `count`, `avgScore`, and `totalFees` per `track`.\n3. Add a post-group `$match` keeping only tracks with `count >= 2`.\n4. Append `$sort: { totalFees: -1 }` and `$project` to rename `_id` to `track` and round `avgScore` to 1 decimal place.",
      realWorldUseCases:
        "Admin analytics dashboards compute daily active users, cohort retention, and category revenue charts directly in MongoDB via `$match` + `$group` pipelines, shipping compact 10-row JSON summaries to React charts instead of downloading megabytes of raw transactions.",
      summary:
        "MongoDB's aggregation pipeline chains stages like `$match`, `$group`, `$sort`, and `$project` to perform server-side analytics. Always filter early with `$match` to leverage indexes, specify `_id` in `$group`, and use `$project` to shape final output.",
    },

    "Advanced Aggregation Stages": {
      introduction:
        "Simple `$match` and `$group` pipelines handle flat scalar fields well, but real-world MongoDB schemas store embedded arrays, maintain references across collections, and require dashboards that fetch paginated data plus total counts and category breakdowns in a single round-trip.\n\nAdvanced aggregation stages—specifically **`$unwind`**, **`$lookup`**, **`$facet`**, and **`$addFields`**—unlock relational-grade enrichment, array normalization, and multi-branch reporting directly inside one atomic MongoDB pipeline.",
      explanation:
        "### How It Works\n- **`$unwind` (Deconstructing Arrays):** Expands a document containing an `N`-element array into `N` separate output documents, each holding a single array element. Essential before grouping or counting individual tags, skills, or order line items. Pass `{ path: \"$tags\", preserveNullAndEmptyArrays: true }` to avoid silently dropping documents with empty or missing arrays.\n- **`$lookup` (Left Outer Join):** Joins documents from a foreign collection in the same database. Basic equality syntax `{ from, localField, foreignField, as }` attaches matching foreign documents as an array field (`as`). Sub-pipeline `$lookup` (`let` + `pipeline`) lets you filter, sort, or project the joined records before attaching them.\n- **`$facet` (Multi-Report Single Pass):** Forks the incoming pipeline stream into multiple parallel sub-pipelines (`data`, `totalCount`, `trackStats`) and returns one unified document—ideal for search pages needing paginated items, filter facets, and total counts simultaneously.\n- **`$addFields` (or `$set`):** Appends newly computed fields or overwrites specific fields while automatically preserving all existing fields (unlike `$project`, which drops unmentioned keys).\n\n### Key Comparison / Rules\n- **`$addFields` vs `$project`:** Use `$addFields` when you want to keep all existing fields and add 1–2 calculated properties (`fullName`, `taxTotal`); use `$project` when you want strict inclusion/exclusion reshaping.\n- **`$lookup` Indexing:** Always create an index on `foreignField` in the target collection! Without one, `$lookup` triggers a full collection scan on the foreign collection for *every single* input document (`O(N * M)` collapse).\n\n### Common Mistakes & Fixes\n- **Mistake:** Using `$unwind: \"$tags\"` and wondering why students with `tags: []` vanished from the report. **Fix:** Use `{ $unwind: { path: \"$tags\", preserveNullAndEmptyArrays: true } }`.\n- **Mistake:** Running `$facet` first on a 10M-row collection before `$match`. **Fix:** Filter with `$match` *before* `$facet` so every parallel branch processes only relevant records.",
      concepts: [
        {
          term: "$unwind Array Flattener",
          detail:
            "Emits one document per element of a target array field so downstream `$group` or `$match` stages can aggregate individual array items. Setting `preserveNullAndEmptyArrays: true` keeps parent records with missing or empty arrays.",
        },
        {
          term: "$lookup Left Outer Join",
          detail:
            "Enriches each pipeline document with an array of matching records from another unsharded or sharded collection in the same database. Always index `foreignField` to avoid quadratic O(N*M) nested-loop scans.",
        },
        {
          term: "$lookup Sub-Pipeline (let + pipeline)",
          detail:
            "Advanced `$lookup` syntax that binds local fields into `let` variables and runs an inner aggregation pipeline (`$match`, `$sort`, `$limit`) on the foreign collection. Prevents fetching massive unwanted foreign records.",
        },
        {
          term: "$facet Multi-Branch Pipeline",
          detail:
            "Executes multiple independent sub-pipelines over the same input stream in one server call. Commonly pairs a `rows` branch (`$skip`, `$limit`) with a `metadata` branch (`$count`) for instant search UI pagination.",
        },
        {
          term: "$addFields / $set Stage",
          detail:
            "Computes new properties (`total: { $multiply: [\"$qty\", \"$price\"] }`) while passing every existing document field through untouched. Keeps pipeline definitions concise and resilient when upstream fields evolve.",
        },
        {
          term: "$bucket & $sortByCount",
          detail:
            "Specialized stages that group continuous ranges (like price brackets `0-500`, `500-1000`) or count + sort distinct values in one shorthand stage (`{ $sortByCount: \"$skills\" }`).",
        },
      ],
      syntaxBlocks: [
        `// 1. $unwind + $group to Rank Most Popular Skills Across Students
db.students.aggregate([
  { $unwind: { path: "$skills", preserveNullAndEmptyArrays: false } },
  { $group: { _id: "$skills", studentCount: { $sum: 1 } } },
  { $sort: { studentCount: -1 } }
]);`,
        `// 2. $lookup Left Join with Filtered Sub-Pipeline & $addFields
db.orders.aggregate([
  { $match: { customerId: ObjectId("674a1c8e9f1b2c0012a4b501") } },
  {
    $lookup: {
      from: "courses",
      localField: "courseId",
      foreignField: "_id",
      as: "courseInfo"
    }
  },
  { $unwind: { path: "$courseInfo", preserveNullAndEmptyArrays: true } },
  { $addFields: { courseTitle: "$courseInfo.title" } }
]);`,
        `// 3. $facet Paginated Search Results + Total Count + Category Facets
db.courses.aggregate([
  { $match: { published: true } },
  {
    $facet: {
      totalMeta: [{ $count: "total" }],
      categories: [{ $group: { _id: "$category", count: { $sum: 1 } } }],
      items: [{ $sort: { rating: -1 } }, { $skip: 0 }, { $limit: 10 }]
    }
  }
]);`,
      ],
      examples:
        "Example 1 — Counting Tag Frequencies via $unwind:\ndb.posts.aggregate([ { $unwind: \"$tags\" }, { $group: { _id: \"$tags\", count: { $sum: 1 } } }, { $sort: { count: -1 } } ])\n// Result Output: [ { _id: \"mongodb\", count: 14 }, { _id: \"sql\", count: 11 } ]\n\nExample 2 — Enriching Invoices with Student Names via $lookup:\ndb.invoices.aggregate([ { $lookup: { from: \"students\", localField: \"studentId\", foreignField: \"_id\", as: \"student\" } }, { $project: { amount: 1, studentName: { $arrayElemAt: [\"$student.fullName\", 0] } } } ])\n// Result Output: [ { _id: ObjectId(...), amount: 4999, studentName: \"Ananya Iyer\" } ]\n\nExample 3 — Single-Query $facet Output:\n// Result Output: [ { totalMeta: [ { total: 48 } ], categories: [ { _id: \"Backend\", count: 18 } ], items: [ ...10 docs ] } ]",
      practicalDemo:
        "1. Create `students` (with `skills: [\"SQL\", \"Node\"]`) and `submissions` (referencing `studentId`).\n2. Run `$unwind: \"$skills\"` + `$group` to compute skill popularity across all students.\n3. Join `submissions` to `students` using `$lookup` and verify that indexing `students._id` keeps the join fast.\n4. Combine `$match` with `$facet` to output both `totalCount` and the top 3 `submissions` in a single aggregation call.",
      realWorldUseCases:
        "E-commerce search pages use `$facet` to simultaneously return page 1 of matching products, total result counts, and sidebar brand/price filter counts in one database round-trip, while reporting jobs rely on `$unwind` and `$lookup` to flatten nested line-item arrays into financial summaries.",
      summary:
        "`$unwind` normalizes arrays for aggregation, `$lookup` performs left joins across collections (always index `foreignField`), `$addFields` appends derived properties non-destructively, and `$facet` executes parallel summary branches in a single pass.",
    },

    "Relationships": {
      introduction:
        "Data modeling in MongoDB revolves around one foundational question: **should related data be embedded inside a single document, or referenced across separate collections?** Unlike relational databases where 3rd Normal Form dictates splitting nearly every 1:Many relationship into separate tables, MongoDB empowers architects to choose between embedding and referencing based on cardinality, growth bounds, and read/write patterns.\n\nMaking the wrong choice hurts both performance and correctness: blindly embedding unbounded arrays leads to the 16 MB limit and write amplification, while over-normalizing small sub-objects forces slow `$lookup` joins or N+1 `.populate()` calls on every request.",
      explanation:
        "### How It Works\n- **1:Few Embedding (Denormalization):** When a parent owns a small, bounded set of children accessed almost exclusively with the parent (e.g., a student's 2–3 shipping addresses or 5 social links), embed them directly. One query fetches everything atomically.\n- **1:Many & 1:Squillions Referencing:** When a parent can accumulate thousands or millions of children (e.g., a course with `50,000` forum comments or an IoT device emitting millions of readings), store children in their own collection with a `parentId` foreign reference (`ObjectId`) indexed for fast queries. For M:N (Many-to-Many) relationships like students <-> courses, either embed small arrays of IDs on one side or use an `enrollments` junction collection.\n- **Mongoose `.populate()` vs `$lookup`:** In Mongoose ODM, calling `.populate(\"studentId\")` does NOT run a server-side join—it executes a second hidden `find({ _id: { $in: [...] } })` query in Node.js and stitches objects together in memory. For complex server filtering on joined fields, use `$lookup` instead.\n- **Extended Reference / Snapshot Modeling:** When an invoice references a `productId`, embedding a **point-in-time snapshot** (`{ productId, titleAtPurchase: \"Bootcamp\", priceAtPurchase: 4999 }`) avoids extra joins on order history AND preserves historical prices even if the catalog price changes next month!\n\n### Key Comparison / Rules\n- **Rule of Thumb (Embed vs Reference):** Embed when child data is bounded (< ~100 items), read together with the parent, and rarely queried independently; reference when children grow unboundedly, exceed 16 MB risk, or update frequently at different rates.\n\n### Common Mistakes & Fixes\n- **Mistake:** Embedding all user comments inside a `BlogPost` document, eventually hitting 16 MB on viral posts. **Fix:** Move comments to a `comments` collection keyed by `{ postId, createdAt }` (or use the Bucket/Outlier pattern).\n- **Mistake:** Storing only `productId` inside historical orders and running `.populate()`—so updating a product's price alters past customer receipts! **Fix:** Snapshot immutable attributes (`price`, `name`) directly onto the order item at checkout time.",
      concepts: [
        {
          term: "Embedding (1:1 and 1:Few)",
          detail:
            "Storing dependent subdocuments or small bounded arrays inside the parent document. Delivers single-seek read performance and atomic single-document updates without joins.",
        },
        {
          term: "Referencing (1:Many and M:N)",
          detail:
            "Storing related entities in separate collections linked via `ObjectId` fields (`authorId`, `courseId`). Prevents unbounded document growth, eliminates duplicate updates, and lets child records be queried independently.",
        },
        {
          term: "Mongoose .populate() Mechanics",
          detail:
            "An application-layer helper that collects referenced `ObjectId`s from query results, issues a batched `$in` query to the target collection, and hydrates nested objects in Node.js memory.",
        },
        {
          term: "Extended Reference Pattern",
          detail:
            "Copying a few frequently displayed fields from a referenced document (e.g., `{ authorId, authorName, authorAvatar }`) onto the child document to avoid joins on read-heavy list views.",
        },
        {
          term: "Snapshot Modeling",
          detail:
            "Persisting point-in-time copies of mutable master data inside historical records (such as billing address and unit price on an invoice). Guarantees historical accuracy even when master records change later.",
        },
        {
          term: "Junction Collection (M:N)",
          detail:
            "A dedicated collection linking two large entities (e.g., `enrollments` holding `studentId`, `courseId`, `enrolledAt`, `grade`). Essential when the relationship itself carries metadata and timestamps.",
        },
      ],
      syntaxBlocks: [
        `// 1. 1:Few Embedding (Student + Bounded Addresses)
{
  _id: ObjectId("674a...01"),
  fullName: "Devika Nair",
  addresses: [
    { label: "Home", city: "Kochi", zip: "682001" },
    { label: "Campus", city: "Bengaluru", zip: "560001" }
  ]
}`,
        `// 2. M:N Junction Collection + Snapshot Modeling (Enrollments)
{
  _id: ObjectId("674b...99"),
  studentId: ObjectId("674a...01"),
  courseId: ObjectId("674c...55"),
  courseSnapshot: {
    code: "MDB-201",
    title: "MongoDB Architecture",
    feePaid: NumberDecimal("2999.00")
  },
  enrolledAt: ISODate("2026-08-01T10:00:00Z")
}`,
        `// 3. Mongoose .populate() vs Native $lookup
// Mongoose (runs 2 queries: find enrollments, then find students with $in):
const list = await Enrollment.find({ courseId })
  .populate("studentId", "fullName email")
  .lean();`,
      ],
      examples:
        "Example 1 — Querying Unbounded Referenced Comments with Pagination:\ndb.comments.find({ postId: ObjectId(\"674a...11\") }).sort({ createdAt: -1 }).limit(20)\n// Result Output: Retrieves latest 20 comments without touching or bloating the parent Post document.\n\nExample 2 — Snapshot Preserving Historical Course Price:\ndb.courses.updateOne({ code: \"MDB-201\" }, { $set: { price: NumberDecimal(\"3999.00\") } })\ndb.enrollments.findOne({ \"courseSnapshot.code\": \"MDB-201\" }, { \"courseSnapshot.feePaid\": 1 })\n// Result Output: { _id: ..., courseSnapshot: { feePaid: NumberDecimal(\"2999.00\") } } — historical receipt stays accurate!\n\nExample 3 — Hybrid Extended Reference Avoiding Join on Feed:\ndb.posts.find({}, { title: 1, \"author.name\": 1, \"author.avatar\": 1 }).limit(10)\n// Result Output: Renders post feed with author names in a single query without $lookup.",
      practicalDemo:
        "1. Model a `students` collection embedding 1–2 `emergencyContacts` (1:Few) and a separate `submissions` collection referencing `studentId` and `assignmentId` (1:Many).\n2. Add a `snapshot` subdocument to `submissions` capturing `assignmentTitle` and `maxMarks` at submission time.\n3. Update `maxMarks` on the parent `assignments` document and verify old `submissions` still retain their original `snapshot.maxMarks`.\n4. Query all submissions for one student using an indexed `studentId` filter.",
      realWorldUseCases:
        "E-commerce platforms embed small `shippingAddress` objects on `Orders` (snapshot modeling) while referencing `userId` and `warehouseId`, and social platforms store unbounded `followers` in a dedicated edge collection rather than an ever-growing array inside the `User` document.",
      summary:
        "Embed bounded 1:1 and 1:Few subdata for single-read speed, reference unbounded 1:Many or M:N relationships via indexed `ObjectId`s, and use Snapshot/Extended Reference modeling to prevent joins while keeping historical records immutable.",
    },

    "Indexing and Query Performance": {
      introduction:
        "Without indexes, every MongoDB query performs a **Collection Scan (`COLLSCAN`)**, reading every single document in the collection from disk or RAM to check if it matches your filter. On 500 documents, a `COLLSCAN` feels instantaneous; on 5,000,000 documents, it spikes CPU to 100%, evicts hot pages from the WiredTiger cache, and stalls every concurrent API request.\n\nIndexes organize chosen fields into sorted **B-Tree** structures so MongoDB locates matching records in logarithmic `O(log N)` time (`IXSCAN`). Learning how to design single-field, compound, and unique indexes—guided by the **ESR Rule** and verified with `.explain(\"executionStats\")`—separates hobby prototypes from production-grade databases.",
      explanation:
        "### How It Works\nWhen you run `db.students.createIndex({ track: 1, gpa: -1 })`, WiredTiger builds a B-Tree storing sorted tuples `(track, gpa)` mapped to document RecordIds. Every write (`insert`, `update`, `delete`) must also update affected indexes, so indexes dramatically accelerate reads at a small cost to write throughput and RAM.\n\n- **Single vs Compound Indexes:** A single index accelerates queries on one field (`email`). A **compound index** (`{ a: 1, b: 1, c: -1 }`) accelerates queries on its **prefixes**: `(a)`, `(a, b)`, and `(a, b, c)`—but CANNOT efficiently serve queries filtering on `(b)` alone!\n- **The ESR Rule (Equality, Sort, Range):** Optimal compound index key order is always: 1) **E**quality fields (`status: \"ACTIVE\"`), 2) **S**ort fields (`createdAt: -1`), 3) **R**ange fields (`score: { $gte: 80 }`). Putting Sort before Range eliminates slow in-memory `SORT` stages.\n- **Unique Constraints:** Passing `{ unique: true }` prevents duplicate values (e.g., `email`), rejecting duplicates at the storage layer with error `E11000`.\n- **`.explain(\"executionStats\")`:** Runs the query plan and reports `winningPlan.stage` (`IXSCAN` vs `COLLSCAN` vs `FETCH`), `executionTimeMillis`, `totalKeysExamined`, and `totalDocsExamined`.\n\n### Key Comparison / Rules\n- **Covered Query (`PROJECTION_COVERED`):** When every queried AND projected field lives inside the index (and `_id: 0` is projected if `_id` isn't in the index), `totalDocsExamined` drops to `0`—MongoDB answers straight from the B-Tree!\n- **Selectivity:** High-cardinality fields (`email`, `orderId`) produce dramatically better index selectivity than low-cardinality booleans (`isActive`).\n\n### Common Mistakes & Fixes\n- **Mistake:** Creating 15 redundant single-field indexes on a collection, bloating `indexSize` past RAM and slowing inserts. **Fix:** Consolidate overlapping queries into compound indexes ordered by the ESR Rule.\n- **Mistake:** Putting a range filter (`gpa: { $gte: 8 }`) before a sort key (`createdAt: -1`) in a compound index, causing an in-memory `SORT` stage. **Fix:** Follow **E-S-R**: `{ status: 1, createdAt: -1, gpa: 1 }`.",
      concepts: [
        {
          term: "COLLSCAN vs IXSCAN",
          detail:
            "`COLLSCAN` inspects every document in the collection sequentially (O(N)), while `IXSCAN` traverses a sorted B-Tree index to locate matching keys in O(log N) time. Eliminating `COLLSCAN` on hot queries is the primary goal of indexing.",
        },
        {
          term: "Compound Index Prefix Rule",
          detail:
            "A compound index `{ a: 1, b: 1, c: 1 }` automatically serves queries on `{ a }`, `{ a, b }`, and `{ a, b, c }` without extra single-field indexes. Queries skipping the leading field `a` cannot use the B-Tree prefix efficiently.",
        },
        {
          term: "ESR Rule (Equality, Sort, Range)",
          detail:
            "A design heuristic ordering compound index keys by Equality filters first, Sort keys second, and Range inequalities last. Ordering keys this way avoids expensive in-memory sorting while minimizing scanned index keys.",
        },
        {
          term: "Unique Index ({ unique: true })",
          detail:
            "Enforces uniqueness across all documents on one field or a composite tuple (e.g., `{ studentId: 1, courseId: 1 }`). Pair with `{ sparse: true }` or `partialFilterExpression` when optional fields may be omitted.",
        },
        {
          term: ".explain('executionStats')",
          detail:
            "Diagnostic mode executing a query and returning real timing and scan counters (`totalKeysExamined`, `totalDocsExamined`, `nReturned`). Ideal queries show `totalKeysExamined ≈ nReturned` and zero `SORT` stages.",
        },
        {
          term: "Covered Query",
          detail:
            "A query satisfied entirely from index entries without fetching full documents from disk (`totalDocsExamined: 0`). Requires all filter and projected fields to exist in the index with `_id: 0` if `_id` is absent.",
        },
      ],
      syntaxBlocks: [
        `// 1. Unique Single-Field & Composite Indexes
db.students.createIndex({ email: 1 }, { unique: true });

// Prevent duplicate enrollment of the same student in the same course:
db.enrollments.createIndex({ studentId: 1, courseId: 1 }, { unique: true });`,
        `// 2. ESR Compound Index for Query:
// find({ track: "FullStack", gpa: { $gte: 8.5 } }).sort({ enrolledAt: -1 })
// E: track | S: enrolledAt | R: gpa
db.students.createIndex({ track: 1, enrolledAt: -1, gpa: 1 });`,
        `// 3. Verifying Index Usage & Covered Queries with explain()
db.students
  .find({ track: "FullStack", gpa: { $gte: 8.5 } }, { _id: 0, track: 1, enrolledAt: 1, gpa: 1 })
  .sort({ enrolledAt: -1 })
  .explain("executionStats");`,
      ],
      examples:
        "Example 1 — Slow COLLSCAN Before Indexing:\ndb.students.find({ email: \"ananya@vinix.edu\" }).explain(\"executionStats\")\n// Result Output: stage: \"COLLSCAN\", nReturned: 1, totalDocsExamined: 50000, executionTimeMillis: 38\n\nExample 2 — Fast IXSCAN After Unique Index Creation:\ndb.students.createIndex({ email: 1 }, { unique: true })\ndb.students.find({ email: \"ananya@vinix.edu\" }).explain(\"executionStats\")\n// Result Output: stage: \"IXSCAN\", nReturned: 1, totalKeysExamined: 1, totalDocsExamined: 1, executionTimeMillis: 0\n\nExample 3 — Enforcing Uniqueness Error:\ndb.students.insertOne({ email: \"ananya@vinix.edu\" })\n// Result Output: MongoServerError: E11000 duplicate key error collection: vinix_lms.students index: email_1",
      practicalDemo:
        "1. Insert 5,000 synthetic student documents into a test collection using a `for` loop in `mongosh`.\n2. Run `find({ track: \"AI\", score: { $gte: 85 } }).sort({ createdAt: -1 }).explain(\"executionStats\")` and record `COLLSCAN` and `executionTimeMillis`.\n3. Create an ESR-ordered compound index `{ track: 1, createdAt: -1, score: 1 }`.\n4. Re-run `.explain(\"executionStats\")` and verify `IXSCAN`, zero in-memory `SORT` stage, and drastically lower `totalDocsExamined`.",
      realWorldUseCases:
        "High-traffic SaaS APIs audit slow queries (>100ms) using MongoDB Atlas Performance Advisor and apply ESR compound indexes so multi-tenant queries (`{ orgId: X, status: \"OPEN\" }` sorted by `updatedAt: -1`) return in under 2 milliseconds across tens of millions of rows.",
      summary:
        "Replace expensive `COLLSCAN` reads with `IXSCAN` using single, unique, and ESR-ordered compound indexes (`Equality -> Sort -> Range`). Always verify real `totalKeysExamined` and `totalDocsExamined` metrics using `.explain(\"executionStats\")`.",
    },

    "Advanced MongoDB": {
      introduction:
        "Beyond everyday CRUD and standard B-Tree indexes, production MongoDB architectures leverage specialized capabilities to automate data expiration, power keyword search, and guarantee multi-document transactional integrity. **TTL (Time-To-Live) indexes** silently purge stale OTP tokens and logs, **Text indexes** handle linguistic stemming and relevance scoring, and **Multi-Document ACID Transactions** coordinate atomic updates across multiple collections or records.\n\nUnderstanding the mechanics—and operational constraints—of each of these three advanced features equips engineers to replace fragile external cron scripts, reduce infrastructure sprawl, and implement bulletproof financial workflows.",
      explanation:
        "### How It Works\n- **TTL Auto-Expiring Indexes:** Created on a `Date` (or array of `Date`) field with `{ expireAfterSeconds: N }`. A background MongoDB thread wakes up every **60 seconds** and deletes documents whose timestamp plus `N` seconds is older than the current clock time. Setting `expireAfterSeconds: 0` lets each document declare its own exact `expiresAt` timestamp!\n- **Text Search Indexes:** `createIndex({ title: \"text\", bio: \"text\" }, { weights: { title: 10, bio: 2 } })` tokenizes words, removes language stop-words (\"the\", \"is\"), applies Snowball stemming (\"running\" -> \"run\"), and supports `$text: { $search: \"...\" }` ranked by `$meta: \"textScore\"`.\n- **Replica-Set Multi-Document ACID Transactions:** While single-document writes are always atomic, transferring funds between two accounts or decrementing inventory while writing an invoice spans multiple documents. Starting a `ClientSession` (`session.withTransaction(...)`) executes multi-collection writes under **Snapshot Isolation**, committing all changes atomically or rolling back cleanly on conflict.\n\n### Key Comparison / Rules\n- **Transactions Requirement:** Multi-document ACID transactions require a **Replica Set** (even a single-node local replica set) or sharded cluster; standalone single-`mongod` servers without replication cannot open transactions because transactions rely on the oplog.\n- **Text Index Limits:** A collection can have at most **one** compound `text` index. For advanced fuzzy typo tolerance or autocomplete, pair MongoDB with Atlas Search (Lucene).\n\n### Common Mistakes & Fixes\n- **Mistake:** Expecting a TTL index to delete an expired OTP within 1 millisecond of expiry. **Fix:** TTL sweeps run roughly every 60 seconds; always enforce `expiresAt: { $gt: new Date() }` in your query logic as well!\n- **Mistake:** Keeping multi-document transactions open while calling external HTTP APIs (Stripe/Email), causing `TransientTransactionError` lock contention. **Fix:** Keep transactions brief (< 60s default limit) and strictly local to DB reads/writes.",
      concepts: [
        {
          term: "TTL (Time-To-Live) Index",
          detail:
            "A special single-field index on a `Date` attribute that instructs a background MongoDB reaper thread to purge expired documents automatically. Eliminates cron cleanup jobs for sessions, OTPs, and temporary logs.",
        },
        {
          term: "Dynamic Per-Doc Expiry (expireAfterSeconds: 0)",
          detail:
            "When `expireAfterSeconds` is set to `0` on an `expiresAt` date field, each document specifies its own exact expiration time. Useful when free users get 24-hour sessions and admins get 1-hour sessions.",
        },
        {
          term: "Text Index & Stemming",
          detail:
            "Tokenizes and stems string fields into an inverted-style index supporting `$text` keyword queries, phrase matching (`\"exact phrase\"`), negation (`-word`), and weighted relevance scores via `$meta: \"textScore\"`.",
        },
        {
          term: "Multi-Document ACID Transactions",
          detail:
            "Provides Atomicity, Consistency, Isolation (Snapshot Isolation), and Durability across multiple documents and collections using `session.withTransaction()`. If any write fails or encounters a write conflict, the entire batch rolls back.",
        },
        {
          term: "ClientSession Binding",
          detail:
            "Every read and write inside a multi-document transaction MUST explicitly pass `{ session }` in its options object. Omitting `{ session }` causes that operation to execute outside the transaction boundary!",
        },
        {
          term: "Partial Index",
          detail:
            "Indexes only documents satisfying a `partialFilterExpression` (e.g., `{ status: \"PENDING\" }`). Dramatically shrinks index RAM consumption when 99% of historical documents are archived.",
        },
      ],
      syntaxBlocks: [
        `// 1. TTL Index (Fixed 15-Min Expiry vs Per-Document expiresAt)
db.password_resets.createIndex({ createdAt: 1 }, { expireAfterSeconds: 900 });

// Per-document TTL (deletes when current time passes expiresAt):
db.sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });`,
        `// 2. Weighted Text Index & Relevance-Sorted Search
db.courses.createIndex(
  { title: "text", description: "text" },
  { weights: { title: 10, description: 2 }, name: "CourseTextIdx" }
);

db.courses
  .find({ $text: { $search: "database indexing -legacy" } }, { score: { $meta: "textScore" } })
  .sort({ score: { $meta: "textScore" } });`,
        `// 3. Replica-Set ACID Transaction (Node.js Driver)
const session = client.startSession();
try {
  await session.withTransaction(async () => {
    await db.wallets.updateOne({ userId: fromId, balance: { $gte: 500 } }, { $inc: { balance: -500 } }, { session });
    await db.wallets.updateOne({ userId: toId }, { $inc: { balance: 500 } }, { session });
    await db.transfers.insertOne({ fromId, toId, amount: 500, at: new Date() }, { session });
  });
} finally {
  await session.endSession();
}`,
      ],
      examples:
        "Example 1 — Text Search Returning Weighted Relevance Scores:\ndb.courses.find({ $text: { $search: \"aggregation\" } }, { _id: 0, title: 1, score: { $meta: \"textScore\" } })\n// Result Output: [ { title: \"MongoDB Aggregation Pipeline\", score: 11.5 }, { title: \"Backend Analytics\", score: 1.5 } ]\n\nExample 2 — Safe OTP Verification Respecting TTL Lag:\ndb.password_resets.findOne({ email: \"raj@vinix.edu\", code: \"839201\", createdAt: { $gte: new Date(Date.now() - 900000) } })\n// Result Output: Returns valid OTP even if the 60s background TTL thread hasn't swept an expired sibling yet.\n\nExample 3 — Partial Unique Index (Allow Multiple Deleted Emails, One Active Email):\ndb.users.createIndex({ email: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } })\n// Result Output: \"email_1\" (prevents active duplicates while permitting soft-deleted re-signups)",
      practicalDemo:
        "1. Create a `temp_otps` collection with a TTL index `{ createdAt: 1 }, { expireAfterSeconds: 60 }` and insert a document with `createdAt: new Date()`.\n2. Wait ~70 seconds and query `db.temp_otps.find()` to verify automatic background deletion.\n3. Create a weighted text index on `articles` (`title: 5, body: 1`) and run a `$text` query excluding a word with `-`.\n4. Review a replica-set `session.withTransaction` block and verify `{ session }` is passed to every operation.",
      realWorldUseCases:
        "Authentication systems purge expired refresh tokens via TTL indexes, developer documentation portals serve instant weighted `$text` search over Markdown docs, and fintech wallets use replica-set `withTransaction()` to debit sender balances and credit merchant payouts atomically.",
      summary:
        "TTL indexes automate expiration sweeps every 60 seconds, weighted `$text` indexes handle built-in keyword ranking, and `session.withTransaction()` guarantees multi-document ACID atomicity on MongoDB replica sets.",
    },

    "Mini Project: Student Records Management": {
      introduction:
        "Theory turns into mastery when all MongoDB primitives—schema validation, unique & ESR compound indexes, CRUD updates, array querying, and multi-stage aggregation—work together inside a cohesive domain system. In this capstone project, you will architect a **Student Records Management System** (`vinix_academy`) capable of enforcing strict BSON data integrity while powering live registrar operations and executive analytics.\n\nRather than designing an ad-hoc collection that breaks under duplicate emails or string-typed fees, you will build a validated schema, guard enrollments with composite uniqueness, query nested module progress cleanly, and generate real-time cohort revenue and completion leaderboards.",
      explanation:
        "### How It Works\nThe architecture balances **embedding** and **referencing** thoughtfully:\n- **`students` Collection:** Stores student identity (`fullName`, `email`, `track`, `enrolledAt`), embedded bounded `address` subdocument, and an array of `skills`. Protected by `$jsonSchema` validation (`Decimal128` fees, `enum` tracks, `ISODate` timestamps) and a `{ unique: true }` index on `email`.\n- **`enrollments` Collection:** Stores unbounded M:N course registrations (`studentId`, `courseCode`, `modulesCompleted`, `score`, `feePaid: Decimal128`, `status`). Backed by a composite unique index `{ studentId: 1, courseCode: 1 }` so a student cannot accidentally be double-billed for the same course, plus an ESR index `{ status: 1, score: -1 }` for leaderboards.\n- **Operational & Analytical Layer:** Combines atomic `$addToSet` / `$inc` updates when students pass modules with `$lookup` + `$unwind` + `$group` pipelines to compute cohort pass rates and top performers.\n\n### Key Comparison / Rules\n- **Single-Collection vs Two-Collection Design:** Embedding `enrollments` inside `students` works for small bootcamps, but separating `enrollments` scales cleanly when students take 50+ courses or when you need fast cross-student course leaderboards without scanning every student profile.\n\n### Common Mistakes & Fixes\n- **Mistake:** Storing `feePaid` as JavaScript `Number` (`double`) and failing `$jsonSchema` decimal validation. **Fix:** Wrap fees in `NumberDecimal(\"4999.00\")`.\n- **Mistake:** Running `$lookup` from `enrollments` to `students` without indexing `students._id` (automatic) or forgetting to index `enrollments.studentId` when querying from the student side. **Fix:** Always index foreign key reference fields.",
      concepts: [
        {
          term: "Validated Domain Schema",
          detail:
            "Attaching `$jsonSchema` rules directly to `students` and `enrollments` guarantees every insert and update carries valid emails, `Decimal128` fees, `ISODate` timestamps, and approved status enums.",
        },
        {
          term: "Unique Email & Composite Guard",
          detail:
            "A unique index on `students.email` prevents duplicate accounts, while a compound unique index on `enrollments(studentId, courseCode)` eliminates duplicate course registrations at the database level.",
        },
        {
          term: "Atomic Progress Tracking",
          detail:
            "Using `$addToSet` on `completedModules` paired with `$inc` on `score` ensures retrying a module completion webhook never double-awards points or duplicates module IDs.",
        },
        {
          term: "Indexed Leaderboard Pipeline",
          detail:
            "Combining an early `$match` on `status` with `$sort` backed by an ESR index and `$lookup` enrichment produces fast top-performer boards.",
        },
        {
          term: "Faceted Registrar Dashboard",
          detail:
            "A `$facet` pipeline computes track counts, total revenue (`$sum` over `Decimal128`), and paginated student rows in one network round-trip.",
        },
        {
          term: "Snapshot Course Metadata",
          detail:
            "Storing `courseCode` and `feePaid` on `enrollments` ensures revenue reports stay historically accurate even if course prices are revised later.",
        },
      ],
      syntaxBlocks: [
        `// 1. Setup Validated Collections & Indexes
db.createCollection("students", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["_id", "fullName", "email", "track", "enrolledAt"],
      properties: {
        _id: { bsonType: "objectId" },
        fullName: { bsonType: "string", minLength: 2 },
        email: { bsonType: "string", pattern: "^.+@.+\\\\..+$" },
        track: { enum: ["FullStack", "DataEng", "Cloud"] },
        skills: { bsonType: "array", items: { bsonType: "string" } },
        enrolledAt: { bsonType: "date" }
      }
    }
  }
});
db.students.createIndex({ email: 1 }, { unique: true });
db.enrollments.createIndex({ studentId: 1, courseCode: 1 }, { unique: true });
db.enrollments.createIndex({ courseCode: 1, score: -1 });`,
        `// 2. Idempotent Module Completion Update & Keyset Student Roster
db.enrollments.updateOne(
  { studentId: ObjectId("674a...01"), courseCode: "MDB-101", completedModules: { $ne: "M3" } },
  {
    $addToSet: { completedModules: "M3" },
    $inc: { score: 25 },
    $set: { updatedAt: new Date() }
  }
);`,
        `// 3. Domain Analytics: Track Revenue & Top Performers via Aggregation
db.enrollments.aggregate([
  { $match: { status: "ACTIVE" } },
  {
    $lookup: {
      from: "students",
      localField: "studentId",
      foreignField: "_id",
      as: "student"
    }
  },
  { $unwind: "$student" },
  {
    $group: {
      _id: "$student.track",
      activeEnrollments: { $sum: 1 },
      totalRevenue: { $sum: "$feePaid" },
      avgScore: { $avg: "$score" },
      topScore: { $max: "$score" }
    }
  },
  { $sort: { totalRevenue: -1 } }
]);`,
      ],
      examples:
        "Example 1 — Rejecting Duplicate Course Registration:\ndb.enrollments.insertOne({ studentId: ObjectId(\"674a...01\"), courseCode: \"MDB-101\", feePaid: NumberDecimal(\"2999.00\") })\n// Result Output: MongoServerError: E11000 duplicate key error (blocked by composite unique index)\n\nExample 2 — Guarded Atomic Module Credit:\ndb.enrollments.updateOne({ studentId: ObjectId(\"674a...01\"), courseCode: \"MDB-101\", completedModules: { $ne: \"M3\" } }, { $addToSet: { completedModules: \"M3\" }, $inc: { score: 25 } })\n// Result Output: { acknowledged: true, matchedCount: 0, modifiedCount: 0 } if M3 was already completed — zero double-scoring!\n\nExample 3 — Track Revenue & Score Analytics Output:\n// Result Output: [ { _id: \"FullStack\", activeEnrollments: 18, totalRevenue: NumberDecimal(\"53982.00\"), avgScore: 88.4, topScore: 99 } ]",
      practicalDemo:
        "1. Initialize `vinix_academy`, create the validated `students` collection, and add the unique `email` index plus composite `(studentId, courseCode)` index on `enrollments`.\n2. Seed 5 students across `FullStack` and `DataEng` with `NumberDecimal` fees and `skills` arrays, intentionally testing one invalid track to confirm `$jsonSchema` rejects it.\n3. Simulate module completion using the guarded `$ne` + `$addToSet` + `$inc` update twice to verify idempotency.\n4. Run the `$lookup` + `$group` analytics pipeline and verify index usage with `.explain(\"executionStats\")`.",
      realWorldUseCases:
        "EdTech platforms and learning management systems (LMS) use this exact hybrid design to prevent duplicate student accounts, guarantee idempotent quiz/module scoring under retries, and power real-time instructor cohort dashboards directly from MongoDB.",
      summary:
        "Combining `$jsonSchema` validation, unique single/composite indexes, guarded atomic array updates, and `$lookup`/`$group` pipelines transforms MongoDB from a simple JSON store into a reliable, analytics-ready Student Records backend.",
    },
  },

  SQL: {
    "Introduction": {
      introduction:
        "SQL (Structured Query Language) is the universal declarative language of Relational Database Management Systems (RDBMS) such as PostgreSQL, MySQL, SQL Server, and SQLite. Originating from Edgar F. Codd's 1970 relational model grounded in mathematical set theory and predicate logic, SQL organizes data into strictly typed **tables (relations)** composed of **rows (tuples)** and **columns (attributes)**.\n\nUnlike imperative programming languages where you write loops telling the computer *how* to search files, SQL is **declarative**: you specify *what* result set you want, and the database's cost-based query planner computes the optimal execution strategy using indexes, hash joins, and ACID-compliant storage engines.",
      explanation:
        "### How It Works\nIn a relational database, entities live in separate normalized tables linked by **Primary Keys** (unique row identifiers) and **Foreign Keys** (columns referencing a parent table's primary key). Every SQL statement falls into one of four functional sublanguages:\n- **DDL (Data Definition Language):** Defines and alters structural schemas (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`).\n- **DML (Data Manipulation Language):** Mutates rows inside tables (`INSERT`, `UPDATE`, `DELETE`, `MERGE`).\n- **DQL (Data Query Language):** Retrieves and analyzes data without mutating state (`SELECT`).\n- **DCL / TCL (Data Control & Transaction Control):** Manages permissions (`GRANT`, `REVOKE`) and atomic transaction boundaries (`BEGIN`, `COMMIT`, `ROLLBACK`).\n\nEvery production RDBMS guarantees **ACID** transactions: **Atomicity** (all statements succeed or all roll back), **Consistency** (constraints and foreign keys are never violated), **Isolation** (concurrent transactions do not corrupt each other's intermediate state), and **Durability** (committed writes survive power loss via Write-Ahead Logging).\n\n### Key Comparison / Rules\n- **Relational Tables vs Document Collections:** Relational tables enforce rigid column types and prevent orphaned child references via Foreign Keys (`REFERENTIAL INTEGRITY`), making them ideal for banking ledgers, ERP systems, and complex multi-entity reporting.\n- **Declarative Execution:** Writing `SELECT ... JOIN ... WHERE` never dictates loop order; PostgreSQL's planner inspects table statistics (`pg_stats`) to pick Nested Loop, Hash, or Merge Joins automatically.\n\n### Common Mistakes & Fixes\n- **Mistake:** Relying on application code (`if (!userExists)`) instead of database Primary/Foreign Keys to enforce relationships, leading to orphaned rows under race conditions. **Fix:** Always enforce `PRIMARY KEY` and `FOREIGN KEY` constraints directly in SQL.\n- **Mistake:** Confusing SQL standard syntax with vendor-specific dialects (e.g., `AUTO_INCREMENT` in MySQL vs `SERIAL`/`GENERATED ALWAYS AS IDENTITY` in PostgreSQL). **Fix:** Learn ANSI SQL core concepts while noting dialect specifics.",
      concepts: [
        {
          term: "Relational Model (Relations, Tuples, Attributes)",
          detail:
            "Represents every entity as a two-dimensional table (relation) of unordered rows (tuples) and named, typed columns (attributes). Relationships between entities are expressed strictly via key values rather than physical pointers.",
        },
        {
          term: "Primary Key (PK)",
          detail:
            "A column or minimal composite set of columns that uniquely identifies every row in a table and cannot contain `NULL`. Automatically backed by a unique B-Tree index for fast point lookups.",
        },
        {
          term: "Foreign Key (FK)",
          detail:
            "A column referencing the Primary Key (or Unique Key) of another table to guarantee referential integrity. Prevents inserting an enrollment for a non-existent `student_id` or deleting a referenced parent accidentally.",
        },
        {
          term: "ACID Guarantees",
          detail:
            "The four transactional pillars: Atomicity (all-or-nothing), Consistency (valid constraint states), Isolation (concurrent safety via MVCC/locks), and Durability (crash recovery via Write-Ahead Log).",
        },
        {
          term: "DDL vs DML vs DQL Sublanguages",
          detail:
            "DDL (`CREATE`, `ALTER`, `DROP`) shapes table structures; DML (`INSERT`, `UPDATE`, `DELETE`) modifies stored rows; DQL (`SELECT`) reads and aggregates records cleanly without side effects.",
        },
        {
          term: "Query Planner & Cost-Based Optimizer",
          detail:
            "The RDBMS component that parses SQL, inspects row-count histograms, and chooses the cheapest physical plan (Sequential Scan vs Index Scan, Hash Join vs Nested Loop). Because SQL is declarative, users optimize by adding indexes and writing clear predicates rather than coding loops.",
        },
      ],
      syntaxBlocks: [
        `-- 1. DDL + Constraints: Relational Parent-Child Tables (PostgreSQL)
CREATE TABLE students (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL
);

CREATE TABLE enrollments (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id),
  course_code VARCHAR(20) NOT NULL
);`,
        `-- 2. DML + DQL: Inserting and Querying Joined Relations
INSERT INTO students (full_name, email)
VALUES ('Aarav Mehta', 'aarav@vinix.edu');

SELECT s.full_name, e.course_code
FROM students s
JOIN enrollments e ON e.student_id = s.id;`,
        `-- 3. TCL: Atomic ACID Transaction Skeleton
BEGIN;
  UPDATE accounts SET balance = balance - 1000.00 WHERE id = 1;
  UPDATE accounts SET balance = balance + 1000.00 WHERE id = 2;
COMMIT;`,
      ],
      examples:
        "Example 1 — Referential Integrity Blocking Orphaned Child Row:\nINSERT INTO enrollments (student_id, course_code) VALUES (9999, 'SQL-101');\n-- Result Output: ERROR: insert or update on table \"enrollments\" violates foreign key constraint \"enrollments_student_id_fkey\"\n\nExample 2 — Querying Joined Relational Entities:\nSELECT s.full_name, e.course_code FROM students s JOIN enrollments e ON e.student_id = s.id;\n// Result Output: full_name: 'Aarav Mehta', course_code: 'SQL-101'\n\nExample 3 — Checking Server Version & Active Engine:\nSELECT version();\n// Result Output: PostgreSQL 16.4 on x86_64-pc-linux-gnu...",
      practicalDemo:
        "1. Sketch two tables (`departments` and `employees`) identifying each table's `PRIMARY KEY` and the `FOREIGN KEY` linking them.\n2. Classify five commands (`CREATE TABLE`, `INSERT`, `SELECT`, `GRANT`, `COMMIT`) into DDL, DML, DQL, DCL, or TCL.\n3. Trace what happens under ACID Atomicity if a power outage hits halfway between a debit `UPDATE` and credit `UPDATE` inside `BEGIN ... COMMIT`.\n4. Explain why declarative `SELECT` lets an RDBMS switch from Sequential Scan to Index Scan without rewriting application queries.",
      realWorldUseCases:
        "Core banking systems, airline reservation engines, healthcare EHR platforms, and SaaS billing ledgers depend on SQL's ACID transactions and foreign-key invariants so multi-table state transitions never drift out of sync under high concurrency.",
      summary:
        "SQL models entities in typed relational tables connected by Primary and Foreign Keys, enforces ACID reliability across transactions, and splits commands cleanly across DDL, DML, DQL, and TCL.",
    },

    "Database Setup": {
      introduction:
        "Before writing production queries, engineers must provision and secure the relational database server, connect reliably via command-line tooling, and separate administrative privileges from everyday application workloads. The two dominant open-source relational engines—**PostgreSQL** (default port `5432`) and **MySQL** (default port `3306`)—share core ANSI SQL semantics while differing meaningfully in schema organization, concurrency internals, and CLI workflows.\n\nRunning every web API as the `postgres` or `root` superuser is a major security anti-pattern: a single SQL injection flaw or misconfigured migration script could wipe the entire server. Applying **namespaces (`SCHEMA`)** and the **Principle of Least Privilege** protects production data cleanly.",
      explanation:
        "### How It Works\n- **PostgreSQL (Port `5432`) vs MySQL (Port `3306`):** PostgreSQL treats a **Database** as an isolated catalog containing multiple **Schemas** (default `public`), whereas MySQL treats `CREATE DATABASE` and `CREATE SCHEMA` as synonyms. PostgreSQL offers rich native types (`TIMESTAMPTZ`, `JSONB`, arrays), partial indexes, and transactional DDL (you can roll back `ALTER TABLE` inside `BEGIN...ROLLBACK`!). MySQL excels at simple primary-replica read scaling via InnoDB.\n- **`psql` CLI Meta-Commands:** `psql` connects via `psql -h localhost -p 5432 -U app_user -d vinix_lms`. Commands starting with a backslash (`\\l` list databases, `\\c db` connect, `\\dt` list tables, `\\d table` inspect columns/indexes, `\\dn` list schemas, `\\q` quit) execute client-side metadata lookups.\n- **Schemas & Least Privilege Roles:** Create logical schemas (`CREATE SCHEMA academic; CREATE SCHEMA billing;`) to group tables cleanly, then provision a dedicated application role (`CREATE ROLE vinix_api WITH LOGIN PASSWORD '...'`) granted ONLY `USAGE` on the schema and `SELECT, INSERT, UPDATE, DELETE` on application tables—never `SUPERUSER` or `DROP TABLE`.\n\n### Key Comparison / Rules\n- **Superuser vs App User:** Use `postgres`/`root` solely during initial provisioning or CI schema migrations; point your Node.js/Prisma/Express `DATABASE_URL` strictly to the constrained `vinix_api` role.\n- **Search Path in PostgreSQL:** `SET search_path TO academic, public;` lets queries reference `academic.students` simply as `students`.\n\n### Common Mistakes & Fixes\n- **Mistake:** Forgetting the trailing semicolon (`;`) on multi-line SQL inside `psql`, wondering why the prompt changed to `vinix_lms-#` and nothing ran. **Fix:** Type `;` and press Enter (note that backslash meta-commands like `\\dt` do NOT require semicolons).\n- **Mistake:** Granting `ALL PRIVILEGES ON DATABASE` expecting the user to be able to query tables inside `public`—in PostgreSQL 15+, `CREATE` on `public` is revoked from `PUBLIC` by default! **Fix:** Explicitly grant `USAGE` on the schema and table/sequence privileges.",
      concepts: [
        {
          term: "PostgreSQL (Port 5432) vs MySQL (Port 3306)",
          detail:
            "The two premier open-source RDBMS engines listening on standard TCP ports 5432 and 3306 respectively. PostgreSQL supports multi-schema databases, transactional DDL, and advanced types like JSONB; MySQL equates schemas with databases.",
        },
        {
          term: "psql CLI & Backslash Meta-Commands",
          detail:
            "PostgreSQL's official terminal client (`psql`) supporting standard SQL (terminated by `;`) and fast `\\` shortcuts such as `\\l`, `\\dt`, `\\d+ tablename`, and `\\timing` for query benchmarking.",
        },
        {
          term: "Database Schemas (Namespaces)",
          detail:
            "Logical folders inside a PostgreSQL database (such as `public`, `auth`, and `analytics`) that prevent table-name collisions across modules and enable granular schema-level access control.",
        },
        {
          term: "Principle of Least Privilege",
          detail:
            "A security discipline granting each database user or microservice only the minimal permissions required to perform its job. Separates read-only analytics users, runtime API users, and schema migration roles.",
        },
        {
          term: "Sequence Privilege Requirement",
          detail:
            "In PostgreSQL, granting `INSERT` on a table using `SERIAL` or `IDENTITY` keys is not enough if explicit sequence access is needed—`USAGE, SELECT ON ALL SEQUENCES` allows `nextval()` increments.",
        },
        {
          term: "DATABASE_URL Connection String",
          detail:
            "Standard URI format (`postgresql://user:pass@host:5432/dbname?sslmode=require`) stored in `.env` and consumed by ORMs like Prisma, Drizzle, and SQLAlchemy.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Essential psql CLI Connection & Inspection Shortcuts
# Connect to PostgreSQL on port 5432
psql "postgresql://postgres@localhost:5432/vinix_lms"

-- Inside psql:
\\l                  -- List all databases
\\dn                 -- List schemas in current database
\\dt academic.*      -- List tables inside 'academic' schema
\\d+ students        -- Inspect columns, constraints, indexes, and disk size
\\timing on          -- Show execution time in ms for every query`,
        `-- 2. Creating Isolated Schema & Least-Privilege App Role (PostgreSQL)
CREATE SCHEMA IF NOT EXISTS academic;

CREATE ROLE vinix_api WITH LOGIN PASSWORD 'Strong_Runtime_Password_2026!';
GRANT CONNECT ON DATABASE vinix_lms TO vinix_api;
GRANT USAGE ON SCHEMA academic TO vinix_api;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA academic TO vinix_api;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA academic TO vinix_api;`,
        `-- 3. Provisioning a Read-Only Analytics User for BI Dashboards
CREATE ROLE bi_reader WITH LOGIN PASSWORD 'ReadOnly_Analytics_2026!';
GRANT CONNECT ON DATABASE vinix_lms TO bi_reader;
GRANT USAGE ON SCHEMA academic TO bi_reader;
GRANT SELECT ON ALL TABLES IN SCHEMA academic TO bi_reader;`,
      ],
      examples:
        "Example 1 — Checking Current Authenticated Role & Database:\nSELECT current_user, current_database(), inet_server_port();\n-- Result Output: current_user: 'vinix_api', current_database: 'vinix_lms', inet_server_port: 5432\n\nExample 2 — Least-Privilege App Role Blocked from Dropping Table:\nDROP TABLE academic.students;\n-- Result Output: ERROR: must be owner of table students (protects production from accidental/malicious DROP!)\n\nExample 3 — Setting Default Schema Search Path for a Role:\nALTER ROLE vinix_api SET search_path TO academic, public;\n-- Result Output: ALTER ROLE (queries by vinix_api can now reference 'students' without 'academic.' prefix)",
      practicalDemo:
        "1. Connect to PostgreSQL via `psql` on port `5432` (or MySQL on `3306`) and toggle `\\timing on`.\n2. Create a dedicated `vinix_lab` database and an `lms` schema inside it.\n3. Create a non-superuser role `lms_app` with `SELECT, INSERT, UPDATE, DELETE` rights on `lms` tables.\n4. Log in as `lms_app`, confirm `SELECT` works, and confirm `DROP TABLE` is denied.",
      realWorldUseCases:
        "Production cloud deployments (AWS RDS, Neon, Supabase) maintain separate `migrator` roles for CI/CD Prisma/Flyway migrations, `app_runtime` roles for backend APIs, and read-only `analytics` roles for Metabase or Looker dashboards.",
      summary:
        "PostgreSQL (`5432`) organizes tables inside schemas within databases while MySQL (`3306`) treats schemas as databases. Always connect via `.env` URIs using least-privilege application roles rather than superuser accounts.",
    },

    "SQL Data Types and Schemas": {
      introduction:
        "Every column in a relational table carries a strict static **data type** that governs how values are stored on disk, how comparisons and sorting behave, and which invalid inputs the engine rejects automatically. Choosing an imprecise data type early—such as using binary floating-point `FLOAT`/`REAL` for money or naive `TIMESTAMP` without timezone awareness—introduces silent financial rounding bugs and daylight-saving time corruption that are painful to migrate later.\n\nMastering core SQL data types—auto-incrementing integers (`SERIAL`/`IDENTITY`), variable strings (`VARCHAR(n)` vs `TEXT`), fixed-point `NUMERIC(p, s)` for exact decimals, `BOOLEAN`, and `TIMESTAMPTZ`—ensures high storage efficiency and mathematical accuracy.",
      explanation:
        "### How It Works\n- **Integer Keys (`INTEGER` / `BIGINT` / `SERIAL` / `IDENTITY`):** `INTEGER` (4 bytes) holds up to `~2.14 billion` positive IDs; high-volume event tables should use `BIGINT` (8 bytes, up to `9.2 quintillion`) so keys never overflow. In modern PostgreSQL (10+), `GENERATED ALWAYS AS IDENTITY` is the ANSI-standard replacement for legacy `SERIAL`.\n- **`VARCHAR(n)` vs `TEXT`:** `VARCHAR(n)` rejects strings longer than `n` characters (ideal for fixed codes like `ISO country_code CHAR(2)` or `phone VARCHAR(20)`). In PostgreSQL, `VARCHAR(n)` and `TEXT` share the exact same underlying storage format (`varlena`) with **zero speed difference**—prefer `TEXT` + a `CHECK (length(col) <= 255)` constraint so changing length limits later never triggers table rewrites.\n- **`NUMERIC(p, s)` / `DECIMAL(p, s)` Currency Safety:** Stores exact base-10 arithmetic with `p` total digits and `s` digits after the decimal point (e.g., `NUMERIC(12, 2)` holds up to `9,999,999,999.99`). NEVER use `FLOAT` or `DOUBLE PRECISION` for prices, tax rates, or account balances.\n- **`BOOLEAN` & `TIMESTAMPTZ`:** `BOOLEAN` stores compact 1-byte `TRUE`/`FALSE`/`NULL`. Always use `TIMESTAMPTZ` (`TIMESTAMP WITH TIME ZONE`) rather than `TIMESTAMP`—PostgreSQL converts incoming offsets to UTC internally and renders them cleanly in any client timezone.\n\n### Key Comparison / Rules\n- **`NUMERIC` vs `FLOAT`:** `0.1::float8 + 0.2::float8` yields `0.30000000000000004`; `0.1::numeric + 0.2::numeric` yields exact `0.3`. Always choose `NUMERIC` for money.\n- **`TIMESTAMP` vs `TIMESTAMPTZ`:** Plain `TIMESTAMP` strips timezone offsets silently, corrupting international schedules; `TIMESTAMPTZ` stores an unambiguous UTC instant.\n\n### Common Mistakes & Fixes\n- **Mistake:** Storing dates or numbers as `VARCHAR` (`'2026-12-01'` or `'1500'`), causing `'90' > '1000'` lexicographical sort bugs! **Fix:** Always use native `DATE`, `TIMESTAMPTZ`, `INTEGER`, or `NUMERIC`.\n- **Mistake:** Using `INT` for an `analytics_events` ID column that exceeds 2.1B rows after two years. **Fix:** Default high-churn or append-only tables to `BIGINT GENERATED ALWAYS AS IDENTITY` (or `UUID`).",
      concepts: [
        {
          term: "IDENTITY vs SERIAL Keys",
          detail:
            "`GENERATED ALWAYS AS IDENTITY` is the SQL-standard way in modern PostgreSQL to auto-generate sequential surrogate IDs, preventing accidental manual ID overrides (`OVERRIDING SYSTEM VALUE` required). Legacy `SERIAL` creates an implicit sequence with looser ownership rules.",
        },
        {
          term: "NUMERIC(p, s) Exact Arithmetic",
          detail:
            "Fixed-point base-10 decimal storage where precision `p` is total digits and scale `s` is fractional digits (`NUMERIC(10, 2)`). Eliminates IEEE-754 binary rounding drift in financial calculations.",
        },
        {
          term: "TEXT vs VARCHAR(n)",
          detail:
            "`VARCHAR(n)` enforces an explicit character cap, while `TEXT` allows arbitrary-length strings. In PostgreSQL, both compile to identical storage and speed; pairing `TEXT` with `CHECK (char_length(col) <= n)` makes future length expansions instant.",
        },
        {
          term: "TIMESTAMPTZ (UTC Instant)",
          detail:
            "Stores an absolute UTC microsecond point in time while accepting and formatting client timezone offsets transparently. Prevents regional offset bugs when servers and users span multiple timezones.",
        },
        {
          term: "BOOLEAN Three-Valued Logic",
          detail:
            "Stores `TRUE`, `FALSE`, or `NULL` (unknown). Remember that `WHERE is_active != TRUE` will skip rows where `is_active IS NULL` unless explicitly handled with `IS NOT TRUE`.",
        },
        {
          term: "UUID (Universally Unique Identifier)",
          detail:
            "A 128-bit identifier (`gen_random_uuid()` in PostgreSQL 13+) safe to generate across distributed services without sequential collisions or exposing sequential user counts in URLs.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Production-Grade Column Types in CREATE TABLE (PostgreSQL)
CREATE TABLE billing.invoices (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  public_uid UUID NOT NULL DEFAULT gen_random_uuid(),
  customer_email TEXT NOT NULL CHECK (char_length(customer_email) <= 320),
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  subtotal NUMERIC(12, 2) NOT NULL CHECK (subtotal >= 0),
  is_paid BOOLEAN NOT NULL DEFAULT FALSE,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);`,
        `-- 2. Demonstrating Exact NUMERIC vs Binary FLOAT Drift
SELECT
  (0.1::FLOAT8 + 0.2::FLOAT8) AS binary_float_sum,
  (0.1::NUMERIC(10, 2) + 0.2::NUMERIC(10, 2)) AS exact_numeric_sum;`,
        `-- 3. Working Safely with TIMESTAMPTZ & Explicit Casting
SELECT
  NOW() AS utc_instant,
  NOW() AT TIME ZONE 'Asia/Kolkata' AS ist_wall_clock,
  '2026-12-01'::DATE AS explicit_date_cast;`,
      ],
      examples:
        "Example 1 — Proving FLOAT Drift vs NUMERIC Accuracy:\nSELECT (0.1::FLOAT8 + 0.2::FLOAT8) = 0.3::FLOAT8 AS float_eq, (0.1::NUMERIC + 0.2::NUMERIC) = 0.3::NUMERIC AS num_eq;\n-- Result Output: float_eq: false, num_eq: true\n\nExample 2 — Inspecting Default UUID & TIMESTAMPTZ Generation:\nINSERT INTO billing.invoices (customer_email, subtotal) VALUES ('meera@vinix.edu', 4999.50) RETURNING id, public_uid, issued_at;\n-- Result Output: id: 1, public_uid: '8a3f...c12e', issued_at: '2026-12-03 13:45:00+00'\n\nExample 3 — Safe Text-to-Numeric Casting:\nSELECT '1250.75'::NUMERIC(10, 2) * 1.18 AS with_gst;\n-- Result Output: with_gst: 1475.8850",
      practicalDemo:
        "1. Run `SELECT 0.1::FLOAT8 + 0.2::FLOAT8;` and `SELECT 0.1::NUMERIC + 0.2::NUMERIC;` in `psql` to observe floating-point drift firsthand.\n2. Create a `courses` table using `BIGINT GENERATED ALWAYS AS IDENTITY`, `TEXT`, `NUMERIC(10, 2)`, `BOOLEAN`, and `TIMESTAMPTZ`.\n3. Insert a row omitting defaulted columns (`id`, `is_published`, `created_at`) and use `RETURNING *` to inspect generated values.\n4. Compare `NOW()` vs `NOW() AT TIME ZONE 'Asia/Kolkata'`.",
      realWorldUseCases:
        "Payment processors like Stripe and Razorpay store minor currency units (`BIGINT` paise/cents) or `NUMERIC(18, 4)` for multi-currency conversion accuracy, and store every webhook timestamp strictly in `TIMESTAMPTZ` (UTC) for global audit consistency.",
      summary:
        "Use `IDENTITY` (`BIGINT`/`INTEGER`) or `UUID` for primary keys, `TEXT`/`VARCHAR` appropriately, `NUMERIC(p, s)` strictly for monetary precision, `BOOLEAN` for flags, and `TIMESTAMPTZ` for unambiguous UTC timestamps.",
    },

    "DDL Commands": {
      introduction:
        "Data Definition Language (DDL) commands construct, evolve, empty, and retire the structural blueprint of a relational database: tables, columns, schemas, and indexes. Unlike DML (`INSERT`/`UPDATE`/`DELETE`) which alters row data inside existing structures, DDL mutates the database's system catalog itself.\n\nBecause DDL operations acquire metadata locks—and destructive commands like `TRUNCATE` or `DROP` can erase entire tables in milliseconds—understanding safe schema evolution patterns (`CREATE TABLE IF NOT EXISTS`, non-blocking `ALTER TABLE`, and the critical operational distinctions between `DELETE`, `TRUNCATE`, and `DROP`) is vital for zero-downtime deployments.",
      explanation:
        "### How It Works\n- **`CREATE TABLE`:** Declares table name, typed columns, default values, and integrity constraints atomically. Guard idempotent setup scripts with `IF NOT EXISTS`.\n- **`ALTER TABLE`:** Evolves existing tables without recreating them—adding new columns (`ADD COLUMN`), renaming columns (`RENAME COLUMN`), changing nullability (`ALTER COLUMN ... SET NOT NULL`), or attaching constraints. Adding a nullable column (or a column with a non-volatile `DEFAULT` in PostgreSQL 11+) is an instant metadata-only operation!\n- **`DELETE` vs `TRUNCATE` vs `DROP`:**\n  - `DELETE FROM t` (DML) removes rows one by one (respecting `WHERE`), fires `ON DELETE` triggers, logs every row in the WAL, and leaves dead tuple space until `VACUUM`.\n  - `TRUNCATE TABLE t` (DDL) deallocates all table pages instantaneously without scanning rows, optionally resetting identity counters (`RESTART IDENTITY`), while keeping the table schema intact.\n  - `DROP TABLE IF EXISTS t` (DDL) obliterates both all rows AND the table definition, indexes, and constraints from the catalog.\n\n### Key Comparison / Rules\n- **Transactional DDL:** PostgreSQL wraps DDL inside transactions (`BEGIN; ALTER TABLE ...; ROLLBACK;` safely reverts schema changes!), whereas MySQL commits implicitly before and after every DDL command.\n- **Foreign Key Guard on `TRUNCATE` / `DROP`:** Engines reject `TRUNCATE` or `DROP` on a parent table referenced by child Foreign Keys unless `CASCADE` is explicitly supplied—use `CASCADE` with extreme caution because it empties or drops child tables too!\n\n### Common Mistakes & Fixes\n- **Mistake:** Adding a `NOT NULL` column without a `DEFAULT` to a populated table, which immediately fails. **Fix:** Supply a safe `DEFAULT` (e.g., `ADD COLUMN active BOOLEAN NOT NULL DEFAULT TRUE`), or add nullable -> backfill -> `SET NOT NULL`.\n- **Mistake:** Running `TRUNCATE TABLE users CASCADE` in staging/prod without checking referencing tables, wiping `orders` and `invoices` silently. **Fix:** Never append `CASCADE` blindly; inspect dependencies with `\\d+ users` first.",
      concepts: [
        {
          term: "CREATE TABLE IF NOT EXISTS",
          detail:
            "Idempotently defines a table only when no relation of that name exists in the target schema. Useful in bootstrap SQL scripts, though production systems prefer versioned migration tools (Prisma Migrate, Flyway).",
        },
        {
          term: "ALTER TABLE Evolution",
          detail:
            "Modifies an existing table's structure via `ADD COLUMN`, `DROP COLUMN`, `RENAME COLUMN`, `ALTER COLUMN TYPE`, or `ADD CONSTRAINT`. In PostgreSQL 11+, adding a column with a constant `DEFAULT` completes in O(1) metadata time without rewriting existing rows.",
        },
        {
          term: "TRUNCATE TABLE (DDL Reset)",
          detail:
            "Instantaneously removes every row in a table by freeing underlying data pages rather than marking rows deleted individually. Supports `RESTART IDENTITY` to reset auto-incrementing counters back to 1.",
        },
        {
          term: "DROP TABLE IF EXISTS",
          detail:
            "Permanently deletes the table structure, all stored rows, indexes, and constraints from the database catalog. Using `IF EXISTS` prevents migration teardown scripts from aborting when a table is already absent.",
        },
        {
          term: "CASCADE vs RESTRICT Dependencies",
          detail:
            "`RESTRICT` (default) blocks `DROP`/`TRUNCATE` if dependent views or foreign keys exist; `CASCADE` recursively destroys or truncates dependent objects as well. Prefer `RESTRICT` in production to prevent collateral damage.",
        },
        {
          term: "Metadata Lock Contention",
          detail:
            "DDL statements like `ALTER TABLE` briefly acquire an `ACCESS EXCLUSIVE` lock, queuing incoming `SELECT` and `INSERT` queries behind them. Setting `SET lock_timeout = '3s'` prevents migrations from piling up production traffic behind a long-running query.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Creating a Table Safely with IF NOT EXISTS
CREATE TABLE IF NOT EXISTS courses (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code VARCHAR(20) UNIQUE NOT NULL,
  title TEXT NOT NULL,
  credits INTEGER NOT NULL DEFAULT 3
);`,
        `-- 2. Non-Destructive Schema Evolution via ALTER TABLE
ALTER TABLE courses
  ADD COLUMN IF NOT EXISTS is_published BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS syllabus_url TEXT;

ALTER TABLE courses RENAME COLUMN credits TO credit_hours;
ALTER TABLE courses ALTER COLUMN title TYPE VARCHAR(200);`,
        `-- 3. TRUNCATE vs DROP with Safe Guards
-- Empty staging table & reset ID counter to 1 (keeps columns & indexes):
TRUNCATE TABLE staging_imports RESTART IDENTITY;

-- Safely remove deprecated table only if no dependents exist:
DROP TABLE IF EXISTS legacy_temp_logs RESTRICT;`,
      ],
      examples:
        "Example 1 — Instant Default Column Addition in PostgreSQL:\nALTER TABLE courses ADD COLUMN archived BOOLEAN NOT NULL DEFAULT FALSE;\n-- Result Output: ALTER TABLE (executes in <2ms without rewriting existing rows)\n\nExample 2 — Comparing DELETE vs TRUNCATE Behavior:\nTRUNCATE TABLE test_logs RESTART IDENTITY;\n-- Result Output: TRUNCATE TABLE (frees disk space immediately and resets next id to 1, unlike DELETE FROM test_logs)\n\nExample 3 — Safe Conditional Drop Blocked by Foreign Key:\nDROP TABLE IF EXISTS students RESTRICT;\n-- Result Output: ERROR: cannot drop table students because other objects depend on it (protects enrollments table!)",
      practicalDemo:
        "1. Create a `workshops` table using `CREATE TABLE IF NOT EXISTS` with `id`, `title`, and `seats`.\n2. Use `ALTER TABLE` to add `is_online BOOLEAN NOT NULL DEFAULT TRUE` and rename `seats` to `max_capacity`.\n3. Insert 3 rows, run `DELETE FROM workshops`, insert a 4th row to see `id` continues at `4`, then run `TRUNCATE TABLE workshops RESTART IDENTITY` and insert again to see `id` reset to `1`.\n4. Clean up cleanly with `DROP TABLE IF EXISTS workshops`.",
      realWorldUseCases:
        "CI/CD migration runners execute `SET lock_timeout = '2s'; ALTER TABLE ... ADD COLUMN ...` during rolling app releases, while automated integration test suites run `TRUNCATE TABLE ... RESTART IDENTITY CASCADE` between test cases in 5ms instead of dropping and recreating schemas.",
      summary:
        "Use `CREATE TABLE IF NOT EXISTS` and `ALTER TABLE` for clean schema evolution, `TRUNCATE` to wipe rows and reset identity sequences instantaneously, `DELETE` for targeted row removal, and `DROP TABLE IF EXISTS ... RESTRICT` to retire tables safely.",
    },

    "DML Commands": {
      introduction:
        "Data Manipulation Language (DML) encompasses the core write statements that populate, revise, and remove row data inside relational tables: **`INSERT`**, **`UPDATE`**, **`DELETE`**, and PostgreSQL's upsert syntax (**`INSERT ... ON CONFLICT`**). While simple single-row inserts suffice for basic tutorials, production APIs rely heavily on batched multi-row inserts, atomic **`RETURNING`** clauses, and conflict-free upserts to eliminate round-trips and race conditions.\n\nCrucially, DML writes are governed by strict targeting discipline: an `UPDATE` or `DELETE` missing a `WHERE` clause modifies or destroys **every single row** in the table, making safe testing and transactional wrapping essential habits.",
      explanation:
        "### How It Works\n- **Multi-Row `INSERT ... RETURNING`:** Supplying comma-separated value tuples inserts hundreds of rows in one round-trip. Appending `RETURNING id, created_at` (PostgreSQL/SQLite) yields server-generated primary keys and timestamps immediately—no extra `SELECT` or `LAST_INSERT_ID()` query needed.\n- **Targeted `UPDATE` & `DELETE` with `WHERE`:** Evaluates a boolean predicate per row and mutates only matching rows. Both support `RETURNING` to audit exact modified or deleted snapshots.\n- **`ON CONFLICT` Upsert (PostgreSQL) / `ON DUPLICATE KEY UPDATE` (MySQL):** Handles race-free insert-or-update semantics against a `UNIQUE` or `PRIMARY KEY` constraint. `ON CONFLICT (email) DO UPDATE SET full_name = EXCLUDED.full_name` updates the conflicting row using `EXCLUDED` (the proposed incoming row), while `ON CONFLICT DO NOTHING` silently skips duplicates.\n\n### Key Comparison / Rules\n- **Check-Then-Insert vs `ON CONFLICT`:** Running `SELECT` in Node.js followed by `INSERT` creates a classic TOCTOU race condition under concurrent requests. `INSERT ... ON CONFLICT` executes atomically inside the database engine.\n- **Update-from-Select:** You can update one table using values joined from another via `UPDATE enrollments e SET ... FROM courses c WHERE e.course_id = c.id`.\n\n### Common Mistakes & Fixes\n- **Mistake:** Running `UPDATE students SET gpa = 10.0;` or `DELETE FROM students;` while forgetting the `WHERE` clause! **Fix:** Always write and highlight the `WHERE` clause first—or test inside `BEGIN; DELETE ...; SELECT ...; ROLLBACK;` before running `COMMIT;`.\n- **Mistake:** Using `ON CONFLICT (col)` when `col` lacks a `UNIQUE` or `PRIMARY KEY` constraint. **Fix:** `ON CONFLICT` strictly requires an existing unique index or exclusion constraint on the conflict target.",
      concepts: [
        {
          term: "Multi-Row Batch INSERT",
          detail:
            "Inserts multiple tuples in one SQL statement (`VALUES (...), (...), (...)`), amortizing network round-trips, query parsing, and WAL flush overhead across the entire batch.",
        },
        {
          term: "RETURNING Clause",
          detail:
            "A PostgreSQL/SQLite extension to `INSERT`, `UPDATE`, and `DELETE` that streams back the affected rows (including generated `IDENTITY` IDs and `DEFAULT` timestamps) in the exact same statement.",
        },
        {
          term: "ON CONFLICT DO UPDATE (Upsert)",
          detail:
            "Atomically inserts a new row or updates the colliding row if a unique/primary key violation occurs. The virtual `EXCLUDED` row holds the values proposed by the failed `INSERT`.",
        },
        {
          term: "ON CONFLICT DO NOTHING",
          detail:
            "Idempotently ignores duplicate rows that would violate a unique constraint without aborting the surrounding batch insert or transaction. Ideal for repeatable seed scripts and webhook deduplication.",
        },
        {
          term: "Targeted UPDATE ... FROM",
          detail:
            "PostgreSQL syntax allowing an `UPDATE` statement to join a secondary table to compute new column values dynamically based on related records.",
        },
        {
          term: "Transaction Safety Net (BEGIN / ROLLBACK)",
          detail:
            "Wrapping ad-hoc manual `UPDATE` or `DELETE` maintenance scripts inside `BEGIN; ...` lets you verify the exact affected row count (`UPDATE 3`) before typing `COMMIT;`—or `ROLLBACK;` instantly on surprise.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Multi-Row Batch INSERT with RETURNING
INSERT INTO students (full_name, email, track)
VALUES
  ('Rohan Kapoor', 'rohan@vinix.edu', 'FullStack'),
  ('Sneha Patel', 'sneha@vinix.edu', 'DataEng')
RETURNING id, email, enrolled_at;`,
        `-- 2. Atomic Idempotent Upsert via ON CONFLICT & EXCLUDED
INSERT INTO daily_metrics (metric_date, page_views)
VALUES ('2026-12-03', 1)
ON CONFLICT (metric_date)
DO UPDATE SET page_views = daily_metrics.page_views + EXCLUDED.page_views
RETURNING metric_date, page_views;`,
        `-- 3. Safe Targeted UPDATE and DELETE Inside a Transaction Guard
BEGIN;
  UPDATE students
  SET track = 'AI_Systems'
  WHERE email = 'rohan@vinix.edu'
  RETURNING id, full_name, track;

  DELETE FROM students
  WHERE status = 'SPAM' AND created_at < NOW() - INTERVAL '30 days'
  RETURNING id;
COMMIT;`,
      ],
      examples:
        "Example 1 — Batch Insert Returning Auto-Generated IDs:\nINSERT INTO courses (code, title) VALUES ('SQL-101', 'SQL Core'), ('MDB-101', 'MongoDB') RETURNING id, code;\n-- Result Output: (1, 'SQL-101'), (2, 'MDB-101')\n\nExample 2 — Idempotent Seed Script Ignoring Existing Records:\nINSERT INTO roles (name) VALUES ('ADMIN'), ('STUDENT') ON CONFLICT (name) DO NOTHING;\n-- Result Output: INSERT 0 1 (inserts missing role without failing on already-present role)\n\nExample 3 — Upsert Updating User Profile on Duplicate Email:\nINSERT INTO students (email, full_name) VALUES ('sneha@vinix.edu', 'Sneha R. Patel') ON CONFLICT (email) DO UPDATE SET full_name = EXCLUDED.full_name;\n-- Result Output: INSERT 0 1 (updated full_name cleanly in 1 round-trip)",
      practicalDemo:
        "1. Create `course_stats (course_code TEXT PRIMARY KEY, enrollments INTEGER NOT NULL DEFAULT 0)`.\n2. Batch-insert 3 rows using a single `INSERT ... VALUES (...), (...), (...) RETURNING *`.\n3. Run an `INSERT ... ON CONFLICT (course_code) DO UPDATE SET enrollments = course_stats.enrollments + EXCLUDED.enrollments` twice and confirm the counter increments cleanly.\n4. Wrap a targeted `DELETE ... WHERE` inside `BEGIN; ... ROLLBACK;` to preview deletion via `RETURNING` without losing data.",
      realWorldUseCases:
        "Webhook ingestion pipelines use `INSERT ... ON CONFLICT (event_id) DO NOTHING` to guarantee exactly-once processing, while user profile syncs and analytics counters rely on `ON CONFLICT DO UPDATE` + `RETURNING` to avoid race conditions under parallel API requests.",
      summary:
        "Batch writes with multi-row `INSERT ... RETURNING`, eliminate race conditions with `ON CONFLICT` upserts referencing `EXCLUDED`, and always guard `UPDATE`/`DELETE` statements with explicit `WHERE` predicates and transactions.",
    },

    "Database Normalization": {
      introduction:
        "When beginners design a single spreadsheet-like SQL table holding student name, email, course title, instructor name, and instructor office in every row, the database quickly suffers from **update, insertion, and deletion anomalies**. Updating an instructor's office requires editing 500 student rows, deleting the last student in a course accidentally erases the course itself, and repeating values wastes disk and RAM.\n\n**Database Normalization**—formalized by Edgar F. Codd—is a systematic decomposition discipline (**1NF -> 2NF -> 3NF**) that eliminates redundant data dependencies so every fact is stored in exactly **one authoritative place**.",
      explanation:
        "### How It Works\nNormalization progresses sequentially through Normal Forms, where each form builds strictly on the one before it:\n- **First Normal Form (1NF — Atomic Values & No Repeating Groups):** Every cell must hold a single indivisible (atomic) value, every row must be uniquely identifiable via a Primary Key, and there are no comma-separated lists (`'SQL, Python'`) or numbered repeating columns (`skill1, skill2, skill3`). Fix by moving multi-valued attributes into child rows.\n- **Second Normal Form (2NF — Eliminate Partial Dependencies):** Applies to tables with **composite Primary Keys** `(student_id, course_id)`. Every non-key column must depend on the **entire** primary key, not just half of it. If `student_name` depends only on `student_id` (and not `course_id`), move `student_name` to a `students` table!\n- **Third Normal Form (3NF — Eliminate Transitive Dependencies):** Every non-key column must depend **only** on the Primary Key—never indirectly via another non-key column (*\"The key, the whole key, and nothing but the key, so help me Codd\"*). If `course_id -> instructor_id -> instructor_office`, `instructor_office` transitively depends on `course_id`; move instructors into their own `instructors` table.\n\n### Key Comparison / Rules\n- **Normalized OLTP (3NF) vs Denormalized OLAP:** Use strict 3NF for transactional databases (orders, enrollments, inventory) to prevent anomalies and keep writes fast. Deliberate **denormalization** (such as snapshotting `price_at_purchase` on an `order_items` row, or materialized reporting tables) is applied selectively for historical immutability or read-heavy analytics.\n\n### Common Mistakes & Fixes\n- **Mistake:** Storing comma-separated tag IDs (`'1,4,9'`) inside a `VARCHAR` column, violating 1NF and making Foreign Keys and `JOIN` indexes impossible! **Fix:** Create a proper M:N junction table `article_tags(article_id, tag_id)`.\n- **Mistake:** Storing computed totals (like `order_total`) alongside line items without triggers/constraints, then forgetting to recalculate when a line item changes. **Fix:** Compute dynamically via `SUM()` in 3NF—or snapshot intentionally only once an invoice is finalized.",
      concepts: [
        {
          term: "Insertion, Update & Deletion Anomalies",
          detail:
            "Bugs inherent in unnormalized tables: inability to insert an instructor without a student (insertion anomaly), inconsistent partial updates across duplicate rows (update anomaly), and losing master course data when the last student withdraws (deletion anomaly).",
        },
        {
          term: "First Normal Form (1NF)",
          detail:
            "Requires a Primary Key, uniform row structure without repeating numbered columns (`phone1, phone2`), and strictly atomic single values per cell (no comma-delimited lists).",
        },
        {
          term: "Second Normal Form (2NF)",
          detail:
            "Must satisfy 1NF and ensure no non-key attribute depends on only a proper subset of a composite Primary Key. Eliminates partial dependencies by separating entity attributes from junction tables.",
        },
        {
          term: "Third Normal Form (3NF)",
          detail:
            "Must satisfy 2NF and contain zero transitive dependencies (`PK -> A -> B`). Non-key columns must describe only the table's primary key entity directly, moving sub-entities like `departments` or `zip_cities` to dedicated tables.",
        },
        {
          term: "Junction (Bridge) Table",
          detail:
            "A normalized table resolving a Many-to-Many relationship by holding Foreign Keys to both parent tables as a composite key (e.g., `enrollments(student_id, course_id)`).",
        },
        {
          term: "Intentional Snapshot Denormalization",
          detail:
            "Strategically copying an attribute like `unit_price` onto an `invoice_items` table after 3NF design. Unlike accidental redundancy, snapshotting preserves immutable historical transaction facts when master catalog prices later change.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Violating 1NF & 2NF/3NF (Anti-Pattern Flat Table)
-- BAD: skills has comma lists (1NF fail), student_name repeats (2NF fail),
--      instructor_email depends on instructor_name (3NF fail).
CREATE TABLE bad_enrollments (
  student_id INT,
  course_id INT,
  student_name TEXT,
  skills TEXT,             -- e.g. 'SQL,Git'
  instructor_name TEXT,
  instructor_email TEXT,
  PRIMARY KEY (student_id, course_id)
);`,
        `-- 2. Clean 3NF Decomposition (Each Fact Stored Once)
CREATE TABLE instructors (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL
);

CREATE TABLE courses (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title TEXT NOT NULL,
  instructor_id INT NOT NULL REFERENCES instructors(id)
);

CREATE TABLE enrollments (
  student_id INT NOT NULL REFERENCES students(id),
  course_id INT NOT NULL REFERENCES courses(id),
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (student_id, course_id)
);`,
        `-- 3. Resolving 1NF Repeating Skills via Junction Table
CREATE TABLE skills (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT UNIQUE NOT NULL
);

CREATE TABLE student_skills (
  student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  skill_id INT NOT NULL REFERENCES skills(id) ON DELETE CASCADE,
  PRIMARY KEY (student_id, skill_id)
);`,
      ],
      examples:
        "Example 1 — Fixing Update Anomaly in 3NF:\nUPDATE instructors SET email = 'dr.rao@vinix.edu' WHERE id = 4;\n-- Result Output: UPDATE 1 (updates 1 authoritative row instead of hunting down 300 duplicated enrollment rows!)\n\nExample 2 — Preventing Deletion Anomaly:\nDELETE FROM enrollments WHERE student_id = 12 AND course_id = 5;\n-- Result Output: DELETE 1 (course #5 and its instructor remain safely preserved in 'courses' and 'instructors')\n\nExample 3 — Indexing Atomic 1NF Skills:\nSELECT s.full_name FROM students s JOIN student_skills ss ON ss.student_id = s.id JOIN skills sk ON sk.id = ss.skill_id WHERE sk.name = 'PostgreSQL';\n-- Result Output: Fast indexed lookup impossible with comma-separated CSV strings.",
      practicalDemo:
        "1. Inspect an unnormalized `raw_orders(order_id, cust_name, cust_city, item_names, item_prices, shipping_zip, state_name)` design and list its 1NF, 2NF, and 3NF violations.\n2. Decompose it into 3NF tables: `customers`, `products`, `orders`, and `order_items`.\n3. Add an intentional `unit_price_at_sale NUMERIC(10,2)` snapshot column to `order_items` and explain why historical invoices require it.\n4. Write DDL `CREATE TABLE` statements linking them with `PRIMARY KEY` and `FOREIGN KEY` constraints.",
      realWorldUseCases:
        "Every SaaS ERP, university registrar, and e-commerce OLTP backend uses 3NF schemas so updating a user's email, product description, or tax jurisdiction happens atomically in one row without risking stale duplicates across reports.",
      summary:
        "Normalize schemas through 1NF (atomic columns, no repeating groups), 2NF (no partial composite-key dependencies), and 3NF (no transitive dependencies) to eliminate anomalies—and denormalize only intentionally for immutable snapshots or read caches.",
    },

    "DQL Commands": {
      introduction:
        "Data Query Language (DQL) centers on the **`SELECT`** statement—SQL's expressive engine for filtering, deduplicating, aliasing, sorting, and paginating relational datasets. Although developers write `SELECT` first at the top of a query, the SQL engine does **not** execute clauses top-to-bottom!\n\nUnderstanding SQL's true **logical query execution order** (`FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT/OFFSET`) immediately clears up why you cannot reference a `SELECT` column alias inside `WHERE`, why `ORDER BY` *can* use that alias, and how `DISTINCT` and `LIMIT/OFFSET` behave on large tables.",
      explanation:
        "### How It Works\nWhen you submit a `SELECT` query, the database evaluates clauses in this strict logical sequence:\n1. **`FROM` / `JOIN`:** Identifies base tables and builds the working Cartesian/joined row set.\n2. **`WHERE`:** Filters individual rows *before* grouping or projection.\n3. **`GROUP BY` & `HAVING`:** Collapses groups and filters group aggregates.\n4. **`SELECT`:** Computes expressions, scalar functions, and **`AS` column aliases**.\n5. **`DISTINCT`:** Deduplicates identical result tuples (`DISTINCT ON (col)` in PostgreSQL keeps the first row per group based on `ORDER BY`).\n6. **`ORDER BY`:** Sorts surviving rows (`ASC` default, `DESC`, plus `NULLS FIRST` / `NULLS LAST`).\n7. **`LIMIT` / `OFFSET` (or ANSI `FETCH FIRST N ROWS ONLY`):** Slices the final paginated window.\n\n### Key Comparison / Rules\n- **Alias Visibility Rule:** Because `WHERE` (step 2) executes *before* `SELECT` (step 4), `WHERE final_fee > 1000` fails if `final_fee` is an alias defined in `SELECT`! Repeat the expression in `WHERE`, wrap in a CTE, or reference the alias in `ORDER BY` (step 6).\n- **`SELECT *` Anti-Pattern:** Avoid `SELECT *` in production code—it transfers unnecessary TOASTed text/JSON blobs, prevents Index-Only Scans, and breaks downstream consumers when columns are added or reordered.\n\n### Common Mistakes & Fixes\n- **Mistake:** Running `LIMIT 20 OFFSET 0` without `ORDER BY`, assuming PostgreSQL or MySQL guarantees insertion order. **Fix:** Relational tables are unordered sets! Always pair `LIMIT`/`OFFSET` with a deterministic `ORDER BY ... , id ASC`.\n- **Mistake:** Expecting `DISTINCT col1, col2` to deduplicate only `col1`. **Fix:** `DISTINCT` applies across the **entire selected tuple** `(col1, col2)`; use `DISTINCT ON (col1)` (PostgreSQL) or `ROW_NUMBER()` when picking one row per `col1`.",
      concepts: [
        {
          term: "Logical Execution Order",
          detail:
            "SQL evaluates `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT` regardless of written clause order. This explains why `SELECT` aliases are invisible in `WHERE` yet valid in `ORDER BY`.",
        },
        {
          term: "Column & Table Aliases (AS)",
          detail:
            "Renames output columns (`gpa * 10 AS percentage`) or shortens table names (`FROM students AS s`) for readability. Note that PostgreSQL defaults unquoted aliases to lowercase unless wrapped in double quotes (`\"Full Name\"`).",
        },
        {
          term: "DISTINCT & DISTINCT ON",
          detail:
            "`SELECT DISTINCT` eliminates duplicate rows across all projected columns. PostgreSQL's `DISTINCT ON (track)` returns one representative row per `track` controlled deterministically by `ORDER BY track, gpa DESC`.",
        },
        {
          term: "Deterministic ORDER BY & NULLS Ordering",
          detail:
            "Sorts output tuples by one or more columns (`ASC`/`DESC`). Append `NULLS LAST` or `NULLS FIRST` explicitly because PostgreSQL places `NULL` values last on `ASC` and first on `DESC` by default (opposite of MySQL).",
        },
        {
          term: "LIMIT / OFFSET vs Keyset Pagination",
          detail:
            "`LIMIT` caps returned rows and `OFFSET` discards leading rows—handy for small reports, though deep offsets (`OFFSET 100000`) scan and discard 100k rows. High-scale feeds prefer `WHERE id > last_id ORDER BY id LIMIT 20`.",
        },
        {
          term: "Index-Only Scan Penalty of SELECT *",
          detail:
            "Fetching every column forces the database to read full heap pages even when a covering index already contains the 2 columns your UI actually displays. Projecting explicit columns reduces I/O and memory.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Alias Scope Demonstration (Order of Execution)
SELECT
  id,
  full_name AS student_name,
  ROUND((score / 100.0) * 10, 2) AS gpa_scale
FROM students
WHERE (score / 100.0) * 10 >= 8.0      -- Must repeat expression; 'gpa_scale' not in scope yet!
ORDER BY gpa_scale DESC NULLS LAST, id ASC
LIMIT 10 OFFSET 0;`,
        `-- 2. Standard DISTINCT vs PostgreSQL DISTINCT ON (Top Student per Track)
SELECT DISTINCT track FROM students ORDER BY track;

SELECT DISTINCT ON (track)
  track, full_name, gpa
FROM students
ORDER BY track ASC, gpa DESC, id ASC;`,
        `-- 3. ANSI Standard Pagination & Keyset Alternative
-- ANSI SQL equivalent to LIMIT 20 OFFSET 40:
SELECT id, full_name FROM students ORDER BY id ASC OFFSET 40 ROWS FETCH NEXT 20 ROWS ONLY;

-- O(log N) Keyset Pagination (no OFFSET scan cost):
SELECT id, full_name FROM students WHERE id > 40 ORDER BY id ASC LIMIT 20;`,
      ],
      examples:
        "Example 1 — Alias Error in WHERE Fixed via CTE or Expression:\nSELECT full_name, tuition - discount AS net_fee FROM enrollments WHERE (tuition - discount) > 2000 ORDER BY net_fee DESC;\n-- Result Output: Returns enrollments > 2000 sorted descending by net_fee.\n\nExample 2 — Picking Top Earner per Track with DISTINCT ON:\nSELECT DISTINCT ON (track) track, full_name, gpa FROM students ORDER BY track, gpa DESC;\n-- Result Output: ('DataEng', 'Priya', 9.6), ('FullStack', 'Aarav', 9.8)\n\nExample 3 — Explicit NULLS LAST Sorting on Descending Score:\nSELECT full_name, score FROM students ORDER BY score DESC NULLS LAST;\n-- Result Output: Ranked numeric scores appear first; ungraded NULL students sit cleanly at the bottom.",
      practicalDemo:
        "1. Run a query defining `tuition * 0.18 AS tax` in `SELECT` and attempt `WHERE tax > 500` to observe the alias scope error, then fix it.\n2. Sort students by `score DESC NULLS LAST, id ASC` and compare against default `score DESC`.\n3. Use `SELECT DISTINCT track` vs `SELECT DISTINCT ON (track) track, full_name, gpa` to extract each track's top student.\n4. Compare execution speed of `OFFSET 40 LIMIT 10` vs `WHERE id > 40 ORDER BY id LIMIT 10`.",
      realWorldUseCases:
        "Reporting APIs, search endpoints, and admin tables rely on explicit column projection, `NULLS LAST` deterministic sorting, and keyset `WHERE id > cursor LIMIT 25` pagination to render responsive dashboards without memory bloat.",
      summary:
        "Remember SQL's true logical execution order (`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT`) to avoid alias errors, project explicit columns instead of `SELECT *`, and always pair `LIMIT` with deterministic `ORDER BY`.",
    },

    "Operators": {
      introduction:
        "Filtering data precisely in SQL depends on boolean logic, range/list predicates, pattern matching, and SQL's distinctive **three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`)**. Even seasoned engineers occasionally ship security or billing bugs caused by mixing `AND` and `OR` without parentheses—or falling into the notorious **`= NULL`** trap.\n\nMastering operator precedence, inclusive `BETWEEN` bounds, `IN` lists, case-sensitive `LIKE` vs case-insensitive `ILIKE`, and strict `IS NULL` / `IS DISTINCT FROM` comparisons guarantees every `WHERE` clause filters accurately.",
      explanation:
        "### How It Works\n- **Operator Precedence (`AND` binds tighter than `OR`):** In SQL, `WHERE role = 'ADMIN' OR role = 'MOD' AND active = TRUE` parses as `role = 'ADMIN' OR (role = 'MOD' AND active = TRUE)`—accidentally returning deactivated Admins! Always wrap `OR` branches in explicit parentheses.\n- **`BETWEEN a AND b`:** Inclusive at both ends (`col >= a AND col <= b`). Watch out when querying `TIMESTAMPTZ` dates: `created_at BETWEEN '2026-12-01' AND '2026-12-02'` implicitly compares against `2026-12-02 00:00:00`, missing everything later on Dec 2! Prefer half-open ranges: `created_at >= '2026-12-01' AND created_at < '2026-12-03'`.\n- **`IN` & `NOT IN`:** Concise shorthand for `col = v1 OR col = v2`. Danger: if a `NOT IN (...)` list contains **even one `NULL`**, the entire `NOT IN` expression evaluates to `UNKNOWN` and returns **zero rows**!\n- **`LIKE` / `ILIKE` Wildcards:** `%` matches zero or more characters; `_` matches exactly one character. `LIKE` is case-sensitive in PostgreSQL; `ILIKE` is PostgreSQL's case-insensitive extension. Prefix patterns (`'Aar%'`) can use standard B-Tree indexes (`text_pattern_ops`); leading wildcards (`'%arav%'`) force full table scans unless backed by a `pg_trgm` GIN index.\n- **`IS NULL` vs `= NULL`:** In SQL, `NULL` represents an *unknown* value, not zero or empty string. Comparing `col = NULL` or `col != NULL` always yields `UNKNOWN` (falsy in `WHERE`)! Always write `IS NULL`, `IS NOT NULL`, or `IS DISTINCT FROM` (null-safe inequality).\n\n### Key Comparison / Rules\n- **Precedence Rule:** `NOT` > `AND` > `OR`. Parentheses make intent unmistakable.\n- **Null-Safe Equality:** `a IS DISTINCT FROM b` treats `NULL` as comparable (`NULL IS DISTINCT FROM 'x'` is `TRUE`; `NULL IS DISTINCT FROM NULL` is `FALSE`).\n\n### Common Mistakes & Fixes\n- **Mistake:** Filtering unverified users with `WHERE verified_at != NOW()` or `WHERE status != 'BANNED'` when `status` can be `NULL` (rows with `NULL` get silently excluded!). **Fix:** Use `WHERE status IS DISTINCT FROM 'BANNED'` or `WHERE status IS NULL OR status != 'BANNED'`.\n- **Mistake:** Using `BETWEEN '2026-01-01' AND '2026-01-31'` on a `TIMESTAMPTZ` column, losing all events recorded on Jan 31 after midnight! **Fix:** Use `>= '2026-01-01' AND < '2026-02-01'`.",
      concepts: [
        {
          term: "Boolean Operator Precedence (AND vs OR)",
          detail:
            "SQL evaluates `AND` before `OR`, just like multiplication precedes addition. Omitting parentheses around `OR` conditions is one of the most common authorization and filtering bugs in production queries.",
        },
        {
          term: "Three-Valued Logic & = NULL Trap",
          detail:
            "Any arithmetic or comparison involving `NULL` (`x = NULL`, `x != NULL`, `NULL = NULL`) evaluates to `UNKNOWN`, which `WHERE` treats as false. Always test nullness with `IS NULL`, `IS NOT NULL`, or `IS DISTINCT FROM`.",
        },
        {
          term: "Half-Open Date Ranges vs BETWEEN",
          detail:
            "`BETWEEN` is inclusive on both endpoints, which silently misses afternoon timestamps on the end date when comparing `TIMESTAMPTZ` against date literals. Half-open intervals (`>= start AND < next_day`) handle timestamps cleanly.",
        },
        {
          term: "IN & the NOT IN NULL Trap",
          detail:
            "`IN (a, b, c)` expands cleanly to `OR` equality checks, whereas `NOT IN (a, b, NULL)` becomes `x != a AND x != b AND x != NULL`, evaluating to `UNKNOWN` for every row! Guard subqueries inside `NOT IN` or use `NOT EXISTS`.",
        },
        {
          term: "LIKE / ILIKE & Wildcard Escaping",
          detail:
            "`%` matches arbitrary strings and `_` matches a single character (`ILIKE` ignores case in PostgreSQL). Escape literal `%` or `_` inside user input (e.g., `LIKE '50\\%'`) to prevent unintended wildcard matching.",
        },
        {
          term: "IS DISTINCT FROM (Null-Safe Comparison)",
          detail:
            "Standard SQL operator treating `NULL` as a known state during equality checks. `status IS DISTINCT FROM 'ARCHIVED'` safely retains both `'ACTIVE'` rows and rows where `status IS NULL`.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Parentheses Guarding AND/OR Logic + IN List
SELECT id, full_name, role, track
FROM students
WHERE (track = 'FullStack' OR track = 'DataEng')
  AND active = TRUE
  AND status IN ('ENROLLED', 'PROBATION');`,
        `-- 2. Half-Open Timestamp Ranges & Null-Safe Comparisons
SELECT id, amount, paid_at
FROM invoices
WHERE paid_at >= '2026-12-01 00:00:00+00'
  AND paid_at <  '2027-01-01 00:00:00+00'
  AND refund_reason IS NULL
  AND status IS DISTINCT FROM 'VOID';`,
        `-- 3. Pattern Matching with LIKE / ILIKE and Literal Wildcard Escaping
SELECT email FROM students WHERE email ILIKE '%@vinix.edu';
SELECT code  FROM coupons  WHERE code LIKE 'SAVE\\_50\\%' ESCAPE '\\';`,
      ],
      examples:
        "Example 1 — Proving the = NULL vs IS NULL Difference:\nSELECT NULL = NULL AS eq_check, NULL IS NULL AS is_check, NULL IS DISTINCT FROM 'A' AS distinct_check;\n-- Result Output: eq_check: NULL, is_check: true, distinct_check: true\n\nExample 2 — Operator Precedence Bug vs Fix:\n-- Buggy: WHERE role = 'ADMIN' OR role = 'MOD' AND active = TRUE  (returns inactive ADMINs!)\n-- Fixed: WHERE (role = 'ADMIN' OR role = 'MOD') AND active = TRUE\n\nExample 3 — Case-Insensitive Prefix Search:\nSELECT full_name FROM students WHERE full_name ILIKE 'aar%';\n-- Result Output: ('Aarav Mehta'), ('Aarti Sharma')",
      practicalDemo:
        "1. Run `SELECT NULL = NULL, NULL != 5, NULL IS NULL, NULL IS NOT DISTINCT FROM NULL;` in `psql` to inspect SQL's 3-valued logic.\n2. Insert two rows where `status` is `'ACTIVE'`, `'ARCHIVED'`, and `NULL`, then compare `WHERE status != 'ARCHIVED'` vs `WHERE status IS DISTINCT FROM 'ARCHIVED'`.\n3. Demonstrate how omitting parentheses in `role = 'ADMIN' OR role = 'STAFF' AND active = TRUE` leaks inactive admins.\n4. Practice `ILIKE` prefix search and `>= ... AND < ...` half-open timestamp filtering.",
      realWorldUseCases:
        "Search filters, RBAC permission queries, and financial reconciliation jobs rely on parenthesized `AND`/`OR` logic, `IS DISTINCT FROM` null safety, and half-open timestamp intervals so midnight-boundary orders or unpopulated optional flags are never miscounted.",
      summary:
        "Always parenthesize mixed `AND`/`OR` predicates, replace `= NULL`/`!= NULL` with `IS NULL` and `IS DISTINCT FROM`, avoid `NULL` inside `NOT IN`, and prefer half-open `>= / <` ranges over `BETWEEN` for timestamps.",
    },

    "Scalar Functions and CASE": {
      introduction:
        "Raw database values often need normalization, null substitution, date bucketing, or conditional branching before reaching charts or client APIs. **Scalar functions** operate row-by-row—transforming strings (`UPPER`, `TRIM`), safely coalescing `NULL`s (`COALESCE`, `NULLIF`), and truncating timestamps (`DATE_TRUNC`)—while **`CASE WHEN`** brings `if / else if / else` decision logic directly into SQL expressions.\n\nJust as importantly, knowing when scalar functions stay fast versus when wrapping an indexed column inside a function (e.g., `WHERE LOWER(email) = ...`) disables B-Tree indexes helps developers write queries that remain blazing fast at scale.",
      explanation:
        "### How It Works\n- **String Normalization (`LOWER`, `UPPER`, `TRIM`, `CONCAT_WS`):** `TRIM(both ' ' FROM name)` strips accidental leading/trailing whitespace; `LOWER(email)` normalizes emails; `CONCAT_WS(' ', first, middle, last)` joins non-null strings with a separator (ignoring `NULL`s cleanly unlike `||`).\n- **Null Safety (`COALESCE` & `NULLIF`):** `COALESCE(a, b, 0)` returns the first non-`NULL` argument—essential for turning missing discounts into `0` before math! `NULLIF(divisor, 0)` returns `NULL` when `divisor = 0`, preventing fatal `ERROR: division by zero` crashes when calculating ratios.\n- **Date Bucketing (`DATE_TRUNC` & `EXTRACT`):** `DATE_TRUNC('month', created_at)` snaps every timestamp down to the first millisecond of its month (`2026-12-01 00:00:00+00`), making time-series grouping effortless.\n- **Conditional `CASE WHEN`:** Evaluates branches in top-down order (`CASE WHEN score >= 90 THEN 'A' WHEN score >= 75 THEN 'B' ELSE 'C' END`). Works inside `SELECT`, `ORDER BY`, and even aggregate filters (`SUM(CASE WHEN paid THEN 1 ELSE 0 END)`).\n\n### Key Comparison / Rules\n- **SARGable Predicates Warning:** Wrapping an indexed column in a scalar function inside `WHERE` (e.g., `WHERE DATE_TRUNC('year', created_at) = '2026-01-01'` or `WHERE LOWER(email) = 'a@b.com'`) prevents using a plain B-Tree index on that column! Fix by using half-open ranges (`created_at >= '2026-01-01' AND < '2027-01-01'`) or creating an **expression index** (`CREATE INDEX ON users (LOWER(email))`).\n\n### Common Mistakes & Fixes\n- **Mistake:** Computing `revenue / total_orders` without guarding `total_orders = 0`. **Fix:** Write `revenue / NULLIF(total_orders, 0)` (combined with `COALESCE(..., 0)` if you want `0` instead of `NULL`).\n- **Mistake:** Adding `price + discount` when `discount` is `NULL`, turning the entire sum into `NULL`. **Fix:** Wrap nullable numeric columns in `COALESCE(discount, 0)`.",
      concepts: [
        {
          term: "COALESCE Null Coalescing",
          detail:
            "Evaluates arguments left-to-right and returns the first non-`NULL` value (short-circuiting lazily). Prevents `NULL` propagation across arithmetic, string concatenation, and report defaults.",
        },
        {
          term: "NULLIF Division-by-Zero Guard",
          detail:
            "Returns `NULL` if its two arguments are equal, or returns the first argument otherwise. Pairing `numerator / NULLIF(denominator, 0)` prevents query aborts on zero-count cohorts.",
        },
        {
          term: "DATE_TRUNC Time Bucketing",
          detail:
            "Truncates a `TIMESTAMPTZ` or `DATE` to a chosen precision (`'day'`, `'week'`, `'month'`, `'quarter'`). Essential for generating clean chronological time-series buckets in analytics queries.",
        },
        {
          term: "String Hygiene (TRIM, LOWER, CONCAT_WS)",
          detail:
            "`TRIM` removes stray padding, `LOWER`/`UPPER` standardizes casing, and `CONCAT_WS(sep, ...)` concatenates strings while skipping `NULL` arguments cleanly without turning the whole output into `NULL`.",
        },
        {
          term: "Searched CASE WHEN Expression",
          detail:
            "Evaluates ordered boolean predicates and returns the first matching branch's value (or `ELSE`, defaulting to `NULL` if omitted). Enables inline bucketing, custom sort priorities, and conditional pivot counts.",
        },
        {
          term: "SARGability (Search ARGument-able)",
          detail:
            "A predicate is SARGable when the database can leverage a standard index directly (`col >= X`) rather than applying a function to every row (`FUNC(col) = X`). Preserving raw columns on the left of comparisons keeps queries fast.",
        },
      ],
      syntaxBlocks: [
        `-- 1. String Hygiene & Null-Safe Arithmetic (COALESCE + NULLIF)
SELECT
  id,
  TRIM(UPPER(code)) AS clean_code,
  CONCAT_WS(' ', first_name, middle_name, last_name) AS display_name,
  (tuition - COALESCE(scholarship, 0)) AS net_payable,
  ROUND(completed_tasks * 100.0 / NULLIF(total_tasks, 0), 1) AS completion_pct
FROM enrollments;`,
        `-- 2. Chronological Bucketing with DATE_TRUNC
SELECT
  DATE_TRUNC('month', enrolled_at) AS cohort_month,
  COUNT(*) AS signups
FROM students
WHERE enrolled_at >= '2026-01-01' AND enrolled_at < '2027-01-01' -- SARGable!
GROUP BY 1
ORDER BY 1;`,
        `-- 3. Conditional Grading & Custom Sort Priority via CASE WHEN
SELECT
  full_name,
  score,
  CASE
    WHEN score >= 90 THEN 'Distinction'
    WHEN score >= 75 THEN 'Merit'
    WHEN score >= 50 THEN 'Pass'
    WHEN score IS NULL THEN 'Pending'
    ELSE 'Needs Retake'
  END AS grade_band
FROM students
ORDER BY CASE track WHEN 'FullStack' THEN 1 WHEN 'DataEng' THEN 2 ELSE 3 END, score DESC;`,
      ],
      examples:
        "Example 1 — Safe Percentage Calculation Preventing Zero Division:\nSELECT 45 * 100.0 / NULLIF(0, 0) AS safe_pct, COALESCE(45 * 100.0 / NULLIF(0, 0), 0) AS defaulted_pct;\n-- Result Output: safe_pct: NULL, defaulted_pct: 0\n\nExample 2 — Truncating Timestamps to Monthly Cohort:\nSELECT DATE_TRUNC('month', TIMESTAMPTZ '2026-12-19 14:22:00+00');\n-- Result Output: 2026-12-01 00:00:00+00\n\nExample 3 — Inline Conditional Grade Classification:\nSELECT full_name, CASE WHEN gpa >= 9.0 THEN 'Honors' ELSE 'Standard' END AS tier FROM students;\n-- Result Output: ('Ananya', 'Honors'), ('Rohan', 'Standard')",
      practicalDemo:
        "1. Test `100 / NULLIF(0, 0)` vs `100 / 0` in `psql` to observe clean error prevention.\n2. Write a query computing `gross_fee - COALESCE(discount, 0)` on rows where `discount` is `NULL`.\n3. Group timestamps by `DATE_TRUNC('week', created_at)` while keeping the `WHERE` filter SARGable.\n4. Classify student scores into `'Gold'`, `'Silver'`, `'Bronze'`, and `'Ungraded'` using `CASE WHEN`.",
      realWorldUseCases:
        "Executive SaaS metrics pipelines compute Monthly Recurring Revenue (MRR) via `DATE_TRUNC('month', billed_at)`, guard churn/conversion ratios with `NULLIF(signups, 0)`, and classify customer health scores inline using `CASE WHEN`.",
      summary:
        "Use `COALESCE` and `NULLIF` to eliminate null propagation and division-by-zero crashes, `DATE_TRUNC` for clean time-series grouping, and `CASE WHEN` for inline branching—while keeping `WHERE` predicates SARGable.",
    },
    "Aggregate Functions and Grouping": {
      introduction:
        "Analytical reporting transforms thousands of granular rows into compact cohort summaries: total enrollments per course, average GPA per campus, or revenue by payment status. SQL provides five foundational **aggregate functions**—`COUNT`, `SUM`, `AVG`, `MIN`, and `MAX`—paired with **`GROUP BY`** and **`HAVING`** to collapse groups of rows into summary metrics.\n\nAlthough `GROUP BY` looks straightforward, subtle behaviors routinely distort reports: `COUNT(*)` versus `COUNT(column)` handles `NULL`s completely differently, `AVG` ignores `NULL`s rather than treating them as `0`, and placing group filters in `WHERE` instead of `HAVING` either throws syntax errors or silently computes wrong totals.",
      explanation:
        "### How It Works\n- **`COUNT(*)` vs `COUNT(col)` vs `COUNT(DISTINCT col)`:** `COUNT(*)` counts **every row** in the group (even if all columns are `NULL`). `COUNT(email)` counts only rows where `email IS NOT NULL`. `COUNT(DISTINCT student_id)` counts unique non-null values.\n- **`SUM`, `AVG`, `MIN`, `MAX`:** Ignore `NULL` values automatically! If 2 students scored `80` and `100` and 1 student has `score IS NULL`, `AVG(score)` returns `90` (dividing by `2`, not `3`!). To treat missing scores as zero, write `AVG(COALESCE(score, 0))`.\n- **`GROUP BY` Granularity Rule:** Every non-aggregated column appearing in `SELECT` **must** appear in `GROUP BY` (unless functionally dependent on a Primary Key in `GROUP BY` under PostgreSQL). Otherwise, the database wouldn't know which arbitrary value to display for the collapsed group.\n- **`WHERE` vs `HAVING` vs `FILTER (WHERE ...)`:** `WHERE` filters individual rows **before** grouping (fast, indexable!). `HAVING` filters **after** `GROUP BY` based on aggregated results (`HAVING COUNT(*) >= 10`). PostgreSQL's `COUNT(*) FILTER (WHERE status = 'PAID')` computes clean conditional pivots in one pass.\n\n### Key Comparison / Rules\n- **Push Non-Aggregate Predicates to `WHERE`:** Writing `GROUP BY track HAVING track = 'FullStack'` works, but forces the engine to group *every* track first and throw away the rest! Put `track = 'FullStack'` in `WHERE` so indexes filter rows upfront.\n- **Empty Input Behavior:** Without `GROUP BY`, `SELECT COUNT(*) FROM empty_table` returns `0`, whereas `SELECT SUM(amount) FROM empty_table` returns `NULL` (wrap in `COALESCE(SUM(amount), 0)`!).\n\n### Common Mistakes & Fixes\n- **Mistake:** Expecting `AVG(bonus)` to average across all 100 employees when 40 employees have `bonus IS NULL`. **Fix:** Use `AVG(COALESCE(bonus, 0))` if unbonused staff count as `0`.\n- **Mistake:** Using `SELECT full_name, track, COUNT(*) FROM students GROUP BY track;` (MySQL legacy loose mode picks a random `full_name`; PostgreSQL rightly rejects it). **Fix:** Group only by `track`, or aggregate `full_name` via `STRING_AGG` / `ARRAY_AGG`.",
      concepts: [
        {
          term: "COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col)",
          detail:
            "`COUNT(*)` counts all rows including `NULL`s, `COUNT(col)` skips `NULL` entries in `col`, and `COUNT(DISTINCT col)` counts unique non-`NULL` values. Choosing the wrong variant causes subtle off-by-N metric discrepancies.",
        },
        {
          term: "NULL Skipping in AVG & SUM",
          detail:
            "All SQL aggregate functions (except `COUNT(*)`) discard `NULL` inputs before computing totals or means. Wrap nullable columns in `COALESCE(col, 0)` whenever missing records represent zero rather than unknown.",
        },
        {
          term: "GROUP BY Single-Value Rule",
          detail:
            "Requires every expression in `SELECT` to either be listed in `GROUP BY` or wrapped inside an aggregate function (`SUM`, `MAX`, `STRING_AGG`). Guarantees deterministic single-row-per-group output.",
        },
        {
          term: "WHERE vs HAVING Execution Timing",
          detail:
            "`WHERE` prunes raw rows *before* `GROUP BY` (allowing index use and shrinking memory), whereas `HAVING` prunes already-collapsed groups *after* `GROUP BY` using aggregate conditions like `HAVING SUM(amount) > 10000`.",
        },
        {
          term: "Conditional Aggregation (FILTER / CASE)",
          detail:
            "PostgreSQL's `COUNT(*) FILTER (WHERE passed = TRUE)` (or ANSI `SUM(CASE WHEN passed THEN 1 ELSE 0 END)`) computes multiple filtered metrics side-by-side inside a single table scan.",
        },
        {
          term: "GROUPING SETS & ROLLUP",
          detail:
            "Extensions to `GROUP BY` (`GROUP BY ROLLUP (campus, track)`) that emit subtotals and grand totals automatically in one query pass, replacing multiple `UNION ALL` summary queries.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Cohort Summary with WHERE (Pre-Filter) and HAVING (Post-Group Filter)
SELECT
  track,
  COUNT(*) AS total_students,
  COUNT(github_url) AS students_with_github,
  ROUND(AVG(COALESCE(gpa, 0)), 2) AS avg_gpa_incl_ungraded,
  MAX(gpa) AS highest_gpa
FROM students
WHERE status = 'ACTIVE'
GROUP BY track
HAVING COUNT(*) >= 5
ORDER BY avg_gpa_incl_ungraded DESC;`,
        `-- 2. Single-Pass Conditional Pivot Using FILTER (PostgreSQL) & CASE (ANSI)
SELECT
  course_code,
  COUNT(*) AS total_enrolled,
  COUNT(*) FILTER (WHERE status = 'COMPLETED') AS completed_count,
  COALESCE(SUM(fee_paid) FILTER (WHERE status != 'REFUNDED'), 0) AS net_revenue
FROM enrollments
GROUP BY course_code;`,
        `-- 3. Multi-Level Subtotals & Grand Total via ROLLUP
SELECT
  COALESCE(track, 'ALL TRACKS') AS track,
  COALESCE(campus, 'ALL CAMPUSES') AS campus,
  COUNT(*) AS headcount
FROM students
GROUP BY ROLLUP (track, campus)
ORDER BY track NULLS LAST, campus NULLS LAST;`,
      ],
      examples:
        "Example 1 — Exposing COUNT(*) vs COUNT(col) Difference:\n-- Rows: (1, 'a@x.com'), (2, NULL), (3, 'a@x.com')\nSELECT COUNT(*) AS rows_total, COUNT(email) AS non_null_emails, COUNT(DISTINCT email) AS unique_emails FROM users;\n-- Result Output: rows_total: 3, non_null_emails: 2, unique_emails: 1\n\nExample 2 — Guarding Empty SUM With COALESCE:\nSELECT COALESCE(SUM(amount), 0) AS today_total FROM payments WHERE paid_at >= CURRENT_DATE;\n-- Result Output: today_total: 0.00 (instead of NULL when zero payments exist today)\n\nExample 3 — Finding Duplicate Emails via GROUP BY + HAVING:\nSELECT email, COUNT(*) AS dupes FROM raw_signups GROUP BY email HAVING COUNT(*) > 1;\n-- Result Output: ('sam@x.com', 3) — instantly detects uncleaned duplicate entries.",
      practicalDemo:
        "1. Seed 6 student rows where 2 students have `gpa IS NULL` and compare `AVG(gpa)` vs `AVG(COALESCE(gpa, 0))`.\n2. Run `SELECT COUNT(*), COUNT(gpa), COUNT(DISTINCT track) FROM students;` to observe null handling.\n3. Group enrollments by `course_code`, compute `total_revenue` and `completed_count` using `FILTER (WHERE ...)`, and filter to courses with `HAVING SUM(fee_paid) >= 5000`.\n4. Run `GROUP BY ROLLUP (track, status)` to inspect generated subtotals and grand total.",
      realWorldUseCases:
        "Billing dashboards rely on `COALESCE(SUM(amount), 0)` and `FILTER (WHERE ...)` to calculate gross revenue, refunds, and net MRR per plan in a single scan, while data quality scripts use `GROUP BY key HAVING COUNT(*) > 1` to catch duplicate imports.",
      summary:
        "Filter individual rows early in `WHERE`, collapse groups cleanly with `GROUP BY`, filter aggregate buckets in `HAVING`, and watch carefully for `NULL` skipping in `COUNT(col)`, `SUM`, and `AVG`.",
    },

    "Joins": {
      introduction:
        "Normalization deliberately splits data across separate tables (`students`, `courses`, `enrollments`) to eliminate redundancy—and **Joins** recombine those tables on demand at query time. Every non-trivial relational query relies on joins to reconstruct complete business entities from normalized schemas.\n\nBeyond basic `INNER JOIN` matching, mastering **`LEFT OUTER JOIN`**, **`FULL OUTER JOIN`**, **`ANTI-JOIN` (`LEFT JOIN ... WHERE right.id IS NULL`)**, and **`SELF JOIN`** unlocks powerful workflows like detecting un-enrolled students, reconciling mismatched ledgers, and traversing organizational hierarchies—while avoiding accidental row-multiplication traps.",
      explanation:
        "### How It Works\nSQL joins pair rows between a left table (`L`) and right table (`R`) based on an `ON` condition:\n- **`INNER JOIN`:** Returns **only** pairs where `L` and `R` match the `ON` condition. Unmatched rows on either side are discarded.\n- **`LEFT [OUTER] JOIN`:** Returns **all** rows from `L`, plus matching rows from `R`; when no `R` row matches, `R`'s columns are filled with `NULL`. (`RIGHT JOIN` is simply the mirror image; most teams standardize on `LEFT JOIN` for readability.)\n- **`FULL [OUTER] JOIN`:** Keeps all rows from **both** `L` and `R`, filling `NULL` on whichever side lacks a match—ideal for reconciling two independent systems (e.g., Stripe payouts vs internal invoices).\n- **Anti-Join (`LEFT JOIN ... WHERE r.id IS NULL`):** Finds rows in `L` that have **zero** matching rows in `R` (e.g., students who never enrolled in any course).\n- **`SELF JOIN`:** Joins a table to itself using distinct aliases (`e1` employee, `e2` manager) to resolve parent-child trees stored in the same table.\n\n### Key Comparison / Rules\n- **The `LEFT JOIN` + `WHERE` Destruction Trap:** Placing a filter on the right table inside `WHERE` (e.g., `LEFT JOIN enrollments e ON e.student_id = s.id WHERE e.status = 'ACTIVE'`) eliminates all unmatched `NULL` rows from `s`, silently turning your `LEFT JOIN` into an `INNER JOIN`! Put right-table filters inside the **`ON`** clause (`AND e.status = 'ACTIVE'`) to preserve unmatched left rows!\n- **Fan-Out Multiplication Trap:** Joining a 1:Many table (`orders`) AND another unrelated 1:Many table (`support_tickets`) to `users` multiplies rows (`N * M`), inflating `SUM(orders.total)`! Aggregate each 1:Many branch separately in CTEs before joining.\n\n### Common Mistakes & Fixes\n- **Mistake:** Writing legacy comma joins (`FROM a, b`) and forgetting a join condition, causing an accidental `CROSS JOIN` (`N * M` Cartesian explosion). **Fix:** Always use explicit ANSI `JOIN ... ON ...` syntax.\n- **Mistake:** Joining on unindexed foreign keys across 1M-row tables. **Fix:** Create B-Tree indexes on every Foreign Key column (`enrollments(student_id)`).",
      concepts: [
        {
          term: "INNER JOIN (Intersection)",
          detail:
            "Emits rows only when the `ON` predicate holds true between left and right rows. Best when you strictly want matched pairs (e.g., paid invoices paired with existing customers).",
        },
        {
          term: "LEFT OUTER JOIN & ON vs WHERE Filter Rule",
          detail:
            "Preserves every row from the left table even when no match exists on the right (`NULL` padding). Right-table filter conditions MUST sit in `ON` rather than `WHERE`, otherwise `NULL`-padded rows get dropped.",
        },
        {
          term: "FULL OUTER JOIN (Reconciliation)",
          detail:
            "Retains unmatched rows from both left and right inputs simultaneously. Indispensable for financial reconciliation scripts comparing bank statements against ledger records.",
        },
        {
          term: "Anti-Join Pattern",
          detail:
            "Pairs `LEFT JOIN target t ON ...` with `WHERE t.id IS NULL` (or uses `NOT EXISTS`) to locate orphaned or inactive records—such as courses with zero enrollments or users with zero logins.",
        },
        {
          term: "SELF JOIN (Hierarchical Aliases)",
          detail:
            "Joins a table against itself using two aliases (e.g., `employees e LEFT JOIN employees mgr ON e.manager_id = mgr.id` or mentor-student pairings). Requires distinct table aliases to disambiguate columns.",
        },
        {
          term: "Join Fan-Out Trap",
          detail:
            "Joining two independent child tables directly to one parent multiplies row counts (`A * B`), corrupting `SUM()` and `COUNT()` metrics. Prevent fan-out by pre-aggregating each child table in a CTE before joining.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Preserving All Students Even With Zero 2026 Active Enrollments
-- Filter on 'e' stays inside ON so unmatched students remain with count = 0!
SELECT
  s.id,
  s.full_name,
  COUNT(e.course_id) AS active_courses
FROM students s
LEFT JOIN enrollments e
  ON e.student_id = s.id
 AND e.status = 'ACTIVE'
GROUP BY s.id, s.full_name;`,
        `-- 2. Anti-Join: Finding Courses With Zero Enrollments
SELECT c.id, c.code, c.title
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
WHERE e.course_id IS NULL;`,
        `-- 3. SELF JOIN (Mentor Hierarchy) & FULL OUTER JOIN (Ledger Audit)
SELECT s.full_name AS student, m.full_name AS peer_mentor
FROM students s
LEFT JOIN students m ON s.mentor_id = m.id;

SELECT COALESCE(b.tx_ref, l.tx_ref) AS tx_ref, b.amount AS bank_amt, l.amount AS ledger_amt
FROM bank_feed b
FULL OUTER JOIN internal_ledger l ON l.tx_ref = b.tx_ref
WHERE b.amount IS DISTINCT FROM l.amount;`,
      ],
      examples:
        "Example 1 — Catching the LEFT JOIN + WHERE Trap:\n-- WRONG: WHERE e.status = 'ACTIVE' drops students with 0 enrollments!\n-- RIGHT: LEFT JOIN enrollments e ON e.student_id = s.id AND e.status = 'ACTIVE'\n-- Result Output: Student 'Kabir' with 0 active enrollments still appears with active_courses = 0.\n\nExample 2 — Anti-Join Surfacing Unused Courses:\nSELECT c.code FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id WHERE e.id IS NULL;\n-- Result Output: ('RUST-301') — identifies courses with zero signups.\n\nExample 3 — SELF JOIN Listing Students and Their Mentor Names:\nSELECT s.full_name AS mentee, m.full_name AS mentor FROM students s INNER JOIN students m ON s.mentor_id = m.id;\n-- Result Output: ('Rohan', 'Ananya'), ('Sneha', 'Ananya')",
      practicalDemo:
        "1. Create `students(id, full_name, mentor_id)` and `enrollments(id, student_id, course_code, status)` with 1 student having zero enrollments.\n2. Run `INNER JOIN` vs `LEFT JOIN` to confirm the un-enrolled student appears only in `LEFT JOIN`.\n3. Demonstrate how putting `WHERE e.status = 'ACTIVE'` drops that student, then fix it by moving `AND e.status = 'ACTIVE'` into `ON`.\n4. Run an Anti-Join (`WHERE e.id IS NULL`) and a `SELF JOIN` displaying each student's mentor name.",
      realWorldUseCases:
        "SaaS billing teams run `FULL OUTER JOIN` nightly to detect webhook gaps between Stripe payouts and internal invoices, customer success dashboards use Anti-Joins to alert on accounts with zero activity, and HR org charts use `SELF JOIN` to map reporting lines.",
      summary:
        "Use `INNER JOIN` for matched pairs, `LEFT JOIN` (keeping right-table predicates in `ON`) to preserve left records, `FULL OUTER JOIN` for two-way reconciliation, Anti-Joins (`IS NULL`) for missing matches, and `SELF JOIN` for same-table hierarchies.",
    },

    "Set Operations (UNION, INTERSECT)": {
      introduction:
        "While **Joins** combine tables horizontally by attaching columns side-by-side, **Set Operations** (`UNION`, `UNION ALL`, `INTERSECT`, and `EXCEPT`) stack query results vertically row-by-row—mirroring mathematical set algebra across multiple independent `SELECT` statements.\n\nKnowing when to choose **`UNION ALL`** over **`UNION`** can cut execution times in half on large reporting queries, while **`INTERSECT`** and **`EXCEPT`** offer clean, declarative ways to find overlapping cohorts or pinpoint missing diffs across tables without writing convoluted multi-column joins.",
      explanation:
        "### How It Works\nAll SQL set operations require **union compatibility**: every participating `SELECT` must emit the **exact same number of columns** with **compatible data types** in matching positions, and final column names come strictly from the **first `SELECT`**.\n- **`UNION` vs `UNION ALL`:** `UNION` concatenates results and then runs a hidden **sort or hash deduplication** across all columns to eliminate duplicate rows—costing significant CPU and memory on large sets. **`UNION ALL`** simply streams rows sequentially without deduplicating (`O(1)` extra work!), making it dramatically faster whenever duplicates are impossible or desired.\n- **`INTERSECT`:** Returns only distinct rows present in **both** query A and query B (automatically handles `NULL` equality cleanly—two `NULL`s match!).\n- **`EXCEPT` (called `MINUS` in Oracle):** Returns distinct rows appearing in query A that are **absent** from query B—perfect for checking what changed between a staging snapshot and production.\n\n### Key Comparison / Rules\n- **Precedence & `ORDER BY` Placement:** `INTERSECT` has higher precedence than `UNION` and `EXCEPT` in ANSI SQL (use parentheses to group unambiguously). You can place only **one `ORDER BY` / `LIMIT`** at the very end of the combined set expression (wrap individual branches in parentheses if a branch needs its own `ORDER BY ... LIMIT`).\n- **`UNION ALL` Default Habit:** Always reach for `UNION ALL` first unless you explicitly need cross-branch deduplication.\n\n### Common Mistakes & Fixes\n- **Mistake:** Combining `SELECT id, name FROM students UNION SELECT id, code, title FROM courses` (3 columns vs 2 columns) or mismatched `INT` vs `TEXT`. **Fix:** Align column counts and cast explicitly (`NULL::TEXT AS code`) so schemas match.\n- **Mistake:** Putting `ORDER BY` inside the first `SELECT` before `UNION` (`SELECT ... ORDER BY name UNION ALL SELECT ...`), which throws a syntax error. **Fix:** Move `ORDER BY` to the very end after the final branch (or wrap each branch in `(...)`).",
      concepts: [
        {
          term: "Union Compatibility Rule",
          detail:
            "Every `SELECT` branch in a set operation must produce the same column count and implicitly compatible column types in order. Column headers in the final output are inherited exclusively from the first `SELECT`.",
        },
        {
          term: "UNION (Deduplicated Concatenation)",
          detail:
            "Merges rows from multiple queries and eliminates exact duplicate rows across all columns via a Sort/Hash Unique step. Carries noticeable CPU/RAM overhead on large datasets.",
        },
        {
          term: "UNION ALL (Zero-Overhead Stacking)",
          detail:
            "Appends rows from subsequent queries directly without checking for duplicates. Always faster than `UNION`—and preserves true row counts when combining disjoint sources like `archive_2025` and `orders_2026`.",
        },
        {
          term: "INTERSECT (Common Set Overlap)",
          detail:
            "Returns unique rows appearing in every participating query branch, treating `NULL` as equal to `NULL`. Ideal for cohort overlap analysis (e.g., students enrolled in BOTH SQL and MongoDB).",
        },
        {
          term: "EXCEPT (Set Difference)",
          detail:
            "Returns distinct rows from the first query that do not appear in the second query. Commonly used in QA diffing to verify `expected_rows EXCEPT actual_rows` returns empty.",
        },
        {
          term: "Per-Branch Parenthesized LIMIT",
          detail:
            "To fetch \"Top 3 from Track A plus Top 3 from Track B\", wrap each branch in parentheses `(SELECT ... ORDER BY gpa DESC LIMIT 3) UNION ALL (SELECT ... ORDER BY gpa DESC LIMIT 3)`.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Fast UNION ALL Combining Active & Archived Ledgers (No Duplicate Sort)
SELECT id, student_id, amount, paid_at, 'CURRENT' AS source_tier
FROM invoices_2026
UNION ALL
SELECT id, student_id, amount, paid_at, 'ARCHIVE' AS source_tier
FROM invoices_2025
ORDER BY paid_at DESC
LIMIT 50;`,
        `-- 2. INTERSECT: Students Enrolled in BOTH SQL-101 and MDB-101
SELECT student_id FROM enrollments WHERE course_code = 'SQL-101'
INTERSECT
SELECT student_id FROM enrollments WHERE course_code = 'MDB-101';`,
        `-- 3. EXCEPT: Data Migration Verification (Rows Missing in New Table)
SELECT id, email, full_name FROM legacy_students
EXCEPT
SELECT id, email, full_name FROM students_v2;`,
      ],
      examples:
        "Example 1 — Top 2 Performers From Two Different Tracks via Parenthesized UNION ALL:\n(SELECT track, full_name, gpa FROM students WHERE track = 'FullStack' ORDER BY gpa DESC LIMIT 2)\nUNION ALL\n(SELECT track, full_name, gpa FROM students WHERE track = 'DataEng' ORDER BY gpa DESC LIMIT 2);\n-- Result Output: 4 rows total (top 2 from each track preserved in a single result set)\n\nExample 2 — Finding Overlapping Course Participants with INTERSECT:\nSELECT student_id FROM enrollments WHERE course_code = 'SQL-101'\nINTERSECT\nSELECT student_id FROM enrollments WHERE course_code = 'AI-201';\n-- Result Output: Returns student_ids taking both courses.\n\nExample 3 — Detecting Unmigrated Records with EXCEPT:\nSELECT email FROM roster_csv_import EXCEPT SELECT email FROM students;\n-- Result Output: ('new_joiner@vinix.edu') — shows exact emails not yet imported.",
      practicalDemo:
        "1. Create two small tables `cohort_a(email TEXT)` and `cohort_b(email TEXT)` sharing 1 overlapping email.\n2. Run `UNION` vs `UNION ALL` and observe `UNION` removes the overlapping email while `UNION ALL` preserves all rows.\n3. Run `INTERSECT` to isolate the shared email.\n4. Run `cohort_a EXCEPT cohort_b` and `cohort_b EXCEPT cohort_a` to observe asymmetric set differences.",
      realWorldUseCases:
        "Data engineers rely on `EXCEPT` during zero-downtime table migrations to verify 100% row parity between source and shadow tables, while analytics queries use `UNION ALL` to stitch partitioned yearly event tables (`events_2025` + `events_2026`) without deduplication overhead.",
      summary:
        "Prefer `UNION ALL` over `UNION` whenever deduplication isn't required, use `INTERSECT` to isolate common rows across queries, use `EXCEPT` to compute clean set differences, and keep column counts and types aligned.",
    },

    "Subqueries": {
      introduction:
        "A **subquery** (nested query) embeds one `SELECT` statement inside another SQL query—appearing in `WHERE` filters, `FROM` derived tables, or `SELECT` scalar expressions. Subqueries allow a single declarative request to compare rows against dynamic benchmarks (such as finding students scoring above their cohort's average) without executing two separate application round-trips.\n\nHowever, not all subqueries perform equally. Understanding the difference between **non-correlated** and **correlated** subqueries—and choosing **`EXISTS` over `IN`** to avoid the silent `NOT IN (NULL)` disaster—is essential for writing both fast and bug-free SQL.",
      explanation:
        "### How It Works\n- **Scalar Subquery:** Returns at most **1 row and 1 column** (e.g., `WHERE gpa > (SELECT AVG(gpa) FROM students)`). If a scalar subquery returns 2+ rows at runtime, SQL aborts with `more than one row returned by a subquery used as an expression`.\n- **Derived Table (`FROM (SELECT ...) AS sub`):** Treats an inner query's result set as a temporary inline table that outer queries can join or aggregate further.\n- **Correlated Subquery:** References a column from the outer query (e.g., `WHERE s.gpa > (SELECT AVG(s2.gpa) FROM students s2 WHERE s2.track = s.track)`). Conceptually re-evaluated per outer row unless the query planner decorrelates it into a Hash Join.\n- **`EXISTS` vs `IN` (and `NOT EXISTS` vs `NOT IN`):** `EXISTS (SELECT 1 FROM ... WHERE ...)` is a **semi-join** that short-circuits to `TRUE` the instant it finds the **very first** matching child row, ignoring `NULL`s cleanly! By contrast, `NOT IN (SELECT col ...)` returns **zero rows** for the entire outer query if the subquery returns even a single `NULL`!\n\n### Key Comparison / Rules\n- **Never Use `NOT IN (subquery)` on Nullable Columns:** Always prefer **`NOT EXISTS`** (or add `WHERE col IS NOT NULL` inside the subquery) so a stray `NULL` doesn't silently empty your result set.\n- **Scalar Subqueries in `SELECT` List:** Putting a correlated subquery inside `SELECT` (e.g., counting enrollments per student) often triggers `O(N)` nested lookups; rewriting as a `LEFT JOIN` + `GROUP BY` or CTE is dramatically clearer and usually faster.\n\n### Common Mistakes & Fixes\n- **Mistake:** Writing `WHERE student_id NOT IN (SELECT mentor_id FROM students)` when some students have `mentor_id IS NULL`—returns 0 rows! **Fix:** Rewrite using `WHERE NOT EXISTS (SELECT 1 FROM students s2 WHERE s2.mentor_id = students.id)`.\n- **Mistake:** Expecting `=` to work with a multi-row subquery (`WHERE track = (SELECT DISTINCT track ...)`). **Fix:** Use `IN` (or `= ANY(...)`) for multi-row lists, or ensure scalar subqueries return 1 row via `LIMIT 1` or aggregate.",
      concepts: [
        {
          term: "Scalar Subquery",
          detail:
            "A subquery returning a single value (1 row, 1 column), usable wherever a literal expression fits (`SELECT`, `WHERE`, `HAVING`). Raises a runtime error if multiple rows are returned, or evaluates to `NULL` if zero rows match.",
        },
        {
          term: "Correlated Subquery",
          detail:
            "An inner query referencing columns from its enclosing outer query (`s2.track = s.track`), evaluating logically once per candidate outer row. Modern planners decorrelate simple patterns, though complex ones can degrade to O(N^2) nested loops.",
        },
        {
          term: "EXISTS Semi-Join Optimization",
          detail:
            "Tests only whether at least one matching row exists, halting its inner index lookup immediately on the first match (`SELECT 1`). Immune to duplicate rows and `NULL` traps.",
        },
        {
          term: "NOT IN + NULL Catastrophe",
          detail:
            "`x NOT IN (1, 2, NULL)` expands to `x != 1 AND x != 2 AND x != NULL`, which evaluates to `UNKNOWN` for every row in the table! Using `NOT EXISTS` eliminates this trap completely.",
        },
        {
          term: "Derived Table (Inline View)",
          detail:
            "A subquery placed inside the `FROM` clause (`FROM (SELECT ...) AS summary`) that requires an alias in PostgreSQL/MySQL. Lets you aggregate first and join or filter aggregated columns afterward.",
        },
        {
          term: "ANY / ALL Array & Subquery Quantifiers",
          detail:
            "`gpa > ALL (SELECT gpa FROM ...)` requires exceeding every returned value (equivalent to `> MAX`), while `= ANY(...)` matches any returned value cleanly.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Scalar Subquery + Correlated Subquery (Above Track Average)
SELECT s.full_name, s.track, s.gpa
FROM students s
WHERE s.gpa > (
  SELECT AVG(s2.gpa)
  FROM students s2
  WHERE s2.track = s.track
);`,
        `-- 2. Safe EXISTS / NOT EXISTS (Immune to Duplicates & NULL Trap)
-- Find students who have at least one PAID invoice:
SELECT s.id, s.full_name
FROM students s
WHERE EXISTS (
  SELECT 1 FROM invoices i
  WHERE i.student_id = s.id AND i.status = 'PAID'
);

-- Find students with ZERO enrollments (safe even if student_id could be NULL):
SELECT s.id, s.full_name
FROM students s
WHERE NOT EXISTS (
  SELECT 1 FROM enrollments e WHERE e.student_id = s.id
);`,
        `-- 3. Derived Table in FROM Clause (Multi-Stage Aggregation)
SELECT track, ROUND(AVG(course_count), 2) AS avg_courses_per_student
FROM (
  SELECT s.id, s.track, COUNT(e.course_id) AS course_count
  FROM students s
  LEFT JOIN enrollments e ON e.student_id = s.id
  GROUP BY s.id, s.track
) AS per_student
GROUP BY track;`,
      ],
      examples:
        "Example 1 — Proving NOT IN Fails Silently When NULL Exists:\n-- Suppose mentors table has NULL in mentor_id:\nSELECT full_name FROM students WHERE id NOT IN (SELECT mentor_id FROM students);\n-- Result Output: 0 rows! (Whereas NOT EXISTS returns all non-mentors accurately!)\n\nExample 2 — Scalar Global Benchmark Filter:\nSELECT full_name, gpa FROM students WHERE gpa >= (SELECT AVG(gpa) FROM students);\n-- Result Output: Returns every student scoring at or above the institution-wide average GPA.\n\nExample 3 — Short-Circuiting EXISTS Check:\nSELECT code FROM courses c WHERE EXISTS (SELECT 1 FROM enrollments e WHERE e.course_id = c.id AND e.score = 100);\n-- Result Output: ('SQL-101') — stops scanning enrollments as soon as one perfect score is found.",
      practicalDemo:
        "1. Populate `students(id, full_name, mentor_id, gpa)` where at least two rows have `mentor_id IS NULL`.\n2. Run `SELECT id FROM students WHERE id NOT IN (SELECT mentor_id FROM students);` and observe it return `0` rows.\n3. Rewrite with `NOT EXISTS` to see the correct non-mentor IDs appear.\n4. Write a correlated subquery returning students whose `gpa` exceeds their own `track`'s average.",
      realWorldUseCases:
        "Row-Level Security (RLS) policies in PostgreSQL/Supabase rely heavily on `EXISTS (SELECT 1 FROM team_members WHERE ...)` for fast authorization checks, while fraud detection queries use correlated subqueries to flag transactions exceeding a user's historical 30-day average.",
      summary:
        "Use scalar subqueries for single benchmarks, derived tables for multi-step rollups, and `EXISTS` / `NOT EXISTS` instead of `IN` / `NOT IN` to combine fast semi-join short-circuiting with complete immunity to `NULL` traps.",
    },

    "Common Table Expressions (CTEs)": {
      introduction:
        "As analytical queries grow from simple lookups into multi-stage pipelines—cleaning dirty rows, computing cohort totals, ranking performers, and joining summary metrics—deeply nested subqueries inside `FROM` quickly turn into unreadable pyramids of parentheses.\n\n**Common Table Expressions (`WITH`)** solve this by letting you name each logical transformation step sequentially at the top of your query, much like local variables in Python or TypeScript. Beyond readability and chaining multi-stage analytics, **Recursive CTEs (`WITH RECURSIVE`)** enable SQL to traverse arbitrarily deep graphs, category trees, and org charts cleanly inside a single declarative statement.",
      explanation:
        "### How It Works\nA CTE defines one or more named temporary result sets valid strictly for the duration of the single SQL statement (`SELECT`, `INSERT`, `UPDATE`, or `DELETE`) that follows:\n- **Chaining Multi-Stage Analytics:** Write `WITH step1 AS (...), step2 AS (SELECT ... FROM step1), ... SELECT * FROM step2`. Each CTE can reference any earlier CTE defined above it, reading linearly top-to-bottom.\n- **PostgreSQL 12+ Planner Inlining (`MATERIALIZED` vs `NOT MATERIALIZED`):** Prior to PostgreSQL 12, CTEs acted as optimization fences (evaluated eagerly in full). Modern PostgreSQL automatically **inlines** single-use, side-effect-free CTEs so outer `WHERE` filters push down into indexes! You can override this explicitly via `AS MATERIALIZED` (cache once when referenced multiple times) or `AS NOT MATERIALIZED`.\n- **Data-Modifying CTEs (PostgreSQL):** You can wrap `DELETE ... RETURNING *` inside a `WITH moved_rows AS (...) INSERT INTO archive SELECT * FROM moved_rows;` to move rows atomically between tables in one statement!\n- **Recursive CTEs (`WITH RECURSIVE`):** Consist of two parts joined by `UNION ALL`: a **base (anchor) query** (`WHERE manager_id IS NULL`) and a **recursive term** referencing the CTE itself (`JOIN org_tree ON e.manager_id = org_tree.id`), stopping automatically when the recursive step yields zero rows.\n\n### Key Comparison / Rules\n- **CTEs vs Subqueries:** CTEs and non-materialized derived tables produce identical execution plans in modern PostgreSQL/MySQL 8+, while CTEs offer vastly superior readability and can be referenced multiple times in the final query without duplicating SQL.\n- **Infinite Loop Guard in Recursive CTEs:** Cyclic graphs (`A -> B -> A`) can spin forever unless guarded by a depth cap (`WHERE depth < 20`) or PostgreSQL 14+'s `CYCLE id SET is_cycle USING path` clause.\n\n### Common Mistakes & Fixes\n- **Mistake:** Expecting a CTE defined with `WITH` to persist for the next semicolon-separated query. **Fix:** A CTE scope ends at the semicolon; use `CREATE TEMP TABLE` or `VIEW` if multiple statements need it.\n- **Mistake:** Forgetting `UNION ALL` (or omitting the `RECURSIVE` keyword) inside a recursive hierarchy query. **Fix:** Always write `WITH RECURSIVE tree AS (anchor UNION ALL recursive_step)`.",
      concepts: [
        {
          term: "WITH Clause (Named Logical Steps)",
          detail:
            "Defines temporary named result sets scoped to a single SQL statement. Replaces nested subquery pyramids with clean, top-down readable transformation stages.",
        },
        {
          term: "Chained Multi-Stage CTEs",
          detail:
            "Comma-separated CTE blocks (`WITH clean AS (...), metrics AS (...), ranked AS (...)`) where each block builds upon previous blocks, enabling modular analytical pipelines.",
        },
        {
          term: "CTE Inlining vs MATERIALIZED",
          detail:
            "PostgreSQL 12+ inlines single-reference CTEs by default so predicates push into base table indexes; specifying `AS MATERIALIZED` forces single-pass caching when a heavy CTE is scanned multiple times.",
        },
        {
          term: "Data-Modifying CTE (Writable WITH)",
          detail:
            "A PostgreSQL feature allowing `INSERT/UPDATE/DELETE ... RETURNING` inside a `WITH` block whose output feeds another DML statement—enabling atomic table-to-table archiving in one statement.",
        },
        {
          term: "WITH RECURSIVE (Anchor + Recursive Term)",
          detail:
            "Iteratively evaluates a base anchor query followed by repeated `UNION ALL` executions of a self-referencing step until an empty iteration terminates recursion. Solves tree, menu, and org-chart traversal.",
        },
        {
          term: "Cycle & Depth Protection",
          detail:
            "Adding a `depth + 1` counter (`WHERE depth < 15`) or tracking visited node arrays (`NOT (id = ANY(path))`) prevents infinite loops if corrupted parent-child data contains a cycle.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Chained Multi-Stage Analytics CTE
WITH active_enrollments AS (
  SELECT student_id, course_code, score, fee_paid
  FROM enrollments
  WHERE status = 'ACTIVE'
),
student_totals AS (
  SELECT
    student_id,
    COUNT(*) AS course_count,
    ROUND(AVG(score), 2) AS avg_score,
    SUM(fee_paid) AS total_spent
  FROM active_enrollments
  GROUP BY student_id
)
SELECT s.full_name, st.course_count, st.avg_score, st.total_spent
FROM students s
JOIN student_totals st ON st.student_id = s.id
WHERE st.avg_score >= 85
ORDER BY st.total_spent DESC;`,
        `-- 2. Atomic Archiving via Data-Modifying CTE (PostgreSQL)
WITH purged AS (
  DELETE FROM active_sessions
  WHERE expires_at < NOW() - INTERVAL '90 days'
  RETURNING *
)
INSERT INTO archived_sessions
SELECT * FROM purged;`,
        `-- 3. Recursive CTE Traversing Course Prerequisites / Org Hierarchy
WITH RECURSIVE org_chart AS (
  -- Base Anchor: Top-level VP / Director
  SELECT id, full_name, manager_id, 1 AS depth, ARRAY[id] AS path
  FROM employees
  WHERE manager_id IS NULL

  UNION ALL

  -- Recursive Step: Direct Reports
  SELECT e.id, e.full_name, e.manager_id, oc.depth + 1, oc.path || e.id
  FROM employees e
  JOIN org_chart oc ON e.manager_id = oc.id
  WHERE NOT (e.id = ANY(oc.path)) AND oc.depth < 10
)
SELECT depth, full_name, path FROM org_chart ORDER BY path;`,
      ],
      examples:
        "Example 1 — Comparing Each Track Against Institution Average via Two CTEs:\nWITH track_avg AS (SELECT track, AVG(gpa) AS avg_gpa FROM students GROUP BY track),\n     global_avg AS (SELECT AVG(gpa) AS overall FROM students)\nSELECT t.track, ROUND(t.avg_gpa, 2) AS track_gpa, ROUND(t.avg_gpa - g.overall, 2) AS delta\nFROM track_avg t CROSS JOIN global_avg g;\n-- Result Output: ('DataEng', 8.95, +0.32), ('FullStack', 8.40, -0.23)\n\nExample 2 — Generating a 7-Day Date Spine with Recursive CTE:\nWITH RECURSIVE days AS (SELECT DATE '2026-12-01' AS d UNION ALL SELECT (d + 1)::DATE FROM days WHERE d < DATE '2026-12-07')\nSELECT d FROM days;\n-- Result Output: 7 consecutive dates from 2026-12-01 through 2026-12-07 (handy for zero-filling missing chart days!)\n\nExample 3 — Forcing Single-Pass Materialization:\nWITH heavy_rollup AS MATERIALIZED (SELECT student_id, SUM(fee_paid) AS total FROM enrollments GROUP BY student_id)\nSELECT * FROM heavy_rollup WHERE total > 5000;\n-- Result Output: Computes rollup once cleanly before downstream joins.",
      practicalDemo:
        "1. Refactor a nested 2-level subquery into a clean two-step `WITH` CTE (`cohort_stats` -> `filtered_cohorts`).\n2. Write a `WITH RECURSIVE` date generator producing the last 14 dates and `LEFT JOIN` daily enrollments to show `0` on days with no signups.\n3. Build an `employees(id, name, manager_id)` tree and traverse it recursively with `depth` and cycle protection (`NOT (id = ANY(path))`).\n4. Test a `DELETE ... RETURNING *` CTE moving expired test rows into an archive table atomically.",
      realWorldUseCases:
        "BI engineers structure 100-line financial cohort reports as modular 4-stage `WITH` pipelines so teammates can debug each stage independently, while e-commerce storefronts use `WITH RECURSIVE` to render nested category breadcrumbs (`Electronics > Laptops > Ultrabooks`).",
      summary:
        "CTEs (`WITH`) turn convoluted nested subqueries into linear, readable multi-stage transformations, support atomic data-modifying pipelines in PostgreSQL, and power arbitrary tree/graph traversal via `WITH RECURSIVE`.",
    },

    "Constraints": {
      introduction:
        "Application validation in React or Node.js is ephemeral—a manual SQL hotfix, a Python ETL script, or a second microservice can easily bypass your TypeScript checks and inject invalid prices, duplicate emails, or orphaned child rows. **SQL Constraints** enforce invariants directly inside the storage engine so **no client, anywhere, can ever persist corrupt state**.\n\nBy combining **`PRIMARY KEY`**, **`FOREIGN KEY`** with deliberate **`ON DELETE CASCADE` / `RESTRICT`**, **`UNIQUE`**, **`CHECK`**, and **`DEFAULT`** rules, the database becomes the ultimate guardian of business invariants.",
      explanation:
        "### How It Works\nConstraints can be declared inline at the column level or at the table level (required for multi-column composite constraints and cleanly named rules):\n- **`PRIMARY KEY`:** Combines `UNIQUE` + `NOT NULL` + creates a unique B-Tree index automatically. Every table should declare one.\n- **`FOREIGN KEY` Referential Actions:** Links child rows to parent rows. On parent deletion or key change, you choose the exact policy:\n  - `ON DELETE RESTRICT` (or `NO ACTION`, default): **Blocks** deleting a parent while children exist—safest choice for invoices, orders, and audit records!\n  - `ON DELETE CASCADE`: Automatically deletes all dependent child rows when the parent is deleted—convenient for `user_sessions` or `post_likes`, dangerous on financial history.\n  - `ON DELETE SET NULL`: Nullifies the child's foreign key column when the parent disappears (e.g., setting `mentor_id = NULL` if a mentor leaves).\n- **`UNIQUE`:** Rejects duplicate non-null values. Note: in standard SQL/PostgreSQL, multiple `NULL` rows are allowed in a `UNIQUE` column (`NULL != NULL`), unless you specify `UNIQUE NULLS NOT DISTINCT` (PostgreSQL 15+).\n- **`CHECK` & `DEFAULT`:** `CHECK (score BETWEEN 0 AND 100)` validates arbitrary row-level boolean expressions (including cross-column rules like `CHECK (end_date > start_date)`!). `DEFAULT` supplies fallback values when an `INSERT` omits the column.\n\n### Key Comparison / Rules\n- **Always Name Constraints Explicitly:** Writing `CONSTRAINT chk_positive_fee CHECK (fee >= 0)` gives clear error messages in API logs instead of cryptic `table_check_1` names and makes future `ALTER TABLE DROP CONSTRAINT` trivial.\n- **`ON DELETE CASCADE` Danger:** Never attach `ON DELETE CASCADE` blindly to `users -> payments` or `customers -> orders`; deleting a test user shouldn't erase accounting history—use `RESTRICT` + soft-delete (`archived_at`) instead.\n\n### Common Mistakes & Fixes\n- **Mistake:** Expecting `CHECK (gpa >= 0)` to reject `NULL` when `NOT NULL` wasn't added—`CHECK` passes whenever its expression evaluates to `TRUE` OR `UNKNOWN` (`NULL`)! **Fix:** Always pair `CHECK` with `NOT NULL` unless `NULL` is intentionally valid.\n- **Mistake:** Creating a `FOREIGN KEY` without creating an index on the child's foreign key column—causing full table locks/scans on child tables whenever a parent row is deleted! **Fix:** PostgreSQL auto-indexes `PRIMARY KEY` and `UNIQUE`, NOT `FOREIGN KEY` columns; always run `CREATE INDEX` on FK columns.",
      concepts: [
        {
          term: "PRIMARY KEY Constraint",
          detail:
            "Enforces uniqueness and non-nullability across one or more columns while automatically building a unique B-Tree index. Serves as the authoritative row identifier referenced by Foreign Keys.",
        },
        {
          term: "FOREIGN KEY & ON DELETE RESTRICT",
          detail:
            "Guarantees every child reference points to an existing parent row, and with `RESTRICT` (or `NO ACTION`) prevents deleting any parent row that still has dependent children. Essential for preserving financial and academic history.",
        },
        {
          term: "ON DELETE CASCADE vs SET NULL",
          detail:
            "`CASCADE` automatically deletes dependent child records when a parent is removed (ideal for ephemeral child state like sessions or tags), whereas `SET NULL` preserves the child record while clearing the obsolete reference.",
        },
        {
          term: "UNIQUE & Composite UNIQUE",
          detail:
            "Prevents duplicate values on single columns (`email`) or combinations (`UNIQUE (student_id, course_code)`). By default permits multiple `NULL`s unless `NULLS NOT DISTINCT` is set in PostgreSQL 15+.",
        },
        {
          term: "CHECK Constraint & NULL Semantics",
          detail:
            "Evaluates a boolean rule on every insert and update (`CHECK (end_at > start_at)`). Remember that `CHECK` permits `NULL` inputs unless paired explicitly with `NOT NULL`.",
        },
        {
          term: "Unindexed Foreign Key Lock Risk",
          detail:
            "Unlike `PRIMARY KEY`, SQL engines do NOT automatically index child `FOREIGN KEY` columns. Missing FK indexes slow down joins and force sequential scans on child tables during parent deletions.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Comprehensive Named Table Constraints (PostgreSQL)
CREATE TABLE enrollments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
  course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
  score NUMERIC(5, 2) CHECK (score >= 0 AND score <= 100),
  fee_paid NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,

  CONSTRAINT uq_student_course UNIQUE (student_id, course_id),
  CONSTRAINT chk_non_negative_fee CHECK (fee_paid >= 0),
  CONSTRAINT chk_completion_chronology CHECK (completed_at IS NULL OR completed_at >= enrolled_at)
);
-- Always index child FK columns manually!
CREATE INDEX idx_enrollments_course_id ON enrollments(course_id);`,
        `-- 2. Adding Named Constraints to an Existing Table Safely
ALTER TABLE students
  ADD CONSTRAINT chk_valid_track CHECK (track IN ('FullStack', 'DataEng', 'Cloud'));`,
        `-- 3. Ephemeral Child Table Using ON DELETE CASCADE vs SET NULL
CREATE TABLE user_sessions (
  token TEXT PRIMARY KEY,
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE
);`,
      ],
      examples:
        "Example 1 — CHECK Constraint Blocking Chronology Bug:\nINSERT INTO enrollments (student_id, course_id, enrolled_at, completed_at) VALUES (1, 2, '2026-12-10', '2026-12-01');\n-- Result Output: ERROR: new row for relation \"enrollments\" violates check constraint \"chk_completion_chronology\"\n\nExample 2 — ON DELETE RESTRICT Protecting Academic History:\nDELETE FROM courses WHERE id = 2;\n-- Result Output: ERROR: update or delete on table \"courses\" violates foreign key constraint on table \"enrollments\"\n\nExample 3 — Composite UNIQUE Blocking Double Enrollment:\nINSERT INTO enrollments (student_id, course_id) VALUES (1, 2);\n-- Result Output: ERROR: duplicate key value violates unique constraint \"uq_student_course\"",
      practicalDemo:
        "1. Create `courses` and `enrollments` with named `PRIMARY KEY`, `FOREIGN KEY ... ON DELETE RESTRICT`, `UNIQUE (student_id, course_id)`, `CHECK (score BETWEEN 0 AND 100)`, and `DEFAULT NOW()`.\n2. Attempt to insert `score = 120`, a duplicate `(student_id, course_id)`, and delete a referenced course to observe all three rejections.\n3. Add a `sessions` table with `ON DELETE CASCADE`, delete its parent student (after clearing restricted rows), and verify the session vanished automatically.\n4. Confirm child FK indexes exist via `\\d enrollments`.",
      realWorldUseCases:
        "Production fintech, healthcare, and LMS schemas enforce multi-column `CHECK (debit >= 0 AND credit >= 0)` constraints, `UNIQUE (tenant_id, invoice_number)` guards, and `ON DELETE RESTRICT` policies so no buggy deploy or manual migration can corrupt relational integrity.",
      summary:
        "Enforce invariants inside the database with named `PRIMARY KEY`, `FOREIGN KEY` (`RESTRICT` for history, `CASCADE` for ephemeral children), `UNIQUE`, `CHECK`, and `DEFAULT` constraints—and always index child Foreign Key columns.",
    },

    "Window Functions": {
      introduction:
        "Standard `GROUP BY` collapses multiple rows into a single summary row—meaning you lose individual student identities when computing a track's average GPA. **SQL Window Functions** break free of that limitation: they perform calculations across a sliding \"window\" of related rows (`OVER (...)`) while **preserving every single input row intact**.\n\nWith `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, running `SUM() OVER (...)`, and `LAG()` / `LEAD()`, complex operations like per-category Top-N leaderboards, cumulative revenue curves, and day-over-day growth comparisons become clean, fast, single-pass SQL queries.",
      explanation:
        "### How It Works\nA window expression looks like `func() OVER (PARTITION BY col ORDER BY col2 [ROWS BETWEEN ...])`:\n- **`PARTITION BY`:** Divides rows into independent groups (similar to `GROUP BY` buckets), resetting the window calculation per partition—without collapsing rows! Omitting `PARTITION BY` treats the entire result set as one window.\n- **Ranking Functions (`ROW_NUMBER` vs `RANK` vs `DENSE_RANK`):**\n  - `ROW_NUMBER()`: Assigns strictly unique sequential integers (`1, 2, 3, 4`), breaking ties arbitrarily unless `ORDER BY` includes a unique tie-breaker.\n  - `RANK()`: Gives tied rows the same rank and **skips** subsequent numbers (`1, 2, 2, 4` — Olympic style).\n  - `DENSE_RANK()`: Gives tied rows the same rank with **no gaps** (`1, 2, 2, 3` — leaderboard style).\n- **Running Totals & Frame Clauses:** `SUM(amount) OVER (ORDER BY paid_at ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` computes cumulative sums row-by-row. Notice the subtle default trap: `ORDER BY paid_at` without `ROWS BETWEEN` defaults to `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, which lumps tied timestamps together!\n- **Offset Functions (`LAG`, `LEAD`):** Look backward (`LAG(revenue, 1)`) or forward (`LEAD`) across adjacent rows inside the partition—trivializing month-over-month delta calculations without self-joins.\n\n### Key Comparison / Rules\n- **Filtering Window Outputs:** Window functions execute **after** `WHERE`, `GROUP BY`, and `HAVING` (right before `ORDER BY`)! Therefore you **cannot** write `WHERE ROW_NUMBER() OVER (...) <= 3`—wrap the windowed query inside a CTE and filter `WHERE rn <= 3` in the outer `SELECT`.\n- **`ROWS` vs `RANGE` Frames:** Always specify `ROWS BETWEEN ...` when computing true row-by-row running totals or moving averages (`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` for a 7-day rolling average).\n\n### Common Mistakes & Fixes\n- **Mistake:** Filtering a window alias directly in `WHERE` (`WHERE rnk = 1`), triggering `window functions are not allowed in WHERE`. **Fix:** Compute the window column in a CTE (`WITH ranked AS (...)`) and filter `WHERE rnk = 1` outside.\n- **Mistake:** Computing a running total with `SUM(amt) OVER (ORDER BY day)` when multiple orders share the exact same `day`—default `RANGE` adds all same-day peers at once! **Fix:** Add `, id` to `ORDER BY` or explicitly specify `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`.",
      concepts: [
        {
          term: "OVER (PARTITION BY ... ORDER BY ...)",
          detail:
            "Defines the window frame over which an analytical function operates without collapsing rows. `PARTITION BY` resets calculations per bucket (like `track`), while `ORDER BY` establishes ordering for rankings and cumulative frames.",
        },
        {
          term: "ROW_NUMBER() vs RANK() vs DENSE_RANK()",
          detail:
            "`ROW_NUMBER` produces strictly unique `1, 2, 3, 4`; `RANK` gives ties equal rank and skips numbers (`1, 2, 2, 4`); `DENSE_RANK` gives ties equal rank without gaps (`1, 2, 2, 3`). Choose `DENSE_RANK` for Top-3 score tiers and `ROW_NUMBER` for deduplication.",
        },
        {
          term: "Aggregate Window (SUM / AVG OVER)",
          detail:
            "Attaches group totals or cohort averages directly onto individual detail rows (`gpa - AVG(gpa) OVER (PARTITION BY track)`). Eliminates clumsy self-joins against aggregated subqueries.",
        },
        {
          term: "Window Frame Clause (ROWS vs RANGE)",
          detail:
            "`ROWS BETWEEN N PRECEDING AND CURRENT ROW` counts an exact physical number of rows, whereas `RANGE` groups rows with equal `ORDER BY` values together. Specify `ROWS` explicitly for accurate rolling averages and row-level running totals.",
        },
        {
          term: "LAG() & LEAD() Peer Inspection",
          detail:
            "Reads values from previous (`LAG`) or subsequent (`LEAD`) rows within the same partition, supporting default fallback values when at boundaries. Powers period-over-period growth and session gap detection.",
        },
        {
          term: "Top-N Per Group Pattern (CTE + Window)",
          detail:
            "Because window functions cannot appear in `WHERE`, ranking inside a CTE (`ROW_NUMBER() OVER (PARTITION BY cat ORDER BY score DESC) AS rn`) and filtering `WHERE rn <= 3` outside is the canonical Top-N-per-group idiom.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Comparing ROW_NUMBER, RANK, DENSE_RANK & Cohort Delta Without Grouping
SELECT
  track,
  full_name,
  gpa,
  ROUND(gpa - AVG(gpa) OVER (PARTITION BY track), 2) AS delta_from_track_avg,
  ROW_NUMBER() OVER (PARTITION BY track ORDER BY gpa DESC, id ASC) AS row_num,
  RANK()       OVER (PARTITION BY track ORDER BY gpa DESC) AS olympic_rank,
  DENSE_RANK() OVER (PARTITION BY track ORDER BY gpa DESC) AS dense_rank
FROM students;`,
        `-- 2. Top-2 Students Per Track Using CTE + Window Filter
WITH ranked_students AS (
  SELECT
    track, full_name, gpa,
    DENSE_RANK() OVER (PARTITION BY track ORDER BY gpa DESC) AS rnk
  FROM students
)
SELECT track, full_name, gpa, rnk
FROM ranked_students
WHERE rnk <= 2
ORDER BY track, rnk;`,
        `-- 3. Cumulative Running Revenue & Day-over-Day Growth via LAG
SELECT
  metric_date,
  daily_revenue,
  SUM(daily_revenue) OVER (
    ORDER BY metric_date
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS cumulative_revenue,
  daily_revenue - LAG(daily_revenue, 1, 0) OVER (ORDER BY metric_date) AS daily_change
FROM daily_revenue_summary
ORDER BY metric_date;`,
      ],
      examples:
        "Example 1 — Tie Handling Across Ranking Functions (Scores: 98, 95, 95, 90):\n-- Result Output:\n-- 98 -> ROW_NUMBER=1, RANK=1, DENSE_RANK=1\n-- 95 -> ROW_NUMBER=2, RANK=2, DENSE_RANK=2\n-- 95 -> ROW_NUMBER=3, RANK=2, DENSE_RANK=2\n-- 90 -> ROW_NUMBER=4, RANK=4, DENSE_RANK=3\n\nExample 2 — Deduplicating Latest Record Per Email via ROW_NUMBER:\nWITH latest AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY email ORDER BY updated_at DESC) AS rn FROM raw_users)\nDELETE FROM raw_users WHERE id IN (SELECT id FROM latest WHERE rn > 1);\n-- Result Output: Keeps only the newest record per email cleanly.\n\nExample 3 — 3-Day Moving Average Using Frame Clause:\nSELECT day, sales, ROUND(AVG(sales) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS moving_avg_3d FROM daily_sales;\n-- Result Output: Smooths daily spikes across a 3-row sliding window.",
      practicalDemo:
        "1. Insert 6 students across 2 tracks with one intentional tie (`gpa = 9.5`) inside a track.\n2. Run `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` side-by-side over `(PARTITION BY track ORDER BY gpa DESC)` to inspect tie behavior.\n3. Wrap the query in a CTE and filter `WHERE dense_rnk <= 2` to extract Top-2 per track.\n4. Compute a cumulative running sum of `fee_paid` ordered by `enrolled_at` using `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` and compare with `LAG` daily deltas.",
      realWorldUseCases:
        "Financial dashboards compute cumulative YTD cashflow and 7-day moving averages via `OVER (ROWS BETWEEN ...)`, gaming & LMS leaderboards rank players per region with `DENSE_RANK`, and data deduplication jobs strip duplicate webhook rows using `ROW_NUMBER() ... WHERE rn > 1`.",
      summary:
        "Window functions (`OVER (PARTITION BY ... ORDER BY ...)`) compute rankings, cohort comparisons, running totals, and `LAG`/`LEAD` deltas without collapsing rows. Filter window outputs in an outer CTE query and specify `ROWS BETWEEN` for accurate sliding frames.",
    },

    "Advanced SQL": {
      introduction:
        "Writing syntactically valid SQL is only half the engineering challenge; ensuring queries stay under 10 milliseconds at 50 million rows—and remain consistent when hundreds of users write concurrently—requires mastery of **B-Tree indexing**, **`EXPLAIN ANALYZE` execution plan tuning**, reusable **Views**, and explicit **ACID transactions** (`BEGIN`, `COMMIT`, `ROLLBACK`, isolation levels).\n\nWhen an application suddenly slows down under production traffic, guesswork wastes hours. Knowing how to read an `EXPLAIN ANALYZE` query plan—spotting Sequential Scans, inaccurate row estimates, and expensive external disk sorts—turns performance tuning into an exact science.",
      explanation:
        "### How It Works\n- **B-Tree Indexing (Single, Composite, Partial):** PostgreSQL's default index stores sorted key pointers in balanced B-Trees (`O(log N)` lookup for `=`, `<`, `>`, `BETWEEN`, `ORDER BY`, and prefix `LIKE 'abc%'`). Just like MongoDB, a **composite index** `(tenant_id, status, created_at DESC)` serves queries on `(tenant_id)` and `(tenant_id, status)` via the **Leftmost Prefix Rule**. **Partial indexes** (`CREATE INDEX ... ON orders(created_at) WHERE status = 'PENDING'`) dramatically cut index size by indexing only active rows.\n- **`EXPLAIN (ANALYZE, BUFFERS)` Tuning:** `EXPLAIN` alone only shows the planner's *estimate*; `EXPLAIN ANALYZE` **actually runs the query** and prints real `actual time`, `rows`, `Loops`, and `Buffers: shared hit/read`. Compare `Seq Scan` vs `Index Scan` / `Index Only Scan` / `Bitmap Heap Scan`, and watch for wild discrepancies between estimated and actual rows (fixed by running `ANALYZE table`).\n- **Views & Materialized Views:** A standard **`VIEW`** is a saved virtual `SELECT` query (simplifies complex joins and enforces column-level access control without duplicating data). A **`MATERIALIZED VIEW`** persists the snapshot on disk for instant dashboard reads and refreshes via `REFRESH MATERIALIZED VIEW CONCURRENTLY`.\n- **Transactions (`BEGIN / COMMIT / ROLLBACK / SAVEPOINT`):** Groups multi-statement writes into an atomic unit. If a constraint fails or business logic detects insufficient balance, `ROLLBACK` undoes every prior statement cleanly. For concurrent counters/transfers, `SELECT ... FOR UPDATE` locks target rows pessimistically to prevent lost updates.\n\n### Key Comparison / Rules\n- **Production Index Creation (`CONCURRENTLY`):** Standard `CREATE INDEX` locks table writes until finished! In production PostgreSQL, always run `CREATE INDEX CONCURRENTLY idx_name ON big_table(col)` so live inserts/updates never stall.\n- **`EXPLAIN ANALYZE` Side-Effect Warning:** Because `EXPLAIN ANALYZE` *executes* the query, wrap `DELETE` or `UPDATE` diagnostics inside `BEGIN; EXPLAIN ANALYZE DELETE ...; ROLLBACK;` so test benchmarks don't mutate real rows!\n\n### Common Mistakes & Fixes\n- **Mistake:** Putting a function on an indexed column (`WHERE EXTRACT(YEAR FROM created_at) = 2026`), forcing a `Seq Scan`. **Fix:** Rewrite as a range predicate (`created_at >= '2026-01-01' AND created_at < '2027-01-01'`) or build an expression index.\n- **Mistake:** Performing `SELECT balance` -> check in Node.js -> `UPDATE balance` across concurrent requests without `BEGIN ... SELECT ... FOR UPDATE ... COMMIT`, causing double-spending race conditions. **Fix:** Wrap inside an explicit transaction with `FOR UPDATE` row locking (or atomic `WHERE balance >= amt`).",
      concepts: [
        {
          term: "B-Tree Index & Leftmost Prefix Rule",
          detail:
            "Balanced search tree supporting O(log N) equality, range, and sorted scans. A composite index on `(a, b, c)` accelerates filters on `(a)`, `(a, b)`, and `(a, b, c)`, but cannot be used efficiently if leading column `a` is absent.",
        },
        {
          term: "Partial & Concurrent Indexes",
          detail:
            "`WHERE predicate` creates a partial index storing only hot subsets (e.g., `WHERE deleted_at IS NULL`). Adding `CONCURRENTLY` builds indexes online without blocking live `INSERT`/`UPDATE`/`DELETE` traffic.",
        },
        {
          term: "EXPLAIN (ANALYZE, BUFFERS)",
          detail:
            "Executes a query and prints the physical operator tree (`Seq Scan`, `Index Only Scan`, `Hash Join`), actual millisecond timings, row counts, and buffer cache hits vs disk reads. Essential for diagnosing slow production SQL.",
        },
        {
          term: "Standard View vs Materialized View",
          detail:
            "A View is a reusable named query evaluated dynamically on every read; a Materialized View caches computed rows physically on disk for sub-millisecond reads until refreshed via `REFRESH MATERIALIZED VIEW`.",
        },
        {
          term: "Explicit Transactions (BEGIN / COMMIT / ROLLBACK)",
          detail:
            "Demarcates an atomic ACID boundary across multiple SQL statements. Any unhandled error puts a PostgreSQL transaction into an aborted state requiring `ROLLBACK` before issuing new commands.",
        },
        {
          term: "Row-Level Locking (SELECT ... FOR UPDATE)",
          detail:
            "Acquires an exclusive row lock on selected rows inside a transaction so concurrent writers wait until `COMMIT` or `ROLLBACK`. Prevents race conditions and double-spends in wallet transfers and seat bookings.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Online Composite & Partial Indexing + EXPLAIN ANALYZE
CREATE INDEX CONCURRENTLY idx_enrollments_active_score
  ON enrollments (course_id, score DESC)
  WHERE status = 'ACTIVE';

EXPLAIN (ANALYZE, BUFFERS)
SELECT student_id, score
FROM enrollments
WHERE course_id = 4 AND status = 'ACTIVE'
ORDER BY score DESC
LIMIT 10;`,
        `-- 2. Reusable View & Cached Materialized View
CREATE OR REPLACE VIEW v_student_directory AS
SELECT id, full_name, track, enrolled_at
FROM students
WHERE status = 'ACTIVE'; -- Hides sensitive columns like email/phone!

CREATE MATERIALIZED VIEW mv_course_revenue AS
SELECT course_id, COUNT(*) AS enrollments, SUM(fee_paid) AS revenue
FROM enrollments
GROUP BY course_id;
-- Refresh without blocking reads (requires a UNIQUE index on mv_course_revenue.course_id):
-- REFRESH MATERIALIZED VIEW CONCURRENTLY mv_course_revenue;`,
        `-- 3. Concurrent-Safe Wallet Transfer Inside ACID Transaction
BEGIN;
  SELECT balance FROM wallets WHERE id = 101 FOR UPDATE; -- Locks row 101
  UPDATE wallets SET balance = balance - 500.00 WHERE id = 101 AND balance >= 500.00;
  UPDATE wallets SET balance = balance + 500.00 WHERE id = 202;
COMMIT;`,
      ],
      examples:
        "Example 1 — Reading EXPLAIN ANALYZE Output (Seq Scan -> Index Only Scan):\n-- Before index: Seq Scan on enrollments (actual time=0.02..41.80 rows=12 loops=1)\n-- After composite index: Index Only Scan using idx_enrollments_active_score (actual time=0.03..0.09 rows=12 loops=1) | Heap Fetches: 0\n\nExample 2 — Rolling Back a Failed Transaction Cleanly:\nBEGIN;\n  UPDATE wallets SET balance = balance - 999999 WHERE id = 101;\n  -- Violates CHECK (balance >= 0) -> ERROR!\nROLLBACK;\n-- Result Output: ROLLBACK (all prior statements in the transaction cleanly reverted)\n\nExample 3 — Updating Table Planner Statistics After Bulk Load:\nANALYZE enrollments;\n-- Result Output: ANALYZE (refreshes column histograms so query planner picks optimal joins)",
      practicalDemo:
        "1. Generate 20,000 synthetic rows in an `events(id, user_id, kind, created_at)` table using `INSERT INTO events SELECT ... FROM generate_series(1, 20000)`.\n2. Run `EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM events WHERE user_id = 42 AND kind = 'LOGIN' ORDER BY created_at DESC LIMIT 5;` and record `Seq Scan` timing.\n3. Create `CREATE INDEX idx_events_user_kind_ts ON events(user_id, kind, created_at DESC);` and re-run `EXPLAIN ANALYZE` to observe the massive speedup.\n4. Practice `BEGIN; ... SAVEPOINT sp1; ... ROLLBACK TO sp1; ... COMMIT;` in `psql`.",
      realWorldUseCases:
        "High-scale SaaS apps wrap financial balance transfers in `BEGIN ... FOR UPDATE ... COMMIT`, expose sanitized reporting slices via Views to analytics teams, cache heavy multi-million-row executive KPIs in `MATERIALIZED VIEW`s refreshed every 15 minutes, and diagnose regressions using `EXPLAIN (ANALYZE, BUFFERS)`.",
      summary:
        "Accelerate queries with composite and partial B-Tree indexes built `CONCURRENTLY`, validate physical plans via `EXPLAIN (ANALYZE, BUFFERS)`, encapsulate abstractions in Views, and guard multi-step writes inside explicit `BEGIN/COMMIT/ROLLBACK` transactions.",
    },

    "Mini Project: Student Database Management": {
      introduction:
        "In this final SQL capstone, you will synthesize everything from data types, 3NF normalization, and strict constraints to joins, CTEs, window functions, and indexing into a production-ready **Student Database Management System** (`vinix_registrar`).\n\nRather than building toy unconstrained tables, you will model a three-table 3NF academic schema—`students`, `courses`, and `enrollments`—protected by `NUMERIC` monetary precision, `ON DELETE RESTRICT` referential integrity, composite uniqueness, and indexed Foreign Keys, then power live registrar reports and a per-course Window Function leaderboard.",
      explanation:
        "### How It Works\nThe schema separates independent entities cleanly in Third Normal Form:\n- **`students` Table:** Stores student identity (`id`, `full_name`, `email`, `track`, `enrolled_at`), guarded by a `UNIQUE` email constraint and a `CHECK` enum on `track`.\n- **`courses` Table:** Stores catalog offerings (`id`, `code`, `title`, `tuition_fee NUMERIC(10, 2)`), guarded by `UNIQUE (code)` and non-negative tuition checks.\n- **`enrollments` Junction Table:** Resolves the M:N relationship (`student_id`, `course_id`, `fee_paid`, `score`, `status`, `enrolled_at`). Enforces `UNIQUE (student_id, course_id)` to prevent duplicate enrollments, `ON DELETE RESTRICT` to protect financial/academic history, `CHECK (score BETWEEN 0 AND 100)`, and dedicated B-Tree indexes on foreign keys and leaderboard sorting.\n- **Reporting & Leaderboard Layer:** Uses `LEFT JOIN` + `GROUP BY` + `FILTER (WHERE ...)` for course revenue summaries, Anti-Joins (`NOT EXISTS`) to surface un-enrolled students needing onboarding outreach, and a CTE + `DENSE_RANK() OVER (PARTITION BY course_id ORDER BY score DESC)` leaderboard.\n\n### Key Comparison / Rules\n- **Snapshotting `fee_paid` on `enrollments`:** `courses.tuition_fee` holds the *current* catalog price, while `enrollments.fee_paid` snapshots what the student actually paid at registration time—combining clean 3NF structure with immutable financial auditing!\n\n### Common Mistakes & Fixes\n- **Mistake:** Calculating total revenue from `SUM(c.tuition_fee)` instead of `SUM(e.fee_paid)`—if tuition prices change next semester, historical revenue reports rewrite the past! **Fix:** Always sum `e.fee_paid` from `enrollments`.\n- **Mistake:** Forgetting `CREATE INDEX` on `enrollments(course_id)`, slowing course-level joins and roster lookups. **Fix:** Index both `(student_id, course_id)` (via `UNIQUE`) and `(course_id, score DESC)` explicitly.",
      concepts: [
        {
          term: "3NF Three-Table Academic Schema",
          detail:
            "Separates `students`, `courses`, and the `enrollments` junction table so student metadata, course catalog fields, and registration facts each live in exactly one authoritative place without anomalies.",
        },
        {
          term: "Constrained Referential Integrity",
          detail:
            "Pairs `ON DELETE RESTRICT` Foreign Keys with `UNIQUE (student_id, course_id)` and `CHECK (score BETWEEN 0 AND 100)`. Rejects invalid grades, duplicate registrations, and accidental deletions at the engine level.",
        },
        {
          term: "Immutable Fee Snapshot",
          detail:
            "Persists `fee_paid NUMERIC(10, 2)` inside `enrollments` at signup time rather than computing revenue from mutable `courses.tuition_fee`. Guarantees financial reports remain historically exact.",
        },
        {
          term: "Course Revenue & Pass-Rate Report",
          detail:
            "Combines `LEFT JOIN`, `COALESCE`, and `COUNT(*) FILTER (WHERE ...)` so even brand-new courses with zero enrollments appear cleanly with `0` revenue and `0` headcount.",
        },
        {
          term: "Onboarding Outreach Anti-Join",
          detail:
            "Uses `NOT EXISTS` to isolate active students who have not yet registered for any course—powering automated registrar reminder workflows.",
        },
        {
          term: "Windowed Course Leaderboard",
          detail:
            "Wraps `DENSE_RANK() OVER (PARTITION BY c.code ORDER BY e.score DESC)` inside a CTE to return Top-3 performers per course in a single indexed pass.",
        },
      ],
      syntaxBlocks: [
        `-- 1. Complete 3-Table Constrained DDL Schema
CREATE TABLE students (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  email TEXT UNIQUE NOT NULL,
  track TEXT NOT NULL CHECK (track IN ('FullStack', 'DataEng', 'Cloud')),
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE courses (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code VARCHAR(20) UNIQUE NOT NULL,
  title TEXT NOT NULL,
  tuition_fee NUMERIC(10, 2) NOT NULL CHECK (tuition_fee >= 0)
);

CREATE TABLE enrollments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE RESTRICT,
  course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE RESTRICT,
  fee_paid NUMERIC(10, 2) NOT NULL CHECK (fee_paid >= 0),
  score NUMERIC(5, 2) CHECK (score >= 0 AND score <= 100),
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'COMPLETED', 'DROPPED')),
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_student_course UNIQUE (student_id, course_id)
);
CREATE INDEX idx_enrollments_course_score ON enrollments (course_id, score DESC NULLS LAST);`,
        `-- 2. Course Revenue, Enrollment Count & Completion Rate Report
SELECT
  c.code,
  c.title,
  COUNT(e.id) AS total_enrolled,
  COUNT(e.id) FILTER (WHERE e.status = 'COMPLETED') AS completed_count,
  COALESCE(SUM(e.fee_paid) FILTER (WHERE e.status != 'DROPPED'), 0.00) AS net_revenue,
  ROUND(AVG(e.score), 2) AS avg_score
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id
GROUP BY c.id, c.code, c.title
ORDER BY net_revenue DESC;`,
        `-- 3. Per-Course Top-3 Window Leaderboard & Un-enrolled Student Audit
WITH course_ranks AS (
  SELECT
    c.code AS course_code,
    s.full_name,
    e.score,
    DENSE_RANK() OVER (PARTITION BY c.id ORDER BY e.score DESC) AS course_rank
  FROM enrollments e
  JOIN students s ON s.id = e.student_id
  JOIN courses c  ON c.id = e.course_id
  WHERE e.score IS NOT NULL
)
SELECT course_code, course_rank, full_name, score
FROM course_ranks
WHERE course_rank <= 3
ORDER BY course_code, course_rank;`,
      ],
      examples:
        "Example 1 — Idempotent Enrollment Registration with ON CONFLICT:\nINSERT INTO enrollments (student_id, course_id, fee_paid, status)\nVALUES (1, 2, 4999.00, 'ACTIVE')\nON CONFLICT (student_id, course_id) DO NOTHING RETURNING id;\n-- Result Output: Inserts once cleanly; duplicate retries return 0 rows instead of crashing.\n\nExample 2 — Course Revenue Summary Output:\n-- Result Output:\n-- ('SQL-101', 'Relational SQL Mastery', 14, 9, 69986.00, 88.50)\n-- ('CLD-201', 'Kubernetes Ops', 0, 0, 0.00, NULL)  <-- preserved cleanly by LEFT JOIN + COALESCE!\n\nExample 3 — Finding Students With Zero Enrollments via NOT EXISTS:\nSELECT id, full_name, email FROM students s WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.student_id = s.id);\n-- Result Output: Lists newly onboarded students who haven't picked a course yet.",
      practicalDemo:
        "1. Execute the 3-table DDL schema inside a fresh PostgreSQL `vinix_registrar` database and verify indexes via `\\d+ enrollments`.\n2. Seed 5 students, 3 courses (leaving 1 course empty), and 8 enrollments using `INSERT ... ON CONFLICT DO NOTHING`.\n3. Run the `LEFT JOIN` Course Revenue & Completion report and confirm the empty course shows `0.00` net revenue rather than disappearing or returning `NULL`.\n4. Run the CTE + `DENSE_RANK()` Top-3 Leaderboard and inspect its query plan with `EXPLAIN ANALYZE`.",
      realWorldUseCases:
        "Universities, coding bootcamps, and enterprise L&D platforms run on this exact 3-table constrained relational core—pairing `ON DELETE RESTRICT` and `NUMERIC` snapshots for audit compliance with `FILTER` aggregates and `DENSE_RANK()` window queries for real-time academic dashboards.",
      summary:
        "A 3-table 3NF schema (`students`, `courses`, `enrollments`) enforced with `CHECK`, `UNIQUE`, and `ON DELETE RESTRICT` constraints—paired with `LEFT JOIN` revenue summaries, `NOT EXISTS` audits, and `DENSE_RANK()` window leaderboards—delivers rock-solid relational integrity and expressive analytics.",
    },
  },
};
