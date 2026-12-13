// Striver's SDE Sheet - Day 20: Binary Search Tree
// Run: node striver-sde-sheet/day-20-binary-search-tree.js

class TreeNode {
  constructor(val, left = null, right = null, next = null) {
    this.val = val;
    this.left = left;
    this.right = right;
    this.next = next; // only used by connect()
  }
}

function inorder(root, out = []) {
  if (!root) return out;
  inorder(root.left, out);
  out.push(root.val);
  inorder(root.right, out);
  return out;
}

// Inserts values one by one into a BST (helper for the demos).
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
// Populating Next Right Pointers in each node of a perfect binary tree.
// Walk each level using the next pointers already set on that level:
// left.next = right, and right.next = curr.next.left.
// Time: O(n)   Space: O(1)
// ---------------------------------------------------------------------------
function connect(root) {
  if (!root) return null;
  let levelStart = root;
  while (levelStart !== null) {
    let curr = levelStart;
    while (curr !== null) {
      if (curr.left !== null) curr.left.next = curr.right;
      if (curr.right !== null && curr.next !== null) curr.right.next = curr.next.left;
      curr = curr.next; // next node on the same level
    }
    levelStart = levelStart.left; // fixed: was levelStart.next, which never left the root level
  }
  return root;
}

// ---------------------------------------------------------------------------
// Search in a BST: go left or right depending on the comparison.
// Time: O(h)   Space: O(h) recursion
// ---------------------------------------------------------------------------
function searchBST(root, val) {
  if (!root || root.val === val) return root;
  return val < root.val ? searchBST(root.left, val) : searchBST(root.right, val);
}

// ---------------------------------------------------------------------------
// Convert a sorted array into a height-balanced BST: the middle element is the
// root, recurse on the two halves.
// Time: O(n)   Space: O(log n)
// ---------------------------------------------------------------------------
function sortedArrayToBST(nums) {
  if (!nums || !nums.length) return null;
  function build(start, end) {
    if (start > end) return null;
    const mid = Math.floor((start + end) / 2);
    const node = new TreeNode(nums[mid]);
    node.left = build(start, mid - 1);
    node.right = build(mid + 1, end);
    return node;
  }
  return build(0, nums.length - 1);
}

// ---------------------------------------------------------------------------
// Construct a BST from its preorder traversal: the first element is the root,
// the following smaller elements form the left subtree, the rest the right.
// Time: O(n^2) worst case (linear scan per node)   Space: O(h)
// ---------------------------------------------------------------------------
function bstFromPreorder(preorder) {
  if (!preorder || preorder.length === 0) return null;
  function build(start, end) {
    if (start > end) return null;
    const root = new TreeNode(preorder[start]);
    let i = start + 1;
    while (i <= end && preorder[i] <= root.val) i++;
    root.left = build(start + 1, i - 1);
    root.right = build(i, end);
    return root;
  }
  return build(0, preorder.length - 1);
}

// ---------------------------------------------------------------------------
// Validate a BST: its inorder traversal must be strictly increasing.
// Time: O(n)   Space: O(n)
// ---------------------------------------------------------------------------
function isValidBST(root) {
  const values = inorder(root);
  // fixed: the loop used inordertraversal.length (the function's arity) instead of the array length
  for (let i = 1; i < values.length; i++) {
    if (values[i] <= values[i - 1]) return false;
  }
  return true;
}

// ---------------------------------------------------------------------------
// Lowest Common Ancestor in a BST: if both values are smaller go left, if both
// are larger go right, otherwise the current node splits them.
// Time: O(h)   Space: O(h)
// ---------------------------------------------------------------------------
function lcaBST(root, p, q) {
  if (root === null || p === null || q === null) return null;
  // fixed: the first check used > as well, so the left branch was never taken
  if (p.val < root.val && q.val < root.val) return lcaBST(root.left, p, q);
  if (p.val > root.val && q.val > root.val) return lcaBST(root.right, p, q);
  return root;
}

// ---------------------------------------------------------------------------
// Inorder predecessor and successor of a key in a BST.
// While searching, a node larger than key is a successor candidate and a
// smaller one is a predecessor candidate; at the key, use the rightmost node
// of the left subtree / leftmost node of the right subtree.
// Time: O(h)   Space: O(1)
// ---------------------------------------------------------------------------
function findPredecessorAndSuccessor(root, key) {
  let predecessor = null;
  let successor = null;
  while (root) {
    if (root.val === key) {
      if (root.left) {
        predecessor = root.left;
        while (predecessor.right) predecessor = predecessor.right;
      }
      if (root.right) {
        successor = root.right;
        while (successor.left) successor = successor.left;
      }
      break;
    } else if (root.val > key) {
      successor = root;
      root = root.left;
    } else {
      predecessor = root;
      root = root.right;
    }
  }
  return { predecessor, successor };
}

module.exports = {
  TreeNode,
  inorder,
  buildBST,
  connect,
  searchBST,
  sortedArrayToBST,
  bstFromPreorder,
  isValidBST,
  lcaBST,
  findPredecessorAndSuccessor,
};

if (require.main === module) {
  // perfect tree 1..7 for connect()
  const nodes = Array.from({ length: 7 }, (_, i) => new TreeNode(i + 1));
  for (let i = 0; i < 3; i++) {
    nodes[i].left = nodes[2 * i + 1];
    nodes[i].right = nodes[2 * i + 2];
  }
  connect(nodes[0]);
  const levels = [];
  for (let start = nodes[0]; start; start = start.left) {
    const level = [];
    for (let n = start; n; n = n.next) level.push(n.val);
    levels.push(level.join(' -> ') + ' -> null');
  }
  console.log('Next pointers by level:', levels.join(' | '));

  const bst = buildBST([4, 2, 7, 1, 3]);
  console.log('Search 1:', inorder(searchBST(bst, 1)).join(' '), '| search 5:', searchBST(bst, 5)); // 1 | null

  console.log('Sorted array -> BST, inorder:', inorder(sortedArrayToBST([1, 2, 3, 4, 5])).join(' '));
  console.log('BST from preorder [8,5,1,7,10,12], inorder:', inorder(bstFromPreorder([8, 5, 1, 7, 10, 12])).join(' '));

  const notBst = new TreeNode(2, new TreeNode(1), new TreeNode(3, new TreeNode(1), new TreeNode(4)));
  console.log('Valid BST? valid:', isValidBST(bst), '| invalid:', isValidBST(notBst)); // true | false

  const lcaTree = buildBST([6, 2, 8, 0, 4, 7, 9, 3, 5]);
  const p = searchBST(lcaTree, 2);
  const q = searchBST(lcaTree, 4);
  const r = searchBST(lcaTree, 8);
  console.log('LCA(2,4):', lcaBST(lcaTree, p, q).val, '| LCA(2,8):', lcaBST(lcaTree, p, r).val); // 2 | 6

  const { predecessor, successor } = findPredecessorAndSuccessor(buildBST([20, 15, 25, 10, 17, 23, 30]), 17);
  console.log('Key 17 -> predecessor:', predecessor ? predecessor.val : null, 'successor:', successor ? successor.val : null); // 15 20
}
