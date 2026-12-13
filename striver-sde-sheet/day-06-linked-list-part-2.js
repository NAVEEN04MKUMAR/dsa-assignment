// Striver's SDE Sheet - Day 6: Linked List Part 2
// Run: node striver-sde-sheet/day-06-linked-list-part-2.js
// (Find the duplicate number with Floyd's cycle detection is in day-02-arrays-part-2.js.)

class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Builds 1 -> 2 -> ... -> n and links the tail back to node `loopAt`
// (1-based); loopAt = 0 means no cycle. Used by the demos.
function buildListWithCycle(n, loopAt) {
  const nodes = Array.from({ length: n }, (_, i) => new ListNode(i + 1));
  for (let i = 0; i < n - 1; i++) nodes[i].next = nodes[i + 1];
  if (loopAt > 0) nodes[n - 1].next = nodes[loopAt - 1];
  return nodes[0];
}

// ---------------------------------------------------------------------------
// Detect a cycle in a Linked List
// ---------------------------------------------------------------------------

// Remember visited nodes in a Map. Time: O(n)   Space: O(n)
function hasCycleHashing(head) {
  const visited = new Map();
  for (let current = head; current !== null; current = current.next) {
    if (visited.has(current)) return true;
    visited.set(current, true);
  }
  return false;
}

// Floyd's tortoise and hare: the pointers meet only if there is a cycle.
// Time: O(n)   Space: O(1)
function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Starting point of the loop in a Linked List (null if there is no loop)
// ---------------------------------------------------------------------------

// The first node seen twice is the start of the loop. Time: O(n)   Space: O(n)
function detectLoopStartHashing(head) {
  const visited = new Map();
  for (let temp = head; temp !== null; temp = temp.next) {
    if (visited.has(temp)) return temp;
    visited.set(temp, true);
  }
  return null;
}

// Floyd: after slow and fast meet, restart slow from head and move both one
// step at a time; they meet again at the first node of the loop.
// Time: O(n)   Space: O(1)
function detectLoopStart(head) {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      slow = head;
      while (slow !== fast) {
        slow = slow.next;
        fast = fast.next;
      }
      return slow;
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Flattening a Linked List: each node of the main list (next) heads a sorted
// child list (child). Produce one sorted list linked through `child`.
// ---------------------------------------------------------------------------

class FlatNode {
  constructor(data = 0, next = null, child = null) {
    // fixed: the old class declared three constructors, which is a SyntaxError
    this.data = data;
    this.next = next;
    this.child = child;
  }
}

function arrayToChildList(arr) {
  const dummy = new FlatNode(-1);
  let temp = dummy;
  for (const val of arr) {
    temp.child = new FlatNode(val);
    temp = temp.child;
  }
  return dummy.child;
}

function childListToArray(head) {
  const out = [];
  for (let temp = head; temp; temp = temp.child) out.push(temp.data);
  return out;
}

// Brute: collect every value, sort, rebuild.
// Time: O(N*M) + O(N*M log(N*M)) + O(N*M)   Space: O(N*M) + O(N*M)
function flattenLinkedListArray(head) {
  const arr = [];
  for (let h = head; h; h = h.next) {
    for (let t = h; t; t = t.child) arr.push(t.data);
  }
  arr.sort((a, b) => a - b);
  return arrayToChildList(arr);
}

// Merge two sorted child lists.
function mergeChildLists(list1, list2) {
  const dummy = new FlatNode(-1);
  let res = dummy;
  while (list1 !== null && list2 !== null) {
    if (list1.data < list2.data) {
      res.child = list1;
      res = list1;
      list1 = list1.child;
    } else {
      res.child = list2;
      res = list2;
      list2 = list2.child;
    }
    res.next = null;
  }
  res.child = list1 !== null ? list1 : list2;
  if (dummy.child) dummy.child.next = null;
  return dummy.child;
}

// Optimal: recursively flatten the rest, then merge it with the current column.
// Time: O(N * 2M)   Space: O(N) recursion stack
function flattenLinkedList(head) {
  if (head === null || head.next === null) return head;
  const mergedHead = flattenLinkedList(head.next);
  return mergeChildLists(head, mergedHead);
}

// Demo input (every column must be sorted, as the problem requires; the old
// sample had unsorted columns such as 10 -> 4, so the merge result was wrong):
//   5 -> 10 -> 19 -> 28      (next pointers)
//   |    |     |     |
//   7    20    22    35      (child pointers)
//   |          |     |
//   8          50    40
//   |                |
//   30               45
function buildFlattenSample() {
  const columns = [[5, 7, 8, 30], [10, 20], [19, 22, 50], [28, 35, 40, 45]];
  const heads = columns.map((col) => arrayToChildList(col));
  for (let i = 0; i < heads.length - 1; i++) heads[i].next = heads[i + 1];
  return heads[0];
}

module.exports = {
  ListNode,
  buildListWithCycle,
  hasCycleHashing,
  hasCycle,
  detectLoopStartHashing,
  detectLoopStart,
  FlatNode,
  flattenLinkedListArray,
  flattenLinkedList,
};

if (require.main === module) {
  const cyclic = () => buildListWithCycle(5, 2); // 5 -> 2
  const acyclic = () => buildListWithCycle(5, 0);
  console.log('Has cycle (hashing/Floyd):', hasCycleHashing(cyclic()), hasCycle(cyclic())); // true true
  console.log('Has cycle, no loop (hashing/Floyd):', hasCycleHashing(acyclic()), hasCycle(acyclic())); // false false

  console.log('Loop start (hashing/Floyd):',
    detectLoopStartHashing(cyclic()).val, detectLoopStart(cyclic()).val); // 2 2
  console.log('Loop start, no loop:', detectLoopStart(acyclic())); // null

  console.log('Flatten (array): ', childListToArray(flattenLinkedListArray(buildFlattenSample())).join(' '));
  console.log('Flatten (merge): ', childListToArray(flattenLinkedList(buildFlattenSample())).join(' '));
}
