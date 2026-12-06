import type { RichTopicContent } from "./web-frontend";

export interface ExpandJavaModule {
  title: string;
  description: string;
  topics: { title: string; subtopics: string }[];
}

export const EXPAND_JAVA_MODULES: ExpandJavaModule[] = [
  {
    title: "Module 1: JVM Core, Fundamentals, Control Flow, Strings & Arrays",
    description:
      "JVM/JRE/JDK internals, Maven/Gradle setup, primitives & wrappers, BigDecimal precision, formatted I/O, bitwise operators, modern switch & loops, String pool/regex, and 1D/2D arrays.",
    topics: [
      {
        title: "Introduction",
        subtopics: "JDK/JRE/JVM Architecture, Bytecode WORA, JIT Compiler & Automatic Garbage Collection",
      },
      {
        title: "JVM, JRE, and JDK Internals",
        subtopics: "ClassLoader Delegation, Bytecode Verification, Stack vs Heap, Metaspace & JIT Tiered Compilation",
      },
      {
        title: "Environment",
        subtopics: "LTS JDK 17/21, JAVA_HOME, Package Naming, Maven/Gradle Builds & JAR Packaging",
      },
      {
        title: "Command-Line Arguments and JShell",
        subtopics: "String[] args Parsing, Exit Codes System.exit(), Environment Variables & Interactive JShell REPL",
      },
      {
        title: "Fundamentals",
        subtopics: "8 Primitives, BigDecimal Money, Type Casting, String .equals() vs ==, Scanner",
      },
      {
        title: "Primitives, Wrapper Classes, and Autoboxing",
        subtopics: "Integer/Double/Boolean Wrappers, Autoboxing/Unboxing NPEs, Integer Cache (-128..127) & Parsing",
      },
      {
        title: "BigInteger and BigDecimal Precision",
        subtopics: "Arbitrary-Precision Factorials, IEEE-754 Floating-Point Pitfalls, Scale & RoundingMode.HALF_UP",
      },
      {
        title: "Scanner, Console, and Formatted I/O",
        subtopics: "BufferedReader vs Scanner, printf Format Specifiers, Locale NumberFormat & Input Validation",
      },
      {
        title: "Operators, Precedence, and Type Promotion",
        subtopics: "Arithmetic/Relational/Logical Short-Circuiting, Unary ++/--, Binary Numeric Promotion & Ternary",
      },
      {
        title: "Bitwise and Bit-Shift Operators",
        subtopics: "AND/OR/XOR/NOT Masks, Signed >> vs Unsigned >>> Shift, Bit Flags & Power-of-Two Tricks",
      },
      {
        title: "Control Statements",
        subtopics: "Guard Clauses, Java 14+ Arrow switch Expressions, for, while, do-while, for-each",
      },
      {
        title: "Modern Switch Expressions and Pattern Matching",
        subtopics: "Arrow Cases ->, yield Values, Exhaustiveness, Java 21 Type Patterns & Guarded when Clauses",
      },
      {
        title: "Loop Patterns, Labels, and Flow Control",
        subtopics: "Nested Loops, Labeled break/continue, Sentinel Loops, Off-by-One Guards & Infinite Loop Prevention",
      },
      {
        title: "Strings and StringBuilder",
        subtopics: "String Pool Immutability, substring/split/format, StringBuilder in Loops",
      },
      {
        title: "String Pool, intern(), and Encoding",
        subtopics: "JVM StringTable Interning, Compact Strings (Java 9+), UTF-8/UTF-16 Code Points & Text Blocks",
      },
      {
        title: "Regular Expressions with Pattern and Matcher",
        subtopics: "Compiled Pattern Reuse, Matcher find() vs matches(), Capturing Groups, Lookarounds & replaceAll",
      },
      {
        title: "Arrays",
        subtopics: "Fixed Contiguous Allocation, Bounds Checks, 2D Matrices, java.util.Arrays Utilities",
      },
      {
        title: "Multidimensional and Jagged Arrays",
        subtopics: "2D Row-Major Matrices, Asymmetric Jagged Arrays, Diagonal Traversals & Deep Copy Semantics",
      },
      {
        title: "java.util.Arrays Utility Deep Dive",
        subtopics: "Arrays.sort vs parallelSort, binarySearch Prerequisites, copyOf/copyOfRange, equals/deepEquals & mismatch",
      },
      {
        title: "Math Class, Randomness, and Debugging Basics",
        subtopics: "Math.abs/pow/floorMod, ThreadLocalRandom vs SecureRandom, Assertions & Stack Trace Reading",
      },
    ],
  },
  {
    title: "Module 2: Methods, Full OOP Architecture, Type System & Exception Safety",
    description:
      "Overloading/varargs, pass-by-value semantics, recursion, encapsulation, initialization order, immutability, polymorphism, Object contracts, SOLID, sealed classes, enums, and exception hierarchies.",
    topics: [
      {
        title: "Methods",
        subtopics: "Overloading Rules, Strict Pass-by-Value References, Varargs int..., Base-Case Recursion",
      },
      {
        title: "Method Overloading and Varargs Internals",
        subtopics: "Compile-Time Overload Resolution, Widening vs Boxing Priority, Varargs T... Heap Pollution & Ambiguity",
      },
      {
        title: "Pass-by-Value and Object Reference Semantics",
        subtopics: "Stack Copy of Primitives vs Heap Reference Copies, Mutating Objects vs Reassigning References",
      },
      {
        title: "Recursion, Stack Frames, and Memoization",
        subtopics: "Call Stack Overflow Risks, Tail vs Linear Recursion, Memoization Maps & Iterative Conversion",
      },
      {
        title: "OOP",
        subtopics: "Private Encapsulation, Getters/Setters, Domain Invariants, Package/Access Modifiers",
      },
      {
        title: "Access Modifiers and Package Encapsulation",
        subtopics: "public/protected/package-private/private Visibility Matrix, Defensive Copies & Law of Demeter",
      },
      {
        title: "Constructors, Static and Final",
        subtopics: "Constructor Chaining this(), Static Shared Counters, Final Immutability Rules",
      },
      {
        title: "this, super, and Initialization Order",
        subtopics: "Static Initializers vs Instance Blocks, Constructor Chaining Rules & Field Shadowing Resolution",
      },
      {
        title: "Immutable Objects and Defensive Copying",
        subtopics: "final Classes & Fields, No-Setter Design, Unmodifiable Collections & Date/List Defensive Copies",
      },
      {
        title: "Inheritance",
        subtopics: "extends & super(), @Override Compiler Safety, Dynamic Dispatch & Composition",
      },
      {
        title: "Method Overriding, Polymorphism, and Covariant Returns",
        subtopics: "Dynamic Dispatch VTables, Covariant Return Types, Hiding static Methods & Liskov Substitution",
      },
      {
        title: "Object Class Contract: equals, hashCode, and toString",
        subtopics: "Reflexive/Symmetric/Transitive equals(), hashCode Consistency, Objects.hash & Readable toString()",
      },
      {
        title: "Composition vs Inheritance and SOLID Principles",
        subtopics: "Fragile Base Class Problem, Favoring Composition, SRP/OCP/LSP/ISP/DIP in Java Services",
      },
      {
        title: "Abstraction",
        subtopics: "Abstract Classes vs Multi-Implement Interfaces, default Methods, @FunctionalInterface",
      },
      {
        title: "Sealed Classes, Interfaces, and Exhaustive Hierarchies",
        subtopics: "Java 17 sealed/permits, final/non-sealed Subtypes, Domain ADTs & Exhaustive switch Matching",
      },
      {
        title: "Nested, Inner, Local, and Anonymous Classes",
        subtopics: "static Nested vs Non-Static Inner Enclosing Reference, Memory Leak Risks & Anonymous Classes",
      },
      {
        title: "Enums with Fields, Constructors, and Methods",
        subtopics: "Type-Safe Enum Constants, Private Constructors, Abstract Constant Methods, EnumSet & EnumMap",
      },
      {
        title: "Exception Handling",
        subtopics: "Checked vs Unchecked Exceptions, try-with-resources AutoCloseable, Custom Exceptions",
      },
      {
        title: "try-with-resources, Suppressed Exceptions, and Custom Hierarchies",
        subtopics: "AutoCloseable Contract, Reverse Close Order, getSuppressed(), Exception Chaining & Domain Errors",
      },
      {
        title: "Assertions, Preconditions, and Defensive Programming",
        subtopics: "Objects.requireNonNull, IllegalArgumentException vs IllegalStateException, assert Flag & Fail-Fast APIs",
      },
    ],
  },
  {
    title: "Module 3: Generics, Collections, Modern I/O, Streams, Concurrency & Capstone",
    description:
      "Wildcards/type erasure, deep Collections internals, Optional, Streams & Collectors, java.time, NIO.2, multithreading/locks/Virtual Threads, reflection, JUnit 5, and Banking System capstone.",
    topics: [
      {
        title: "Generics and Records",
        subtopics: "Generic Classes/Methods <T>, Wildcards, Java 17 Immutable record DTOs",
      },
      {
        title: "Generic Bounds, Wildcards, and Type Erasure",
        subtopics: "PECS (? extends / ? super), Multiple Bounds <T extends A & B>, Bridge Methods & Reifiable Types",
      },
      {
        title: "Collections",
        subtopics: "ArrayList vs LinkedList, HashSet/TreeSet, HashMap getOrDefault, equals/hashCode Contract",
      },
      {
        title: "ArrayList, LinkedList, and CopyOnWriteArrayList Internals",
        subtopics: "Dynamic Array Resizing 1.5x, RandomAccess vs Doubly-Linked Nodes, Fail-Fast Iterators & COW",
      },
      {
        title: "HashMap, LinkedHashMap, and TreeMap Internals",
        subtopics: "Bucket Arrays, Java 8 Red-Black Treeification, Load Factor 0.75, LRU Cache & NavigableMap",
      },
      {
        title: "HashSet, TreeSet, Comparable, and Comparator",
        subtopics: "Natural Ordering compareTo(), Comparator.comparing().thenComparing(), Null-Safe Comparators & TreeSet",
      },
      {
        title: "Queue, Deque, ArrayDeque, and PriorityQueue",
        subtopics: "FIFO Queues vs Stack Replacement ArrayDeque, Binary Heap PriorityQueue & Top-K Algorithms",
      },
      {
        title: "Optional and Null-Safe API Design",
        subtopics: "Optional.ofNullable, map/flatMap/orElseGet vs orElse, Avoiding Optional Fields & Stream Integration",
      },
      {
        title: "Streams and Lambda Expressions",
        subtopics: "Method References, filter/map/sorted Pipelines, Collectors.groupingBy, Optional<T>",
      },
      {
        title: "Collectors: groupingBy, partitioningBy, and Downstream Reducers",
        subtopics: "Multi-Level Grouping, mapping/counting/summingInt, toMap Merge Functions & teeing Collector",
      },
      {
        title: "Modern Date-Time API (java.time)",
        subtopics: "Instant, LocalDate/LocalDateTime, ZonedDateTime, Duration vs Period, DateTimeFormatter & Clock Testing",
      },
      {
        title: "File I/O and Serialization",
        subtopics: "java.nio.file Files & Path, BufferedReader/Writer with try-with-resources",
      },
      {
        title: "NIO.2 Path, Files, Directory Walking, and WatchService",
        subtopics: "Path Resolution, Files.walk/find Stream Safety, Atomic Moves, Temp Files & Charset UTF-8",
      },
      {
        title: "Threads, Runnable, and Memory Visibility",
        subtopics: "Thread Lifecycle, Race Conditions, synchronized Monitors, volatile Happens-Before & Deadlock Prevention",
      },
      {
        title: "ExecutorService, Thread Pools, and CompletableFuture",
        subtopics: "Fixed/Cached Pools, Callable/Future, CompletableFuture Async Pipelines, allOf & Graceful Shutdown",
      },
      {
        title: "Concurrent Collections, Locks, and Virtual Threads",
        subtopics: "ConcurrentHashMap Atomic Ops, ReentrantLock, AtomicInteger CAS & Java 21 Project Loom Virtual Threads",
      },
      {
        title: "Annotations, Reflection, and Dynamic Proxies",
        subtopics: "@Retention/@Target Meta-Annotations, Class.forName, Method Invocation & How Spring/JUnit Work",
      },
      {
        title: "JUnit 5 Testing, Assertions, and Mockito Basics",
        subtopics: "@Test/@BeforeEach/@ParameterizedTest, assertThrows/assertAll, AAA Pattern & Mocking Dependencies",
      },
      {
        title: "Advanced Java",
        subtopics: "ExecutorService Thread Pools, CompletableFuture, Virtual Threads & JUnit Basics",
      },
      {
        title: "Mini Project: Banking Management System",
        subtopics: "Account Hierarchy, HashMap Ledger, Custom Exceptions & Atomic Transfers",
      },
    ],
  },
];

export const EXPAND_JAVA_CONTENT: Record<string, RichTopicContent> = {
  "JVM, JRE, and JDK Internals": {
    introduction:
      "Understanding what actually happens inside the Java Virtual Machine (JVM) separates developers who guess at performance and memory errors from engineers who diagnose them effortlessly. When `java com.vinix.App` launches, a coordinated pipeline of **ClassLoaders**, a **Bytecode Verifier**, **Runtime Data Areas** (Stack, Heap, Metaspace), and the **HotSpot Execution Engine** transforms static `.class` files into adaptive native machine code.\n\nWhether you are debugging a `ClassNotFoundException`, tuning Garbage Collection (G1GC/ZGC) pause times, or profiling a `StackOverflowError` vs `OutOfMemoryError`, knowing how the JVM allocates frames, loads classes on demand, and compiles hot loops gives you total command over production Java services.",
    explanation:
      "### How It Works\nThe JVM splits execution into three subsystems: **Class Loading**, **Runtime Data Areas**, and the **Execution Engine**.\n\n- **ClassLoader Delegation Hierarchy:** Classes load lazily on first use through three built-in loaders using the **Parent Delegation Model**: `Bootstrap` (`java.base` core classes), `Platform` (JDK extension modules), and `Application` (your `-cp` classes and Maven dependencies). A child loader always delegates upward first so nobody can spoof `java.lang.String`.\n- **Runtime Memory Regions:** Every thread gets a private **JVM Stack** storing method **Stack Frames** (local primitive variables, object references, operand stack). All threads share the **Heap** (objects and arrays reclaimed by GC) and **Metaspace** (native OS memory holding class metadata, static fields, and constant pools since Java 8, replacing PermGen).\n- **Tiered Compilation (Interpreter + C1/C2 JIT):** The JVM starts interpreting bytecode immediately for fast startup, counts method invocations and loop back-edges, compiles warm code with **C1** (quick optimizations), and compiles hot code with **C2** (aggressive inlining, escape analysis, dead-code elimination).\n\n### Key Comparison / Rules\n- **JVM Stack vs Heap:** Stack memory is thread-private, LIFO, and tiny (`-Xss`, ~1 MB default); overflowing it throws `StackOverflowError`. Heap memory is shared across threads (`-Xms`/`-Xmx`); exhausting it throws `OutOfMemoryError: Java heap space`.\n- **JDK vs JRE (Java 11+):** Since Java 11, Oracle/OpenJDK stopped shipping a standalone JRE download—you create minimal custom runtimes per app using `jlink`.\n- **Metaspace vs Legacy PermGen:** Metaspace grows dynamically in native memory (bounded optionally via `-XX:MaxMetaspaceSize`), eliminating classic Java 7 PermGen crashes during normal deployments.\n\n### Common Mistakes & Fixes\n- **Conflating `ClassNotFoundException` and `NoClassDefFoundError`:** `ClassNotFoundException` occurs when reflective loading (`Class.forName`) cannot find a class on the classpath; `NoClassDefFoundError` occurs when a class compiled fine but is missing at runtime (or failed its static initializer). Fix: Verify runtime `-cp` and check earlier `ExceptionInInitializerError` logs.\n- **Microbenchmarking Cold JVM Code:** Measuring timing on the first loop iteration benchmarks the interpreter and class loading, not steady-state JIT performance. Fix: Warm up methods or use JMH (Java Microbenchmark Harness).",
    concepts: [
      {
        term: "Parent Delegation Model",
        detail: "Each ClassLoader asks its parent loader to resolve a class before searching its own classpath. This prevents malicious or accidental replacement of core `java.lang.*` classes by third-party JARs.",
      },
      {
        term: "JVM Stack Frames",
        detail: "Each thread owns a private call stack where every method call pushes a frame containing local variables and an operand stack. When a method returns or throws, its frame pops immediately without waiting for Garbage Collection.",
      },
      {
        term: "Managed Heap & Generations",
        detail: "All class instances and arrays live on the shared Heap, typically partitioned into Young (Eden + Survivor) and Old regions because most objects die young. Collectors like G1GC and ZGC reclaim dead objects automatically.",
      },
      {
        term: "Metaspace",
        detail: "Introduced in Java 8 to replace fixed-size PermGen, Metaspace stores loaded class definitions, method bytecode, and runtime constant pools in native memory. Class metadata is unloaded only when its defining ClassLoader becomes unreachable.",
      },
      {
        term: "Tiered JIT Compilation",
        detail: "HotSpot combines an interpreter for fast startup with C1 (client) and C2 (server) optimizing compilers. Using runtime profile data, C2 performs devirtualization, method inlining, and scalar replacement via escape analysis.",
      },
      {
        term: "jlink Custom Runtime",
        detail: "Leveraging the Java Platform Module System (`java.base`, `java.sql`), `jlink` bundles only the JDK modules your application actually requires into a stripped-down runtime image for containers.",
      },
    ],
    syntaxBlocks: [
      `// 1. Inspecting ClassLoaders and JVM memory regions at runtime
import java.lang.management.ManagementFactory;
import java.lang.management.MemoryMXBean;

public class JvmInternalsDemo {
    public static void main(String[] args) {
        System.out.println("App ClassLoader: " + JvmInternalsDemo.class.getClassLoader());
        System.out.println("Platform Loader: " + JvmInternalsDemo.class.getClassLoader().getParent());
        System.out.println("String Loader:   " + String.class.getClassLoader()); // null = Bootstrap

        MemoryMXBean mem = ManagementFactory.getMemoryMXBean();
        System.out.println("Heap Usage:    " + mem.getHeapMemoryUsage());
        System.out.println("NonHeap Usage: " + mem.getNonHeapMemoryUsage());
    }
}`,
      `// 2. Inspecting bytecode & JIT flags from the CLI
// Disassemble class bytecode + constant pool:
//   javap -v -p JvmInternalsDemo
//
// Run with explicit Heap & Stack bounds and GC logging:
//   java -Xms256m -Xmx512m -Xss512k -Xlog:gc* JvmInternalsDemo
//
// Build a minimal JDK 21 runtime image with jlink:
//   jlink --add-modules java.base,java.logging --output custom-jre --strip-debug --compress=2`,
    ],
    examples:
      "Example 1 — Checking ClassLoader Hierarchy:\nSystem.out.println(String.class.getClassLoader());\nSystem.out.println(java.sql.Driver.class.getClassLoader());\n// Output: null (Bootstrap) and jdk.internal.loader.ClassLoaders$PlatformClassLoader\n\nExample 2 — Observing Heap Flags:\n// java -Xmx64m -XX:+PrintFlagsFinal -version | findstr MaxHeapSize\n// Output: size_t MaxHeapSize = 67108864\n\nExample 3 — Reading Bytecode with javap -c:\n// 0: bipush 10   1: istore_1   2: iload_1   3: ireturn\n// Output: Stack-based JVM instructions operating on local variable slots",
    practicalDemo:
      "1. Run `JvmInternalsDemo` and confirm `String.class.getClassLoader()` prints `null` (Bootstrap loader implemented in native C++).\n2. Inspect constant pool and stack instructions of a compiled class using `javap -v YourClass`.\n3. Trigger a `StackOverflowError` intentionally with an unbounded recursive method, then adjust `-Xss256k` vs `-Xss2m` to observe stack capacity changes.",
    realWorldUseCases:
      "Plugin architectures (OSGi, Tomcat webapps, Minecraft mod loaders) isolate dependencies with custom `URLClassLoader`s, while Kubernetes microservices tune `-XX:MaxRAMPercentage=75.0` and ZGC to keep p99 latency under 1 millisecond.",
    summary:
      "The JVM pairs hierarchical ClassLoaders, thread-private Stacks, a garbage-collected shared Heap, native Metaspace, and tiered HotSpot JIT compilation to deliver both safety and native-grade throughput.",
  },

  "Command-Line Arguments and JShell": {
    introduction:
      "Before building web servers or GUI apps, nearly every Java CLI tool, batch job, and container entrypoint communicates with the operating system through three standard channels: **command-line arguments** (`String[] args`), **environment variables / JVM system properties** (`System.getenv` vs `System.getProperty`), and **process exit codes** (`System.exit`).\n\nJava 9 also introduced **JShell** (`jshell`), an official interactive Read-Eval-Print Loop (REPL) bundled right inside the JDK. Instead of writing a `public class` and `main` boilerplate just to test `LocalDate` formatting or a regex pattern, you can evaluate expressions and snippets instantaneously in JShell.",
    explanation:
      "### How It Works\n- **`String[] args` Entry Vector:** Space-separated tokens passed after the class name (`java App --port 8080 prod`) populate `args[0]`, `args[1]`, `args[2]`. Quoted strings (`\"Hello World\"`) stay as one element. Unlike C/C++, `args[0]` is the *first argument*, never the program name.\n- **`System.getenv()` vs `System.getProperty()`:** OS environment variables (`DATABASE_URL`, `PATH`) are read via `System.getenv(\"KEY\")`. JVM `-D` flags (`java -Denv=staging App`) are read via `System.getProperty(\"env\", \"dev\")`.\n- **Standard Streams & Exit Codes:** Write normal output to `System.out`, diagnostic errors to `System.err`, and return `0` for success or non-zero (`1`, `2`) via `System.exit(code)` so shell scripts and CI pipelines detect failures.\n- **Interactive JShell:** Launching `jshell` lets you declare variables, import packages, and test methods without wrapping them in a class. Commands like `/vars`, `/methods`, `/imports`, `/edit`, and `/exit` manage your session.\n\n### Key Comparison / Rules\n- **Always Check `args.length` First:** Accessing `args[0]` when the user passed no arguments throws `ArrayIndexOutOfBoundsException`. Provide defaults or print usage instructions and exit with status `2`.\n- **`System.getenv` vs `System.getProperty`:** Use `System.getenv` for 12-factor container secrets/config; use `-D` properties for JVM-specific overrides.\n- **Prefer Returning from `main` Over `System.exit(0)`:** Calling `System.exit()` halts the entire JVM immediately (even skipping other non-daemon threads or test runners). Only call `System.exit(nonZero)` at the top-level CLI boundary.\n\n### Common Mistakes & Fixes\n- **Expecting Program Name in `args[0]`:** C developers often inspect `args[1]` for the first user flag. Fix: In Java, `args[0]` is already the first user argument.\n- **Parsing Numbers Without `NumberFormatException` Handling:** Running `Integer.parseInt(args[0])` on `--help` crashes with an ugly stack trace. Fix: Wrap numeric CLI parsing in `try/catch (NumberFormatException e)` and print a clean usage message to `System.err`.",
    concepts: [
      {
        term: "String[] args",
        detail: "An array of strings passed by the JVM launcher containing every whitespace-delimited command-line argument after the main class name. Its length is `0` (never `null`) when no arguments are supplied.",
      },
      {
        term: "JVM System Properties (-D)",
        detail: "Key-value pairs injected at launch using `-Dkey=value` before the class name and read via `System.getProperty(key, defaultVal)`. Standard properties include `user.dir`, `os.name`, and `file.encoding`.",
      },
      {
        term: "OS Environment Variables",
        detail: "Process-level variables inherited from the shell or Docker container and read via `System.getenv(\"NAME\")`. Returning `null` when unset makes them easy to pair with sensible defaults.",
      },
      {
        term: "Process Exit Codes",
        detail: "Zero (`0`) signals successful execution to the OS shell (`$LASTEXITCODE` / `$?`), while non-zero codes (`1`–`255`) indicate errors. `System.exit(1)` terminates the JVM immediately with status `1`.",
      },
      {
        term: "JShell REPL",
        detail: "Java's interactive shell (`jshell`) introduced in Java 9 for rapid experimentation without `class` or `main` boilerplate. Semicolons are optional for single-line expressions and `/help` lists all slash commands.",
      },
    ],
    syntaxBlocks: [
      `// 1. Defensive CLI parser with System.getenv, -D properties, and System.err
public class CliConfigApp {
    public static void main(String[] args) {
        if (args.length < 1) {
            System.err.println("Usage: java -Dapp.env=prod CliConfigApp <port> [--verbose]");
            System.exit(2);
        }

        int port;
        try {
            port = Integer.parseInt(args[0]);
        } catch (NumberFormatException ex) {
            System.err.println("Invalid port number: " + args[0]);
            System.exit(1);
            return;
        }

        boolean verbose = args.length > 1 && "--verbose".equals(args[1]);
        String env = System.getProperty("app.env", "dev");
        String apiKey = System.getenv().getOrDefault("VINIX_API_KEY", "not-set");

        System.out.printf("Starting on port %d [env=%s, verbose=%b, keySet=%b]%n",
                port, env, verbose, !"not-set".equals(apiKey));
    }
}`,
      `// 2. Interactive JShell session commands (run "jshell" in terminal)
// jshell> 2 + 2 * 10
// $1 ==> 22
//
// jshell> var now = java.time.LocalDate.now()
// now ==> 2026-12-04
//
// jshell> String greet(String name) { return "Hi, " + name; }
// |  created method greet(String)
//
// jshell> greet("Asha")
// $4 ==> "Hi, Asha"
//
// jshell> /vars
// jshell> /exit`,
    ],
    examples:
      "Example 1 — Passing Quoted Multi-Word Argument:\n// java CliDemo \"VINIX Tech\" 42\n// args[0] = \"VINIX Tech\", args[1] = \"42\", args.length = 2\n\nExample 2 — Reading JVM -D Property Before Class Name:\n// java -Dmode=fast CliDemo\nString mode = System.getProperty(\"mode\", \"standard\");\n// Output: fast (Note: putting -D AFTER CliDemo passes it into args[] instead!)\n\nExample 3 — Quick Calculation in JShell:\n// jshell> Math.hypot(3, 4)\n// $1 ==> 5.0",
    practicalDemo:
      "1. Write `CliConfigApp.java` above and test running it with 0 args, an invalid port (`abc`), and valid args (`-Dapp.env=staging CliConfigApp 8080 --verbose`).\n2. Verify the exit code in PowerShell (`echo $LASTEXITCODE`) or Bash (`echo $?`) after each run.\n3. Launch `jshell`, test three `String` and `LocalDate` expressions, inspect `/vars` and `/imports`, and exit with `/exit`.",
    realWorldUseCases:
      "Spring Boot CLI runners (`--spring.profiles.active=prod`), Flyway database migration tools, Kubernetes readiness probes checking exit codes, and developers prototyping Java 21 APIs in JShell before pasting into an IDE.",
    summary:
      "Validate `args.length` defensively, distinguish OS env vars (`System.getenv`) from `-D` JVM properties (`System.getProperty`), communicate errors via `System.err` and non-zero exit codes, and use `jshell` for instant prototyping.",
  },

  "Primitives, Wrapper Classes, and Autoboxing": {
    introduction:
      "Java's 8 primitive types (`int`, `double`, `boolean`, etc.) deliver raw C-like CPU speed, yet Java's Generic collections (`List<T>`, `Map<K, V>`, `Optional<T>`) can only hold **objects**, never primitives. To bridge that gap, every primitive has a corresponding immutable **Wrapper class** in `java.lang`: `Byte`, `Short`, `Integer`, `Long`, `Float`, `Double`, `Character`, and `Boolean`.\n\nSince Java 5, the compiler silently inserts **autoboxing** (`int` -> `Integer.valueOf`) and **unboxing** (`Integer` -> `.intValue()`) conversions for convenience. However, careless unboxing hides sneaky `NullPointerException` crashes, surprising `==` caching bugs (`-128` to `127`), and severe GC allocation overhead inside tight loops.",
    explanation:
      "### How It Works\n- **Wrapper Utility Methods:** Wrappers double as parsing and metadata toolkits: `Integer.parseInt(\"42\")` returns primitive `int`, `Integer.valueOf(\"42\")` returns `Integer`, `Integer.MAX_VALUE` exposes bounds, and `Character.isDigit(ch)` inspects Unicode characters.\n- **Autoboxing & Unboxing Desugaring:** `Integer box = 5;` compiles to `Integer.valueOf(5)`. `int x = box;` compiles to `box.intValue()`. If `box` is `null`, unboxing immediately throws `NullPointerException`!\n- **The Integer Cache (`-128` to `127`):** `Integer.valueOf(int)` caches instances for `-128..127` (also `Byte`, `Short`, `Long`, `Character` `0..127`, `Boolean` `TRUE/FALSE`). Thus `Integer a = 100, b = 100; a == b` is `true`, whereas `Integer c = 200, d = 200; c == d` is `false`!\n\n### Key Comparison / Rules\n- **Always Compare Wrappers with `.equals()`:** Never rely on `==` between two `Integer` or `Long` objects; caching only masks the bug for small numbers.\n- **Avoid Boxed Types in Arithmetic Loops:** Declaring `Long sum = 0L; sum += i;` unboxes `sum`, adds `i`, and allocates a brand-new `Long` object on the Heap on *every* iteration.\n- **Prefer `parseInt` Over `valueOf` When You Need a Primitive:** `parseInt` avoids creating an unnecessary wrapper object.\n\n### Common Mistakes & Fixes\n- **Null Unboxing Crash:** `Boolean active = null; if (active) { ... }` compiles cleanly and blows up with `NullPointerException` at runtime. Fix: Write `Boolean.TRUE.equals(active)` or use primitive `boolean`.\n- **Deprecated `new Integer(5)` Constructor:** Deprecated for removal since Java 9 because it bypasses the cache. Fix: Use `Integer.valueOf(5)` or autoboxing.\n- **`List.remove(int)` vs `List.remove(Object)` Trap:** On `List<Integer>`, `list.remove(1)` removes **index 1**, whereas `list.remove(Integer.valueOf(1))` removes value `1`!",
    concepts: [
      {
        term: "Wrapper Classes",
        detail: "Eight immutable reference classes (`Integer`, `Double`, `Boolean`, etc.) in `java.lang` that encapsulate a single primitive value. They allow primitives to live inside generic collections like `List<Integer>` and represent nullable database columns.",
      },
      {
        term: "Autoboxing & Unboxing",
        detail: "Compiler-inserted conversions between primitives and wrappers via `Wrapper.valueOf(...)` and `wrapper.xxxValue()`. Unboxing a `null` wrapper reference throws an immediate `NullPointerException`.",
      },
      {
        term: "Integer Cache (-128 to 127)",
        detail: "By JLS mandate, `Integer.valueOf()` reuses singleton objects for values `-128` through `127` to save memory. Outside that range, new `Integer` objects are allocated, making `==` unreliable.",
      },
      {
        term: "parseXxx vs valueOf",
        detail: "`Integer.parseInt(\"99\")` returns a primitive `int` with zero heap allocation, whereas `Integer.valueOf(\"99\")` returns a cached or new `Integer` object. Choose `parseXxx` for numeric math and `valueOf` when an object is needed.",
      },
      {
        term: "Hidden Loop Boxing Cost",
        detail: "Using `Long` instead of `long` as a loop accumulator forces millions of temporary heap allocations and GC cycles. Always keep hot arithmetic variables strictly primitive.",
      },
    ],
    syntaxBlocks: [
      `// 1. Wrapper parsing, constants, and null-safe unboxing
public class WrapperDemo {
    public static void main(String[] args) {
        int port = Integer.parseInt("8080");
        double tax = Double.parseDouble("0.18");
        boolean flag = Boolean.parseBoolean("true");

        Integer a = 127, b = 127;
        Integer x = 200, y = 200;
        System.out.println("127 == 127: " + (a == b));       // true (cached)
        System.out.println("200 == 200: " + (x == y));       // false (different objects!)
        System.out.println("200 equals: " + x.equals(y));    // true (always safe)

        Boolean nullable = null;
        if (Boolean.TRUE.equals(nullable)) { // Null-safe!
            System.out.println("Enabled");
        }
        System.out.printf("port=%d tax=%.2f flag=%b maxInt=%d%n",
                port, tax, flag, Integer.MAX_VALUE);
    }
}`,
      `// 2. Avoiding accidental autoboxing overhead & List.remove ambiguity
import java.util.ArrayList;
import java.util.List;

public class BoxingTraps {
    public static void main(String[] args) {
        long fastSum = 0L; // Primitive accumulator (zero allocations)
        for (int i = 0; i < 100_000; i++) {
            fastSum += i;
        }

        List<Integer> nums = new ArrayList<>(List.of(10, 20, 30));
        nums.remove(1);                   // Removes INDEX 1 (20)
        nums.remove(Integer.valueOf(10)); // Removes VALUE 10
        System.out.println("Remaining: " + nums + ", sum=" + fastSum);
    }
}`,
    ],
    examples:
      "Example 1 — Safe Integer Parsing with Fallback:\nString raw = \"42px\";\ntry { int n = Integer.parseInt(raw); } catch (NumberFormatException e) { System.out.println(\"Not an int\"); }\n// Output: Not an int\n\nExample 2 — Ternary Unboxing Trap:\nInteger a = null;\nNumber n = true ? a : Double.valueOf(1.5); // Unboxes a to double -> NullPointerException!\n// Output: Throws NPE because mixed types force numeric unboxing\n\nExample 3 — Unsigned Integer Helpers (Java 8+):\nSystem.out.println(Integer.toUnsignedString(-1));\n// Output: 4294967295",
    practicalDemo:
      "1. Test `Integer.valueOf(100) == Integer.valueOf(100)` vs `Integer.valueOf(500) == Integer.valueOf(500)` and observe the cache boundary.\n2. Write a small benchmark loop summing `1..10_000_000` with `Long` vs `long` and compare execution times with `System.nanoTime()`.\n3. Practice `Character.isLetterOrDigit()`, `Integer.toBinaryString()`, and `Integer.parseUnsignedInt()` in JShell.",
    realWorldUseCases:
      "JPA/Hibernate entity IDs (`Long id`) use nullable wrappers to distinguish unsaved (`null`) from persisted (`1L`) database rows, while high-frequency trading engines use primitive specializations (Eclipse Collections / Trove) to avoid boxing GC pressure.",
    summary:
      "Use primitives for arithmetic performance, use wrapper classes for generics and nullable fields, compare wrappers strictly with `.equals()`, and guard against `null` before unboxing.",
  },

  "BigInteger and BigDecimal Precision": {
    introduction:
      "Standard 64-bit `long` integers cap out at roughly $9.22 \\times 10^{18}$, and IEEE-754 `double` values cannot represent simple base-10 decimals like `0.1` or `19.99` exactly because binary fractions repeat infinitely. In cryptography, combinatorics, billing ledgers, and tax engines, silent overflow or a $0.00000000000000004$ rounding drift is completely unacceptable.\n\nJava solves both problems in `java.math` with two immutable, arbitrary-precision classes: **`BigInteger`** (unlimited-digit whole numbers and modular cryptography math) and **`BigDecimal`** (exact base-10 floating-point arithmetic with explicit `MathContext` and `RoundingMode` control).",
    explanation:
      "### How It Works\n- **`BigInteger`:** Stores an arbitrary-length `int[]` magnitude array plus a sign flag. Operations like `.add()`, `.multiply()`, `.pow()`, `.gcd()`, and `.modPow()` return *new* `BigInteger` instances (immutability!) and never silently wrap on overflow.\n- **`BigDecimal`:** Stores an arbitrary-precision unscaled `BigInteger` value paired with a 32-bit `scale` (number of digits after the decimal point). For example, `19.99` is stored as unscaled `1999` with scale `2`.\n- **Mandatory `RoundingMode` on Division:** `new BigDecimal(\"1\").divide(new BigDecimal(\"3\"))` throws `ArithmeticException: Non-terminating decimal expansion` unless you specify scale and rounding: `.divide(divisor, 2, RoundingMode.HALF_UP)`.\n\n### Key Comparison / Rules\n- **Always Construct `BigDecimal` from `String` (or `BigDecimal.valueOf(double)`):** `new BigDecimal(0.1)` copies binary noise (`0.100000000000000005551115...`). Always write `new BigDecimal(\"0.1\")`.\n- **`.equals()` vs `.compareTo()`:** `new BigDecimal(\"10.0\").equals(new BigDecimal(\"10.00\"))` returns **`false`** because scale differs (`1` vs `2`)! Always compare numeric equality using `.compareTo(other) == 0`.\n- **Banker's Rounding vs Half-Up:** `RoundingMode.HALF_EVEN` rounds ties to the nearest even digit (reducing cumulative statistical bias in banking); `RoundingMode.HALF_UP` is standard commercial rounding (`2.5 -> 3`).\n\n### Common Mistakes & Fixes\n- **Ignoring the Return Value:** Writing `total.add(tax);` without reassigning `total = total.add(tax);` leaves `total` unchanged because `BigDecimal` and `BigInteger` are immutable.\n- **Calling `.divide(b)` Without `RoundingMode`:** Non-terminating decimals like `10 / 3` crash at runtime. Fix: Always supply `(scale, RoundingMode.HALF_UP)` or a `MathContext`.",
    concepts: [
      {
        term: "Immutable Arbitrary Precision",
        detail: "Both `BigInteger` and `BigDecimal` are immutable value classes whose arithmetic methods (`add`, `subtract`, `multiply`, `divide`) always return a new instance. You must assign the returned reference back to a variable.",
      },
      {
        term: "String Constructor Rule",
        detail: "Passing a `double` literal like `new BigDecimal(0.1)` injects IEEE-754 binary approximation error directly into the object. Constructing from `\"0.1\"` or `BigDecimal.valueOf(0.1)` preserves exact base-10 digits.",
      },
      {
        term: "Scale & RoundingMode",
        detail: "Scale represents the count of digits right of the decimal point, adjustable via `.setScale(2, RoundingMode.HALF_UP)`. Division requires a `RoundingMode` or `MathContext` whenever quotients do not terminate cleanly.",
      },
      {
        term: "compareTo() vs equals()",
        detail: "`BigDecimal.equals()` checks both numeric value AND scale (`1.0` != `1.00`), which breaks numeric checks and `HashMap` lookups. Use `.compareTo(other) == 0` for mathematical comparison.",
      },
      {
        term: "BigInteger Cryptography Ops",
        detail: "`BigInteger` provides built-in `modPow(exp, mod)`, `modInverse`, `gcd`, and `probablePrime` methods used in RSA encryption, Diffie-Hellman key exchange, and huge combinatorics.",
      },
    ],
    syntaxBlocks: [
      `// 1. Exact invoice calculation with BigDecimal & RoundingMode
import java.math.BigDecimal;
import java.math.RoundingMode;

public class InvoicePrecision {
    public static void main(String[] args) {
        BigDecimal unitPrice = new BigDecimal("49.95");
        BigDecimal qty = new BigDecimal("3");
        BigDecimal taxRate = new BigDecimal("0.0825");

        BigDecimal subtotal = unitPrice.multiply(qty);
        BigDecimal tax = subtotal.multiply(taxRate).setScale(2, RoundingMode.HALF_UP);
        BigDecimal grandTotal = subtotal.add(tax);

        System.out.println("Subtotal: " + subtotal);
        System.out.println("Tax:      " + tax);
        System.out.println("Total:    " + grandTotal);

        // compareTo ignores trailing zero scale differences!
        System.out.println("10.0 == 10.00? "
                + (new BigDecimal("10.0").compareTo(new BigDecimal("10.00")) == 0));
    }
}`,
      `// 2. Arbitrary-precision factorial and modular exponentiation with BigInteger
import java.math.BigInteger;

public class BigIntMath {
    public static void main(String[] args) {
        BigInteger fact = BigInteger.ONE;
        for (int i = 2; i <= 50; i++) {
            fact = fact.multiply(BigInteger.valueOf(i));
        }
        System.out.println("50! = " + fact);

        BigInteger base = new BigInteger("12345678901234567890");
        BigInteger mod = new BigInteger("1000000007");
        System.out.println("modPow = " + base.modPow(BigInteger.valueOf(65537), mod));
    }
}`,
    ],
    examples:
      "Example 1 — Proving double vs BigDecimal Difference:\nSystem.out.println(0.1 + 0.2);\nSystem.out.println(new BigDecimal(\"0.1\").add(new BigDecimal(\"0.2\")));\n// Output: 0.30000000000000004  vs  0.3\n\nExample 2 — Safe Division with MathContext:\nBigDecimal third = new BigDecimal(\"100\").divide(new BigDecimal(\"3\"), 4, RoundingMode.HALF_EVEN);\n// Output: 33.3333\n\nExample 3 — Stripping Trailing Zeros:\nBigDecimal clean = new BigDecimal(\"12.5000\").stripTrailingZeros();\n// Output: 12.5",
    practicalDemo:
      "1. Compute `100!` using `BigInteger` and count how many digits it has (`result.toString().length()`).\n2. Split a `BigDecimal(\"100.00\")` bill evenly across 3 people using `RoundingMode.HALF_UP`, then calculate the remainder penny (`total - share*3`) so no cent is lost.\n3. Compare `new BigDecimal(0.1)` vs `new BigDecimal(\"0.1\")` in JShell to see the hidden binary error.",
    realWorldUseCases:
      "Payment gateways (Stripe/Razorpay), GST/VAT tax calculators, cryptocurrency token math (`18` decimal places in Wei), and RSA/ECDSA cryptographic libraries.",
    summary:
      "Use `BigDecimal` (initialized from `String`, compared with `compareTo()`, and rounded explicitly) for all monetary math, and `BigInteger` whenever integers exceed 64-bit `long` bounds.",
  },

  "Scanner, Console, and Formatted I/O": {
    introduction:
      "Interactive CLI applications, competitive programming solutions, and diagnostic reports rely on clean input parsing and human-readable output formatting. While `Scanner(System.in)` is convenient for small interactive prompts, high-volume stdin parsing needs **`BufferedReader`**, sensitive password entry needs **`System.console()`**, and structured reports rely on **`System.out.printf`** / **`String.formatted`** and locale-aware **`NumberFormat`**.\n\nMastering Java's I/O quirks—especially `Scanner`'s token-vs-line newline trap, `hasNextInt()` validation loops, and format specifiers—prevents frozen prompts and garbled currency reports.",
    explanation:
      "### How It Works\n- **`Scanner` Tokenization vs `nextLine()`:** Methods like `nextInt()`, `nextDouble()`, and `next()` skip leading whitespace and stop right *before* the trailing delimiter (`\\n`), leaving `\\n` in the buffer. Calling `nextLine()` immediately afterward reads that leftover empty line!\n- **`BufferedReader` for High-Speed Input:** `new BufferedReader(new InputStreamReader(System.in))` buffers 8 KB chunks and reads raw lines (`readLine()`) up to 5–10x faster than `Scanner`'s regex-backed tokenization.\n- **`printf` & Text Formatting Specifiers:** `System.out.printf(\"%-12s %8.2f%n\", name, price)` left-aligns a 12-char string (`-12s`), right-aligns a 2-decimal float (`8.2f`), and emits the OS-appropriate newline (`%n` instead of `\\n`).\n- **`NumberFormat` & `Console`:** `NumberFormat.getCurrencyInstance(Locale.US)` formats currency per locale, while `System.console().readPassword()` disables terminal echo for secrets (returns `null` inside IDE consoles).\n\n### Key Comparison / Rules\n- **Never Close `Scanner(System.in)` Mid-Program:** Calling `sc.close()` closes the underlying `System.in` stream permanently for the entire JVM! Subsequent `new Scanner(System.in)` calls will fail.\n- **Prefer `nextLine()` + `Integer.parseInt()`:** Reading full lines uniformly and parsing with `Integer.parseInt(sc.nextLine().trim())` completely eliminates the mixed-newline trap.\n- **Always Use `%n` in `printf`:** `%n` outputs `\\r\\n` on Windows and `\\n` on Linux/macOS.\n\n### Common Mistakes & Fixes\n- **Skipped Input After `nextInt()`:** Reading age with `nextInt()` then name with `nextLine()` yields `\"\"` for name. Fix: Consume the newline with an extra `sc.nextLine()`, or read everything via `nextLine()`.\n- **`System.console()` Returning `null` in IDEs:** IntelliJ/VS Code run programs without an attached OS TTY. Fix: Check `if (console != null)` and fall back to `BufferedReader` in dev mode.",
    concepts: [
      {
        term: "Scanner Buffer Newline Trap",
        detail: "Token methods (`nextInt`, `nextDouble`, `next`) leave the trailing Enter key (`\\n`) inside the input stream. A subsequent `nextLine()` consumes that lone newline and returns an empty string unless cleared first.",
      },
      {
        term: "BufferedReader + StringTokenizer",
        detail: "`BufferedReader` reads entire lines via `readLine()` without regex overhead, making it vastly faster than `Scanner` when parsing tens of thousands of input lines. Pair it with `String.split` or `StringTokenizer` for multi-column data.",
      },
      {
        term: "printf Format Specifiers",
        detail: "Format strings follow `%[flags][width][.precision]conversion`: `%d` (integers), `%.2f` (fixed decimals), `%-15s` (left-padded string), `%,d` (thousands grouping), and `%n` (platform newline).",
      },
      {
        term: "Locale-Aware NumberFormat",
        detail: "`java.text.NumberFormat` formats numbers, percentages, and currencies according to regional rules (`Locale.UK`, `Locale.of(\"en\", \"IN\")`). It handles decimal separators (`.` vs `,`) and currency symbols automatically.",
      },
      {
        term: "System.in Lifecycle Rule",
        detail: "`System.in` is a shared process-wide standard input stream owned by the JVM. Closing a `Scanner` wrapped around `System.in` shuts down standard input for every other class in the process.",
      },
    ],
    syntaxBlocks: [
      `// 1. Safe validated Scanner input + aligned printf table
import java.text.NumberFormat;
import java.util.Locale;
import java.util.Scanner;

public class FormattedIoDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter item name: ");
        String item = sc.nextLine().trim();

        int qty = 0;
        while (true) {
            System.out.print("Enter positive quantity: ");
            String line = sc.nextLine().trim();
            try {
                qty = Integer.parseInt(line);
                if (qty > 0) break;
            } catch (NumberFormatException ignored) {}
            System.out.println("Please enter a valid whole number > 0.");
        }

        double price = 149.5;
        NumberFormat inr = NumberFormat.getCurrencyInstance(Locale.of("en", "IN"));
        System.out.printf("%-15s | %5s | %12s%n", "Item", "Qty", "Total");
        System.out.printf("%-15s | %5d | %12s%n", item, qty, inr.format(qty * price));
    }
}`,
      `// 2. High-speed stdin line reading with BufferedReader
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class FastStdin {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line != null && !line.isBlank()) {
            String[] parts = line.trim().split("\\\\s+");
            System.out.println("Parsed tokens: " + parts.length);
        }
    }
}`,
    ],
    examples:
      "Example 1 — Thousands Separator & Zero-Padding:\nSystem.out.printf(\"ID: %05d | Revenue: $%,.2f%n\", 42, 1250000.5);\n// Output: ID: 00042 | Revenue: $1,250,000.50\n\nExample 2 — Modern Java 15+ String.formatted():\nString row = \"[%s] status=%d\".formatted(\"API\", 200);\n// Output: [API] status=200\n\nExample 3 — Argument Index Reordering in printf:\nSystem.out.printf(\"%2$s before %1$s%n\", \"second\", \"first\");\n// Output: first before second",
    practicalDemo:
      "1. Build a CLI receipt generator that reads 3 item names and prices using `nextLine()` parsing (no `nextDouble()` buffer bug) and prints an aligned table via `printf`.\n2. Format the grand total in both `Locale.US` and `Locale.GERMANY` using `NumberFormat.getCurrencyInstance(...)`.\n3. Test `String.formatted()` in JShell with `%04d`, `%,d`, and `%-10s`.",
    realWorldUseCases:
      "CLI DevOps utilities printing aligned status tables, competitive programming solutions reading 100k+ lines via `BufferedReader`, and internationalized financial PDF/CSV report generators.",
    summary:
      "Read `Scanner` inputs via `nextLine()` parsing to avoid buffer bugs, keep `System.in` unclosed during runtime, use `BufferedReader` for bulk stdin, and format columns cleanly with `printf` / `String.formatted`.",
  },

  "Operators, Precedence, and Type Promotion": {
    introduction:
      "Java expressions evaluate cleanly only when you understand two invisible rules running underneath every operator: **operator precedence / associativity** and **binary numeric promotion**. A seemingly harmless expression like `byte c = a + b;` refuses to compile in Java because `byte` and `short` automatically widen to `int` before arithmetic executes!\n\nMeanwhile, **short-circuit logical operators** (`&&`, `||`) let you write safe null-guarded checks in a single condition, while confusing pre-increment (`++i`), post-increment (`i++`), or chained assignment associativity introduces subtle off-by-one bugs.",
    explanation:
      "### How It Works\n- **Binary Numeric Promotion Rules:** Whenever an arithmetic operator (`+`, `-`, `*`, `/`, `%`) runs on two operands: (1) any `byte`, `short`, or `char` promotes to `int` first; (2) if either operand is `double`, both promote to `double`; (3) else if `float`, to `float`; (4) else if `long`, to `long`.\n- **Compound Assignment Implicit Cast (`+=`, `*=`):** `byte b = 10; b += 5;` compiles cleanly because Java translates `E1 += E2` into `E1 = (TypeOfE1) (E1 + E2)` automatically, whereas `b = b + 5` fails to compile!\n- **Short-Circuit `&&` and `||` vs Eager `&` and `|`:** `a && b` skips evaluating `b` if `a` is `false`; `a || b` skips `b` if `a` is `true`. That makes `if (user != null && user.isActive())` completely `NullPointerException`-safe.\n- **Precedence Highlight:** Postfix (`x++`) > Unary (`++x`, `!`, `(cast)`) > Multiplicative (`* / %`) > Additive (`+ -`) > Shifts > Relational (`< <= > >= instanceof`) > Equality (`== !=`) > Bitwise (`&`, `^`, `|`) > Logical (`&&`, `||`) > Ternary (`?:`) > Assignment (`= +=`).\n\n### Key Comparison / Rules\n- **String Concatenation `+` Left-to-Right:** `1 + 2 + \"3\"` evaluates `(1 + 2) + \"3\"` = `\"33\"`, whereas `\"3\" + 1 + 2` evaluates `(\"3\" + 1) + 2` = `\"312\"`!\n- **Pre (`++i`) vs Post (`i++`):** `++i` increments first and returns the *new* value; `i++` returns the *old* value and then increments. Never modify the same variable twice inside one expression (`i = i++ + ++i`).\n- **Parentheses Over Clever Precedence:** Even if you memorize all 15 precedence tiers, add explicit parentheses `((a & mask) == 0)` because `&` has *lower* precedence than `==`!\n\n### Common Mistakes & Fixes\n- **`a & mask == 0` Compile Error:** Because `==` binds tighter than `&`, Java parses `a & (mask == 0)` (`int & boolean`)! Fix: Always wrap bitwise masks: `(a & mask) == 0`.\n- **Floating-Point Equality (`==`):** Comparing calculated `double`s with `==` fails due to rounding noise. Fix: Compare `Math.abs(a - b) < 1e-9` or use `BigDecimal`.",
    concepts: [
      {
        term: "Binary Numeric Promotion",
        detail: "Before arithmetic executes, Java promotes `byte`, `short`, and `char` operands to at least `int`, then widens the narrower operand to match `long`, `float`, or `double`. That is why adding two `byte`s yields an `int`.",
      },
      {
        term: "Short-Circuit Evaluation (&&, ||)",
        detail: "`&&` stops immediately when the left operand is `false`, and `||` stops when the left operand is `true`. This both saves CPU work and guards the right-hand expression against `NullPointerException` or division by zero.",
      },
      {
        term: "Compound Assignment Implicit Cast",
        detail: "Operators like `+=`, `-=`, and `*=` implicitly cast the computed result back to the left-hand variable's type. While convenient, `byte b = 120; b += 20;` silently overflows without a compiler warning.",
      },
      {
        term: "Ternary Operator (? :)",
        detail: "A compact expression returning one of two values (`cond ? valA : valB`) rather than a statement. Both branches must resolve to compatible types, and mixed wrapper/primitive branches can trigger hidden unboxing.",
      },
      {
        term: "Left-to-Right Associativity",
        detail: "Operators of equal precedence (like `+` and `-`, or `*` and `/`) evaluate left-to-right, while assignment (`a = b = 5`) and unary operators evaluate right-to-left.",
      },
    ],
    syntaxBlocks: [
      `// 1. Numeric promotion, compound assignment, and short-circuit guards
public class OperatorRules {
    public static void main(String[] args) {
        byte b1 = 10, b2 = 20;
        // byte sum = b1 + b2; // COMPILE ERROR: b1 + b2 promotes to int!
        int sum = b1 + b2;
        b1 += 5;               // OK: compound assignment adds implicit (byte) cast

        String text = null;
        // Short-circuit prevents NullPointerException on text.isEmpty()
        boolean missing = (text == null || text.isEmpty());

        System.out.println(1 + 2 + " apples"); // "3 apples"
        System.out.println("apples: " + 1 + 2); // "apples: 12"
        System.out.println("sum=" + sum + ", b1=" + b1 + ", missing=" + missing);
    }
}`,
      `// 2. Pre/post increment, ternary, and safe precedence parentheses
public class PrecedenceDemo {
    public static void main(String[] args) {
        int i = 5;
        int post = i++; // post = 5, i becomes 6
        int pre = ++i;  // i becomes 7, pre = 7

        int flags = 0b0101;
        boolean bit0Set = (flags & 0b0001) != 0; // Parentheses required around &!

        String tier = (pre >= 7) ? "Senior" : "Junior";
        System.out.printf("post=%d pre=%d bit0Set=%b tier=%s%n", post, pre, bit0Set, tier);
    }
}`,
    ],
    examples:
      "Example 1 — Safe Division Guard with Short-Circuiting:\nif (count != 0 && total / count > 10) { System.out.println(\"High avg\"); }\n// Output: Never throws ArithmeticException when count == 0\n\nExample 2 — char Arithmetic Promotion:\nchar ch = 'A';\nSystem.out.println(ch + 1);        // 66 (int)\nSystem.out.println((char)(ch + 1)); // 'B'\n\nExample 3 — Modulo Sign Rule in Java:\nSystem.out.println(-7 % 3);\n// Output: -1 (sign follows the left dividend, unlike Python's floor modulo!)",
    practicalDemo:
      "1. Test `1 + 2 + \"3\"` vs `\"3\" + 1 + 2` in JShell to observe left-to-right `+` associativity.\n2. Verify why `byte a = 100; a += 50;` compiles while `a = a + 50;` fails, and print the wrapped negative value of `a`.\n3. Write a safe guard checking `arr != null && index >= 0 && index < arr.length && arr[index] > 0`.",
    realWorldUseCases:
      "Null-safe REST DTO validation (`req != null && req.items() != null && !req.items().isEmpty()`), financial rounding checks, and cyclic ring-buffer index wrapping (`(idx + 1) % capacity`).",
    summary:
      "Remember that `byte`/`short`/`char` promote to `int` in expressions, rely on `&&`/`||` short-circuiting for null safety, use explicit parentheses around bitwise ops, and keep increment expressions clean and isolated.",
  },

  "Bitwise and Bit-Shift Operators": {
    introduction:
      "Java may be a high-level managed language, yet network protocols, binary file parsers, permission bitmasks, bloom filters, and low-level hash functions (`HashMap`) rely heavily on **bitwise and bit-shift operators**. Every `int` gives you 32 compact boolean switches and every `long` gives 64 switches packed into a single CPU register.\n\nUnlike C/C++, where right-shifting negative signed integers is implementation-defined, Java guarantees exact **two's complement** behavior across all CPUs—even giving you a dedicated **unsigned right-shift (`>>>`)** operator.",
    explanation:
      "### How It Works\n- **Bitwise Logic (`&`, `|`, `^`, `~`):**\n  - `&` (AND): Keeps bits set to `1` in *both* operands (used to test or mask bits).\n  - `|` (OR): Sets a bit to `1` if *either* operand has `1` (used to turn flags ON).\n  - `^` (XOR): Outputs `1` where bits *differ* (used to toggle bits, compute checksums, or find the single unpaired number).\n  - `~` (NOT): Flips every bit (`~n == -n - 1` in two's complement).\n- **Three Shift Operators (`<<`, `>>`, `>>>`):**\n  - `<<` (Left Shift): Shifts bits left, filling zeros on the right (effectively multiplies by $2^k$).\n  - `>>` (Arithmetic/Signed Right Shift): Shifts right while **preserving the sign bit** (fills `1`s on the left for negative numbers).\n  - `>>>` (Logical/Unsigned Right Shift): Shifts right and always fills `0`s on the left—crucial for `HashMap` bit spreading and midpoint math `(low + high) >>> 1` without signed overflow!\n\n### Key Comparison / Rules\n- **Shift Distance Masking:** On a 32-bit `int`, Java masks shift counts with `& 31` (`1 << 32` is `1 << 0 == 1`, NOT `0`!). On a 64-bit `long`, Java masks with `& 63`.\n- **Signed `>>` vs Unsigned `>>>`:** Use `>>` for signed division by $2^k$; use `>>>` when treating an `int` as raw 32-bit unsigned bits (RGBA pixels, IPv4 octets, binary search midpoints).\n- **Power-of-Two & Parity Tricks:** `(n & 1) == 1` checks oddness; `(n > 0) && (n & (n - 1)) == 0` checks whether `n` is an exact power of 2 in $O(1)$.\n\n### Common Mistakes & Fixes\n- **Missing Parentheses Around `&` / `|`:** `if (perms & WRITE != 0)` fails to compile because `!=` binds tighter than `&`. Fix: `if ((perms & WRITE) != 0)`.\n- **Integer Overflow in `(low + high) / 2`:** When `low + high > Integer.MAX_VALUE`, `(low + high) / 2` turns negative and crashes array indexing! Fix: Write `(low + high) >>> 1` or `low + (high - low) / 2`.",
    concepts: [
      {
        term: "Bitmask Flag Packing",
        detail: "Using powers of two (`1 << 0`, `1 << 1`, `1 << 2`) lets one `int` store up to 32 independent boolean flags compactly. Enable a flag with `|=`, clear it with `&= ~flag`, toggle with `^=`, and test with `(mask & flag) != 0`.",
      },
      {
        term: "Unsigned Right Shift (>>>)",
        detail: "Unique to languages like Java and JS, `>>>` shifts zeros into the most significant bit regardless of sign. It converts signed negative sums cleanly during `(low + high) >>> 1` midpoint calculation and spreads hash bits.",
      },
      {
        term: "Signed Right Shift (>>)",
        detail: "Preserves the sign bit (MSB) by filling ones for negative numbers and zeros for positive numbers. Shifting negative numbers right keeps them negative (`-8 >> 1 == -4`).",
      },
      {
        term: "Java Shift Count Masking",
        detail: "The JVM uses only the lowest 5 bits of the shift amount for `int` (`shift & 31`) and lowest 6 bits for `long` (`shift & 63`). Shifting an `int` by `32` produces the original unshifted value rather than zero.",
      },
      {
        term: "Integer Bit Helpers",
        detail: "`java.lang.Integer` ships hardware-accelerated intrinsics like `Integer.bitCount(n)` (popcount), `numberOfLeadingZeros(n)`, and `highestOneBit(n)`.",
      },
    ],
    syntaxBlocks: [
      `// 1. Permission bitmasks & RGBA pixel packing
public class BitmaskDemo {
    static final int READ    = 1 << 0; // 0001
    static final int WRITE   = 1 << 1; // 0010
    static final int EXECUTE = 1 << 2; // 0100

    public static void main(String[] args) {
        int perms = READ | WRITE;            // Grant READ & WRITE
        boolean canWrite = (perms & WRITE) != 0;
        perms &= ~WRITE;                     // Revoke WRITE
        perms ^= EXECUTE;                    // Toggle EXECUTE

        System.out.printf("canWrite=%b finalPerms=%s%n",
                canWrite, Integer.toBinaryString(perms));

        // Unpack ARGB color (0xFF336699)
        int argb = 0xFF336699;
        int red = (argb >>> 16) & 0xFF;
        int green = (argb >>> 8) & 0xFF;
        int blue = argb & 0xFF;
        System.out.printf("RGB = (%d, %d, %d)%n", red, green, blue);
    }
}`,
      `// 2. Overflow-safe midpoint & power-of-two checks
public class BitTricks {
    static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    public static void main(String[] args) {
        int low = 1_500_000_000, high = 2_000_000_000;
        int safeMid = (low + high) >>> 1; // No negative overflow!
        System.out.println("Safe Mid: " + safeMid);
        System.out.println("64 pow2?  " + isPowerOfTwo(64));
        System.out.println("Set bits in 29: " + Integer.bitCount(29));
    }
}`,
    ],
    examples:
      "Example 1 — HashMap Hash Spreading:\nint h = key.hashCode();\nint spread = h ^ (h >>> 16);\n// Output: Mixes upper 16 bits into lower 16 bits to prevent bucket collisions\n\nExample 2 — Finding the Single Non-Duplicate Number via XOR:\nint[] nums = {4, 1, 2, 1, 2};\nint unique = 0;\nfor (int x : nums) unique ^= x;\n// Output: 4 (since a ^ a == 0 and a ^ 0 == a)\n\nExample 3 — Checking Power of 2:\nSystem.out.println((16 & 15) == 0);\n// Output: true",
    practicalDemo:
      "1. Implement a 4-permission flags system (`VIEW`, `CREATE`, `EDIT`, `DELETE`) using bitmasks and write helper methods `hasPermission`, `grant`, and `revoke`.\n2. Pack four bytes `(192, 168, 1, 10)` into a single 32-bit `int` IPv4 address using `<<` and `|`, then unpack them back using `>>>` and `& 0xFF`.\n3. Verify `(Integer.MAX_VALUE + Integer.MAX_VALUE) >>> 1` in JShell vs `/ 2`.",
    realWorldUseCases:
      "Java `EnumSet` (`RegularEnumSet` packs up to 64 enum constants into one `long` bitmask!), `HashMap` table sizing (`tableSizeFor`), PNG/JPEG binary decoders, IP subnet CIDR matching, and `java.nio.file` POSIX mode masks.",
    summary:
      "Pack boolean flags with `|` and `&`, extract unsigned bit fields with `>>>` and `& 0xFF`, wrap bitwise expressions in parentheses, and leverage `Integer.bitCount()` and power-of-two identities for $O(1)$ bit math.",
  },

  "Modern Switch Expressions and Pattern Matching": {
    introduction:
      "For decades, Java's classic `switch` statement suffered from accidental fall-through bugs whenever a developer forgot `break`, verbose variable initialization before the `switch`, and zero support for branching on object types. Starting in Java 14 (**Switch Expressions** with `->` and `yield`) and culminating in **Java 21 Pattern Matching for `switch`** (JEP 441), `switch` has been transformed into a type-safe, exhaustive expression powerhouse.\n\nYou can now return values directly from `switch`, match multiple comma-separated labels per arm, inspect an object's runtime type and bind a scoped variable in one step, and add `when` guards—while the compiler checks at build time that no enum or `sealed` subtype case was forgotten.",
    explanation:
      "### How It Works\n- **Arrow Syntax (`->`) & Multi-Labels:** `case \"MON\", \"TUE\" -> \"Weekday\";` executes *only* the matched arm with zero fall-through—no `break` statements required.\n- **Returning Values & `yield`:** Assigning `int fee = switch (tier) { ... };` turns `switch` into an expression. Single-expression arms return directly; multi-line `{ ... }` blocks return a value using `yield`.\n- **Java 21 Pattern Matching & `when` Guards:** Instead of ugly `if (obj instanceof String s) ... else if ...` chains, write `case String s when !s.isBlank() -> ...` and `case null -> ...` directly inside `switch`.\n- **Compiler Exhaustiveness Checking:** When switching over an `enum` or a Java 17 `sealed` interface/class hierarchy (or returning a value), `javac` rejects the build if any possible case is unhandled.\n\n### Key Comparison / Rules\n- **Switch Statement vs Switch Expression:** A `switch` *expression* (assigned to a variable or returned) **must** cover every possible input (`default` or exhaustive enum/sealed cases); a standalone `switch` *statement* does not.\n- **Never Mix `->` and `:` in the Same `switch`:** Pick modern arrow syntax (`->`) for all new Java 14+ code.\n- **`case null` Handling (Java 21+):** Traditional `switch` throws `NullPointerException` if the selector is `null`. Java 21 lets you explicitly add `case null -> ...` or `case null, default -> ...`.\n\n### Common Mistakes & Fixes\n- **Using `return` Instead of `yield` Inside a Switch Expression Block:** Inside `switch` expressions, `return` exits the *enclosing method*, whereas `yield` yields a value for the `switch` expression (and `return` isn't even allowed inside expression blocks!). Fix: Use `yield value;`.\n- **Unreachable Guarded/Subtypes Order (Pattern Dominance):** Placing `case Object o -> ...` *before* `case String s -> ...` triggers a compile error because `Object` dominates `String`. Fix: Order specific subtypes and `when` guards before general/unguarded patterns.",
    concepts: [
      {
        term: "Arrow Case Labels (->)",
        detail: "Introduced in Java 14, arrow labels allow comma-separated constants (`case 1, 2, 3 ->`) and automatically isolate each branch. Fall-through bugs from missing `break` keywords are structurally impossible.",
      },
      {
        term: "yield Keyword",
        detail: "Context-sensitive keyword used inside a multi-statement `{ ... }` block of a `switch` expression to produce the branch's resulting value. Single-line arrow branches omit `yield` and evaluate the expression directly.",
      },
      {
        term: "Exhaustiveness Verification",
        detail: "When `switch` produces a value, `javac` proves that every possible input matches an arm. Combined with `enum` or `sealed` types, adding a new variant triggers an immediate compile error at every switch site that forgot to handle it.",
      },
      {
        term: "Type Patterns & when Guards (Java 21)",
        detail: "Allows switching over `Object` or sealed hierarchies with type patterns (`case Integer i when i > 0 -> ...`). The pattern variable `i` is automatically cast and scoped strictly to that branch.",
      },
      {
        term: "Null Selector Support",
        detail: "In Java 21, `case null ->` (or `case null, default ->`) handles `null` inputs cleanly inside the `switch` instead of requiring a separate `if (x == null)` check before entering.",
      },
    ],
    syntaxBlocks: [
      `// 1. Java 14+ Switch Expression with multi-labels and yield
public class SwitchExprDemo {
    enum Plan { FREE, PRO, ENTERPRISE }

    static int calculateSeats(Plan plan, boolean annual) {
        return switch (plan) {
            case FREE -> 1;
            case PRO -> {
                int bonus = annual ? 2 : 0;
                yield 5 + bonus; // yield returns value from block
            }
            case ENTERPRISE -> 100;
        }; // No default needed: enum cases are exhaustive!
    }

    public static void main(String[] args) {
        System.out.println("Pro Annual Seats: " + calculateSeats(Plan.PRO, true));
    }
}`,
      `// 2. Java 21 Pattern Matching switch with guarded 'when' & null case
public class PatternSwitchDemo {
    static String describe(Object obj) {
        return switch (obj) {
            case null -> "Missing value";
            case Integer i when i < 0 -> "Negative int: " + i;
            case Integer i -> "Non-negative int: " + i;
            case String s when s.isBlank() -> "Blank string";
            case String s -> "Text(" + s.length() + "): " + s;
            default -> "Other type: " + obj.getClass().getSimpleName();
        };
    }

    public static void main(String[] args) {
        System.out.println(describe(null));
        System.out.println(describe(-5));
        System.out.println(describe("VINIX Java 21"));
    }
}`,
    ],
    examples:
      "Example 1 — HTTP Status Grouping:\nString category = switch (statusCode) {\n    case 200, 201, 204 -> \"Success\";\n    case 400, 401, 403, 404 -> \"Client Error\";\n    case 500, 502, 503 -> \"Server Error\";\n    default -> \"Other (\" + statusCode + \")\";\n};\n// Output: Clean expression without mutable temp variables\n\nExample 2 — Record Pattern Deconstruction (Java 21):\n// record Point(int x, int y) {}\n// switch (shape) { case Point(int x, int y) when x == y -> ... }",
    practicalDemo:
      "1. Refactor a legacy multi-`if/else` shipping rate calculator into a single `switch` expression returning a `BigDecimal` fee.\n2. Write a `switch (obj)` method in Java 21 handling `null`, `String`, `Integer` (`when i > 100`), `double[]`, and `default`.\n3. Delete one `enum` branch from an exhaustive `switch` and verify that `javac` refuses to compile.",
    realWorldUseCases:
      "AST/JSON token evaluators, domain event dispatchers in Spring/Kafka consumers, HTTP error-to-response mappers, and algebraic data type (ADT) state machines using `sealed` interfaces.",
    summary:
      "Adopt Java 14+ arrow `switch` expressions with `yield` to eliminate fall-through bugs, and leverage Java 21 pattern matching (`when` guards, `case null`, exhaustive `enum`/`sealed` checks) for clean, compiler-verified branching.",
  },

  "Loop Patterns, Labels, and Flow Control": {
    introduction:
      "Loops drive matrix traversals, retry backoffs, pagination cursors, and streaming batch processors—and small errors inside loop headers or exit conditions produce infinite hangs, off-by-one `IndexOutOfBoundsException` crashes, or duplicate processing. Writing clean loops means matching the exact loop construct (`for`, enhanced `for-each`, `while`, `do-while`) to the problem's termination rule.\n\nJava also supports **labeled `break` and `continue` statements**, enabling clean single-step exits from deeply nested grid searches without ugly boolean flag variables scattered across outer scopes.",
    explanation:
      "### How It Works\n- **Choosing the Right Loop:**\n  - **Standard `for`:** Best when you need an explicit index `i`, reverse iteration (`i--`), or step size (`i += 2`).\n  - **Enhanced `for-each`:** Cleanest and safest for reading arrays and `Iterable` collections—eliminates index typos.\n  - **`while`:** Event-driven or sentinel loops where iteration count isn't known upfront (`while ((line = br.readLine()) != null)`).\n  - **`do-while`:** Menu prompts or retry attempts that must execute *at least once* before checking the condition.\n- **Labeled `break` & `continue`:** A plain `break` exits only the *innermost* loop. Placing a label (`outer: for (...)`) lets `break outer;` exit multi-level nested loops cleanly.\n- **Loop Invariants & Off-by-One Safety:** Use half-open ranges `[0, n)` (`for (int i = 0; i < arr.length; i++)`) so loop iteration count equals `end - start`.\n\n### Key Comparison / Rules\n- **Never Mutate a Collection Inside `for-each`:** Calling `list.remove(x)` inside `for (var x : list)` throws `ConcurrentModificationException`! Fix: Use `list.removeIf(...)` or `Iterator.remove()`.\n- **Avoid Floating-Point Loop Counters:** `for (double x = 0.0; x != 1.0; x += 0.1)` loops infinitely because binary `0.1` never lands exactly on `1.0`! Fix: Loop with an `int` step counter and multiply (`i * 0.1`).\n- **Prefer Helper Methods Over Deep Labeled Loops:** Extracting a nested search into a helper method with early `return` is often even clearer than `break outer;`.\n\n### Common Mistakes & Fixes\n- **Accidental Semicolon After Header:** `for (int i = 0; i < 5; i++); { work(); }` runs an empty loop 5 times and executes `{ work(); }` only once! Fix: Never put `;` after `for (...)` or `while (...)`.\n- **Forgetting Loop Variable Advance Before `continue`:** In a `while` loop, calling `continue` *before* `i++` causes an infinite loop! Fix: Increment before `continue` or prefer a `for` loop where the update step always runs.",
    concepts: [
      {
        term: "Half-Open Interval [0, length)",
        detail: "Starting indices at `0` and looping with `< length` guarantees exact iteration count matching array length and prevents off-by-one boundary violations.",
      },
      {
        term: "Enhanced for-each Loop",
        detail: "Iterates sequentially over arrays and any `Iterable<T>` without exposing an index variable. Internally compiles to an index loop on arrays or an `Iterator` loop on collections.",
      },
      {
        term: "Labeled break & continue",
        detail: "Prefixing an outer loop with `label:` allows `break label;` to exit nested loops immediately or `continue label;` to advance the outer loop directly—eliminating boolean escape flags.",
      },
      {
        term: "Sentinel Loop Pattern",
        detail: "A `while` loop that reads input or polls a queue until a special termination marker (such as `null`, `\"quit\"`, or `-1`) arrives.",
      },
      {
        term: "Iterator Fail-Fast Guard",
        detail: "Collections track a `modCount` counter; structurally modifying a `List` or `Set` directly inside an active `for-each` loop triggers `ConcurrentModificationException`. Use `Iterator.remove()` or `Collection.removeIf()` instead.",
      },
    ],
    syntaxBlocks: [
      `// 1. Labeled break in 2D search & safe sentinel while loop
import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

public class LoopPatternsDemo {
    public static void main(String[] args) {
        int[][] grid = {{1, 4, 9}, {12, 7, 3}, {5, 8, 2}};
        int target = 7;

        search:
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[r].length; c++) {
                if (grid[r][c] == target) {
                    System.out.printf("Found %d at (%d, %d)%n", target, r, c);
                    break search; // Exits BOTH loops cleanly
                }
            }
        }

        // Safe structural removal while iterating
        List<Integer> scores = new ArrayList<>(List.of(45, 82, 30, 91));
        Iterator<Integer> it = scores.iterator();
        while (it.hasNext()) {
            if (it.next() < 50) {
                it.remove(); // Safe! (Or use scores.removeIf(s -> s < 50))
            }
        }
        System.out.println("Passing scores: " + scores);
    }
}`,
      `// 2. Integer-indexed floating steps & do-while retry pattern
public class RetryLoopDemo {
    public static void main(String[] args) {
        // Safe decimal steps using integer counter (no 0.1 + 0.2 drift!)
        for (int step = 0; step <= 5; step++) {
            double rate = step * 0.2;
            System.out.printf("Step %d -> %.1f%n", step, rate);
        }

        int attempt = 0;
        boolean connected = false;
        do {
            attempt++;
            connected = (attempt == 3); // Simulate success on attempt 3
            System.out.println("Attempt " + attempt + " connected=" + connected);
        } while (!connected && attempt < 3);
    }
}`,
    ],
    examples:
      "Example 1 — Reverse Array Traversal Without Out-of-Bounds:\nint[] a = {10, 20, 30};\nfor (int i = a.length - 1; i >= 0; i--) System.out.print(a[i] + \" \");\n// Output: 30 20 10\n\nExample 2 — Sentinel Stream Reading:\n// String line;\n// while ((line = reader.readLine()) != null) { process(line); }\n\nExample 3 — Two-Pointer Palindrome Loop:\nint l = 0, r = s.length() - 1;\nwhile (l < r && s.charAt(l) == s.charAt(r)) { l++; r--; }",
    practicalDemo:
      "1. Write a nested matrix search using a labeled `break outer;` and verify it stops immediately on the first match.\n2. Reproduce `ConcurrentModificationException` by removing from an `ArrayList` inside `for-each`, then fix it with `removeIf`.\n3. Implement a `do-while` exponential backoff retry loop capping at 4 attempts.",
    realWorldUseCases:
      "Database cursor pagination (`hasMore`), two-pointer and sliding-window algorithms, retry-with-backoff HTTP clients, and frame-by-frame game/simulation loops.",
    summary:
      "Match loop constructs to termination needs (`for` for indices, `for-each` for safe reads, `while` for sentinels, `do-while` for ≥1 run), use integer counters instead of floating-point steps, and remove elements safely via `Iterator` or `removeIf`.",
  },

  "String Pool, intern(), and Encoding": {
    introduction:
      "Strings account for 25%–40% of heap memory in typical enterprise Java applications. To tame that footprint, the JVM maintains a special **String Intern Pool (`StringTable`)** inside the heap, and since Java 9 introduced **Compact Strings**—storing Latin-1 strings in 1 byte per character instead of 2-byte UTF-16!\n\nAt the same time, modern apps process emojis, accented characters, and multi-line SQL/JSON payloads. Understanding **UTF-16 `char` vs Unicode code points**, **`String.intern()`**, and **Java 15+ Text Blocks (`\"\"\"`)** keeps both memory usage low and international text corruption-free.",
    explanation:
      "### How It Works\n- **The String Pool (`StringTable`):** Compile-time string literals (`\"VINIX\"`) and compile-time constant expressions (`\"VI\" + \"NIX\"`) are automatically placed in the JVM's shared String Pool. Calling `new String(\"VINIX\")` bypasses the pool and forces a duplicate object on the regular Heap.\n- **`String.intern()`:** Checks if an equal string exists in the String Pool. If yes, it returns the pooled reference; if no, it adds this string to the pool and returns it. Useful only for bounded repeated keys (like country codes), *never* unbounded user inputs!\n- **Java 9 Compact Strings:** Internally, `String` switched from `char[]` (2 bytes/char) to `byte[] value` plus a 1-byte `coder` flag (`LATIN1` = 1 byte/char vs `UTF16` = 2 bytes/char), cutting typical English/JSON string RAM nearly in half.\n- **UTF-16 Code Units vs Unicode Code Points:** Java `char` is 16 bits, so emojis like `🚀` (`U+1F680`) occupy **two** `char`s (a surrogate pair)! `\"🚀\".length()` returns **`2`**, whereas `\"🚀\".codePointCount(0, 2)` returns **`1`**.\n- **Java 15+ Text Blocks (`\"\"\"`):** Clean multi-line JSON, SQL, and HTML literals without ugly `\\n\" + \"` concatenation, automatically stripping common leading indentation.\n\n### Key Comparison / Rules\n- **Java 18+ Default UTF-8 (JEP 400):** Before Java 18, `Charset.defaultCharset()` depended on the host OS (e.g., Windows-1252 vs UTF-8). Always specify `StandardCharsets.UTF_8` explicitly on older LTS JDKs (17) when converting `byte[]` <-> `String`!\n- **Never `intern()` Arbitrary User Strings:** Flooding the fixed-bucket `StringTable` with millions of unique UUIDs or URLs degrades JVM lookup performance and causes GC pauses.\n\n### Common Mistakes & Fixes\n- **Calling `new String(bytes)` Without Charset:** `str.getBytes()` uses platform default encoding, corrupting `₹` or `é` across Windows/Linux servers. Fix: Always write `str.getBytes(StandardCharsets.UTF_8)` and `new String(bytes, StandardCharsets.UTF_8)`.\n- **Splitting Strings Containing Emojis via `charAt` / `substring(0, 1)`:** Slicing a surrogate pair in half produces broken `` characters. Fix: Iterate via `.codePoints()` when handling arbitrary Unicode.",
    concepts: [
      {
        term: "StringTable (String Pool)",
        detail: "A JVM-managed hash table on the Heap holding deduplicated canonical `String` instances for literals and `.intern()` calls. It avoids storing thousands of identical constant strings like `\"SUCCESS\"` or `\"UTF-8\"`.",
      },
      {
        term: "String.intern()",
        detail: "Looks up or inserts a dynamically created `String` into the String Pool and returns the canonical reference. Useful for controlled high-repetition metadata strings, but harmful if called on unbounded unique data.",
      },
      {
        term: "Java 9 Compact Strings",
        detail: "An internal JVM optimization storing pure ISO-8859-1 strings in a 1-byte-per-char `byte[]` instead of 2-byte UTF-16 `char[]`. It transparently reduces heap usage and GC pressure without changing any public `String` API.",
      },
      {
        term: "Surrogate Pairs & Code Points",
        detail: "Unicode characters above `U+FFFF` (emojis, historical scripts) require two 16-bit Java `char`s (a high and low surrogate). Use `str.codePointCount(0, str.length())` and `str.codePoints()` for accurate character counting.",
      },
      {
        term: "Java 15+ Text Blocks",
        detail: "Multi-line string literals delimited by triple quotes `\"\"\"` that preserve newlines and strip incidental left margin indentation based on the closing delimiter's column.",
      },
    ],
    syntaxBlocks: [
      `// 1. String Pool, intern(), UTF-8 bytes, and Unicode code points
import java.nio.charset.StandardCharsets;

public class StringPoolEncodingDemo {
    public static void main(String[] args) {
        String a = "VINIX";
        String b = "VI" + "NIX";             // Compile-time constant -> pooled!
        String c = new String("VINIX");      // Separate Heap object
        String d = c.intern();               // Canonical pooled reference

        System.out.println("a == b: " + (a == b)); // true
        System.out.println("a == c: " + (a == c)); // false
        System.out.println("a == d: " + (a == d)); // true

        String rocket = "🚀";
        System.out.println("char length: " + rocket.length()); // 2 (surrogate pair)
        System.out.println("code points: " + rocket.codePointCount(0, rocket.length())); // 1

        byte[] utf8 = "₹500 🚀".getBytes(StandardCharsets.UTF_8);
        String decoded = new String(utf8, StandardCharsets.UTF_8);
        System.out.println("UTF-8 roundtrip: " + decoded + " (" + utf8.length + " bytes)");
    }
}`,
      `// 2. Java 15+ Text Blocks for clean JSON & SQL payloads
public class TextBlockDemo {
    public static void main(String[] args) {
        String sql = """
                SELECT id, email, role
                FROM users
                WHERE status = 'ACTIVE'
                ORDER BY created_at DESC;
                """;

        String json = """
                {
                  "course": "%s",
                  "chapters": %d
                }
                """.formatted("Java", 60);

        System.out.println(sql);
        System.out.println(json);
    }
}`,
    ],
    examples:
      "Example 1 — Runtime Concatenation Bypasses Pool:\nString part = \"VI\";\nString runtime = part + \"NIX\";\nSystem.out.println(runtime == \"VINIX\");\n// Output: false (unless .intern() is called)\n\nExample 2 — Reversing String Safely with Code Points:\nString s = \"Hi🚀\";\nint[] cps = s.codePoints().toArray();\nStringBuilder sb = new StringBuilder();\nfor (int i = cps.length - 1; i >= 0; i--) sb.appendCodePoint(cps[i]);\n// Output: 🚀iH (whereas new StringBuilder(s).reverse() handles surrogate pairs too!)\n\nExample 3 — Text Block Stripping Incidental Indent:\n// Closing \"\"\" column controls baseline whitespace",
    practicalDemo:
      "1. Compare `==` on literal strings, compile-time constant concatenation, `new String(...)`, and `.intern()`.\n2. Measure UTF-8 byte lengths of ASCII (`\"abc\"`), INR (`\"₹\"`), and emoji (`\"🚀\"`) via `getBytes(StandardCharsets.UTF_8)`.\n3. Format a multi-line JSON template using a Java 15+ text block with `.formatted(...)`.",
    realWorldUseCases:
      "XML/JSON parsers (`Jackson`) interning repeated field names, multilingual SaaS backends enforcing explicit `UTF_8` everywhere, and SQL/GraphQL queries written cleanly with Java Text Blocks.",
    summary:
      "Understand how `StringTable` deduplicates literals, avoid abusing `intern()` on unbounded data, always specify `StandardCharsets.UTF_8` when encoding bytes, count Unicode characters via `codePoints()`, and use Text Blocks for multi-line templates.",
  },

  "Regular Expressions with Pattern and Matcher": {
    introduction:
      "Whenever you validate emails, extract invoice numbers from PDFs, redact credit card digits from logs, or parse structured log lines, **Regular Expressions (Regex)** provide concise pattern matching. In Java, `java.util.regex` powers regex through two core classes: **`Pattern`** (the compiled finite-state machine) and **`Matcher`** (the stateful engine scanning a specific input string).\n\nWhile `String.matches(...)` looks tempting for one-liners, calling it inside a loop recompiles the regex on every iteration and silently anchors the entire string! Mastering `Pattern.compile` reuse, **`find()` vs `matches()`**, **named capturing groups**, and avoiding **catastrophic backtracking (ReDoS)** is essential for production Java.",
    explanation:
      "### How It Works\n- **`Pattern` Compilation & Reuse:** `private static final Pattern EMAIL_RX = Pattern.compile(\"...\");` compiles the regex once into an immutable thread-safe `Pattern` constant.\n- **`Matcher.matches()` vs `Matcher.find()` vs `Matcher.lookingAt()`:**\n  - `matches()` succeeds only if the **entire** input string matches from start to finish.\n  - `find()` scans forward for the *next* substring match—call it in a `while (m.find())` loop to extract all occurrences!\n  - `lookingAt()` checks only from index `0` onward.\n- **Capturing Groups & Named Groups:** Wrap sub-patterns in `(...)` or `(?<name>...)` and extract them with `m.group(1)` or `m.group(\"name\")`.\n- **Greedy vs Reluctant Quantifiers:** `*` and `+` are *greedy* (eat as much as possible); appending `?` (`*?`, `+?`) makes them *reluctant/lazy* (stop at the earliest closing delimiter).\n\n### Key Comparison / Rules\n- **Always Cache `Pattern` as `static final`:** `str.matches(regex)` and `str.split(regex)` recompile a fresh `Pattern` on every call (except single-char splits in modern JDKs).\n- **Double-Escaping in Strings vs Text Blocks:** Inside Java string literals, regex backslashes must be doubled (`\"\\\\d+\"` for digits, `\"\\\\s+\"` for whitespace).\n- **ReDoS (Catastrophic Backtracking) Defense:** Nested quantifiers like `(a+)+$` can hang a thread for minutes on crafted malicious input! Keep quantifiers unambiguous, use possessive quantifiers (`++`) or atomic groups (`(?>...)`), and validate max input length first.\n\n### Common Mistakes & Fixes\n- **Expecting `matches()` to Find a Substring:** `Pattern.compile(\"\\\\d+\").matcher(\"id=42\").matches()` returns **`false`** because `id=` doesn't match `\\d+`! Fix: Use `m.find()` to locate substrings.\n- **Forgetting `Pattern.quote()` for Literal User Input:** Passing user search text like `\"C++\"` or `\"$10\"` into `replaceAll` or `compile` treats `+` and `$` as regex metacharacters! Fix: Wrap literal search strings with `Pattern.quote(text)` and replacements with `Matcher.quoteReplacement(rep)`.",
    concepts: [
      {
        term: "Compiled Pattern Reuse",
        detail: "`Pattern` is immutable, thread-safe, and relatively expensive to compile. Storing compiled patterns in `private static final` fields eliminates repeated compilation overhead across millions of requests.",
      },
      {
        term: "find() vs matches()",
        detail: "`Matcher.matches()` anchors implicitly to the entire string (`^...$`), whereas `Matcher.find()` searches sequentially for every matching substring. Calling `m.group()` before a successful `find()` or `matches()` throws `IllegalStateException`.",
      },
      {
        term: "Named Capturing Groups",
        detail: "Syntax `(?<year>\\d{4})-(?<month>\\d{2})` assigns readable names to matched substrings. Calling `m.group(\"year\")` avoids fragile numeric index shifts when patterns evolve.",
      },
      {
        term: "Greedy vs Reluctant Quantifiers",
        detail: "Greedy `.*` matches up to the *last* possible delimiter (e.g., spanning across multiple HTML tags), while reluctant `.*?` stops at the *first* delimiter. Choosing the right quantifier prevents over-matching.",
      },
      {
        term: "ReDoS & Safe Quoting",
        detail: "Ambiguous nested quantifiers like `(a+)+` trigger exponential backtracking on non-matching strings. Use `Pattern.quote()` for literal substrings and avoid overlapping quantifiers on untrusted input.",
      },
    ],
    syntaxBlocks: [
      `// 1. Precompiled Pattern, named capturing groups, and find() extraction
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class RegexExtractor {
    private static final Pattern LOG_PATTERN = Pattern.compile(
            "(?<date>\\\\d{4}-\\\\d{2}-\\\\d{2})\\\\s+\\\\[(?<level>INFO|WARN|ERROR)\\\\]\\\\s+(?<msg>.+)"
    );

    public static void main(String[] args) {
        String log = """
                2026-12-04 [INFO] Server started on 8080
                2026-12-04 [ERROR] Timeout calling payment API
                """;

        Matcher m = LOG_PATTERN.matcher(log);
        while (m.find()) {
            System.out.printf("Date=%s | Level=%s | Msg=%s%n",
                    m.group("date"), m.group("level"), m.group("msg"));
        }
    }
}`,
      `// 2. Redacting sensitive data with Matcher.replaceAll & Pattern.quote
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class RegexRedaction {
    private static final Pattern CARD_RX = Pattern.compile("\\\\b(\\\\d{4})-\\\\d{4}-\\\\d{4}-(\\\\d{4})\\\\b");

    public static void main(String[] args) {
        String text = "Paid via 4111-2222-3333-4444 today.";
        String masked = CARD_RX.matcher(text).replaceAll("$1-****-****-$2");
        System.out.println(masked); // Paid via 4111-****-****-4444 today.

        String userQuery = "$100+";
        System.out.println("Escaped literal regex: " + Pattern.quote(userQuery));
        System.out.println("Safe replacement: " + Matcher.quoteReplacement("$99"));
    }
}`,
    ],
    examples:
      "Example 1 — Case-Insensitive Whole-String Match:\nPattern hexRx = Pattern.compile(\"^#[0-9A-F]{6}$\", Pattern.CASE_INSENSITIVE);\nSystem.out.println(hexRx.matcher(\"#1a2b3c\").matches());\n// Output: true\n\nExample 2 — Java 9+ Lambda in Matcher.replaceAll:\nString res = Pattern.compile(\"\\\\b[a-z]\").matcher(\"hello world\").replaceAll(mr -> mr.group().toUpperCase());\n// Output: Hello World\n\nExample 3 — Reluctant vs Greedy Tag Match:\nPattern.compile(\"<.*?>\").matcher(\"<b>hi</b>\").find(); // Matches \"<b>\" only, not whole string",
    practicalDemo:
      "1. Write a precompiled `Pattern` to extract all `key=value` pairs from a query string using `while (m.find())`.\n2. Use `Matcher.replaceAll(matchResult -> ...)` (Java 9+) to mask email usernames (`alice@vinix.edu` -> `a***@vinix.edu`).\n3. Compare `Pattern.compile(\"\\\\d+\").matcher(\"v2\").matches()` vs `.find()` in JShell.",
    realWorldUseCases:
      "Spring validation annotations (`@Pattern`), log-scrubbing PII filters (redacting SSNs/cards before writing to Elasticsearch), compiler lexers, and URL route extractors.",
    summary:
      "Precompile `Pattern` constants as `static final`, distinguish whole-string `matches()` from substring `find()`, use named groups for clarity, quote untrusted literals, and guard against backtracking traps.",
  },

  "Multidimensional and Jagged Arrays": {
    introduction:
      "Not all data fits into a flat 1D list—spreadsheets, image pixel grids, adjacency matrices for graphs, and game boards require **2D and multidimensional arrays**. Unlike C/C++, where `int m[3][4]` allocates one single contiguous 12-element block, Java models multidimensional arrays as **arrays of object references to sub-arrays**.\n\nThat single architectural design gives Java remarkable flexibility: rows can have different lengths (**jagged / ragged arrays**), rows can even be `null` or swapped in $O(1)$ pointer operations—while demanding care when copying matrices so mutating a clone doesn't silently mutate the original!",
    explanation:
      "### How It Works\n- **Array of Arrays Memory Layout:** Declaring `int[][] matrix = new int[3][4];` allocates an outer `int[][]` array of length `3` whose slots point to three separate 1D `int[4]` arrays on the Heap.\n- **Jagged (Ragged) Arrays:** You can allocate only the outer dimension first (`int[][] jagged = new int[3][];`) and instantiate each row independently (`jagged[0] = new int[2]; jagged[1] = new int[5];`)—ideal for triangular Pascal triangles or variable-length adjacency lists.\n- **Traversing Rectangular vs Jagged Grids:** Always bound inner loops by `grid[r].length`, *never* a hardcoded column count or `grid[0].length`, so asymmetric rows never trigger `ArrayIndexOutOfBoundsException`.\n\n### Key Comparison / Rules\n- **Shallow `clone()` vs Deep Copy on 2D Arrays:** Calling `matrix.clone()` or `Arrays.copyOf(matrix, matrix.length)` only copies the outer row references! Mutating `copy[0][0]` mutates `matrix[0][0]` too! Fix: Loop over rows and copy each row individually (`copy[r] = matrix[r].clone()`).\n- **`Arrays.toString` vs `Arrays.deepToString`:** `Arrays.toString(matrix)` prints memory addresses like `[[I@15db9742...`; always use `Arrays.deepToString(matrix)` and `Arrays.deepEquals(a, b)` for 2D+ arrays.\n- **Row-Major Traversal Locality:** Iterating `row` in the outer loop and `col` in the inner loop keeps each 1D row array sequential in CPU cache.\n\n### Common Mistakes & Fixes\n- **Forgetting to Initialize Inner Rows in Jagged Arrays:** Accessing `jagged[0][0]` after `new int[3][]` throws `NullPointerException` because every outer slot defaults to `null`. Fix: Allocate each `jagged[r] = new int[size]` first.\n- **Assuming Square Dimensions (`grid.length == grid[0].length`):** Fails on `3x5` matrices or empty `0x0` grids. Fix: Guard `grid.length == 0` and use `grid[r].length`.",
    concepts: [
      {
        term: "Array of References Layout",
        detail: "In Java, `int[][]` is literally an array of `int[]` references rather than a single contiguous 2D block. This allows independent row resizing, $O(1)$ row swapping, and ragged shapes.",
      },
      {
        term: "Jagged (Ragged) Arrays",
        detail: "A 2D array whose sub-arrays have varying lengths, created by omitting the second bracket size (`new int[n][]`) and allocating each row separately. It saves memory for triangular matrices and sparse bucket tables.",
      },
      {
        term: "Deep Copy vs Shallow Row Copy",
        detail: "Because `matrix.clone()` only duplicates the outer `int[][]` pointer array, both arrays share the exact same row arrays. A true deep copy must clone each row independently.",
      },
      {
        term: "Arrays.deepToString & deepEquals",
        detail: "Recursive utility methods in `java.util.Arrays` that format or compare nested arrays to arbitrary depth rather than stopping at inner object references.",
      },
      {
        term: "Diagonal & Transpose Indexing",
        detail: "In an `N x N` matrix, main diagonal elements satisfy `r == c`, anti-diagonal elements satisfy `r + c == N - 1`, and transposing swaps `matrix[r][c]` with `matrix[c][r]`.",
      },
    ],
    syntaxBlocks: [
      `// 1. Rectangular matrix, transpose, and deep copy
import java.util.Arrays;

public class MatrixDemo {
    static int[][] deepCopy(int[][] src) {
        int[][] copy = new int[src.length][];
        for (int r = 0; r < src.length; r++) {
            copy[r] = src[r] == null ? null : Arrays.copyOf(src[r], src[r].length);
        }
        return copy;
    }

    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6}
        };
        int[][] cloned = deepCopy(mat);
        cloned[0][0] = 99;

        System.out.println("Original: " + Arrays.deepToString(mat));    // [[1, 2, 3], [4, 5, 6]]
        System.out.println("Cloned:   " + Arrays.deepToString(cloned)); // [[99, 2, 3], [4, 5, 6]]
    }
}`,
      `// 2. Jagged (Pascal Triangle) array allocation & safe traversal
import java.util.Arrays;

public class JaggedPascal {
    public static void main(String[] args) {
        int rows = 5;
        int[][] pascal = new int[rows][];
        for (int r = 0; r < rows; r++) {
            pascal[r] = new int[r + 1];
            pascal[r][0] = 1;
            pascal[r][r] = 1;
            for (int c = 1; c < r; c++) {
                pascal[r][c] = pascal[r - 1][c - 1] + pascal[r - 1][c];
            }
        }
        for (int[] row : pascal) {
            System.out.println(Arrays.toString(row));
        }
    }
}`,
    ],
    examples:
      "Example 1 — Matrix Multiplication Core Loop:\n// C[r][c] += A[r][k] * B[k][c]\nfor (int r = 0; r < aRows; r++)\n  for (int k = 0; k < aCols; k++)\n    for (int c = 0; c < bCols; c++) C[r][c] += A[r][k] * B[k][c];\n// Output: k-middle loop order maximizes CPU cache hits on row B[k]!\n\nExample 2 — 3D Cube Allocation:\nint[][][] voxel = new int[4][4][4];\n// Output: 4x4x4 = 64 ints initialized to 0\n\nExample 3 — Deep Equality Comparison:\nSystem.out.println(Arrays.deepEquals(new int[][]{{1,2}}, new int[][]{{1,2}}));\n// Output: true",
    practicalDemo:
      "1. Build a `3x4` matrix, transpose it into a `4x3` matrix, and print both using `Arrays.deepToString()`.\n2. Demonstrate how shallow `Arrays.copyOf(mat, mat.length)` leaks mutations between two 2D matrices, then fix it with row-by-row cloning.\n3. Generate a 6-row Pascal's Triangle using a jagged array.",
    realWorldUseCases:
      "Image convolution kernels (3x3 Gaussian blur), dynamic programming DP tables (`dp[i][w]` in Knapsack/Edit Distance), seat reservation maps (rows with varying seat counts), and graph adjacency arrays.",
    summary:
      "Java 2D arrays are arrays of row references supporting jagged shapes; always loop up to `grid[r].length`, copy rows individually for deep clones, and inspect matrices with `Arrays.deepToString` / `deepEquals`.",
  },

  "java.util.Arrays Utility Deep Dive": {
    introduction:
      "Rewriting sorting loops, linear scans, array equality checks, and resizing helpers by hand wastes time and invites off-by-one bugs. The standard library's **`java.util.Arrays`** utility class provides battle-tested, JVM-intrinsic-accelerated operations for sorting, binary searching, copying, comparing, filling, and streaming arrays.\n\nKnowing the subtle behavioral guarantees—like **Dual-Pivot Quicksort** vs **TimSort**, **`binarySearch` negative insertion points**, **`Arrays.asList` fixed-size traps vs `List.of`**, and Java 9+ **`Arrays.mismatch`**—lets you write concise, blazing-fast array logic.",
    explanation:
      "### How It Works\n- **Sorting (`sort` & `parallelSort`):**\n  - Primitive arrays (`int[]`, `double[]`) use **Dual-Pivot Quicksort** ($O(n \\log n)$ average, in-place, not stable).\n  - Object arrays (`String[]`, custom DTOs) use **TimSort** ($O(n \\log n)$ worst-case, **stable**, adaptive to partially sorted runs).\n  - `Arrays.parallelSort()` splits arrays ≥ 8,192 elements across ForkJoinPool threads on multi-core CPUs.\n- **Binary Search (`Arrays.binarySearch`):** Requires the array to be **sorted first**! If found, returns index `>= 0`. If *not* found, returns `-(insertionPoint) - 1` so `-(idx + 1)` tells you *exactly* where to insert the missing element.\n- **Copying & Filling:** `Arrays.copyOf(arr, newLen)` resizes/truncates; `copyOfRange(arr, from, to)` slices half-open `[from, to)`; `Arrays.setAll(arr, i -> i * i)` populates dynamically via lambda.\n- **Comparison & Mismatch (Java 9+):** `Arrays.equals(a, b)` checks content equality; `Arrays.mismatch(a, b)` returns the *first differing index* (or `-1` if identical), utilizing SIMD vector instructions on modern CPUs!\n\n### Key Comparison / Rules\n- **`Arrays.asList(arr)` vs `List.of(arr)`:** `Arrays.asList(strArr)` creates a **fixed-size** list backed by the array (`set()` mutates the array; `add()`/`remove()` throw `UnsupportedOperationException`, and primitives like `int[]` turn into `List<int[]>`!). Prefer `List.of(...)` for immutable lists or `new ArrayList<>(Arrays.asList(...))` for mutable lists.\n- **Custom Object Sorting:** `Arrays.sort(users, Comparator.comparing(User::name))` sorts object arrays cleanly without mutating class natural ordering.\n\n### Common Mistakes & Fixes\n- **Calling `binarySearch` on an Unsorted Array:** Returns garbage or negative numbers even when the value is present! Fix: Sort first or maintain sorted invariants.\n- **Passing `int[]` to `Arrays.asList(nums)`:** `Arrays.asList(new int[]{1, 2, 3})` produces a 1-element `List<int[]>`, NOT `List<Integer>`! Fix: Use `Arrays.stream(nums).boxed().toList()` or `Integer[]`.",
    concepts: [
      {
        term: "Dual-Pivot Quicksort vs TimSort",
        detail: "`Arrays.sort` uses Dual-Pivot Quicksort on primitives (zero extra memory, fast cache locality) and TimSort on objects (preserves relative order of equal elements). Both achieve $O(n \\log n)$ expected performance.",
      },
      {
        term: "binarySearch Insertion Point",
        detail: "When a key is missing from a sorted array, `Arrays.binarySearch` returns `-(insertionPoint) - 1`. Computing `-pos - 1` reveals the exact index where the element belongs to keep the array sorted.",
      },
      {
        term: "Arrays.asList Fixed-Size Trap",
        detail: "Wraps an object array as a `List` view whose length cannot change: `add()` and `remove()` fail, while `set()` writes straight back into the underlying array. Passing a primitive `int[]` wraps the entire array as one element.",
      },
      {
        term: "Arrays.mismatch & compare (Java 9+)",
        detail: "Hardware-vectorized comparison methods returning the first differing element index (`mismatch`) or lexicographical ordering (`compare`). Ideal for fast byte-buffer diffing.",
      },
      {
        term: "Arrays.stream(arr)",
        detail: "Converts `int[]`, `long[]`, `double[]`, or `T[]` directly into specialized `IntStream`/`Stream<T>` pipelines for concise filtering, summing, and boxing.",
      },
    ],
    syntaxBlocks: [
      `// 1. Sorting, binarySearch insertion point, copyOfRange, and mismatch
import java.util.Arrays;

public class ArraysUtilityDemo {
    public static void main(String[] args) {
        int[] scores = {72, 95, 61, 88, 72};
        Arrays.sort(scores); // [61, 72, 72, 88, 95]

        int idx = Arrays.binarySearch(scores, 80);
        int insertAt = (idx >= 0) ? idx : -(idx + 1);
        System.out.println("Sorted: " + Arrays.toString(scores));
        System.out.println("80 would insert at index: " + insertAt); // 3

        int[] topTwo = Arrays.copyOfRange(scores, scores.length - 2, scores.length);
        System.out.println("Top two: " + Arrays.toString(topTwo));

        int diff = Arrays.mismatch(new int[]{1, 2, 3}, new int[]{1, 2, 9});
        System.out.println("First mismatch index: " + diff); // 2
    }
}`,
      `// 2. Arrays.setAll, stream conversion, and safe ArrayList wrapping
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class ArraysBridging {
    public static void main(String[] args) {
        int[] squares = new int[5];
        Arrays.setAll(squares, i -> (i + 1) * (i + 1)); // [1, 4, 9, 16, 25]

        int total = Arrays.stream(squares).sum();
        List<Integer> boxed = Arrays.stream(squares).boxed().toList();

        String[] raw = {"Java", "Go"};
        List<String> mutable = new ArrayList<>(Arrays.asList(raw));
        mutable.add("Rust");

        System.out.println("Total=" + total + ", boxed=" + boxed + ", mutable=" + mutable);
    }
}`,
    ],
    examples:
      "Example 1 — Sorting Subrange Only:\nint[] arr = {9, 5, 1, 8, 2};\nArrays.sort(arr, 1, 4); // Sorts indices [1, 4) -> {9, 1, 5, 8, 2}\n\nExample 2 — Reversing / Custom Comparator on Object Array:\nString[] names = {\"zoe\", \"Bob\", \"alice\"};\nArrays.sort(names, String.CASE_INSENSITIVE_ORDER);\n// Output: [alice, Bob, zoe]\n\nExample 3 — Filling Matrix Rows:\nint[][] grid = new int[3][4];\nfor (int[] row : grid) Arrays.fill(row, -1);",
    practicalDemo:
      "1. Sort a `String[]` case-insensitively with `Arrays.sort(arr, String.CASE_INSENSITIVE_ORDER)` and print with `Arrays.toString`.\n2. Use `Arrays.binarySearch` on a sorted `int[]` to find both an existing number and a missing number's insertion point.\n3. Measure `Arrays.sort` vs `Arrays.parallelSort` on a random 5,000,000-element `int[]` array.",
    realWorldUseCases:
      "Low-latency search indices over sorted static IDs, byte-protocol frame comparison with `Arrays.mismatch`, and backing store resizing inside `ArrayList` (`Arrays.copyOf(elementData, newCapacity)`).",
    summary:
      "Reach for `java.util.Arrays` before hand-coding array loops: sort before `binarySearch`, use `-(idx + 1)` for insertion indices, beware `Arrays.asList` fixed-size and primitive traps, and use `mismatch` / `copyOfRange` for fast slicing and diffing.",
  },

  "Math Class, Randomness, and Debugging Basics": {
    introduction:
      "Whether computing distances, clamping UI values, shuffling playlists, generating cryptographic tokens, or diagnosing a production crash, Java equips you with **`java.lang.Math`**, modern random generators (**`ThreadLocalRandom`**, **`SecureRandom`**, Java 17 **`RandomGenerator`**), and clear **stack trace diagnostics**.\n\nUsing legacy `Math.random()` or `new java.util.Random()` for security tokens—or misreading `Math.abs(Integer.MIN_VALUE)` overflow and `floorMod` negative wraparound—can quietly break security or game physics. Knowing which API belongs where makes your code both safer and cleaner.",
    explanation:
      "### How It Works\n- **`java.lang.Math` & Exact Overflow Math:** Beyond `pow`, `sqrt`, `hypot`, `round`, `ceil`, and `floor`, Java provides `Math.clamp(val, min, max)` (Java 21!), `Math.floorMod(a, b)` (always non-negative for positive `b`—great for cyclic indices!), and `Math.addExact` / `multiplyExact` (throws `ArithmeticException` instead of silently overflowing!).\n- **Three Tiers of Randomness:**\n  1. **`ThreadLocalRandom.current()`:** Fast, contention-free PRNG for simulations, games, and randomized tests.\n  2. **`RandomGenerator` (Java 17+):** Unified interface (`RandomGenerator.of(\"L64X128MixRandom\")`) decoupling algorithms from callers.\n  3. **`SecureRandom`:** Cryptographically strong CSPRNG for passwords, OTPs, session IDs, and API tokens.\n- **Reading Stack Traces Bottom-Up / Top-Down:** The *top* line names the exception type (`NullPointerException` with Java 14+ Helpful NPE messages showing *exactly* which variable was `null`!); the first frame referencing *your* package (`com.vinix...`) pinpoints the exact file and line number.\n\n### Key Comparison / Rules\n- **Never Use `Random` or `Math.random()` for Security/OTPs:** Linear congruential PRNG outputs can be predicted after observing just a couple values! Always use `java.security.SecureRandom` for tokens and passwords.\n- **The `Math.abs(Integer.MIN_VALUE)` Trap:** Because two's complement ranges from `-2,147,483,648` to `+2,147,483,647`, `Math.abs(Integer.MIN_VALUE)` returns **negative `-2147483648`**! Use `Math.absExact` (Java 15+) when overflow must be caught.\n\n### Common Mistakes & Fixes\n- **Truncating `Math.random()` Before Scaling:** Writing `(int) Math.random() * 10` casts `0.xxx` to `0` first, always returning `0`! Fix: Use `ThreadLocalRandom.current().nextInt(0, 10)`.\n- **Ignoring `Caused by:` at the Bottom of Stack Traces:** Wrapped framework exceptions bury the root cause at the bottom under `Caused by:`. Always scroll to the deepest `Caused by:` block.",
    concepts: [
      {
        term: "Math.addExact / multiplyExact",
        detail: "Arithmetic helpers in `java.lang.Math` that throw `ArithmeticException` on 32-bit or 64-bit integer overflow instead of wrapping silently to negative values.",
      },
      {
        term: "Math.floorMod & Math.clamp",
        detail: "`floorMod(-1, 7)` returns `6` (unlike `-1 % 7 == -1`), making cyclic array/clock wrap-around effortless. Java 21's `Math.clamp(value, min, max)` bounds numbers cleanly in one call.",
      },
      {
        term: "ThreadLocalRandom vs SecureRandom",
        detail: "`ThreadLocalRandom.current()` gives fast per-thread PRNG performance without lock contention for simulations and shuffles. `SecureRandom` draws OS entropy (`/dev/urandom`/BCryptGenRandom) for unpredictable cryptographic secrets.",
      },
      {
        term: "Helpful NullPointerExceptions (Java 14+)",
        detail: "Modern JVMs analyze bytecode at crash time to print exact diagnostic messages like `Cannot invoke \"String.length()\" because \"user.email\" is null`, slashing debugging time.",
      },
      {
        term: "jdb & IDE Breakpoint Stepping",
        detail: "Debugger breakpoints pause JVM threads at exact lines to inspect local variables, watch expressions, Step Over (`F8`), and Step Into (`F7`) without cluttering production code with `println`.",
      },
    ],
    syntaxBlocks: [
      `// 1. Exact overflow math, floorMod, Java 21 clamp, and random tiers
import java.security.SecureRandom;
import java.util.Base64;
import java.util.concurrent.ThreadLocalRandom;

public class MathAndRandomDemo {
    private static final SecureRandom CSPRNG = new SecureRandom();

    static String generateToken(int byteLen) {
        byte[] bytes = new byte[byteLen];
        CSPRNG.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    public static void main(String[] args) {
        int clamped = Math.clamp(135, 0, 100);          // 100 (Java 21+)
        int wrappedIdx = Math.floorMod(-1, 5);          // 4 (safe ring wrap)
        int dice = ThreadLocalRandom.current().nextInt(1, 7);

        System.out.printf("clamped=%d wrapped=%d dice=%d%n", clamped, wrappedIdx, dice);
        System.out.println("Secure Token: " + generateToken(16));

        try {
            Math.multiplyExact(100_000, 100_000);
        } catch (ArithmeticException ex) {
            System.out.println("Caught overflow safely: " + ex.getMessage());
        }
    }
}`,
      `// 2. Reading a Java stack trace & reproducing Helpful NPE
public class StackTraceDemo {
    record Profile(String email) {}

    static int emailLength(Profile p) {
        return p.email().length(); // Helpful NPE pinpoints p.email()!
    }

    public static void main(String[] args) {
        try {
            emailLength(new Profile(null));
        } catch (NullPointerException ex) {
            ex.printStackTrace(System.out);
        }
    }
}`,
    ],
    examples:
      "Example 1 — Circular Buffer Index Wrap:\nint prev = Math.floorMod(index - 1, capacity);\n// Output: Wraps 0 -> capacity - 1 cleanly\n\nExample 2 — 6-Digit Cryptographic OTP:\nint otp = new SecureRandom().nextInt(100_000, 1_000_000);\n// Output: Random 6-digit code in [100000, 999999]\n\nExample 3 — Checking Integer.MIN_VALUE abs:\n// Math.abs(Integer.MIN_VALUE) == Integer.MIN_VALUE (negative!)\n// Math.absExact(Integer.MIN_VALUE) -> throws ArithmeticException",
    practicalDemo:
      "1. Generate a 24-byte URL-safe API key using `SecureRandom` and `Base64.getUrlEncoder().withoutPadding()`.\n2. Trigger an overflow with `Math.addExact(Integer.MAX_VALUE, 1)` and catch it cleanly.\n3. Intentionally throw a `NullPointerException` on a nested field and examine Java 17/21's Helpful NPE message in the stack trace.",
    realWorldUseCases:
      "Auth services generating password-reset tokens with `SecureRandom`, billing engines guarding quantity multiplications with `Math.multiplyExact`, and game/UI engines bounding coordinates via `Math.clamp`.",
    summary:
      "Use `Math.addExact`/`multiplyExact` where overflow is fatal, `floorMod` for cyclic indices, `ThreadLocalRandom` for fast simulations, `SecureRandom` for secrets, and read stack traces from the root `Caused by:` upward.",
  },

  "Method Overloading and Varargs Internals": {
    introduction:
      "Java's method overloading lets APIs expose intuitive, uniform names like `log(String)`, `log(String, Object...)`, or `Arrays.sort(int[])` / `Arrays.sort(double[])` without forcing callers to invent `sortInts` and `sortDoubles`. Unlike dynamic dispatch (which resolves overridden methods at *runtime*), **overloaded methods resolve strictly at compile time** based on static parameter types.\n\nWhen overloading meets **primitive widening**, **autoboxing**, and **varargs (`T...`)**, the Java Language Specification follows a strict 3-phase resolution order—and ignoring it creates ambiguous compile errors or `Heap pollution` warnings on generic varargs.",
    explanation:
      "### How It Works\nWhen you call an overloaded method, `javac` searches for the best match in **three strict phases** (stopping as soon as a phase succeeds):\n1. **Phase 1 — Exact & Primitive Widening (No Boxing, No Varargs):** `byte -> short -> int -> long -> float -> double`.\n2. **Phase 2 — Autoboxing / Unboxing (No Varargs):** `int -> Integer -> Number -> Object`.\n3. **Phase 3 — Variable Arity (Varargs `T...`):** Desugars `foo(a, b)` into `foo(new T[]{a, b})`.\n- **Varargs (`Type... args`):** Compiled as a standard array `Type[] args` at bytecode level! You may have *at most one* varargs parameter, and it **must be the last parameter** in the method signature.\n- **Return Type Does NOT Overload:** Two methods differing *only* in return type (`int calc(int x)` vs `double calc(int x)`) cause an immediate compile error.\n\n### Key Comparison / Rules\n- **Widening Beats Boxing:** Given `void f(long x)` and `void f(Integer x)`, calling `f(5)` picks `f(long)` (Phase 1 beats Phase 2).\n- **Boxing Beats Varargs:** Given `void f(Integer x)` and `void f(int... x)`, calling `f(5)` picks `f(Integer)` (Phase 2 beats Phase 3).\n- **Never Overload Two Varargs Methods Together:** `log(int... a)` and `log(Integer... a)` become ambiguous when called with `log(1, 2)` or `log()`.\n- **Generic Varargs Heap Pollution (`@SafeVarargs`):** Calling `List<String>...` creates a raw `List[]` array under the hood; mark `final` or `static` or `private` methods `@SafeVarargs` *only* if they never store elements into the varargs array.\n\n### Common Mistakes & Fixes\n- **Calling `f(null)` on Two Sibling Overloads:** `f(String s)` and `f(Integer i)` both accept `null` equally, causing `reference to f is ambiguous`. Fix: Cast explicitly `f((String) null)` or avoid ambiguous sibling overloads.\n- **Passing `int[]` vs `Integer[]` to Generic `<T> void print(T... items)`:** `print(new int[]{1, 2})` binds `T` to `int[]` (1 element!), whereas `print(1, 2)` boxes into `Integer[]` (2 elements!). Fix: Provide dedicated primitive array overloads when needed.",
    concepts: [
      {
        term: "Compile-Time Overload Resolution",
        detail: "`javac` binds overloaded calls using the declared compile-time types of the arguments, never their runtime subclass. Resolution proceeds strictly through Widening, then Boxing, then Varargs.",
      },
      {
        term: "Varargs Array Desugaring",
        detail: "A parameter declared as `String... tags` compiles to `String[] tags` in bytecode. Callers can pass zero, one, many arguments, or an explicit `String[]` array directly.",
      },
      {
        term: "Most-Specific Overload Rule",
        detail: "If two methods in the same phase match (such as `handle(Object)` and `handle(String)`), `javac` selects the more specific subtype (`String`). Unrelated sibling types (`String` vs `List`) make `handle(null)` ambiguous.",
      },
      {
        term: "Heap Pollution & @SafeVarargs",
        detail: "Combining generics with varargs (`T...`) forces Java to allocate a non-reifiable array, emitting an unchecked warning. `@SafeVarargs` suppresses the warning on `static`/`final`/`private` methods that only read from the array.",
      },
      {
        term: "Widening + Boxing Restriction",
        detail: "Java permits widening *or* boxing, but will NOT widen and then box in one step (e.g., `int` cannot pass to `Long` directly because `int -> long -> Long` requires two hops; however `byte -> Byte -> Object` works).",
      },
    ],
    syntaxBlocks: [
      `// 1. 3-phase overload resolution (Widening > Boxing > Varargs)
public class OverloadResolutionDemo {
    static void inspect(long n)       { System.out.println("1. Widened long: " + n); }
    static void inspect(Integer n)    { System.out.println("2. Boxed Integer: " + n); }
    static void inspect(int... nums)  { System.out.println("3. Varargs count: " + nums.length); }

    public static void main(String[] args) {
        inspect(42);         // Picks Phase 1: long
        inspect(1, 2, 3);    // Picks Phase 3: int...
        inspect();           // Picks Phase 3: int[] of length 0
    }
}`,
      `// 2. Safe generic varargs with @SafeVarargs & non-empty requirement trick
import java.util.ArrayList;
import java.util.List;

public class VarargsBestPractice {
    @SafeVarargs
    public static <T> List<T> combine(T first, T... rest) {
        List<T> result = new ArrayList<>(1 + rest.length);
        result.add(first);
        for (T item : rest) result.add(item);
        return List.copyOf(result);
    }

    public static void main(String[] args) {
        System.out.println(combine("ADMIN", "EDITOR", "VIEWER"));
    }
}`,
    ],
    examples:
      "Example 1 — Enforcing At Least One Argument via Signature:\nstatic int max(int first, int... rest) {\n    int best = first;\n    for (int v : rest) if (v > best) best = v;\n    return best;\n}\n// Output: max() won't even compile—zero-arg error caught at compile time!\n\nExample 2 — Null Ambiguity Fix:\n// void show(String s) {}   void show(Integer i) {}\n// show((String) null);     // Disambiguated explicitly\n\nExample 3 — Byte to Long Trap:\n// void takeLongObj(Long l) {}\n// takeLongObj(5); // COMPILE ERROR: int cannot convert to Long in one step; pass 5L!",
    practicalDemo:
      "1. Write three overloaded `process` methods (`double`, `Double`, `double...`) and trace which one runs for `process(5)`, `process(5.0f)`, `process(Double.valueOf(5))`, and `process(1.0, 2.0)`.\n2. Implement `static String joinWith(String delimiter, String first, String... rest)` enforcing at least one value at compile time.\n3. Compile a generic varargs method with `-Xlint:unchecked`, then safely annotate it with `@SafeVarargs`.",
    realWorldUseCases:
      "`String.format(String, Object...)`, `List.of(E...)` (which explicitly provides 0–10 fixed overloads *plus* a varargs fallback to skip array allocation for small lists!), and SLF4J loggers (`log.info(\"User {} logged in\", id)`).",
    summary:
      "Overloads resolve strictly at compile time in three phases (Widening -> Boxing -> Varargs); require a leading non-varargs parameter to prevent empty calls, and annotate safe generic varargs methods with `@SafeVarargs`.",
  },

  "Pass-by-Value and Object Reference Semantics": {
    introduction:
      "One of the most persistent myths among programmers switching from C++ or Python is claiming that \"Java passes primitives by value and objects by reference.\" In reality, **Java is 100% strictly pass-by-value—always, with zero exceptions**.\n\nFor a primitive (`int x`), Java copies the numeric value onto the called method's stack frame. For an object variable (`Account acc`), the variable itself holds a **pointer/reference value** (memory handle) to the Heap object—so Java copies *that reference value* onto the stack frame! Understanding this single rule instantly explains why `acc.deposit(50)` persists after the method returns, whereas `acc = new Account(...)` inside a helper method never updates the caller's variable.",
    explanation:
      "### How It Works\n- **Stack Copy of Primitives:** Calling `increment(n)` passes a copy of `n`'s bits. Modifying the parameter inside `increment` alters only the local stack slot and never touches the caller's `n`.\n- **Stack Copy of Object References:** When you write `User u = new User(\"Asha\"); rename(u);`, `u` is a stack reference holding say `0x7F10`. Calling `rename(u)` copies `0x7F10` into parameter `param`.\n  - **Mutating Through the Reference (`param.setName(\"Ravi\")`):** Both `u` and `param` point to Heap address `0x7F10`, so the caller sees the updated name!\n  - **Reassigning the Parameter (`param = new User(\"Zoe\")`):** Reassigns *only* the local `param` stack slot to `0x9A20`; caller's `u` still points to `0x7F10`!\n- **Why Classic `swap(a, b)` Fails in Java:** Swapping two object parameters (`T tmp = a; a = b; b = tmp;`) only swaps local stack copies of the references. To return multiple values or swap elements, swap inside an array/list or return a Java 17 `record`!\n\n### Key Comparison / Rules\n- **Immutable Types (`String`, `Integer`, `BigDecimal`, `record`):** Passing a `String` feels identical to passing a primitive because `String` has no mutator methods—`s = s.toUpperCase()` simply creates a new `String` and reassigns the local parameter.\n- **Mutating Caller Containers (`List`, `StringBuilder`, `int[]`):** Passing a mutable `List<String>` or `StringBuilder` lets the callee mutate its contents; pass `List.copyOf(list)` if you want to prevent callee side effects.\n\n### Common Mistakes & Fixes\n- **Writing `void reset(String s) { s = \"\"; }` Expecting Caller String to Change:** Reassigning `s` changes nothing outside `reset`. Fix: Return the new `String` (`String reset(...)`).\n- **Exposing Internal Mutable Arrays/Lists via Constructors or Getters:** Storing a passed-in `List` directly (`this.items = items;`) shares the caller's reference so external mutations corrupt internal invariants! Fix: Copy defensively: `this.items = List.copyOf(items);`.",
    concepts: [
      {
        term: "Strict Pass-by-Value",
        detail: "Every Java method parameter receives a brand-new copy of the caller's argument value on its own stack frame. Reassigning a parameter variable inside a method can never rebind the caller's variable.",
      },
      {
        term: "Object Reference Value",
        detail: "Variables of class or array type do not contain the object's fields directly; they hold an opaque Heap address (reference). Copying that reference gives the callee shared access to the same Heap object.",
      },
      {
        term: "Mutation vs Rebinding",
        detail: "Invoking a mutator (`list.add(x)`) changes the shared Heap object visible to the caller, whereas reassigning (`list = new ArrayList<>()`) only points the local parameter to a different object.",
      },
      {
        term: "Java Swap Workaround",
        detail: "Because Java has no C++ `&` reference parameters or C `*` pointers to caller stack locals, multi-output methods return a `record` DTO or mutate a shared container/array.",
      },
      {
        term: "Defensive Aliasing Guard",
        detail: "Two variables pointing to the same mutable object create an alias. Wrapping or copying mutable arguments at API boundaries prevents accidental action-at-a-distance bugs.",
      },
    ],
    syntaxBlocks: [
      `// 1. Proving mutation vs parameter reassignment on object references
public class PassByValueProof {
    static class Box {
        String label;
        Box(String label) { this.label = label; }
    }

    static void mutateAndReassign(Box param) {
        param.label = "Mutated";       // Visible to caller (same Heap object!)
        param = new Box("Reassigned"); // Only changes local stack slot!
    }

    public static void main(String[] args) {
        Box original = new Box("Initial");
        mutateAndReassign(original);
        System.out.println("Caller sees: " + original.label); // "Mutated"
    }
}`,
      `// 2. Clean Java swap & multi-return using array / Java 17 record
import java.util.Arrays;

public class CleanMultiReturn {
    record MinMax(int min, int max) {}

    static void swap(int[] arr, int i, int j) {
        int tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
    }

    static MinMax findBounds(int[] nums) {
        int min = nums[0], max = nums[0];
        for (int n : nums) {
            if (n < min) min = n;
            if (n > max) max = n;
        }
        return new MinMax(min, max);
    }

    public static void main(String[] args) {
        int[] data = {30, 10, 50, 20};
        swap(data, 0, 1);
        System.out.println("Swapped: " + Arrays.toString(data));
        System.out.println("Bounds:  " + findBounds(data));
    }
}`,
    ],
    examples:
      "Example 1 — String Reassignment Does Not Leak:\nstatic void shout(String s) { s = s + \"!\"; }\nString msg = \"Hello\"; shout(msg); System.out.println(msg);\n// Output: Hello (caller unaffected)\n\nExample 2 — StringBuilder Mutation Does Persist:\nstatic void appendTag(StringBuilder sb) { sb.append(\"-OK\"); }\nvar buf = new StringBuilder(\"TX\"); appendTag(buf); System.out.println(buf);\n// Output: TX-OK\n\nExample 3 — Defensive Copy Blocking Aliasing:\nList<String> input = new ArrayList<>(List.of(\"A\"));\nList<String> safe = List.copyOf(input);\ninput.add(\"B\"); // safe remains [A]",
    practicalDemo:
      "1. Write a `swapBoxes(Box a, Box b)` method, test it from `main`, and verify why `a` and `b` in `main` remain unswapped.\n2. Modify `Box.value` inside a helper, then reassign `param = new Box(...)`, and print `System.identityHashCode` before and after to observe Heap addresses.\n3. Replace an output-parameter `int[] out` pattern with a clean Java 17 `record` return value.",
    realWorldUseCases:
      "Designing bug-free REST/service DTOs where callers cannot silently corrupt cached objects, passing `StringBuilder` accumulators across recursive tree serializers, and returning structured `record` results cleanly.",
    summary:
      "Java always passes arguments by value: primitives copy raw values and object variables copy Heap reference handles, meaning callees can mutate shared mutable objects but can never rebind a caller's variable.",
  },

  "Recursion, Stack Frames, and Memoization": {
    introduction:
      "Trees, JSON/XML ASTs, directory hierarchies, divide-and-conquer sorting (`MergeSort`), and backtracking solvers are naturally recursive. Every recursive call pushes a fresh **Stack Frame** onto the thread's JVM Stack holding its own local parameters and return address until a **base case** unwinds the stack.\n\nCrucially, **the JVM does NOT guarantee Tail-Call Optimization (TCO)**! Deep linear recursion (`depth > 10,000`) crashes with `StackOverflowError`, and naive branching recursion (like raw Fibonacci) explodes to $O(2^n)$ exponential time unless tamed with **memoization** or converted to an iterative loop.",
    explanation:
      "### How It Works\n- **Anatomy of Recursive Methods:** Every sound recursion requires (1) at least one **base case** that terminates without recursing, and (2) a **recursive step** strictly shrinking the problem toward that base case.\n- **Call Stack Memory Limits (`-Xss`):** Each JVM stack frame consumes dozens to hundreds of bytes on a ~1 MB thread stack (`-Xss`). Linked lists or deep graphs of 100,000 nodes *must* be traversed iteratively with an explicit `ArrayDeque` stack rather than recursion.\n- **Top-Down Memoization (Dynamic Programming):** Naive `fib(n) = fib(n-1) + fib(n-2)` recalculates overlapping subproblems millions of times. Caching results in a `long[] memo` array or `Map<K, V>` drops runtime from $O(2^n)$ down to $O(n)$.\n\n### Key Comparison / Rules\n- **No Tail-Call Optimization on the JVM:** Even if the recursive call is the very last instruction (`return fact(n - 1, acc * n);`), HotSpot still allocates a stack frame per call. Convert deep tail recursions into `while` loops.\n- **Recursion vs Explicit `ArrayDeque` Iteration:** Recursion shines on balanced trees ($O(\\log n)$ depth like QuickSort/BSTs/file trees); explicit `ArrayDeque` stacks shine on skewed chains or unknown graph depths.\n\n### Common Mistakes & Fixes\n- **Missing or Unreachable Base Case:** Calling `countDown(n - 1)` with `if (n == 0) return;` overflows when passed `-1`! Fix: Guard boundaries defensively with `if (n <= 0) return;`.\n- **Mutating Shared State Without Backtracking Undo:** In permutations/N-Queens, forgetting `path.remove(path.size() - 1)` after recursing leaks partial branches into sibling calls. Fix: Always undo choices symmetrically after the recursive call.",
    concepts: [
      {
        term: "Base Case & Progress Invariant",
        detail: "The base case stops recursion immediately for trivial inputs, while each recursive step must strictly move arguments closer to that base case to guarantee termination.",
      },
      {
        term: "StackOverflowError",
        detail: "Thrown when nested method invocations exhaust the thread's fixed JVM Stack (`-Xss`). It signals either infinite recursion (missing base case) or valid recursion exceeding ~5,000–15,000 frames.",
      },
      {
        term: "Lack of JVM Tail-Call Optimization",
        detail: "Unlike Scheme or Scala's `@tailrec`, standard Java bytecode preserves every stack frame for security checks and clean stack traces. Deep linear recursion should always be written as a `while` or `for` loop.",
      },
      {
        term: "Top-Down Memoization",
        detail: "Storing computed subproblem answers in a cache (`long[]` or `HashMap`) keyed by input parameters prevents redundant exponential recalculation in overlapping recursive problems.",
      },
      {
        term: "Explicit Stack Conversion",
        detail: "Any recursive algorithm can be converted to an iterative one by pushing pending work onto an `ArrayDeque` on the Heap, trading ~1 MB stack limits for multi-gigabyte Heap capacity.",
      },
    ],
    syntaxBlocks: [
      `// 1. O(n) Memoized Fibonacci vs iterative O(1)-space conversion
import java.util.Arrays;

public class MemoizationDemo {
    static long fibMemo(int n, long[] memo) {
        if (n <= 1) return n;
        if (memo[n] != -1) return memo[n];
        return memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    }

    static long fibIterative(int n) {
        if (n <= 1) return n;
        long prev = 0, curr = 1;
        for (int i = 2; i <= n; i++) {
            long next = prev + curr;
            prev = curr;
            curr = next;
        }
        return curr;
    }

    public static void main(String[] args) {
        int n = 50;
        long[] memo = new long[n + 1];
        Arrays.fill(memo, -1L);
        System.out.println("Memoized fib(50):  " + fibMemo(n, memo));
        System.out.println("Iterative fib(50): " + fibIterative(n));
    }
}`,
      `// 2. Recursive Binary Search (O(log n) stack depth) & Backtracking subsets
import java.util.ArrayList;
import java.util.List;

public class RecursionPatterns {
    static int binarySearch(int[] arr, int target, int lo, int hi) {
        if (lo > hi) return -1;
        int mid = (lo + hi) >>> 1;
        if (arr[mid] == target) return mid;
        return (arr[mid] < target)
                ? binarySearch(arr, target, mid + 1, hi)
                : binarySearch(arr, target, lo, mid - 1);
    }

    static void subsets(int[] nums, int idx, List<Integer> cur, List<List<Integer>> out) {
        if (idx == nums.length) {
            out.add(List.copyOf(cur));
            return;
        }
        cur.add(nums[idx]);
        subsets(nums, idx + 1, cur, out);
        cur.remove(cur.size() - 1); // Backtrack!
        subsets(nums, idx + 1, cur, out);
    }

    public static void main(String[] args) {
        List<List<Integer>> all = new ArrayList<>();
        subsets(new int[]{1, 2, 3}, 0, new ArrayList<>(), all);
        System.out.println("Subsets: " + all);
    }
}`,
    ],
    examples:
      "Example 1 — Measuring Max Safe Recursion Depth:\n// static int depth(int n) { return depth(n + 1); }\n// Catch StackOverflowError -> typically ~7,000 to 15,000 frames on default 1MB -Xss\n\nExample 2 — Recursive Fast Power O(log exp):\nstatic long pow(long base, long exp) {\n    if (exp == 0) return 1;\n    long half = pow(base, exp / 2);\n    return (exp % 2 == 0) ? half * half : half * half * base;\n}\n// Output: pow(2, 10) -> 1024 in 4 steps\n\nExample 3 — Defensive Negative Input Guard:\nif (n < 0) throw new IllegalArgumentException(\"n must be >= 0\");",
    practicalDemo:
      "1. Time naive `fib(42)` vs memoized `fibMemo(42)` with `System.nanoTime()` and observe the massive speedup.\n2. Implement recursive fast exponentiation (`pow(base, exp)`) in $O(\\log n)$ steps.\n3. Convert a recursive tree/directory depth calculation into an iterative BFS/DFS using `ArrayDeque`.",
    realWorldUseCases:
      "JSON/YAML/SQL recursive-descent parsers, hierarchical category/org-chart rollups, MergeSort/TimSort divide-and-conquer engines, and constraint-satisfaction schedulers.",
    summary:
      "Anchor every recursion with defensive base cases, cache overlapping subproblems via memoization, avoid deep linear recursion because Java lacks tail-call optimization, and switch to `ArrayDeque` iteration when depth can exceed a few thousand frames.",
  },

  "Access Modifiers and Package Encapsulation": {
    introduction:
      "Encapsulation is more than slapping `private` on fields and auto-generating getters and setters. True Java encapsulation hides internal representation behind **package boundaries** and **minimal visibility modifiers**, exposing only safe domain operations that preserve invariants.\n\nJava provides four distinct access levels—`public`, `protected`, **package-private (default)**, and `private`—plus **Java 9+ Modules (`module-info.java`)** for strong JAR-level encapsulation. Choosing the narrowest visibility by default shrinks coupling and lets you refactor internal classes freely without breaking callers.",
    explanation:
      "### How It Works\n- **The Four Java Visibility Levels:**\n  1. **`private`:** Accessible *only* inside the declaring top-level class (including its nested classes!).\n  2. **Package-Private (no modifier):** Accessible only to classes in the **exact same package** (`com.vinix.orders`). Note: `com.vinix.orders.internal` is treated as a completely separate package!\n  3. **`protected`:** Same package **plus** subclasses in *other* packages (when accessed through subclass instances or `super`).\n  4. **`public`:** Accessible everywhere (across all packages).\n- **Law of Demeter (Principle of Least Knowledge):** Avoid train-wreck chains like `order.getCustomer().getAddress().getZipCode()`. Ask the object directly (`order.getShippingZipCode()`) so internal structure changes stay localized.\n- **Java 9+ JPMS (`module-info.java`):** Traditionally, any `public` class was reachable from anywhere on the classpath. With `module-info.java`, only explicitly `exports com.vinix.api;` packages are visible outside your module, keeping `com.vinix.internal` truly hidden!\n\n### Key Comparison / Rules\n- **Package-Private Should Be Your Default for Internal Helpers:** Don't reflexively type `public class` on every helper class or constructor; keep implementation collaborators package-private inside their feature package.\n- **Package Hierarchy Is Flat, Not Nested:** `com.vinix` has ZERO special visibility into `com.vinix.billing`.\n- **Overriding Cannot Narrow Visibility:** Overriding a `public` method must remain `public`; overriding a `protected` method may widen to `protected` or `public`, never `private`.\n\n### Common Mistakes & Fixes\n- **Confusing `protected` Across Packages:** A class `Sub` in package `b` extending `Base` in package `a` can access `protected` members on `this` (`Sub`), NOT on a separate `new Base()` reference! Fix: Access inherited `protected` state via `this`/`super` or expose a proper method.\n- **Returning Mutable Internal Collections from Getters:** `public List<Item> getItems() { return items; }` destroys `private` encapsulation completely! Fix: Return `Collections.unmodifiableList(items)` or `List.copyOf(items)`.",
    concepts: [
      {
        term: "Four-Tier Visibility Matrix",
        detail: "`private` (class only), default/package-private (same package), `protected` (same package + subclasses), and `public` (universal). Always start with the strictest modifier that satisfies the design.",
      },
      {
        term: "Package-Private Collaboration",
        detail: "Omitting any access modifier restricts a class, constructor, or method to collaborators in the identical package. Ideal for internal factories, mappers, and test hooks without polluting public APIs.",
      },
      {
        term: "Flat Package Semantics",
        detail: "Despite dot-separated folder names like `com.vinix.pay` and `com.vinix.pay.impl`, the JVM treats every package as completely independent with no parent-child inheritance of visibility.",
      },
      {
        term: "Law of Demeter",
        detail: "An object should talk only to its immediate collaborators rather than reaching deep through getters (`a.getB().getC().doWork()`). Wrapping delegation inside domain methods hides internal object graphs.",
      },
      {
        term: "JPMS module-info.java",
        detail: "Introduced in Java 9, modules declare explicit `requires` dependencies and `exports` packages, preventing external libraries from coupling to `public` internal implementation classes.",
      },
    ],
    syntaxBlocks: [
      `// 1. Package-by-feature encapsulation & defensive getter
package com.vinix.orders;

import java.util.ArrayList;
import java.util.List;

public class Order {
    private final String id;
    private final List<String> lines = new ArrayList<>();

    public Order(String id) {
        this.id = id;
    }

    // Package-private hook: only classes inside com.vinix.orders can call this!
    void addValidatedLine(String sku) {
        lines.add(sku);
    }

    public List<String> getLines() {
        return List.copyOf(lines); // Unmodifiable snapshot protects private list!
    }

    public String getId() { return id; }
}`,
      `// 2. Java 9+ module-info.java hiding internal packages
// File: src/main/java/module-info.java
// module com.vinix.billing {
//     requires java.logging;
//     exports com.vinix.billing.api; // Only .api is visible externally; .internal stays private!
// }`,
    ],
    examples:
      "Example 1 — Widening Allowed When Overriding:\nclass Parent { protected void log() {} }\nclass Child extends Parent { @Override public void log() {} } // Valid!\n\nExample 2 — Getter Trap Fix:\n// Bad:  public Date getCreatedAt() { return createdAt; } (Date is mutable!)\n// Good: Use immutable java.time.Instant!\n\nExample 3 — Package-Private Test Helper:\n// Putting unit tests in the exact same package under src/test/java/com/vinix/orders\n// lets JUnit test package-private methods without making them public!",
    practicalDemo:
      "1. Create two packages `com.vinix.core` and `com.vinix.client`, place a package-private class and a `protected` method in `core`, and test what `client` can and cannot access.\n2. Fix an encapsulation leak where a caller clears an internal `ArrayList` via `order.getItems().clear()`.\n3. Refactor a chained `user.getAccount().getBalance()` call to follow Tell-Don't-Ask / Law of Demeter.",
    realWorldUseCases:
      "Spring Boot modular monoliths (Spring Modulith enforcing package boundaries), JDK 17+ strong encapsulation (`--illegal-access=deny`), and clean domain-driven design (DDD) aggregates.",
    summary:
      "Minimize visibility by default (`private` fields, package-private collaborators, narrow `public` APIs), never expose internal mutable references through getters, and organize cohesive features into well-bounded packages.",
  },

  "this, super, and Initialization Order": {
    introduction:
      "When a subclass object is instantiated with `new CheckingAccount(...)`, Java executes a tightly choreographed sequence across parent and child classes: **static initialization**, **parent instance initialization and constructor**, and finally **child instance initialization and constructor**.\n\nIf you don't know the exact order—or accidentally invoke an overridable method from a superclass constructor—you can observe child fields still holding `0` or `null` before the child constructor has even run! Mastering **`this`**, **`super`**, and Java's **initialization lifecycle** keeps object construction rock-solid.",
    explanation:
      "### How It Works\n- **Exact JVM Initialization Order:**\n  1. **Parent `static` fields & `static { ... }` blocks** (once, when the parent class first loads).\n  2. **Child `static` fields & `static { ... }` blocks** (once, when the child class first loads).\n  3. **Parent instance fields & `{ ... }` initializer blocks** (in textual source order).\n  4. **Parent constructor body**.\n  5. **Child instance fields & `{ ... }` initializer blocks** (in textual source order).\n  6. **Child constructor body**.\n- **`this` vs `super`:**\n  - `this.field` disambiguates shadowed parameters; `this(...)` chains to an overloaded constructor in the *same* class.\n  - `super.method()` invokes the overridden parent implementation; `super(...)` invokes a parent constructor.\n- **Constructor Chaining Rule:** Historically, `this(...)` or `super(...)` had to be the *very first statement* in a constructor (Java 22+ previews flexible constructor bodies before `super(...)`). If omitted, `javac` inserts `super();` automatically.\n\n### Key Comparison / Rules\n- **Never Call Overridable Methods Inside a Constructor:** Calling `init()` from `Base()` dispatches to `Child.init()` *before* `Child`'s fields are initialized, reading `null` or `0`! Make helper methods `private` or `final`.\n- **Cannot Use Both `this(...)` and `super(...)` in One Constructor:** Only one delegation call is allowed, and every constructor chain eventually terminates at `super(...)` up to `Object()`.\n- **`static` Methods Have No `this` or `super`:** Because `static` belongs to the class itself rather than an instance, referencing `this` or `super` inside a `static` method fails to compile.\n\n### Common Mistakes & Fixes\n- **Parent Lacks a No-Arg Constructor:** Adding `Base(String id)` deletes Java's implicit no-arg `Base()`, causing `Child()` (with implicit `super()`) to fail compilation! Fix: Explicitly call `super(id)` on line 1 of `Child`'s constructor.\n- **Field Hiding Instead of Overriding:** Declaring a field with the same name in `Child` *hides* `Parent`'s field rather than overriding it—accessed via `super.x` vs `this.x` depending on reference type! Fix: Never redeclare inherited fields in subclasses.",
    concepts: [
      {
        term: "Class vs Instance Initialization Order",
        detail: "`static` initializers run once per class load from superclass down to subclass; instance initializers and constructors then run on every `new` allocation from superclass down to subclass.",
      },
      {
        term: "Constructor Chaining (this / super)",
        detail: "`this(args)` delegates to another constructor in the same class to centralize validation, while `super(args)` delegates to the immediate parent constructor. Every constructor eventually chains up to `java.lang.Object()`.",
      },
      {
        term: "Implicit super() Insertion",
        detail: "If a constructor begins with neither `this(...)` nor `super(...)`, the compiler silently inserts `super()` as its first instruction—which fails if the superclass defines only parameterized constructors.",
      },
      {
        term: "Overridable Call in Constructor Trap",
        detail: "Invoking a non-final, non-private method inside a parent constructor triggers polymorphic dispatch to a child override before the child's own fields and constructor have executed.",
      },
      {
        term: "Static Initializer Blocks",
        detail: "`static { ... }` blocks run once under ClassLoader synchronization when a class is initialized, ideal for building complex static lookup maps or loading native libraries.",
      },
    ],
    syntaxBlocks: [
      `// 1. Tracing exact static -> parent -> child initialization order
class BaseAccount {
    static { System.out.println("1. Base static block"); }
    { System.out.println("3. Base instance block"); }

    BaseAccount(String id) {
        System.out.println("4. Base constructor: " + id);
    }
}

class SavingsAccount extends BaseAccount {
    static { System.out.println("2. Savings static block"); }
    private final double rate;
    { System.out.println("5. Savings instance block"); }

    SavingsAccount(String id) {
        this(id, 0.04); // Chains to 2-arg constructor below
    }

    SavingsAccount(String id, double rate) {
        super(id);      // Runs Base instance block + constructor first!
        this.rate = rate;
        System.out.println("6. Savings constructor: rate=" + this.rate);
    }

    public static void main(String[] args) {
        new SavingsAccount("ACC-101");
    }
}`,
      `// 2. Demonstrating why calling overridable methods in constructors is dangerous
class BrokenBase {
    BrokenBase() {
        logState(); // Danger: dispatches to Sub before Sub.name is set!
    }
    void logState() { System.out.println("Base"); }
}

class BrokenSub extends BrokenBase {
    private final String name = "Initialized";
    @Override void logState() {
        System.out.println("Sub name = " + name); // Prints "null" during super()!
    }
}`,
    ],
    examples:
      "Example 1 — Output of Initialization Trace:\n// 1. Base static block\n// 2. Savings static block\n// 3. Base instance block\n// 4. Base constructor: ACC-101\n// 5. Savings instance block\n// 6. Savings constructor: rate=0.04\n\nExample 2 — Calling Overridden Parent Logic via super:\n@Override public void save() {\n    validate();\n    super.save();\n}",
    practicalDemo:
      "1. Run `SavingsAccount.main` above, instantiate a *second* `new SavingsAccount(\"ACC-102\")`, and verify that steps 1 and 2 (`static` blocks) do NOT run a second time.\n2. Instantiate `new BrokenSub()` and observe `Sub name = null` printed before `name` initializes; then fix it by making `BrokenBase` avoid overridable calls in its constructor.\n3. Add a `static { ... }` block that populates an unmodifiable `Map<String, Integer>`.",
    realWorldUseCases:
      "Framework base classes (`AbstractController`), singleton holder classes (`static class Holder`), and avoiding subtle JPA/Jackson deserialization bugs caused by heavy constructor side effects.",
    summary:
      "Static initialization runs once top-down, instance initialization runs per object top-down via `super(...)`, constructor chaining (`this(...)`) eliminates duplicate validation, and constructors must never invoke overridable methods.",
  },

  "Immutable Objects and Defensive Copying": {
    introduction:
      "Shared mutable state is the root cause of countless cache corruptions, race conditions, and `HashMap` key disappearances. As Joshua Bloch famously advised in *Effective Java*: **\"Classes should be immutable unless there's a very good reason to make them mutable.\"**\n\nAn **immutable object** (`String`, `BigDecimal`, `LocalDate`, Java 17 `record`) cannot change after construction—making it inherently **thread-safe**, cacheable, and safe as a `Map` key. Yet simply marking fields `private final` isn't enough if a field holds a mutable `Date`, array, or `ArrayList` unless you also apply **defensive copying**.",
    explanation:
      "### How It Works\nFollow these **5 rules** to build a rock-solid immutable class in Java:\n1. **No mutator methods** (no setters).\n2. **Prevent subclassing** so subclasses can't add mutable overrides (`public final class` or private constructor + static factories).\n3. **Make all fields `private final`** so Java Memory Model (JMM) **final-field freeze** guarantees safe publication across threads!\n4. **Ensure exclusive access to mutable components** by **defensively copying** incoming mutable parameters in the constructor (`this.tags = List.copyOf(tags);` or `arr.clone()`).\n5. **Return defensive copies (or unmodifiable views)** from getters so callers cannot mutate internal state.\n\n### Key Comparison / Rules\n- **`Collections.unmodifiableList(list)` vs `List.copyOf(list)`:** `Collections.unmodifiableList(src)` is only a *wrapper view*—if the caller keeps a reference to `src` and calls `src.add(...)`, your \"unmodifiable\" list changes underneath you! `List.copyOf(src)` (Java 10+) makes a true shallow copy (and returns `src` in $O(1)$ if it's already unmodifiable!).\n- **Shallow vs Deep Immutability:** A `record Team(String name, List<String> members)` is *shallowly* immutable unless its compact constructor executes `members = List.copyOf(members);`.\n\n### Common Mistakes & Fixes\n- **Forgetting Copy-In on Constructor Parameters:** Writing `this.scores = scores;` on an `int[]` lets the caller run `scores[0] = -999` after construction! Fix: `this.scores = scores.clone();` in constructor *and* `return scores.clone();` in getter.\n- **Validating Parameters *Before* Making Defensive Copies (TOCTOU Attack):** In concurrent code, another thread could mutate a passed `List` right *after* your check and *before* your copy! Fix: Copy first, then validate the copy.",
    concepts: [
      {
        term: "Five Rules of Immutability",
        detail: "Declare the class `final`, mark all fields `private final`, omit setters, and defensively copy any mutable objects entering the constructor or leaving via getters.",
      },
      {
        term: "Defensive Copying (Copy-In / Copy-Out)",
        detail: "Cloning mutable arguments (`Date`, `int[]`, `ArrayList`) inside constructors and returning fresh copies or `List.copyOf` views prevents external aliasing from violating class invariants.",
      },
      {
        term: "List.copyOf vs Collections.unmodifiableList",
        detail: "`unmodifiableList` wraps the original mutable list without copying it, so mutations to the backing list still leak through. `List.copyOf` creates an independent, null-free unmodifiable snapshot.",
      },
      {
        term: "JMM Final-Field Thread Safety",
        detail: "The Java Memory Model guarantees that once a properly constructed object (one that doesn't leak `this` during construction) finishes initializing `final` fields, all threads see those values safely without `synchronized`.",
      },
      {
        term: "With-er Methods for Evolution",
        detail: "Just like `LocalDate.plusDays(1)` or `String.replace(...)`, immutable domain classes provide methods returning a new modified copy (`order.withStatus(PAID)`) instead of mutating `this`.",
      },
    ],
    syntaxBlocks: [
      `// 1. Bulletproof immutable class with defensive copies & 'with' copy method
import java.util.Arrays;
import java.util.List;
import java.util.Objects;

public final class InvoiceSnapshot {
    private final String id;
    private final int[] lineAmountsCents;
    private final List<String> tags;

    public InvoiceSnapshot(String id, int[] lineAmountsCents, List<String> tags) {
        this.id = Objects.requireNonNull(id, "id required");
        // Copy BEFORE validating to prevent TOCTOU race conditions!
        this.lineAmountsCents = Objects.requireNonNull(lineAmountsCents).clone();
        for (int amt : this.lineAmountsCents) {
            if (amt < 0) throw new IllegalArgumentException("Negative amount: " + amt);
        }
        this.tags = List.copyOf(tags); // True unmodifiable copy, rejects nulls
    }

    public String getId() { return id; }
    public int[] getLineAmountsCents() { return lineAmountsCents.clone(); }
    public List<String> getTags() { return tags; } // Already unmodifiable!

    public InvoiceSnapshot withAdditionalTag(String tag) {
        var next = new java.util.ArrayList<>(tags);
        next.add(tag);
        return new InvoiceSnapshot(id, lineAmountsCents, next);
    }

    public static void main(String[] args) {
        int[] raw = {500, 1200};
        var snap = new InvoiceSnapshot("INV-1", raw, List.of("PAID"));
        raw[0] = 0; // Does NOT corrupt snap!
        System.out.println(Arrays.toString(snap.getLineAmountsCents())); // [500, 1200]
    }
}`,
      `// 2. Hardening a Java 17 record with a compact constructor defensive copy
import java.util.List;

public record AuditBatch(String batchId, List<String> events) {
    public AuditBatch {
        events = List.copyOf(events); // Prevents caller list mutations!
    }
}`,
    ],
    examples:
      "Example 1 — Proving unmodifiableList Aliasing Leak:\nList<String> backing = new ArrayList<>(List.of(\"A\"));\nList<String> view = Collections.unmodifiableList(backing);\nbacking.add(\"B\");\nSystem.out.println(view); // [A, B] -> Leaked!\n\nExample 2 — Proving List.copyOf Immunity:\nList<String> snap = List.copyOf(backing);\nbacking.add(\"C\");\nSystem.out.println(snap); // [A, B] -> Safe!",
    practicalDemo:
      "1. Build a broken immutable class storing a raw `int[]` directly, mutate the caller's array after construction, and observe the invariant breaking.\n2. Fix it with `.clone()` on input and output, plus `List.copyOf` for collection fields.\n3. Add a compact constructor to a Java 17 `record` so its `List<String>` component is genuinely immutable.",
    realWorldUseCases:
      "Value objects (`Money`, `Period`, `Instant`, `URI`), thread-safe configuration snapshots shared across Spring HTTP threads, and event-sourcing domain events.",
    summary:
      "Make value classes immutable by declaring them `final`, keeping fields `private final`, copying mutable arrays/collections on entry and exit (`List.copyOf`, `.clone()`), and returning updated copies via `with*` methods.",
  },

  "Method Overriding, Polymorphism, and Covariant Returns": {
    introduction:
      "Polymorphism—calling `account.calculateFee()` on a `BankAccount` variable and watching `SavingsAccount` or `CheckingAccount` execute its own specialized behavior at runtime—is the heart of extensible object-oriented Java. Under the hood, the JVM achieves this via **dynamic method dispatch** (Virtual Method Tables / `invokevirtual`).\n\nTo wield polymorphism without subtle bugs, you must know the exact rules separating **runtime method overriding** from **compile-time method hiding** (`static` methods), **covariant return types**, and the **Liskov Substitution Principle (LSP)**.",
    explanation:
      "### How It Works\n- **Dynamic Method Dispatch (`invokevirtual`):** Java binds non-`static`, non-`private`, non-`final` instance methods at **runtime** based on the *actual object on the Heap*, NOT the variable's compile-time reference type!\n- **Rules of Valid `@Override`:**\n  1. Same method name and exact parameter list (changing parameters creates an *overload*, not an override!).\n  2. Return type must be identical **or a subtype** (**Covariant Return Type**, e.g., parent returns `Account`, child returns `SavingsAccount`).\n  3. Visibility cannot become narrower (`protected` -> `public` OK; `public` -> `protected` compile error).\n  4. Cannot throw *broader* checked exceptions than the overridden method.\n- **Overriding vs Hiding (`static` & `private` & fields):** `static` methods and instance fields are resolved at **compile time** using the reference variable's type! A child `static` method with the same signature *hides* the parent's `static` method rather than overriding it.\n\n### Key Comparison / Rules\n- **Always Annotate `@Override`:** If you accidentally misspell `toString()` as `tostring()` or change parameter types (`equals(User)` instead of `equals(Object)`), `@Override` turns a silent runtime bug into an instant compile error!\n- **Prevent Unwanted Overriding with `final`:** Marking a critical template method `public final void process()` locks its behavior across all subclasses.\n- **Liskov Substitution Principle (LSP):** Any subclass must honor the parent's behavioral contract—never weaken postconditions or throw unexpected exceptions that break callers holding a `Parent` reference.\n\n### Common Mistakes & Fixes\n- **Overloading `equals(MyClass)` Instead of Overriding `equals(Object)`:** Without `@Override`, `equals(MyClass)` silently misses `HashMap`/`List.contains` calls! Fix: Always add `@Override`.\n- **Calling `static` Methods on an Instance (`acc.getBankName()`):** Looks polymorphic, yet resolves purely on the declared reference type! Fix: Always invoke static methods via the class name (`CheckingAccount.getBankName()`).",
    concepts: [
      {
        term: "Dynamic Method Dispatch",
        detail: "At runtime, the JVM inspects the Heap object's class metadata (vtable) to select the most derived overridden method implementation. Callers program cleanly against abstract base types or interfaces.",
      },
      {
        term: "@Override Safety Annotation",
        detail: "Compile-time check instructing `javac` to verify that a method truly overrides a superclass method or implements an interface method. It catches parameter mismatches and spelling errors immediately.",
      },
      {
        term: "Covariant Return Types",
        detail: "An overriding method can narrow its return type to a subtype of the parent's return type (for instance, `Cloneable` or builders returning `SubBuilder` instead of `BaseBuilder`).",
      },
      {
        term: "Static Method Hiding",
        detail: "Static methods belong to the class, not an instance, so redeclaring a static signature in a subclass only hides the parent version. Dispatch depends strictly on the compile-time class or reference type.",
      },
      {
        term: "Polymorphic Variable Binding",
        detail: "While instance methods dispatch dynamically on the Heap object, fields and overloaded methods bind statically on the variable's declared reference type.",
      },
    ],
    syntaxBlocks: [
      `// 1. Dynamic dispatch, @Override, and Covariant Return Type
class Document {
    public String type() { return "Generic Document"; }
    public Document copy() { return new Document(); }
}

class PdfDocument extends Document {
    @Override
    public String type() { return "PDF Document"; }

    @Override
    public PdfDocument copy() { return new PdfDocument(); } // Covariant return!
}

public class PolymorphismDemo {
    public static void main(String[] args) {
        Document doc = new PdfDocument(); // Upcasting
        System.out.println(doc.type());   // "PDF Document" (runtime dispatch)

        PdfDocument pdf = new PdfDocument();
        PdfDocument duplicate = pdf.copy(); // No ugly (PdfDocument) cast needed!
        System.out.println(duplicate.type());
    }
}`,
      `// 2. Proving static method hiding vs instance method overriding
class Parent {
    static String kind() { return "Parent static"; }
    String greet()       { return "Parent instance"; }
}

class Child extends Parent {
    static String kind() { return "Child static"; }
    @Override String greet() { return "Child instance"; }

    public static void main(String[] args) {
        Parent ref = new Child();
        System.out.println(ref.kind());  // "Parent static" (resolved by ref type!)
        System.out.println(ref.greet()); // "Child instance" (dynamic dispatch!)
    }
}`,
    ],
    examples:
      "Example 1 — Polymorphic Payment Dispatch:\nList<PaymentMethod> methods = List.of(new CardPayment(), new UpiPayment());\nfor (PaymentMethod pm : methods) pm.charge(amount);\n// Output: Each concrete subclass executes its own charge() without if/else chains!\n\nExample 2 — Covariant Fluent Builder:\n// class BaseBuilder { BaseBuilder id(String s) { ... return this; } }\n// class UserBuilder extends BaseBuilder { @Override UserBuilder id(String s) { ... return this; } }",
    practicalDemo:
      "1. Create a `Shape` hierarchy (`Circle`, `Rectangle`) overriding `double area()` and test a `List<Shape>` loop computing total area via dynamic dispatch.\n2. Demonstrate a covariant return type `copy()` on a subclass.\n3. Remove `@Override` and change an argument from `Object` to `Shape` to see how easily missing `@Override` creates an overload bug.",
    realWorldUseCases:
      "Strategy & Factory Method patterns in Spring (`PaymentGateway`), Jackson polymorphic deserializers (`@JsonTypeInfo`), and fluent inheritance builders using covariant `self()` return types.",
    summary:
      "Java resolves instance overrides dynamically at runtime while resolving fields, overloads, and `static` methods at compile time; always annotate `@Override`, leverage covariant returns for cleaner APIs, and uphold Liskov substitutability.",
  },

  "Object Class Contract: equals, hashCode, and toString": {
    introduction:
      "Every single class in Java implicitly inherits from **`java.lang.Object`**, receiving three foundational methods: **`equals(Object)`**, **`hashCode()`**, and **`toString()`**. By default, `Object.equals` compares raw memory identity (`this == obj`) and `Object.toString` prints cryptic hex strings like `User@3f99bd52`.\n\nIf you put custom domain objects into a `HashMap`, `HashSet`, or JUnit `assertEquals`, failing to honor the **`equals`/`hashCode` contract** causes catastrophic bugs where an object inserted into a `HashSet` can *never be found or removed again*!",
    explanation:
      "### How It Works\n- **The `equals(Object o)` 5-Property Contract:** Must be **reflexive** (`x.equals(x)`), **symmetric** (`x.equals(y) == y.equals(x)`), **transitive**, **consistent**, and **null-safe** (`x.equals(null)` returns `false`, never throws NPE).\n- **The Golden `equals` & `hashCode` Rule:**\n  1. **If `a.equals(b)` is `true`, then `a.hashCode() == b.hashCode()` MUST be `true`.**\n  2. The converse is *not* required (different objects may share a hash bucket collision).\n  3. Compute `hashCode()` using the exact same fields checked inside `equals()` (via `Objects.hash(id, email)`).\n- **Clean `toString()`:** Override `toString()` to print readable state (`\"Customer[id=101, tier=GOLD]\"`) for logs and debuggers—never print passwords, tokens, or PII!\n- **Java 17 `record` Auto-Generation:** A `record UserId(String tenant, long id) {}` automatically generates rock-solid `equals`, `hashCode`, and `toString` across all components!\n\n### Key Comparison / Rules\n- **`instanceof` Pattern Matching (Java 16+) vs `getClass()`:** For `final` value classes, `if (!(o instanceof Money other)) return false;` is clean and idiomatic. If subclasses add *new* equality-significant state, use `getClass() != o.getClass()` or `canEqual` to preserve symmetry.\n- **Never Use Mutable Fields in `hashCode()`:** If you put a `User` in a `HashSet` and then mutate `user.setEmail(...)` when `email` participates in `hashCode()`, its bucket changes—`set.contains(user)` returns `false` forever!\n\n### Common Mistakes & Fixes\n- **Overriding `equals` Without `hashCode`:** `new Key(1).equals(new Key(1))` returns `true`, yet `hashSet.contains(new Key(1))` returns `false` because their default `Object.hashCode()` buckets differ! Fix: Always override `equals` and `hashCode` together.\n- **Using `BigDecimal.equals` Inside Entity `equals`:** Remember `10.0` != `10.00` in `BigDecimal.equals`! Fix: Normalize or compare carefully if scale varies.",
    concepts: [
      {
        term: "equals / hashCode Contract",
        detail: "Two objects considered equal by `equals()` must return identical `hashCode()` integers. Hash-based collections (`HashMap`, `HashSet`) check `hashCode()` first to pick a bucket and call `equals()` only inside that bucket.",
      },
      {
        term: "Pattern-Matching instanceof",
        detail: "Java 16+ lets `equals` write `if (!(o instanceof Point other)) return false;`—combining `null` rejection, type check, and cast into one clean line.",
      },
      {
        term: "Objects.equals & Objects.hash",
        detail: "`java.util.Objects` provides null-safe `Objects.equals(a, b)` and `Objects.hash(f1, f2)` helpers that remove boilerplate `if (a == null)` checks inside custom `equals`/`hashCode` implementations.",
      },
      {
        term: "Mutable Hash Key Corruption",
        detail: "Mutating a field that contributes to `hashCode()` while the object lives inside a `HashSet` or as a `HashMap` key strands the entry in the wrong bucket, breaking lookups and deletions.",
      },
      {
        term: "Java 17 Record Value Semantics",
        detail: "Records generate canonical `equals`, `hashCode`, and `toString` automatically from all record components—eliminating manual boilerplate for immutable data carriers.",
      },
    ],
    syntaxBlocks: [
      `// 1. Canonical equals, hashCode, and PII-safe toString in a Java class
import java.util.Objects;

public final class ApiClient {
    private final String clientId;
    private final String region;
    private final String secretKey; // Excluded from equals, hashCode, AND toString!

    public ApiClient(String clientId, String region, String secretKey) {
        this.clientId = Objects.requireNonNull(clientId);
        this.region = Objects.requireNonNull(region);
        this.secretKey = Objects.requireNonNull(secretKey);
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ApiClient other)) return false;
        return clientId.equals(other.clientId) && region.equals(other.region);
    }

    @Override
    public int hashCode() {
        return Objects.hash(clientId, region);
    }

    @Override
    public String toString() {
        return "ApiClient[clientId=%s, region=%s]".formatted(clientId, region);
    }
}`,
      `// 2. Proving HashSet breakage when hashCode is missing vs fixed
import java.util.HashSet;
import java.util.Set;

public class HashContractDemo {
    public static void main(String[] args) {
        Set<ApiClient> clients = new HashSet<>();
        clients.add(new ApiClient("cli-9", "ap-south-1", "s3cr3t"));

        boolean found = clients.contains(new ApiClient("cli-9", "ap-south-1", "other"));
        System.out.println("Found in HashSet: " + found); // true!
        System.out.println(clients); // [ApiClient[clientId=cli-9, region=ap-south-1]]
    }
}`,
    ],
    examples:
      "Example 1 — Checking Identity Before Field Comparisons:\nif (this == o) return true;\n// Output: Instant O(1) short-circuit when comparing an object to itself\n\nExample 2 — Record Equivalent in 1 Line:\nrecord ClientKey(String clientId, String region) {}\n// Output: Automatically implements equals, hashCode, toString cleanly!\n\nExample 3 — Redacting Secrets in toString():\n// Always omit password/token fields from toString() so log aggregators never leak secrets!",
    practicalDemo:
      "1. Comment out `hashCode()` in `ApiClient`, run `HashContractDemo`, and verify `clients.contains(...)` drops to `false`!\n2. Restore `hashCode()` and test `HashSet` deduplication and `HashMap` key lookup.\n3. Replace a 40-line immutable POJO with a 1-line `record` and inspect its `toString()` output.",
    realWorldUseCases:
      "Composite database keys in JPA (`@EmbeddedId` requiring strict `equals`/`hashCode`), Redis/Caffeine cache keys, JUnit `assertEquals` comparisons, and structured SLF4J logging.",
    summary:
      "Always implement `equals` and `hashCode` together over identical immutable fields (or use Java 17 `record`s), use `Objects.equals`/`Objects.hash` for null safety, and keep secrets out of `toString()`.",
  },

  "Composition vs Inheritance and SOLID Principles": {
    introduction:
      "Beginners often overuse `extends` to reuse helper code—creating `InstrumentedHashSet extends HashSet` or `Manager extends Employee extends Person extends AuditableEntity` hierarchies that shatter whenever a base class changes internally (the **Fragile Base Class Problem**). Senior Java architects follow a simpler rule: **favor composition over inheritance**, using `extends` *only* for true `is-a` behavioral subtypes.\n\nCombined with the five **SOLID principles**—Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion—composition turns tangled monoliths into testable, pluggable Spring and microservice architectures.",
    explanation:
      "### How It Works\n- **Why Inheritance Breaks (`Fragile Base Class`):** In Joshua Bloch's classic example, subclassing `HashSet` to count `addAll()` calls double-counts because `HashSet.addAll()` internally loops over `this.add()`! Composition (wrapping a `Set<E>` field and implementing `Set<E>`) completely eliminates coupling to parent internals.\n- **The 5 SOLID Principles in Idiomatic Java:**\n  1. **S — Single Responsibility (SRP):** One cohesive reason to change (separate `OrderValidator`, `PriceCalculator`, `OrderRepository` instead of one 1,000-line `OrderManager`).\n  2. **O — Open/Closed (OCP):** Open for extension via interfaces (`DiscountPolicy`), closed for modification (add `FestivalDiscount` without editing `CheckoutService`).\n  3. **L — Liskov Substitution (LSP):** Subtypes (`Square` vs `Rectangle`) must never break base invariants or throw surprise `UnsupportedOperationException`s.\n  4. **I — Interface Segregation (ISP):** Prefer focused interfaces (`Readable`, `Writable`) over bloated god-interfaces (`StorageEngine` with 20 methods).\n  5. **D — Dependency Inversion (DIP):** High-level services depend on abstractions (`NotificationSender` interface) injected via constructors, not concrete `new SmtpEmailClient()`.\n\n### Key Comparison / Rules\n- **Inheritance (`is-a`) vs Composition (`has-a`):** Use `extends` only when you control both classes, document self-use, or share a clear polymorphic contract; use composition (`private final Collaborator`) everywhere else.\n- **Constructor Injection Enables DIP & Testing:** Accepting interfaces in constructors (`CheckoutService(PaymentGateway gw)`) makes unit testing with fakes/mocks trivial.\n\n### Common Mistakes & Fixes\n- **God Service Classes Violating SRP:** One `UserService` handling validation, hashing, SQL, PDFs, and emails. Fix: Extract cohesive collaborators injected via constructor.\n- **`switch (type)` Chains Violating OCP:** Adding a new payment type forces editing 6 `switch` blocks across the codebase. Fix: Inject a `Map<PaymentType, PaymentProcessor>` or polymorphic interface implementations.",
    concepts: [
      {
        term: "Favor Composition Over Inheritance",
        detail: "Holding a `private final` collaborator field and delegating to it decouples your class from the collaborator's internal self-calls and allows swapping implementations at runtime.",
      },
      {
        term: "Single Responsibility & Open/Closed",
        detail: "SRP isolates each class to one business responsibility; OCP uses interfaces and polymorphism so new features are added by introducing new classes rather than rewriting existing tested logic.",
      },
      {
        term: "Liskov Substitution Principle",
        detail: "Any code written against a base type `T` must work identically when supplied any subtype `S` of `T`, without instanceof hacks or violated invariants.",
      },
      {
        term: "Interface Segregation Principle",
        detail: "Splitting monolithic interfaces into small role-specific interfaces prevents classes from implementing dummy `throw new UnsupportedOperationException()` stubs.",
      },
      {
        term: "Dependency Inversion & Constructor Injection",
        detail: "Business logic defines and depends on small output interfaces (`PaymentGateway`), while low-level adapters (`StripeGateway`) implement them—wired together via constructor arguments.",
      },
    ],
    syntaxBlocks: [
      `// 1. Open/Closed + Dependency Inversion via constructor-injected interface
interface DiscountPolicy {
    double apply(double amount);
}

final class PercentageDiscount implements DiscountPolicy {
    private final double rate;
    PercentageDiscount(double rate) { this.rate = rate; }
    @Override public double apply(double amount) { return amount * (1.0 - rate); }
}

final class FlatDiscount implements DiscountPolicy {
    private final double flat;
    FlatDiscount(double flat) { this.flat = flat; }
    @Override public double apply(double amount) { return Math.max(0.0, amount - flat); }
}

public final class CheckoutService {
    private final DiscountPolicy discountPolicy; // Composition + DIP!

    public CheckoutService(DiscountPolicy discountPolicy) {
        this.discountPolicy = discountPolicy;
    }

    public double totalAfterDiscount(double subtotal) {
        return discountPolicy.apply(subtotal);
    }

    public static void main(String[] args) {
        var vipCheckout = new CheckoutService(new PercentageDiscount(0.15));
        System.out.println("VIP Total: " + vipCheckout.totalAfterDiscount(200.0));
    }
}`,
      `// 2. Composition wrapper avoiding Fragile Base Class double-counting
import java.util.Collection;
import java.util.HashSet;
import java.util.Set;

public class CountingSet<E> {
    private final Set<E> delegate = new HashSet<>(); // Composition!
    private int addCount = 0;

    public boolean add(E e) {
        addCount++;
        return delegate.add(e);
    }

    public boolean addAll(Collection<? extends E> c) {
        addCount += c.size();
        return delegate.addAll(c); // Calls delegate.addAll, NOT this.add!
    }

    public int getAddCount() { return addCount; }
}`,
    ],
    examples:
      "Example 1 — CountingSet Accuracy:\nvar cs = new CountingSet<String>();\ncs.addAll(List.of(\"A\", \"B\", \"C\"));\nSystem.out.println(cs.getAddCount());\n// Output: 3 (extending HashSet directly would wrongly count 6!)\n\nExample 2 — ISP Splitting Printer & Scanner:\ninterface Printer { void print(String doc); }\ninterface Scanner { String scan(); }\n// SimplePrinter implements Printer only—no stubbed scan() needed!",
    practicalDemo:
      "1. Reproduce the `HashSet` double-counting bug by extending `HashSet` and overriding `add` + `addAll`, then verify `CountingSet` composition fixes it.\n2. Refactor an `if (type.equals(\"EMAIL\")) ... else if (\"SMS\")` notifier into a `NotificationSender` interface with constructor injection.\n3. Add a third `PushNotificationSender` without modifying the core `AlertService` class.",
    realWorldUseCases:
      "Spring Framework's entire IoC container (constructor-injected `@Service` components depending on repository interfaces), Strategy patterns in billing engines, and clean Hexagonal / Ports-and-Adapters architectures.",
    summary:
      "Prefer composition (`has-a`) over implementation inheritance (`is-a`) to avoid fragile coupling, design small focused interfaces, and inject abstractions through constructors to satisfy SOLID cleanly.",
  },

  "Sealed Classes, Interfaces, and Exhaustive Hierarchies": {
    introduction:
      "Traditionally, Java offered only two extremes for class extensibility: wide-open inheritance (`class Payment`) where *anyone* on the classpath could subclass you, or total lockdown (`final class Payment`) where *nobody* could. Introduced in **Java 17**, **`sealed` classes and interfaces** unlock the sweet spot: **algebraic data types (ADTs)** with a closed, compiler-known list of permitted subtypes.\n\nPaired with **Java 17 records** and **Java 21 pattern-matching `switch`**, `sealed` hierarchies let you model exact domain states (`Success | Failure | Pending`) where the compiler proves every case is handled—no `default` branch hiding unhandled states!",
    explanation:
      "### How It Works\n- **Declaring a `sealed` Hierarchy:** Use `sealed interface Result permits Success, Failure` (or `sealed class`). If all permitted subtypes live in the *same source file*, you may even omit the `permits` clause.\n- **Mandatory Subtype Modifier:** Every direct permitted subtype **must** choose exactly one of three modifiers:\n  1. **`final`:** Cannot be extended further (note: `record` types are implicitly `final`!).\n  2. **`sealed`:** Restricts *its* own subtypes further with another `permits` list.\n  3. **`non-sealed`:** Re-opens the hierarchy at that branch so external callers can extend it freely.\n- **Exhaustive `switch` Integration (Java 21):** Because the compiler knows the complete set of permitted subtypes, `switch (result) { case Success s -> ...; case Failure f -> ...; }` compiles cleanly **without a `default` branch**!\n\n### Key Comparison / Rules\n- **Same Package / Module Constraint:** Permitted subtypes must reside in the same package (unnamed module) or same JPMS module as the `sealed` parent.\n- **Sealed Interfaces + Records = Ideal Domain Modeling:** Modeling API results, AST nodes, or payment states as `sealed interface PaymentState permits Pending, Settled, Failed` with `record` subtypes gives immutability, pattern matching, and exhaustiveness with zero boilerplate.\n\n### Common Mistakes & Fixes\n- **Adding a `default` Branch to an Exhaustive Sealed `switch`:** Writing `default ->` defeats the compiler's exhaustiveness check! If a teammate adds a 4th permitted subtype next month, `default` silently swallows it instead of failing the build. Fix: Omit `default` on sealed/enum `switch`es.\n- **Forgetting `final`, `sealed`, or `non-sealed` on a Permitted Subclass:** `javac` rejects `class Card implements PaymentMethod` without one of those three keywords (unless it's a `record` or `enum`). Fix: Add `final` (or use `record`).",
    concepts: [
      {
        term: "sealed & permits",
        detail: "Restricts which classes or interfaces may directly extend or implement a type. Unlike package-private constructors, `sealed` lets external clients see and pattern-match public subtypes without creating rogue ones.",
      },
      {
        term: "final / sealed / non-sealed Subtypes",
        detail: "Every direct subtype of a sealed parent must declare whether inheritance stops (`final` / `record`), continues under tighter bounds (`sealed`), or opens back up (`non-sealed`).",
      },
      {
        term: "Algebraic Data Types (Sum Types)",
        detail: "Combining a `sealed interface` with `record` variants models 'OR' types (`Circle | Rectangle | Triangle`) cleanly, replacing brittle enum-plus-nullable-fields anti-patterns.",
      },
      {
        term: "Exhaustive Pattern Switch",
        detail: "When switching on a `sealed` type in Java 21, covering all permitted subtypes satisfies completeness with no `default` branch—turning future missing cases into compile-time errors.",
      },
      {
        term: "Same-File Implicit permits",
        detail: "When a `sealed` parent and all its subtypes reside in the same `.java` file, the `permits` clause is optional because the compiler discovers them directly.",
      },
    ],
    syntaxBlocks: [
      `// 1. Sealed interface + Record ADT + Java 21 exhaustive switch
import java.math.BigDecimal;

public sealed interface PaymentResult
        permits PaymentResult.Approved, PaymentResult.Declined, PaymentResult.PendingReview {

    record Approved(String txId, BigDecimal settledAmount) implements PaymentResult {}
    record Declined(String reasonCode) implements PaymentResult {}
    record PendingReview(String reviewerQueue) implements PaymentResult {}

    static String summarize(PaymentResult result) {
        return switch (result) {
            case Approved(var txId, var amt) -> "Paid $" + amt + " [" + txId + "]";
            case Declined(var code)          -> "Rejected: " + code;
            case PendingReview(var queue)    -> "Queued for review: " + queue;
        }; // Exhaustive! Adding a 4th subtype forces updating this switch.
    }

    static void main(String[] args) {
        System.out.println(summarize(new Approved("TX-99", new BigDecimal("49.00"))));
        System.out.println(summarize(new Declined("INSUFFICIENT_FUNDS")));
    }
}`,
      `// 2. Mixed final, sealed, and non-sealed class hierarchy
sealed class AccountEvent permits AccountCreated, BalanceChanged, ExternalPluginEvent {}

final class AccountCreated extends AccountEvent {}
sealed class BalanceChanged extends AccountEvent permits Deposited, Withdrawn {}
final class Deposited extends BalanceChanged {}
final class Withdrawn extends BalanceChanged {}
non-sealed class ExternalPluginEvent extends AccountEvent {} // Open for extensions!`,
    ],
    examples:
      "Example 1 — Modeling Optional/Either Results Cleanly:\nsealed interface ApiOutcome<T> permits Ok, Err {}\nrecord Ok<T>(T data) implements ApiOutcome<T> {}\nrecord Err<T>(String message) implements ApiOutcome<T> {}\n// Output: Forces callers to handle both Ok and Err explicitly!\n\nExample 2 — Expression AST Evaluator:\nsealed interface Expr permits Num, Add, Mul {}\n// switch (e) { case Num(int v) -> v; case Add(var l, var r) -> eval(l) + eval(r); ... }",
    practicalDemo:
      "1. Model a `sealed interface Notification` with three `record` variants (`Email`, `Sms`, `Push`) and write an exhaustive Java 21 `switch` formatter with no `default`.\n2. Add a 4th permitted variant `Webhook` and observe `javac` immediately pinpointing every `switch` that needs updating.\n3. Mark one variant `non-sealed` and verify an external subclass can extend it.",
    realWorldUseCases:
      "Domain state machines (Order `Draft | Submitted | Shipped | Cancelled`), compiler AST nodes, Railway-Oriented error returns (`Result<T, E>`), and JDK 21's own `java.lang.constant.ConstantDesc` API.",
    summary:
      "Use `sealed` interfaces and classes (paired with `record`s and `final`/`non-sealed` modifiers) to model closed domain hierarchies and unlock compiler-verified exhaustive `switch` handling without `default` blind spots.",
  },

  "Nested, Inner, Local, and Anonymous Classes": {
    introduction:
      "Java lets you define classes inside other classes in four distinct ways: **`static` nested classes**, **non-static inner classes**, **local classes** inside methods, and **anonymous classes** created inline on the fly. Knowing when to use each—and especially why **non-static inner classes secretly hold a hidden reference to their outer instance**—prevents both memory leaks and cryptic serialization failures.",
    explanation:
      "### How It Works\n- **1. `static` Nested Class:** Declared with `static class Builder` inside `Order`. It has **no reference** to any outer `Order` instance (acts like a top-level class namespaced inside `Order`, able to read `Order`'s `private static` members). *Should be your default choice!*\n- **2. Non-Static Inner Class:** Declared without `static` (`class NodeIterator`). Every instance holds a synthetic `this$0` pointer back to the enclosing outer object, allowing direct access to outer `private` instance fields—at the cost of keeping the outer object alive in memory!\n- **3. Local Class:** Defined inside a method body; can read local variables only if they are **`final` or effectively final**.\n- **4. Anonymous Class:** Inline one-off subclass/implementation (`new Runnable() { public void run() { ... } }`). Still useful when implementing interfaces with *multiple* abstract methods or overriding a class constructor, while **lambdas** replace single-method (`@FunctionalInterface`) anonymous classes cleanly.\n\n### Key Comparison / Rules\n- **Always Prefer `static` Nested Classes Unless You Need Outer Instance State:** Joshua Bloch's Item 24: a non-static inner class prevents Garbage Collection of a huge outer object if any inner callback or iterator outlives it!\n- **Lambdas vs Anonymous Classes:** Anonymous classes create a separate `.class` file (`Outer$1.class`) and have their own `this`; lambdas use `invokedynamic` and capture the *enclosing* `this`.\n- **Effectively Final Capture Rule:** Local and anonymous classes copy captured local variables (they can't share stack frames after a method returns!), so Java requires captured locals to never be reassigned.\n\n### Common Mistakes & Fixes\n- **Memory Leaks from Non-Static Listeners/Threads:** Passing an anonymous or non-static inner `Runnable` to a long-lived executor traps the outer `Activity`/`Service` in memory! Fix: Use a `static` nested class or lambda that captures only needed data.\n- **Trying to Instantiate an Inner Class Directly (`new Outer.Inner()`):** Fails without an outer instance! Fix: Either make `Inner` `static`, or call `outer.new Inner()`. ",
    concepts: [
      {
        term: "Static Nested Class",
        detail: "A nested helper class declared `static` that behaves like a regular top-level class scoped inside its outer namespace. It carries zero hidden `this$0` reference and is ideal for `Builder`s and internal nodes (`Map.Entry`).",
      },
      {
        term: "Non-Static Inner Class",
        detail: "An instance-bound inner class carrying an implicit pointer to its creating outer instance (`Outer.this`). While convenient for iterators accessing outer fields, it prevents outer GC until every inner instance dies.",
      },
      {
        term: "Effectively Final Variables",
        detail: "Local variables referenced inside local classes, anonymous classes, or lambdas must never be reassigned after initialization. Because stack locals disappear when a method returns, Java captures a snapshot copy.",
      },
      {
        term: "Anonymous Class",
        detail: "An unnamed inline class expression implementing an interface or extending an abstract/concrete class on the spot. Required for multi-method interfaces like `MouseAdapter` where lambdas cannot apply.",
      },
      {
        term: "Synthetic Outer Reference (this$0)",
        detail: "The hidden field generated by `javac` inside non-static inner classes pointing back to the enclosing instance—often causing unexpected `NotSerializableException` or memory retention bugs.",
      },
    ],
    syntaxBlocks: [
      `// 1. Static nested Builder pattern (zero hidden outer pointer!)
public final class HttpRequest {
    private final String url;
    private final int timeoutMs;

    private HttpRequest(Builder b) {
        this.url = b.url;
        this.timeoutMs = b.timeoutMs;
    }

    public static class Builder {
        private final String url;
        private int timeoutMs = 3000;

        public Builder(String url) { this.url = url; }
        public Builder timeoutMs(int ms) { this.timeoutMs = ms; return this; }
        public HttpRequest build() { return new HttpRequest(this); }
    }

    public static void main(String[] args) {
        HttpRequest req = new HttpRequest.Builder("https://api.vinix.edu")
                .timeoutMs(5000)
                .build();
        System.out.println(req.url + " (" + req.timeoutMs + "ms)");
    }
}`,
      `// 2. Non-static inner class vs multi-method Anonymous Class
import java.util.Comparator;
import java.util.List;
import java.util.ArrayList;

public class InnerAndAnonDemo {
    private String prefix = "[LOG]";

    class Formatter { // Non-static: reads Outer's private 'prefix' via Outer.this
        String format(String msg) { return InnerAndAnonDemo.this.prefix + " " + msg; }
    }

    public static void main(String[] args) {
        var outer = new InnerAndAnonDemo();
        var fmt = outer.new Formatter();
        System.out.println(fmt.format("Started"));

        List<String> words = new ArrayList<>(List.of("Java", "C", "Python"));
        // Anonymous class (prefer lambda s1, s2 -> ... for single-method interfaces!)
        words.sort(new Comparator<String>() {
            @Override public int compare(String a, String b) {
                return Integer.compare(a.length(), b.length());
            }
        });
        System.out.println("Sorted: " + words);
    }
}`,
    ],
    examples:
      "Example 1 — Effectively Final Local Variable Error:\nint count = 0;\n// Runnable r = () -> System.out.println(count); // COMPILE ERROR if count++ appears below!\n\nExample 2 — Builder Inside Domain Class:\n// HashMap.Node<K,V> in the JDK is a static nested class so nodes don't hold an extra 8-byte pointer back to the HashMap!\n\nExample 3 — Local Class Inside a Method:\nvoid process() {\n    class Pair { int a, b; }\n    var p = new Pair();\n}",
    practicalDemo:
      "1. Implement a `UserProfile.Builder` as a `public static class` with fluent setter methods returning `Builder` and `build()`.\n2. Run `javap -p 'InnerAndAnonDemo$Formatter'` to inspect the compiler-generated `final InnerAndAnonDemo this$0;` field.\n3. Convert a single-method anonymous `Comparator` into a clean lambda / `Comparator.comparingInt`.",
    realWorldUseCases:
      "Lombok/manual `Builder` classes (`Request.Builder`), `HashMap.Node` / `LinkedList.Node` private static nodes, custom `Iterator` inner classes, and GUI event adapters.",
    summary:
      "Default to `static` nested classes (such as `Builder`s and internal nodes) to avoid hidden outer-instance retention, reserve non-static inner classes for tight instance helpers like iterators, and use lambdas instead of single-method anonymous classes.",
  },

  "Enums with Fields, Constructors, and Methods": {
    introduction:
      "In C or older codebases, magic constants like `static final int STATUS_PAID = 2;` invite invalid integers (`999`), cryptic logs (`2`), and broken `switch` blocks. Java's **`enum`** is far more powerful than a simple integer alias: every Java `enum` is a **full-fledged, type-safe class** with a fixed set of singleton instances, private constructors, fields, concrete methods, and even per-constant abstract method overrides!\n\nPaired with ultra-fast **`EnumSet`** (backed by a single `long` bit vector) and **`EnumMap`** (backed by a compact array indexed by `ordinal()`), enums turn finite domain choices into self-documenting, high-speed state machines.",
    explanation:
      "### How It Works\n- **Rich Enum Classes:** Every `enum` extends `java.lang.Enum<E>` implicitly (cannot extend another class, *can* implement interfaces!). Enum constructors are **implicitly `private`** (writing `public` fails to compile), ensuring no caller can instantiate extra constants.\n- **Constant-Specific Method Bodies:** An `enum` can declare an `abstract` method that each constant implements individually (Strategy Pattern right inside the enum!).\n- **Built-In Methods:** `values()` returns an array of all constants in declaration order; `valueOf(\"NAME\")` parses exact string names (throws `IllegalArgumentException` if missing); `name()` returns the exact constant identifier; `ordinal()` returns 0-based position.\n- **`EnumSet` & `EnumMap`:** `EnumSet.of(Role.ADMIN, Role.EDITOR)` stores flags in a 64-bit bitmask—orders of magnitude faster and smaller than `HashSet<Role>`! `EnumMap<Role, Integer>` stores values in a flat `Object[]` indexed by ordinal—zero hashing overhead!\n\n### Key Comparison / Rules\n- **Compare Enums with `==` (or `equals`):** Because enum constants are guaranteed singletons per JVM ClassLoader, `status == OrderStatus.PAID` is null-safe, fast, and compile-time type-checked!\n- **Never Persist `ordinal()` to a Database or JSON:** Inserting a new enum constant in the middle shifts every subsequent `ordinal()` silently, corrupting saved database rows! Always persist `name()` or an explicit stable `code` field.\n- **Avoid `Enum.valueOf()` Without Validation/Lookup Map:** `valueOf` throws `IllegalArgumentException` on unknown strings or wrong casing; build a `static final Map<String, MyEnum>` for fast safe lookups.\n\n### Common Mistakes & Fixes\n- **Mutable Fields Inside an Enum:** Because enum constants are global singletons, adding a setter inside an enum creates shared global mutable state! Fix: Make all enum fields `private final`.\n- **Relying on `toString()` Over `name()` for Serialization:** Overriding `toString()` for pretty UI display breaks persistence if callers serialize `toString()` instead of `name()`. Keep `name()` (or an explicit `code`) for wire protocols.",
    concepts: [
      {
        term: "Type-Safe Singleton Constants",
        detail: "Each enum value is a compile-time-checked singleton instance constructed once when the enum class loads. Invalid values like `status = 99` are rejected at compile time.",
      },
      {
        term: "Enum Fields & Private Constructors",
        detail: "Enums can carry `private final` metadata fields (tax rates, HTTP codes, descriptions) initialized via private constructors declared after the constant list.",
      },
      {
        term: "Constant-Specific Behavior",
        detail: "Declaring an `abstract` method inside an enum forces every constant to supply its own implementation—replacing conditional `switch` statements with clean polymorphism.",
      },
      {
        term: "EnumSet & EnumMap",
        detail: "Specialized `Set` and `Map` implementations built exclusively for enum keys using bit vectors (`EnumSet`) and ordinal-indexed arrays (`EnumMap`), outperforming `HashSet` and `HashMap` dramatically.",
      },
      {
        term: "ordinal() Persistence Hazard",
        detail: "`ordinal()` returns the 0-based declaration index, which silently changes if constants are reordered or inserted. Store `name()` or a dedicated immutable `code` string in databases instead.",
      },
    ],
    syntaxBlocks: [
      `// 1. Rich Enum with fields, constant-specific method, and safe code lookup
import java.util.Arrays;
import java.util.Map;
import java.util.Optional;
import java.util.function.Function;
import java.util.stream.Collectors;

public enum ShippingTier {
    STANDARD("STD", 5.00) {
        @Override public int estimatedDays() { return 5; }
    },
    EXPRESS("EXP", 15.00) {
        @Override public int estimatedDays() { return 2; }
    },
    OVERNIGHT("OVN", 30.00) {
        @Override public int estimatedDays() { return 1; }
    };

    private final String code;
    private final double fee;

    private static final Map<String, ShippingTier> BY_CODE = Arrays.stream(values())
            .collect(Collectors.toUnmodifiableMap(t -> t.code, Function.identity()));

    ShippingTier(String code, double fee) {
        this.code = code;
        this.fee = fee;
    }

    public abstract int estimatedDays();
    public String code() { return code; }
    public double fee() { return fee; }

    public static Optional<ShippingTier> fromCode(String code) {
        return Optional.ofNullable(BY_CODE.get(code));
    }
}`,
      `// 2. High-speed EnumSet and EnumMap usage
import java.util.EnumMap;
import java.util.EnumSet;

public class EnumCollectionsDemo {
    enum Permission { READ, WRITE, DELETE, AUDIT }

    public static void main(String[] args) {
        EnumSet<Permission> editorPerms = EnumSet.of(Permission.READ, Permission.WRITE);
        EnumSet<Permission> missing = EnumSet.complementOf(editorPerms);
        System.out.println("Editor: " + editorPerms + " | Missing: " + missing);

        EnumMap<Permission, String> descriptions = new EnumMap<>(Permission.class);
        descriptions.put(Permission.READ, "View records");
        descriptions.put(Permission.WRITE, "Create & update records");
        System.out.println("READ desc: " + descriptions.get(Permission.READ));
        System.out.println("Express lookup: " + ShippingTier.fromCode("EXP"));
    }
}`,
    ],
    examples:
      "Example 1 — Null-Safe Enum Comparison with ==:\nShippingTier tier = null;\nif (tier == ShippingTier.EXPRESS) { ... } // Safe! Never throws NPE (unlike tier.equals(...))\n\nExample 2 — Implementing an Interface on an Enum:\nenum MathOp implements java.util.function.DoubleBinaryOperator {\n    PLUS((a, b) -> a + b), MINUS((a, b) -> a - b);\n    private final java.util.function.DoubleBinaryOperator op;\n    MathOp(java.util.function.DoubleBinaryOperator op) { this.op = op; }\n    @Override public double applyAsDouble(double a, double b) { return op.applyAsDouble(a, b); }\n}",
    practicalDemo:
      "1. Create an `OrderStatus` enum (`NEW`, `PAID`, `SHIPPED`, `CANCELLED`) with a `boolean canTransitionTo(OrderStatus next)` method enforcing valid state transitions.\n2. Build an `O(1)` `fromCode` lookup map inside an enum and verify invalid codes return `Optional.empty()`.\n3. Replace a `HashSet<Role>` with `EnumSet.of(...)` and `EnumSet.allOf(Role.class)`.",
    realWorldUseCases:
      "HTTP status codes (`HttpStatus` in Spring), payment/order state machines, currency codes with decimal precision metadata, and RBAC permission sets backed by `EnumSet`.",
    summary:
      "Model finite domain choices as rich immutable `enum`s with `private final` fields and constant-specific methods, compare them with `==`, never persist `ordinal()`, and pair them with `EnumSet` and `EnumMap`.",
  },

  "try-with-resources, Suppressed Exceptions, and Custom Hierarchies": {
    introduction:
      "Before Java 7, closing database connections or file streams inside nested `try { ... } finally { conn.close(); }` blocks was notoriously error-prone: if the `try` block threw an `IOException` *and* `close()` inside `finally` threw a second exception, the original root failure was silently overwritten and lost forever!\n\nJava's **`try-with-resources`** statement solves both leaks and masked root errors cleanly: every resource implementing **`AutoCloseable`** closes automatically in **reverse declaration order**, while any secondary exceptions thrown during closing are preserved as **suppressed exceptions** (`ex.getSuppressed()`). Combined with clean **custom exception hierarchies** and **exception chaining**, errors stay traceable from infrastructure up to REST controllers.",
    explanation:
      "### How It Works\n- **`AutoCloseable` & `Closeable`:** `AutoCloseable` defines `void close() throws Exception` (`Closeable` narrows it to `IOException`). Any variable declared in `try (var a = ...; var b = ...)` closes automatically when the block exits normally or via exception.\n- **Reverse Close Order:** If `a` opens before `b` (`try (var a = openA(); var b = openB())`), the JVM guarantees `b.close()` runs **first**, then `a.close()`—preserving dependency lifetimes (e.g., `BufferedWriter` flushes to `FileWriter` before closing).\n- **Suppressed Exceptions:** When the `try` body throws `PrimaryException` and `close()` also throws `CloseException`, Java keeps `PrimaryException` as the thrown exception and attaches `CloseException` via `addSuppressed()`, visible under `Suppressed:` in stack traces!\n- **Custom Exception Hierarchies & Chaining:** Define a base domain exception (e.g., `BankingException extends RuntimeException`) with constructors accepting `(String message, Throwable cause)` so low-level `SQLException`s chain cleanly via `initCause` / `super(msg, cause)` without losing the stack trace.\n\n### Key Comparison / Rules\n- **Java 9+ Effectively Final Resource Variables:** You can pass an existing effectively final resource directly: `try (reader) { ... }` without redeclaring a new local variable.\n- **Checked vs Unchecked Custom Exceptions:** Use **unchecked** (`RuntimeException`) for unrecoverable infrastructure or programmer errors and clean Spring transactional rollbacks; use **checked** (`Exception`) *only* when the immediate caller can meaningfully recover.\n- **Never Swallow `catch (Exception e) {}` Empty:** Always log, rethrow wrapped with context (`throw new StorageException(\"Failed reading \" + path, e);`), or handle explicitly.\n\n### Common Mistakes & Fixes\n- **Dropping the Original Cause When Rethrowing:** Writing `throw new ServiceException(e.getMessage());` wipes out the original `SQLException` line number and stack trace! Fix: Always pass `e` as the second argument: `throw new ServiceException(\"Save failed\", e)`.\n- **Using Non-Atomic Multi-Resource Inline Creation:** Writing `try (var br = new BufferedReader(new FileReader(p)))` works unless `BufferedReader` constructor fails before `FileReader` wraps; declaring outer and wrapper separately guarantees both close cleanly.",
    concepts: [
      {
        term: "try-with-resources",
        detail: "Language construct accepting one or more `AutoCloseable` resources in `try (...)` and generating compiler-guaranteed `finally` cleanup blocks, eliminating leaked file descriptors and DB connections.",
      },
      {
        term: "Reverse Closing Order",
        detail: "Resources declared in `try (R1; R2)` close in exact reverse order (`R2.close()` then `R1.close()`), ensuring outer buffered wrappers flush before inner streams close.",
      },
      {
        term: "Suppressed Exceptions",
        detail: "Exceptions thrown inside automatic `close()` calls while a primary exception is already unwinding are attached to the primary exception's `getSuppressed()` array instead of overwriting the root cause.",
      },
      {
        term: "Exception Chaining (Cause)",
        detail: "Wrapping a low-level technical exception (`IOException`, `SQLException`) inside a higher-level domain exception via `super(message, cause)` preserves the full diagnostic stack under `Caused by:`.",
      },
      {
        term: "Domain Exception Hierarchy",
        detail: "Grouping domain errors under a shared base class (`PaymentException` -> `InsufficientFundsException`, `CardExpiredException`) lets callers catch broad or granular failures cleanly.",
      },
    ],
    syntaxBlocks: [
      `// 1. Custom AutoCloseable proving reverse close order & suppressed exceptions
public class TryWithResourcesDemo {
    static class Resource implements AutoCloseable {
        private final String name;
        private final boolean failOnClose;

        Resource(String name, boolean failOnClose) {
            this.name = name;
            this.failOnClose = failOnClose;
            System.out.println("Opened " + name);
        }

        @Override public void close() {
            System.out.println("Closing " + name);
            if (failOnClose) throw new IllegalStateException("Close failed: " + name);
        }
    }

    public static void main(String[] args) {
        try (var r1 = new Resource("DB-Conn", false);
             var r2 = new Resource("Statement", true)) {
            throw new RuntimeException("Query execution failed!");
        } catch (RuntimeException primary) {
            System.out.println("Primary: " + primary.getMessage());
            for (Throwable sup : primary.getSuppressed()) {
                System.out.println("Suppressed: " + sup.getMessage());
            }
        }
    }
}`,
      `// 2. Domain Exception Hierarchy with cause chaining & structured metadata
public class DomainHierarchyDemo {
    public static class OrderException extends RuntimeException {
        private final String errorCode;
        public OrderException(String code, String msg, Throwable cause) {
            super(msg, cause);
            this.errorCode = code;
        }
        public String errorCode() { return errorCode; }
    }

    public static final class InventoryShortageException extends OrderException {
        public InventoryShortageException(String sku) {
            super("OUT_OF_STOCK", "Insufficient stock for " + sku, null);
        }
    }

    public static void main(String[] args) {
        try {
            throw new InventoryShortageException("SKU-42");
        } catch (OrderException ex) {
            System.out.println(ex.errorCode() + " -> " + ex.getMessage());
        }
    }
}`,
    ],
    examples:
      "Example 1 — Output of TryWithResourcesDemo:\n// Opened DB-Conn\n// Opened Statement\n// Closing Statement   <-- Reverse order!\n// Closing DB-Conn\n// Primary: Query execution failed!\n// Suppressed: Close failed: Statement\n\nExample 2 — Wrapping Low-Level I/O Exception with Context:\ntry { return Files.readString(path); }\ncatch (IOException e) { throw new UncheckedIOException(\"Failed loading config: \" + path, e); }",
    practicalDemo:
      "1. Run `TryWithResourcesDemo` and verify the exact open/close sequence and `getSuppressed()` output.\n2. Create a 2-level custom exception hierarchy (`BillingException` -> `PaymentDeclinedException`) carrying an `errorCode` and `cause`.\n3. Wrap a simulated `IOException` inside `BillingException` and inspect `Caused by:` in `printStackTrace()`.",
    realWorldUseCases:
      "JDBC `Connection`/`PreparedStatement`/`ResultSet` cleanup, Spring `@ControllerAdvice` global exception mappers translating domain exceptions (`errorCode`) into RFC 7807 Problem Details JSON, and `ExecutorService` auto-closing in Java 19+.",
    summary:
      "Manage every `AutoCloseable` resource with `try-with-resources` to guarantee reverse-order cleanup and suppressed-exception preservation, and wrap low-level failures into domain exceptions with `cause` chaining.",
  },

  "Assertions, Preconditions, and Defensive Programming": {
    introduction:
      "Silent data corruption is far worse than an immediate crash: if a negative discount or `null` customer ID sneaks past a service boundary, it may corrupt a database table ten minutes later with no obvious trace back to the caller. **Defensive programming** applies the **Fail-Fast principle**—validating inputs at public method boundaries immediately with explicit exceptions, while verifying internal programmer invariants with `assert` during development and tests.\n\nJava builds standard precondition helpers right into **`java.util.Objects`** (`requireNonNull`, `checkIndex`, `checkFromToIndex`), removing ad-hoc boilerplate while generating clear failure diagnostics.",
    explanation:
      "### How It Works\n- **Public Preconditions (Always Active in Production):**\n  - `Objects.requireNonNull(arg, \"customerId must not be null\")` throws `NullPointerException` immediately.\n  - `IllegalArgumentException`: Invalid method argument (`qty <= 0`, `email` blank).\n  - `IllegalStateException`: Object is in the wrong lifecycle state (`order.ship()` called on a `CANCELLED` order!).\n  - `Objects.checkIndex(index, length)` (Java 9+): Intrinsically bounds-checks indices and throws `IndexOutOfBoundsException`.\n- **Java `assert` Statements (Disabled by Default!):** `assert balance >= 0 : \"Negative balance: \" + balance;` checks internal invariants *only* when the JVM runs with `-ea` (`-enableassertions`). Never use `assert` to validate public API inputs or execute side effects!\n\n### Key Comparison / Rules\n- **Preconditions vs `assert`:** Public methods, constructors, and REST DTOs *must* use `if (...) throw IllegalArgumentException` / `Objects.requireNonNull` because production JVMs run without `-ea`. Reserve `assert` for internal `private` helper invariants and tests.\n- **`IllegalArgumentException` vs `IllegalStateException`:** Pick `IllegalArgumentException` when the *caller's argument* is bad regardless of object state; pick `IllegalStateException` when the *receiver's state* forbids the call.\n- **Lazy Error Message Formatting:** `Objects.requireNonNull(obj, () -> \"Missing \" + expensiveContext())` evaluates the lambda *only* when `obj` is `null`!\n\n### Common Mistakes & Fixes\n- **Putting Side Effects Inside `assert`:** Writing `assert list.remove(x);` removes `x` *only* when `-ea` is passed and skips removing `x` in production! Fix: Never mutate state inside `assert`.\n- **Relying on `assert` for Security or Input Validation:** In production (no `-ea`), `assert user != null;` is completely skipped! Fix: Use `Objects.requireNonNull` and explicit `if` throws.",
    concepts: [
      {
        term: "Fail-Fast Preconditions",
        detail: "Checking arguments at the top of public methods and constructors stops invalid state before it propagates downstream, making stack traces point straight at the offending caller.",
      },
      {
        term: "Objects.requireNonNull & checkIndex",
        detail: "Standard `java.util.Objects` guards validating non-null references (with optional lazy `Supplier<String>` messages) and array/slice bounds (`checkIndex`, `checkFromToIndex`).",
      },
      {
        term: "IllegalArgumentException vs IllegalStateException",
        detail: "`IllegalArgumentException` signals a bad parameter passed by the caller (`amount <= 0`), whereas `IllegalStateException` signals an invalid lifecycle operation on the object (`submitting an already closed batch`).",
      },
      {
        term: "assert & -ea Flag",
        detail: "`assert condition : message;` throws `AssertionError` if false—but *only* when assertions are enabled at launch via `java -ea`. Without `-ea`, the JVM skips assertion checks with near-zero cost.",
      },
      {
        term: "Postcondition & Class Invariant Checks",
        detail: "Internal assertions verify assumptions that should mathematically never break (`assert sortedList.size() == input.size()`), catching logic bugs immediately during unit testing.",
      },
    ],
    syntaxBlocks: [
      `// 1. Fail-fast public preconditions with Objects helpers & state checks
import java.util.Objects;

public class DefensiveTransfer {
    enum Status { OPEN, CLOSED }
    private Status status = Status.OPEN;
    private long balanceCents = 10_000;

    public void withdraw(String requestId, long amountCents) {
        Objects.requireNonNull(requestId, "requestId must not be null");
        if (requestId.isBlank()) {
            throw new IllegalArgumentException("requestId must not be blank");
        }
        if (amountCents <= 0) {
            throw new IllegalArgumentException("amountCents must be > 0, got: " + amountCents);
        }
        if (status != Status.OPEN) {
            throw new IllegalStateException("Cannot withdraw from CLOSED account");
        }
        if (amountCents > balanceCents) {
            throw new IllegalStateException("Insufficient funds");
        }
        balanceCents -= amountCents;
        assert balanceCents >= 0 : "Class invariant violated: negative balance";
    }

    public static int sliceElement(int[] arr, int idx) {
        Objects.checkIndex(idx, arr.length); // Clean bounds check!
        return arr[idx];
    }
}`,
      `// 2. Enabling assertions in CLI & Maven Surefire
// Run with assertions enabled for your package:
//   java -ea:com.vinix... DefensiveTransfer
//
// Disable assertions (default in production):
//   java DefensiveTransfer`,
    ],
    examples:
      "Example 1 — Lazy Supplier Message in requireNonNull:\nObjects.requireNonNull(order, () -> \"Order missing for user=\" + userId);\n// Output: String concatenation runs ONLY if order is actually null!\n\nExample 2 — Bounds Range Guard (Java 9+):\nObjects.checkFromToIndex(from, to, buffer.length);\n// Output: Validates 0 <= from <= to <= buffer.length in one intrinsic call\n\nExample 3 — Detecting Disabled Assertions:\nboolean ea = false;\nassert ea = true;\nSystem.out.println(\"Assertions enabled: \" + ea);",
    practicalDemo:
      "1. Write a `Range(int start, int end)` record using a compact constructor that rejects `start > end` with `IllegalArgumentException`.\n2. Run `DefensiveTransfer` with and without `-ea` to observe `assert` only firing when `-ea` is enabled.\n3. Replace manual `if (idx < 0 || idx >= len)` checks with `Objects.checkIndex(idx, len)`.",
    realWorldUseCases:
      "High-integrity financial domain constructors, JDK `String`/`ByteBuffer` intrinsics (`Objects.checkFromToIndex`), and Guava/Spring `Assert` precondition layers.",
    summary:
      "Validate every public boundary fail-fast using `Objects.requireNonNull`, `IllegalArgumentException`, and `IllegalStateException`; use `assert` (with `-ea` during testing) strictly for internal side-effect-free invariants.",
  },

  "Generic Bounds, Wildcards, and Type Erasure": {
    introduction:
      "Basic generics (`List<String>`) are straightforward—until you try passing a `List<Integer>` into a method expecting `List<Number>` and hit a sudden compile error! Unlike Java arrays (which are *covariant* and fail at runtime with `ArrayStoreException`), Java generics are **invariant** at compile time to guarantee 100% type safety.\n\nTo make generic APIs flexible without sacrificing type safety, Java offers **bounded type parameters**, **bounded wildcards (`? extends T` and `? super T`)** governed by the **PECS rule**, and **type erasure** mechanics (plus synthetic bridge methods) under the JVM hood.",
    explanation:
      "### How It Works\n- **Generic Invariance:** Even though `Integer` extends `Number`, `List<Integer>` is **NOT** a subtype of `List<Number>`! Otherwise you could insert a `Double` into a `List<Integer>` through a `List<Number>` alias.\n- **PECS (Producer `extends`, Consumer `super`):**\n  - **`? extends T` (Upper Bounded Wildcard — Producer/Read-Only):** Accepts `List<Integer>`, `List<Double>`, `List<Number>`. You can *read* `Number` elements out safely, but you **cannot `add()`** anything (except `null`) because the concrete subtype is unknown.\n  - **`? super T` (Lower Bounded Wildcard — Consumer/Write-Only):** Accepts `List<Integer>`, `List<Number>`, `List<Object>`. You can safely **`add(Integer)`**, while reading returns only `Object`.\n- **Multiple Bounds:** `<T extends Number & Comparable<T>>` enforces that `T` satisfies a class (must appear *first*) plus any number of interfaces.\n- **Type Erasure & Bridge Methods:** At compile time, `javac` checks generic types and then *erases* `<T>` down to `Object` (or its upper bound like `Number`), inserting automatic casts and **synthetic bridge methods** so polymorphism stays intact across legacy bytecode.\n\n### Key Comparison / Rules\n- **`?` (Unbounded Wildcard `List<?>`) vs Raw `List`:** Never write raw `List`! `List<?>` preserves type safety (forbids `.add(...)` corruptions) while accepting any `List<T>`.\n- **Consequences of Type Erasure:** You cannot write `new T()`, `new T[10]`, `obj instanceof List<String>`, or overload `void f(List<String>)` alongside `void f(List<Integer>)`.\n- **Type Tokens (`Class<T>`) Workaround:** Pass `Class<T> clazz` to instantiate or deserialize generically (`mapper.readValue(json, User.class)`).\n\n### Common Mistakes & Fixes\n- **Using `List<T>` Instead of `List<? extends T>` on Read APIs:** `double sum(List<Number> nums)` rejects `List<Integer>`! Fix: Change parameter to `List<? extends Number> nums`.\n- **Trying to `add()` Into `List<? extends Number>`:** Fails compilation! Fix: If the method *writes* integers into a caller list, declare `List<? super Integer> dest` (like `Collections.copy(dest, src)`!).",
    concepts: [
      {
        term: "Generic Invariance",
        detail: "For distinct types `A` and `B`, `List<A>` has no subtype relationship with `List<B>`, even if `A extends B`. This compile-time invariance prevents heap corruption that covariant arrays (`Object[] = new String[2]`) suffer at runtime.",
      },
      {
        term: "PECS Rule (Producer Extends, Consumer Super)",
        detail: "Use `<? extends T>` when a collection *produces* `T` values you only read (`src`), and `<? super T>` when a collection *consumes* `T` values you write into it (`dest`). Return types should rarely use wildcards.",
      },
      {
        term: "Type Erasure & Bridge Methods",
        detail: "The JVM has no runtime reified `List<String>` vs `List<Integer>` class files; `javac` erases type arguments to `Object` or their first bound and emits casts plus compiler bridge methods to preserve overridden signatures.",
      },
      {
        term: "Multiple Bounds (<T extends C & I1 & I2>)",
        detail: "Restricts a type parameter to extend at most one class (listed first) and implement one or more interfaces, enabling methods like `<T extends Comparable<? super T>> T max(List<T>)`.",
      },
      {
        term: "Type Tokens (Class<T>)",
        detail: "Because `T.class` and `new T()` are illegal after erasure, libraries accept `Class<T> type` parameters at runtime to instantiate objects, inspect annotations, or cast dynamically.",
      },
    ],
    syntaxBlocks: [
      `// 1. PECS in action: reading from Producer (? extends) & writing to Consumer (? super)
import java.util.ArrayList;
import java.util.List;

public class PecsWildcardDemo {
    static double sumNumbers(List<? extends Number> src) {
        double total = 0.0;
        for (Number n : src) {
            total += n.doubleValue();
        }
        // src.add(10); // Compile error: producer cannot accept writes!
        return total;
    }

    static void appendIntegers(List<? super Integer> dest, int count) {
        for (int i = 1; i <= count; i++) {
            dest.add(i); // Safe: any supertype of Integer accepts Integer!
        }
    }

    public static void main(String[] args) {
        List<Integer> ints = List.of(10, 20, 30);
        List<Double> doubles = List.of(1.5, 2.5);
        System.out.println("Sum ints: " + sumNumbers(ints));
        System.out.println("Sum doubles: " + sumNumbers(doubles));

        List<Number> numbersBucket = new ArrayList<>();
        appendIntegers(numbersBucket, 3);
        System.out.println("Bucket: " + numbersBucket);
    }
}`,
      `// 2. Recursive generic bound & Class<T> Type Token factory
import java.util.List;

public class BoundsAndTokens {
    public static <T extends Comparable<? super T>> T maxOf(List<T> items) {
        if (items.isEmpty()) throw new IllegalArgumentException("Empty list");
        T best = items.get(0);
        for (int i = 1; i < items.size(); i++) {
            if (items.get(i).compareTo(best) > 0) best = items.get(i);
        }
        return best;
    }

    public static <T> T createDefault(Class<T> type) throws Exception {
        return type.getDeclaredConstructor().newInstance(); // Type token workaround!
    }

    public static void main(String[] args) throws Exception {
        System.out.println("Max: " + maxOf(List.of("Alpha", "Gamma", "Beta")));
        StringBuilder sb = createDefault(StringBuilder.class);
        System.out.println("Instantiated: " + sb.getClass().getSimpleName());
    }
}`,
    ],
    examples:
      "Example 1 — JDK Collections.copy Signature (Classic PECS):\n// public static <T> void copy(List<? super T> dest, List<? extends T> src)\n// Allows copying List<Integer> into List<Number> or List<Object>!\n\nExample 2 — Type Erasure Clash:\n// void process(List<String> a) {}  // Erases to process(List)\n// void process(List<Integer> b) {} // COMPILE ERROR: same erasure!\n\nExample 3 — Safe instanceof on Erased Generic:\nif (obj instanceof List<?> list) { System.out.println(list.size()); }",
    practicalDemo:
      "1. Implement a generic `copyIfMatches(List<? extends T> src, List<? super T> dest, Predicate<? super T> filter)` method and copy `List<Integer>` elements into `List<Number>`.\n2. Run `javap -p -c` on a generic `Comparable` class to observe compiler-generated `bridge` methods and erased `checkcast` instructions.\n3. Fix a raw `List` method to use `List<?>` cleanly.",
    realWorldUseCases:
      "Java Streams (`Stream.filter(Predicate<? super T>)`, `Stream.map(Function<? super T, ? extends R>)`), `Collections.sort`, Jackson `TypeReference<List<User>>` super-type tokens, and Spring Data `JpaRepository<T, ID>`.",
    summary:
      "Remember Java generics are invariant and erased at runtime: apply PECS (`? extends` for producers, `? super` for consumers), use `Class<T>` type tokens when runtime types are required, and never revert to raw types.",
  },

  "ArrayList, LinkedList, and CopyOnWriteArrayList Internals": {
    introduction:
      "Almost every Java developer reaches for `new ArrayList<>()` by default—and for good reason! Yet understanding *how* `ArrayList` grows dynamically, why `LinkedList` almost always loses even on insertions due to CPU cache misses, and when **`CopyOnWriteArrayList`** solves concurrent listener iteration makes your collection choices razor-sharp.\n\nKnowing `List` internals—capacity pre-sizing, **fail-fast `modCount` iterators**, **`RandomAccess`** marker optimization, and **`List.of` immutability**—prevents `ConcurrentModificationException`s and hidden $O(n^2)$ resize storms.",
    explanation:
      "### How It Works\n- **`ArrayList<E>` Internals:** Backed by a contiguous `Object[] elementData` array. Default initial capacity is `0` (lazily allocated to `10` on first `add()`). When full, it allocates a new array **1.5x larger** (`oldCap + (oldCap >> 1)`) via `Arrays.copyOf`. Random access `get(i)` is $O(1)$; amortized `add(e)` at the tail is $O(1)$; inserting/removing at index `0` shifts elements in $O(n)$ via ultra-fast `System.arraycopy`.\n- **`LinkedList<E>` Internals:** A doubly-linked list of `Node<E>` objects (`prev`, `item`, `next`) allocated individually across the Heap. Each element wastes ~24–40 bytes of object-header/pointer overhead and destroys CPU cache locality. `get(i)` walks nodes in $O(n)$! Even `add(idx, e)` pays $O(n)$ traversal first unless you already hold a `ListIterator`.\n- **Fail-Fast `modCount` Iterators:** Both `ArrayList` and `LinkedList` track structural modifications via `modCount`. Mutating the list directly during a `for-each` loop triggers `ConcurrentModificationException`.\n- **`CopyOnWriteArrayList<E>`:** Thread-safe `List` where every `add`/`set`/`remove` copies the entire backing array under a lock, while readers iterate over an immutable snapshot with **zero locking** and never throw `ConcurrentModificationException`! Ideal when reads vastly outnumber writes (e.g., event listeners).\n\n### Key Comparison / Rules\n- **Pre-Size `ArrayList` When Count Is Known:** `new ArrayList<>(expectedSize)` skips multiple intermediate 1.5x `Arrays.copyOf` reallocations and GC garbage.\n- **Use `ArrayList` or `ArrayDeque`, Rarely `LinkedList`:** Even the author of `LinkedList` (Joshua Bloch) stated he never uses it—for queues/stacks, `ArrayDeque` beats `LinkedList` on both speed and memory.\n- **Wrap `LinkedList`/`ArrayList` Safely or `subList` Caution:** `list.subList(1, 3)` returns a live *view* backed by the original list; structural changes to the parent invalidate the `subList`!\n\n### Common Mistakes & Fixes\n- **Using `for (int i = 0; i < list.size(); i++)` on a `LinkedList`:** Turns linear traversal into $O(n^2)$ catastrophe! Fix: Use enhanced `for-each` / `Iterator`, or better yet use `ArrayList`.\n- **Calling `CopyOnWriteArrayList.add` in a Tight Loop:** Copying an array on every `add` is $O(n^2)$! Fix: Batch with `addAll(collection)` or use `ConcurrentLinkedQueue` / synchronized `ArrayList` for write-heavy workloads.",
    concepts: [
      {
        term: "1.5x Amortized ArrayList Growth",
        detail: "When `ArrayList` runs out of capacity, `grow()` expands `elementData` by 50% (`oldCapacity + (oldCapacity >> 1)`). Pre-sizing via `new ArrayList<>(n)` avoids repeated array copies when size is known upfront.",
      },
      {
        term: "CPU Cache Locality & RandomAccess",
        detail: "`ArrayList` stores object references contiguously in memory and implements the `RandomAccess` marker interface, enabling fast indexed loops (`Collections.binarySearch`). `LinkedList` scatters heap nodes across memory, causing frequent cache misses.",
      },
      {
        term: "Fail-Fast modCount Check",
        detail: "Iterators cache `expectedModCount` when created and throw `ConcurrentModificationException` on `next()` if the list was structurally modified outside the iterator's own `remove()` method.",
      },
      {
        term: "CopyOnWriteArrayList Snapshots",
        detail: "Provides lock-free, fail-safe iteration by cloning the internal array on every write. Best reserved for small, read-mostly listener registries where mutations are rare.",
      },
      {
        term: "subList Live View Semantics",
        detail: "`list.subList(from, to)` creates a window directly over the parent list without copying elements (`list.subList(0, 2).clear()` deletes from `list` in place!).",
      },
    ],
    syntaxBlocks: [
      `// 1. Pre-sized ArrayList, subList batch clear, and CopyOnWriteArrayList snapshot
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

public class ListInternalsDemo {
    public static void main(String[] args) {
        // Pre-size when loading known batch count (avoids 1.5x resize churn)
        List<String> batch = new ArrayList<>(1_000);
        batch.addAll(List.of("A", "B", "C", "D", "E"));

        // subList is a live view: clearing [1, 3) removes B and C from batch!
        batch.subList(1, 3).clear();
        System.out.println("After subList clear: " + batch); // [A, D, E]

        // CopyOnWriteArrayList: safe concurrent iteration during modifications
        CopyOnWriteArrayList<String> listeners = new CopyOnWriteArrayList<>(List.of("L1", "L2"));
        for (String l : listeners) {
            if ("L1".equals(l)) listeners.add("L3"); // Iterates snapshot [L1, L2], no CME!
        }
        System.out.println("Listeners after loop: " + listeners); // [L1, L2, L3]
    }
}`,
      `// 2. Avoiding O(n^2) CopyOnWriteArrayList writes via addAll batching
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

public class CowBatching {
    public static void main(String[] args) {
        var cow = new CopyOnWriteArrayList<Integer>();
        cow.addAll(List.of(1, 2, 3, 4, 5)); // Single array copy instead of 5 copies!
        cow.removeIf(n -> n % 2 == 0);      // Single atomic copy removal (Java 8+)
        System.out.println(cow);
    }
}`,
    ],
    examples:
      "Example 1 — Checking RandomAccess Marker:\nboolean fastIndex = list instanceof java.util.RandomAccess;\n// Output: true for ArrayList / List.of; false for LinkedList\n\nExample 2 — Safe Bulk Filtering on ArrayList:\nlist.removeIf(item -> item.startsWith(\"TMP_\"));\n// Output: Single O(n) BitSet compaction pass internally—faster than Iterator.remove()!\n\nExample 3 — Trimming Oversized ArrayList:\n((ArrayList<String>) batch).trimToSize();",
    practicalDemo:
      "1. Benchmark `get(i)` sequential vs random reads over 100,000 elements on `ArrayList` vs `LinkedList` to observe $O(1)$ vs $O(n)$ cache behavior.\n2. Use `list.subList(2, 5).clear()` to remove a contiguous slice from an `ArrayList` in one call.\n3. Verify that `CopyOnWriteArrayList` allows adding elements during an active `for-each` loop without throwing `ConcurrentModificationException`.",
    realWorldUseCases:
      "Spring `ApplicationListener` registries (`CopyOnWriteArrayList`), pagination result DTOs (`ArrayList` pre-sized to page size), and `Collections.binarySearch` choosing indexed vs iterator paths via `instanceof RandomAccess`.",
    summary:
      "Default to pre-sized `ArrayList` for contiguous $O(1)$ indexing and cache efficiency, skip `LinkedList` in favor of `ArrayList` or `ArrayDeque`, use `removeIf` for $O(n)$ filtering, and reserve `CopyOnWriteArrayList` for read-heavy concurrent observer lists.",
  },

  "HashMap, LinkedHashMap, and TreeMap Internals": {
    introduction:
      "`HashMap` is arguably the single most important data structure in backend Java engineering—powering caches, frequency counters, dependency registries, and in-memory indexes with $O(1)$ expected lookup speed. Yet treating `HashMap` as a black box hides critical details: **load factor `0.75` resizing**, **Java 8 Red-Black Treeification (`TREEIFY_THRESHOLD = 8`)**, and **how broken `hashCode`/`equals` breaks lookups**.\n\nWhen you need **insertion or LRU cache order**, **`LinkedHashMap`** steps in; when you need **sorted keys and range queries** (`floorKey`, `subMap`), **`TreeMap`** (a Red-Black balanced BST) provides guaranteed $O(\\log n)$ operations.",
    explanation:
      "### How It Works\n- **`HashMap<K, V>` Bucket Mechanics:** Stores entries in a power-of-two `Node<K,V>[] table` array (default capacity `16`, load factor `0.75`, resizing at `16 * 0.75 = 12`).\n  1. Computes spread hash: `h ^ (h >>> 16)` to avoid weak lower bits.\n  2. Picks bucket index via `(n - 1) & hash` (fast bitwise AND because `n` is a power of 2!).\n  3. Handles collisions by chaining nodes in a linked list—**and since Java 8**, once a single bucket reaches **8+ nodes** (and table capacity $\\ge 64$), converts that bucket into a balanced **Red-Black Tree**, bounding worst-case collision lookup to $O(\\log n)$ instead of $O(n)$!\n- **`LinkedHashMap<K, V>`:** Extends `HashMap` by weaving a doubly-linked list through every entry. By default preserves **insertion order**; passing `new LinkedHashMap<>(16, 0.75f, true)` switches to **access order**—and overriding `removeEldestEntry` builds a clean **LRU Cache** in 5 lines!\n- **`TreeMap<K, V>` (`NavigableMap`):** Backed by a Red-Black BST sorted by key `Comparable` or `Comparator`. No `hashCode()` used; supports `firstKey()`, `floorEntry(k)`, `ceilingEntry(k)`, and `subMap(from, to)` in $O(\\log n)$.\n\n### Key Comparison / Rules\n- **Pre-Size `HashMap` with `HashMap.newHashMap(expectedCount)` (Java 19+):** Passing `new HashMap<>(100)` only sets capacity to `128`, resizing at `96`! Java 19+'s `HashMap.newHashMap(100)` automatically divides by `0.75` (`134 -> 256`) to prevent resize!\n- **Null Keys:** `HashMap` and `LinkedHashMap` allow **one `null` key**; `TreeMap` (natural ordering) and `ConcurrentHashMap` / `Map.of` **forbid `null` keys** (`NullPointerException`).\n- **Modern Java 8+ Map Methods:** Replace verbose `if (!map.containsKey(k)) ...` boilerplate with `computeIfAbsent`, `merge`, `getOrDefault`, and `putIfAbsent`!\n\n### Common Mistakes & Fixes\n- **Using `computeIfAbsent` While Mutating the Same Map Inside the Lambda:** Throws `ConcurrentModificationException` in Java 9+! Fix: Compute outside or use `merge`.\n- **Expecting `HashMap` Iteration Order to Stay Stable:** Rehashes change bucket positions unpredictably! Fix: Use `LinkedHashMap` for deterministic order or `TreeMap` for sorted keys.",
    concepts: [
      {
        term: "Hash Spreading & Bitwise Indexing",
        detail: "`HashMap` mixes upper 16 hash bits downward (`h ^ (h >>> 16)`) and computes `(capacity - 1) & hash` on power-of-two table sizes. This avoids slow modulo division and reduces collisions from poor `hashCode()` implementations.",
      },
      {
        term: "Java 8 Red-Black Treeification",
        detail: "When a hash bucket accumulates 8 or more colliding keys (with table size $\\ge 64$), `HashMap` transforms that linked bucket into a Red-Black Tree (shrinking back at 6). This defends servers against HashDoS $O(n^2)$ denial-of-service attacks.",
      },
      {
        term: "Load Factor 0.75 & Pre-Sizing",
        detail: "When `size > capacity * 0.75`, `HashMap` doubles its table array and rehashes all entries. Calling `HashMap.newHashMap(expectedEntries)` (Java 19+) computes `(int) Math.ceil(expected / 0.75)` automatically.",
      },
      {
        term: "LinkedHashMap LRU Cache",
        detail: "Enabling `accessOrder = true` moves accessed keys to the tail of a doubly-linked list on every `get`/`put`. Overriding `removeEldestEntry(eldest)` evicts the least-recently-used key in $O(1)$.",
      },
      {
        term: "TreeMap Navigable Queries",
        detail: "Stores keys in balanced BST order, offering $O(\\log n)$ range lookups (`floorKey`, `ceilingKey`, `headMap`, `subMap`) without requiring `hashCode()`.",
      },
    ],
    syntaxBlocks: [
      `// 1. Modern HashMap computeIfAbsent / merge & LRU LinkedHashMap cache
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class MapInternalsDemo {
    public static void main(String[] args) {
        // Frequency count with Map.merge (1 line!)
        Map<String, Integer> counts = HashMap.newHashMap(10); // Java 19+
        for (String word : List.of("java", "stream", "java", "map")) {
            counts.merge(word, 1, Integer::sum);
        }

        // Grouping with computeIfAbsent
        Map<Character, List<String>> byInitial = new HashMap<>();
        for (String w : counts.keySet()) {
            byInitial.computeIfAbsent(w.charAt(0), k -> new ArrayList<>()).add(w);
        }
        System.out.println("Counts: " + counts + " | Grouped: " + byInitial);

        // 3-entry LRU Cache via LinkedHashMap (accessOrder = true)
        Map<String, String> lru = new LinkedHashMap<>(16, 0.75f, true) {
            @Override protected boolean removeEldestEntry(Map.Entry<String, String> eldest) {
                return size() > 3;
            }
        };
        lru.put("A", "1"); lru.put("B", "2"); lru.put("C", "3");
        lru.get("A");      // Touch A -> B becomes eldest!
        lru.put("D", "4"); // Evicts B!
        System.out.println("LRU keys: " + lru.keySet()); // [C, A, D]
    }
}`,
      `// 2. TreeMap range queries (floorEntry / subMap)
import java.util.NavigableMap;
import java.util.TreeMap;

public class TreeMapRouting {
    public static void main(String[] args) {
        NavigableMap<Integer, String> taxBrackets = new TreeMap<>();
        taxBrackets.put(0, "0%");
        taxBrackets.put(10_000, "10%");
        taxBrackets.put(50_000, "20%");
        taxBrackets.put(100_000, "30%");

        System.out.println("Rate at 65k: " + taxBrackets.floorEntry(65_000)); // 50000=20%
        System.out.println("Mid brackets: " + taxBrackets.subMap(10_000, true, 100_000, false));
    }
}`,
    ],
    examples:
      "Example 1 — Safe Immutable Small Maps (Java 9+):\nMap<String, Integer> ports = Map.of(\"http\", 80, \"https\", 443);\n// Output: Zero resize overhead, immutable, rejects nulls\n\nExample 2 — Map.ofEntries for >10 Pairs:\nMap<String, String> codes = Map.ofEntries(Map.entry(\"IN\", \"India\"), Map.entry(\"US\", \"USA\"));\n\nExample 3 — Copying Without Sharing Mutability:\nMap<String, Integer> snapshot = Map.copyOf(counts);",
    practicalDemo:
      "1. Build a word-frequency counter with `map.merge(word, 1, Integer::sum)` and an adjacency list with `computeIfAbsent(u, k -> new ArrayList<>()).add(v)`.\n2. Implement an in-memory 5-item LRU cache using `LinkedHashMap` with `accessOrder = true` and verify eviction order.\n3. Use `TreeMap.floorEntry` and `ceilingEntry` to map timestamps or salary brackets.",
    realWorldUseCases:
      "Consistent hashing rings (`TreeMap.ceilingEntry`), request/response header maps (`LinkedHashMap` preserving order), in-memory TTL/LRU caches, and Spring bean registries.",
    summary:
      "Use `HashMap` (`HashMap.newHashMap` pre-sized) with `merge`/`computeIfAbsent` for $O(1)$ lookups, `LinkedHashMap` for insertion order or LRU caches, and `TreeMap` for sorted keys and `NavigableMap` range queries.",
  },

  "HashSet, TreeSet, Comparable, and Comparator": {
    introduction:
      "Deduplicating records, computing set intersections, and sorting domain objects cleanly are everyday tasks in Java backends. Under the hood, **`HashSet<E>`** is simply a thin wrapper around a `HashMap<E, Object>` (storing a shared dummy `PRESENT` marker value!), while **`TreeSet<E>`** wraps a **`TreeMap<E, Object>`**.\n\nCrucially, sorting and ordered sets depend on two interfaces: **`Comparable<T>`** (a class's single *natural* ordering via `compareTo`) and **`Comparator<T>`** (external, composable sorting strategies built fluently via `Comparator.comparing(...).thenComparing(...)`). Violating `compareTo` or `Comparator` consistency causes bizarre sorting crashes and lost `TreeSet` elements!",
    explanation:
      "### How It Works\n- **`HashSet` vs `LinkedHashSet` vs `TreeSet`:**\n  - `HashSet`: $O(1)$ expected `add`/`contains`/`remove`, arbitrary order, relies on `equals` + `hashCode`.\n  - `LinkedHashSet`: $O(1)$ expected, preserves exact **insertion order** (great for deduplicating while preserving sequence!).\n  - `TreeSet` (`NavigableSet`): $O(\\log n)$ `add`/`contains`, sorted order, relies on **`compareTo` / `Comparator`** instead of `equals`!\n- **`Comparable<T>` (Natural Order):** Implemented by the class itself (`implements Comparable<Task>`) via `int compareTo(Task other)`. Returns `< 0`, `0`, or `> 0`.\n- **`Comparator<T>` (Java 8+ Fluent Composition):** Build multi-key, null-safe comparators without writing subtraction hacks: `Comparator.comparing(User::lastName).thenComparingInt(User::age).reversed()`.\n\n### Key Comparison / Rules\n- **NEVER Subtract Numbers Inside `compare` (`a - b`)!** `(a - b)` **overflows** for large positive/negative ints (`Integer.MIN_VALUE - 10` wraps positive!), violating transitivity and crashing `TimSort` with `IllegalArgumentException: Comparison method violates its general contract`! Always use `Integer.compare(a, b)` or `Comparator.comparingInt(...)`.\n- **Consistent with `equals` in `TreeSet`:** `TreeSet` uses `compare(a, b) == 0`—NOT `equals()`—to decide duplicates! Using `String.CASE_INSENSITIVE_ORDER` in a `TreeSet` treats `\"Java\"` and `\"java\"` as equal duplicates.\n- **BigDecimal in `TreeSet`:** `new BigDecimal(\"10.0\")` and `new BigDecimal(\"10.00\")` have `compareTo == 0` (so `TreeSet` holds only one), whereas `HashSet` (using `equals`) keeps both!\n\n### Common Mistakes & Fixes\n- **Returning `0` Unintentionally or Breaking Antisymmetry:** `sgn(compare(x, y)) == -sgn(compare(y, x))` must ALWAYS hold. Fix: Chain standard JDK `Comparator.comparing` helpers instead of hand-rolling multi-branch `if/else` comparisons.\n- **`NullPointerException` During Sort on Nullable Fields:** `Comparator.comparing(User::nickname)` crashes if a nickname is `null`! Fix: Wrap with `Comparator.nullsLast(String::compareTo)`.",
    concepts: [
      {
        term: "HashSet & LinkedHashSet Backing Maps",
        detail: "`HashSet` delegates directly to an internal `HashMap` (keys = elements, value = dummy constant), while `LinkedHashSet` delegates to a `LinkedHashMap` to preserve insertion order during deduplication.",
      },
      {
        term: "Comparable<T> Natural Order",
        detail: "Defines a class's single intrinsic sort order (`String`, `LocalDate`, `Integer`) via `compareTo(T other)`. Should match `equals()` (`x.compareTo(y) == 0` iff `x.equals(y)`) whenever possible.",
      },
      {
        term: "Comparator Fluent Chaining",
        detail: "Java 8+ factory methods (`Comparator.comparing`, `thenComparingInt`, `reversed`, `nullsFirst`, `nullsLast`) compose multi-field sorting pipelines cleanly without manual `if` ladders.",
      },
      {
        term: "Integer Overflow Subtraction Bug",
        detail: "Writing `return a.score - b.score;` breaks silently when values span negative and positive bounds (`-2_000_000_000 - 2_000_000_000` overflows to positive!). Always use `Integer.compare(a, b)`.",
      },
      {
        term: "TreeSet Equality via compareTo == 0",
        detail: "Unlike `HashSet`, `TreeSet` ignores `equals()` and `hashCode()` completely—identifying uniqueness and membership strictly where `compare(a, b) == 0`.",
      },
    ],
    syntaxBlocks: [
      `// 1. Comparable natural order + multi-field null-safe Comparator chaining
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class SortingAndSetsDemo {
    record Ticket(int priority, String assignee, String title) implements Comparable<Ticket> {
        @Override public int compareTo(Ticket o) {
            return Integer.compare(this.priority, o.priority); // Never subtract!
        }
    }

    public static void main(String[] args) {
        List<Ticket> tickets = new ArrayList<>(List.of(
                new Ticket(2, null, "Fix CSS"),
                new Ticket(1, "Asha", "DB outage"),
                new Ticket(2, "Ravi", "Add logs")
        ));

        // Sort by priority ASC, then assignee (nulls last), then title
        Comparator<Ticket> boardOrder = Comparator
                .comparingInt(Ticket::priority)
                .thenComparing(Ticket::assignee, Comparator.nullsLast(String::compareToIgnoreCase))
                .thenComparing(Ticket::title);

        tickets.sort(boardOrder);
        tickets.forEach(System.out::println);
    }
}`,
      `// 2. LinkedHashSet deduplication + TreeSet navigable bounds + Set algebra
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.NavigableSet;
import java.util.Set;
import java.util.TreeSet;

public class SetOperationsDemo {
    public static void main(String[] args) {
        // Preserve insertion order while deduplicating
        Set<String> deduped = new LinkedHashSet<>(List.of("api", "auth", "api", "db"));
        System.out.println("Ordered unique: " + deduped); // [api, auth, db]

        // Non-destructive Set intersection
        Set<String> a = Set.of("read", "write", "audit");
        Set<String> b = Set.of("write", "delete", "audit");
        Set<String> intersection = new HashSet<>(a);
        intersection.retainAll(b);
        System.out.println("Intersection: " + intersection); // [audit, write]

        NavigableSet<Integer> sorted = new TreeSet<>(List.of(10, 25, 40, 60));
        System.out.println("Higher than 25: " + sorted.higher(25)); // 40
    }
}`,
    ],
    examples:
      "Example 1 — Safe Reverse Order Without Overflow:\nlist.sort(Comparator.reverseOrder());\n// Output: Reverses any Comparable type cleanly\n\nExample 2 — Case-Insensitive Deduplicating TreeSet:\nSet<String> tags = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);\ntags.addAll(List.of(\"Java\", \"java\", \"JAVA\"));\n// Output: [Java] (size == 1)\n\nExample 3 — Immutable Set.of Rejects Duplicates:\n// Set.of(\"A\", \"A\"); // Throws IllegalArgumentException immediately!",
    practicalDemo:
      "1. Implement a `Product(String category, double price, String name)` record and sort a mutable list by `category`, then `price` descending, then `name` case-insensitively.\n2. Demonstrate `a - b` overflow failure with `Integer.MIN_VALUE` and `100`, then fix it with `Integer.compare`.\n3. Compute union (`addAll`), intersection (`retainAll`), and difference (`removeAll`) non-destructively on copies of two sets.",
    realWorldUseCases:
      "REST pagination sorting (`Sort.by(...).and(...)`), deduplicating event IDs while preserving arrival order (`LinkedHashSet`), leaderboards (`TreeSet`), and RBAC permission intersections.",
    summary:
      "Use `LinkedHashSet` to preserve order while deduplicating, `TreeSet` for sorted navigable sets, `Comparator.comparing` chains with `nullsLast` for multi-field sorting, and `Integer.compare` instead of subtraction.",
  },

  "Queue, Deque, ArrayDeque, and PriorityQueue": {
    introduction:
      "Whenever you implement Breadth-First Search (BFS), task schedulers, undo/redo stacks, sliding-window maximums, or Top-K leaderboards, `List` is the wrong abstraction—you need **`Queue<E>`**, **`Deque<E>`** (double-ended queue), and **`PriorityQueue<E>`**.\n\nIn modern Java, legacy **`java.util.Stack`** (a synchronized Java 1.0 `Vector` subclass!) is obsolete: **`ArrayDeque`** is faster, memory-compact, and works seamlessly as both a LIFO stack and FIFO queue, while **`PriorityQueue`** implements a binary min-heap in $O(\\log n)$ per push/pop.",
    explanation:
      "### How It Works\n- **`Queue<E>` Dual-API Methods (Exception vs Special Value):**\n  - **Throws Exception on Failure:** `add(e)`, `remove()`, `element()`.\n  - **Returns `false` / `null` Safely:** `offer(e)`, `poll()`, `peek()` — *prefer these for queues!*\n- **`ArrayDeque<E>` (Circular Resizable Ring Buffer):** Maintains `head` and `tail` indices wrapping around an `Object[]` array (doubles in capacity when full). `offerFirst`, `offerLast`, `pollFirst`, `pollLast` run in **$O(1)$ amortized**, with zero per-node heap allocation! Replaces both `LinkedList` (for FIFO queues) and `Stack` (via `push`/`pop`/`peek`).\n- **`PriorityQueue<E>` (Binary Heap):** Backed by a flat `Object[]` array representing a balanced binary **min-heap** by default (`peek()` returns the *smallest* element in $O(1)$, `offer()` and `poll()` run in $O(\\log n)$). Pass `Comparator.reverseOrder()` for a max-heap!\n\n### Key Comparison / Rules\n- **Never Iterate `PriorityQueue` Expecting Sorted Order:** `for (int x : pq)` iterates the underlying raw heap array, NOT sorted order! Only repeatedly calling `pq.poll()` extracts elements in sorted order.\n- **`ArrayDeque` Forbids `null` Elements:** Because `poll()` returns `null` to signal an empty queue, `ArrayDeque` and `PriorityQueue` throw `NullPointerException` if you `offer(null)`.\n- **Prefer `ArrayDeque` Over `java.util.Stack` and `LinkedList`:** `Stack` synchronizes every single operation unnecessarily and inherits broken `Vector.add(index, e)` methods.\n\n### Common Mistakes & Fixes\n- **Using `PriorityQueue.remove(obj)` in Hot Loops:** Removing an arbitrary element from a binary heap takes $O(n)$ linear scan! Fix: Use a `TreeSet` or lazy-deletion marker if you need fast arbitrary removal.\n- **Mistaking `ArrayDeque.push`/`pop` End:** `push(e)` inserts at the **head** (`addFirst`) and `pop()` removes from the **head** (`removeFirst`). Mixing `push()` (head) with `poll()` (head) behaves as a stack, while `offer()` (tail) + `poll()` (head) behaves as a FIFO queue!",
    concepts: [
      {
        term: "offer / poll / peek vs add / remove / element",
        detail: "`Queue` offers two parallel APIs: `offer`/`poll`/`peek` return `false` or `null` gracefully on empty/bounded queues, whereas `add`/`remove`/`element` throw `IllegalStateException` or `NoSuchElementException`.",
      },
      {
        term: "ArrayDeque Ring Buffer",
        detail: "Stores elements in a circular `Object[]` array using bitwise index masking (`(tail + 1) & (len - 1)`), delivering $O(1)$ amortized push/pop at *both* ends without node object allocations.",
      },
      {
        term: "Obsolete java.util.Stack",
        detail: "Legacy synchronized `Vector` subclass from Java 1.0 that adds lock overhead on every call and breaks LIFO encapsulation. The Javadoc explicitly recommends `Deque<E> stack = new ArrayDeque<>()` instead.",
      },
      {
        term: "PriorityQueue Binary Min-Heap",
        detail: "Maintains the heap property (`parent <= children`) in $O(\\log n)$ on insertion/removal and $O(1)$ `peek()` for the minimum element. Supplying a custom `Comparator` turns it into a max-heap or priority task scheduler.",
      },
      {
        term: "Top-K Streaming Pattern",
        detail: "Maintaining a min-heap (`PriorityQueue`) of size `K` finds the `K` *largest* elements out of $N$ streaming items in $O(N \\log K)$ time and $O(K)$ memory—without sorting all $N$ items.",
      },
    ],
    syntaxBlocks: [
      `// 1. ArrayDeque as both FIFO Queue and LIFO Stack (balanced brackets check)
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Queue;

public class DequeDemo {
    static boolean isBalanced(String expr) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char ch : expr.toCharArray()) {
            switch (ch) {
                case '(', '[', '{' -> stack.push(ch);
                case ')' -> { if (stack.isEmpty() || stack.pop() != '(') return false; }
                case ']' -> { if (stack.isEmpty() || stack.pop() != '[') return false; }
                case '}' -> { if (stack.isEmpty() || stack.pop() != '{') return false; }
                default -> {}
            }
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        Queue<String> fifo = new ArrayDeque<>();
        fifo.offer("Job-1");
        fifo.offer("Job-2");
        System.out.println("Polled FIFO: " + fifo.poll()); // Job-1
        System.out.println("Balanced '{[()]}': " + isBalanced("{[()]}")); // true
    }
}`,
      `// 2. PriorityQueue Min-Heap Top-K Largest Elements & Max-Heap
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;

public class HeapTopKDemo {
    public static List<Integer> topKLargest(int[] nums, int k) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>(k);
        for (int n : nums) {
            minHeap.offer(n);
            if (minHeap.size() > k) minHeap.poll(); // Evict smallest!
        }
        return minHeap.stream().sorted(Comparator.reverseOrder()).toList();
    }

    public static void main(String[] args) {
        int[] scores = {42, 99, 15, 87, 64, 91, 73};
        System.out.println("Top 3 scores: " + topKLargest(scores, 3)); // [99, 91, 87]

        PriorityQueue<String> maxLenHeap =
                new PriorityQueue<>(Comparator.comparingInt(String::length).reversed());
        maxLenHeap.addAll(List.of("Go", "Java", "TypeScript"));
        while (!maxLenHeap.isEmpty()) System.out.print(maxLenHeap.poll() + " ");
    }
}`,
    ],
    examples:
      "Example 1 — BFS Shortest Path Queue:\nQueue<Integer> q = new ArrayDeque<>();\nq.offer(startNode);\nwhile (!q.isEmpty()) { int u = q.poll(); /* visit neighbors */ }\n\nExample 2 — Reversing Stack Behavior cleanly:\nDeque<String> history = new ArrayDeque<>();\nhistory.push(\"page1\"); history.push(\"page2\");\nSystem.out.println(history.pop()); // page2\n\nExample 3 — Bounded Blocking Queue Preview (Concurrency):\n// BlockingQueue<Task> bq = new ArrayBlockingQueue<>(100);",
    practicalDemo:
      "1. Implement a balanced bracket validator (`()`, `[]`, `{}`) using `ArrayDeque` (`push`/`pop`).\n2. Implement `topKLargest(int[] nums, int k)` with a size-`k` min-heap `PriorityQueue` and test on 1,000,000 numbers.\n3. Confirm that `for (var x : pq)` is NOT sorted while `while (!pq.isEmpty()) pq.poll()` IS sorted.",
    realWorldUseCases:
      "Dijkstra's shortest path & A* search (`PriorityQueue`), job/SLA priority schedulers, graph BFS level-order crawlers (`ArrayDeque`), browser back/forward history stacks, and sliding-window monotonic deques.",
    summary:
      "Replace legacy `Stack` and `LinkedList` queues with `ArrayDeque` for $O(1)$ cache-friendly FIFO/LIFO operations, prefer `offer`/`poll`/`peek`, and use `PriorityQueue` min/max-heaps for $O(\\log n)$ scheduling and Top-K algorithms.",
  },

  "Optional and Null-Safe API Design": {
    introduction:
      "Tony Hoare famously called his invention of the `null` reference his \"billion-dollar mistake.\" In Java, returning `null` from a lookup method (`findUserById(id)`) gives the compiler zero clue that the result might be absent—inviting `NullPointerException` crashes down the call chain.\n\nIntroduced in Java 8, **`Optional<T>`** is an explicit container object that forces callers at compile time to confront the possibility of absence—turning implicit `null` bombs into clean, fluent pipelines (`map`, `flatMap`, `filter`, `orElseThrow`). Yet misusing `Optional` (calling `.get()` blindly, passing `Optional` parameters, or storing `Optional` fields) creates ugly anti-patterns!",
    explanation:
      "### How It Works\n- **Creating `Optional`:**\n  - `Optional.of(val)`: Throws NPE immediately if `val` is `null` (use when `val` is guaranteed non-null).\n  - `Optional.ofNullable(val)`: Returns `Optional.empty()` if `val` is `null`, otherwise `Optional.of(val)`.\n  - `Optional.empty()`: Explicit absent marker.\n- **Transforming Without Unwrapping:**\n  - `.map(fn)`: Transforms value if present; propagates empty if absent.\n  - `.flatMap(fn)`: Use when `fn` *itself* returns an `Optional<U>` (prevents nested `Optional<Optional<U>>`!).\n  - `.filter(pred)`: Converts present value to `Optional.empty()` if predicate fails.\n  - `.or(() -> fallbackOpt)` (Java 9+): Chains fallback `Optional` suppliers cleanly.\n- **Terminal Unwrapping:**\n  - `.orElse(defaultVal)`: **Eager!** Evaluates `defaultVal` even when `Optional` is present!\n  - `.orElseGet(() -> computeDefault())`: **Lazy!** Evaluates supplier *only* when empty.\n  - `.orElseThrow(() -> new NotFoundException(...))`: Fails loudly with a domain exception (preferred over Java 10's `.orElseThrow()` when you want custom errors).\n  - `.ifPresentOrElse(val -> ..., () -> ...)` (Java 9+): Side-effect branch.\n\n### Key Comparison / Rules\n- **Strictly for Method Return Types (Never Fields or Parameters!):** `Optional` is not `Serializable` (breaks JPA/Jackson entity fields!) and clutters callers if used as method parameters (`foo(Optional.of(\"x\"))`). Use method overloads or `@Nullable` for parameters.\n- **Never Return `Optional<List<T>>`:** Return an empty `List.of()` (`Collections.emptyList()`) instead—an empty collection already represents zero elements cleanly!\n- **Never Call `.get()` Directly Without `.isPresent()`:** Calling `.get()` blindly just trades `NullPointerException` for `NoSuchElementException`! Always prefer `orElse`, `orElseGet`, `orElseThrow`, or `map`.\n\n### Common Mistakes & Fixes\n- **Expensive Side Effects Inside `.orElse(createUser())`:** Calling `repo.find(id).orElse(repo.createDefault())` **ALWAYS executes `repo.createDefault()`**, even when `find(id)` succeeded! Fix: Always pass a method reference or lambda to `.orElseGet(() -> repo.createDefault())`.\n- **Writing `if (opt.isPresent()) return opt.get().getName(); else return \"Anon\";`:** Defeats the entire point of `Optional`! Fix: Write `opt.map(User::getName).orElse(\"Anon\")`.",
    concepts: [
      {
        term: "Explicit Return-Type Absence",
        detail: "`Optional<T>` communicates at the type-system level that a lookup or computation may validly yield no value, forcing callers to handle emptiness explicitly.",
      },
      {
        term: "orElse vs orElseGet Eagerness",
        detail: "`orElse(expr)` evaluates `expr` unconditionally *before* checking if the `Optional` is empty; `orElseGet(supplier)` invokes the supplier lazily *only* when empty. Always use `orElseGet` for object creation, DB calls, or I/O.",
      },
      {
        term: "map & flatMap Pipelines",
        detail: "`map` applies a `T -> R` function inside the `Optional`, while `flatMap` flattens `T -> Optional<R>` getters so deep nullable chains (`user -> address -> zip`) collapse into one null-safe expression.",
      },
      {
        term: "Optional Anti-Patterns",
        detail: "Avoid `Optional` on entity fields (not `Serializable`), method/constructor parameters, `Optional<Collection<T>>` returns (return empty collections instead), and unguarded `.get()` calls.",
      },
      {
        term: "Optional.stream() (Java 9+)",
        detail: "Converts an `Optional<T>` into a 0-or-1-element `Stream<T>`, letting `streamOfOptionals.flatMap(Optional::stream)` filter out empty optionals cleanly in stream pipelines.",
      },
    ],
    syntaxBlocks: [
      `// 1. Fluent Optional chaining (map, flatMap, filter, orElseGet, orElseThrow)
import java.util.Optional;

public class OptionalApiDemo {
    record Address(String city, String zip) {}
    record Customer(String id, Address address) {}

    static Optional<Customer> findCustomer(String id) {
        return "C-1".equals(id)
                ? Optional.of(new Customer("C-1", new Address("Bengaluru", "560001")))
                : Optional.empty();
    }

    public static void main(String[] args) {
        String zip = findCustomer("C-1")
                .map(Customer::address)
                .map(Address::zip)
                .filter(z -> z.length() == 6)
                .orElse("000000");
        System.out.println("Resolved ZIP: " + zip);

        // Lazy fallback vs domain exception
        Customer c = findCustomer("C-999")
                .orElseGet(() -> new Customer("GUEST", null)); // Only runs if empty!
        System.out.println("Fallback customer: " + c.id());
    }
}`,
      `// 2. Java 9+ Optional.stream() & ifPresentOrElse()
import java.util.List;
import java.util.Optional;

public class OptionalStreamsDemo {
    public static void main(String[] args) {
        List<Optional<String>> maybeTags = List.of(
                Optional.of("java"), Optional.empty(), Optional.of("spring")
        );

        List<String> present = maybeTags.stream()
                .flatMap(Optional::stream) // Drops empties cleanly!
                .toList();
        System.out.println("Present tags: " + present); // [java, spring]

        Optional.ofNullable(System.getenv("PORT")).ifPresentOrElse(
                p -> System.out.println("Using PORT=" + p),
                () -> System.out.println("Using default PORT=8080")
        );
    }
}`,
    ],
    examples:
      "Example 1 — Proving orElse Eager Bug:\nOptional.of(\"Cached\").orElse(expensiveDbCall());   // BUG: calls expensiveDbCall() anyway!\nOptional.of(\"Cached\").orElseGet(this::expensiveDbCall); // SAFE: skipped!\n\nExample 2 — Fallback Chain with Java 9 .or():\nOptional<Config> cfg = loadFromEnv().or(() -> loadFromFile()).or(() -> loadDefaults());\n\nExample 3 — Returning Empty List Instead of Optional<List>:\npublic List<Order> findOrders(String userId) { return List.of(); } // Never Optional<List<Order>>!",
    practicalDemo:
      "1. Refactor a 4-level nested `if (u != null && u.getProfile() != null ...)` null check into a single `Optional.ofNullable` + `map`/`flatMap` chain.\n2. Demonstrate `orElse(helper())` firing unconditionally even on `Optional.of(\"ok\")`, then replace it with `orElseGet`.\n3. Filter a `List<Optional<Integer>>` into present values using `.flatMap(Optional::stream)`.",
    realWorldUseCases:
      "Spring Data JPA repository queries (`Optional<User> findByEmail(String email)`), config/env property resolvers, and REST service lookups translating empty `Optional`s via `.orElseThrow(() -> new ResourceNotFoundException(...))` into HTTP 404.",
    summary:
      "Return `Optional<T>` from lookup methods that may legitimately find nothing (never for fields, parameters, or collections), transform via `map`/`flatMap`, avoid blind `.get()`, and always prefer lazy `orElseGet` over eager `orElse` when calling helpers.",
  },

  "Collectors: groupingBy, partitioningBy, and Downstream Reducers": {
    introduction:
      "Running `.filter(...).map(...).toList()` only scratches the surface of Java Streams. In real analytics, reporting, and API aggregation pipelines, you need SQL-like `GROUP BY`, `COUNT`, `SUM`, multi-level nested dictionaries, and split histograms—all in a single pass.\n\n`java.util.stream.Collectors` unlocks composable terminal aggregations: **`groupingBy`**, **`partitioningBy`**, **`toMap` with conflict merge functions**, **downstream reducers** (`counting`, `summingDouble`, `mapping`, `filtering`, `flatMapping`), and Java 12+'s **`Collectors.teeing`** for computing two stats in one stream pass!",
    explanation:
      "### How It Works\n- **`Collectors.groupingBy(classifier, downstream)`:** Groups elements into `Map<K, D>`. Passing only `groupingBy(Order::status)` defaults to `List<Order>`, while passing a **downstream collector** avoids creating intermediate lists:\n  - `groupingBy(Order::dept, Collectors.counting())` -> `Map<String, Long>`.\n  - `groupingBy(Order::dept, Collectors.summingDouble(Order::amount))` -> `Map<String, Double>`.\n  - `groupingBy(Order::dept, Collectors.mapping(Order::id, Collectors.toSet()))` -> `Map<String, Set<String>>`.\n  - Multi-level: `groupingBy(Order::region, groupingBy(Order::status))`.\n- **`Collectors.partitioningBy(predicate)`:** Always produces a `Map<Boolean, List<T>>` with **both `true` and `false` keys guaranteed** (even when one side is empty!).\n- **`Collectors.toMap(keyFn, valFn, mergeFn)`:** Converts a stream to a `Map`. Always supply a **3rd merge argument** (`(existing, replacement) -> existing` or `BigDecimal::add`) whenever keys might collide—otherwise `toMap` throws `IllegalStateException: Duplicate key`!\n- **`Collectors.teeing(c1, c2, merger)` (Java 12+):** Feeds every element to *two* independent downstream collectors simultaneously and combines their results (e.g., `(min, max)` or `(sum, count) -> sum / count`) in a single stream pass!\n\n### Key Comparison / Rules\n- **`groupingBy` Rejects `null` Keys:** If a classifier function returns `null`, `groupingBy` throws `NullPointerException`! Filter out nulls or map null keys to a sentinel (`\"UNKNOWN\"`).\n- **`toUnmodifiableMap` / `toUnmodifiableList` vs Java 16 `.toList()`:** Use `Collectors.toUnmodifiableMap(...)` when you want immutable maps; remember `stream.toList()` (Java 16+) returns an unmodifiable `List` (and allows `null` elements, unlike `List.of`).\n- **Don't Mutate External Lists Inside `.forEach`:** Collecting via `Collectors` keeps pipelines stateless, readable, and safe for `.parallel()` streams (`groupingByConcurrent`).\n\n### Common Mistakes & Fixes\n- **2-Arg `Collectors.toMap(User::dept, User::name)` Crash:** Two users in `\"Engineering\"` throw `IllegalStateException: Duplicate key`! Fix: Supply a merge function or use `groupingBy`.\n- **Returning `Map<K, List<V>>` Then Looping Again to Sum:** Waste of memory and passes! Fix: Compose `groupingBy(keyFn, summingInt/reducing)` directly.",
    concepts: [
      {
        term: "Downstream Collectors",
        detail: "Collectors passed as the second argument to `groupingBy` or `partitioningBy` (`counting()`, `summingInt()`, `mapping()`, `filtering()`, `maxBy()`) that fold each group on the fly without materializing temporary group lists.",
      },
      {
        term: "Collectors.partitioningBy",
        detail: "Splits stream elements by a boolean `Predicate` into a `Map<Boolean, D>` containing both `true` and `false` entries, useful for pass/fail or valid/invalid record splitting.",
      },
      {
        term: "Collectors.toMap Merge Function",
        detail: "The third `(a, b) -> ...` `BinaryOperator` passed to `toMap` resolves key collisions deterministically instead of crashing with `IllegalStateException: Duplicate key`.",
      },
      {
        term: "Collectors.teeing (Java 12+)",
        detail: "Runs two independent collectors over one stream concurrently in a single pass and merges both outputs into a final summary object (`record Stats(double min, double max)`).",
      },
      {
        term: "Collectors.filtering & flatMapping (Java 9+)",
        detail: "Using `filtering` *downstream* inside `groupingBy` preserves keys whose elements all fail the filter (mapped to `[]`), unlike calling `.filter()` before `.collect()` which drops empty groups completely.",
      },
    ],
    syntaxBlocks: [
      `// 1. groupingBy with downstream reducers, partitioningBy, and safe toMap
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

public class CollectorsDeepDive {
    record Sale(String region, String rep, double amount) {}

    public static void main(String[] args) {
        List<Sale> sales = List.of(
                new Sale("APAC", "Asha", 1200),
                new Sale("APAC", "Ravi", 850),
                new Sale("EMEA", "Asha", 1500),
                new Sale("EMEA", "Zoe", 400)
        );

        // Total revenue per region
        Map<String, Double> revByRegion = sales.stream().collect(
                Collectors.groupingBy(Sale::region, Collectors.summingDouble(Sale::amount))
        );

        // Top sale per region
        Map<String, Optional<Sale>> topByRegion = sales.stream().collect(
                Collectors.groupingBy(Sale::region,
                        Collectors.maxBy(Comparator.comparingDouble(Sale::amount)))
        );

        // Merge duplicate rep keys in toMap
        Map<String, Double> totalByRep = sales.stream().collect(
                Collectors.toMap(Sale::rep, Sale::amount, Double::sum)
        );

        // Partition >= 1000 vs < 1000
        Map<Boolean, List<Sale>> highValue = sales.stream().collect(
                Collectors.partitioningBy(s -> s.amount() >= 1000)
        );

        System.out.println("By Region: " + revByRegion);
        System.out.println("Top Sales: " + topByRegion);
        System.out.println("By Rep:    " + totalByRep);
        System.out.println("High-Val:  " + highValue.get(true).size() + " deals");
    }
}`,
      `// 2. Java 12+ Collectors.teeing (compute min & max in a single stream pass!)
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

public class TeeingDemo {
    record PriceRange(double min, double max) {}

    public static void main(String[] args) {
        List<Double> prices = List.of(19.99, 5.50, 120.00, 42.25);

        PriceRange range = prices.stream().collect(Collectors.teeing(
                Collectors.minBy(Comparator.naturalOrder()),
                Collectors.maxBy(Comparator.naturalOrder()),
                (minOpt, maxOpt) -> new PriceRange(minOpt.orElse(0.0), maxOpt.orElse(0.0))
        ));
        System.out.println("Range: " + range); // PriceRange[min=5.5, max=120.0]
    }
}`,
    ],
    examples:
      "Example 1 — Downstream mapping into Immutable Set:\nMap<String, Set<String>> repsByRegion = sales.stream().collect(\n    Collectors.groupingBy(Sale::region, Collectors.mapping(Sale::rep, Collectors.toUnmodifiableSet()))\n);\n\nExample 2 — Preserving Empty Groups with Java 9 Collectors.filtering:\nMap<String, List<Sale>> bigByRegion = sales.stream().collect(\n    Collectors.groupingBy(Sale::region, Collectors.filtering(s -> s.amount() > 1000, Collectors.toList()))\n);\n\nExample 3 — Joining Strings with Prefix/Delimiter/Suffix:\nString csv = List.of(\"A\", \"B\", \"C\").stream().collect(Collectors.joining(\", \", \"[\", \"]\"));\n// Output: [A, B, C]",
    practicalDemo:
      "1. Given a list of `Employee(dept, role, salary)`, compute average salary per department using `groupingBy` + `averagingDouble`.\n2. Use `Collectors.teeing` to compute both total count and sum of salaries in a single pass.\n3. Combine `groupingBy` with Java 9 `Collectors.filtering` so departments with zero high-earners still appear with `[]`.",
    realWorldUseCases:
      "Analytics dashboard KPI aggregations, billing invoice rollups per tenant, batch ETL CSV-to-JSON grouping, and Spring Boot reporting endpoints.",
    summary:
      "Compose `groupingBy`, `partitioningBy`, and downstream collectors (`counting`, `summingDouble`, `mapping`, `filtering`) to aggregate in one pass, always provide merge functions in `toMap`, and use `teeing` when computing dual stats simultaneously.",
  },

  "Modern Date-Time API (java.time)": {
    introduction:
      "Java's original `java.util.Date` and `Calendar` were famously broken: `Date` was mutable, months were 0-indexed (`0 = January`, `11 = December`), years started at `1900`, and `SimpleDateFormat` wasn't even thread-safe—causing silent date corruption under load! **Java 8 introduced `java.time` (JSR-310)**, an immutable, thread-safe, ISO-8601-first API inspired by Joda-Time.\n\nPicking the exact right `java.time` type—**`Instant`** (machine UTC timestamps), **`LocalDate`** (birthdays/holidays), **`LocalDateTime`** (zone-less wall clock), **`ZonedDateTime`** (scheduled regional events with DST), **`Duration`** vs **`Period`**, and injectable **`Clock`**—eliminates timezone and daylight-saving bugs permanently.",
    explanation:
      "### How It Works\n- **Machine Time vs Human Calendar Time:**\n  - **`Instant`:** An exact point on the UTC timeline (nanosecond precision since `1970-01-01T00:00:00Z`). Use for `createdAt`, audit logs, and token expirations!\n  - **`LocalDate` / `LocalTime` / `LocalDateTime`:** Calendar date/time **with NO timezone** (e.g., `2026-12-04`). Never use `LocalDateTime` to store a global timestamp!\n  - **`ZonedDateTime` & `OffsetDateTime`:** Combines date/time with an explicit IANA zone (`ZoneId.of(\"Asia/Kolkata\")`, `America/New_York`) or fixed offset (`+05:30`), handling Daylight Saving Time (DST) transitions cleanly.\n- **`Duration` vs `Period`:** `Duration` measures exact **time-based** spans (`PT2H30M`, seconds/nanoseconds); `Period` measures **calendar-based** spans (`P1M15D`, years/months/days—accounting for 28/30/31-day months!).\n- **`DateTimeFormatter`:** Immutable and **100% thread-safe** (`static final DateTimeFormatter FMT = DateTimeFormatter.ofPattern(\"dd-MMM-yyyy\")`).\n- **Testable Time via `java.time.Clock`:** Inject `Clock` into services (`Instant.now(clock)`) so unit tests pass `Clock.fixed(...)` instead of calling `Thread.sleep()` or flaky `Instant.now()`!\n\n### Key Comparison / Rules\n- **Store UTC (`Instant`) in Databases & APIs; Convert to `ZonedDateTime` Only at Display Edge:** Converting `Instant` via `instant.atZone(userZone)` guarantees consistent sorting and comparisons globally.\n- **1-Based Months & Enums:** `LocalDate.of(2026, Month.DECEMBER, 4)` or `LocalDate.of(2026, 12, 4)`—December is `12`, never `11`!\n- **All `java.time` Classes Are Immutable:** `date.plusDays(7)` returns a *new* `LocalDate`; ignoring the return value does nothing.\n\n### Common Mistakes & Fixes\n- **Using `YYYY` (Week-Based Year) Instead of `yyyy` in `DateTimeFormatter`:** `YYYY` shifts late-December dates like `2024-12-30` into `2025`! Fix: Always use lowercase `yyyy` (`DateTimeFormatter.ISO_LOCAL_DATE` or `yyyy-MM-dd`).\n- **Calling `Duration.between(localDate1, localDate2)`:** `LocalDate` has no time-of-day! Fix: Use `Period.between(d1, d2)` or `ChronoUnit.DAYS.between(d1, d2)`.",
    concepts: [
      {
        term: "Instant (UTC Machine Timestamp)",
        detail: "Represents a single unambiguous point in global UTC time independent of server timezone. Ideal for event timestamps, database `TIMESTAMPTZ` columns, and JWT expirations.",
      },
      {
        term: "LocalDateTime vs ZonedDateTime",
        detail: "`LocalDateTime` holds a calendar date and clock time without any timezone (ambiguous across servers), whereas `ZonedDateTime` binds a `ZoneId` with full IANA Daylight Saving Time rules.",
      },
      {
        term: "Duration vs Period",
        detail: "`Duration` models exact physical seconds and nanoseconds (`Duration.ofMinutes(15)`), while `Period` models human calendar concepts like years, months, and days (`Period.ofMonths(1)`).",
      },
      {
        term: "Thread-Safe DateTimeFormatter",
        detail: "Unlike legacy `SimpleDateFormat`, `DateTimeFormatter` instances are immutable and safe to store as `public static final` constants shared across all threads.",
      },
      {
        term: "Injectable java.time.Clock",
        detail: "Passing a `Clock` dependency into domain services lets production code use `Clock.systemUTC()` while JUnit tests use `Clock.fixed(...)` for deterministic expiration testing.",
      },
    ],
    syntaxBlocks: [
      `// 1. Instant, ZonedDateTime, ChronoUnit, Period, and DateTimeFormatter
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

public class JavaTimeDemo {
    private static final DateTimeFormatter DISPLAY_FMT =
            DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a z");

    public static void main(String[] args) {
        Instant now = Instant.now();
        ZonedDateTime ist = now.atZone(ZoneId.of("Asia/Kolkata"));
        ZonedDateTime nyc = ist.withZoneSameInstant(ZoneId.of("America/New_York"));

        System.out.println("UTC Instant: " + now);
        System.out.println("IST: " + DISPLAY_FMT.format(ist));
        System.out.println("NYC: " + DISPLAY_FMT.format(nyc));

        LocalDate today = LocalDate.of(2026, Month.DECEMBER, 4);
        LocalDate renewal = today.plusMonths(1);
        long daysBetween = ChronoUnit.DAYS.between(today, renewal);
        System.out.println("Renewal: " + renewal + " (in " + daysBetween + " days)");
    }
}`,
      `// 2. Deterministic expiration check using injectable Clock
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;

public class TokenExpiryService {
    private final Clock clock;

    public TokenExpiryService(Clock clock) {
        this.clock = clock;
    }

    public boolean isExpired(Instant issuedAt, Duration ttl) {
        return Instant.now(clock).isAfter(issuedAt.plus(ttl));
    }

    public static void main(String[] args) {
        Instant t0 = Instant.parse("2026-12-04T10:00:00Z");
        Clock fixedLater = Clock.fixed(Instant.parse("2026-12-04T10:20:00Z"), ZoneOffset.UTC);
        var svc = new TokenExpiryService(fixedLater);
        System.out.println("15m token expired after 20m? "
                + svc.isExpired(t0, Duration.ofMinutes(15))); // true!
    }
}`,
    ],
    examples:
      "Example 1 — Parsing ISO-8601 Strings Directly:\nLocalDate d = LocalDate.parse(\"2026-12-04\");\nInstant ts = Instant.parse(\"2026-12-04T15:30:00Z\");\n\nExample 2 — TemporalAdjusters (Last Day of Month / Next Monday):\nLocalDate nextMon = LocalDate.now().with(java.time.temporal.TemporalAdjusters.next(DayOfWeek.MONDAY));\n\nExample 3 — Bridging Legacy java.util.Date Safely:\nInstant converted = legacyDate.toInstant();\njava.util.Date back = java.util.Date.from(converted);",
    practicalDemo:
      "1. Convert a meeting scheduled at `2026-12-04 09:00 America/New_York` into `Asia/Kolkata` and `Europe/London` using `withZoneSameInstant`.\n2. Write a `SubscriptionService(Clock)` class with a 30-day trial check and verify it deterministically using `Clock.fixed`.\n3. Compare `Period.between` vs `ChronoUnit.DAYS.between` across a leap-year February.",
    realWorldUseCases:
      "SaaS multi-timezone calendar schedulers, JWT/session expiration services, SLA deadline timers, billing cycle renewals (`Period.ofMonths(1)`), and JDBC 4.2+ direct mapping to SQL `TIMESTAMP`/`DATE`.",
    summary:
      "Use `Instant` for UTC timestamps, `ZonedDateTime` for regional scheduling, `Period` vs `Duration` for calendar vs physical spans, `yyyy` (never `YYYY`) in thread-safe `DateTimeFormatter`, and inject `Clock` for deterministic testing.",
  },

  "NIO.2 Path, Files, Directory Walking, and WatchService": {
    introduction:
      "Classic `java.io.File` suffered from silent boolean failures (`file.delete()` returned `false` with zero explanation), no symbolic link support, and weak directory traversal. Java 7's **NIO.2 (`java.nio.file`)** replaced `File` with two clean abstractions: **`Path`** (an immutable, OS-agnostic filesystem path locator) and **`Files`** (static utility methods throwing rich `IOException`s).\n\nBeyond `Files.readString` and `Files.writeString`, NIO.2 gives you lazy directory streaming (**`Files.walk`** and **`Files.find`**), **atomic file replacement** (`ATOMIC_MOVE`), secure temporary files, and OS-native filesystem change notifications (**`WatchService`**).",
    explanation:
      "### How It Works\n- **`Path.of(...)` & Safe Path Resolution:** Build cross-platform paths with `Path.of(\"logs\", \"2026\", \"app.log\")` (never concatenate `\"/\"` or `\"\\\\\"` manually!). Combine paths via `base.resolve(child)` and prevent **Zip-Slip / Path Traversal attacks** by normalizing (`normalize()`) and asserting `target.startsWith(base)`!\n- **Directory Streaming (`Files.list`, `Files.walk`, `Files.find`):** Return `Stream<Path>` backed by **open OS directory handles**! You **MUST wrap them in `try-with-resources`** (`try (Stream<Path> s = Files.walk(root)) { ... }`)—otherwise OS file descriptors leak!\n- **Safe Atomic Writes:** Write to a temporary sibling file (`Files.createTempFile(dir, ...)`) and execute `Files.move(tmp, target, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE)` so readers never observe half-written corrupt JSON/config files.\n- **`WatchService`:** Registers a directory (`ENTRY_CREATE`, `ENTRY_MODIFY`, `ENTRY_DELETE`) with OS kernel watchers (`inotify` on Linux, `ReadDirectoryChangesW` on Windows) without busy-polling loops.\n\n### Key Comparison / Rules\n- **Always Wrap `Files.list` / `walk` / `lines` in `try-with-resources`:** Unlike collection streams, NIO streams hold native OS file/directory handles until `.close()` runs.\n- **Specify `StandardCharsets.UTF_8` Explicitly on JDK 17:** On Java 11+, `Files.readString(path)` defaults to UTF-8, while `newBufferedReader(path, StandardCharsets.UTF_8)` guarantees portability across every JDK.\n- **Avoid `Files.readAllBytes` / `readString` on Huge Files:** Loading a 2 GB log file into one `String` blows up heap memory (`OutOfMemoryError`). Stream line-by-line with `try (var lines = Files.lines(path))`.\n\n### Common Mistakes & Fixes\n- **Directory Handle Leak on `Files.walk(dir).filter(...)`:** Forgetting `try (var stream = Files.walk(dir))` leaves open directory descriptors until GC runs! Fix: Always declare NIO streams inside `try (...)`.\n- **Path Traversal Vulnerability on Untrusted Filenames:** `uploadDir.resolve(\"../../etc/passwd\")` escapes `uploadDir`! Fix: `Path resolved = uploadDir.resolve(userFile).normalize(); if (!resolved.startsWith(uploadDir)) throw new SecurityException();`.",
    concepts: [
      {
        term: "Path.of & resolve / normalize",
        detail: "`Path` represents hierarchical filesystem paths independently of Windows backslashes or Unix slashes. `resolve()` appends relative segments, and `normalize()` collapses `.` and `..` segments for traversal checks.",
      },
      {
        term: "NIO Stream Resource Leaks",
        detail: "`Files.list`, `Files.walk`, `Files.find`, and `Files.lines` return lazy `Stream`s backed by open OS handles. Always consume them inside `try-with-resources` so native descriptors close immediately.",
      },
      {
        term: "Atomic File Replacement",
        detail: "Writing to a staging temp file in the same filesystem and calling `Files.move(..., ATOMIC_MOVE, REPLACE_EXISTING)` guarantees readers see either the complete old file or the complete new file.",
      },
      {
        term: "Path Traversal (Zip-Slip) Guard",
        detail: "Always normalize user-supplied relative paths against an absolute base directory and verify `resolved.startsWith(baseDir)` before opening or writing files.",
      },
      {
        term: "WatchService Event Loop",
        detail: "Subscribes to OS-level directory change notifications (`take()` blocks without CPU polling), calling `key.reset()` after draining `pollEvents()` to keep receiving subsequent events.",
      },
    ],
    syntaxBlocks: [
      `// 1. Safe Path traversal defense, atomic write, and try-with-resources Files.walk
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.List;
import java.util.stream.Stream;

public class Nio2Mastery {
    static Path safeResolve(Path baseDir, String userRelative) {
        Path normalizedBase = baseDir.toAbsolutePath().normalize();
        Path target = normalizedBase.resolve(userRelative).normalize();
        if (!target.startsWith(normalizedBase)) {
            throw new SecurityException("Path traversal blocked: " + userRelative);
        }
        return target;
    }

    static void atomicWriteUtf8(Path target, String content) throws IOException {
        Files.createDirectories(target.getParent());
        Path tmp = Files.createTempFile(target.getParent(), "tmp-", ".part");
        try {
            Files.writeString(tmp, content, StandardCharsets.UTF_8);
            Files.move(tmp, target, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
        } catch (IOException ex) {
            Files.deleteIfExists(tmp);
            throw ex;
        }
    }

    static List<Path> findJavaFiles(Path root) throws IOException {
        try (Stream<Path> walk = Files.walk(root, 5)) { // Closes OS directory handles!
            return walk.filter(Files::isRegularFile)
                       .filter(p -> p.toString().endsWith(".java"))
                       .toList();
        }
    }
}`,
      `// 2. Streaming large files line-by-line & WatchService skeleton
import java.io.IOException;
import java.nio.file.*;
import java.util.stream.Stream;

public class StreamAndWatchDemo {
    static long countErrors(Path logFile) throws IOException {
        try (Stream<String> lines = Files.lines(logFile)) {
            return lines.filter(line -> line.contains("[ERROR]")).count();
        }
    }

    static void watchOnce(Path dir) throws IOException, InterruptedException {
        try (WatchService ws = FileSystems.getDefault().newWatchService()) {
            dir.register(ws, StandardWatchEventKinds.ENTRY_CREATE, StandardWatchEventKinds.ENTRY_MODIFY);
            WatchKey key = ws.take(); // Blocks until OS reports file event
            for (WatchEvent<?> evt : key.pollEvents()) {
                System.out.println(evt.kind() + ": " + evt.context());
            }
            key.reset();
        }
    }
}`,
    ],
    examples:
      "Example 1 — Blocking Malicious Zip-Slip Input:\nsafeResolve(Path.of(\"/var/uploads\"), \"../../etc/shadow\");\n// Output: Throws SecurityException!\n\nExample 2 — Recursive Directory Size in 4 Lines:\ntry (var s = Files.walk(dir)) {\n    long bytes = s.filter(Files::isRegularFile).mapToLong(p -> p.toFile().length()).sum();\n}\n\nExample 3 — Creating Secure Temp Directory:\nPath workDir = Files.createTempDirectory(\"vinix-job-\");",
    practicalDemo:
      "1. Write `safeResolve` and test it with `\"report.csv\"` (passes) vs `\"../secrets.env\"` (throws `SecurityException`).\n2. Count total `.java` files and total lines across your workspace using `try (var walk = Files.walk(...))` and `Files.lines`.\n3. Implement `atomicWriteUtf8` and verify no partial temp file remains on disk after success or simulated failure.",
    realWorldUseCases:
      "Config hot-reloading (`WatchService` in Spring Boot DevTools), safe archive unzippers (`ZipInputStream` + `safeResolve`), log analyzers streaming multi-GB files with `Files.lines`, and atomic state file checkpoints.",
    summary:
      "Use `Path.of` + `resolve` + `normalize` with `startsWith` guards against path traversal, always close `Files.walk`/`lines` streams in `try-with-resources`, and write critical files atomically via temp-file + `ATOMIC_MOVE`.",
  },

  "Threads, Runnable, and Memory Visibility": {
    introduction:
      "Even though modern Java developers usually submit tasks to `ExecutorService` rather than managing raw threads directly, every concurrency bug—**race conditions**, **stale cached reads**, and **deadlocks**—stems from the exact same fundamental **Java Memory Model (JMM)** rules governing threads and shared memory.\n\nWhy can Thread B spin forever on `while (!running) {}` even after Thread A sets `running = true`? Because without a **happens-before** synchronization boundary (`synchronized`, `volatile`, or `Lock`), CPU cores cache variables locally and reorder instructions freely!",
    explanation:
      "### How It Works\n- **Creating & Running Threads:** Implement `Runnable` (or lambda `() -> ...`) and pass it to `new Thread(task, \"worker-1\").start()`. Never call `.run()` directly—calling `.run()` runs synchronously on the *caller's* thread instead of spawning a new thread!\n- **Thread Lifecycle States (`Thread.State`):** `NEW` -> `RUNNABLE` -> (`BLOCKED` waiting for monitor / `WAITING` / `TIMED_WAITING`) -> `TERMINATED`.\n- **Race Conditions (`count++`):** `count++` is **three** non-atomic operations (read `count`, add `1`, write `count`). Two threads running `count++` 1,000 times each silently lose updates!\n- **`synchronized` Monitors (Mutual Exclusion + Visibility):** Entering `synchronized (lock)` acquires an intrinsic monitor lock (only one thread inside at a time) AND flushes/invalidates CPU caches on exit/entry (**happens-before**).\n- **`volatile` (Visibility + Ordering, NOT Compound Atomicity!):** Declaring `private volatile boolean stop = false;` guarantees every thread reads the latest written value from main memory and prevents instruction reordering—*without* locking! However, `volatile int count; count++;` is **still unsafe** (use `AtomicInteger` for atomic increments).\n- **Deadlocks:** Occur when Thread 1 holds Lock A and waits for Lock B while Thread 2 holds Lock B and waits for Lock A. Prevent deadlocks permanently by enforcing a **strict global lock acquisition order** (e.g., sort by account ID).\n\n### Key Comparison / Rules\n- **`synchronized` vs `volatile`:** `volatile` guarantees *visibility* for independent flag reads/writes; `synchronized` guarantees *both* mutual exclusion (atomicity of multi-step invariants) and visibility.\n- **Always Respect Thread Interruption:** When catching `InterruptedException`, restore the flag with `Thread.currentThread().interrupt();` instead of swallowing it!\n- **Keep `synchronized` Blocks Tiny & Private:** Lock on a `private final Object lock = new Object();`, never `synchronized (this)` or `String` literals/boxed `Integer`s!\n\n### Common Mistakes & Fixes\n- **Calling `thread.run()` Instead of `thread.start()`:** Executes on `main` thread with zero concurrency! Fix: Always call `.start()`.\n- **Assuming `volatile` Makes `count++` Thread-Safe:** `volatile` does NOT make read-modify-write atomic! Fix: Use `AtomicInteger` or `synchronized`.",
    concepts: [
      {
        term: "Java Memory Model (Happens-Before)",
        detail: "Defines when writes made by Thread A become guaranteed visible to Thread B. Without a happens-before edge (`synchronized`, `volatile`, `Thread.start`, `Thread.join`), JIT optimizations and CPU caches may hide updates indefinitely.",
      },
      {
        term: "volatile Visibility Guarantee",
        detail: "Forces reads and writes of a variable directly to/from main memory and forbids compiler/CPU reordering across it. Ideal for single-writer status flags (`volatile boolean running`), NOT compound `x++` updates.",
      },
      {
        term: "Intrinsic Monitor Locks (synchronized)",
        detail: "Every Java object carries a monitor lock. A `synchronized` method or block guarantees mutual exclusion (one thread at a time) plus full memory visibility on lock release/acquire.",
      },
      {
        term: "Deadlock & Lock Ordering",
        detail: "Circular waiting where threads hold locks each other needs causes permanent hangs. Acquiring multiple locks in a deterministic canonical order (such as comparing `System.identityHashCode` or `accountId`) breaks cycles structurally.",
      },
      {
        term: "Cooperative Interruption",
        detail: "`thread.interrupt()` sets a cooperative boolean signal rather than killing a thread unsafely. Catching `InterruptedException` clears the flag, so handlers must either propagate it or call `Thread.currentThread().interrupt()`.",
      },
    ],
    syntaxBlocks: [
      `// 1. volatile stop flag + synchronized invariant + lock-ordered deadlock prevention
public class ThreadSafetyDemo {
    private static volatile boolean running = true;
    private final Object lock = new Object();
    private int balance = 100;

    public void deposit(int amt) {
        synchronized (lock) { // Private monitor lock (safe from external locking!)
            balance += amt;
        }
    }

    public int getBalance() {
        synchronized (lock) { return balance; }
    }

    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            long ticks = 0;
            while (running && !Thread.currentThread().isInterrupted()) {
                ticks++;
            }
            System.out.println("Worker stopped cleanly after ticks=" + ticks);
        }, "ticker-thread");

        worker.start();
        Thread.sleep(20);
        running = false; // Immediately visible due to volatile!
        worker.join();
    }
}`,
      `// 2. Deadlock-free dual-account locking via deterministic ID ordering
public class DeadlockFreeTransfer {
    static class Account {
        final String id;
        int balance;
        Account(String id, int balance) { this.id = id; this.balance = balance; }
    }

    static void transfer(Account from, Account to, int amt) {
        Account first  = from.id.compareTo(to.id) < 0 ? from : to;
        Account second = (first == from) ? to : from;

        synchronized (first) {
            synchronized (second) {
                if (from.balance >= amt) {
                    from.balance -= amt;
                    to.balance += amt;
                }
            }
        }
    }
}`,
    ],
    examples:
      "Example 1 — Classic Race Condition Lost Update:\n// Two threads running count++ 50,000 times -> result often ~67,412 instead of 100,000!\n// Fix: AtomicInteger or synchronized\n\nExample 2 — Preserving Interrupt Status Properly:\ntry { Thread.sleep(500); }\ncatch (InterruptedException e) { Thread.currentThread().interrupt(); return; }\n\nExample 3 — Never Synchronize on String Literals or Boxed Integers:\n// synchronized (\"LOCK\") { ... } -> Global String Pool shares lock across unrelated classes!",
    practicalDemo:
      "1. Launch 4 threads incrementing an unsynchronized `int` 10,000 times each (`join()` all 4) and observe lost updates (< 40,000), then fix it with `synchronized` or `AtomicInteger`.\n2. Run the `while (running)` loop *without* `volatile` vs *with* `volatile` to study JIT hoisting and happens-before.\n3. Verify `DeadlockFreeTransfer` under two threads transferring `A -> B` and `B -> A` simultaneously 50,000 times without hanging.",
    realWorldUseCases:
      "Bank ledger transfers (ordered row/account locking), graceful shutdown hooks using `volatile boolean shuttingDown`, and diagnosing production thread dumps (`jstack <pid>`) for `BLOCKED` deadlock cycles.",
    summary:
      "Understand happens-before visibility: use `volatile` strictly for single-write status flags, `synchronized` on private locks for compound invariants, canonical lock ordering to eliminate deadlocks, and never swallow `InterruptedException`.",
  },

  "ExecutorService, Thread Pools, and CompletableFuture": {
    introduction:
      "Creating a raw OS `new Thread()` allocates ~1 MB of native stack memory and incurs heavy kernel scheduling overhead—spawning 5,000 threads under traffic spikes can crash a JVM with `OutOfMemoryError`. Production Java decouples *task submission* from *thread management* using **`ExecutorService` thread pools**, and orchestrates parallel non-blocking workflows with **`CompletableFuture<T>`**.\n\nIn this chapter we go deep under the hood of pool sizing (`Core` vs `Max` vs `Queue`), graceful two-phase shutdown (`shutdown` -> `awaitTermination` -> `shutdownNow`), and composing fan-out/fan-in async graphs with `thenApply`, `thenCompose`, `allOf`, and timeouts (`orTimeout`).",
    explanation:
      "### How It Works\n- **`ExecutorService` Pool Types & Sizing:**\n  - `Executors.newFixedThreadPool(n)`: `n` bounded threads + unbounded `LinkedBlockingQueue` (great for CPU-bound work sized to `Runtime.getRuntime().availableProcessors()`).\n  - `Executors.newScheduledThreadPool(n)`: Periodic cron/delay tasks (`scheduleAtFixedRate` vs `scheduleWithFixedDelay`).\n  - **`ThreadPoolExecutor` Bounded Queues:** In high-load servers, unbounded queues can exhaust Heap! Constructing `new ThreadPoolExecutor(core, max, keepAlive, unit, new ArrayBlockingQueue<>(500), new ThreadPoolExecutor.CallerRunsPolicy())` applies clean backpressure.\n- **Two-Phase Graceful Shutdown:** Call `pool.shutdown()` (stop accepting new tasks), wait via `pool.awaitTermination(10, TimeUnit.SECONDS)`, and only call `pool.shutdownNow()` (interrupt running tasks) on timeout. (In Java 19+, `try (var pool = ...)` calls `close()` which handles graceful wait + interrupt automatically!)\n- **`CompletableFuture<T>` Async Pipelines:**\n  - `supplyAsync(() -> fetch(), pool)`: Always pass your custom `Executor`! Omitting it uses `ForkJoinPool.commonPool()`, which stalls all parallel streams if blocked on network I/O!\n  - `thenApply(fn)` (sync map) vs `thenCompose(fn)` (flatMap when `fn` returns another `CompletableFuture`) vs `thenCombine(other, fn)` (wait for both).\n  - `CompletableFuture.allOf(f1, f2, f3)`: Fan-out barrier awaiting all futures.\n  - `.orTimeout(2, TimeUnit.SECONDS)` / `.completeOnTimeout(fallback, 2, TimeUnit.SECONDS)` (Java 9+).\n\n### Key Comparison / Rules\n- **`thenApply` vs `thenApplyAsync`:** `thenApply` runs on the completing thread (or caller thread if already done); `*Async` dispatches onto the supplied executor.\n- **`join()` vs `get()`:** `get()` throws checked `ExecutionException` + `InterruptedException`; `join()` wraps failures into unchecked `CompletionException`—much cleaner inside streams!\n- **Never Block `ForkJoinPool.commonPool()` with Slow HTTP/DB Calls:** Supply a dedicated I/O pool or Java 21 Virtual Thread executor to `supplyAsync(..., ioPool)`.\n\n### Common Mistakes & Fixes\n- **Calling `.get()` Inside a `supplyAsync` Chain:** Blocking a pool thread waiting on another future from the *same* small pool causes **thread-pool starvation deadlock**! Fix: Compose non-blockingly with `thenCompose` / `thenCombine`.\n- **Silent Exceptions in `runAsync` / Unjoined Futures:** Exceptions inside `CompletableFuture` are swallowed unless `.exceptionally()`, `.handle()`, or `.join()` consumes them!",
    concepts: [
      {
        term: "ExecutorService & ThreadPoolExecutor",
        detail: "Reuses a managed pool of worker threads across tasks (`Callable<T>` / `Runnable`). Explicit `ThreadPoolExecutor` lets you bound queue size and configure `RejectionExecutionHandler` backpressure policies.",
      },
      {
        term: "ForkJoinPool.commonPool() Starvation",
        detail: "Default `CompletableFuture.supplyAsync(fn)` shares the JVM's CPU-sized `commonPool` with parallel streams. Passing a dedicated I/O executor prevents slow network requests from starving CPU tasks.",
      },
      {
        term: "thenApply vs thenCompose",
        detail: "`thenApply` transforms a `T` into `R` (like `Stream.map`), whereas `thenCompose` chains dependent async calls `T -> CompletableFuture<R>` without nesting `CompletableFuture<CompletableFuture<R>>` (like `flatMap`).",
      },
      {
        term: "CompletableFuture.allOf Fan-Out",
        detail: "Combines an arbitrary array of futures into a single `CompletableFuture<Void>` completing when every child finishes, enabling parallel scatter-gather microservice aggregation.",
      },
      {
        term: "Java 9+ orTimeout & completeOnTimeout",
        detail: "Attach non-blocking SLA deadlines directly onto any `CompletableFuture` (`orTimeout` fails with `TimeoutException`; `completeOnTimeout` supplies a graceful fallback value).",
      },
    ],
    syntaxBlocks: [
      `// 1. Bounded ThreadPoolExecutor + Graceful 2-phase shutdown
import java.util.concurrent.*;

public class BoundedPoolDemo {
    public static void main(String[] args) throws InterruptedException {
        ExecutorService pool = new ThreadPoolExecutor(
                2, 4, 30, TimeUnit.SECONDS,
                new ArrayBlockingQueue<>(10),
                new ThreadPoolExecutor.CallerRunsPolicy() // Backpressure instead of OOM!
        );

        for (int i = 1; i <= 6; i++) {
            int taskId = i;
            pool.submit(() -> System.out.println("Task " + taskId + " on " + Thread.currentThread().getName()));
        }

        pool.shutdown();
        if (!pool.awaitTermination(5, TimeUnit.SECONDS)) {
            pool.shutdownNow();
        }
    }
}`,
      `// 2. CompletableFuture scatter-gather fan-out with custom pool & Java 9+ timeouts
import java.util.List;
import java.util.concurrent.*;

public class AsyncOrchestrator {
    public static void main(String[] args) {
        try (ExecutorService ioPool = Executors.newFixedThreadPool(4)) {
            var priceFut = CompletableFuture.supplyAsync(() -> 199.0, ioPool)
                    .completeOnTimeout(0.0, 500, TimeUnit.MILLISECONDS);
            var taxFut = CompletableFuture.supplyAsync(() -> 0.18, ioPool);

            // Dependent sequential async call via thenCompose
            CompletableFuture<String> summaryFut = priceFut.thenCombine(taxFut,
                    (price, rate) -> price * (1 + rate)
            ).thenCompose(total -> CompletableFuture.supplyAsync(
                    () -> "Final Invoice: $" + String.format("%.2f", total), ioPool
            )).exceptionally(ex -> "Billing unavailable: " + ex.getMessage());

            // Fan-out allOf example
            List<CompletableFuture<Integer>> batch = List.of(1, 2, 3).stream()
                    .map(n -> CompletableFuture.supplyAsync(() -> n * 10, ioPool))
                    .toList();
            CompletableFuture.allOf(batch.toArray(CompletableFuture[]::new)).join();
            List<Integer> results = batch.stream().map(CompletableFuture::join).toList();

            System.out.println(summaryFut.join() + " | Batch=" + results);
        }
    }
}`,
    ],
    examples:
      "Example 1 — Scheduled Periodic Heartbeat:\nScheduledExecutorService sched = Executors.newSingleThreadScheduledExecutor();\nsched.scheduleWithFixedDelay(() -> System.out.println(\"ping\"), 0, 5, TimeUnit.SECONDS);\n\nExample 2 — handle() Processes BOTH Value and Exception:\nString res = fut.handle((val, ex) -> ex != null ? \"ERR:\" + ex.getMessage() : \"OK:\" + val).join();\n\nExample 3 — anyOf Racing Fastest Mirror:\nObject fastest = CompletableFuture.anyOf(mirrorA, mirrorB).join();",
    practicalDemo:
      "1. Build an `AsyncDashboard` aggregating three simulated parallel API calls (`profile`, `orders`, `recommendations`) with `CompletableFuture.allOf` and verify total elapsed time equals the *slowest* call, not their sum.\n2. Attach `.completeOnTimeout(List.of(), 200, TimeUnit.MILLISECONDS)` to a slow 1-second recommendation future and observe graceful degradation.\n3. Configure a `ThreadPoolExecutor` with `ArrayBlockingQueue(2)` and `CallerRunsPolicy` and trace which threads execute submitted tasks.",
    realWorldUseCases:
      "API Gateways & BFF aggregators fetching user, cart, and pricing microservices in parallel, Kafka consumer worker pools, and resilient fallback circuits with `.completeOnTimeout`.",
    summary:
      "Use bounded `ExecutorService` pools with graceful shutdown (or Java 19+ `try-with-resources`), always pass an explicit executor to `CompletableFuture.supplyAsync` for I/O, compose pipelines via `thenCompose`/`thenCombine`/`allOf`, and enforce SLAs with `orTimeout` / `completeOnTimeout`.",
  },

  "Concurrent Collections, Locks, and Virtual Threads": {
    introduction:
      "Synchronizing an entire `HashMap` with `Collections.synchronizedMap` serializes every single reader and writer behind one global bottleneck. To scale across 16–64 CPU cores, `java.util.concurrent` offers lock-free atomics (**`AtomicInteger`**, **`LongAdder`**), partitioned concurrent maps (**`ConcurrentHashMap`**), explicit **`ReentrantLock` / `ReadWriteLock`**, and blocking producer-consumer queues (**`BlockingQueue`**).\n\nTopping it all off, **Java 21 Virtual Threads (Project Loom, JEP 444)** completely redefine server scalability: instead of stretching ~200 heavy OS threads with async callbacks, you can launch **hundreds of thousands** of lightweight JVM-managed virtual threads using simple, readable blocking code!",
    explanation:
      "### How It Works\n- **`ConcurrentHashMap<K, V>`:** Uses per-bucket CAS (Compare-And-Swap) for empty slots and fine-grained per-bin locking on writes, allowing lock-free concurrent reads (`get`)! Use atomic methods (`compute`, `merge`, `computeIfAbsent`)—never separate `if (!map.containsKey(k)) map.put(k, v)` check-then-act races!\n- **`AtomicInteger` & `LongAdder`:** `AtomicInteger` uses single-instruction hardware CAS (`compareAndSet`). Under extreme multi-thread contention on counters, **`LongAdder`** stripes counts across multiple cells and sums them on `.sum()`, scaling far better than `AtomicLong`.\n- **`ReentrantLock` & `ReentrantReadWriteLock`:** Offer capabilities `synchronized` lacks: `tryLock(timeout, unit)` (prevents deadlocks!), interruptible locking (`lockInterruptibly`), fairness flags, and separate shared `readLock()` vs exclusive `writeLock()`.\n- **`BlockingQueue<E>` (`ArrayBlockingQueue`, `LinkedBlockingQueue`):** Coordinates producers and consumers automatically (`put()` blocks when full; `take()` blocks when empty)—zero manual `wait()`/`notifyAll()` boilerplate!\n- **Java 21 Virtual Threads:** Created via `Thread.ofVirtual().start(runnable)` or `Executors.newVirtualThreadPerTaskExecutor()`. When a virtual thread hits blocking socket/DB/sleep I/O, the JVM *unmounts* it from its carrier OS thread so another virtual thread runs immediately!\n\n### Key Comparison / Rules\n- **Don't Pool Virtual Threads!** Virtual threads are cheap, disposable per-task threads—never wrap `newVirtualThreadPerTaskExecutor()` inside a fixed pool or `ThreadLocal` heavy buffers (use Java 21+ `ScopedValue` preview or keep virtual thread tasks clean).\n- **Virtual Thread Pinning Caution (JDK 21):** Entering a `synchronized` block around blocking I/O *pins* the virtual thread to its carrier OS thread on JDK 21 (fixed in JDK 24!). Prefer `ReentrantLock` over `synchronized` around blocking network/DB calls in JDK 21.\n- **Compound `ConcurrentHashMap` Operations:** `if (map.get(k) == null) map.put(k, v)` is NOT atomic! Always use `map.computeIfAbsent(k, ...)` or `map.merge(...)`.\n\n### Common Mistakes & Fixes\n- **Forgetting `unlock()` in `finally` with `ReentrantLock`:** Unlike `synchronized`, an exception inside a locked block does NOT automatically release a `ReentrantLock`! Fix: Always acquire *before* `try` and release in `finally { lock.unlock(); }`.\n- **Running Heavy CPU Math on Virtual Threads:** Virtual threads speed up **I/O-bound** concurrency (waiting on DB/HTTP), not CPU-bound matrix math (still bounded by physical CPU cores!).",
    concepts: [
      {
        term: "Lock-Free CAS (AtomicInteger / LongAdder)",
        detail: "Compare-And-Swap updates memory atomically at the CPU instruction level without OS mutex blocking. `LongAdder` eliminates CAS retry contention on high-throughput counters by maintaining per-cell partial sums.",
      },
      {
        term: "ConcurrentHashMap Atomic Methods",
        detail: "Provides thread-safe, non-blocking reads and per-bucket synchronized writes, rejecting `null` keys/values. Atomic methods (`compute`, `computeIfAbsent`, `merge`) eliminate check-then-act races.",
      },
      {
        term: "ReentrantLock & ReadWriteLock",
        detail: "Explicit `java.util.concurrent.locks` implementations supporting timed `tryLock`, interruptible acquisition, and concurrent multi-reader / single-writer access (`ReadWriteLock`), always unlocked in a `finally` block.",
      },
      {
        term: "BlockingQueue Producer-Consumer",
        detail: "Thread-safe queues (`ArrayBlockingQueue`, `LinkedBlockingQueue`) that suspend producers when bounded capacity is full and suspend consumers when empty—replacing error-prone `wait`/`notifyAll` code.",
      },
      {
        term: "Java 21 Virtual Threads (Project Loom)",
        detail: "Lightweight JVM-scheduled threads multiplexed onto a small pool of carrier OS threads. Blocking I/O unmounts virtual threads cheaply in user space, enabling millions of concurrent I/O tasks with synchronous code.",
      },
    ],
    syntaxBlocks: [
      `// 1. ConcurrentHashMap atomic merge, LongAdder, and ReentrantLock tryLock
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.LongAdder;
import java.util.concurrent.locks.ReentrantLock;

public class ConcurrentPrimitivesDemo {
    private final ConcurrentHashMap<String, LongAdder> hits = new ConcurrentHashMap<>();
    private final ReentrantLock lock = new ReentrantLock();

    public void recordHit(String route) {
        hits.computeIfAbsent(route, k -> new LongAdder()).increment(); // Atomic & fast!
    }

    public boolean tryCriticalUpdate() throws InterruptedException {
        if (!lock.tryLock(100, TimeUnit.MILLISECONDS)) {
            return false; // Timed out gracefully instead of deadlocking!
        }
        try {
            return true;
        } finally {
            lock.unlock(); // Mandatory in finally!
        }
    }
}`,
      `// 2. BlockingQueue producer-consumer + Java 21 Virtual Threads
import java.util.concurrent.*;

public class VirtualThreadsAndQueue {
    public static void main(String[] args) throws InterruptedException {
        BlockingQueue<String> queue = new ArrayBlockingQueue<>(5);

        Thread producer = Thread.ofVirtual().start(() -> {
            try {
                queue.put("Order-1");
                queue.put("Order-2");
                queue.put("POISON_PILL");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        try (var vExec = Executors.newVirtualThreadPerTaskExecutor()) {
            vExec.submit(() -> {
                while (true) {
                    String item = queue.take();
                    if ("POISON_PILL".equals(item)) break;
                    System.out.println("Processed " + item + " virtual=" + Thread.currentThread().isVirtual());
                }
                return null;
            });
        }
        producer.join();
    }
}`,
    ],
    examples:
      "Example 1 — Atomic Check-Then-Update on ConcurrentHashMap:\nmap.compute(\"user-1\", (k, oldVal) -> (oldVal == null) ? 1 : oldVal + 1);\n// Output: Thread-safe atomic upsert with zero lost counts\n\nExample 2 — Spawning 50,000 Virtual Threads in Milliseconds:\ntry (var exec = Executors.newVirtualThreadPerTaskExecutor()) {\n    for (int i = 0; i < 50_000; i++) {\n        exec.submit(() -> { Thread.sleep(100); return 1; });\n    }\n}\n// Output: ~150ms total! (50,000 OS threads would crash most laptops!) ",
    practicalDemo:
      "1. Spawn 50,000 Java 21 Virtual Threads sleeping 100ms each inside `try (var exec = Executors.newVirtualThreadPerTaskExecutor())` and measure wall-clock runtime.\n2. Replace a `synchronized` counter map with `ConcurrentHashMap<String, LongAdder>` hammered by 8 threads.\n3. Implement a `BlockingQueue` producer-consumer pipeline using a `\"DONE\"` poison pill to shut down cleanly.",
    realWorldUseCases:
      "Spring Boot 3.2+ (`spring.threads.virtual.enabled=true`) and Tomcat/Jetty handling high-concurrency blocking JDBC/HTTP calls, metrics collectors (`Micrometer` using `LongAdder` & `ConcurrentHashMap`), and log async appenders (`ArrayBlockingQueue`).",
    summary:
      "Use `ConcurrentHashMap` atomic `compute`/`merge` and `LongAdder` for lock-free concurrency, `ReentrantLock` (unlocked in `finally`) for `tryLock`/virtual-thread friendliness, `BlockingQueue` for producer-consumer pipelines, and Java 21 Virtual Threads for high-throughput I/O.",
  },

  "Annotations, Reflection, and Dynamic Proxies": {
    introduction:
      "Have you ever wondered how **Spring Boot** knows to wire `@Service` beans, convert `@GetMapping` methods into HTTP endpoints, open `@Transactional` database transactions automatically, or how **JUnit 5** discovers and invokes every `@Test` method without a `main()` call? The secret engine powering virtually every modern Java framework is **Annotations + Reflection + Dynamic Proxies**.\n\nUnderstanding `@Retention`, `@Target`, runtime `Class<T>` introspection, `Proxy.newProxyInstance`, and the **tradeoffs** of reflection (performance cost, JPMS strong encapsulation in Java 17+, and ahead-of-time/GraalVM limits) demystifies framework magic completely.",
    explanation:
      "### How It Works\n- **Custom Annotations (`@interface`):** Declared with meta-annotations:\n  - `@Retention(RetentionPolicy.RUNTIME)`: Keeps the annotation in bytecode *and* readable at runtime via reflection (`SOURCE` is stripped by `javac` like `@Override`; `CLASS` stays in `.class` only).\n  - `@Target({ElementType.METHOD, ElementType.TYPE})`: Restricts where the annotation can be placed.\n- **Java Reflection (`java.lang.reflect`):** Given any `Class<?> clazz`, inspect `getDeclaredFields()`, `getDeclaredMethods()`, `getAnnotations()`, invoke methods dynamically via `method.invoke(instance, args)`, or read private fields after `setAccessible(true)` (subject to JPMS module access rules in JDK 17+!).\n- **Dynamic Proxies (`java.lang.reflect.Proxy`):** Generates an in-memory class implementing any list of interfaces at runtime, routing every method call through one `InvocationHandler.invoke(proxy, method, args)`—this is literally how Spring AOP wraps `@Transactional` commits/rollbacks and timing around your service interfaces!\n\n### Key Comparison / Rules\n- **JDK Dynamic Proxy vs Bytecode Proxies (CGLIB/ByteBuddy):** Standard `Proxy.newProxyInstance` proxies **interfaces** only; Spring/Hibernate use ByteBuddy/CGLIB to subclass concrete classes when no interface exists (which is why `@Transactional` methods cannot be `final` or `private`!).\n- **Self-Invocation Proxy Bypass Trap:** Calling `this.helperMethod()` inside the *same* class bypasses the outer AOP proxy—so `@Transactional` or `@Cacheable` on `helperMethod()` silently does NOT trigger!\n- **Avoid Reflection in Hot Paths:** Reflection skips JIT inlining and triggers security/access checks; frameworks cache `Method` metadata at startup or use `MethodHandles` / compile-time annotation processors (`APT` like MapStruct/Dagger).\n\n### Common Mistakes & Fixes\n- **Forgetting `@Retention(RetentionPolicy.RUNTIME)` on Custom Annotations:** Default retention is `CLASS`, making `method.isAnnotationPresent(MyAnn.class)` silently return **`false`** at runtime! Fix: Always add `@Retention(RetentionPolicy.RUNTIME)` for runtime annotations.\n- **Ignoring `InvocationTargetException`:** `method.invoke(...)` wraps any exception thrown by the target method inside `InvocationTargetException`; call `ex.getCause()` to retrieve the real error.",
    concepts: [
      {
        term: "@Retention & @Target Meta-Annotations",
        detail: "`@Retention` controls annotation lifespan (`SOURCE`, `CLASS`, or `RUNTIME` for reflection), while `@Target` constrains valid declaration sites (`TYPE`, `FIELD`, `METHOD`, `PARAMETER`).",
      },
      {
        term: "Runtime Reflection (Class<?> / Method)",
        detail: "Allows inspecting class structure, reading annotations, instantiating constructors, and invoking methods dynamically at runtime without knowing concrete types at compile time.",
      },
      {
        term: "JDK Dynamic Proxy",
        detail: "`Proxy.newProxyInstance` synthesizes an object implementing target interfaces at runtime, intercepting every method call via an `InvocationHandler` to inject logging, retries, caching, or transactions.",
      },
      {
        term: "AOP Self-Invocation Bypass",
        detail: "Proxies wrap external calls entering an object from outside. Calling another method on `this` directly stays inside the target object, skipping proxy interceptors like `@Transactional`.",
      },
      {
        term: "Compile-Time Annotation Processing (APT)",
        detail: "Tools like MapStruct and Lombok hook into `javac` at compile time (`RetentionPolicy.SOURCE`) to generate fast, reflection-free Java code with zero runtime startup overhead.",
      },
    ],
    syntaxBlocks: [
      `// 1. Custom @Timed runtime annotation + reflection runner (mini JUnit/Profiler!)
import java.lang.annotation.*;
import java.lang.reflect.Method;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface AuditRun {
    String label() default "default";
}

class SampleJobs {
    @AuditRun(label = "cleanup")
    public void purgeTemp() { System.out.println("Purging temp files..."); }
    public void helper()    { System.out.println("Unannotated helper"); }
}

public class ReflectionRunner {
    public static void main(String[] args) throws Exception {
        SampleJobs jobs = new SampleJobs();
        for (Method m : SampleJobs.class.getDeclaredMethods()) {
            if (m.isAnnotationPresent(AuditRun.class)) {
                AuditRun ann = m.getAnnotation(AuditRun.class);
                System.out.println("[AUDIT:" + ann.label() + "] running " + m.getName());
                m.invoke(jobs);
            }
        }
    }
}`,
      `// 2. JDK Dynamic Proxy adding cross-cutting timing to any interface
import java.lang.reflect.InvocationHandler;
import java.lang.reflect.Proxy;

interface BillingPort {
    String charge(String accountId, int cents);
}

public class DynamicProxyDemo {
    @SuppressWarnings("unchecked")
    public static <T> T withTiming(Class<T> iface, T target) {
        InvocationHandler handler = (proxy, method, methodArgs) -> {
            long t0 = System.nanoTime();
            try {
                return method.invoke(target, methodArgs);
            } finally {
                long us = (System.nanoTime() - t0) / 1_000;
                System.out.printf("[PROXY] %s.%s took %d us%n",
                        iface.getSimpleName(), method.getName(), us);
            }
        };
        return (T) Proxy.newProxyInstance(iface.getClassLoader(), new Class<?>[]{iface}, handler);
    }

    public static void main(String[] args) {
        BillingPort real = (id, cents) -> "Charged " + cents + "c to " + id;
        BillingPort proxied = withTiming(BillingPort.class, real);
        System.out.println(proxied.charge("ACC-9", 2500));
    }
}`,
    ],
    examples:
      "Example 1 — Output of ReflectionRunner:\n// [AUDIT:cleanup] running purgeTemp\n// Purging temp files...\n\nExample 2 — Inspecting Record Components Reflectively (Java 16+):\nfor (var rc : MyRecord.class.getRecordComponents()) System.out.println(rc.getName() + \": \" + rc.getType());\n\nExample 3 — Checking Modifier Flags:\nboolean isPublic = java.lang.reflect.Modifier.isPublic(method.getModifiers());",
    practicalDemo:
      "1. Build a mini test runner using a custom `@MiniTest` annotation (`@Retention(RetentionPolicy.RUNTIME)`) that finds and executes every annotated `void` method in a class and reports PASS/FAIL counts.\n2. Wrap an interface implementation inside `withTiming(...)` Dynamic Proxy and verify method arguments and return values flow transparently.\n3. Remove `@Retention(RetentionPolicy.RUNTIME)` temporarily and verify why `isAnnotationPresent` stops finding the annotation.",
    realWorldUseCases:
      "Spring IoC (`@Component`, `@Autowired`, `@Transactional` proxies), JUnit 5 (`@Test`, `@ParameterizedTest`), Jackson JSON serialization, Hibernate/JPA entity mapping, and Retrofit HTTP interface proxies.",
    summary:
      "Mark runtime-inspected annotations with `@Retention(RetentionPolicy.RUNTIME)`, inspect metadata cleanly via `Class<?>`/`Method`, wrap cross-cutting interface behavior with `Proxy.newProxyInstance`, and watch out for AOP self-invocation bypasses and reflection overhead.",
  },

  "JUnit 5 Testing, Assertions, and Mockito Basics": {
    introduction:
      "Untested enterprise code decays rapidly: every refactor risks breaking billing calculations, edge-case validation, or concurrency invariants. **JUnit 5 (Jupiter)** is the universal Java testing standard (`src/test/java`), pairing clean lifecycle hooks (`@BeforeEach`, `@AfterEach`), rich assertions (`assertEquals`, `assertThrows`, `assertAll`), and **`@ParameterizedTest`** tables with **`Mockito`** for isolating services from slow databases or external payment APIs.\n\nStructuring tests with the **Arrange–Act–Assert (AAA)** pattern and testing *behavior* rather than private implementation details turns `mvn test` / `./gradlew test` into a rock-solid safety net on every commit.",
    explanation:
      "### How It Works\n- **JUnit 5 Anatomy (`org.junit.jupiter.api`):**\n  - `@Test`: Marks a package-private (recommended!) test method—no `public` keyword required in JUnit 5!\n  - `@BeforeEach` / `@AfterEach`: Runs fresh setup/teardown around *every* test method to ensure total test isolation.\n  - `@DisplayName(\"...\")`: Readable specification names in CI reports.\n- **Essential Assertions (`Assertions.*`):**\n  - `assertEquals(expected, actual)` (**expected comes FIRST!**).\n  - `assertThrows(IllegalArgumentException.class, () -> svc.withdraw(-5))`: Captures and returns the thrown exception so you can assert its message too!\n  - `assertAll(\"user\", () -> assertEquals(...), () -> assertNotNull(...))`: Checks *all* fields and reports every failure together instead of stopping at the first mismatch.\n- **`@ParameterizedTest`:** Runs one test method across dozens of inputs cleanly via `@ValueSource(strings = {\"\", \" \"})` or `@CsvSource({\"100, 10, 90\", \"50, 0, 50\"})`.\n- **Mockito Dependency Isolation:** `@Mock PaymentGateway gateway;` + `@InjectMocks CheckoutService service;` lets you stub responses (`when(gateway.charge(...)).thenReturn(true);`) and verify interactions (`verify(gateway, times(1)).charge(...)`).\n\n### Key Comparison / Rules\n- **Keep Unit Tests Fast, Isolated, and Deterministic:** Never hit real production databases, real clocks (`Instant.now()`), or external HTTP endpoints in unit tests—inject fakes, `Clock.fixed`, or Mockito mocks!\n- **Test One Behavior Per Test (`Arrange -> Act -> Assert`):** Clear setup, single action, crisp verification.\n- **Never Use `Thread.sleep` in Tests:** Flaky in CI! Use deterministic synchronization (`CountDownLatch`, `CompletableFuture.join()`, or Awaitility).\n\n### Common Mistakes & Fixes\n- **Swapping `assertEquals(actual, expected)` Arguments:** Produces confusing failure logs (`expected: <42> but was: <50>` reversed!). Fix: Always write `assertEquals(expected, actual)`.\n- **Over-Mocking Pure Value Objects (`record`, `BigDecimal`, `List`):** Don't mock simple DTOs or domain entities—instantiate real objects and reserve Mockito strictly for external I/O boundaries (repositories, HTTP clients, clocks).",
    concepts: [
      {
        term: "Arrange–Act–Assert (AAA)",
        detail: "Organizes every unit test into three clean phases: Arrange inputs/mocks, Act by invoking the unit under test once, and Assert expected return values, exceptions, or interactions.",
      },
      {
        term: "assertThrows & assertAll",
        detail: "`assertThrows` verifies that invalid inputs fail with the exact expected exception type and returns the exception for message inspection; `assertAll` groups multiple assertions so all mismatches report together.",
      },
      {
        term: "@ParameterizedTest & @CsvSource",
        detail: "Eliminates copy-pasted test methods by running a single assertion template over inline CSV rows, value arrays, or method streams.",
      },
      {
        term: "Mockito Stubbing & Verification",
        detail: "`when(mock.call(...)).thenReturn(...)` controls collaborator outputs during Arrange, while `verify(mock).call(...)` asserts side-effect calls (such as sending an audit event) during Assert.",
      },
      {
        term: "Test Isolation (@BeforeEach)",
        detail: "JUnit 5 instantiates a fresh test class instance per `@Test` method and runs `@BeforeEach` hooks so tests never leak mutable state into one another regardless of execution order.",
      },
    ],
    syntaxBlocks: [
      `// 1. JUnit 5 test suite with @BeforeEach, assertThrows, assertAll, & @ParameterizedTest
// (Requires org.junit.jupiter:junit-jupiter-api & junit-jupiter-params in pom.xml / build.gradle)
import org.junit.jupiter.api.*;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.junit.jupiter.api.Assertions.*;

class DiscountCalculatorTest {
    private DiscountCalculator calc;

    @BeforeEach
    void setUp() {
        calc = new DiscountCalculator();
    }

    @Test
    @DisplayName("Rejects negative subtotal with clear error message")
    void rejectsNegativeSubtotal() {
        var ex = assertThrows(IllegalArgumentException.class, () -> calc.apply(-10.0, 10));
        assertTrue(ex.getMessage().contains("subtotal"));
    }

    @ParameterizedTest
    @CsvSource({
        "100.0, 10, 90.0",
        "200.0, 25, 150.0",
        "50.0,  0,  50.0"
    })
    void appliesPercentageDiscount(double subtotal, int pct, double expected) {
        double actual = calc.apply(subtotal, pct);
        assertAll("discount output",
                () -> assertTrue(actual >= 0),
                () -> assertEquals(expected, actual, 0.001)
        );
    }
}`,
      `// 2. Isolating external I/O dependencies with Mockito (@Mock / @ExtendWith)
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    interface PaymentClient { boolean charge(String orderId, int cents); }

    static class OrderService {
        private final PaymentClient client;
        OrderService(PaymentClient client) { this.client = client; }
        String place(String id, int cents) {
            return client.charge(id, cents) ? "CONFIRMED" : "DECLINED";
        }
    }

    @Mock PaymentClient paymentClient;
    @InjectMocks OrderService orderService;

    @Test
    void confirmsOrderWhenGatewaySucceeds() {
        when(paymentClient.charge("ORD-1", 5000)).thenReturn(true);

        String status = orderService.place("ORD-1", 5000);

        assertEquals("CONFIRMED", status);
        verify(paymentClient, times(1)).charge("ORD-1", 5000);
        verifyNoMoreInteractions(paymentClient);
    }
}`,
    ],
    examples:
      "Example 1 — Minimal Maven Dependency for JUnit 5 + Mockito:\n// <dependency><groupId>org.junit.jupiter</groupId><artifactId>junit-jupiter</artifactId><version>5.11.0</version><scope>test</scope></dependency>\n// <dependency><groupId>org.mockito</groupId><artifactId>mockito-junit-jupiter</artifactId><version>5.14.2</version><scope>test</scope></dependency>\n\nExample 2 — Stubbing Exceptions in Mockito:\nwhen(client.charge(anyString(), anyInt())).thenThrow(new IllegalStateException(\"Gateway down\"));\n\nExample 3 — Running Tests from CLI:\n// mvn test  OR  ./gradlew test --info",
    practicalDemo:
      "1. Add JUnit 5 and Mockito dependencies to a Maven/Gradle Java 21 project and write a `DiscountCalculator` + `DiscountCalculatorTest` using `@ParameterizedTest` and `@CsvSource`.\n2. Write tests covering boundary inputs (`0%`, `100%`, `-1`, `101%`) using `assertThrows`.\n3. Mock an external `EmailSender` or `PaymentClient` with Mockito `@Mock` and verify it is invoked once on success and `never()` on validation failure.",
    realWorldUseCases:
      "CI/CD pull-request gates (`mvn verify`), Test-Driven Development (TDD) for financial rules, Spring Boot `@WebMvcTest` controller slicing with `@MockitoBean`, and Testcontainers integration suites.",
    summary:
      "Write isolated AAA JUnit 5 tests using `@BeforeEach`, `assertThrows`, `assertAll`, and `@ParameterizedTest`, and use Mockito strictly at external I/O boundaries while instantiating real domain value objects.",
  },
};
