// Striver's SDE Sheet - Day 21: Binary Search Tree Part 2
// Run: node striver-sde-sheet/day-21-binary-search-tree-part-2.js

class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

function inorder(root, out = []) {
  if (!root) return out;
  inorder(root.left, out);
  out.push(root.val);
  inorder(root.right, out);
  return out;
}

function insertBST(root, val) {
  if (!root) return new TreeNode(val);
  if (val < root.val) root.left = insertBST(root.left, val);
  else root.right = insertBST(root.right, val);
  return root;
}

function buildBST(values) {
  return values.reduce((root, v) => insertBST(root, v), null);
}

// ---------------------------------------------------------------------------
// Floor in a BST: largest value <= key (null if none).
// Time: O(h)   Space: O(1)
// ---------------------------------------------------------------------------
function floorInBST(root, key) {
  let floor = null;
  while (root) {
    if (root.val === key) return root.val;
    if (root.val > key) {
      root = root.left;
    } else {
      floor = root.val;
      root = root.right;
    }
  }
  return floor;
}

// ---------------------------------------------------------------------------
// Ceil in a BST: smallest value >= key (null if none).
// Time: O(h)   Space: O(1)
// ---------------------------------------------------------------------------
function ceilInBST(root, key) {
  let ceil = null;
  while (root) {
    if (root.val === key) return root.val;
    if (root.val < key) {
      root = root.right;
    } else {
      ceil = root.val;
      root = root.left;
    }
  }
  return ceil;
}

// ---------------------------------------------------------------------------
// K-th smallest and K-th largest element in a BST.
// Inorder visits values in increasing order, reverse inorder in decreasing
// order; stop at the k-th visited node.
// Time: O(n) worst case   Space: O(h)
// ---------------------------------------------------------------------------
function kthSmallest(root, k) {
  const state = { counter: 0, answer: null }; // fixed: a number argument cannot be incremented by reference
  function visit(node) {
    if (!node || state.counter >= k) return;
    visit(node.left);
    state.counter++;
    if (state.counter === k) {
      state.answer = node.val;
      return;
    }
    visit(node.right);
  }
  visit(root);
  return state.answer;
}

function kthLargest(root, k) {
  const state = { counter: 0, answer: null };
  function visit(node) {
    if (!node || state.counter >= k) return;
    visit(node.right);
    state.counter++;
    if (state.counter === k) {
      state.answer = node.val;
      return;
    }
    visit(node.left);
  }
  visit(root);
  return state.answer;
}

// ---------------------------------------------------------------------------
// Maximum Sum BST in a Binary Tree (LeetCode 1373, a variation of "largest BST
// in a binary tree"): every subtree reports [isBST, sum, min, max]; a node is
// a BST when both children are BSTs and leftMax < node < rightMin.
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------
function maxSumBST(root) {
  let maxSum = 0;
  function traverse(node) {
    if (!node) return [true, 0, Infinity, -Infinity];
    const [leftValid, leftSum, leftMin, leftMax] = traverse(node.left);
    const [rightValid, rightSum, rightMin, rightMax] = traverse(node.right);
    if (leftValid && rightValid && node.val > leftMax && node.val < rightMin) {
      const sum = leftSum + rightSum + node.val;
      maxSum = Math.max(maxSum, sum);
      return [true, sum, Math.min(node.val, leftMin), Math.max(node.val, rightMax)];
    }
    return [false, 0, -Infinity, Infinity];
  }
  traverse(root);
  return maxSum;
}

// ---------------------------------------------------------------------------
// Serialize and Deserialize a Binary Tree using level order, '#' for null.
// Time: O(n) (O(n^2) here because Array.shift is O(n))   Space: O(n)
// ---------------------------------------------------------------------------
function serialize(root) {
  if (!root) return '';
  let s = '';
  const q = [root];
  while (q.length > 0) {
    const cur = q.shift();
    if (cur === null) {
      s += '#,';
    } else {
      s += `${cur.val},`;
      q.push(cur.left);
      q.push(cur.right);
    }
  }
  return s;
}

function deserialize(data) {
  if (data === '') return null;
  // fixed: the trailing comma produced an empty token that became a NaN node
  const s = data.split(',').filter((token) => token !== '');
  let idx = 0;
  const root = new TreeNode(parseInt(s[idx++], 10));
  const q = [root];
  while (q.length > 0 && idx < s.length) {
    const node = q.shift();
    const leftVal = s[idx++];
    if (leftVal !== undefined && leftVal !== '#') {
      node.left = new TreeNode(parseInt(leftVal, 10));
      q.push(node.left);
    }
    const rightVal = s[idx++];
    if (rightVal !== undefined && rightVal !== '#') {
      node.right = new TreeNode(parseInt(rightVal, 10));
      q.push(node.right);
    }
  }
  return root;
}

module.exports = {
  TreeNode,
  inorder,
  buildBST,
  floorInBST,
  ceilInBST,
  kthSmallest,
  kthLargest,
  maxSumBST,
  serialize,
  deserialize,
};

if (require.main === module) {
  const bst = buildBST([8, 4, 12, 2, 6, 10, 14]);
  console.log('Floor of 5:', floorInBST(bst, 5), '| ceil of 5:', ceilInBST(bst, 5)); // 4 | 6

  const kTree = buildBST([10, 5, 13, 3, 6, 11, 14, 2, 4, 9]);
  console.log('BST inorder:', inorder(kTree).join(' '));
  console.log('k=3 -> smallest:', kthSmallest(kTree, 3), 'largest:', kthLargest(kTree, 3)); // 4 11

  //       1
  //      / \
  //     4   3
  //    / \   \
  //   2   5   7
  const t = new TreeNode(1);
  t.left = new TreeNode(4);
  t.right = new TreeNode(3);
  t.left.left = new TreeNode(2);
  t.left.right = new TreeNode(5);
  t.right.right = new TreeNode(7);
  console.log('Max sum BST:', maxSumBST(t)); // 11 (subtree 4,2,5)

  const s = new TreeNode(1);
  s.left = new TreeNode(2);
  s.right = new TreeNode(3);
  s.right.left = new TreeNode(4);
  s.right.right = new TreeNode(5);
  const encoded = serialize(s);
  console.log('Serialized:', encoded);
  console.log('Inorder after deserialize:', inorder(deserialize(encoded)).join(' '), '| original:', inorder(s).join(' '));
}
