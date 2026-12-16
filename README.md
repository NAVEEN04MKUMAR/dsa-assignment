# DSA Assignment

Data structures and algorithms practice in JavaScript (plus a little Java): topic-wise course assignments, my progress through Striver's SDE Sheet, and interview notes.

![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![Java](https://img.shields.io/badge/Java-17-007396?logo=openjdk&logoColor=white)

## Overview

This is a study and reference repo. Every solution is a plain JavaScript function with:

- a comment stating the problem, the approach and its **time / space complexity**;
- `module.exports`, so it can be imported and tested elsewhere;
- a small demo at the bottom that runs with `node <file>` and prints the expected answers.

Problem statements live next to the code as Markdown (`questions.md`), with solved questions marked. No external dependencies are needed.

## Quick start (clone and run)

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or newer (`package.json` sets `"engines": { "node": ">=18" }`).
For the Java files, a JDK 17 or newer ([Eclipse Temurin](https://adoptium.net/)). There are no npm dependencies,
so **no `npm install` is needed**.

```bash
git clone https://github.com/NAVEEN04MKUMAR/dsa-assignment.git
cd dsa-assignment
npm run check
```

`npm run check` syntax-checks and runs every JavaScript solution, then compiles and runs every Java file
(one `PASS` line per file, plus one per Java compile); it ends with `All checks passed.` Without a JDK the Java part prints
`SKIP  Java (javac not found)`; use `npm run check:js` to run only the JavaScript.

Run a single solution file with Node (the demo at the bottom prints each call and its answer):

```bash
node topics/01-arrays/solutions.js          # e.g. "searchInsert([1,3,5,6], 5) -> 2"
node striver-sde-sheet/day-20-binary-search-tree.js
```

Run a Java file, either directly from source (JDK 11+ single-file launch) or compiled into `out/` (git-ignored):

```bash
java striver-sde-sheet/day-15-strings/LongestPalindromicSubstring.java

javac -d out striver-sde-sheet/day-15-strings/ReverseWordsStack.java
java -cp out ReverseWordsStack              # "After:  you are how"
```

These commands are the same in bash and Windows PowerShell. The Java files have no `package` line, so the class
name alone is enough after `-cp out`.

**Troubleshooting**

- `npm run check` reports `FAIL  <file>` with an error below it: that file throws or has a syntax error;
  run it alone with `node <file>` to see the full stack trace.
- `SKIP  Java (javac not found)`: install a JDK and make sure `javac` is on your `PATH` (`javac -version`).
- `Could not find or load main class`: compile into `out/` first and run from the repo root.

For full details see [Getting started](#getting-started).

## Progress

### Topic assignments ([`topics/`](topics))

Only working solutions in `solutions.js` are counted.

| # | Topic | Solved / questions | Files |
| --- | --- | --- | --- |
| 01 | Arrays | 10 / 38 | [solutions](topics/01-arrays/solutions.js) · [questions](topics/01-arrays/questions.md) |
| 02 | 2-D arrays | 3 / 8 | [solutions](topics/02-2d-arrays/solutions.js) · [questions](topics/02-2d-arrays/questions.md) |
| 03 | Strings | 4 / 16 | [solutions](topics/03-strings/solutions.js) · [questions](topics/03-strings/questions.md) |
| 04 | Recursion | 10 / 16 | [solutions](topics/04-recursion/solutions.js) · [questions](topics/04-recursion/questions.md) |
| 05 | Linked list | 13 / 31 | [solutions](topics/05-linked-list/solutions.js) · [questions](topics/05-linked-list/questions.md) |
| 06 | Stack and queue | 0 / 24 | [questions](topics/06-stack-and-queue/questions.md) |
| 07 | Searching and sorting | 0 / 24 | [questions](topics/07-searching-and-sorting/questions.md) |
| 08 | Trees | 3 / 18 | [solutions](topics/08-trees/solutions.js) · [questions](topics/08-trees/questions.md) |
| 09 | Mixed practice | 0 / 8 | [questions](topics/09-mixed-practice/questions.md) |
| | **Total** | **43 / 183** | |

### Striver's SDE Sheet ([`striver-sde-sheet/`](striver-sde-sheet))

**70 problems solved**, many with several approaches (brute force, better, optimal). The [folder README](striver-sde-sheet/README.md) has the per-day table and a full checklist, including the days not started yet.

| Area | Days | Solved |
| --- | --- | --- |
| Arrays | 1–4 | 23 |
| Linked list | 5–6 | 9 |
| Recursion and backtracking | 10 | 1 |
| Strings (Java) | 15 | 3 |
| Binary tree | 17–19 | 15 |
| Binary search tree | 20–21 | 12 |
| Graph | 23–24 | 7 |

### Interview notes ([`notes/`](notes))

| File | Contents |
| --- | --- |
| [javascript.md](notes/javascript.md) | Types and coercion, scope and hoisting, prototypes and classes, promises, strict mode, browser APIs |
| [react.md](notes/react.md) | Components, rendering, Virtual DOM, lifecycle, hooks, HOCs, routing, testing |
| [java.md](notes/java.md) | JVM basics, OOP, `equals`/`hashCode`, exceptions, multithreading; links to [runnable examples](notes/java-examples) |
| [html.md](notes/html.md) | HTML basics, doctype, semantic HTML, lists, `div` vs `span` |

## Project structure

```text
dsa-assignment/
├── topics/                  # course assignments, one folder per topic
│   ├── 01-arrays/
│   │   ├── questions.md     # problem statements (solved ones marked)
│   │   └── solutions.js     # one function per problem + runnable demo
│   └── ...
├── striver-sde-sheet/       # day-NN-<topic>.js, day-15-strings/*.java, README checklist
├── notes/                   # interview notes (Markdown) and java-examples/
├── scripts/check-all.js     # syntax-checks and runs every solution
└── package.json
```

## Getting started

Prerequisites: Node.js 18+ (JDK 17 only for the Java files).

```bash
git clone https://github.com/NAVEEN04MKUMAR/dsa-assignment.git
cd dsa-assignment

# run one topic's demo
node topics/05-linked-list/solutions.js

# run one day of the SDE sheet
node striver-sde-sheet/day-20-binary-search-tree.js

# use a solution from your own code
node -e "console.log(require('./topics/01-arrays/solutions').fourSum([1,0,-1,0,-2,2], 0))"

# check everything: node --check + run every JS file, compile and run every Java file
npm run check        # or: npm run check:js
```

The Java step compiles into a temporary folder outside the repo.

## Approach notes

Patterns that come up again and again in these solutions:

- **Two pointers**: 3Sum closest, 4Sum, squares of a sorted array, strobogrammatic numbers.
- **Binary search**, including on a flattened matrix (`index -> (row, col)`).
- **Hashing** (Set / Map) to trade space for time: duplicates, array differences, majority element.
- **Slow / fast pointers** on linked lists: middle node, cycle detection and cycle start, nth node from the end.
- **In-place pointer rewiring**: reverse a list, reverse in k-groups, reorder list, alternate merge.
- **Recursion** with a clear base case; the call stack counts as O(depth) space.
- **BFS with a queue** for level-order problems and graphs; **DFS** for tree paths, cycle detection and topological sort.
- Named algorithms from the SDE sheet: Kadane, Dutch National Flag, Moore's voting, merge-sort based reverse-pair counting, Floyd's cycle detection.

When I wrote more than one approach, each is kept as a separate function (for example `containsDuplicateBrute` and `containsDuplicateSorted`) so they can be compared.

## Credits

Many SDE-sheet solutions follow the explanations on [takeUforward](https://takeuforward.org/) (Striver). `searchInsert` is adapted from GeeksforGeeks; its comment keeps the credit. Problem statements come from the course assignments and LeetCode / GeeksforGeeks.

## Optimization ideas

**Testing**
- `npm run check` only proves that each file runs without throwing; the expected answers live in `// comments` next to
  the demo calls. Turning those comments into assertions with the built-in `node:test` + `node:assert` (no install
  needed) would catch wrong answers too: for example `topics/01-arrays/solutions.test.js` importing the exported
  functions, run by an `npm test` script (`node --test`).
- Add edge cases each solution claims to handle (empty array, single element, duplicates, negative numbers,
  `null` list/tree heads) and, where there are brute/better/optimal versions, a test that all versions agree on
  random inputs.
- For the Java files, a few JUnit 5 tests (or `assert` statements run with `java -ea`) for the Day 15 string problems.

**Automation**
- Add a GitHub Actions workflow that runs `npm run check` (and `npm test`) on Node 18/20/22 with `actions/setup-java`
  for the Java part, so a broken solution is caught on push.
- Add ESLint (flat config, `eslint:recommended`) to flag unused variables and accidental globals in the solution files.

**Learning aids**
- Generate a per-topic complexity table (problem, approach, time, space) from the existing `/** ... */` comments (each states "Time O(..), Space O(..)"),
  so the README shows all complexities in one place.
- Publish the notes and question files as a small GitHub Pages site (plain Markdown with the default theme, or
  MkDocs) with search across `notes/` and `questions.md`.

## Next steps

- Solve the open questions in stack and queue, searching and sorting, and the mixed set.
- Continue the SDE sheet from Day 7 and fill the gaps in Days 11–14.
- Add unit tests (for example with `node:test`) on top of the existing exports.
