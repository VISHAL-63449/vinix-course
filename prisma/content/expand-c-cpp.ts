import type { RichTopicContent } from "./web-frontend";
import type { CourseCurriculumSpec } from "../curriculum-data";

export const EXPAND_C_MODULES: CourseCurriculumSpec["modules"] = [
  {
    title: "Module 1: Compilation, Types, Operators & Control Flow",
    description:
      "Preprocess-compile-link pipeline, strict GCC setup, sizeof & formatted I/O, bitwise masks, short-circuit operators, switch/if, and C loops.",
    topics: [
      {
        title: "Introduction",
        subtopics:
          "Preprocess->Compile->Link, int main(void), Return Codes, Systems Performance",
      },
      {
        title: "Environment Setup",
        subtopics:
          "GCC/Clang -Wall -Wextra, Header .h Files & #ifndef Guards, -g & Sanitizers",
      },
      {
        title: "Variables",
        subtopics:
          "char/int/long/float/double, sizeof(), Initialization Safety, printf/scanf & Addresses",
      },
      {
        title: "Formatted I/O (printf, scanf and fgets)",
        subtopics:
          "Format Specifiers & Width/Precision, scanf Return Checks & Buffer Flushing, Safe fgets() + strtol",
      },
      {
        title: "Operators",
        subtopics:
          "Short-Circuit Guards, Pre/Post ++/--, Bitwise Masks (& | ^ << >>), Assignment Traps",
      },
      {
        title: "Bitwise Operations and Masks",
        subtopics:
          "Set/Clear/Toggle/Test Idioms, uint32_t Unsigned Shifts, Bitfields vs Masks, Flag Registers",
      },
      {
        title: "Control Statements",
        subtopics:
          "if (x == 5) vs (=) Bug, Nested Validation, switch/case Rules & default",
      },
      {
        title: "Loops",
        subtopics:
          "0-Based for Loops, while Sentinels, do-while; Menus, Nested Grids, break/continue",
      },
    ],
  },
  {
    title: "Module 2: Arrays, C-Strings, Functions & Pointer Mastery",
    description:
      "Pointer decay & array bounds, 2D row-major matrices, null-terminated char[] strings, stack frames & static, raw pointers, pointer arithmetic, and function callbacks.",
    topics: [
      {
        title: "Arrays",
        subtopics:
          "Contiguous Memory, Zero Bounds Safety, Array-to-Pointer Decay, Passing Explicit Length",
      },
      {
        title: "Multidimensional Arrays and Matrices",
        subtopics:
          "2D Row-Major Storage, Nested Row/Col Summation, Passing Matrix Width to Functions",
      },
      {
        title: "Strings",
        subtopics:
          "Null Sentinel '\\0', Safe fgets() + Newline Strip, strcmp() == 0, snprintf() Overflow Defense",
      },
      {
        title: "Functions",
        subtopics:
          "Prototypes Above main(), Pass-by-Value vs Address Out-Params, Dangling Stack Return Guard",
      },
      {
        title: "Recursion and Storage Classes",
        subtopics:
          "Stack Frame Depth & Base Cases, auto vs static Locals, extern & File-Private static",
      },
      {
        title: "Pointers",
        subtopics:
          "Address & Dereference *, NULL Checks, Pointer Arithmetic (p + i), const Pointer Rules",
      },
      {
        title: "Pointer Arithmetic and Array Traversal",
        subtopics:
          "Scaled Stepping (p + 1), Pointer Subtraction ptrdiff_t, One-Past-End Sentinel, void* vs Typed Pointers",
      },
      {
        title: "Function Pointers and Callbacks",
        subtopics:
          "Function Pointer Typedefs, qsort() Comparator Signatures, Dispatch Tables & Event Callbacks",
      },
    ],
  },
  {
    title: "Module 3: Heap Memory, Structs, Macros, Files & Capstone",
    description:
      "Heap malloc/calloc/realloc/free discipline, Valgrind & UB defense, typedef structs, unions/enums, macros, text/binary FILE streams, and Mark Manager.",
    topics: [
      {
        title: "Dynamic Memory Allocation",
        subtopics:
          "malloc, calloc, realloc, Paired free() + NULL Reset, Fixing Memory Leaks & Use-After-Free",
      },
      {
        title: "Memory Leaks, Valgrind and Undefined Behavior",
        subtopics:
          "Valgrind Memcheck & ASan/UBSan, Signed Overflow & Strict Aliasing, Uninitialized Reads & Dangling Pointers",
      },
      {
        title: "Structures",
        subtopics:
          "typedef struct, Dot . vs Arrow ->, Passing const Student*, Alignment Padding",
      },
      {
        title: "Unions and Enumerations",
        subtopics:
          "Shared-Memory union Sizing, Tagged Struct+Union Pattern, Clean enum Constants",
      },
      {
        title: "Preprocessor Macros and Headers",
        subtopics:
          "#define Constants vs Functions, Macro Parentheses Pitfalls, Conditional Compilation",
      },
      {
        title: "File Handling",
        subtopics:
          "fopen NULL Check, Text vs Binary rb/wb, fwrite/fread, Reading via fgets Instead of feof",
      },
      {
        title: "Binary File I/O (fread and fwrite)",
        subtopics:
          "Fixed-Width Serialization, fseek/ftell Random Access, Struct Padding & Endianness Portability",
      },
      {
        title: "Mini Project: Student Mark Management",
        subtopics:
          "Struct Array, Pointer Grade Compute, Roll Search & Binary File Persistence",
      },
    ],
  },
];

export const EXPAND_CPP_MODULES: CourseCurriculumSpec["modules"] = [
  {
    title: "Module 1: Modern C++ Core, Functions, Templates & Containers",
    description:
      "iostream & namespace discipline, header guards, references/const/constexpr, range-for & string_view, lambdas & auto, generic templates, and vector/string.",
    topics: [
      {
        title: "Introduction",
        subtopics:
          "Zero-Overhead Principle, std:: Namespace Discipline, Modern C++17 Compilation",
      },
      {
        title: "Namespaces and Header Guards",
        subtopics:
          "Avoiding using namespace std in Headers, Nested & Anonymous Namespaces, #ifndef vs #pragma once",
      },
      {
        title: "Fundamentals",
        subtopics:
          "auto, constexpr, References int&, Scoped enum class, std::ws Before getline",
      },
      {
        title: "References, const Correctness and constexpr",
        subtopics:
          "Lvalue References vs Pointers, Top-Level vs Low-Level const, const T& Parameters, Compile-Time constexpr",
      },
      {
        title: "Control Statements",
        subtopics:
          "Range-Based for (const auto&), C++17 if Initializers, Structured Bindings [k, v]",
      },
      {
        title: "Functions",
        subtopics:
          "Pass-by-Const-Reference const T&, Default Args, Overloading, Capturing Lambdas",
      },
      {
        title: "Lambdas and Auto Type Deduction",
        subtopics:
          "Capture Clauses [=] [&] [x, &y], mutable & Generic auto Lambdas, auto vs const auto& Pitfalls",
      },
      {
        title: "Templates and Generic Functions",
        subtopics:
          "template <typename T>, Class Templates, Compile-Time Type Safety & Concepts Intro",
      },
      {
        title: "Arrays and Strings",
        subtopics:
          "std::vector, std::array, std::string .find() != npos, C++17 std::string_view",
      },
      {
        title: "Strings, string_view and Range-Based Loops",
        subtopics:
          "SSO Small String Optimization, Non-Owning string_view Lifetime Traps, Range-for Mutation vs Read-Only",
      },
    ],
  },
  {
    title: "Module 2: Memory Safety, Smart Pointers & Object-Oriented C++",
    description:
      "nullptr & RAII smart pointers, copy vs move semantics, Rule of Three/Five/Zero, static members & initializer lists, encapsulation, inheritance, and abstract interfaces.",
    topics: [
      {
        title: "Pointers",
        subtopics:
          "Type-Safe nullptr, Heap vs Stack Ownership, Avoiding Raw new/delete Bugs",
      },
      {
        title: "Smart Pointers and RAII",
        subtopics:
          "std::make_unique, std::move Ownership Transfer, shared_ptr & weak_ptr Cycle Safety",
      },
      {
        title: "Copy vs Move Semantics (std::move)",
        subtopics:
          "Lvalues vs Rvalues &&, Move Constructors & noexcept, Moved-From Valid State",
      },
      {
        title: "Rule of Three, Five and Zero",
        subtopics:
          "Destructor/Copy/Move Special Members, Copy-and-Swap Idiom, Preferring Rule of Zero with RAII",
      },
      {
        title: "OOP Fundamentals",
        subtopics:
          "Member Initializer Lists, Const Member Functions, Destructors & Rule of Zero",
      },
      {
        title: "Static Members and Initialization Lists",
        subtopics:
          "inline static Class Members, Static Member Functions, Member Init Order & Delegating Constructors",
      },
      {
        title: "Encapsulation",
        subtopics:
          "Private State Invariants, Exception-Guarded Setters, Const Views, Access Control",
      },
      {
        title: "Inheritance",
        subtopics:
          "Public Inheritance, Base Constructor Chaining, Object Slicing Prevention, virtual Destructor",
      },
      {
        title: "Polymorphism",
        subtopics:
          "Compile-Time vs virtual Vtable Dispatch, override Specifier, Pure Virtual = 0 Interfaces",
      },
      {
        title: "Virtual Destructors and Abstract Interfaces",
        subtopics:
          "Preventing Derived Leak on Base Delete, Pure Virtual = 0 Contracts, final & Non-Copyable Interfaces",
      },
    ],
  },
  {
    title: "Module 3: Operator Overloading, STL Mastery, Files & Capstone",
    description:
      "Operator overloading, RAII exceptions, sequential & associative STL containers, algorithms, file streams, std::thread/mutex concurrency, sanitizers/CMake, and Banking App.",
    topics: [
      {
        title: "Operator Overloading and Friends",
        subtopics:
          "operator== / +, friend ostream& operator<< Printing, Value-Type Semantics",
      },
      {
        title: "Exception Handling in C++",
        subtopics:
          "throw std::runtime_error, Catch by const&, RAII Stack Unwinding Guarantees",
      },
      {
        title: "STL",
        subtopics:
          "vector, deque, unordered_map O(1), map/set O(log n), priority_queue Heaps",
      },
      {
        title: "Sequential Containers (vector, deque and list)",
        subtopics:
          "Cache Locality & reserve(), Iterator Invalidation Rules, deque Chunks vs list Node Overhead",
      },
      {
        title: "Associative Containers (map, set and unordered_map)",
        subtopics:
          "Red-Black Tree Ordering vs Hash Buckets, try_emplace & operator[] Insertion Trap, Custom Hashers",
      },
      {
        title: "STL Algorithms and Iterators",
        subtopics:
          "Iterator Ranges [begin, end), std::sort Lambda, lower_bound, count_if, accumulate",
      },
      {
        title: "File Handling",
        subtopics:
          "RAII ifstream/ofstream, while(std::getline), istringstream Parsing, C++17 filesystem",
      },
      {
        title: "Modern C++ Threading and Mutexes",
        subtopics:
          "std::thread & jthread, std::lock_guard & scoped_lock, Data Races & Condition Variables",
      },
      {
        title: "Debugging, Sanitizers and CMake Basics",
        subtopics:
          "GDB/LLDB Stack Inspection, ASan/UBSan/TSan Flags, Modern Target-Based CMakeLists.txt",
      },
      {
        title: "Mini Project: Banking Application",
        subtopics:
          "Polymorphic Account Classes, unique_ptr + HashMap Ledger & File Audit Log",
      },
    ],
  },
];

export const EXPAND_C_CPP_CONTENT: Record<
  string,
  Record<string, RichTopicContent>
> = {
  "C Programming": {
    "Formatted I/O (printf, scanf and fgets)": {
      introduction:
        "Standard input and output in C operate through buffered byte streams (`stdin`, `stdout`, `stderr`) exposed in `<stdio.h>`. While `printf` formats typed values into readable output with precise column widths and decimal precision, reading user input safely requires understanding why naive `scanf` calls frequently break on whitespace, invalid tokens, or buffer overflows.\n\nMastering formatted I/O means pairing exact conversion specifiers (`%d`, `%zu`, `%lf`, `%.2f`) with defensive input routines: checking `scanf` return counts, bounding string width, or reading complete lines via `fgets()` and converting numbers explicitly with `strtol()` and `strtod()`.",
      explanation:
        "### How It Works\n`printf(const char *fmt, ...)` is a variadic function that walks `fmt` and pulls arguments from the stack/registers according to each `%` specifier. Because C's variadic calling convention applies **default argument promotions**, `char` and `short` promote to `int`, and `float` promotes to `double`—which is why `printf` uses `%f` for both `float` and `double`.\n\nIn contrast, `scanf(const char *fmt, ...)` receives **pointers** (`&x`), so no promotion occurs: `%f` writes a 4-byte `float` while `%lf` writes an 8-byte `double`. Worse, `scanf(\"%d\", &n)` leaves the trailing `'\\n'` sitting in `stdin`; if a subsequent `fgets()` runs, it immediately reads that empty newline! Even safer in production CLI code is reading every line with `fgets(buf, sizeof buf, stdin)` and parsing integers via `strtol` with `errno` and `endptr` validation.\n\n### Memory & Safety Notes\n- **Always Bound `%s` or Avoid `scanf(\"%s\")`:** Unbounded `scanf(\"%s\", buf)` is identical to the banned `gets()`—a single long input causes a stack buffer overflow. Use `fgets(buf, sizeof buf, stdin)` or at minimum a width specifier like `%31s` for a 32-byte array.\n- **Type-Matched Specifiers Prevent Stack Corruption:** Passing `size_t` to `%d` or `double*` to `%f` is **Undefined Behavior**. Use `%zu` for `size_t`, `%td` for `ptrdiff_t`, and `<inttypes.h>` macros (`PRId64`) for fixed-width integers.\n- **Separate `stdout` and `stderr`:** Write normal output to `stdout` (`printf`) and diagnostics/errors to `stderr` (`fprintf(stderr, ...)`), which is unbuffered by default so crash logs appear immediately.\n\n### Common Mistakes & Fixes\n- **Ignoring `scanf` Return Value:** If the user types `abc` for `%d`, `scanf` returns `0` and leaves the target variable uninitialized/unchanged, causing infinite loops. Always check `if (scanf(\"%d\", &x) != 1)` and flush the bad line.\n- **Mixing `scanf` and `fgets`:** A leftover `'\\n'` from `scanf(\"%d\", &age)` makes the next `fgets` return `\"\\n\"` immediately. Consume to `'\\n'` with `while ((ch = getchar()) != '\\n' && ch != EOF) {}` or use `fgets` + `strtol` consistently.\n- **Passing Non-Literal User Strings as Format String:** Never write `printf(user_input);` (Format String Vulnerability). Always write `printf(\"%s\", user_input);`.",
      concepts: [
        {
          term: "Variadic Format Specifiers & Promotions",
          detail:
            "`printf` promotes `float` to `double` (`%f`) and small integers to `int` (`%d`), whereas `scanf` dereferences exact pointer types (`%f` for `float*`, `%lf` for `double*`). Mismatched specifiers cause Undefined Behavior.",
        },
        {
          term: "Width, Alignment, and Precision Modifiers",
          detail:
            "Specifiers like `%-12s`, `%05d`, and `%8.2f` control left/right alignment, zero-padding, and decimal rounding in tabular reports. Dynamic width (`%*d`) passes the column width as an `int` argument before the value.",
        },
        {
          term: "scanf Return Value & Input Buffer Flushing",
          detail:
            "`scanf` returns the count of successfully matched and assigned items (or `EOF`). When conversion fails, bad characters remain stuck in `stdin` until explicitly drained up to `'\\n'`.",
        },
        {
          term: "Line-Oriented Input with fgets() + strtol()",
          detail:
            "`fgets(buf, sizeof buf, stdin)` enforces a hard byte limit and preserves whitespace inside names or sentences. Stripping the trailing `'\\n'` and calling `strtol(buf, &end, 10)` provides full overflow and syntax error detection.",
        },
        {
          term: "Format String Vulnerability Defense",
          detail:
            "Passing untrusted text directly as the first argument to `printf(msg)` lets `%s` or `%n` tokens read or corrupt arbitrary stack memory. Always pass a constant format literal such as `printf(\"%s\\n\", msg)`.",
        },
      ],
      syntaxBlocks: [
        `// 1. Formatted Table Alignment and Exact Specifiers\n#include <inttypes.h>\n#include <stddef.h>\n#include <stdio.h>\n\nint main(void) {\n    const char *item = "Sensor";\n    size_t count = 42;\n    double voltage = 3.3149;\n    int64_t ticks = 9000000000LL;\n\n    printf("%-10s | qty=%04zu | V=%6.2f | ticks=%" PRId64 "\\n",\n           item, count, voltage, ticks);\n    return 0;\n}`,
        `// 2. Checked scanf with Bad-Input Line Flush\n#include <stdio.h>\n\nint read_int_prompt(const char *prompt, int *out) {\n    printf("%s", prompt);\n    if (scanf("%d", out) != 1) {\n        int ch;\n        while ((ch = getchar()) != '\\n' && ch != EOF) {}\n        return 0;\n    }\n    return 1;\n}`,
        `// 3. Production-Safe Line Input via fgets() + strtol()\n#include <errno.h>\n#include <limits.h>\n#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint parse_line_int(const char *line, int *out) {\n    char *end = NULL;\n    errno = 0;\n    long val = strtol(line, &end, 10);\n    if (errno == ERANGE || end == line) return 0;\n    while (*end == ' ' || *end == '\\t') end++;\n    if (*end != '\\n' && *end != '\\0') return 0;\n    if (val < INT_MIN || val > INT_MAX) return 0;\n    *out = (int)val;\n    return 1;\n}`,
      ],
      examples: `Example 1 — Safe String + Number Parsing Without scanf Newline Trap:
char line[64];
int age = 0;
if (fgets(line, sizeof line, stdin) && parse_line_int(line, &age)) {
    printf("Accepted age: %d\\n", age);
} else {
    fprintf(stderr, "Invalid integer input\\n");
}
// Input: "29\\n" -> Output: Accepted age: 29
// Input: "29abc\\n" -> Output (stderr): Invalid integer input

Example 2 — Formatted Invoice Columns with Dynamic Width:
int col_w = 8;
printf("%-*s %8.2f\\n", col_w, "RAM", 49.5);
printf("%-*s %8.2f\\n", col_w, "SSD", 119.99);
// Output:
// RAM         49.50
// SSD        119.99

Example 3 — Preventing Format String Attacks:
const char *user = "%x%x%s";
// printf(user);        // DANGEROUS: Undefined Behavior / crash
printf("%s\\n", user);   // SAFE Output: %x%x%s`,
      practicalDemo:
        "1. Write `io_safe.c` implementing `read_line()` using `fgets()` that strips a trailing `'\\n'` using `strcspn(buf, \"\\n\")`.\n2. Parse an integer port number (`1..65535`) with `strtol()` checking `errno == ERANGE` and trailing non-space characters.\n3. Print a 3-row formatted summary table using `%-12s`, `%05d`, and `%8.2f`.\n4. Test with valid input, oversized numbers (`9999999999999`), and mixed text (`80abc`) under `-Wall -Wextra`.",
      realWorldUseCases:
        "Interactive CLI tools (`git`, `gdb`), embedded UART serial command parsers, financial ledger report formatters, and security-hardened Linux utilities avoiding `scanf` overflow vulnerabilities.",
      summary:
        "Match every `printf`/`scanf` specifier strictly to its argument type, check `scanf` return counts, and prefer `fgets()` paired with `strtol()`/`strtod()` for resilient, overflow-free user input.",
    },

    "Bitwise Operations and Masks": {
      introduction:
        "At the hardware, network protocol, and operating-system level, data rarely sits neatly in full 32-bit integers—a single byte or 32-bit register routinely packs 8 or 32 independent boolean flags, permission bits, or packed pixel channels. C's bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`) manipulate individual bits directly in single CPU instructions.\n\nHowever, C's bitwise rules contain subtle Undefined Behavior traps when applied to **signed** integers, such as shifting into the sign bit or right-shifting negative numbers. Using unsigned fixed-width types (`uint8_t`, `uint32_t`) from `<stdint.h>` makes bitmasks portable, predictable, and bug-free.",
      explanation:
        "### How It Works\nBitwise operators act independently on each bit position `0..N-1`:\n- **AND (`&`):** `1` only if both bits are `1`. Used to **test** or **clear** (`val & ~mask`) selected bits.\n- **OR (`|`):** `1` if either bit is `1`. Used to **set** bits (`val |= mask`).\n- **XOR (`^`):** `1` if bits differ. Used to **toggle** bits (`val ^= mask`) or compute checksums.\n- **NOT (`~`):** Inverts every bit (`0` ↔ `1`).\n- **Shifts (`<<`, `>>`):** `1U << k` creates a mask with bit `k` set; `x >> k` moves bits right by `k` positions.\n\nBy creating named bit constants with `1U << bit_index` (e.g., `FLAG_READ = 1U << 0`, `FLAG_WRITE = 1U << 1`, `FLAG_EXEC = 1U << 2`), you can combine permissions (`FLAG_READ | FLAG_WRITE`) and manipulate them atomically without branching.\n\n### Memory & Safety Notes\n- **Always Use Unsigned Types for Bitmasks:** Left-shifting a signed `1 << 31` on a 32-bit `int` overflows into the sign bit and triggers **Undefined Behavior**! Always write `1U << 31` or `UINT32_C(1) << 31` with `uint32_t`.\n- **Shift Amount Must Be `< width`:** Shifting a 32-bit integer by `32` or a negative count (`x << 32`, `x >> -1`) is Undefined Behavior in C.\n- **Operator Precedence Trap:** Bitwise `&`, `|`, `^` have **lower** precedence than `==` and `!=`! Writing `if (flags & MASK == MASK)` parses as `flags & (MASK == MASK)`! Always parenthesize: `if ((flags & MASK) == MASK)`.\n\n### Common Mistakes & Fixes\n- **Logical `&&`/`||` Instead of Bitwise `&`/`|`:** `flags && MASK` evaluates to `1` or `0` boolean truthiness instead of masking bits.\n- **Bitwise `~` on `uint8_t` Promotion:** `~mask` promotes `uint8_t` to signed `int` before inverting! Cast back `(uint8_t)(flags & (uint8_t)~MASK)` when narrowing.\n- **Assuming C `struct` Bit-Field Layout Is Portable:** Bit-field bit ordering (`struct { unsigned a:3; unsigned b:5; }`) varies by compiler and endianness; use explicit `uint32_t` shifts/masks for hardware registers and wire formats.",
      concepts: [
        {
          term: "Set, Clear, Toggle, and Test Idioms",
          detail:
            "Given `uint32_t mask = (1U << k);`: set via `x |= mask`, clear via `x &= ~mask`, toggle via `x ^= mask`, and test via `(x & mask) != 0`. Memorizing these four idioms covers 95% of flag-register manipulation.",
        },
        {
          term: "Unsigned Fixed-Width Types (<stdint.h>)",
          detail:
            "`uint8_t`, `uint16_t`, `uint32_t`, and `uint64_t` guarantee exact bit widths and well-defined modular wraparound without sign-bit Undefined Behavior during shifts and inversions.",
        },
        {
          term: "Bit Packing and Field Extraction",
          detail:
            "Multiple narrow fields (like ARGB channels or IPv4 header fields) pack into one word using `(val & FIELD_MASK) << SHIFT` and unpack with `(word >> SHIFT) & FIELD_MASK`.",
        },
        {
          term: "Precedence Parenthesization",
          detail:
            "Because `==` binds tighter than `&`, `(flags & READ_MASK) != 0` requires parentheses around `flags & READ_MASK`. Compilers with `-Wall` warn on unparenthesized bitwise-comparison expressions.",
        },
        {
          term: "Signed Shift Undefined Behavior",
          detail:
            "Left-shifting negative values or shifting `1` into the sign bit of a 32-bit signed `int` is UB in C17, while right-shifting negative values is implementation-defined. Always perform bit manipulation on unsigned types.",
        },
      ],
      syntaxBlocks: [
        `// 1. Classic Flag Register Operations with Unsigned Masks\n#include <stdint.h>\n#include <stdio.h>\n\nenum {\n    PERM_READ  = 1U << 0, // 0b001\n    PERM_WRITE = 1U << 1, // 0b010\n    PERM_EXEC  = 1U << 2  // 0b100\n};\n\nint main(void) {\n    uint32_t perms = PERM_READ | PERM_WRITE;\n    perms |= PERM_EXEC;                 // Set EXEC\n    perms &= ~PERM_WRITE;               // Clear WRITE\n    perms ^= PERM_READ;                 // Toggle READ\n    printf("has_exec=%d\\n", (perms & PERM_EXEC) != 0);\n    return 0;\n}`,
        `// 2. Packing and Unpacking 8-bit RGBA Channels in uint32_t\n#include <stdint.h>\n\nuint32_t pack_rgba(uint8_t r, uint8_t g, uint8_t b, uint8_t a) {\n    return ((uint32_t)r << 24) | ((uint32_t)g << 16) |\n           ((uint32_t)b << 8)  | (uint32_t)a;\n}\n\nuint8_t get_green(uint32_t rgba) {\n    return (uint8_t)((rgba >> 16) & 0xFFU);\n}`,
        `// 3. Fast Power-of-Two Check and Lowest-Set-Bit Clearing (Kernighan's Trick)\n#include <stdbool.h>\n#include <stdint.h>\n\nbool is_power_of_two(uint32_t n) {\n    return (n != 0U) && ((n & (n - 1U)) == 0U);\n}\n\nunsigned count_set_bits(uint32_t n) {\n    unsigned count = 0;\n    while (n != 0U) { n &= (n - 1U); count++; }\n    return count;\n}`,
      ],
      examples: `Example 1 — Checking Multiple Permission Bits Simultaneously:
uint32_t mode = PERM_READ | PERM_EXEC;
uint32_t req  = PERM_READ | PERM_WRITE;
printf("all=%d any=%d\\n", (mode & req) == req, (mode & req) != 0);
// Output: all=0 any=1

Example 2 — Extracting Packed RGBA Color Channels:
uint32_t color = pack_rgba(0x1A, 0x80, 0xFF, 0xCC);
printf("G=0x%02X\\n", get_green(color));
// Output: G=0x80

Example 3 — Brian Kernighan's Popcount Loop:
printf("bits(0b10110)=%u pow2(16)=%d\\n", count_set_bits(0x16U), is_power_of_two(16U));
// Output: bits(0b10110)=3 pow2(16)=1`,
      practicalDemo:
        "1. Define 4 GPIO status flags (`LED_POWER`, `LED_WIFI`, `LED_ERR`, `LED_BUSY`) using `1U << k` in an `enum`.\n2. Write helper functions `set_flag`, `clear_flag`, `toggle_flag`, and `has_flag` taking `uint32_t *reg`.\n3. Implement `pack_date(year_offset, month, day)` and `unpack_date()` storing 3 fields inside one `uint16_t`.\n4. Compile with `-std=c17 -Wall -Wextra -fsanitize=undefined` and confirm zero shift warnings or UBSan hits.",
      realWorldUseCases:
        "Embedded microcontroller GPIO/UART registers, POSIX file permission masks (`0755`, `O_RDWR | O_CREAT`), TCP/IP packet headers, Bloom filters, and compact bitset indexes in databases.",
      summary:
        "Perform bitmasking exclusively on unsigned fixed-width integers (`uint32_t`) using `1U << k` shifts and parenthesized comparisons `((x & mask) == mask)` to avoid precedence bugs and signed-shift Undefined Behavior.",
    },

    "Pointer Arithmetic and Array Traversal": {
      introduction:
        "In C, arrays and pointers are intimately connected through **array-to-pointer decay** and **scaled pointer arithmetic**. When you add `1` to an `int *p`, C does not advance the memory address by 1 byte—it advances by `sizeof(int)` bytes (typically 4 bytes) to point directly at the next element.\n\nUnderstanding scaled pointer stepping, half-open `[begin, end)` traversal ranges, pointer subtraction (`ptrdiff_t`), and the limits of generic `void *` pointers reveals how standard library functions like `memcpy`, `qsort`, and `strlen` traverse raw memory at full hardware speed.",
      explanation:
        "### How It Works\nWhenever an array `int a[5]` appears in most expressions, it decays to `&a[0]` (`int *`). By definition of the C standard, `a[i]` is purely syntactic sugar for `*(a + i)`! If `p` points to `a[0]` at address `0x1000` (with 4-byte `int`), then `p + 1` evaluates to `0x1004`, `p + 2` to `0x1008`, and `*(p + i)` accesses `a[i]`.\n\nC permits forming a pointer **one past the last element** (`int *end = a + 5;`) strictly for comparison (`for (int *p = a; p < end; p++)`), **never** for dereferencing! Subtracting two pointers into the **same** array (`end - a`) yields their element distance as signed `ptrdiff_t` (printed with `%td`). Meanwhile, `void *` holds a typeless address; arithmetic on `void *` is illegal in standard C—you must cast to `unsigned char *` (or `const unsigned char *`) to step byte-by-byte.\n\n### Memory & Safety Notes\n- **One-Past-End Rule:** Computing `arr + n` is legal; computing `arr + n + 1` or `arr - 1` (before index 0) is **Undefined Behavior** even if you never dereference it!\n- **Same-Array Pointer Comparison/Subtraction:** Subtracting or comparing `<` between pointers to two unrelated variables or allocations is Undefined Behavior.\n- **Byte-Level Traversal Uses `unsigned char *`:** Standard C allows inspecting any object's raw bytes through `unsigned char *` without violating strict aliasing rules.\n\n### Common Mistakes & Fixes\n- **Adding Byte Offsets to Typed Pointers:** Writing `(int *)p + sizeof(int)` jumps `4 * 4 = 16` bytes! Add element counts to typed pointers, or cast to `unsigned char *` when adding byte offsets.\n- **Arithmetic on `void *`:** GCC allows `void *` arithmetic as a non-standard extension (`1`-byte step), but `-Wpedantic` flags it. Cast `const unsigned char *bytes = buf;` first.\n- **Dereferencing the `end` Sentinel:** After `while (p < end) { ... p++; }`, `p` equals `end`; dereferencing `*p` reads out-of-bounds memory.",
      concepts: [
        {
          term: "Scaled Pointer Arithmetic (p + i)",
          detail:
            "Adding integer `i` to pointer `T *p` advances the raw address by `i * sizeof(T)` bytes. Consequently, `p[i]` and `*(p + i)` are guaranteed identical by the C standard.",
        },
        {
          term: "Half-Open [begin, end) Sentinel Range",
          detail:
            "C guarantees `arr + N` is a valid non-dereferenceable sentinel pointer, enabling clean `for (const int *p = arr; p < arr + N; ++p)` loops without separate index variables.",
        },
        {
          term: "Pointer Subtraction & ptrdiff_t",
          detail:
            "Subtracting two pointers within the same array (`q - p`) divides the byte difference by `sizeof(T)` and returns a signed `ptrdiff_t` element count (formatted with `%td`).",
        },
        {
          term: "Byte-Level Access via unsigned char *",
          detail:
            "Generic algorithms like `memcpy` cast `void *` arguments to `unsigned char *` so they can step exactly 1 byte at a time portably under strict C17.",
        },
        {
          term: "Pointer Aliasing & restrict (C99+)",
          detail:
            "Marking pointer parameters `restrict` (`void copy_ints(int * restrict dst, const int * restrict src, size_t n)`) promises the compiler ranges do not overlap, unlocking SIMD vectorization.",
        },
      ],
      syntaxBlocks: [
        `// 1. Half-Open [begin, end) Pointer Traversal and ptrdiff_t Distance\n#include <stddef.h>\n#include <stdio.h>\n\nint find_first_negative(const int *begin, const int *end, ptrdiff_t *index_out) {\n    for (const int *p = begin; p < end; ++p) {\n        if (*p < 0) {\n            *index_out = p - begin;\n            return 1;\n        }\n    }\n    return 0;\n}`,
        `// 2. Two-Pointer In-Place Array Reversal Without Indices\n#include <stddef.h>\n\nvoid reverse_ints(int *arr, size_t n) {\n    if (arr == NULL || n < 2) return;\n    int *left = arr;\n    int *right = arr + (n - 1);\n    while (left < right) {\n        int tmp = *left;\n        *left++ = *right;\n        *right-- = tmp;\n    }\n}`,
        `// 3. Portable Byte-Level Hex Dump via const unsigned char *\n#include <stddef.h>\n#include <stdio.h>\n\nvoid hex_dump(const void *data, size_t bytes) {\n    const unsigned char *p = (const unsigned char *)data;\n    for (size_t i = 0; i < bytes; ++i) {\n        printf("%02X ", p[i]);\n    }\n    putchar('\\n');\n}`,
      ],
      examples: `Example 1 — Observing Scaled Pointer Stepping:
int nums[3] = {10, 20, 30};
int *p = nums;
printf("p=%p p+1=%p diff=%td\\n", (void *)p, (void *)(p + 1), (p + 2) - p);
// Output (4-byte int): p=0x...00 p+1=0x...04 diff=2

Example 2 — Finding Negative Element Index via Pointer Subtraction:
int samples[] = {4, 8, -3, 12};
ptrdiff_t idx = -1;
if (find_first_negative(samples, samples + 4, &idx)) {
    printf("First negative at index %td\\n", idx);
}
// Output: First negative at index 2

Example 3 — Inspecting Endianness of a uint32_t in RAM:
uint32_t val = 0x12345678U;
hex_dump(&val, sizeof val);
// Output (little-endian x86_64): 78 56 34 12`,
      practicalDemo:
        "1. Implement `size_t my_strlen(const char *s)` using `const char *p = s; while (*p) p++; return (size_t)(p - s);`.\n2. Implement `void *my_memcpy(void * restrict dst, const void * restrict src, size_t n)` using `unsigned char *`.\n3. Write a two-pointer palindrome checker over `[begin, end)` without any `[]` indexing.\n4. Compile with `-std=c17 -Wall -Wextra -Wpedantic -fsanitize=address,undefined` and verify all assertions pass.",
      realWorldUseCases:
        "Zero-copy network ring buffers, high-speed string/lexing scanners in compilers, custom memory allocators stepping headers via `unsigned char *`, and `libc` `memcpy`/`memchr` implementations.",
      summary:
        "Pointer arithmetic scales automatically by `sizeof(*p)`. Use half-open `[begin, end)` ranges for safe traversal, `ptrdiff_t` for same-array distances, and `unsigned char *` for portable byte-level memory inspection.",
    },

    "Function Pointers and Callbacks": {
      introduction:
        "Because compiled functions reside at concrete addresses in the `.text` code segment, C allows storing a function's address inside a **function pointer**, passing it as an argument to another function (**callback**), or storing multiple function pointers in a lookup table (**dispatch table**).\n\nFunction pointers power C's generic algorithms like `<stdlib.h>` `qsort()` and `bsearch()`, event loops, state machines, and driver interfaces—delivering polymorphism without C++ virtual tables or runtime overhead.",
      explanation:
        "### How It Works\nA function pointer declaration mirrors the target function's signature with `(*name)` parenthesized so `*` binds to the pointer rather than the return type: `int (*op)(int, int);` declares a pointer to a function taking two `int`s and returning `int`. Wrapping complex signatures in a `typedef` (`typedef int (*BinaryOp)(int, int);`) keeps function parameters and arrays of callbacks clean and readable.\n\nWhen you pass a function name like `cmp_asc` to `qsort(arr, n, sizeof *arr, cmp_asc)`, the function name decays automatically to its address. Inside `qsort`, the comparator receives `const void *a, const void *b`—you cast those back to `const Element *` inside your comparator and return `< 0`, `0`, or `> 0`. Notice that subtracting `*a - *b` inside a comparator can **overflow** signed `int` for extreme values (`INT_MIN - 1`), so always write `(*pa > *pb) - (*pa < *pb)`!\n\n### Memory & Safety Notes\n- **Exact Signature Match Is Mandatory:** Calling a function through a pointer cast to a different parameter or return type is **Undefined Behavior** and corrupts stack/register ABI state.\n- **Check Callback Pointers for `NULL`:** Invoking a `NULL` function pointer jumps to address `0x0` and triggers an immediate segmentation fault. Guard with `if (cb != NULL) cb(ctx);`.\n- **Pass `void *user_data` Context:** C callbacks lack closures, so production APIs pair `void (*cb)(int event, void *ctx)` with an opaque context pointer instead of global variables.\n\n### Common Mistakes & Fixes\n- **Missing Parentheses in Declaration:** `int *f(int, int);` declares a function returning `int *`, NOT a function pointer! Always write `int (*f)(int, int);` or use `typedef`.\n- **Integer Subtraction Overflow in `qsort` Comparators:** `return *(const int*)a - *(const int*)b;` overflows when comparing `INT_MIN` and `1`. Use `return (va > vb) - (va < vb);`.\n- **Sorting `char *` Arrays with `strcmp` Directly:** `qsort` passes pointers *to elements* (`const char **`), not `const char *`! Dereference once inside the wrapper comparator before calling `strcmp`.",
      concepts: [
        {
          term: "Function Pointer Syntax & Typedefs",
          detail:
            "Parentheses around `(*fn)` distinguish a function pointer from a function returning a pointer. Defining `typedef void (*EventHandler)(int code, void *ctx);` makes callback parameters and arrays effortless to read.",
        },
        {
          term: "qsort() and bsearch() Generic Comparators",
          detail:
            "C achieves type-agnostic sorting and binary search by passing element size plus a `int (*cmp)(const void *, const void *)` callback. Casting `const void *` safely inside the comparator keeps sorting reusable across any `struct`.",
        },
        {
          term: "Jump / Dispatch Tables",
          detail:
            "An array of function pointers indexed by command ID or enum state replaces sprawling `switch` chains with `O(1)` indirect calls. Adding a new command requires only adding an entry to the table.",
        },
        {
          term: "Opaque Context Pointers (void *ctx)",
          detail:
            "Because C functions cannot capture local variables like lambdas, callback APIs accept a `void *user_data` pointer forwarded to every invocation. This keeps callbacks reentrant and thread-safe without globals.",
        },
        {
          term: "Strict ABI Signature Matching",
          detail:
            "Calling a function pointer whose signature differs from the pointed-to function (even `const` or `void *` vs `int *`) is Undefined Behavior under C17. Always write thin typed wrapper functions instead of casting function pointers.",
        },
      ],
      syntaxBlocks: [
        `// 1. Typedef Callback with Context Pointer and NULL Safety\n#include <stddef.h>\n#include <stdio.h>\n\ntypedef void (*ArrayVisitor)(int value, void *ctx);\n\nvoid for_each_int(const int *arr, size_t n, ArrayVisitor fn, void *ctx) {\n    if (!arr || !fn) return;\n    for (size_t i = 0; i < n; ++i) {\n        fn(arr[i], ctx);\n    }\n}\n\nvoid accumulate_sum(int value, void *ctx) {\n    *(long *)ctx += value;\n}`,
        `// 2. Overflow-Safe qsort() Comparator for Structs\n#include <stdlib.h>\n\ntypedef struct { int id; double score; } Entry;\n\nint cmp_by_score_desc(const void *a, const void *b) {\n    const Entry *ea = (const Entry *)a;\n    const Entry *eb = (const Entry *)b;\n    if (ea->score < eb->score) return 1;\n    if (ea->score > eb->score) return -1;\n    return (ea->id > eb->id) - (ea->id < eb->id);\n}`,
        `// 3. Command Dispatch Table Replacing Long switch Statements\n#include <stdio.h>\n\ntypedef double (*MathOp)(double, double);\ndouble op_add(double a, double b) { return a + b; }\ndouble op_sub(double a, double b) { return a - b; }\ndouble op_mul(double a, double b) { return a * b; }\n\ndouble run_op(size_t code, double x, double y) {\n    static const MathOp table[] = { op_add, op_sub, op_mul };\n    if (code >= sizeof table / sizeof table[0]) return 0.0;\n    return table[code](x, y);\n}`,
      ],
      examples: `Example 1 — Summing an Array via Callback + Context Pointer:
int data[] = {5, 10, 15, 20};
long total = 0;
for_each_int(data, 4, accumulate_sum, &total);
printf("Total=%ld\\n", total);
// Output: Total=50

Example 2 — Sorting Structs with qsort():
Entry list[] = {{102, 88.5}, {101, 95.0}, {103, 95.0}};
qsort(list, 3, sizeof list[0], cmp_by_score_desc);
// Sorted order: id=101 (95.0), id=103 (95.0), id=102 (88.5)

Example 3 — Dispatch Table Execution:
printf("mul=%.1f\\n", run_op(2, 6.0, 7.0));
// Output: mul=42.0`,
      practicalDemo:
        "1. Define `typedef int (*Predicate)(int);` and implement `size_t filter_copy(const int *src, size_t n, int *dst, Predicate pred)`.\n2. Pass `is_even` and `is_positive` predicates to filter a sample array.\n3. Sort an array of `Product` structs by price then name using `qsort()` and a safe comparator.\n4. Build a 3-entry function-pointer menu dispatch table and verify bounds checking before indexing.",
      realWorldUseCases:
        "Linux kernel `struct file_operations` vtables (`read`, `write`, `ioctl` pointers), `libuv`/`libevent` asynchronous I/O callbacks, `qsort`/`bsearch` in `libc`, and signal handlers (`sigaction`).",
      summary:
        "Function pointers enable generic algorithms, callbacks with `void *ctx` state, and fast `O(1)` dispatch tables in C. Always `typedef` pointer signatures, check for `NULL`, and match parameter types strictly.",
    },

    "Memory Leaks, Valgrind and Undefined Behavior": {
      introduction:
        "Unlike managed languages that halt with a clean exception on out-of-bounds access or collect forgotten objects automatically, C gives the programmer full authority over memory—and treats violations as **Undefined Behavior (UB)**. A program containing UB may appear to pass tests on one compiler optimization level while silently corrupting security checks or crashing randomly under `-O2`.\n\nProfessional C engineers never rely on luck: they pair **Valgrind Memcheck** (`valgrind --leak-check=full`), **AddressSanitizer** (`-fsanitize=address`), and **UndefinedBehaviorSanitizer** (`-fsanitize=undefined`) in every test run to expose memory leaks, uninitialized reads, heap overflows, and UB at the exact offending source line.",
      explanation:
        "### How It Works\n**Memory Leaks** occur when heap pointers returned by `malloc`/`calloc`/`realloc` are overwritten or go out of scope without `free()`. Valgrind classifies leaks into *definitely lost* (no pointer remains anywhere—a definite bug) and *still reachable* (global pointer still points at exit). **Use-After-Free (UAF)** and **Double-Free** corrupt allocator freelists when a freed pointer is read, written, or freed again.\n\n**Undefined Behavior** means the C standard imposes **zero requirements** on the compiler when an illegal operation happens: signed integer overflow (`INT_MAX + 1`), null-pointer dereference, uninitialized automatic variable reads, out-of-bounds array access, and strict-aliasing violations (`*(float *)&my_int`). Optimizers actively assume UB *never* occurs—so an overflow check written *after* signed overflow (`if (x + 1 < x)`) can be completely deleted by `-O2`!\n\n### Memory & Safety Notes\n- **Compile Debug/Test Builds with `-g -O1 -fsanitize=address,undefined`:** ASan catches heap/stack out-of-bounds, UAF, double-free, and leaks (LSan); UBSan catches signed overflow, shift UB, division by zero, and misaligned loads.\n- **Run Valgrind Without ASan:** Valgrind instruments machine binaries dynamically and conflicts with ASan—compile a clean `-g -O0` binary when running `valgrind --leak-check=full --track-origins=yes ./app`.\n- **Use `memcpy` Instead of Pointer Type-Punning:** Never cast `uint32_t *` to `float *` (strict aliasing violation). Copy bytes into the target type with `memcpy(&f, &u32, sizeof f)`—modern compilers optimize it to zero instructions.\n\n### Common Mistakes & Fixes\n- **Testing Signed Overflow After It Happened:** `if (a + b < a)` is UB and stripped under `-O2`. Check preconditions *before* adding: `if (b > 0 && a > INT_MAX - b)`.\n- **Returning Pointer to Local Stack Array:** `char buf[32]; return buf;` leaves a dangling pointer. Allocate on the heap (`malloc`) or have the caller pass an output buffer.\n- **Testing Only Without Sanitizers:** Many UAF and 1-byte off-by-one heap overflows don't crash immediately on small runs—ASan/Valgrind catches the very first illegal byte.",
      concepts: [
        {
          term: "Definitely Lost vs Still Reachable Leaks",
          detail:
            "Valgrind reports 'definitely lost' when every pointer to a heap block has vanished, proving a genuine leak. 'Still reachable' means a global or `main` pointer still holds the address at exit—still worth cleaning up in libraries.",
        },
        {
          term: "AddressSanitizer (ASan) Shadow Memory",
          detail:
            "ASan surrounds every heap and stack allocation with poisoned redzones and tracks freed blocks in quarantine. Any 1-byte overflow or Use-After-Free triggers an instant abort with both allocation and free stack traces.",
        },
        {
          term: "UndefinedBehaviorSanitizer (UBSan)",
          detail:
            "UBSan inserts lightweight runtime checks for signed integer overflow, oversized bit shifts, null dereferences, and misaligned pointers—pinpointing silent optimization hazards before release.",
        },
        {
          term: "Strict Aliasing & Safe Type Punning",
          detail:
            "C forbids accessing an object through an incompatible pointer type (except `char *` / `unsigned char *`). Using `memcpy` to reinterpret bits between `uint32_t` and `float` obeys strict aliasing with zero overhead.",
        },
        {
          term: "Valgrind --track-origins=yes",
          detail:
            "When branching on an uninitialized stack or heap byte, Valgrind normally flags the branch line; adding `--track-origins=yes` traces back to the exact `malloc` or uninitialized declaration that created the garbage byte.",
        },
      ],
      syntaxBlocks: [
        `// 1. Pre-Overflow Safe Arithmetic (Avoiding Signed Integer Overflow UB)\n#include <limits.h>\n#include <stdbool.h>\n\nbool safe_add_int(int a, int b, int *out) {\n    if ((b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b)) {\n        return false; // Prevented signed overflow UB!\n    }\n    *out = a + b;\n    return true;\n}`,
        `// 2. Strict-Aliasing-Safe Bit Reinterpretation with memcpy\n#include <stdint.h>\n#include <string.h>\n\nuint32_t float_bits(float f) {\n    uint32_t bits = 0;\n    static_assert(sizeof bits == sizeof f, "size mismatch");\n    memcpy(&bits, &f, sizeof bits);\n    return bits;\n}`,
        `# 3. Running Sanitizers and Valgrind Memcheck on Test Binaries\ngcc -std=c17 -g -O1 -Wall -Wextra -fsanitize=address,undefined app.c -o app_san\n./app_san\n\ngcc -std=c17 -g -O0 -Wall -Wextra app.c -o app_vg\nvalgrind --leak-check=full --show-leak-kinds=all --track-origins=yes ./app_vg`,
      ],
      examples: `Example 1 — Catching a 1-Byte Off-by-One Heap Overflow with ASan:
char *buf = malloc(5);
// memcpy(buf, "Hello", 6); // Writes '\\0' at buf[5] -> out of bounds!
// ASan Output: ERROR: AddressSanitizer: heap-buffer-overflow WRITE of size 1
free(buf);

Example 2 — Valgrind Detecting Uninitialized Conditional Jump:
int x; // Uninitialized!
// if (x > 0) puts("positive");
// Valgrind Output: Conditional jump or move depends on uninitialised value(s)

Example 3 — Safe Signed Addition Guard:
int res = 0;
printf("ok=%d\\n", safe_add_int(INT_MAX, 1, &res));
// Output: ok=0 (No Undefined Behavior!)`,
      practicalDemo:
        "1. Write a small program intentionally containing one memory leak, one off-by-one array write, and one signed `INT_MAX + 1` addition.\n2. Compile with `-g -O1 -fsanitize=address,undefined` and inspect each diagnostic stack trace.\n3. Fix all three defects using `free()`, bounds checks, and `safe_add_int()`.\n4. Recompile without sanitizers and verify `valgrind --leak-check=full` reports `0 bytes in 0 blocks` leaked.",
      realWorldUseCases:
        "Continuous fuzzing pipelines (OSS-Fuzz) securing OpenSSL, curl, and SQLite; kernel/driver validation; and mission-critical aerospace/medical C codebases enforcing zero-UB compliance.",
      summary:
        "Never trust silent test passes in C—compile test builds with `-fsanitize=address,undefined` and audit heap lifetimes with Valgrind so leaks, uninitialized reads, and Undefined Behavior are caught immediately.",
    },

    "Binary File I/O (fread and fwrite)": {
      introduction:
        "Text files (`fprintf`/`fscanf`) convert numbers into human-readable ASCII characters, wasting space and CPU parsing time while introducing floating-point rounding drift. **Binary File I/O** (`fread` and `fwrite` on `\"rb\"`/`\"wb\"` streams) reads and writes raw in-memory byte representations directly, delivering orders-of-magnitude faster persistence and exact `O(1)` random access via `fseek()` and `ftell()`.\n\nHowever, dumping raw C `struct`s directly to disk carries two critical engineering pitfalls: **struct alignment padding** (which differs across compilers and architectures) and **endianness** (little-endian x86 vs big-endian network formats). Production binary formats write explicit fixed-width fields (`uint32_t`, `int64_t`) cleanly.",
      explanation:
        "### How It Works\nAlways open binary files with the `'b'` flag (`\"rb\"`, `\"wb\"`, `\"ab\"`, `\"r+b\"`)—on Linux `'b'` is ignored, whereas on Windows omitting `'b'` silently corrupts binary streams by translating `0x0A` (`\\n`) into `0x0D 0x0A` (`\\r\\n`) and stopping early on `0x1A` (`Ctrl+Z`)!\n\n`size_t fwrite(const void *ptr, size_t size, size_t count, FILE *fp)` attempts to write `count` items of `size` bytes each and returns the number of **complete items** written (compare against `count`, NOT `0`, and inspect `ferror(fp)`). Likewise, `fread` returns the count of items actually read; when it returns less than `count`, check `feof(fp)` vs `ferror(fp)`.\n\nWith fixed-size records, jumping directly to record index `i` takes `O(1)` time via `fseek(fp, (long)(i * RECORD_BYTES), SEEK_SET);` without scanning preceding records.\n\n### Memory & Safety Notes\n- **Always Use `'b'` Mode (`\"rb\"` / `\"wb\"`):** Prevents Windows CRLF newline translation from corrupting binary integers and floating-point payloads.\n- **Check `fwrite`/`fread` Return Counts & `fclose()`:** Disk-full errors can happen during buffered flush inside `fclose(fp)`—check `if (fclose(fp) != 0)` after writes!\n- **Avoid Writing Pointers or Uninitialized Padding:** Never `fwrite` a struct containing `char *name` (you'd write a meaningless RAM address!) or uninitialized padding bytes (use `memset(&rec, 0, sizeof rec)` or serialize fields explicitly in fixed-width little/big-endian order).\n\n### Common Mistakes & Fixes\n- **Writing `while (!feof(fp))` Loops:** `feof` only becomes true *after* an attempted read fails, causing the last record to process twice! Drive loops directly with `while (fread(&rec, sizeof rec, 1, fp) == 1)`.\n- **Using `sizeof(long)` or `int` in File Headers:** `long` is 4 bytes on Windows and 8 bytes on Linux. Always use `<stdint.h>` (`uint32_t`, `int64_t`) for file schemas.\n- **Forgetting `fflush(fp)` or `fseek` Between Read & Write on `\"r+b\"`:** Standard C requires a positioning call (`fseek`/`rewind`) or `fflush` when switching between reading and writing on an update stream.",
      concepts: [
        {
          term: "Binary Modes (rb, wb, r+b)",
          detail:
            "Opening streams with `'b'` disables OS text-mode newline (`\\n` ↔ `\\r\\n`) and EOF byte translations, guaranteeing bit-for-bit identical bytes on Windows, macOS, and Linux.",
        },
        {
          term: "fread() and fwrite() Item Counts",
          detail:
            "Both functions return the number of complete `size`-byte elements transferred rather than raw byte counts. Always verify `written == count` on writes and drive loops with `while (fread(...) == 1)`.",
        },
        {
          term: "Random Access via fseek() and ftell()",
          detail:
            "`fseek(fp, offset, SEEK_SET | SEEK_CUR | SEEK_END)` repositions the file cursor in `O(1)` time, while `ftell(fp)` reports the current byte offset (or `fseeko`/`ftello` for >2 GiB files).",
        },
        {
          term: "Portable Fixed-Width Serialization",
          detail:
            "Raw `fwrite(&my_struct, ...)` breaks across CPUs with different padding or endianness. Serializing explicit `uint32_t`/`int64_t` values (or writing a magic header + version tag) makes binary files portable across platforms.",
        },
        {
          term: "Zeroing Struct Padding Before Disk Write",
          detail:
            "If you serialize a plain-old-data struct on a single architecture, initializing with `memset(&rec, 0, sizeof rec)` prevents leaking random stack memory inside alignment padding bytes onto disk.",
        },
      ],
      syntaxBlocks: [
        `// 1. Writing and Reading Fixed Records Safely with fread / fwrite\n#include <stdint.h>\n#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n    uint32_t id;\n    double balance;\n    char label[24];\n} AccountRec;\n\nint save_records(const char *path, const AccountRec *recs, size_t n) {\n    FILE *fp = fopen(path, "wb");\n    if (!fp) return 0;\n    size_t written = fwrite(recs, sizeof *recs, n, fp);\n    int closed = fclose(fp);\n    return (written == n) && (closed == 0);\n}`,
        `// 2. Correct Loop Pattern (Never while (!feof(fp))!) and Random-Access Update\n#include <stdio.h>\n\nvoid print_all_accounts(const char *path) {\n    FILE *fp = fopen(path, "rb");\n    if (!fp) { perror("fopen"); return; }\n    AccountRec rec;\n    while (fread(&rec, sizeof rec, 1, fp) == 1) {\n        printf("ID=%u Bal=%.2f Label=%s\\n", rec.id, rec.balance, rec.label);\n    }\n    fclose(fp);\n}\n\nint update_balance_at(const char *path, long index, double new_bal) {\n    FILE *fp = fopen(path, "r+b");\n    if (!fp) return 0;\n    AccountRec rec;\n    if (fseek(fp, index * (long)sizeof rec, SEEK_SET) != 0 ||\n        fread(&rec, sizeof rec, 1, fp) != 1) { fclose(fp); return 0; }\n    rec.balance = new_bal;\n    fseek(fp, index * (long)sizeof rec, SEEK_SET);\n    size_t ok = fwrite(&rec, sizeof rec, 1, fp);\n    return (ok == 1) && (fclose(fp) == 0);\n}`,
        `// 3. Portable Endian-Independent uint32_t Serialization Helper\n#include <stdint.h>\n#include <stdio.h>\n\nint write_u32_le(FILE *fp, uint32_t v) {\n    uint8_t b[4] = {\n        (uint8_t)(v & 0xFFU),\n        (uint8_t)((v >> 8) & 0xFFU),\n        (uint8_t)((v >> 16) & 0xFFU),\n        (uint8_t)((v >> 24) & 0xFFU)\n    };\n    return fwrite(b, 1, 4, fp) == 4;\n}`,
      ],
      examples: `Example 1 — Writing Zero-Padded Structs and Verifying Count:
AccountRec rows[2];
memset(rows, 0, sizeof rows); // Zeroes alignment padding & unused label bytes!
rows[0] = (AccountRec){ .id = 101, .balance = 1250.50, .label = "Checking" };
rows[1] = (AccountRec){ .id = 102, .balance = 9800.00, .label = "Savings" };
printf("saved=%d\\n", save_records("ledger.bin", rows, 2));
// Output: saved=1

Example 2 — O(1) Random-Access Update on Record #1:
update_balance_at("ledger.bin", 1, 10250.75);
print_all_accounts("ledger.bin");
// Output:
// ID=101 Bal=1250.50 Label=Checking
// ID=102 Bal=10250.75 Label=Savings

Example 3 — Checking Binary File Size via fseek/ftell:
FILE *fp = fopen("ledger.bin", "rb");
fseek(fp, 0, SEEK_END);
printf("bytes=%ld records=%ld\\n", ftell(fp), ftell(fp) / (long)sizeof(AccountRec));
fclose(fp);
// Output: bytes=80 records=2 (exact multiple of sizeof(AccountRec))`,
      practicalDemo:
        "1. Define a `SensorSample` struct with `uint32_t timestamp`, `int16_t temp_c10`, and `char tag[16]`, zeroing instances with `memset` before writing.\n2. Write 5 records to `samples.bin` using `fopen(..., \"wb\")` and `fwrite`, checking both `fwrite` and `fclose` return values.\n3. Open with `\"r+b\"`, seek directly to record index 2 via `fseek`, update `temp_c10`, and rewrite only that record.\n4. Read back all records with `while (fread(...) == 1)` and confirm zero Valgrind/ASan leaks.",
      realWorldUseCases:
        "SQLite B-tree database page files, PNG/WAV/ELF binary headers, game save files, embedded black-box telemetry logs, and high-frequency market tick archives.",
      summary:
        "Use `\"rb\"`/`\"wb\"`/`\"r+b\"` binary modes with `fread`/`fwrite`, drive read loops from `fread() == 1` instead of `feof()`, zero padding before writes, and leverage `fseek()` for `O(1)` record updates.",
    },
  },

  "C++ Programming": {
    "Namespaces and Header Guards": {
      introduction:
        "Large C++ codebases integrate dozens of internal modules and third-party libraries (Boost, OpenSSL, Vulkan, STL) that inevitably reuse common identifiers like `Buffer`, `Logger`, `sort`, or `Node`. **Namespaces** partition symbols hierarchically to eliminate link-time and compile-time name collisions, while **header guards** ensure multi-file `#include` graphs never redefine classes or enums within the same translation unit.\n\nUnderstanding namespace lookup rules, why `using namespace std;` is dangerous (especially inside headers), and when to use anonymous namespaces for internal linkage separates clean, scalable C++ architecture from fragile single-file scripts.",
      explanation:
        "### How It Works\nC++17 introduced compact **nested namespace syntax** (`namespace vinix::net { ... }`), replacing deeply indented blocks. Callers qualify symbols explicitly (`vinix::net::Socket`) or introduce a short namespace alias (`namespace vnet = vinix::net;`). Inside a `.cpp` implementation file, an **anonymous namespace** (`namespace { void helper() {} }`) gives symbols **internal linkage**—making helpers strictly private to that `.cpp` file (the modern C++ replacement for file-scope `static` functions and classes).\n\nEvery header (`.hpp` / `.h`) must guard against multiple inclusion within a single translation unit. Traditional **`#ifndef VINIX_NET_SOCKET_HPP` / `#define ...` / `#endif`** works identically on every standard C++ compiler, whereas **`#pragma once`** is non-standard yet universally supported by GCC, Clang, and MSVC and avoids macro-name collisions.\n\n### Memory & Safety Notes\n- **NEVER Write `using namespace std;` in a Header File:** Any `.cpp` file including your header silently inherits the entire `std` namespace, causing subtle overload ambiguities (e.g., `std::count`, `std::distance`, `std::data`, `std::byte`) that break unrelated code.\n- **Prefer Explicit `std::` Qualification or Local `using` Declarations:** Even in `.cpp` files, writing `std::vector` and `std::string` keeps intent crystal clear; if needed, scope `using std::cout;` inside a single function.\n- **Keep Headers Self-Contained:** Every `.hpp` should `#include` everything it uses directly (and nothing more, using forward declarations like `class Logger;` for pointers/references) so including it first in any `.cpp` compiles cleanly.\n\n### Common Mistakes & Fixes\n- **Non-Inline Function Definitions in Headers:** Defining a free function body inside a header included by two `.cpp` files causes a linker `multiple definition` error even with header guards! Put declarations in `.hpp` and definitions in `.cpp` (or mark small header helpers `inline`).\n- **Header Guard Macro Collisions:** Generic names like `#ifndef UTILS_H` collide across libraries. Always prefix guards with project and path: `VINIX_CORE_UTILS_HPP`.\n- **Using `static` Instead of Anonymous Namespaces for Types:** You cannot mark a `struct` `static` in C++, whereas `namespace { struct LocalCache {}; }` gives internal linkage to functions, variables, and types alike.",
      concepts: [
        {
          term: "Nested Namespaces (C++17)",
          detail:
            "`namespace org::module::sub { ... }` concisely scopes classes and functions without multi-level indentation, preventing symbol clashes across large teams and third-party SDKs.",
        },
        {
          term: "Anonymous Namespaces (Internal Linkage)",
          detail:
            "Declarations inside `namespace { ... }` in a `.cpp` file are visible only within that translation unit, preventing accidental symbol collisions at link time—even for helper classes and templates.",
        },
        {
          term: "Include Guards (#ifndef) vs #pragma once",
          detail:
            "`#ifndef` macro guards are 100% ISO-standard portable across symlinks and generated builds, while `#pragma once` offers concise boilerplate-free protection supported by all major compilers.",
        },
        {
          term: "Why Header Files Ban using namespace",
          detail:
            "`using namespace std;` leaks hundreds of standard names into every downstream translation unit that includes the header, triggering hard-to-debug overload resolution failures.",
        },
        {
          term: "Inline Variables & Functions in Headers (C++17)",
          detail:
            "Marking header-defined functions or constants `inline` (`inline constexpr int kMaxPort = 65535;`) satisfies the One Definition Rule (ODR) so multiple `.cpp` files can include them without linker errors.",
        },
      ],
      syntaxBlocks: [
        `// 1. Self-Contained Header with Unique Include Guard & C++17 Nested Namespace\n#ifndef VINIX_MATH_STATS_HPP\n#define VINIX_MATH_STATS_HPP\n\n#include <cstddef>\n#include <vector>\n\nnamespace vinix::math {\n    inline constexpr double kDefaultEpsilon = 1e-9;\n    double mean(const std::vector<double>& values);\n} // namespace vinix::math\n\n#endif // VINIX_MATH_STATS_HPP`,
        `// 2. Implementation File (.cpp) with Anonymous Namespace for Private Helpers\n#include <numeric>\n\nnamespace {\n    // Strictly internal to this translation unit (zero linker visibility)\n    bool is_empty(const std::vector<double>& v) { return v.empty(); }\n}\n\nnamespace vinix::math {\n    double mean(const std::vector<double>& values) {\n        if (is_empty(values)) return 0.0;\n        double sum = std::accumulate(values.begin(), values.end(), 0.0);\n        return sum / static_cast<double>(values.size());\n    }\n}`,
        `// 3. Namespace Alias and Scoped Declaration in Caller\n#include <iostream>\n\nint main() {\n    namespace vmath = vinix::math;\n    std::vector<double> scores{85.0, 95.0, 90.0};\n    std::cout << "Mean: " << vmath::mean(scores) << '\\n';\n    return 0;\n}`,
      ],
      examples: `Example 1 — Preventing Name Collisions Across Modules:
namespace graphics { struct Point { int x, y; }; }
namespace physics  { struct Point { double x, y; }; }
graphics::Point pixel{10, 20};
physics::Point body{1.5, 2.5};
// Output: Both types coexist cleanly with zero ambiguity

Example 2 — Resolving Ambiguity Caused by using namespace std:
int count = 5;
// If 'using namespace std;' were active, unqualified 'count' could clash with std::count!
std::cout << "count=" << count << '\\n';
// Output: count=5

Example 3 — Header Guard Protection Across Transitive Includes:
// Both app.cpp and engine.hpp include stats.hpp;
// #ifndef VINIX_MATH_STATS_HPP skips duplicate class/const definitions cleanly.`,
      practicalDemo:
        "1. Create `include/vinix/logger.hpp` guarded with `#ifndef VINIX_LOGGER_HPP` declaring `namespace vinix::log { void info(const char* msg); }`.\n2. Implement `logger.cpp` with an anonymous `namespace { int msg_counter = 0; }` tracking sequence numbers.\n3. Add an `inline constexpr int kLogVersion = 2;` inside the header and include `logger.hpp` from two separate `.cpp` files.\n4. Compile and link both `.cpp` files with `g++ -std=c++17 -Wall -Wextra -Wpedantic` confirming zero ODR linker errors.",
      realWorldUseCases:
        "Large enterprise libraries (`absl::`, `llvm::`, `boost::`, `std::chrono`), game engines separating `engine::render` and `engine::audio`, and clean CMake SDK header trees.",
      summary:
        "Guard every header with unique `#ifndef` macros (or `#pragma once`), organize APIs into nested `namespace a::b` blocks, hide `.cpp` helpers in anonymous namespaces, and never place `using namespace` directives in headers.",
    },

    "References, const Correctness and constexpr": {
      introduction:
        "C++ replaces many error-prone raw pointer patterns from C with **references** (`T&` and `const T&`), enforces immutability contracts across APIs via **const correctness**, and shifts pure computations from runtime to compile time using **`constexpr`**.\n\nTogether, these three features form the backbone of zero-overhead C++ design: references eliminate null-check boilerplate and accidental rebinding, `const` catches unintended state mutations at compile time, and `constexpr` eliminates runtime initialization overhead altogether.",
      explanation:
        "### How It Works\nAn lvalue reference (`int& ref = x;`) is a permanent **alias** to an existing object—it cannot be `null`, must be initialized at declaration, and can never be rebound to another variable. Passing heavy objects like `std::vector` or `std::string` by **`const T&`** avoids copying heap buffers while forbidding the callee from modifying the caller's object. Note an important C++ superpower: a `const T&` (unlike non-const `T&`) can bind to **temporaries / rvalues** (`print_name(\"VINIX\");`), extending the temporary's lifetime to the reference scope.\n\nWith pointers, `const` position matters: `const int* p` means pointer to constant `int` (cannot mutate `*p`), whereas `int* const p` means constant pointer to mutable `int` (cannot reseat `p`). Meanwhile, **`constexpr`** evaluates functions and variables at compile time whenever given constant arguments, while still remaining callable at runtime if passed runtime inputs (unlike `const`, which only promises runtime immutability).\n\n### Memory & Safety Notes\n- **Never Return a Reference to a Local Variable:** `const int& bad() { int x = 5; return x; }` creates a **dangling reference**—instant Undefined Behavior when the caller reads it!\n- **Pass Small Trivial Types by Value:** Pass `int`, `double`, `std::string_view`, and iterators by value (`int x`), and pass larger or heap-owning types (`std::string`, `std::vector`) by `const T&`.\n- **Const Member Functions Enable `const T&` Callers:** Any getter or query method on a class must carry trailing `const` (`int size() const`), otherwise callers holding `const MyType&` cannot invoke it.\n\n### Common Mistakes & Fixes\n- **Trying to Bind Non-Const `T&` to a Literal or Temporary:** `void log(std::string& s); log(\"hi\");` fails to compile! Change parameter to `const std::string&` (or `std::string_view`).\n- **Confusing `const` with `constexpr`:** `const int n = runtime_val;` is initialized at runtime and cannot size a `std::array<int, n>`; array sizes and template arguments require `constexpr`.\n- **Overusing `const_cast`:** Casting away `const` on an object that was originally declared `const` and mutating it is Undefined Behavior.",
      concepts: [
        {
          term: "Lvalue References (T& vs const T&)",
          detail:
            "A reference is a non-null, non-reseatable alias to an existing object. Use `T&` only when a function intentionally mutates the caller's argument, and `const T&` for read-only borrowing of non-trivial objects.",
        },
        {
          term: "Reading Pointer const Right-to-Left",
          detail:
            "Reading declarations right-to-left clarifies `const` placement: `const int* p` is a pointer to a constant `int`; `int* const p` is a constant pointer to a mutable `int`; `const int* const p` locks both.",
        },
        {
          term: "Const Member Functions",
          detail:
            "Appending `const` to a class method (`double balance() const`) converts the implicit `this` pointer to `const T*`, letting the compiler enforce logical immutability on read-only queries.",
        },
        {
          term: "Compile-Time constexpr Evaluation",
          detail:
            "Marking variables and pure functions `constexpr` lets the compiler compute lookup tables, checksums, and array bounds at compile time, enabling `static_assert` verification and zero startup cost.",
        },
        {
          term: "Dangling Reference Hazard",
          detail:
            "Returning a reference (`T&` or `const T&`) to a stack-local variable or temporary destroys the referenced object when the function exits, leaving an undetectable dangling alias.",
        },
      ],
      syntaxBlocks: [
        `// 1. Pass-by-const-Reference vs Mutating Reference Out-Param\n#include <iostream>\n#include <string>\n\nvoid append_tag(std::string& target, const std::string& tag) {\n    target += " [" + tag + "]";\n}\n\nint main() {\n    std::string title = "Kernel";\n    append_tag(title, "LTS"); // Temporary std::string binds to const std::string&\n    std::cout << title << '\\n';\n    return 0;\n}`,
        `// 2. Const Correctness on Pointers and Class Methods\nclass Meter {\n    int reading_ = 0;\npublic:\n    void set(int v) { reading_ = v; }\n    int get() const { return reading_; } // Callable on const Meter&\n};\n\nvoid inspect(const Meter& m, const int* ptr) {\n    // m.set(10); // Compile ERROR: m is const\n    std::cout << m.get() << " / " << (ptr ? *ptr : 0) << '\\n';\n}`,
        `// 3. Compile-Time constexpr Function + static_assert\n#include <array>\n\nconstexpr int factorial(int n) {\n    return (n <= 1) ? 1 : (n * factorial(n - 1));\n}\n\nstatic_assert(factorial(5) == 120, "Compile-time math check");\nstd::array<int, factorial(4)> lookup_table{}; // 24-element array sized at compile time`,
      ],
      examples: `Example 1 — Compile-Time vs Runtime constexpr Execution:
constexpr int c_val = factorial(6); // Computed at compile time -> 720
int runtime_n = 4;
int r_val = factorial(runtime_n);   // Also works at runtime -> 24
// Output: 720 and 24

Example 2 — Right-to-Left Pointer Const Rules:
int a = 10, b = 20;
const int* p_data = &a;  // *p_data = 99; (ERROR) | p_data = &b; (OK)
int* const p_addr = &a;  // *p_addr = 99; (OK)    | p_addr = &b; (ERROR)
// Output: a becomes 99, p_data points to b (20)

Example 3 — Preventing Dangling Reference Return:
// const std::string& broken() { std::string s = "tmp"; return s; } // UB!
std::string safe_make() { std::string s = "tmp"; return s; } // Safe RVO move/elision`,
      practicalDemo:
        "1. Write `constexpr double deg_to_rad(double deg)` and verify `deg_to_rad(180.0)` with `static_assert`.\n2. Create a `Config` class with `const` getter methods and test passing `const Config&` into a printer function.\n3. Demonstrate a compile error when calling a non-`const` setter on `const Config&`, then inspect the compiler message.\n4. Enable `-Wall -Wextra -Wreturn-local-addr` and confirm zero warnings.",
      realWorldUseCases:
        "Compile-time CRC32/SHA lookup tables (`constexpr`), high-frequency trading math pipelines, STL algorithm predicates taking `const T&`, and thread-safe read-only API contracts.",
      summary:
        "Default to `const T&` for non-trivial read-only parameters, mark every non-mutating class method `const`, never return references to stack locals, and push pure calculations to compile time with `constexpr`.",
    },

    "Strings, string_view and Range-Based Loops": {
      introduction:
        "Text processing in legacy C++ often triggered hidden heap allocations every time a string literal (`\"GET /api\"`) or substring (`s.substr(0, 3)`) crossed a function boundary. Modern C++17 solves this cleanly with **`std::string_view`**—a tiny, non-owning `(const char*, size_t)` slice that inspects `std::string`, string literals, and `char[]` buffers with **zero allocations**.\n\nPairing `std::string` and `std::string_view` with **range-based `for` loops** (`for (const auto& item : container)`) eliminates manual index/iterator boilerplate while preventing off-by-one bugs.",
      explanation:
        "### How It Works\n`std::string` owns a dynamically sized character buffer (plus **Small String Optimization (SSO)**, storing short strings ≤15–22 bytes directly inside the object without hitting the heap). However, passing `const std::string&` to a function still forces callers holding a raw `\"literal\"` or `char[]` to construct a temporary `std::string`.\n\n`std::string_view` stores only a pointer and length (16 bytes on 64-bit), passes cheaply **by value**, and makes `.substr(pos, len)` an `O(1)` pointer-offset adjustment! Meanwhile, range-based `for (decl : range)` expands cleanly over any container with `begin()`/`end()`: use `const auto&` for read-only traversal, `auto&` for in-place mutation, and `auto` only for small scalars or intentional copies.\n\n### Memory & Safety Notes\n- **`string_view` Is Non-Owning (Dangling Lifetime Trap!):** Never store a `std::string_view` pointing into a temporary `std::string` or destroyed local string! Example: `std::string_view sv = std::string(\"abc\") + \"def\";` dangles immediately on the semicolon!\n- **`string_view` Is NOT Guaranteed Null-Terminated:** Never pass `sv.data()` to C APIs like `printf(\"%s\", ...)` or `fopen()` expecting a `'\\0'` sentinel—a `.substr()` view has no null byte at `sv.data()[sv.size()]`.\n- **Do Not Mutate Container Size Inside Range-Based `for`:** Calling `vec.push_back()` or `vec.erase()` inside `for (const auto& x : vec)` invalidates iterators and causes Undefined Behavior!\n\n### Common Mistakes & Fixes\n- **Passing `const std::string_view&` Instead of `std::string_view`:** `string_view` is only two machine words; pass it **by value** (`void parse(std::string_view sv)`) for optimal register passing.\n- **Writing `for (auto s : strings)` When Reading:** Copies every `std::string` on every iteration! Always write `for (const auto& s : strings)`.\n- **Assuming `std::string::find` Returns `-1`:** `.find()` returns `std::string::npos` (`size_t` max), not `-1`. Always check `if (pos != std::string::npos)`.",
      concepts: [
        {
          term: "Small String Optimization (SSO)",
          detail:
            "Modern `std::string` implementations embed a ~15-to-22-byte inline buffer inside the `std::string` object itself, avoiding heap `malloc` completely for short identifiers and tokens.",
        },
        {
          term: "Non-Owning std::string_view (C++17)",
          detail:
            "`std::string_view` borrows an existing character span `(data, size)` with zero copies, making `sv.substr()` `O(1)`. Because it does not own memory, the underlying string must outlive the view.",
        },
        {
          term: "Dangling View & Missing Null Terminator",
          detail:
            "Returning a `string_view` to a local `std::string` produces a dangling pointer, and sliced `string_view`s lack a trailing `'\\0'`. Convert back to `std::string` when ownership or C-API compatibility is needed.",
        },
        {
          term: "Range-Based for Qualifiers",
          detail:
            "Use `for (const auto& x : c)` to read without copying, `for (auto& x : c)` to modify elements in place, and `for (auto x : c)` only for tiny primitives (`int`, `char`, `string_view`).",
        },
        {
          term: "Iterator Invalidation During Iteration",
          detail:
            "Range-based `for` caches `begin()` and `end()` before the loop starts. Inserting or erasing elements mid-loop invalidates those iterators—use erase-remove or index/iterator loops when mutating container structure.",
        },
      ],
      syntaxBlocks: [
        `// 1. Zero-Allocation Parsing with std::string_view (Pass by Value!)\n#include <iostream>\n#include <string>\n#include <string_view>\n\nvoid split_header(std::string_view line) {\n    auto colon = line.find(':');\n    if (colon == std::string_view::npos) return;\n    std::string_view key = line.substr(0, colon);\n    std::string_view val = line.substr(colon + 1);\n    std::cout << key << " => " << val << '\\n';\n}`,
        `// 2. Range-Based for: Read-Only const auto& vs Mutating auto&\n#include <cctype>\n#include <string>\n#include <vector>\n\nvoid uppercase_all(std::vector<std::string>& words) {\n    for (std::string& w : words) {\n        for (char& ch : w) {\n            ch = static_cast<char>(std::toupper(static_cast<unsigned char>(ch)));\n        }\n    }\n}`,
        `// 3. Lifetime Safety: Owning Return vs Borrowed Parameter\nstd::string build_greeting(std::string_view name) {\n    std::string out = "Welcome, ";\n    out.append(name);\n    return out; // Return owning std::string, NEVER std::string_view to local!\n}`,
      ],
      examples: `Example 1 — Zero-Copy Header Parsing from Both Literals and std::string:
split_header("Content-Type:application/json");
std::string hdr = "Authorization:Bearer_Token";
split_header(hdr);
// Output:
// Content-Type => application/json
// Authorization => Bearer_Token

Example 2 — Mutating Elements In-Place with Range-Based for:
std::vector<std::string> tags{"cpp", "systems"};
uppercase_all(tags);
for (const auto& t : tags) std::cout << t << ' ';
// Output: CPP SYSTEMS 

Example 3 — Dangling string_view Hazard Caught by ASan:
// std::string_view bad = std::string("hello") + " world"; // Temporary dies immediately!
std::string good = std::string("hello") + " world";
std::string_view ok = good; // Safe while 'good' stays alive`,
      practicalDemo:
        "1. Write a `count_tokens(std::string_view csv)` function splitting on `','` using `.find(',')` and `.remove_prefix()` without creating any temporary `std::string`.\n2. Store parsed tokens into `std::vector<std::string>` and print them using `for (const auto& tok : tokens)`.\n3. Write a second range loop `for (auto& tok : tokens)` normalizing whitespace or case.\n4. Compile with `-std=c++17 -fsanitize=address` and verify zero dangling-view or leak reports.",
      realWorldUseCases:
        "HTTP/JSON parsers (RapidJSON, nlohmann, Boost.Beast), compiler lexers slicing source buffers, log processors, and high-throughput telemetry tokenizers.",
      summary:
        "Accept read-only text parameters as `std::string_view` by value for zero-copy slicing, return owning `std::string` to avoid dangling views, and traverse containers cleanly with `const auto&` or `auto&` range-based loops.",
    },

    "Lambdas and Auto Type Deduction": {
      introduction:
        "Modern C++ relies heavily on short, inline behavior passed directly to algorithms (`std::sort`, `std::find_if`, `std::thread`). **Lambda expressions** let you write unnamed function objects right at the call site while capturing surrounding local variables cleanly—and unlike function pointers, compilers routinely inline lambdas completely for zero call overhead.\n\nAt the same time, **`auto` type deduction** removes verbose iterator and lambda types while ensuring variables are always initialized. However, `auto` strips references and `const` by default—making `auto` vs `const auto&` a crucial distinction.",
      explanation:
        "### How It Works\nA lambda `[capture](params) -> ret { body }` synthesizes a unique unnamed functor class (`closure type`) whose `operator()` holds the body and whose data members store captured variables:\n- **`[]`**: Captures nothing (convertible to a plain C function pointer!).\n- **`[x, &y]`**: Captures `x` **by value** (copied at lambda creation, `const` inside body unless marked `mutable`) and `y` **by reference**.\n- **`[=]` / `[&]`**: Default capture all used locals by value or reference (prefer explicit lists `[x, &y]` in production so dangling captures are obvious!).\n- **Generic Lambdas (`[](const auto& a, const auto& b)`):** C++14+ turns `auto` parameters into a templated `operator()`, working across any type.\n\nFor variable deduction, **`auto`** follows template deduction rules: `auto x = vec[0];` **strips `&` and `const`** (making a copy!), whereas **`const auto& x = vec[0];`** binds by const reference without copying, and **`auto& x = vec[0];`** binds mutably.\n\n### Memory & Safety Notes\n- **Dangling Reference Capture (`[&]`):** Returning or storing a lambda that captures a local variable by `[&]` (for example into `std::thread` or a callback registry) causes **Undefined Behavior** once the enclosing function returns! Capture by value (`[=]`, `[x]`) or `std::move` (`[p = std::move(ptr)]`) for escaping lambdas.\n- **`[=]` Inside Member Functions Captures `this` by Pointer:** In C++17, `[=]` captures `this` as a raw pointer, NOT `*this` by value! If the object dies before the lambda runs, `[=]` still dangles—use `[*this]` (C++17) to copy the object safely.\n- **Prefer Explicit Captures:** Writing `[&]` everywhere obscures lifetime dependencies; list `[&total, threshold]` explicitly.\n\n### Common Mistakes & Fixes\n- **Accidental Deep Copy with `auto`:** `for (auto row : matrix)` copies every vector row! Write `for (const auto& row : matrix)`.\n- **Mutating Value-Captured Variable Without `mutable`:** Value captures are `const` inside `operator()`; add `mutable` (`[count]() mutable { return ++count; }`) if the lambda owns internal state.\n- **Storing Lambdas with `std::function` Unnecessarily:** Each lambda has a unique type—prefer `auto fn = ...;` or template parameters over `std::function` in hot loops to avoid heap allocation and virtual-call overhead.",
      concepts: [
        {
          term: "Lambda Closure Anatomy",
          detail:
            "Every lambda compiles to a lightweight anonymous struct storing captured variables as fields and the body as `operator()`. Captures occur when the lambda object is constructed, not when it is called.",
        },
        {
          term: "Value vs Reference & Init Captures",
          detail:
            "`[x]` snapshots `x` at creation; `[&x]` aliases `x` and requires `x` to outlive every call. C++14 init-captures (`[buf = std::move(data)]`) move non-copyable objects like `std::unique_ptr` directly into the lambda.",
        },
        {
          term: "Generic Lambdas (auto Parameters)",
          detail:
            "Using `auto` in a lambda parameter list (`[](const auto& a, const auto& b)`) generates a member template `operator()`, allowing one comparator or visitor to work across heterogeneous container types.",
        },
        {
          term: "auto vs const auto& Deduction Rules",
          detail:
            "Plain `auto` decays arrays/references and copies values (`auto v = map_it->second;` copies!), while `const auto&` preserves reference semantics with zero copy overhead and `decltype(auto)` preserves exact return types.",
        },
        {
          term: "Dangling Reference Captures",
          detail:
            "Capturing locals via `[&]` in async tasks, timers, or returned callbacks leaves invalid stack pointers after the function returns. Always capture escaping state by value or `std::shared_ptr`.",
        },
      ],
      syntaxBlocks: [
        `// 1. Explicit Captures with STL Algorithms & Init-Capture Move\n#include <algorithm>\n#include <iostream>\n#include <memory>\n#include <vector>\n\nint main() {\n    std::vector<int> nums{12, 4, 19, 7, 25};\n    int threshold = 10;\n    int matches = 0;\n\n    auto above = [threshold, &matches](int v) {\n        if (v > threshold) { ++matches; return true; }\n        return false;\n    };\n    auto count = std::count_if(nums.begin(), nums.end(), above);\n    std::cout << "count=" << count << " matches=" << matches << '\\n';\n    return 0;\n}`,
        `// 2. Generic Lambda & mutable Stateful Counter\n#include <iostream>\n#include <string>\n\nauto make_id_gen(int start) {\n    return [next = start]() mutable { return next++; }; // Escapes safely by value!\n}\n\nauto print_pair = [](const auto& key, const auto& val) {\n    std::cout << key << " -> " << val << '\\n';\n};`,
        `// 3. auto vs const auto& vs auto& Deduction\n#include <vector>\n\nvoid process(std::vector<std::string>& items) {\n    auto copy_first = items[0];        // std::string (COPY!)\n    const auto& view_first = items[0]; // const std::string& (zero copy)\n    auto& mut_first = items[0];        // std::string& (mutates items[0])\n    mut_first += "!";\n    (void)copy_first;\n    (void)view_first;\n}`,
      ],
      examples: `Example 1 — Custom Descending Sort with Inline Lambda:
std::vector<int> scores{40, 95, 72, 88};
std::sort(scores.begin(), scores.end(), [](int a, int b) { return a > b; });
// Output order: 95 88 72 40

Example 2 — Stateful Generator Returning Safe Escaping Lambda:
auto gen = make_id_gen(100);
std::cout << gen() << ' ' << gen() << ' ' << gen() << '\\n';
// Output: 100 101 102

Example 3 — Generic Lambda Printing Mixed Types:
print_pair("Port", 8080);
print_pair(42, "Answer");
// Output:
// Port -> 8080
// 42 -> Answer`,
      practicalDemo:
        "1. Sort a `std::vector<std::pair<std::string, int>>` by descending score then alphabetical name using an inline lambda.\n2. Write a factory `make_threshold_filter(int min_val)` returning a value-capturing lambda.\n3. Write a `mutable` lambda counting how many times a predicate was invoked.\n4. Inspect `const auto&` vs `auto` in a range loop over `std::vector<std::string>` using `-Wall -Wextra`.",
      realWorldUseCases:
        "Custom `std::sort`/`std::lower_bound` comparators, thread-pool task closures (`[ptr = std::move(job)]`), GUI/Qt signal-slot callbacks, and scope-exit RAII cleanup helpers.",
      summary:
        "Use lambdas with explicit capture lists (`[val, &ref]`) for concise inline callbacks, avoid `[&]` on lambdas that outlive the current scope, and default to `const auto&` when deducing non-trivial objects.",
    },

    "Copy vs Move Semantics (std::move)": {
      introduction:
        "Prior to C++11, returning a large `std::vector` or inserting temporary objects into containers triggered expensive deep copies—allocating new heap memory, copying every element, and immediately freeing the temporary's buffer. **Move semantics** revolutionizes C++ performance by recognizing **rvalues** (expiring temporaries) and *stealing* their internal heap pointers in `O(1)` time.\n\nUnderstanding the difference between lvalues and rvalue references (`T&&`), what `std::move` actually does (it is a compile-time cast, not a runtime move!), and the contract of a moved-from object empowers you to write lightning-fast, leak-free C++.",
      explanation:
        "### How It Works\nEvery expression in C++ has a value category: an **lvalue** has a persistent name and addressable memory (`std::string s;`), whereas an **rvalue** is a temporary or expiring value (`std::string(\"hi\")` or `a + b`). A **move constructor** `Buffer(Buffer&& other) noexcept` binds to rvalues (`&&`), steals `other.data_` and `other.size_`, and resets `other.data_ = nullptr; other.size_ = 0;` so `~Buffer()` on `other` does nothing.\n\n**`std::move(x)` does NOT move anything by itself!** It simply casts lvalue `x` to an rvalue reference (`static_cast<T&&>(x)`), giving overload resolution permission to pick the move constructor or move assignment operator instead of copying. Always mark move constructors and move assignment **`noexcept`**: containers like `std::vector` will fall back to slow copying during reallocation if your move constructor might throw!\n\n### Memory & Safety Notes\n- **Moved-From Objects Must Remain Valid (Destructible & Assignable):** After `auto b = std::move(a);`, `a` is in a *valid but unspecified state*. You may destroy `a` or assign a new value to `a`, but never assume `a`'s old contents without checking/clearing first.\n- **Never `std::move` a `const` Object:** `const std::string s = \"hi\"; auto t = std::move(s);` silently falls back to **copying** because `const T&&` cannot bind to a non-const `T&&` move constructor!\n- **Never `return std::move(local);`:** Returning a local variable by value already triggers **NRVO (Copy Elision)** or automatic implicit move—writing `std::move` on return actively *prevents* copy elision!\n\n### Common Mistakes & Fixes\n- **Forgetting `noexcept` on Move Operations:** Without `noexcept`, `std::vector::push_back` refuses to use your move constructor during buffer growth to preserve the strong exception guarantee.\n- **Using a Moved-From `unique_ptr` or `vector`:** After `sink(std::move(ptr))`, `ptr` is `nullptr`. Treating `std::move` as a magic optimizer without respecting ownership transfer causes null-dereference crashes.\n- **Self-Move Assignment (`x = std::move(x)`):** Guard move assignment with `if (this == &other) return *this;` so you don't free your own buffer before stealing it.",
      concepts: [
        {
          term: "Lvalues vs Rvalue References (T&&)",
          detail:
            "Lvalues represent named, persistent objects, while rvalue references (`T&&`) bind exclusively to temporaries or explicitly moved objects whose internal resources can be safely pilfered.",
        },
        {
          term: "std::move as a Compile-Time Cast",
          detail:
            "`std::move(obj)` emits zero machine instructions—it casts an lvalue to an rvalue reference so the compiler selects the move overload rather than the copy overload.",
        },
        {
          term: "noexcept Move Guarantee for STL",
          detail:
            "`std::vector` checks `std::is_nothrow_move_constructible_v<T>` during capacity growth. Marking move constructor and move assignment `noexcept` unlocks `O(1)` pointer transfers instead of element-by-element copies.",
        },
        {
          term: "Valid-But-Unspecified Moved-From State",
          detail:
            "A moved-from object must leave its destructor safe (e.g., `ptr = nullptr`) and allow reassignment (`a = new_val;`). For `std::unique_ptr`, moved-from state is guaranteed `nullptr`.",
        },
        {
          term: "Copy Elision & NRVO on Return",
          detail:
            "Since C++17, returning a prvalue (`return Buffer(1024);`) constructs directly in the caller's slot with zero copy or move calls. Adding `std::move()` to a `return local;` blocks this optimization.",
        },
      ],
      syntaxBlocks: [
        `// 1. Implementing Copy vs Move Constructor and noexcept Move Assignment\n#include <algorithm>\n#include <cstddef>\n#include <utility>\n\nclass ByteBuffer {\n    std::size_t size_ = 0;\n    unsigned char* data_ = nullptr;\npublic:\n    explicit ByteBuffer(std::size_t n) : size_(n), data_(n ? new unsigned char[n]{} : nullptr) {}\n    ~ByteBuffer() { delete[] data_; }\n\n    ByteBuffer(const ByteBuffer& other) // Deep Copy O(n)\n        : size_(other.size_), data_(other.size_ ? new unsigned char[other.size_] : nullptr) {\n        std::copy(other.data_, other.data_ + size_, data_);\n    }\n    ByteBuffer(ByteBuffer&& other) noexcept // O(1) Move\n        : size_(other.size_), data_(other.data_) {\n        other.size_ = 0;\n        other.data_ = nullptr;\n    }\n    ByteBuffer& operator=(ByteBuffer&& other) noexcept {\n        if (this != &other) {\n            delete[] data_;\n            size_ = other.size_; data_ = other.data_;\n            other.size_ = 0; other.data_ = nullptr;\n        }\n        return *this;\n    }\n};`,
        `// 2. Observing O(1) Vector Reallocation with noexcept Move\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<ByteBuffer> pool;\n    pool.push_back(ByteBuffer(1024)); // Constructed as temporary -> Moved O(1)\n    ByteBuffer local(2048);\n    pool.push_back(std::move(local)); // Explicit ownership transfer\n    std::cout << "pool size=" << pool.size() << '\\n';\n    return 0;\n}`,
        `// 3. Sink Parameter Pattern (Taking by Value + std::move)\n#include <string>\n\nclass User {\n    std::string name_;\npublic:\n    // 1 move for rvalues, 1 copy + 1 move for lvalues—clean and idiomatic\n    explicit User(std::string name) : name_(std::move(name)) {}\n};`,
      ],
      examples: `Example 1 — Stealing Ownership Instead of Copying 1M Elements:
std::vector<int> src(1'000'000, 7);
std::vector<int> dst = std::move(src);
std::cout << "dst=" << dst.size() << " src=" << src.size() << '\\n';
// Output: dst=1000000 src=0 (O(1) pointer swap, zero heap allocation!)

Example 2 — Why const Kills std::move:
const std::string fixed = "Immutable";
std::string copy = std::move(fixed); // Calls COPY constructor!
// fixed still holds "Immutable"

Example 3 — Safe Reuse of Moved-From Variable:
std::string msg = "Draft 1";
std::vector<std::string> log;
log.push_back(std::move(msg));
msg = "Draft 2"; // Perfectly valid to reassign after moving!`,
      practicalDemo:
        "1. Add print statements inside a `TraceBuffer` class's copy constructor, `noexcept` move constructor, and destructor.\n2. Push 4 `TraceBuffer` instances into a `std::vector` and observe move calls during vector capacity growth.\n3. Remove `noexcept` temporarily from the move constructor and observe `std::vector` falling back to deep copies.\n4. Restore `noexcept` and verify zero leaks under `-fsanitize=address`.",
      realWorldUseCases:
        "Zero-copy `std::unique_ptr` ownership pipelines, moving large `std::vector` / `cv::Mat` frames in real-time video pipelines, and lock-free task queues transferring payloads between threads.",
      summary:
        "Move semantics transfers heap ownership in `O(1)` time by pilfering rvalues (`&&`) and nulling out the source. Use `std::move` on non-const lvalues whose contents you no longer need, always mark moves `noexcept`, and leave moved-from objects safely destructible.",
    },

    "Rule of Three, Five and Zero": {
      introduction:
        "Every C++ class has up to five **special member functions** governing its lifecycle: destructor, copy constructor, copy assignment operator, move constructor, and move assignment operator. When a class manually manages a raw resource (a `new[]` buffer, `FILE*`, or OS socket), writing *only* a destructor without controlling copy and move operations creates catastrophic double-free and leak bugs.\n\nThe **Rule of Three**, **Rule of Five**, and **Rule of Zero** provide crystal-clear engineering rules for choosing between manual resource wrappers and clean compositional classes.",
      explanation:
        "### How It Works\n- **Rule of Three (Pre-C++11):** If a class needs a custom **destructor**, **copy constructor**, or **copy assignment operator**, it almost certainly needs all three—because the compiler-generated shallow copy duplicates raw pointers, causing double-free crashes when both copies destruct.\n- **Rule of Five (C++11+):** Adds **move constructor** and **move assignment** so custom resource owners support fast `O(1)` moves—or explicitly marks copy operations `= delete` for unique-ownership handles like `FileHandle`.\n- **Rule of Zero (Modern Ideal):** Business and application classes should **never** manage raw resources directly! Compose them purely out of RAII members (`std::string`, `std::vector`, `std::unique_ptr`) and declare **none** of the 5 special members—the compiler auto-generates optimal copy, move, and cleanup automatically.\n\nNotice a subtle C++ compiler rule: declaring a custom destructor **suppresses** automatic generation of move operations (falling back silently to copies), and declaring a custom move constructor **deletes** copy operations unless explicitly `= default`ed.\n\n### Memory & Safety Notes\n- **Copy-and-Swap Idiom for Exception Safety:** Writing `T& operator=(T rhs) { swap(*this, rhs); return *this; }` implements both copy and move assignment cleanly with the **strong exception guarantee** (if copying `rhs` throws, `*this` remains untouched!).\n- **Polymorphic Base Classes Break Rule of Zero Slightly:** A base class needing `virtual ~Base() = default;` suppresses auto-generated moves! Explicitly write `= default` for copy/move (or `= delete` copies to prevent slicing).\n- **Test Self-Assignment (`a = a;`):** Naive `delete[] ptr_; ptr_ = new ...` corrupts memory on `a = a;`; Copy-and-Swap handles self-assignment automatically.\n\n### Common Mistakes & Fixes\n- **Defining Only `~MyClass()` on a Raw-Pointer Class:** Compiler still generates shallow copy! Copying `MyClass b = a;` causes immediate double-free UB at scope exit.\n- **Forgetting `noexcept` on `swap()` and Move Operations:** Breaks optimal `std::vector` moves.\n- **Writing Boilerplate Destructors in Normal Classes:** Adding `~User() {}` in a class holding only `std::string` disables automatic move semantics for no benefit—delete the empty destructor!",
      concepts: [
        {
          term: "Rule of Three (Copy & Destruction Triad)",
          detail:
            "Whenever a class owns a raw handle requiring custom cleanup in `~T()`, shallow compiler-generated copies share the same raw handle. You must define or `= delete` copy constructor and copy assignment alongside the destructor.",
        },
        {
          term: "Rule of Five (Adding Move Semantics)",
          detail:
            "In modern C++, manual resource-owning classes also specify `T(T&&) noexcept` and `T& operator=(T&&) noexcept` (or `= delete` copies for non-copyable handles) so ownership transfers cleanly without copying.",
        },
        {
          term: "Rule of Zero (Composition Over Manual Ownership)",
          detail:
            "Application classes composed exclusively of RAII types (`std::vector`, `std::string`, `std::unique_ptr`) require zero custom destructors, copy ops, or move ops—eliminating resource bugs altogether.",
        },
        {
          term: "Copy-and-Swap Assignment Idiom",
          detail:
            "Taking the right-hand parameter by value (`MyBuf& operator=(MyBuf rhs)`) delegates copying/moving to the constructor and swaps pointers atomically, guaranteeing self-assignment and strong exception safety.",
        },
        {
          term: "Compiler Suppression of Special Members",
          detail:
            "Defining any custom destructor disables implicit move generation, while defining any move operation implicitly deletes copy operations. Use `= default` explicitly when you still want compiler-generated behavior.",
        },
      ],
      syntaxBlocks: [
        `// 1. Rule of Zero: Application Class Using RAII Members Only (Zero Special Members!)\n#include <memory>\n#include <string>\n#include <vector>\n\nstruct Document {\n    std::string title;\n    std::vector<std::string> paragraphs;\n    // Destructor, move ctor, move assign, copy ctor, copy assign all auto-generated!\n};`,
        `// 2. Rule of Five with Copy-and-Swap Idiom (Custom Heap Array Wrapper)\n#include <algorithm>\n#include <cstddef>\n#include <utility>\n\nclass IntSpan {\n    std::size_t n_ = 0;\n    int* ptr_ = nullptr;\npublic:\n    explicit IntSpan(std::size_t n = 0) : n_(n), ptr_(n ? new int[n]{} : nullptr) {}\n    ~IntSpan() { delete[] ptr_; }\n\n    IntSpan(const IntSpan& o) : n_(o.n_), ptr_(o.n_ ? new int[o.n_] : nullptr) {\n        std::copy(o.ptr_, o.ptr_ + n_, ptr_);\n    }\n    IntSpan(IntSpan&& o) noexcept : n_(o.n_), ptr_(o.ptr_) {\n        o.n_ = 0; o.ptr_ = nullptr;\n    }\n    friend void swap(IntSpan& a, IntSpan& b) noexcept {\n        std::swap(a.n_, b.n_); std::swap(a.ptr_, b.ptr_);\n    }\n    IntSpan& operator=(IntSpan rhs) noexcept { // Handles BOTH copy & move assign!\n        swap(*this, rhs);\n        return *this;\n    }\n};`,
        `// 3. Unique-Ownership RAII Wrapper (Rule of Five with Deleted Copy)\n#include <cstdio>\n\nclass SafeFile {\n    std::FILE* fp_ = nullptr;\npublic:\n    explicit SafeFile(const char* p, const char* m) : fp_(std::fopen(p, m)) {}\n    ~SafeFile() { if (fp_) std::fclose(fp_); }\n    SafeFile(const SafeFile&) = delete;\n    SafeFile& operator=(const SafeFile&) = delete;\n    SafeFile(SafeFile&& o) noexcept : fp_(o.fp_) { o.fp_ = nullptr; }\n    SafeFile& operator=(SafeFile&& o) noexcept {\n        if (this != &o) { if (fp_) std::fclose(fp_); fp_ = o.fp_; o.fp_ = nullptr; }\n        return *this;\n    }\n};`,
      ],
      examples: `Example 1 — Copy-and-Swap Handling Both Copy and Move Assignment:
IntSpan a(5), b(10);
a = b;            // Calls copy constructor for rhs -> swaps -> old a freed!
a = IntSpan(20);  // Calls move constructor for rhs -> swaps -> O(1)!
a = a;            // Self-assignment safe!

Example 2 — Compile-Time Double-Free Prevention in SafeFile:
SafeFile f1("log.txt", "w");
// SafeFile f2 = f1;          // Compile ERROR: copy constructor deleted!
SafeFile f2 = std::move(f1);  // Valid transfer: f1.fp_ becomes nullptr

Example 3 — Rule of Zero Automatic Move:
Document d1{"Report", {"Line 1", "Line 2"}};
Document d2 = std::move(d1); // Moves string & vector in O(1) with zero custom code!`,
      practicalDemo:
        "1. Build a `RuleOfFiveArray` managing a raw `double*` with destructor, copy ctor, `noexcept` move ctor, and Copy-and-Swap `operator=`.\n2. Test self-assignment (`arr = arr;`), deep copy modification independence, and `std::move`.\n3. Refactor the class to hold `std::vector<double>` instead (Rule of Zero) and delete all 5 special member definitions.\n4. Run both versions with `-fsanitize=address` confirming zero leaks or double-frees.",
      realWorldUseCases:
        "Single-responsibility RAII wrappers around C libraries (OpenSSL `SSL*`, SQLite `sqlite3*`, SDL textures) following Rule of Five, while 99% of application domain models follow Rule of Zero.",
      summary:
        "Follow the Rule of Zero by composing classes out of RAII standard types so you write zero manual cleanup code. Whenever you wrap a raw handle directly, follow the Rule of Five (with Copy-and-Swap or `= delete` copies) to prevent leaks and double-frees.",
    },

    "Static Members and Initialization Lists": {
      introduction:
        "Not every piece of data belongs to an individual object instance: a connection pool needs a shared active-connection counter, a factory needs a monotonically increasing ID generator, and a class constant belongs to the type itself. C++ **`static` class members** attach shared state and utility functions to the class rather than individual instances.\n\nEqually crucial is how instance fields come alive inside constructors: **member initializer lists** (`: field_(val)`) construct fields directly in place—and follow strict **declaration-order initialization rules** that trip up even experienced developers.",
      explanation:
        "### How It Works\nInside a class, a `static` data member exists as **one shared variable** across the entire program (`sizeof(MyClass)` does NOT include `static` fields!). Prior to C++17, non-const `static` members required an out-of-line definition inside one `.cpp` file (`int Session::active_count_ = 0;`). **C++17 `inline static`** lets you define and initialize `static` members directly inside the class header (`inline static int active_count_ = 0;`) with zero linker errors. `static` member functions have **no `this` pointer**, so they can be called as `Session::active_count()` without an instance and can only access other `static` members.\n\nIn constructors, the **member initializer list** executes *before* the constructor body `{ ... }`: members are initialized in the exact **order they are declared in the class body**, regardless of the order listed after `:`! C++11 also supports **in-class default member initializers** (`int port_ = 8080;`) and **delegating constructors** (`Server() : Server(8080) {}`).\n\n### Memory & Safety Notes\n- **Declaration Order Trap (`-Wreorder`):** If `int len_; int* buf_;` is written `: buf_(new int[len_]), len_(n)`, `buf_` initializes **first** using uninitialized garbage `len_`! Always match initializer list order to member declaration order and compile with `-Wall` (`-Wreorder`).\n- **Static Initialization Order Fiasco (SIOF):** Non-local `static` objects across different `.cpp` files initialize in an unspecified order before `main()`. Prefer **Meyers' Singleton / function-local `static`** (`static Config& instance() { static Config cfg; return cfg; }`), which is guaranteed thread-safe and initialized on first call since C++11!\n- **Non-Trivial `static` Concurrency:** Modifying a shared `static int counter_` from multiple threads is a data race—use `std::atomic<int>` when counters are shared across threads.\n\n### Common Mistakes & Fixes\n- **Defining Pre-C++17 `static` Members Without `inline`:** Writing `static int count = 0;` fails to compile unless `inline static` or `static constexpr` is used (or initialized out-of-line in a `.cpp`).\n- **Assigning `const` or Reference Members Inside `{}`:** `const int id_;` MUST be initialized in `: id_(id)`, never inside the constructor body.\n- **Calling Member Functions in Initializer List Before Members Exist:** Passing `*this` or an uninitialized field into another field's initializer causes Undefined Behavior.",
      concepts: [
        {
          term: "inline static Data Members (C++17)",
          detail:
            "`inline static` defines a single shared class-wide variable directly inside the header class definition, eliminating the separate `.cpp` storage definition and ODR linker headaches.",
        },
        {
          term: "static Member Functions (No this Pointer)",
          detail:
            "A `static` method operates at the class level (`ClassName::method()`) without an object instance. Because it has no `this` pointer, it cannot access instance fields or be marked `const` or `virtual`.",
        },
        {
          term: "Member Declaration-Order Initialization",
          detail:
            "C++ always constructs base classes first, then non-static data members strictly in top-to-bottom class declaration order—ignoring the order written in the constructor's `: ...` list.",
        },
        {
          term: "Delegating Constructors & Default Member Init",
          detail:
            "In-class defaults (`int retries_ = 3;`) and delegating constructors (`Config() : Config(8080) {}`) eliminate duplicated setup logic across overloaded constructors.",
        },
        {
          term: "Function-Local static (Meyers' Idiom)",
          detail:
            "Placing `static Registry& get() { static Registry r; return r; }` inside a function avoids the Static Initialization Order Fiasco across `.cpp` files and is thread-safe in C++11+.",
        },
      ],
      syntaxBlocks: [
        `// 1. C++17 inline static Counter, Const Init List, and Delegating Constructor\n#include <atomic>\n#include <iostream>\n#include <string>\n\nclass Session {\n    const int id_;          // Declared 1st -> MUST init 1st!\n    std::string user_;      // Declared 2nd\n    int timeout_sec_ = 30;  // In-class default member initializer\n\n    inline static std::atomic<int> next_id_{1};\n    inline static int active_count_ = 0;\npublic:\n    Session(std::string user, int timeout)\n        : id_(next_id_.fetch_add(1)), user_(std::move(user)), timeout_sec_(timeout) {\n        ++active_count_;\n    }\n    explicit Session(std::string user) : Session(std::move(user), 30) {} // Delegating\n    ~Session() { --active_count_; }\n\n    static int active_count() { return active_count_; }\n    int id() const { return id_; }\n};`,
        `// 2. Avoiding Static Initialization Order Fiasco with Function-Local static\n#include <string>\n\nconst std::string& app_banner() {\n    static const std::string kBanner = "VINIX Engine v2.0"; // Thread-safe init on 1st call\n    return kBanner;\n}`,
        `// 3. Classic -Wreorder Bug vs Correct Declaration Order\nstruct FixedOrder {\n    int capacity;       // 1st\n    std::string label;  // 2nd\n    FixedOrder(int cap, std::string lbl)\n        : capacity(cap), label(std::move(lbl)) {} // Matches declaration order!\n};`,
      ],
      examples: `Example 1 — Tracking Live Object Count via inline static:
{
    Session s1("Aarav");
    Session s2("Maya", 60);
    std::cout << "ids=" << s1.id() << "," << s2.id()
              << " active=" << Session::active_count() << '\\n';
}
std::cout << "after=" << Session::active_count() << '\\n';
// Output:
// ids=1,2 active=2
// after=0

Example 2 — Delegating Constructor Preserving Defaults:
Session guest("Guest"); // Uses timeout_sec_ = 30 automatically

Example 3 — Thread-Safe Lazy Singleton Access:
std::cout << app_banner() << '\\n';
// Output: VINIX Engine v2.0`,
      practicalDemo:
        "1. Create a `MetricWidget` class with `inline static int total_created = 0;` and `const int id_` initialized in an initializer list.\n2. Add a delegating constructor forwarding default parameters to the primary constructor.\n3. Deliberately scramble the initializer list order and compile with `-Wall -Wextra` to observe `-Wreorder`, then fix it.\n4. Implement a function-local `static` configuration accessor and verify clean destruction at exit.",
      realWorldUseCases:
        "Object-pool telemetry counters, thread-safe factory ID generators, named-constructor idioms (`Color::from_hex`), and global configuration registries free of initialization-order bugs.",
      summary:
        "Use `inline static` for shared class state, function-local `static` to avoid cross-file initialization order bugs, and member initializer lists matching class declaration order to construct `const` and member fields efficiently.",
    },

    "Virtual Destructors and Abstract Interfaces": {
      introduction:
        "Polymorphism lets a system manipulate diverse concrete types (`DiskLogger`, `ConsoleLogger`, `NetworkLogger`) uniformly through a single base pointer like `std::unique_ptr<ILogger>`. Yet C++'s static type system harbors a notorious memory-leak trap: if a caller deletes a derived object through a `Base*` pointer whose destructor is **non-virtual**, only `~Base()` runs—silently leaking every member owned by `Derived`!\n\nDesigning rock-solid polymorphic hierarchies requires **virtual destructors**, **pure virtual (`= 0`) abstract interfaces**, and explicit **`override` / `final`** specifiers.",
      explanation:
        "### How It Works\nWhen a class declares **`virtual ~Base() = default;`**, deleting a `Base*` pointer dispatches through the object's **vtable** (virtual method table) to invoke `~Derived()` first, followed automatically by `~Base()`. An **abstract interface** is a class containing at least one **pure virtual function** (`virtual void log(std::string_view msg) = 0;`)—it cannot be instantiated directly (`ILogger l;` fails to compile), forcing concrete subclasses to implement every contract method.\n\nAlways mark concrete overrides with **`override`** (`void log(std::string_view msg) override`) so a typo in parameter types or `const`ness triggers an immediate compile error instead of silently creating a brand-new unrelated method! Marking a class or method **`final`** prevents further overriding and enables compiler **devirtualization**.\n\n### Memory & Safety Notes\n- **Rule of Thumb for Base Classes:** Every polymorphic base class MUST have either a **`public virtual` destructor** OR a **`protected` non-virtual destructor** (if deletion via `Base*` is intentionally disallowed).\n- **Never Call Virtual Functions in Constructors or Destructors:** During `Base()`, the `Derived` portion does not exist yet (and during `~Base()`, it is already destroyed!), so virtual dispatch resolves only to `Base`'s own version (or crashes on pure virtual calls).\n- **Prevent Slicing on Abstract/Base Classes:** Because polymorphic bases are held via pointers/references (`unique_ptr<ILogger>`), `= delete` copy constructor/assignment (or make `clone()` virtual) so callers never accidentally slice a derived object.\n\n### Common Mistakes & Fixes\n- **Missing `virtual` on Base Destructor:** `std::unique_ptr<Base> p = std::make_unique<Derived>();` leaks `Derived`'s `std::vector` or `std::string` members at scope exit! Always check with `-Wnon-virtual-dtor` / `-Wall`.\n- **Omitting `override`:** Writing `void draw()` in `Derived` when `Base` had `void draw() const` silently fails to override! Always write `override`.\n- **Passing Polymorphic Base by Value:** `void render(Shape s)` slices off `Circle`'s fields and vptr! Always pass `const Shape&` or `Shape&`.",
      concepts: [
        {
          term: "Virtual Destructor (~Base)",
          detail:
            "Declaring `virtual ~Base() = default;` ensures `delete base_ptr` (and `std::unique_ptr<Base>`) dynamically dispatches to the derived class destructor first, preventing resource leaks.",
        },
        {
          term: "Pure Virtual (= 0) Abstract Interfaces",
          detail:
            "A class with at least one `= 0` method cannot be instantiated directly and serves as a strict behavioral contract. Subclasses must implement all pure virtual methods to become concrete.",
        },
        {
          term: "override and final Specifiers",
          detail:
            "`override` asks the compiler to verify a matching `virtual` base method exists, catching signature/const mismatches at compile time. `final` locks down further inheritance and helps optimizers devirtualize calls.",
        },
        {
          term: "Virtual Calls Inside Constructors/Destructors",
          detail:
            "While constructing or destroying `Base`, the object's dynamic type is strictly `Base`—never `Derived`. Never invoke virtual hooks from constructors or destructors.",
        },
        {
          term: "Non-Copyable Interface Pattern",
          detail:
            "Polymorphic interfaces should delete copy operations (`Base(const Base&) = delete;`) while providing `virtual ~Base() = default;` so object slicing is impossible at compile time.",
        },
      ],
      syntaxBlocks: [
        `// 1. Clean C++ Abstract Interface with Virtual Destructor and Non-Copyable Guards\n#include <memory>\n#include <string_view>\n\nclass IStorage {\npublic:\n    IStorage() = default;\n    virtual ~IStorage() = default; // Essential for unique_ptr<IStorage> cleanup!\n    IStorage(const IStorage&) = delete;\n    IStorage& operator=(const IStorage&) = delete;\n\n    virtual bool write(std::string_view key, std::string_view val) = 0;\n    virtual void flush() const = 0;\n};`,
        `// 2. Concrete Implementation Using override and final\n#include <iostream>\n#include <string>\n#include <unordered_map>\n\nclass MemoryStorage final : public IStorage {\n    std::unordered_map<std::string, std::string> kv_;\npublic:\n    bool write(std::string_view key, std::string_view val) override {\n        kv_[std::string(key)] = std::string(val);\n        return true;\n    }\n    void flush() const override {\n        std::cout << "MemoryStorage entries=" << kv_.size() << '\\n';\n    }\n};`,
        `// 3. Polymorphic Factory Returning std::unique_ptr<IStorage>\nstd::unique_ptr<IStorage> create_storage() {\n    return std::make_unique<MemoryStorage>();\n}\n\nint main() {\n    auto store = create_storage();\n    store->write("theme", "dark");\n    store->flush();\n    return 0; // Calls ~MemoryStorage() then ~IStorage() safely!\n}`,
      ],
      examples: `Example 1 — Polymorphic Destruction Verified via ASan:
std::unique_ptr<IStorage> s = std::make_unique<MemoryStorage>();
s->write("user", "alice");
s->flush();
// Output: MemoryStorage entries=1
// On scope exit: ~MemoryStorage frees unordered_map completely (0 bytes leaked)

Example 2 — Catching Signature Drift with override:
struct Base { virtual void run(int x) const = 0; virtual ~Base() = default; };
struct Sub : Base {
    // void run(int x) override {} // Compile ERROR: missing 'const'!
    void run(int x) const override { (void)x; } // Exact match!
};

Example 3 — Blocking Instantiation & Slicing at Compile Time:
// IStorage raw;         // Compile ERROR: abstract class cannot be instantiated
// IStorage copy(*s);    // Compile ERROR: copy constructor deleted`,
      practicalDemo:
        "1. Define an abstract `ISerializer` interface with `virtual ~ISerializer() = default;`, deleted copy ops, and `virtual std::string serialize(int id, double amt) const = 0;`.\n2. Implement `JsonSerializer` and `CsvSerializer` marked `override` (and `final` on one).\n3. Store both in `std::vector<std::unique_ptr<ISerializer>>` and iterate with `const auto&`.\n4. Compile with `-Wall -Wextra -Wnon-virtual-dtor -fsanitize=address` and verify zero leaks.",
      realWorldUseCases:
        "Plugin architectures (audio/video codecs, graphics backends wrapping Vulkan/DX12), dependency-injected mock services in unit tests (`GoogleTest`/`GoogleMock`), and device driver abstractions.",
      summary:
        "Give every polymorphic base class a `virtual` destructor, delete copy operations to prevent slicing, define clean `= 0` abstract interfaces, and annotate every subclass implementation with `override`.",
    },

    "Sequential Containers (vector, deque and list)": {
      introduction:
        "Choosing the right sequential STL container can easily swing throughput by 10x–100x due to modern CPU cache hierarchies. **`std::vector`**, **`std::deque`**, and **`std::list`** all store ordered sequences, yet their internal memory layouts—contiguous single array vs segmented blocks vs doubly linked heap nodes—produce dramatically different cache behavior, insertion costs, and **iterator invalidation** guarantees.\n\nUnderstanding these trade-offs explains why `std::vector` is almost always the right default in C++, when `std::deque` beats `std::vector`, and why `std::list` is reserved for very rare splice/stability scenarios.",
      explanation:
        "### How It Works\n- **`std::vector<T>`:** Stores elements in one **contiguous heap array** (`O(1)` random access `v[i]`, amortized `O(1)` `push_back`). Preallocating with `v.reserve(N)` prevents repeated reallocations and pointer invalidation. Prefers CPU L1/L2 cache prefetching—often outperforming `std::list` even on mid-container searches/insertions!\n- **`std::deque<T>` (Double-Ended Queue):** Stores fixed-size contiguous chunks indexed by a central pointer map (`O(1)` random access, `O(1)` `push_front` AND `push_back`, no full-array copying on growth). Moreover, `push_front`/`push_back` **never invalidates references** to existing elements (though iterators invalidate).\n- **`std::list<T>`:** Doubly linked list allocating every node separately on the heap (`O(1)` insert/erase given an iterator, `O(1)` `splice`, zero random access `[]`). Iterators and references remain valid across all insertions and non-erased removals, at the cost of 16 bytes pointer overhead per node and poor cache locality.\n\n### Memory & Safety Notes\n- **Iterator Invalidation Trap in `std::vector`:** Any `push_back`/`emplace_back` that exceeds `capacity()` reallocates the entire buffer—invalidating **every** pointer, reference, and iterator into the vector! Never keep `&vec[0]` across `push_back` calls.\n- **`erase()` Loop Idiom:** Calling `v.erase(it)` inside a `for` loop invalidates `it`; always capture the returned next iterator: `it = v.erase(it);` (or use C++20 `std::erase_if`).\n- **`clear()` Preserves Capacity:** `vec.clear()` destroys elements (`size() == 0`) while keeping heap `capacity()` ready for fast reuse.\n\n### Common Mistakes & Fixes\n- **Calling `resize(n)` When You Meant `reserve(n)`:** `v.reserve(100)` allocates capacity with `size() == 0` so `push_back` appends at index `0`; `v.resize(100)` inserts 100 default-constructed items first!\n- **Defaulting to `std::list` for Mid-Sequence Inserts:** Unless you hold millions of huge non-movable structs or need `splice`/pointer stability, `std::vector` is faster in practice due to cache locality.\n- **Using `v[i]` Without Bounds Checking on Untrusted Indices:** `v[i]` is unchecked (`UB` if out-of-bounds); use `v.at(i)` when index safety isn't proven.",
      concepts: [
        {
          term: "Contiguous Memory & Cache Locality (vector)",
          detail:
            "`std::vector` packs elements side-by-side in RAM, allowing hardware prefetchers to stream data at peak bandwidth. Calling `.reserve(expected)` eliminates incremental reallocations and moves.",
        },
        {
          term: "Segmented Growth & O(1) Ends (deque)",
          detail:
            "`std::deque` grows at both front and back in `O(1)` without moving existing elements in memory, making it ideal for sliding windows, work-stealing queues, and stable element references.",
        },
        {
          term: "Node Stability & splice() (list)",
          detail:
            "`std::list` never moves nodes after allocation, keeping iterators and references valid during inserts/erasures elsewhere and allowing `O(1)` node transfers between lists via `splice()`, at high cache-miss cost.",
        },
        {
          term: "Iterator & Reference Invalidation Rules",
          detail:
            "`vector` invalidates all iterators/references on capacity growth; `deque` invalidates iterators (but preserves references) on front/back push; `list` never invalidates iterators to non-erased nodes.",
        },
        {
          term: "Safe Erasure Pattern (it = c.erase(it))",
          detail:
            "`erase(it)` returns an iterator to the element immediately following the removed item. Assigning `it = c.erase(it)` avoids incrementing an invalidated iterator.",
        },
      ],
      syntaxBlocks: [
        `// 1. std::vector reserve() vs emplace_back() and Safe Erase Loop\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> nums;\n    nums.reserve(8); // Capacity=8, Size=0 (zero reallocations!)\n    for (int i = 1; i <= 6; ++i) nums.emplace_back(i);\n\n    for (auto it = nums.begin(); it != nums.end(); ) {\n        if (*it % 2 == 0) it = nums.erase(it);\n        else ++it;\n    }\n    for (int x : nums) std::cout << x << ' '; // 1 3 5\n    return 0;\n}`,
        `// 2. std::deque Sliding Window with O(1) Front/Back Operations\n#include <deque>\n#include <iostream>\n\nvoid push_window(std::deque<int>& win, int val, std::size_t max_len) {\n    win.push_back(val);\n    if (win.size() > max_len) win.pop_front(); // O(1) unlike vector::erase(begin())!\n}`,
        `// 3. std::list O(1) Splice Transfer Without Copying Nodes\n#include <list>\n\nvoid promote_front(std::list<int>& active, std::list<int>& pending) {\n    if (!pending.empty()) {\n        active.splice(active.begin(), pending, pending.begin()); // Zero allocations!\n    }\n}`,
      ],
      examples: `Example 1 — Observing reserve() Eliminating Reallocations:
std::vector<int> v;
v.reserve(100);
std::cout << "size=" << v.size() << " cap=" << v.capacity() << '\\n';
// Output: size=0 cap=100

Example 2 — Sliding Window via std::deque:
std::deque<int> win;
for (int x : {10, 20, 30, 40}) push_window(win, x, 3);
// win contents: 20, 30, 40

Example 3 — Preserving List Node Addresses Across Splice:
std::list<int> a{1, 2}, b{99};
const int* ptr_to_99 = &b.front();
promote_front(a, b);
std::cout << "front=" << a.front() << " same_addr=" << (ptr_to_99 == &a.front()) << '\\n';
// Output: front=99 same_addr=1`,
      practicalDemo:
        "1. Benchmark inserting 100,000 integers into `std::vector` with vs without `.reserve(100000)`.\n2. Implement a bounded history queue using `std::deque` with `push_back` and `pop_front`.\n3. Demonstrate safe in-loop removal of odd elements using `it = c.erase(it)`.\n4. Run under `-fsanitize=address` to confirm zero dangling iterator errors.",
      realWorldUseCases:
        "Game entity/vertex buffers (`std::vector`), sliding-window rate limiters and undo stacks (`std::deque`), and LRU caches pairing a hash map with `std::list::splice()` for `O(1)` recency updates.",
      summary:
        "Default to `std::vector` with `.reserve()` for cache-friendly contiguous storage, reach for `std::deque` when you need `O(1)` front operations or stable references on growth, and reserve `std::list` for `O(1)` `splice` and strict iterator stability.",
    },

    "Associative Containers (map, set and unordered_map)": {
      introduction:
        "When lookups by key—such as looking up a user ID, deduplicating unique tags, or counting word frequencies—dominate your workload, scanning a `std::vector` linearly in `O(n)` time creates an immediate bottleneck. C++ provides two distinct families of associative containers: **ordered trees** (`std::map`, `std::set`) backed by balanced Red-Black trees (`O(log n)`), and **hash tables** (`std::unordered_map`, `std::unordered_set`) offering average `O(1)` lookups.\n\nMastering their insertion APIs (`try_emplace`, `insert_or_assign`), why `operator[]` silently mutates maps, and how to write custom comparators or hash functors prevents subtle performance and correctness bugs.",
      explanation:
        "### How It Works\n- **`std::map<K, V>` & `std::set<K>`:** Maintain keys in **sorted ascending order** via `operator<` (or custom comparator). Operations take `O(log n)`, support range queries (`lower_bound`, `upper_bound`), and **never invalidate iterators** on insertion.\n- **`std::unordered_map<K, V>` & `std::unordered_set<K>`:** Hash keys into bucket arrays for average `O(1)` lookup/insert (`O(n)` worst-case on hash collisions). Rehashing invalidates iterators (though references to elements stay valid!). Requires `std::hash<K>` and `operator==`.\n\nA classic C++ trap is **`map[key]`**: if `key` is missing, `operator[]` **silently inserts a default-constructed value**! Therefore `operator[]` cannot even be called on a `const` map. For read-only lookups, always use **`.find(key)`** (checking `!= m.end()`) or **`.contains(key)`** (C++20). For C++17 insertions, prefer **`.try_emplace(key, args...)`**, which constructs the value *only* if the key isn't already present—never wasting an allocation.\n\n### Memory & Safety Notes\n- **Never Mutate a Key In-Place Inside a `set` or `map`:** Keys inside sets are `const` for good reason—altering sort/hash order breaks tree/bucket invariants.\n- **Beware `operator[]` Creating Unwanted Entries:** Checking `if (scores[\"unknown\"] == 0)` inserts `\"unknown\": 0` into `scores`! Always use `auto it = scores.find(\"unknown\");`.\n- **Reserve Hash Buckets for Large Maps:** Calling `umap.reserve(expected_count)` upfront avoids costly multi-pass rehashes as the table scales.\n\n### Common Mistakes & Fixes\n- **Using `insert({k, v})` When Updating Existing Keys:** `insert` does *nothing* if `k` already exists! Use `insert_or_assign(k, v)` (C++17) to overwrite cleanly without requiring default-constructible `V`.\n- **Custom Struct Keys Missing `operator==` or `std::hash`:** `std::unordered_map<Point, int>` fails to compile unless you supply a hash functor combining fields cleanly.\n- **Checking `count()` vs `find()` When Value Is Needed:** `if (m.count(k)) return m[k];` hashes/searches **twice**! Search once with `if (auto it = m.find(k); it != m.end()) return it->second;`.",
      concepts: [
        {
          term: "Ordered Trees (map/set) vs Hash Tables (unordered_map/set)",
          detail:
            "`map`/`set` guarantee `O(log n)` worst-case bounds, sorted iteration, and range queries (`lower_bound`). `unordered_map`/`unordered_set` deliver faster `O(1)` average lookups when ordering isn't required.",
        },
        {
          term: "operator[] Accidental Insertion Trap",
          detail:
            "`m[key]` creates a new default-constructed entry whenever `key` is absent and fails to compile on `const` maps. Use `.find(key)` (or C++17 `if (auto it = m.find(k); it != m.end())`) for read-only lookups.",
        },
        {
          term: "C++17 try_emplace & insert_or_assign",
          detail:
            "`try_emplace(k, args...)` constructs `V` in place only if `k` is missing (moving nothing on collision), while `insert_or_assign(k, v)` cleanly updates existing keys without requiring `V` to be default-constructible.",
        },
        {
          term: "Structured Bindings Over Map Entries (C++17)",
          detail:
            "`for (const auto& [key, val] : my_map)` unpacks `std::pair<const K, V>` cleanly without `.first` / `.second` clutter or accidental copies.",
        },
        {
          term: "Custom Hash Functors & Comparators",
          detail:
            "User-defined key structs require either a strict weak ordering comparator (`<`) for `std::map` or a custom `Hash` + `operator==` for `std::unordered_map`.",
        },
      ],
      syntaxBlocks: [
        `// 1. Safe Lookup with C++17 if-Initializer + Structured Bindings\n#include <iostream>\n#include <string>\n#include <unordered_map>\n\nvoid print_grade(const std::unordered_map<std::string, int>& grades, const std::string& name) {\n    if (auto it = grades.find(name); it != grades.end()) {\n        std::cout << it->first << ": " << it->second << '\\n';\n    } else {\n        std::cout << name << ": not found\\n";\n    }\n}`,
        `// 2. C++17 try_emplace, insert_or_assign, and Word Frequency Counter\n#include <map>\n#include <string>\n\nvoid update_inventory(std::map<std::string, int>& stock) {\n    stock.try_emplace("SSD", 15);        // Inserts only if missing\n    stock.insert_or_assign("RAM", 42);   // Inserts or overwrites\n    for (const auto& [item, qty] : stock) {\n        std::cout << item << '=' << qty << ' ';\n    }\n}`,
        `// 3. Custom Hash Functor for Struct Key in unordered_map\n#include <cstddef>\n#include <unordered_map>\n\nstruct Cell { int r, c; bool operator==(const Cell& o) const = default; };\n\nstruct CellHash {\n    std::size_t operator()(const Cell& x) const noexcept {\n        return std::hash<int>{}(x.r) ^ (std::hash<int>{}(x.c) << 1);\n    }\n};\n// Usage: std::unordered_map<Cell, double, CellHash> grid;`,
      ],
      examples: `Example 1 — Deduplicating and Sorting Tags with std::set:
std::set<std::string> unique_tags{"cpp", "linux", "cpp", "systems"};
for (const auto& t : unique_tags) std::cout << t << ' ';
// Output: cpp linux systems (sorted & deduplicated!)

Example 2 — Avoiding Duplicate Search with find():
std::unordered_map<std::string, int> ports{{"http", 80}, {"https", 443}};
print_grade(ports, "https"); // Output: https: 443
print_grade(ports, "ssh");   // Output: ssh: not found (map size stays 2!)

Example 3 — Ordered Range Lookup with std::map::lower_bound:
std::map<int, std::string> tiers{{0, "Free"}, {100, "Pro"}, {500, "Enterprise"}};
auto it = tiers.upper_bound(150); // First key > 150 (500), step back 1 -> 100 ("Pro")`,
      practicalDemo:
        "1. Build a word-frequency counter using `std::unordered_map<std::string, int>` with `.reserve()` and print sorted top entries by copying pairs into a `std::vector` and sorting.\n2. Demonstrate `try_emplace` vs `insert_or_assign` on a non-default-constructible `struct Account { int id; Account(int i): id(i) {} };`.\n3. Implement a `Point2D` struct with `CellHash` inside `std::unordered_map`.\n4. Verify `const` map read-only lookups compile using `.find()` while rejecting `operator[]`.",
      realWorldUseCases:
        "In-memory indexes and symbol tables in compilers, deduplicating graph visited sets (`std::unordered_set`), order-book price levels sorted via `std::map`, and session caches.",
      summary:
        "Choose `std::unordered_map`/`set` for `O(1)` lookups and `std::map`/`set` when sorted order or range queries are needed. Avoid `operator[]` for reads—prefer `.find()`, `try_emplace`, `insert_or_assign`, and structured bindings `[k, v]`.",
    },

    "Modern C++ Threading and Mutexes": {
      introduction:
        "Modern CPUs scale through multi-core parallelism rather than raw single-core clock speed. Since C++11, standard headers `<thread>`, `<mutex>`, and `<condition_variable>` provide portable, OS-independent primitives for spawning threads, synchronizing shared state, and building producer-consumer pipelines without platform-specific `pthread` or Win32 boilerplate.\n\nYet concurrent programming introduces **data races**—simultaneous unsynchronized accesses where at least one writes—which are **Undefined Behavior** in C++. Applying RAII lock guards (`std::lock_guard`, `std::scoped_lock`) and `std::atomic` keeps multi-threaded code both fast and deadlock-free.",
      explanation:
        "### How It Works\nSpawning `std::thread worker(fn, arg1);` launches OS execution concurrently. Before a `std::thread` object is destroyed, you **must** either call **`worker.join()`** (wait for completion) or `worker.detach()`—destroying a joinable `std::thread` calls `std::terminate()` and crashes the entire process! (C++20's `std::jthread` automatically joins in its destructor).\n\nWhenever multiple threads access mutable shared data, protect the critical section with `std::mutex`. **Never** call `m.lock()` / `m.unlock()` manually—if an exception throws before `unlock()`, every other thread deadlocks forever. Instead, wrap locking in **`std::lock_guard<std::mutex>`** (single mutex, RAII unlock on scope exit), **`std::unique_lock<std::mutex>`** (movable/unlockable, required for `std::condition_variable`), or C++17 **`std::scoped_lock`** (locks *multiple* mutexes simultaneously using a deadlock-avoidance algorithm!). For simple scalar flags or counters, `std::atomic<int>` avoids mutex overhead completely.\n\n### Memory & Safety Notes\n- **Pass Thread Arguments Safely:** `std::thread` **copies** arguments by default even if the function takes `T&`! Wrap intentional shared references explicitly in `std::ref(x)`—and guarantee `x` outlives `worker.join()`.\n- **Always Lock Multiple Mutexes with `std::scoped_lock(m1, m2)`:** Locking `m1` then `m2` in Thread A and `m2` then `m1` in Thread B causes classic AB-BA deadlock. `std::scoped_lock` prevents this automatically.\n- **Wait on `condition_variable` with a Predicate Lambda:** Always write `cv.wait(lk, [&]{ return ready; });`—never bare `cv.wait(lk)`—to survive OS **spurious wakeups**!\n\n### Common Mistakes & Fixes\n- **Forgetting `join()` Before Exception or Early Return:** Wrapping `std::thread` in a tiny RAII join-guard (or using C++20 `std::jthread`) guarantees `join()` even if an exception fires.\n- **Detaching Threads Referencing Local Variables:** `detach()` lets a thread keep running after `main` or a function returns, reading destroyed stack variables! Prefer `join()`.\n- **Testing Concurrency Without ThreadSanitizer:** Race conditions hide under low load; compile tests with `-fsanitize=thread -g` to catch every unsynchronized read/write.",
      concepts: [
        {
          term: "std::thread Lifecycle (join vs terminate)",
          detail:
            "Every `std::thread` managing a live execution path is 'joinable'. Failing to call `.join()` or `.detach()` before its destructor runs triggers `std::terminate()`, aborting the process.",
        },
        {
          term: "RAII Lock Guards (lock_guard & scoped_lock)",
          detail:
            "`std::lock_guard` locks a mutex in its constructor and unlocks it automatically on scope exit—even during exceptions. C++17 `std::scoped_lock(m1, m2)` acquires multiple mutexes atomically without deadlock.",
        },
        {
          term: "Data Races vs std::atomic",
          detail:
            "Concurrent unsynchronized access to the same memory location (with at least one write) is Undefined Behavior. Simple counters/flags should use `std::atomic<T>`, while multi-field invariants require a `std::mutex`.",
        },
        {
          term: "Condition Variables & Spurious Wakeups",
          detail:
            "`std::condition_variable` lets consumer threads sleep without busy-waiting until notified. Passing a predicate lambda `[&]{ return !queue.empty(); }` guards against spurious wakeups and missed notifications.",
        },
        {
          term: "Explicit std::ref for Thread Arguments",
          detail:
            "`std::thread` decay-copies arguments into internal thread storage by default. Pass `std::ref(shared_obj)` when a thread function intentionally accepts a reference parameter.",
        },
      ],
      syntaxBlocks: [
        `// 1. Thread-Safe Bank Transfer Using C++17 std::scoped_lock (Deadlock-Free!)\n#include <mutex>\n\nstruct Vault {\n    std::mutex mtx;\n    double balance = 0.0;\n};\n\nvoid transfer(Vault& from, Vault& to, double amt) {\n    std::scoped_lock lock(from.mtx, to.mtx); // Locks both safely in deadlock-free order\n    if (from.balance >= amt) {\n        from.balance -= amt;\n        to.balance += amt;\n    }\n}`,
        `// 2. Spawning Threads with std::ref and Guaranteed join()\n#include <atomic>\n#include <iostream>\n#include <thread>\n#include <vector>\n\nvoid worker_sum(const std::vector<int>& slice, std::atomic<long long>& total) {\n    long long local = 0;\n    for (int x : slice) local += x;\n    total.fetch_add(local, std::memory_order_relaxed);\n}\n\nint main() {\n    std::vector<int> data{1, 2, 3, 4, 5, 6};\n    std::atomic<long long> total{0};\n    std::thread t1(worker_sum, std::cref(data), std::ref(total));\n    std::thread t2(worker_sum, std::cref(data), std::ref(total));\n    t1.join(); t2.join();\n    std::cout << "total=" << total.load() << '\\n';\n    return 0;\n}`,
        `// 3. Producer-Consumer Queue with std::unique_lock and condition_variable\n#include <condition_variable>\n#include <mutex>\n#include <queue>\n\nclass SyncQueue {\n    std::mutex mtx_;\n    std::condition_variable cv_;\n    std::queue<int> q_;\npublic:\n    void push(int v) {\n        { std::lock_guard<std::mutex> lk(mtx_); q_.push(v); }\n        cv_.notify_one();\n    }\n    int pop() {\n        std::unique_lock<std::mutex> lk(mtx_);\n        cv_.wait(lk, [this] { return !q_.empty(); }); // Handles spurious wakeups!\n        int v = q_.front(); q_.pop();\n        return v;\n    }\n};`,
      ],
      examples: `Example 1 — Eliminating Data Race on Shared Counter:
std::atomic<int> hits{0};
std::thread t1([&]{ for (int i = 0; i < 10000; ++i) ++hits; });
std::thread t2([&]{ for (int i = 0; i < 10000; ++i) ++hits; });
t1.join(); t2.join();
std::cout << "hits=" << hits.load() << '\\n';
// Output: hits=20000 (Always exact—plain int would lose updates and trigger TSan!)

Example 2 — Deadlock-Free Cross-Account Transfers:
Vault a{ {}, 500.0 }, b{ {}, 500.0 };
std::thread tA(transfer, std::ref(a), std::ref(b), 100.0);
std::thread tB(transfer, std::ref(b), std::ref(a), 50.0);
tA.join(); tB.join();
// Output: a.balance=450.0, b.balance=550.0 (Zero deadlocks!)

Example 3 — Checking Hardware Concurrency:
unsigned cores = std::thread::hardware_concurrency();
// Typical Output: 8 or 16 logical CPU threads`,
      practicalDemo:
        "1. Write a multi-threaded counter incrementing a plain `int` from 4 threads, compile with `-fsanitize=thread -pthread -g`, and observe ThreadSanitizer reporting a `WARNING: ThreadSanitizer: data race`.\n2. Fix the race using `std::atomic<int>` (and compare with `std::mutex` + `std::lock_guard`).\n3. Build a 2-thread producer/consumer using `SyncQueue` (`std::condition_variable` with predicate lambda).\n4. Re-run under `-fsanitize=thread` and confirm 0 data-race warnings.",
      realWorldUseCases:
        "Web server thread pools, parallel physics/rendering job systems, asynchronous telemetry/logging queues, and database lock managers.",
      summary:
        "Join every `std::thread` before destruction, never call raw `.lock()`/`.unlock()` (use `lock_guard` or `scoped_lock`), prefer `std::atomic` for simple counters, always use predicates on `condition_variable::wait`, and verify concurrency with ThreadSanitizer.",
    },

    "Debugging, Sanitizers and CMake Basics": {
      introduction:
        "Writing modern C++ is only half the engineering workflow—diagnosing crashes deterministically, catching subtle memory and concurrency bugs automatically, and managing multi-file builds portably across Linux, macOS, and Windows are equally vital.\n\n**GDB/LLDB** inspect live stack frames and memory at breakpoints, **Sanitizers** (`ASan`, `UBSan`, `TSan`) instrument builds to abort immediately on the first illegal memory or race event, and **Modern Target-Based CMake** replaces brittle hand-written compiler commands with clean, IDE-friendly `CMakeLists.txt` build specifications.",
      explanation:
        "### How It Works\nCompile debug builds with **`-g -O0`** (or `-Og`) so debuggers map instructions 1:1 to source lines without optimizing variables away. Inside **GDB** (`gdb ./app`), `break main.cpp:42`, `run`, `backtrace` (`bt`), `frame N`, `print var` (`p var`), and `next`/`step` pinpoint exact crash causes in seconds.\n\nFor automated bug hunting, enable Google's **Sanitizers**:\n- **`-fsanitize=address,undefined`:** Detects heap/stack/global buffer overflows, Use-After-Free, leaks, null dereferences, and signed overflows.\n- **`-fsanitize=thread`:** Detects data races and lock inversions (mutually exclusive with ASan).\n\nIn **Modern CMake (3.20+)**, avoid legacy global commands (`include_directories`, `add_definitions`). Instead, define **targets** (`add_executable`, `add_library`) and attach properties per target using **`target_compile_features`**, **`target_compile_options`**, and **`target_link_libraries`** with `PRIVATE`/`PUBLIC`/`INTERFACE` visibility.\n\n### Memory & Safety Notes\n- **Sanitizer Builds Are for Debug/CI Testing, Not Shipping:** Sanitizers add ~1.5x–2x runtime/RAM overhead; keep them gated behind a CMake option (`ENABLE_SANITIZERS`) or Debug preset, and ship `-O2`/`-O3` Release builds.\n- **Combine `-fno-omit-frame-pointer` with Sanitizers:** Preserves crystal-clear, full call stacks inside ASan/UBSan crash reports.\n- **Out-of-Source CMake Builds (`cmake -B build`):** Never run `cmake .` inside your source root; keep generated build files cleanly isolated in `build/`.\n\n### Common Mistakes & Fixes\n- **Debugging `-O3` Binaries Without `-g`:** Optimized builds inline functions and print `<optimized out>` for variables. Always debug `-g -O0`/`-Og` builds.\n- **Using `file(GLOB ...)` for CMake Sources:** Adding a new `.cpp` file doesn't retrigger CMake automatically when globbed. List source files explicitly in `add_executable(...)`.\n- **Mixing ASan and TSan in One Binary:** `-fsanitize=address,thread` is invalid—create separate test presets/builds for ASan+UBSan and TSan.",
      concepts: [
        {
          term: "GDB / LLDB Interactive Inspection",
          detail:
            "With `-g` symbols, `gdb` lets you halt at conditional breakpoints, inspect full call stacks (`bt`), switch frames (`frame 2`), and examine local variables or raw memory (`x/16xb ptr`).",
        },
        {
          term: "ASan + UBSan + TSan Instrumentation",
          detail:
            "Compiler-injected runtime checks catch buffer overflows, Use-After-Free, leaks (`ASan`), undefined shifts/overflows (`UBSan`), and multi-threaded data races (`TSan`) the instant they occur.",
        },
        {
          term: "Target-Based Modern CMake",
          detail:
            "Modern CMake attaches include paths, C++17/20 standard requirements, and warning flags directly to named targets (`target_include_directories`, `target_compile_options`) rather than polluting global build state.",
        },
        {
          term: "PRIVATE vs PUBLIC vs INTERFACE",
          detail:
            "`PRIVATE` applies flags/headers only when building that target; `PUBLIC` applies to both the target and its consumers; `INTERFACE` applies only to consumers (ideal for header-only libraries).",
        },
        {
          term: "Out-of-Source Builds (cmake -B build)",
          detail:
            "Generating Makefiles or Ninja build graphs inside a dedicated `build/` directory keeps the Git working tree spotless and lets Debug, Release, and Sanitizer builds coexist side-by-side.",
        },
      ],
      syntaxBlocks: [
        `# 1. Modern Target-Based CMakeLists.txt with Optional Sanitizers\ncmake_minimum_required(VERSION 3.20)\nproject(VinixEngine LANGUAGES CXX)\n\noption(ENABLE_SANITIZERS "Build with ASan and UBSan" OFF)\n\nadd_library(core_lib src/engine.cpp)\ntarget_include_directories(core_lib PUBLIC include)\ntarget_compile_features(core_lib PUBLIC cxx_std_17)\ntarget_compile_options(core_lib PRIVATE -Wall -Wextra -Wpedantic)\n\nadd_executable(vinix_app src/main.cpp)\ntarget_link_libraries(vinix_app PRIVATE core_lib)\n\nif(ENABLE_SANITIZERS)\n    target_compile_options(core_lib PRIVATE -g -O1 -fno-omit-frame-pointer -fsanitize=address,undefined)\n    target_link_options(vinix_app PRIVATE -fsanitize=address,undefined)\nendif()`,
        `# 2. Out-of-Source CMake Build Commands (Debug + Sanitizers vs Release)\ncmake -B build-san -DCMAKE_BUILD_TYPE=Debug -DENABLE_SANITIZERS=ON\ncmake --build build-san -j\n./build-san/vinix_app\n\ncmake -B build-rel -DCMAKE_BUILD_TYPE=Release\ncmake --build build-rel -j`,
        `# 3. Essential GDB Triage Session Commands\ng++ -std=c++17 -g -O0 -Wall -Wextra buggy.cpp -o buggy\ngdb ./buggy\n# (gdb) break buggy.cpp:18\n# (gdb) run\n# (gdb) backtrace\n# (gdb) print vec.size()\n# (gdb) next`,
      ],
      examples: `Example 1 — GDB Backtrace Pinpointing a Crash Frame:
#0  0x0000555555555210 in Parser::consume (this=0x0) at parser.cpp:24
#1  0x00005555555553a2 in main () at main.cpp:11
// Instantly reveals 'this=0x0' (nullptr dereference at parser.cpp:24)!

Example 2 — CMake Generator Expression for Multi-Compiler Warnings:
target_compile_options(core_lib PRIVATE
    $<$<CXX_COMPILER_ID:MSVC>:/W4>
    $<$<NOT:$<CXX_COMPILER_ID:MSVC>>:-Wall -Wextra -Wpedantic>
)
// Works seamlessly on GCC, Clang, and MSVC!

Example 3 — Catching a Leak on Exit with ASan in CMake Build:
==14201==ERROR: LeakSanitizer: detected memory leaks
Direct leak of 40 byte(s) in 1 object(s) allocated from:
    #0 operator new[](unsigned long)
    #1 allocate_scratch() src/engine.cpp:12`,
      practicalDemo:
        "1. Structure a tiny project with `include/math_ops.hpp`, `src/math_ops.cpp`, and `src/main.cpp`.\n2. Write the modern `CMakeLists.txt` shown above with `ENABLE_SANITIZERS` option.\n3. Configure `build-san` with `-DENABLE_SANITIZERS=ON`, build, and run—triggering and fixing a deliberate out-of-bounds read.\n4. Launch `./build-san/vinix_app` in `gdb` (or `lldb`), set a breakpoint in `math_ops.cpp`, inspect variables with `print`, and run `backtrace`.",
      realWorldUseCases:
        "Cross-platform C++ engines (LLVM, Unreal, PyTorch C++ extensions, Chrome/V8), GitHub Actions CI matrix builds testing ASan/UBSan/TSan presets, and rapid core-dump post-mortem debugging.",
      summary:
        "Debug `-g` binaries with GDB/LLDB, bake `-fsanitize=address,undefined` and `-fsanitize=thread` into dedicated test builds, and structure projects with clean out-of-source, target-based `CMakeLists.txt` files.",
    },
  },
};
