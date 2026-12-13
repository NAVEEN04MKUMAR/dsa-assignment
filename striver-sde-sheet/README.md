# Striver's SDE Sheet: solutions and progress

My JavaScript (and some Java) solutions for [Striver's SDE Sheet](https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/).
Many approaches and complexity explanations follow the takeUforward articles and videos for each problem. Credit for the problem
selection and the reference solutions goes to Striver / takeUforward. I wrote the code while working through the articles.

## How to run

Each JavaScript file runs on its own and prints a small demo. It also exports its functions so you can `require` them elsewhere:

```bash
node striver-sde-sheet/day-01-arrays.js
```

Java (Day 15) has one class per problem, each with its own `main`:

```bash
javac --release 17 -d out striver-sde-sheet/day-15-strings/*.java
java -cp out LongestPalindromicSubstring
```

Every function has a comment with the problem, the idea and its time and space complexity. When I wrote several approaches
(brute → better → optimal), each one is a separate function.

## Progress

`[x]` = working solution in this folder, `[ ]` = not solved yet.

| Day | Topic | Solved | File |
| --- | --- | --- | --- |
| 1 | Arrays | 6 / 6 | [day-01-arrays.js](day-01-arrays.js) |
| 2 | Arrays Part 2 | 6 / 6 | [day-02-arrays-part-2.js](day-02-arrays-part-2.js) |
| 3 | Arrays Part 3 | 5 / 6 | [day-03-arrays-part-3.js](day-03-arrays-part-3.js) |
| 4 | Arrays Part 4 | 6 / 6 | [day-04-arrays-part-4.js](day-04-arrays-part-4.js) |
| 5 | Linked List | 6 / 6 | [day-05-linked-list.js](day-05-linked-list.js) |
| 6 | Linked List Part 2 | 3 / 6 | [day-06-linked-list-part-2.js](day-06-linked-list-part-2.js) |
| 7 | Linked List and Arrays | 0 / 6 | - |
| 8 | Greedy | 0 / 6 | - |
| 9 | Recursion | 0 / 6 | - |
| 10 | Recursion and Backtracking | 1 / 6 | [day-01-arrays.js](day-01-arrays.js) (`permute`) |
| 11 | Binary Search | 0 / 8 | - |
| 12 | Heaps | 0 / 6 | - |
| 13 | Stack and Queue | 0 / 7 | - |
| 14 | Stack and Queue Part 2 | 0 / 10 | - |
| 15 | Strings | 3 / 6 | [day-15-strings/](day-15-strings/) |
| 17 | Binary Tree | 5 / 12 | [day-17-binary-tree.js](day-17-binary-tree.js) |
| 18 | Binary Tree Part 2 | 5 / 8 | [day-18-binary-tree-part-2.js](day-18-binary-tree-part-2.js) |
| 19 | Binary Tree Part 3 | 5 / 7 | [day-19-binary-tree-part-3.js](day-19-binary-tree-part-3.js) |
| 20 | Binary Search Tree | 7 / 7 | [day-20-binary-search-tree.js](day-20-binary-search-tree.js) |
| 21 | Binary Search Tree Part 2 | 5 / 8 | [day-21-binary-search-tree-part-2.js](day-21-binary-search-tree-part-2.js) |
| 23 | Graph | 6 / 12 | [day-23-graph.js](day-23-graph.js) |
| 24 | Graph Part 2 | 1 / 6 | [day-24-graph-part-2.js](day-24-graph-part-2.js) |

**Total: 70 sheet problems solved.** Not started yet: Day 16 (Strings Part 2), Day 22 (Binary Tree Miscellaneous) and Days 25-27 (Dynamic Programming, Trie).

## Checklist by day

### Day 1: Arrays ([file](day-01-arrays.js))
- [x] Set Matrix Zeroes (brute, better, optimal)
- [x] Pascal's Triangle (element, row, whole triangle)
- [x] Next Permutation
- [x] Kadane's Algorithm: maximum subarray sum (brute, better, optimal)
- [x] Sort an array of 0s, 1s and 2s (Dutch National Flag)
- [x] Best Time to Buy and Sell Stock (brute, optimal)

### Day 2: Arrays Part 2 ([file](day-02-arrays-part-2.js))
- [x] Rotate Matrix by 90 degrees (extra matrix, in place)
- [x] Merge Overlapping Intervals (brute, optimal)
- [x] Merge two sorted arrays (extra space, in place)
- [x] Find the duplicate in an array of N+1 integers (frequency, Floyd's cycle detection)
- [x] Repeat and Missing Number (brute, math, XOR)
- [x] Count Inversions (brute force)

### Day 3: Arrays Part 3 ([file](day-03-arrays-part-3.js))
- [x] Search in a 2D matrix (brute, row + binary search, flattened binary search)
- [x] Pow(x, n) (brute, binary exponentiation)
- [x] Majority Element (> n/2 times) (brute, hash map, Moore's voting)
- [x] Majority Element (> n/3 times) (brute, hash map, extended Moore's voting)
- [ ] Grid Unique Paths
- [x] Reverse Pairs (brute, merge sort)

### Day 4: Arrays Part 4 ([file](day-04-arrays-part-4.js))
- [x] Two Sum (brute, hash map, two pointers)
- [x] 4 Sum (brute, hashing, two pointers)
- [x] Longest Consecutive Sequence (brute, sorting, set)
- [x] Largest subarray with 0 sum
- [x] Count number of subarrays with given XOR K (brute, better, optimal)
- [x] Longest substring without repeating characters (brute, set window, map window)

### Day 5: Linked List ([file](day-05-linked-list.js))
- [x] Reverse a Linked List (stack, iterative, recursive)
- [x] Find the middle of a Linked List (count, tortoise and hare)
- [x] Merge two sorted Linked Lists (array, relinking)
- [x] Remove N-th node from the back of a Linked List (count, two pointers)
- [x] Add two numbers as Linked Lists
- [x] Delete a given node when only that node is given

### Day 6: Linked List Part 2 ([file](day-06-linked-list-part-2.js))
- [ ] Find the intersection point of a Y Linked List
- [x] Detect a cycle in a Linked List (hashing, Floyd)
- [ ] Reverse a Linked List in groups of size k
- [ ] Check if a Linked List is a palindrome
- [x] Find the starting point of the loop of a Linked List (hashing, Floyd)
- [x] Flattening of a Linked List (array, recursive merge)

### Day 7: Linked List and Arrays
- [ ] Rotate a Linked List
- [ ] Clone a Linked List with random and next pointers
- [ ] 3 Sum
- [ ] Trapping Rainwater
- [ ] Remove duplicates from a sorted array
- [ ] Max consecutive ones

### Day 8: Greedy Algorithm
- [ ] N meetings in one room
- [ ] Minimum number of platforms required for a railway
- [ ] Job Sequencing Problem
- [ ] Fractional Knapsack Problem
- [ ] Greedy algorithm to find the minimum number of coins
- [ ] Activity Selection (same as N meetings)

### Day 9: Recursion
- [ ] Subset Sums
- [ ] Subset II
- [ ] Combination Sum 1
- [ ] Combination Sum 2
- [ ] Palindrome Partitioning
- [ ] K-th Permutation Sequence

### Day 10: Recursion and Backtracking
- [x] Print all permutations of a string/array ([`permute` in day-01-arrays.js](day-01-arrays.js))
- [ ] N Queens Problem
- [ ] Sudoku Solver
- [ ] M Coloring Problem
- [ ] Rat in a Maze
- [ ] Word Break (print all ways)

### Day 11: Binary Search
- [ ] The N-th root of an integer
- [ ] Matrix Median
- [ ] Find the element that appears once in a sorted array
- [ ] Search an element in a sorted and rotated array
- [ ] Median of 2 sorted arrays
- [ ] K-th element of two sorted arrays
- [ ] Allocate Minimum Number of Pages
- [ ] Aggressive Cows

### Day 12: Heaps
- [ ] Max Heap / Min Heap implementation
- [ ] K-th Largest Element
- [ ] Maximum Sum Combination
- [ ] Find Median from Data Stream
- [ ] Merge K sorted arrays
- [ ] K most frequent elements

### Day 13: Stack and Queue
- [ ] Implement Stack using Arrays
- [ ] Implement Queue using Arrays
- [ ] Implement Stack using Queue (single queue)
- [ ] Implement Queue using Stack (O(1) amortized)
- [ ] Check for balanced parentheses
- [ ] Next Greater Element
- [ ] Sort a Stack

### Day 14: Stack and Queue Part 2
- [ ] Next Smaller Element
- [ ] LRU Cache
- [ ] LFU Cache
- [ ] Largest rectangle in a histogram
- [ ] Sliding Window Maximum
- [ ] Implement Min Stack
- [ ] Rotten Oranges (BFS)
- [ ] Stock Span Problem
- [ ] Maximum of minimums of every window size
- [ ] The Celebrity Problem

### Day 15: Strings ([folder](day-15-strings/), Java)
- [x] Reverse Words in a String ([stack](day-15-strings/ReverseWordsStack.java), [single pass](day-15-strings/ReverseWordsTwoPointer.java))
- [x] Longest Palindromic Substring ([expand around centre](day-15-strings/LongestPalindromicSubstring.java))
- [ ] Roman Number to Integer and vice versa
- [ ] Implement atoi
- [ ] Longest Common Prefix
- [x] Rabin-Karp / Repeated String Match ([RepeatedStringMatch.java](day-15-strings/RepeatedStringMatch.java), uses `String.contains` rather than rolling hashes)

### Day 17: Binary Tree ([file](day-17-binary-tree.js))
- [x] Inorder Traversal
- [x] Preorder Traversal
- [x] Postorder Traversal
- [ ] Morris Inorder Traversal
- [ ] Morris Preorder Traversal
- [x] Left View of a Binary Tree
- [ ] Bottom View of a Binary Tree
- [x] Top View of a Binary Tree (BFS, recursive)
- [ ] Preorder, inorder and postorder in a single traversal
- [ ] Vertical Order Traversal
- [ ] Root to Node Path in a Binary Tree
- [ ] Maximum Width of a Binary Tree
- Extra: Right View of a Binary Tree

### Day 18: Binary Tree Part 2 ([file](day-18-binary-tree-part-2.js))
- [x] Level Order Traversal
- [ ] Height of a Binary Tree
- [ ] Diameter of a Binary Tree
- [x] Check if a Binary Tree is height-balanced (two versions)
- [x] LCA in a Binary Tree
- [x] Check if two trees are identical
- [ ] Zig Zag Traversal
- [x] Boundary Traversal

### Day 19: Binary Tree Part 3 ([file](day-19-binary-tree-part-3.js))
- [x] Maximum Path Sum
- [x] Construct a Binary Tree from Inorder and Preorder
- [x] Construct a Binary Tree from Inorder and Postorder
- [ ] Symmetric Binary Tree (is the tree a mirror of itself?)
- [x] Flatten a Binary Tree to a Linked List
- [x] Check the Children Sum Property
- Extra: Mirror (invert) a Binary Tree

### Day 20: Binary Search Tree ([file](day-20-binary-search-tree.js))
- [x] Populate Next Right Pointers of a tree
- [x] Search in a BST
- [x] Convert a sorted array to a BST
- [x] Construct a BST from its preorder traversal
- [x] Check if a tree is a BST
- [x] LCA in a BST
- [x] Inorder predecessor / successor of a key in a BST

### Day 21: Binary Search Tree Part 2 ([file](day-21-binary-search-tree-part-2.js))
- [x] Floor in a BST
- [x] Ceil in a BST
- [x] K-th smallest element in a BST
- [x] K-th largest element in a BST
- [ ] Two Sum in a BST
- [ ] BST Iterator
- [ ] Size of the largest BST in a Binary Tree
- [x] Serialize and Deserialize a Binary Tree
- Extra: Maximum Sum BST in a Binary Tree (LeetCode 1373, a variant of "largest BST")

### Day 23: Graph ([file](day-23-graph.js))
- [ ] Clone a Graph
- [x] DFS
- [x] BFS
- [x] Detect a cycle in an undirected graph (DFS)
- [x] Detect a cycle in an undirected graph (BFS)
- [ ] Detect a cycle in a directed graph (DFS)
- [ ] Detect a cycle in a directed graph (BFS)
- [x] Topological Sort (BFS, Kahn's algorithm)
- [x] Topological Sort (DFS)
- [ ] Number of Islands
- [ ] Bipartite check (BFS)
- [ ] Bipartite check (DFS)

### Day 24: Graph Part 2 ([file](day-24-graph-part-2.js))
- [x] Strongly Connected Components (Kosaraju's algorithm)
- [ ] Dijkstra's Algorithm
- [ ] Bellman-Ford Algorithm
- [ ] Floyd-Warshall Algorithm
- [ ] MST using Prim's Algorithm
- [ ] MST using Kruskal's Algorithm
