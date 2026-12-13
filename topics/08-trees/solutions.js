// Topic 08: binary trees.
// Run: node topics/08-trees/solutions.js
// Full problem statements: ./questions.md

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

/**
 * Binary Tree Level Order Traversal (LeetCode 102)
 * Return the node values level by level.
 * Approach: BFS with a queue, processing one level (the current queue size) at a time.
 * A read index replaces queue.shift() so each dequeue is O(1).
 * Time O(n), Space O(n).
 */
function levelOrder(root) {
  if (!root) return [];
  const result = [];
  const queue = [root];
  let head = 0;
  while (head < queue.length) {
    const levelEnd = queue.length;
    const level = [];
    while (head < levelEnd) {
      const node = queue[head++];
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    result.push(level);
  }
  return result;
}

/**
 * Level order successor of a node.
 * Return the node that comes right after the first node with value `key` in a
 * level order traversal, or null if there is none.
 * Approach: BFS; once the key has been dequeued, the next dequeued node is the answer.
 * Fixed: the old version used a commented-out `currentnode` and never dequeued.
 * Time O(n), Space O(n) for the queue.
 */
function levelOrderSuccessor(root, key) {
  if (!root) return null;
  const queue = [root];
  let found = false;
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    if (found) return node;
    if (node.val === key) found = true;
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return null;
}

/**
 * Cousins in Binary Tree (LeetCode 993)
 * Two nodes are cousins if they are on the same depth but have different parents.
 * Approach: one DFS records the depth and parent of x and y, then compare.
 * Fixed: the old version passed node objects into a helper that compared them
 * with node values, so the depths were always -1.
 * Time O(n), Space O(h) for the recursion.
 */
function isCousins(root, x, y) {
  const info = {};
  (function dfs(node, parent, depth) {
    if (!node) return;
    if (node.val === x || node.val === y) info[node.val] = { parent, depth };
    dfs(node.left, node, depth + 1);
    dfs(node.right, node, depth + 1);
  })(root, null, 0);
  const a = info[x];
  const b = info[y];
  return Boolean(a && b) && a.depth === b.depth && a.parent !== b.parent;
}

module.exports = { TreeNode, levelOrder, levelOrderSuccessor, isCousins };

if (require.main === module) {
  //        1
  //      /   \
  //     2     3
  //    / \     \
  //   4   5     6
  const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3, null, new TreeNode(6)));
  console.log('levelOrder ->', JSON.stringify(levelOrder(root))); // [[1],[2,3],[4,5,6]]
  console.log('levelOrderSuccessor(3) ->', levelOrderSuccessor(root, 3).val); // 4
  console.log('levelOrderSuccessor(6) ->', levelOrderSuccessor(root, 6)); // null
  console.log('isCousins(4, 6) ->', isCousins(root, 4, 6)); // true
  console.log('isCousins(2, 3) ->', isCousins(root, 2, 3)); // false (siblings)
  console.log('isCousins(4, 5) ->', isCousins(root, 4, 5)); // false (siblings)
}
