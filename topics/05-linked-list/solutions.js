// Topic 05: singly linked lists.
// Run: node topics/05-linked-list/solutions.js
// Full problem statements: ./questions.md

class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Helpers used by the demo: build a list from an array and read it back.
function fromArray(values) {
  const dummy = new ListNode(0);
  let tail = dummy;
  for (const v of values) {
    tail.next = new ListNode(v);
    tail = tail.next;
  }
  return dummy.next;
}

function toArray(head, limit = 1000) {
  const values = [];
  while (head && values.length < limit) {
    values.push(head.val);
    head = head.next;
  }
  return values;
}

/**
 * Insert a node at a given index using recursion.
 * Approach: at index 0 create the node in front of `node`; otherwise recurse
 * into node.next with index - 1 and relink.
 * Time O(index), Space O(index) for the call stack.
 */
function insertAtIndex(head, val, index) {
  if (index === 0) return new ListNode(val, head);
  if (head === null) throw new RangeError('index out of bounds');
  head.next = insertAtIndex(head.next, val, index - 1);
  return head;
}

/**
 * Merge Two Sorted Lists (LeetCode 21)
 * Approach: walk both lists and append the smaller node to a new list.
 * Time O(n + m), Space O(n + m) because new nodes are created.
 */
function mergeTwoSortedLists(first, second) {
  const dummy = new ListNode(0);
  let tail = dummy;
  let f = first;
  let s = second;
  while (f !== null && s !== null) {
    if (f.val < s.val) {
      tail.next = new ListNode(f.val);
      f = f.next;
    } else {
      tail.next = new ListNode(s.val);
      s = s.next;
    }
    tail = tail.next;
  }
  for (let rest = f || s; rest !== null; rest = rest.next) {
    tail.next = new ListNode(rest.val);
    tail = tail.next;
  }
  return dummy.next;
}

/**
 * Linked List Cycle II (LeetCode 142): return the node where the cycle starts, or null.
 * Approach: Floyd's slow/fast pointers find a meeting point; measure the cycle
 * length L, start two pointers L nodes apart from the head, and move both until
 * they meet at the cycle start.
 * Time O(n), Space O(1).
 */
function detectCycleStart(head) {
  let slow = head;
  let fast = head;
  let length = 0;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (fast === slow) {
      length = cycleLength(slow);
      break;
    }
  }
  if (length === 0) return null;
  let first = head;
  let second = head;
  while (length-- > 0) second = second.next;
  while (first !== second) {
    first = first.next;
    second = second.next;
  }
  return first;
}

function cycleLength(node) {
  let length = 1;
  for (let current = node.next; current !== node; current = current.next) length++;
  return length;
}

/**
 * Bubble sort a linked list by swapping nodes (not values).
 * Approach: repeat passes over the list, swapping adjacent out-of-order nodes,
 * until a pass makes no swap.
 * Time O(n^2), Space O(1).
 */
function bubbleSortList(head) {
  let sorted = false;
  while (!sorted) {
    sorted = true;
    let prev = null;
    let current = head;
    while (current && current.next) {
      if (current.val > current.next.val) {
        sorted = false;
        const nextNode = current.next;
        current.next = nextNode.next;
        nextNode.next = current;
        if (prev === null) head = nextNode;
        else prev.next = nextNode;
        prev = nextNode; // `current` moved one step forward, so compare it again
      } else {
        prev = current;
        current = current.next;
      }
    }
  }
  return head;
}

/**
 * Reverse Linked List (LeetCode 206), iterative.
 * Approach: walk the list and point each node back at the previous one.
 * Time O(n), Space O(1).
 */
function reverseList(head) {
  let prev = null;
  let current = head;
  while (current !== null) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  return prev;
}

/**
 * Reorder List (LeetCode 143): L0 -> Ln -> L1 -> Ln-1 -> ...
 * Approach: find the middle, reverse the second half, then weave the two halves.
 * Time O(n), Space O(1).
 */
function reorderList(head) {
  if (head === null || head.next === null) return head;
  let slow = head;
  let fast = head;
  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  let second = reverseList(slow.next);
  slow.next = null; // split the list into two halves
  let first = head;
  while (second !== null) {
    const firstNext = first.next;
    const secondNext = second.next;
    first.next = second;
    second.next = firstNext;
    first = firstNext;
    second = secondNext;
  }
  return head;
}

/**
 * Reverse Nodes in k-Group (LeetCode 25); a trailing group shorter than k stays as is.
 * Approach: count the full groups, reverse k nodes at a time and reconnect the
 * reversed group to the previous group and to the rest of the list.
 * Fixed: `count` was declared `const` and then decremented.
 * Time O(n), Space O(1).
 */
function reverseKGroup(head, k) {
  if (k <= 1 || head === null) return head;
  let groups = Math.floor(listLength(head) / k);
  let current = head;
  let prevGroupEnd = null;
  while (groups-- > 0) {
    const groupStart = current;
    let prev = null;
    for (let i = 0; i < k; i++) {
      const next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    if (prevGroupEnd === null) head = prev;
    else prevGroupEnd.next = prev;
    groupStart.next = current;
    prevGroupEnd = groupStart;
  }
  return head;
}

function listLength(head) {
  let length = 0;
  for (let node = head; node !== null; node = node.next) length++;
  return length;
}

/**
 * Delete the middle node (the second middle for even length).
 * Approach: slow/fast pointers, remembering the node before `slow`.
 * Fixed: a `fatsptr` typo; a list with 0 or 1 node now returns null as the
 * problem asks.
 * Time O(n), Space O(1).
 */
function deleteMiddle(head) {
  if (head === null || head.next === null) return null;
  let slow = head;
  let fast = head;
  let prev = null;
  while (fast !== null && fast.next !== null) {
    fast = fast.next.next;
    prev = slow;
    slow = slow.next;
  }
  prev.next = slow.next;
  return head;
}

/**
 * Nth node from the end of a linked list.
 * Approach: move a lead pointer n steps ahead, then move both pointers until
 * the lead falls off the end. Returns null if the list is shorter than n.
 * Time O(L), Space O(1).
 */
function nthFromEnd(head, n) {
  let lead = head;
  let trail = head;
  for (let i = 0; i < n; i++) {
    if (lead === null) return null;
    lead = lead.next;
  }
  while (lead !== null) {
    lead = lead.next;
    trail = trail.next;
  }
  return trail;
}

/**
 * Insert the nodes of the second list into the first at alternate positions, in place.
 * Nodes of `second` that have no free position stay in `second`.
 * Fixed: the old version dereferenced a null pointer when `second` was longer,
 * and could not hand the leftover nodes back. Now returns { first, second }.
 * Time O(n) where n is the length of the first list, Space O(1).
 */
function mergeAlternate(first, second) {
  let p = first;
  let q = second;
  while (p !== null && q !== null) {
    const pNext = p.next;
    const qNext = q.next;
    p.next = q;
    q.next = pNext;
    p = pNext;
    q = qNext;
  }
  return { first, second: q };
}

/**
 * Check whether a linked list is circular (the last node links back to the head).
 * Approach: walk from head.next until we reach null (not circular) or the head again.
 * Fixed: the old slow/fast version compared slow === fast before moving, so it
 * returned true for every list with two or more nodes.
 * Time O(n), Space O(1).
 */
function isCircular(head) {
  if (head === null) return true; // an empty list is usually treated as circular
  let node = head.next;
  while (node !== null && node !== head) node = node.next;
  return node === head;
}

/**
 * Build a new list from the greater node at each position of two same-size lists.
 * Example: 5->2->3->8 and 1->7->4->5 give 5->7->4->8.
 * Fixed: the old version merged the lists like a sort and used an undeclared `tail`.
 * Time O(n), Space O(n) for the new list.
 */
function greaterNodesList(head1, head2) {
  const dummy = new ListNode(0);
  let tail = dummy;
  for (let a = head1, b = head2; a !== null && b !== null; a = a.next, b = b.next) {
    tail.next = new ListNode(Math.max(a.val, b.val));
    tail = tail.next;
  }
  return dummy.next;
}

/**
 * Remove Duplicates from Sorted List (LeetCode 83), single traversal.
 * Approach: if the next node has the same value, skip it; otherwise advance.
 * Time O(n), Space O(1).
 */
function removeDuplicatesSorted(head) {
  let current = head;
  while (current !== null && current.next !== null) {
    if (current.val === current.next.val) current.next = current.next.next;
    else current = current.next;
  }
  return head;
}

module.exports = {
  ListNode,
  fromArray,
  toArray,
  insertAtIndex,
  mergeTwoSortedLists,
  detectCycleStart,
  bubbleSortList,
  reverseList,
  reorderList,
  reverseKGroup,
  deleteMiddle,
  nthFromEnd,
  mergeAlternate,
  isCircular,
  greaterNodesList,
  removeDuplicatesSorted,
};

if (require.main === module) {
  let list = null;
  list = insertAtIndex(list, 1, 0);
  list = insertAtIndex(list, 2, 1);
  list = insertAtIndex(list, 3, 2);
  list = insertAtIndex(list, 4, 0);
  console.log('insertAtIndex ->', toArray(list)); // [4,1,2,3]

  console.log('mergeTwoSortedLists ->', toArray(mergeTwoSortedLists(fromArray([1, 3, 5]), fromArray([2, 4, 6])))); // [1..6]

  const cyclic = fromArray([0, 1, 2, 3, 4]);
  cyclic.next.next.next.next.next = cyclic.next.next; // 4 -> 2
  console.log('detectCycleStart ->', detectCycleStart(cyclic).val); // 2
  console.log('detectCycleStart (no cycle) ->', detectCycleStart(fromArray([1, 2, 3]))); // null

  console.log('bubbleSortList ->', toArray(bubbleSortList(fromArray([5, 3, 8, 1])))); // [1,3,5,8]
  console.log('reverseList ->', toArray(reverseList(fromArray([11, 12, 13, 14, 15])))); // [15..11]
  console.log('reorderList ->', toArray(reorderList(fromArray([1, 2, 3, 4, 5])))); // [1,5,2,4,3]
  console.log('reverseKGroup k=3 ->', toArray(reverseKGroup(fromArray([1, 2, 3, 4, 5, 6, 7, 8]), 3))); // [3,2,1,6,5,4,7,8]
  console.log('deleteMiddle ->', toArray(deleteMiddle(fromArray([2, 4, 6, 7, 5, 1])))); // [2,4,6,5,1]
  console.log('nthFromEnd(n=2) ->', nthFromEnd(fromArray([1, 2, 3, 4, 5, 6, 7, 8, 9]), 2).val); // 8

  const merged = mergeAlternate(fromArray([1, 2, 3]), fromArray([4, 5, 6, 7, 8]));
  console.log('mergeAlternate ->', toArray(merged.first), 'left in second:', toArray(merged.second)); // [1,4,2,5,3,6] [7,8]

  const circular = fromArray([1, 2, 3, 4]);
  circular.next.next.next.next = circular;
  console.log('isCircular ->', isCircular(circular), isCircular(fromArray([1, 2, 3]))); // true false

  console.log('greaterNodesList ->', toArray(greaterNodesList(fromArray([5, 2, 3, 8]), fromArray([1, 7, 4, 5])))); // [5,7,4,8]
  console.log('removeDuplicatesSorted ->', toArray(removeDuplicatesSorted(fromArray([11, 11, 11, 21, 43, 43, 60])))); // [11,21,43,60]
}
