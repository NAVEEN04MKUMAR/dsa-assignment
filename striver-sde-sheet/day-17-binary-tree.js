// Striver's SDE Sheet - Day 17: Binary Tree
// Run: node striver-sde-sheet/day-17-binary-tree.js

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
// Depth-first traversals. Each is Time: O(n)   Space: O(h) recursion stack
// ---------------------------------------------------------------------------

// Inorder (left, node, right): visits a node after its whole left subtree.
function inorder(root, out = []) {
  if (root === null) return out;
  inorder(root.left, out);
  out.push(root.val);
  inorder(root.right, out);
  return out;
}

// Preorder (node, left, right): the root is visited before its children.
function preorder(root, out = []) {
  if (root === null) return out;
  out.push(root.val);
  preorder(root.left, out);
  preorder(root.right, out);
  return out;
}

// Postorder (left, right, node): the root is visited after its children.
function postorder(root, out = []) {
  if (root === null) return out;
  postorder(root.left, out);
  postorder(root.right, out);
  out.push(root.val);
  return out;
}

// ---------------------------------------------------------------------------
// Left View: first node of every level. Recursive preorder (left first) that
// records a node when it is the first one reached at a new level.
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------
function leftView(root) {
  const result = [];
  let maxLevel = 0;
  function visit(node, level) {
    if (node === null) return;
    if (maxLevel < level) {
      result.push(node.val);
      maxLevel = level;
    }
    visit(node.left, level + 1);
    visit(node.right, level + 1);
  }
  visit(root, 1);
  return result;
}

// ---------------------------------------------------------------------------
// Right View: same idea, visiting the right child first.
// (This was labelled "Bottom view" in the original notes; it computes the right view.)
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------
function rightView(root) {
  const result = [];
  let maxLevel = 0;
  function visit(node, level) {
    if (node === null) return;
    if (maxLevel < level) {
      result.push(node.val);
      maxLevel = level;
    }
    visit(node.right, level + 1);
    visit(node.left, level + 1);
  }
  visit(root, 1);
  return result;
}

// ---------------------------------------------------------------------------
// Top View: for every horizontal distance (hd) keep the first node seen.
// ---------------------------------------------------------------------------

// Level-order (BFS): the first node reached for an hd is the topmost one.
// Time: O(n log n) (sorting the hds)   Space: O(n)
function topView(root) {
  if (root === null) return [];
  const map = new Map(); // hd -> value
  const queue = [[root, 0]];
  while (queue.length !== 0) {
    const [node, hd] = queue.shift();
    if (!map.has(hd)) map.set(hd, node.val);
    if (node.left) queue.push([node.left, hd - 1]);
    if (node.right) queue.push([node.right, hd + 1]);
  }
  return [...map.entries()].sort((a, b) => a[0] - b[0]).map(([, value]) => value);
}

// Recursive: keep, for every hd, the node with the smallest level.
// Time: O(n log n)   Space: O(n)
function topViewRecursive(root) {
  const map = new Map(); // hd -> { value, level }
  function fillMap(node, hd, level) {
    if (node === null) return;
    // fixed: compared the stored level with 1 instead of the current level
    if (!map.has(hd) || map.get(hd).level > level) map.set(hd, { value: node.val, level });
    fillMap(node.left, hd - 1, level + 1);
    fillMap(node.right, hd + 1, level + 1);
  }
  fillMap(root, 0, 0);
  // fixed: keys are numbers, so sort by a - b (a[0] - b[0] is NaN)
  return [...map.keys()].sort((a, b) => a - b).map((hd) => map.get(hd).value);
}

module.exports = {
  TreeNode,
  buildTree,
  inorder,
  preorder,
  postorder,
  leftView,
  rightView,
  topView,
  topViewRecursive,
};

if (require.main === module) {
  // Perfect tree with values 1..15 in level order.
  const root = buildTree(Array.from({ length: 15 }, (_, i) => i + 1));
  console.log('Inorder:  ', inorder(root).join(' '));
  console.log('Preorder: ', preorder(root).join(' '));
  console.log('Postorder:', postorder(root).join(' '));
  console.log('Left view: ', leftView(root).join(' ')); // 1 2 4 8
  console.log('Right view:', rightView(root).join(' ')); // 1 3 7 15

  //        1
  //      /   \
  //     2     3
  //      \
  //       4
  //        \
  //         5
  const skewed = buildTree([1, 2, 3, null, 4, null, null, null, 5]);
  console.log('Top view (BFS):      ', topView(skewed).join(' ')); // 2 1 3
  console.log('Top view (recursive):', topViewRecursive(skewed).join(' ')); // 2 1 3
  console.log('Top view of 1..15:   ', topView(root).join(' ')); // 8 4 2 1 3 7 15
}
