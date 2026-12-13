# 08 · Trees: questions (assignments 20, 21 and 23)

Solved in [`solutions.js`](solutions.js) (run it with `node solutions.js`); assignment 20 had titles only:

- Level order traversal (`levelOrder`)
- Level order successor of a node (`levelOrderSuccessor`)
- Cousins in a binary tree (`isCousins`)

The questions below are open practice problems.

## Assignment 21

### Question 1

You are given a binary tree. The binary tree is represented using the TreeNode class. Each TreeNode has an integer value and left and right children, represented using the TreeNode class itself. Convert this binary tree into a binary search tree.

Input:

```text
        10
       /   \
     2      7
   /   \
 8      4
```

Output:

```text
        8
      /   \
    4     10
  /   \
2      7
```

### Question 2

Given a Binary Search Tree with all unique values and two keys. Find the distance between two nodes in BST. The given keys always exist in BST.

Example:

Consider the following BST:

**Input-1:**

n = 9

values = [8, 3, 1, 6, 4, 7, 10, 14,13]

node-1 = 6

node-2 = 14

**Output-1:**

The distance between the two keys = 4

**Input-2:**

n = 9

values = [8, 3, 1, 6, 4, 7, 10, 14,13]

node-1 = 3

node-2 = 4

**Output-2:**

The distance between the two keys = 2

### Question 3

Write a program to convert a binary tree to a doubly linked list.

Input:

```text
        10
       /   \
     5     20
           /   \
        30     35
```

Output:

5 10 30 20 35

### Question 4

Write a program to connect nodes at the same level.

Input:

```text
        1
      /   \
    2      3
  /   \   /   \
4     5 6    7
```

Output:

1 → -1

2 → 3

3 → -1

4 → 5

5 → 6

6 → 7

7 → -1

## Assignment 20

### Question 1

Given a binary tree, your task is to find subtree with maximum sum in tree.

Examples:

Input1 :

```text
       1
     /   \
   2      3
  / \    / \
4   5  6   7
```

Output1 : 28

As all the tree elements are positive, the largest subtree sum is equal to sum of all tree elements.

Input2 :

```text
       1
     /    \
  -2      3
  / \    /  \
4   5  -6   2
```

Output2 : 7

Subtree with largest sum is :

```text
 -2
 / \
4   5
```

Also, entire tree sum is also 7.

### Question 2

Construct the BST (Binary Search Tree) from its given level order traversal.

Example:

Input: arr[] = {7, 4, 12, 3, 6, 8, 1, 5, 10}

Output: BST:

```text
            7
         /    \
       4     12
     /  \     /
    3   6  8
   /    /     \
 1    5      10
```

### Question 3

Given an array of size n. The problem is to check whether the given array can represent the level order traversal of a Binary Search Tree or not.

Examples:

Input1 : arr[] = {7, 4, 12, 3, 6, 8, 1, 5, 10}

Output1 : Yes

For the given arr[], the Binary Search Tree is:

```text
            7
         /    \
       4     12
     /  \     /
    3   6  8
   /    /     \
 1    5      10
```

Input2 : arr[] = {11, 6, 13, 5, 12, 10}

Output2 : No

The given arr[] does not represent the level order traversal of a BST.

## Assignment 21

### Question 1

You are given a binary tree. The binary tree is represented using the TreeNode class. Each TreeNode has an integer value and left and right children, represented using the TreeNode class itself. Convert this binary tree into a binary search tree.

Input:

```text
        10
       /   \
     2      7
   /   \
 8      4
```

Output:

```text
        8
      /   \
    4     10
  /   \
2      7
```

### Question 2

Given a Binary Search Tree with all unique values and two keys. Find the distance between two nodes in BST. The given keys always exist in BST.

Example:

Consider the following BST:

**Input-1:**

n = 9

values = [8, 3, 1, 6, 4, 7, 10, 14,13]

node-1 = 6

node-2 = 14

**Output-1:**

The distance between the two keys = 4

**Input-2:**

n = 9

values = [8, 3, 1, 6, 4, 7, 10, 14,13]

node-1 = 3

node-2 = 4

**Output-2:**

The distance between the two keys = 2

### Question 3

Write a program to convert a binary tree to a doubly linked list.

Input:

```text
        10
       /   \
     5     20
           /   \
        30     35
```

Output:

5 10 30 20 35

### Question 4

Write a program to connect nodes at the same level.

Input:

```text
        1
      /   \
    2      3
  /   \   /   \
4     5 6    7
```

Output:

1 → -1

2 → 3

3 → -1

4 → 5

5 → 6

6 → 7

7 → -1

## Assignment 23

### Question 1

Given preorder of a binary tree, calculate its **[depth(or height)](https://www.geeksforgeeks.org/write-a-c-program-to-find-the-maximum-depth-or-height-of-a-tree/)** [starting from depth 0]. The preorder is given as a string with two possible characters.

1. ‘l’ denotes the leaf
2. ‘n’ denotes internal node

The given tree can be seen as a full binary tree where every node has 0 or two children. The two children of a node can ‘n’ or ‘l’ or mix of both.

**Examples :**

Input  : nlnll

Output : 2

Explanation :

![diagram](https://media.geeksforgeeks.org/wp-content/uploads/btree1.png)

Input  : nlnnlll

Output : 3

![diagram](https://media.geeksforgeeks.org/wp-content/uploads/dia2.png)

### Question 2

Given a Binary tree, the task is to print the **left view** of the Binary Tree. The left view of a Binary Tree is a set of leftmost nodes for every level.

**Examples:**

***Input:***

```text
            4
          /   \
        5     2
             /   \
            3     1
           /  \
          6    7
```

***Output:** 4 5 3 6*

**Explanation:**

![diagram](https://media.geeksforgeeks.org/wp-content/cdn-uploads/left-view.png)

***Input:***

```text
                    1
                  /   \
                2       3
                 \
                   4
                     \
                        5
                           \
                             6
```

**Output:** 1 2 4 5 6

### Question 3

Given a Binary Tree, print the Right view of it.

The right view of a Binary Tree is a set of nodes visible when the tree is visited from the Right side.

**Examples:**

**Input:**

```text
         1
      /     \
   2         3
/   \       /  \
4     5   6    7
             \
               8
```

**Output**:

Right view of the tree is 1 3 7 8

**Input:**

```text
         1
       /
    8
  /
7
```

**Output**:

Right view of the tree is 1 8 7

### Question 4

Given a Binary Tree, The task is to print the **bottom view** from left to right. A node **x** is there in output if x is the bottommost node at its horizontal distance. The horizontal distance of the left child of a node x is equal to a horizontal distance of x minus 1, and that of a right child is the horizontal distance of x plus 1.

**Examples:**

**Input:**

```text
             20
           /     \
        8         22
    /      \         \
5         3        25
        /    \
   10       14
```

**Output:** 5, 10, 3, 14, 25.

**Input:**

```text
             20
           /     \
        8         22
    /      \      /   \
 5         3    4     25
         /    \
     10       14
```

**Output:**

5 10 4 14 25.

**Explanation:**

If there are multiple bottom-most nodes for a horizontal distance from the root, then print the later one in the level traversal.

**3 and 4** are both the bottom-most nodes at a horizontal distance of 0, we need to print 4.
