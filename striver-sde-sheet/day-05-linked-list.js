// Striver's SDE Sheet - Day 5: Linked List
// Run: node striver-sde-sheet/day-05-linked-list.js

class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Helpers used by the demos.
function arrayToList(arr) {
  const dummy = new ListNode(-1);
  let temp = dummy;
  for (const x of arr) {
    temp.next = new ListNode(x);
    temp = temp.next;
  }
  return dummy.next;
}

function listToArray(head) {
  const out = [];
  for (let temp = head; temp !== null; temp = temp.next) out.push(temp.val);
  return out;
}

// ---------------------------------------------------------------------------
// Reverse a Linked List
// ---------------------------------------------------------------------------

// Stack of values: push all values, then pop them back into the nodes.
// Time: O(2n)   Space: O(n)
function reverseListStack(head) {
  const stack = [];
  for (let temp = head; temp !== null; temp = temp.next) stack.push(temp.val);
  for (let temp = head; temp !== null; temp = temp.next) temp.val = stack.pop();
  return head;
}

// Iterative, three pointers (prev, temp, front).
// Time: O(n)   Space: O(1)
function reverseList(head) {
  let temp = head;
  let prev = null;
  while (temp !== null) {
    const front = temp.next;
    temp.next = prev; // reverse the link
    prev = temp;
    temp = front;
  }
  return prev;
}

// Recursive: reverse the rest, then hook the current node after its old next.
// Time: O(n)   Space: O(n) recursion stack
function reverseListRecursive(head) {
  if (head === null || head.next === null) return head;
  const newHead = reverseListRecursive(head.next);
  const front = head.next;
  front.next = head;
  head.next = null; // break the old link to avoid a cycle
  return newHead;
}

// ---------------------------------------------------------------------------
// Middle of a Linked List (second middle for even length)
// ---------------------------------------------------------------------------

// Count the nodes, then walk count/2 steps. Time: O(n + n/2)   Space: O(1)
function middleNodeCount(head) {
  let count = 0;
  for (let temp = head; temp !== null; temp = temp.next) count++;
  let temp = head;
  for (let i = 0; i < Math.floor(count / 2); i++) temp = temp.next;
  return temp; // fixed: the old version reassigned a `const`
}

// Tortoise and hare: when fast reaches the end, slow is in the middle.
// Time: O(n/2)   Space: O(1)
function middleNode(head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

// ---------------------------------------------------------------------------
// Merge two sorted Linked Lists
// ---------------------------------------------------------------------------

// Copy values to an array, sort, rebuild a new list.
// Time: O(n1 + n2) + O(N log N) + O(N)   Space: O(N) + O(N)
function mergeTwoListsArray(list1, list2) {
  const arr = [...listToArray(list1), ...listToArray(list2)];
  arr.sort((a, b) => a - b);
  return arrayToList(arr);
}

// Optimal: relink the existing nodes behind a dummy node.
// Time: O(n1 + n2)   Space: O(1)
function mergeTwoLists(list1, list2) {
  const dummy = new ListNode(-1);
  let temp = dummy;
  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      temp.next = list1;
      list1 = list1.next;
    } else {
      temp.next = list2;
      list2 = list2.next;
    }
    temp = temp.next;
  }
  temp.next = list1 !== null ? list1 : list2;
  return dummy.next;
}

// ---------------------------------------------------------------------------
// Remove N-th node from the end of a Linked List
// ---------------------------------------------------------------------------

// Count the length L, then stop at node L - N. Time: O(L) + O(L - N)   Space: O(1)
function removeNthFromEndCount(head, N) {
  if (head === null) return null;
  let cnt = 0;
  for (let temp = head; temp !== null; temp = temp.next) cnt++;
  if (cnt === N) return head.next; // removing the head
  let res = cnt - N;
  let temp = head;
  while (temp !== null) {
    res--;
    if (res === 0) break;
    temp = temp.next;
  }
  temp.next = temp.next.next;
  return head;
}

// Two pointers: move fast N steps ahead, then move both until fast is last.
// Time: O(L)   Space: O(1)
function removeNthFromEnd(head, N) {
  if (!head || N <= 0) return head;
  let fast = head;
  let slow = head;
  for (let i = 0; i < N; i++) fast = fast.next;
  if (fast === null) return head.next; // the N-th node from the end is the head
  while (fast.next !== null) {
    fast = fast.next;
    slow = slow.next;
  }
  slow.next = slow.next.next;
  return head;
}

// ---------------------------------------------------------------------------
// Add two numbers given as Linked Lists (digits stored in reverse order).
// sum = l1.val + l2.val + carry; new digit = sum % 10; carry = floor(sum / 10).
// Time: O(max(m, n))   Space: O(max(m, n)) for the result
// ---------------------------------------------------------------------------
function addTwoNumbers(list1, list2) {
  const dummy = new ListNode(0);
  let temp = dummy;
  let carry = 0;
  while (list1 !== null || list2 !== null || carry !== 0) {
    let sum = carry;
    if (list1 !== null) {
      sum += list1.val;
      list1 = list1.next;
    }
    if (list2 !== null) {
      sum += list2.val;
      list2 = list2.next;
    }
    carry = Math.floor(sum / 10);
    temp.next = new ListNode(sum % 10);
    temp = temp.next;
  }
  return dummy.next;
}

// ---------------------------------------------------------------------------
// Delete a given node when only that node is given (it is not the tail):
// copy the next node's value into it and skip the next node.
// Time: O(1)   Space: O(1)
// ---------------------------------------------------------------------------
function deleteNode(node) {
  if (node !== null && node.next !== null) {
    node.val = node.next.val;
    node.next = node.next.next;
  }
}

// Helper for the demo: find the first node with a given value.
function findNode(head, value) {
  while (head !== null && head.val !== value) head = head.next;
  return head;
}

module.exports = {
  ListNode,
  arrayToList,
  listToArray,
  reverseListStack,
  reverseList,
  reverseListRecursive,
  middleNodeCount,
  middleNode,
  mergeTwoListsArray,
  mergeTwoLists,
  removeNthFromEndCount,
  removeNthFromEnd,
  addTwoNumbers,
  deleteNode,
  findNode,
};

if (require.main === module) {
  const show = (head) => listToArray(head).join(' -> ');

  console.log('Reverse (stack):    ', show(reverseListStack(arrayToList([1, 3, 2, 4]))));
  console.log('Reverse (iterative):', show(reverseList(arrayToList([1, 3, 2, 4]))));
  console.log('Reverse (recursive):', show(reverseListRecursive(arrayToList([1, 3, 2, 4]))));

  console.log('Middle (count/tortoise-hare):',
    middleNodeCount(arrayToList([1, 2, 3, 4, 5])).val, middleNode(arrayToList([1, 2, 3, 4, 5, 6])).val); // 3 4

  console.log('Merge sorted (array):  ', show(mergeTwoListsArray(arrayToList([1, 3, 5, 7]), arrayToList([2, 4, 6, 8]))));
  console.log('Merge sorted (relink): ', show(mergeTwoLists(arrayToList([1, 3, 5, 7]), arrayToList([2, 4, 6, 8]))));

  console.log('Remove 3rd from end (count):       ', show(removeNthFromEndCount(arrayToList([1, 2, 3, 4, 5]), 3)));
  console.log('Remove 3rd from end (two pointers):', show(removeNthFromEnd(arrayToList([1, 2, 3, 4, 5]), 3)));

  console.log('Add 888 + 777 (reversed digits):', show(addTwoNumbers(arrayToList([8, 8, 8]), arrayToList([7, 7, 7])))); // 5 -> 6 -> 6 -> 1

  const list = arrayToList([1, 2, 3, 4]);
  deleteNode(findNode(list, 2));
  console.log('Delete node 2:', show(list)); // 1 -> 3 -> 4
}
