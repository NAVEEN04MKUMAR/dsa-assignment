// Striver's SDE Sheet - Day 19: Binary Tree Part 3
// Run: node striver-sde-sheet/day-19-binary-tree-part-3.js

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

function preorder(root, out = []) {
  if (!root) return out;
  out.push(root.val);
  preorder(root.left, out);
  preorder(root.right, out);
  return out;
}

// ---------------------------------------------------------------------------
// Maximum Path Sum: at each node, the best path through it is
// node + max(0, best left branch) + max(0, best right branch); the value
// returned upward may use only one branch.
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------
function maxPathSum(root) {
  let maxi = -Infinity;
  function findMaxPathSum(node) {
    if (node === null) return 0;
    const leftMaxPath = Math.max(0, findMaxPathSum(node.left));
    const rightMaxPath = Math.max(0, findMaxPathSum(node.right));
    maxi = Math.max(maxi, leftMaxPath + rightMaxPath + node.val);
    return Math.max(leftMaxPath, rightMaxPath) + node.val;
  }
  findMaxPathSum(root);
  return maxi;
}

// ---------------------------------------------------------------------------
// Construct a Binary Tree from Preorder and Inorder: preorder[preStart] is the
// root; its index in inorder (looked up in a map) splits the left/right
// subtrees.
// Time: O(n)   Space: O(n) map + O(h) recursion
// ---------------------------------------------------------------------------
function buildTreeFromPreIn(preorderArr, inorderArr) {
  const inMap = new Map();
  inorderArr.forEach((val, index) => inMap.set(val, index));

  function helper(preStart, preEnd, inStart, inEnd) {
    if (preStart > preEnd || inStart > inEnd) return null;
    const root = new TreeNode(preorderArr[preStart]);
    const inRoot = inMap.get(root.val);
    const numsLeft = inRoot - inStart;
    root.left = helper(preStart + 1, preStart + numsLeft, inStart, inRoot - 1);
    root.right = helper(preStart + numsLeft + 1, preEnd, inRoot + 1, inEnd);
    return root;
  }
  return helper(0, preorderArr.length - 1, 0, inorderArr.length - 1);
}

// ---------------------------------------------------------------------------
// Construct a Binary Tree from Inorder and Postorder: postorder[postEnd] is
// the root.
// Time: O(n)   Space: O(n) map + O(h) recursion
// ---------------------------------------------------------------------------
function buildTreeFromInPost(inorderArr, postorderArr) {
  const inMap = new Map();
  inorderArr.forEach((val, index) => inMap.set(val, index));

  function helper(inStart, inEnd, postStart, postEnd) {
    if (inStart > inEnd || postStart > postEnd) return null;
    const root = new TreeNode(postorderArr[postEnd]);
    const inRoot = inMap.get(root.val);
    if (inRoot === undefined) {
      throw new Error('Invalid input: inorder and postorder do not describe the same tree.');
    }
    const numsLeft = inRoot - inStart;
    // fixed: the left call was missing the postStart argument
    root.left = helper(inStart, inRoot - 1, postStart, postStart + numsLeft - 1);
    root.right = helper(inRoot + 1, inEnd, postStart + numsLeft, postEnd - 1);
    return root;
  }
  return helper(0, inorderArr.length - 1, 0, postorderArr.length - 1);
}

// ---------------------------------------------------------------------------
// Flatten a Binary Tree to a Linked List (preorder, using right pointers):
// visit right, then left, then link the node to the previously visited one.
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------
function flatten(root) {
  let prev = null;
  function traverse(node) {
    if (!node) return;
    traverse(node.right);
    traverse(node.left);
    node.right = prev;
    node.left = null;
    prev = node;
  }
  traverse(root);
  return root;
}

function flattenedToArray(root) {
  const out = [];
  for (let node = root; node; node = node.right) out.push(node.val);
  return out;
}

// ---------------------------------------------------------------------------
// Mirror a Binary Tree: swap the children of every node.
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------
function mirror(root) {
  if (root === null) return root;
  [root.left, root.right] = [root.right, root.left];
  mirror(root.left);
  mirror(root.right);
  return root;
}

// ---------------------------------------------------------------------------
// Children Sum Property: change node values (only increments allowed) so that
// every node equals the sum of its children. Going down, push the larger of
// (node, children sum) to the children; coming back up, set node = sum.
// Time: O(n)   Space: O(h)
// ---------------------------------------------------------------------------
function changeTree(root) {
  if (root === null) return;
  let child = 0;
  if (root.left) child += root.left.val;
  if (root.right) child += root.right.val;

  if (child >= root.val) {
    root.val = child;
  } else {
    // fixed: was `else if`, so the right child was never updated when a left child existed
    if (root.left) root.left.val = root.val;
    if (root.right) root.right.val = root.val;
  }

  changeTree(root.left);
  changeTree(root.right);

  let tot = 0;
  if (root.left) tot += root.left.val;
  if (root.right) tot += root.right.val;
  // fixed: condition checked root.right twice
  if (root.left || root.right) root.val = tot;
}

module.exports = {
  TreeNode,
  inorder,
  preorder,
  maxPathSum,
  buildTreeFromPreIn,
  buildTreeFromInPost,
  flatten,
  flattenedToArray,
  mirror,
  changeTree,
};

if (require.main === module) {
  const t = new TreeNode(1);
  t.left = new TreeNode(2);
  t.right = new TreeNode(3);
  t.left.left = new TreeNode(4);
  t.left.right = new TreeNode(5);
  t.left.right.right = new TreeNode(6);
  t.left.right.right.right = new TreeNode(7);
  console.log('Max path sum:', maxPathSum(t)); // 4+2+5+6+7 = 24

  const inArr = [9, 3, 15, 20, 7];
  const fromPreIn = buildTreeFromPreIn([3, 9, 20, 15, 7], inArr);
  console.log('Pre+In build -> inorder:', inorder(fromPreIn).join(' '), '| preorder:', preorder(fromPreIn).join(' '));
  const fromInPost = buildTreeFromInPost(inArr, [9, 15, 7, 20, 3]);
  console.log('In+Post build -> inorder:', inorder(fromInPost).join(' '), '| preorder:', preorder(fromInPost).join(' '));

  const f = new TreeNode(1);
  f.left = new TreeNode(2);
  f.left.left = new TreeNode(3);
  f.left.right = new TreeNode(4);
  f.right = new TreeNode(5);
  f.right.right = new TreeNode(6);
  f.right.right.left = new TreeNode(7);
  console.log('Flatten:', flattenedToArray(flatten(f)).join(' -> ')); // 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7

  const m = new TreeNode(1);
  m.left = new TreeNode(2);
  m.right = new TreeNode(3);
  m.left.left = new TreeNode(4);
  m.left.right = new TreeNode(5);
  console.log('Inorder before mirror:', inorder(m).join(' ')); // 4 2 5 1 3
  console.log('Inorder after mirror: ', inorder(mirror(m)).join(' ')); // 3 1 5 2 4

  const c = new TreeNode(3);
  c.left = new TreeNode(5);
  c.right = new TreeNode(1);
  c.left.left = new TreeNode(6);
  c.left.right = new TreeNode(2);
  c.right.left = new TreeNode(0);
  c.right.right = new TreeNode(8);
  c.left.right.left = new TreeNode(7);
  c.left.right.right = new TreeNode(4);
  console.log('Children sum, inorder before:', inorder(c).join(' '));
  changeTree(c);
  console.log('Children sum, inorder after: ', inorder(c).join(' '));
}
