// Striver's SDE Sheet - Day 18: Binary Tree Part 2
// Run: node striver-sde-sheet/day-18-binary-tree-part-2.js

class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

// Builds a tree from a level-order array where null means "no node".
function buildTree(values) {
  if (!values.length || values[0] === null) return null;
  const root = new TreeNode(values[0]);
  const queue = [root];
  let i = 1;
  while (queue.length && i < values.length) {
    const node = queue.shift();
    if (i < values.length && values[i] !== null) {
      node.left = new TreeNode(values[i]);
      queue.push(node.left);
    }
    i++;
    if (i < values.length && values[i] !== null) {
      node.right = new TreeNode(values[i]);
      queue.push(node.right);
    }
    i++;
  }
  return root;
}

// ---------------------------------------------------------------------------
// Level Order Traversal: BFS with a queue; enqueue the children of the front
// node, then dequeue it into the answer.
// Time: O(n)   Space: O(n)
// ---------------------------------------------------------------------------
function levelOrder(root) {
  const result = [];
  if (!root) return result;
  const queue = [root];
  while (queue.length > 0) {
    const node = queue.shift();
    if (node.left !== null) queue.push(node.left);
    if (node.right !== null) queue.push(node.right);
    result.push(node.val);
  }
  return result;
}

// ---------------------------------------------------------------------------
// Check if a Binary Tree is height-balanced: dfsHeight returns -1 as soon as
// any subtree is unbalanced, otherwise the height. One pass over the tree.
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------

// Version 1: return early after each child.
function dfsHeightEarlyExit(root) {
  if (root === null) return 0;
  const leftHeight = dfsHeightEarlyExit(root.left);
  if (leftHeight === -1) return -1;
  const rightHeight = dfsHeightEarlyExit(root.right);
  if (rightHeight === -1) return -1;
  // fixed: was Math.abs(leftHeight - rightHeight > 1), which never detected imbalance
  if (Math.abs(leftHeight - rightHeight) > 1) return -1;
  return Math.max(leftHeight, rightHeight) + 1;
}

function isBalancedEarlyExit(root) {
  return dfsHeightEarlyExit(root) !== -1;
}

// Version 2: one combined check after both children.
function dfsHeight(root) {
  if (root === null) return 0;
  const leftHeight = dfsHeight(root.left);
  const rightHeight = dfsHeight(root.right);
  if (leftHeight === -1 || rightHeight === -1 || Math.abs(leftHeight - rightHeight) > 1) return -1;
  return Math.max(leftHeight, rightHeight) + 1;
}

function isBalanced(root) {
  return dfsHeight(root) !== -1;
}

// ---------------------------------------------------------------------------
// Lowest Common Ancestor in a Binary Tree: if p and q are found in different
// subtrees the current node is the LCA; otherwise pass up the non-null side.
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (!left) return right;
  if (!right) return left;
  return root;
}

// ---------------------------------------------------------------------------
// Check if two trees are identical (same shape and values).
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------
function isIdentical(node1, node2) {
  if (node1 === null && node2 === null) return true;
  if (node1 === null || node2 === null) return false;
  return node1.val === node2.val
    && isIdentical(node1.left, node2.left)
    && isIdentical(node1.right, node2.right);
}

// ---------------------------------------------------------------------------
// Boundary Traversal (anticlockwise): root, left boundary (no leaves),
// all leaves left to right, right boundary (no leaves) in reverse.
// Time: O(n)   Space: O(h) + output
// ---------------------------------------------------------------------------
function isLeaf(node) {
  return !node.left && !node.right;
}

// go left when possible, otherwise right
function addLeftBoundary(root, res) {
  let cur = root.left;
  while (cur !== null) {
    if (!isLeaf(cur)) res.push(cur.val);
    cur = cur.left !== null ? cur.left : cur.right;
  }
}

// go right when possible, otherwise left; added in reverse order
function addRightBoundary(root, res) {
  let cur = root.right;
  const tmp = [];
  while (cur !== null) {
    if (!isLeaf(cur)) tmp.push(cur.val); // fixed: pushed straight into res, so it was never reversed
    cur = cur.right !== null ? cur.right : cur.left;
  }
  for (let i = tmp.length - 1; i >= 0; i--) res.push(tmp[i]);
}

function addLeaves(root, res) {
  if (isLeaf(root)) {
    res.push(root.val);
    return;
  }
  if (root.left) addLeaves(root.left, res);
  if (root.right) addLeaves(root.right, res);
}

function boundaryTraversal(root) {
  const ans = [];
  if (!root) return ans;
  if (!isLeaf(root)) ans.push(root.val);
  addLeftBoundary(root, ans);
  addLeaves(root, ans);
  addRightBoundary(root, ans);
  return ans;
}

module.exports = {
  TreeNode,
  buildTree,
  levelOrder,
  isBalancedEarlyExit,
  isBalanced,
  lowestCommonAncestor,
  isIdentical,
  boundaryTraversal,
};

if (require.main === module) {
  console.log('Level order:', levelOrder(buildTree([3, 9, 20, null, null, 15, 7])).join(' ')); // 3 9 20 15 7

  const balanced = buildTree([1, 2, 3, 4, 5, null, 6]);
  const unbalanced = buildTree([1, 2, null, 3, null, 4]);
  console.log('Balanced? (v1/v2):', isBalancedEarlyExit(balanced), isBalanced(balanced)); // true true
  console.log('Unbalanced? (v1/v2):', isBalancedEarlyExit(unbalanced), isBalanced(unbalanced)); // false false

  const tree = buildTree([1, 2, 3, 4, 5, null, 6]);
  console.log('LCA of 4 and 5:', lowestCommonAncestor(tree, tree.left.left, tree.left.right).val); // 2
  console.log('LCA of 4 and 6:', lowestCommonAncestor(tree, tree.left.left, tree.right.right).val); // 1

  console.log('Identical:', isIdentical(buildTree([1, 2, 3, null, null, 4, 5]), buildTree([1, 2, 3, null, null, 4, 5]))); // true
  console.log('Identical:', isIdentical(buildTree([1, 2, 3]), buildTree([1, 3, 2]))); // false

  //            1
  //          /   \
  //         2     7
  //        /       \
  //       3         8
  //      /           \
  //     4             9
  //    /             /
  //   5            10
  const b = new TreeNode(1);
  b.left = new TreeNode(2);
  b.left.left = new TreeNode(3);
  b.left.left.left = new TreeNode(4);
  b.left.left.left.left = new TreeNode(5);
  b.right = new TreeNode(7);
  b.right.right = new TreeNode(8);
  b.right.right.right = new TreeNode(9);
  b.right.right.right.left = new TreeNode(10);
  console.log('Boundary traversal:', boundaryTraversal(b).join(' ')); // 1 2 3 4 5 10 9 8 7
}
